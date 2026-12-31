/* ===== Sintonia: servidor das salas (Cloudflare Worker + Durable Object) =====
   Cada sala é um "Room": o jogo roda AQUI. Os jogadores mandam ações e recebem pelo WebSocket
   só a parte do estado que podem ver (os números e tiers secretos dos outros não saem daqui).
   O build.py junta este arquivo com temas.js + engine.js em server/worker.js. */

const AWAY_GRACE = 12000, SILENT_MS = 45000;

const HB = '{"t":"hb"}', PARADA_MS = 180000; // depois de 3 min sem ninguém mexer e sem cronômetro, a sala dorme
export class Room {
  constructor(state, env) {
    this.state = state; this.env = env; this.S = null;
    this.socks = new Set(); this.last = {}; this.closedAt = {}; this.bye = {};
    this.dirty = false; this.lastS = 0; this.lastSave = 0; this.saveDirty = false; this.loop = null; this.since = Date.now(); this.awayChk = 0;
    this.tentou = 0; this.recolhe();
    state.blockConcurrencyWhile(async () => { try { const j = await state.storage.get("S"); if (j) this.S = JSON.parse(j); } catch (e) { } });
  }
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/rank") { // ranking global de temas curtidos (um objeto só)
      let R = (await this.state.storage.get("rank")) || {};
      if (req.method === "POST") { const L = await req.json(); const k = String(L.t || "").trim().toLowerCase().slice(0, 80); if (k) { const e = R[k] || { t: String(L.t).slice(0, 80), lo: String(L.lo || "").slice(0, 30), hi: String(L.hi || "").slice(0, 30), n: 0 }; e.n = Math.max(0, e.n + (L.d > 0 ? 1 : -1)); R[k] = e; const keys = Object.keys(R); if (keys.length > 600) keys.sort((a, b) => R[a].n - R[b].n).slice(0, keys.length - 600).forEach(x => delete R[x]); await this.state.storage.put("rank", R); } return new Response("ok"); }
      const top = Object.values(R).filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 15);
      return new Response(JSON.stringify(top), { headers: { "content-type": "application/json", "access-control-allow-origin": "*" } });
    }
    if (url.pathname === "/turma") { // banco de temas da turma (um objeto por nome de turma)
      if (req.method === "POST") { const list = await req.json(); await this.state.storage.put("list", Array.isArray(list) ? list.slice(0, 300) : []); return new Response("ok"); }
      return new Response(JSON.stringify((await this.state.storage.get("list")) || []), { headers: { "content-type": "application/json" } });
    }
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Sintonia: sala " + (this.S ? this.S.code : "vazia"), { headers: { "content-type": "text/plain; charset=utf-8" } });
    const pair = new WebSocketPair(), [client, ws] = Object.values(pair);
    this.state.acceptWebSocket(ws); ws.pid = null; this.socks.add(ws); this.mexeu = Date.now();
    this.startLoop();
    return new Response(null, { status: 101, webSocket: client });
  }
  async alarm() { if (this.socks.size) { this.startLoop(); await this.save(); await this.state.storage.setAlarm(Date.now() + 30000); } else await this.save(true); }
  send(ws, o) { try { ws.send(typeof o === "string" ? o : JSON.stringify(o)); } catch (e) { } }
  online(pid, t) {
    if (!pid) return false;
    for (const ws of this.socks) if (ws.pid === pid && t - this.visto(ws) < SILENT_MS) return true;
    if (this.bye[pid]) return false;
    const c = this.closedAt[pid]; return !!c && t - c < AWAY_GRACE;
  }
  onMsg(ws, m) {
    const t = Date.now(); if (!m || typeof m !== "object") return;
    if (m.t === "hello") {
      const pid = String(m.pid || "").slice(0, 40); if (!pid) return;
      ws.pid = pid; this.last[pid] = t; delete this.bye[pid]; delete this.closedAt[pid];
      if (m.create) {
        if (this.S && this.S.players && this.S.players.length) { if (this.S.owner === pid) return this.welcome(ws); return this.send(ws, { t: "taken" }); }
        this.S = newGame(String(m.code || "XXXX").slice(0, 4), pid, String(m.create.name || "Anfitrião").slice(0, 16));
        this.commit(); this.save(true);
      }
      if (!this.S) return this.send(ws, { t: "nf" });
      this.welcome(ws); this.awayChk = 0; contaLiga(this, pid, m.tok); return;
    }
    const pid = ws.pid; if (!pid || !this.S) return;
    this.last[pid] = t;
    if (m.t === "hb") return;
    if (m.t === "conta") { contaLiga(this, pid, m.tok); return; }
    if (m.t === "bye") { this.bye[pid] = true; this.awayChk = 0; return; }
    if (m.t === "in") this.intents(pid, Array.isArray(m.q) ? m.q : [m]);
  }
  welcome(ws) { ws.ok = true; this.marca(ws); this.sendTo(ws, Date.now()); }
  sendTo(ws, t) { this.S.now = t; this.send(ws, { t: "S", S: view(this.S, ws.pid) }); }
  sendAll(t) { this.dirty = false; this.lastS = t; this.socks.forEach(ws => { if (ws.ok) this.sendTo(ws, t); }); }
  turmaStub(name) { return this.env.ROOMS.get(this.env.ROOMS.idFromName("turma:" + String(name).trim().toLowerCase())); }
  async turmaLoad(pid, name) {
    let list = []; try { list = await (await this.turmaStub(name).fetch(new Request("https://x/turma"))).json(); } catch (e) { }
    if (applyAction(this.S, { t: "turmaSet", name, list }, pid, Date.now())) this.commit();
  }
  turmaSave() { const T = this.S.turma; if (!T) return; this.turmaStub(T.name).fetch(new Request("https://x/turma", { method: "POST", body: JSON.stringify(T.list) })).catch(() => { }); }
  intents(pid, q) {
    const S = this.S; S.seqs = S.seqs || {}; let changed = false;
    q.slice().sort((x, y) => x.s - y.s).forEach(it => {
      if (!it || typeof it.s !== "number" || it.s <= (S.seqs[pid] || 0)) return;
      S.seqs[pid] = it.s;
      const a = Object.assign({}, it.a || {});
      if (a.t === "turma") { if (pid !== S.hostPid) return; const name = String(a.name || "").trim().slice(0, 24); if (!name) { applyAction(S, { t: "turmaSet", name: "" }, pid, Date.now()); changed = true; return; } this.turmaLoad(pid, name); return; }
      if (a.t === "turmaDel") { if (pid !== S.hostPid || !S.turma) return; S.turma.list = S.turma.list.filter(x => x.t !== a.title); this.turmaSave(); changed = true; return; }
      let ok = false; try { ok = applyAction(S, a, pid, Date.now()); } catch (e) { ok = false; }
      if (ok && a.t === "custom" && S.turma && !S.turma.list.some(x => x.t.toLowerCase() === S.theme.t.toLowerCase())) { S.turma.list.push({ t: S.theme.t, lo: S.theme.lo, hi: S.theme.hi, by: (S.players.find(p => p.pid === pid) || {}).name }); this.turmaSave(); }
      if (ok && a.t === "turmaAdd") this.turmaSave();
      if (ok && a.t === "like" && S.lastLike) { const L = S.lastLike; S.lastLike = null; this.env.ROOMS.get(this.env.ROOMS.idFromName("ranking:temas")).fetch(new Request("https://x/rank", { method: "POST", body: JSON.stringify(L) })).catch(() => { }); }
      if (ok) changed = true;
    });
    this.commit(); if (!changed) this.saveDirty = true;
  }
  commit() { this.S.rev = (this.S.rev || 0) + 1; this.dirty = true; this.saveDirty = true; }
  // ---- sala parada dorme: a conexão continua aberta, mas o Cloudflare tira a sala da memória e para de cobrar.
  // Quem responde ao "estou aqui" (hb) é o próprio Cloudflare; a primeira ação de alguém acorda tudo onde estava.
  recolhe() { // conexões que já existiam antes da soneca
    try { this.state.setWebSocketAutoResponse(new WebSocketRequestResponsePair(HB, HB)); } catch (e) { }
    this.state.getWebSockets().forEach(ws => this.adota(ws));
    this.mexeu = this.socks.size ? 0 : Date.now(); if (this.socks.size) this.since = 0;
  }
  adota(ws) { if (this.socks.has(ws)) return; const a = ws.deserializeAttachment() || {}; ws.pid = a.pid || null; ws.ok = !!a.ok; this.socks.add(ws); }
  marca(ws) { try { ws.serializeAttachment({ pid: ws.pid, ok: ws.ok ? 1 : 0 }); } catch (e) { } }
  visto(ws) { const a = this.state.getWebSocketAutoResponseTimestamp(ws); return Math.max(this.last[ws.pid] || 0, a ? +a : 0); }
  webSocketMessage(ws, j) {
    this.adota(ws); let m; try { m = JSON.parse(j); } catch (e) { return; }
    if (m && m.t !== "hb") this.mexeu = Date.now();
    this.startLoop(); try { this.onMsg(ws, m); } catch (e) { }
  }
  webSocketClose(ws) { this.adota(ws); this.foi(ws); try { ws.close(1000); } catch (e) { } }
  webSocketError(ws) { this.adota(ws); this.foi(ws); }
  foi(ws) {
    if (!this.socks.has(ws)) return; if (ws.pid) { this.last[ws.pid] = this.visto(ws); this.closedAt[ws.pid] = Date.now(); }
    this.socks.delete(ws); this.awayChk = 0; this.mexeu = Date.now(); this.startLoop();
  }
  parada(t) { // nenhum cronômetro para vencer: testa numa cópia se o jogo andaria sozinho
    try { const c = JSON.parse(JSON.stringify(this.S)); return !gameTick(c, t + 600000) && !gameTick(c, t + 1200000); } catch (e) { return false; }
  }
  async dormir(t) {
    this.tentou = t; if (!this.parada(t)) return;
    clearInterval(this.loop); this.loop = null; const st = this.state.storage, nova = !!this.mexeu; this.mexeu = 0;
    try {
      await this.save(nova); if (nova) await st.put("sono", t);
      const z = nova ? t : (await st.get("sono")) || t;
      if (this.loop) return; if (this.saveDirty) return this.startLoop();
      await st.setAlarm(Date.now() + (t - z < 600000 ? 60000 : 300000)); // de vez em quando confere se alguém caiu
    } catch (e) { this.startLoop(); }
  }
  startLoop() { if (this.loop) return; this.loop = setInterval(() => this.tick(), 250); this.state.storage.setAlarm(Date.now() + 30000).catch(() => { }); }
  tick() {
    const S = this.S, t = Date.now();
    if (!this.socks.size) { if (t - Math.max(...Object.values(this.closedAt), this.since) > 15000) { clearInterval(this.loop); this.loop = null; this.save(true); } return; }
    if (!S) return;
    try { contaFim(this); } catch (e) { }
    try { if (gameTick(S, t)) { this.mexeu = t; this.commit(); } if (t - this.awayChk > 2000) { this.awayChk = t; this.awayCheck(t); } } catch (e) { }
    if (this.dirty && t - this.lastS >= 120) this.sendAll(t);
    if (this.saveDirty && t - this.lastSave > 10000) this.save();
    if (!this.dirty && t - this.mexeu > PARADA_MS && t - this.tentou > 30000) this.dormir(t);
  }
  async save(now) {
    if (!this.S || (!this.saveDirty && !now)) return;
    this.saveDirty = false; this.lastSave = Date.now();
    try { await this.state.storage.put("S", JSON.stringify(this.S)); } catch (e) { this.saveDirty = true; }
  }
  // quem está online; os controles de anfitrião passam pra outro se o criador sair
  awayCheck(t) {
    const S = this.S; let ch = false; const on = {};
    S.players.forEach(p => { on[p.pid] = this.online(p.pid, t) || t - this.since < 12000 ? 1 : 0; });
    if (JSON.stringify(on) !== JSON.stringify(S.on)) { S.on = on; ch = true; }
    const own = S.owner && S.players.some(p => p.pid === S.owner) ? S.owner : null;
    if (own && S.hostPid !== own && on[own]) { S.hostPid = own; ch = true; }
    else if (!on[S.hostPid]) { const c = S.players.find(p => on[p.pid]); if (c && c.pid !== S.hostPid) { S.hostPid = c.pid; ch = true; } }
    if (ch) this.commit();
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url); const m = u.pathname.match(/^\/room\/([A-Za-z]{4})$/);
    if (m) return env.ROOMS.get(env.ROOMS.idFromName(m[1].toUpperCase())).fetch(req);
    if (u.pathname === "/ranking") return env.ROOMS.get(env.ROOMS.idFromName("ranking:temas")).fetch(new Request("https://x/rank"));
    return new Response("Sintonia: servidor das salas no ar.", { headers: { "content-type": "text/plain; charset=utf-8", "access-control-allow-origin": "*" } });
  }
};
