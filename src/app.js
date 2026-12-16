/* ================= Sintonia: telas e rede ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("sin_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("sin_pid", p); return p; })();
const TIER = ["S", "A", "B", "C", "D", "F"];
const TCOL = ["#ff3b6b", "#ff8a3d", "#ffd23f", "#7ee36b", "#3fc6ff", "#9a7bff"];
const AVS = ["😎", "🦊", "🐸", "🐼", "🦁", "🐙", "👽", "🤖", "🐯", "🦄", "🐧", "🔥", "⚡", "🎯", "👑", "🍕"];
let S = null;
const UI = { mute: !!store("sin_mute"), name: store("sin_name") || "", err: "", draft: {}, sel: null, invite: "", rules: false, custom: false, leaveAsk: false };
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };

/* ---------- utilidades ---------- */
function me() { return S ? S.players.find(p => p.pid === MYPID) : null; }
function isHost() { return !!S && S.hostPid === MYPID; }
function now() { return Date.now() + (NET.off || 0); }
function pl(pid) { return S.players.find(p => p.pid === pid) || { name: "?", color: "#8d9bb4", av: "" }; }
function cardBy(id) { return S.cards.find(c => c.id === id); }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function isMobile() { return window.innerWidth < 760; }
function coop() { return S.settings.mode === "escala" && S.settings.play === "coop"; }
function tierMode() { return S.settings.mode === "tier"; }
function catOf(id) { return CATS.find(c => c.id === id); }
function numCol(v) { const h = 205 - (v - 1) / 99 * 215; return `hsl(${(h + 360) % 360} 95% 58%)`; }
function dlEl(d) { return d ? `<b class="clock num" data-dl="${d}">–</b>` : ""; }
function plural(n, a, b) { return n === 1 ? a : b; }
function tag(pid, extra) { const p = pl(pid); return `<span class="tagw" style="--c:${p.color}">${p.av ? `<i class="av">${esc(p.av)}</i>` : `<span class="dot"></span>`}${esc(p.name)}${extra || ""}</span>`; }
function online(pid) { return !S.on || S.on[pid] !== 0; }

/* ---------- rede (servidor na Cloudflare) ---------- */
function act(a) { if (!S) return; NET.seq++; const it = { s: NET.seq, a }; NET.queue.push(it); srvSend({ t: "in", q: [it] }); return true; }
function srvUrl(code) { return String(window.CG_SERVER).replace(/^http/, "ws").replace(/\/+$/, "") + "/room/" + code; }
function srvSend(o) { try { if (NET.ws && NET.ws.readyState === 1) NET.ws.send(JSON.stringify(o)); } catch (e) { } }
function srvConnect(code, create) {
  NET.code = code; store("sin_last", code);
  let ws; try { ws = new WebSocket(srvUrl(code)); } catch (e) { return srvRetry(); }
  NET.ws = ws;
  ws.onopen = () => { NET.tries = 0; ws.send(JSON.stringify({ t: "hello", pid: MYPID, code, create: create ? { name: UI.name } : undefined })); if (NET.queue.length) srvSend({ t: "in", q: NET.queue }); };
  ws.onmessage = ev => { let m; try { m = JSON.parse(ev.data); } catch (e) { return; } onSrv(m); };
  ws.onclose = () => { if (NET.ws === ws) { NET.ws = null; srvRetry(); } };
  clearInterval(NET.hb); NET.hb = setInterval(() => srvSend({ t: "hb" }), 15000);
}
function srvRetry() { if (!NET.code) return; NET.tries++; setTimeout(() => { if (NET.code && !NET.ws) srvConnect(NET.code, false); }, Math.min(8000, 600 * NET.tries)); }
function onSrv(m) {
  if (m.t === "nf") { UI.err = "Sala não encontrada. Confira o código."; leaveRoom(); return; }
  if (m.t === "taken") { UI.err = "Esse código já está em uso. Tente de novo."; leaveRoom(); return; }
  if (m.t === "S") {
    const prev = S; S = m.S; if (S.now) NET.off = S.now - Date.now();
    NET.queue = NET.queue.filter(it => it.s > (S.seq || 0));
    if (S.phase === "lobby" && !me() && !NET.joined && S.players.length < 16) { NET.joined = true; act({ t: "join", name: UI.name }); }
    if (me() && (me().av || "") !== (store("sin_av") || "") && store("sin_av")) act({ t: "avatar", av: store("sin_av") });
    if (prev && prev.phase !== S.phase) { UI.sel = null; UI.custom = false; window.scrollTo(0, 0); if (S.phase === "answer") UI.draft = {}; }
    if (S.phase === "lobby") NET.joined = !!me() || NET.joined;
    rememberRoom(); render(); effects(prev);
  }
}
function rooms() { try { return JSON.parse(store("sin_rooms") || "[]").filter(r => Date.now() - r.t < 2 * 864e5); } catch (e) { return []; } }
function rememberRoom() { if (!S || !me()) return; const L = rooms().filter(r => r.code !== S.code); L.unshift({ code: S.code, t: Date.now() }); store("sin_rooms", JSON.stringify(L.slice(0, 4))); }
function leaveRoom() { if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.code = null; NET.joined = false; NET.queue = []; S = null; store("sin_last", null); history.replaceState(null, "", location.pathname); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
function roomLink(code) { return location.origin + location.pathname + "?sala=" + code; }
async function copyLink() {
  const url = roomLink(S.code);
  if (navigator.share && isMobile()) { try { await navigator.share({ title: "Sintonia", text: "Bora jogar Sintonia! Sala " + S.code, url }); return; } catch (e) { } }
  try { await navigator.clipboard.writeText(url); toast("Link da sala copiado! Manda pros amigos."); } catch (e) { toast(url); }
}

/* ---------- peças visuais ---------- */
const LOGO = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient></defs>
<rect x="8" y="8" width="104" height="104" rx="28" fill="#110a22" stroke="url(#lg1)" stroke-width="5"/>
<path d="M28 78a32 32 0 0 1 64 0" fill="none" stroke="#2c1c52" stroke-width="10" stroke-linecap="round"/>
<path d="M28 78a32 32 0 0 1 64 0" fill="none" stroke="url(#lg1)" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 9.5"/>
<path d="M60 78 L80 52" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="78" r="7" fill="#fff"/>
<path d="M30 96q7.5-8 15 0t15 0 15 0 15 0" fill="none" stroke="url(#lg1)" stroke-width="4" stroke-linecap="round"/></svg>`;
function numCard(v, opt) { opt = opt || {}; const hid = v == null; return `<div class="ncard ${hid ? "hid" : ""} ${opt.cls || ""}" style="--k:${hid ? "#2c1c52" : numCol(v)}">${hid ? `<b>?</b>` : `<b class="num">${v}</b>`}<span class="gauge"><i style="width:${hid ? 0 : v}%"></i></span>${opt.label ? `<small>${opt.label}</small>` : ""}</div>`; }
function tierCard(v, opt) { opt = opt || {}; const hid = v == null; return `<div class="tcard ${hid ? "hid" : ""} ${opt.cls || ""}" style="--k:${hid ? "#2c1c52" : TCOL[v]}"><b>${hid ? "?" : TIER[v]}</b>${opt.label ? `<small>${opt.label}</small>` : ""}</div>`; }
function secretCard(c, opt) { return tierMode() ? tierCard(c.v, opt) : numCard(c.v, opt); }
function tierChip(v) { return `<span class="tchip" style="--k:${TCOL[v]}">${TIER[v]}</span>`; }
function scaleBar(th) {
  const lo = tierMode() ? "F" : "1", hi = tierMode() ? "S" : "100";
  return `<div class="scale"><span><b>${lo}</b>${esc(th.lo)}</span><i></i><span class="r">${esc(th.hi)}<b>${hi}</b></span></div>`;
}
function themeBanner(extra) {
  const th = S.theme; if (!th) return ""; const c = catOf(th.cat);
  return `<section class="theme">${eqBars()}<div class="tk"><span>${c ? c.ic + " " + esc(c.name) : "✍️ Tema do anfitrião"}</span><span class="pill">Rodada ${S.round}/${S.settings.rounds}</span>${coop() ? livesHTML() : ""}${S.phase === "reveal" ? "" : dlEl(S.dl)}</div>
    <h1>${esc(th.t)}</h1>${scaleBar(th)}${extra || ""}</section>`;
}
function eqBars() { if (!eqBars.h) eqBars.h = Array.from({ length: 48 }, (_, i) => `<i style="--h:${20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%;--d:${(i * 137 % 100) / 50}s"></i>`).join(""); return `<div class="eq" aria-hidden="true">${eqBars.h}</div>`; }
function livesHTML() { const n = Math.max(0, S.coop ? S.coop.lives : 0); return `<span class="lives ${UI.hurtT && Date.now() - UI.hurtT < 900 ? "hurt" : ""}" title="Vidas do grupo">${"<i>❤️</i>".repeat(Math.min(n, 10))}${n === 0 ? "💀" : ""}<b class="num">${n}</b></span>`; }
function banner(kick, title, text, extra) { return `<section class="banner"><div><span class="kick">${kick}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>${extra ? `<div class="row bx">${extra}</div>` : ""}</section>`; }
function seg(key, cur, opts, dis) { return `<div class="seg">${opts.map(([v, t]) => `<button data-a="set" data-k="${key}" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`; }
function readyBtn(label, wait) {
  const m = me(); if (!m) return "";
  const n = S.players.filter(p => p.ready).length, tot = S.players.filter(p => online(p.pid)).length;
  return `<div class="row readybar"><button class="btn big ${m.ready ? "" : "gold"}" data-a="ready">${m.ready ? (wait || "Pronto ✓ (toque para desfazer)") : label}</button><span class="muted small">${n}/${tot} prontos</span>${isHost() ? `<button class="btn ghost sm" data-a="next">Avançar para todos</button>` : ""}</div>`;
}

/* ---------- vinheta de rodada, sons e confete ---------- */
const VIN_MS = 2600;
function vinOn() { return !!S && S.phase === "answer" && UI.vinSeen !== S.round && now() - S.phaseT < VIN_MS; }
function vinheta() {
  if (!vinOn()) return ""; const c = catOf(S.theme.cat), d = animDelay(S.phaseT);
  return `<div class="vin" data-a="vin" style="${d}"><div class="vinbox" style="${d}"><span class="kick">Rodada ${S.round} de ${S.settings.rounds}</span><div class="vincat">${c ? c.ic + " " + esc(c.name) : "✍️ Tema do anfitrião"}</div><h1>${esc(S.theme.t)}</h1>${scaleBar(S.theme)}</div></div>`;
}
function tone(f, d, type, vol, when) { try { if (UI.mute) return; const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + (when || 0); o.type = type || "sine"; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.15, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) { } }
const SFX = {
  flip: v => { tone(220 + (v || 50) * 6, 0.25, "triangle", 0.12); },
  bad: () => { tone(160, 0.35, "sawtooth", 0.1); tone(110, 0.45, "sawtooth", 0.1, 0.12); },
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, "triangle", 0.12, i * 0.11)),
  pop: () => tone(880, 0.12, "sine", 0.08),
  round: () => { tone(392, 0.2, "triangle", 0.1); tone(587, 0.3, "triangle", 0.1, 0.15); }
};
function confetti(n) {
  const box = document.createElement("div"); box.className = "confetti"; const cols = ["#00e5ff", "#ff2bd6", "#f7c948", "#7ee36b", "#ff8a3d", "#a98bff"];
  box.innerHTML = Array.from({ length: n || 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};--x:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720}deg;animation-delay:${Math.random() * .5}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join("");
  document.body.appendChild(box); setTimeout(() => box.remove(), 4000);
}
function effects(prev) {
  if (!S) return;
  if (S.phase === "answer" && (!prev || prev.phase !== "answer" || prev.round !== S.round)) SFX.round();
  if (S.phase === "reveal" && prev && prev.phase === "reveal" && (S.revN || 0) > (prev.revN || 0)) {
    const r = S.res, list = r.order.slice(prev.revN || 0, S.revN), anyBad = coop() && list.some(id => r.wrong.includes(id));
    const c = cardBy(list[list.length - 1]); SFX.flip(c && c.v);
    if (anyBad) { setTimeout(SFX.bad, 350); UI.hurtT = Date.now() + 350; }
    if (S.revN >= (r.n || r.order.length) && r.order.length === (r.n || r.order.length)) { if (coop() && r.perfect) { setTimeout(() => { SFX.win(); confetti(); }, 500); } }
  }
  if (S.phase === "tshow" && prev && prev.phase === "tvote") { const x = S.tier.last; setTimeout(() => x.placed === x.real ? (SFX.win(), confetti(50)) : SFX.flip(50 + (5 - x.real) * 10), 500); }
  if (S.phase === "final" && prev && prev.phase !== "final" && S.won !== false) setTimeout(() => { SFX.win(); confetti(140); }, 300);
}

/* ---------- moldura ---------- */
const PH = { lobby: "Sala de espera", answer: "Respostas", order: "Montando a ordem", reveal: "Revelação", tvote: "Votação", tshow: "Resultado", tboard: "Tier list", final: "Fim de jogo" };
function render() {
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  const key = S ? S.phase + S.round + (S.tier ? S.tier.cur : "") : "home"; const sy = key === render.key ? window.scrollY : 0; render.key = key;
  const ch = document.querySelector(".chat .msgs"), atBottom = !ch || ch.scrollHeight - ch.scrollTop - ch.clientHeight < 40;
  $("#app").innerHTML = topBar() + `<main class="wrap">${S ? room() : homeView()}</main>` + (UI.rules ? rulesModal() : "") + vinheta();
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const ch2 = document.querySelector(".chat .msgs"); if (ch2 && atBottom) ch2.scrollTop = ch2.scrollHeight;
  clocks();
}
function topBar() {
  const mob = isMobile();
  const code = S ? `<span class="chip">${mob ? "" : "Sala "}<b>${esc(S.code)}</b><button class="btn sm ghost" data-a="copy" style="min-height:26px;padding:2px 8px">🔗${mob ? "" : " Link"}</button></span>` : "";
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}${S && mob ? "" : `<span>Sin<b>tonia</b></span>`}</div>${code}
    ${S && S.phase !== "lobby" && !mob ? `<span class="chip ph">${PH[S.phase] || ""}</span>` : ""}<span class="spacer"></span>
    <button class="btn sm ghost" data-a="mute" title="Som">${UI.mute ? "🔇" : "🔊"}</button><button class="btn sm ghost" data-a="rules">${mob ? "?" : "Como funciona"}</button>
    ${S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"}" data-a="leave">${UI.leaveAsk ? "Sair mesmo?" : "Sair"}</button>` : ""}</div></header>`;
}
function room() {
  const v = { lobby: lobbyView, answer: answerView, order: orderView, reveal: revealView, tvote: tvoteView, tshow: tshowView, tboard: tboardView, final: finalView }[S.phase];
  const spect = !me() ? `<div class="flash" style="margin-top:14px">👀 ${S.phase === "lobby" ? (S.players.length >= 16 ? "Sala cheia (16 jogadores). Você está assistindo." : "Entrando na sala...") : "A partida já começou: você está assistindo. Na próxima partida você entra."}</div>` : "";
  if (S.phase === "lobby") return spect + lobbyView();
  return spect + `<div class="side"><div class="col">${v ? v() : ""}</div><aside class="col">${sidePanel()}</aside></div>`;
}
function sidePanel() {
  const rk = S.players.slice().sort((a, b) => b.pts - a.pts);
  const score = coop() ? `<div class="card col"><h3>Grupo</h3><div class="row">${livesHTML()}<span class="muted small">${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")}</span></div>${S.coop.hist.length ? `<div class="hist">${S.coop.hist.map(h => `<div><span class="muted">R${h.round}</span> <span class="el">${esc(h.theme)}</span> <b class="${h.lost ? "bad" : "ok"}">${h.lost ? "−" + h.lost : "✓"}</b></div>`).join("")}</div>` : ""}<div class="row wrapchips">${S.players.map(p => `<span class="${online(p.pid) ? "" : "off"}">${tag(p.pid)}</span>`).join("")}</div></div>`
    : `<div class="card col"><h3>Placar</h3><div class="board">${rk.map((p, i) => `<div class="${p.pid === MYPID ? "mine" : ""} ${online(p.pid) ? "" : "off"}"><span class="pos num">${i + 1}</span>${tag(p.pid)}<span class="spacer"></span><b class="num">${p.pts}</b></div>`).join("")}</div></div>`;
  return score + chatBox();
}
function chatBox() { return `<div class="card chat col"><h3>Resenha</h3><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1" autocomplete="off"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }

/* ---------- início ---------- */
function homeView() {
  const total = CATS.reduce((n, c) => n + c.list.length, 0);
  const sample = [["Seleções do mundo", "mais fraca", "mais forte"]];
  return `<section class="hero2 sin"><div class="lights"><i></i><i></i></div><div class="hcol">
    <div class="hbrand">${LOGO}<span>Sin<b>tonia</b></span></div>
    <h1>Pense no número.<br><em>Entre na sintonia.</em></h1>
    <p>O jogo de temas para jogar online com os amigos. Cada um recebe um número ou um tier secreto e responde algo do tema na mesma medida. Depois o grupo conversa, ordena e descobre quem estava na mesma frequência.</p>
    <div class="row hcta"><a class="btn gold big" href="#jogar">Jogar agora</a><button class="btn big" data-a="rules">Como funciona</button></div>
    <div class="hstats"><div><b class="num">${total}</b><span>temas</span></div><div><b class="num">${CATS.length}</b><span>categorias</span></div><div><b class="num">2</b><span>modos</span></div><div><b class="num">16</b><span>jogadores por sala</span></div></div></div>
    <div class="demo"><div class="dth"><small>⚽ Futebol</small><b>${sample[0][0]}</b>${`<div class="scale"><span><b>1</b>${sample[0][1]}</span><i></i><span class="r">${sample[0][2]}<b>100</b></span></div>`}</div>
      <div class="dcards">${[[7, "Venezuela", "Igão"], [58, "Japão", "Lu"], [96, "Brasil", "Dani"]].map(([v, a, n], k) => `<div class="dc" style="--d:${k}">${numCard(v)}<span class="ans">“${a}”</span><small>${n}</small></div>`).join("")}</div></div></section>
  <div class="marquee"><div class="mtrack">${CATS.concat(CATS).map(c => `<span class="mq"><i>${c.ic}</i><b>${esc(c.name)}</b><em class="num">${c.list.length}</em></span>`).join("")}</div></div>
  <div class="sec"><h2>Dois jeitos de jogar</h2></div>
  <div class="grid2 modes">
    <div class="card col mode m-esc"><div class="row"><div class="mini-cards">${numCard(12)}${numCard(81)}</div><div><span class="kick">Modo 1</span><h3>Escala</h3><span class="muted small">Inspirado no jogo de cartas Ito</span></div></div>
      <ol class="steps2"><li>Cada um recebe um número secreto de <b>1 a 100</b>. Ninguém repete.</li><li>Sai um tema e cada um responde algo que combine com o seu número.</li><li>O grupo conversa e monta a lista: <b>maior no topo, menor na base</b>.</li><li>Os números são revelados um por um, de baixo pra cima.</li></ol>
      <div class="row"><span class="pill">🤝 Cooperativo: o grupo tem vidas</span><span class="pill">🏆 Individual: cada um monta a sua ordem</span></div></div>
    <div class="card col mode m-tier"><div class="row"><div class="mini-cards">${tierCard(0)}${tierCard(3)}</div><div><span class="kick">Modo 2</span><h3>Tier List</h3><span class="muted small">Do S ao F, com votação</span></div></div>
      <ol class="steps2"><li>Cada um recebe um tier secreto: <b>S, A, B, C, D ou F</b>. Pode repetir.</li><li>Sai um tema e cada um responde algo daquele nível.</li><li>As cartas são julgadas uma por vez: todos votam no tier, menos o dono.</li><li>A carta vai para o tier mais votado e o tier real é revelado.</li></ol>
      <div class="row"><span class="pill">🎯 Acertou o tier: +2</span><span class="pill">🗣️ Sua carta no tier certo: +3</span></div></div></div>
  ${UI.invite ? `<div class="flash invite" style="margin-top:18px">🎟️ Você foi convidado para a sala <b>${esc(UI.invite)}</b>. Coloque seu nome e clique em <b>Entrar</b>.</div>` : ""}
  <div class="card col play on" id="jogar" style="margin-top:22px">
    <div class="row"><span class="pi">🌐</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o link para os amigos. Cada um joga no próprio celular.</span></div></div>
    <div class="grid2"><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Seu ícone<div class="avs">${AVS.map(a => `<button class="${(store("sin_av") || "") === a ? "on" : ""}" data-a="av" data-k="${a}">${a}</button>`).join("")}</div></div></div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="text" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${esc(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>
  <div class="sec"><h2>${total} temas em ${CATS.length} categorias</h2></div>
  <div class="catgrid">${CATS.map(c => `<div class="cat"><i>${c.ic}</i><b>${esc(c.name)}</b><small>${[...new Set(c.list.map(x => x.t))].slice(0, 3).map(esc).join(" · ")}…</small><em class="num">${c.list.length}</em></div>`).join("")}</div>`;
}

/* ---------- sala de espera ---------- */
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, all = !st.cats.length;
  const nThemes = CATS.filter(c => all || st.cats.includes(c.id)).reduce((n, c) => n + c.list.length, 0);
  const modeTxt = st.mode === "tier" ? "Tier List" : st.play === "coop" ? "Escala cooperativa" : "Escala individual";
  return banner("Sala de espera", `Sala ${esc(S.code)}`, "Manda o link pros amigos: quem abrir entra direto na sala.", `<button class="btn sm gold" data-a="copy">🔗 ${isMobile() ? "Enviar link" : "Copiar link da sala"}</button><span class="pill">${S.players.length}/16 jogadores</span><span class="pill">${modeTxt}</span>`) +
  `<div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>Modo de jogo</h3>${h ? "" : `<span class="muted small">(o anfitrião escolhe)</span>`}</div>
      <div class="grid2 modepick">
        <button class="mp ${st.mode === "escala" ? "on" : ""}" data-a="set" data-k="mode" data-v="escala" ${dis ? "disabled" : ""}><span class="mini-cards">${numCard(23)}${numCard(77)}</span><b>Escala</b><small>Números de 1 a 100, o maior no topo</small></button>
        <button class="mp ${st.mode === "tier" ? "on" : ""}" data-a="set" data-k="mode" data-v="tier" ${dis ? "disabled" : ""}><span class="mini-cards">${tierCard(0)}${tierCard(4)}</span><b>Tier List</b><small>Tiers de S a F, com votação</small></button></div>
      ${st.mode === "escala" ? `<label class="f">Como o grupo joga${seg("play", st.play, [["coop", "🤝 Cooperativo (vidas)"], ["solo", "🏆 Individual (pontos)"]], dis)}</label>
        <p class="muted small" style="margin:0">${st.play === "coop" ? "Todos montam juntos uma única ordem. Cada carta com uma menor acima dela custa uma vida, e rodada perfeita dá uma vida de volta. Sobrevivam até a última rodada." : "Depois das respostas, cada um monta em segredo a sua ordem das cartas dos outros. Posição exata: +2. Errou por uma: +1. E se a maioria acertar a posição da sua carta, você ganha +2 por responder bem."}</p>` : `<p class="muted small" style="margin:0">Votou no tier real da carta: +2 (vizinho: +1). Sua carta ficou no seu tier real: +3 (vizinho: +1). Empate na votação: vale o tier mais perto da média dos votos.</p>`}
      <div class="grid2">
        <label class="f">Rodadas${seg("rounds", st.rounds, [[3, "3"], [5, "5"], [8, "8"], [10, "10"]], dis)}</label>
        <label class="f">Cartas por jogador${seg("cards", st.cards, [[1, "1"], [2, "2"], ["up", "1 → 2"]], dis)}</label>
        ${coop() ? `<label class="f">Vidas do grupo${seg("lives", st.lives, [[2, "2"], [3, "3"], [5, "5"]], dis)}</label>` : ""}
        <label class="f">Tempo para responder${seg("tAns", st.tAns, [[60, "60s"], [90, "90s"], [150, "2min30"], [0, "Livre"]], dis)}</label>
        ${st.mode === "escala" ? `<label class="f">Tempo para ordenar${seg("tOrd", st.tOrd, [[120, "2min"], [180, "3min"], [300, "5min"], [0, "Livre"]], dis)}</label>` : `<label class="f">Tempo de votação por carta${seg("tVote", st.tVote, [[30, "30s"], [45, "45s"], [90, "90s"], [0, "Livre"]], dis)}</label>`}
      </div></div>
    <div class="card col"><div class="row"><h3>Categorias</h3><span class="pill">${nThemes} temas</span><span class="spacer"></span>${h && !all ? `<button class="btn sm" data-a="set" data-k="allcats" data-v="1">Marcar todas</button>` : ""}</div>
      <div class="catpick">${CATS.map(c => `<button class="${all || st.cats.includes(c.id) ? "on" : ""}" data-a="set" data-k="cat" data-v="${c.id}" ${dis ? "disabled" : ""}><i>${c.ic}</i><span>${esc(c.name)}</span><em>${c.list.length}</em></button>`).join("")}</div>
      ${h ? `<span class="muted small">Toque para ligar e desligar. O anfitrião também pode trocar o tema ou escrever um tema próprio durante a partida.</span>` : ""}</div>
  </div><div class="col">
    <div class="card col"><div class="row"><h3>Jogadores</h3><span class="pill">${S.players.length}/16</span></div>
      <div class="people">${S.players.map(p => `<div class="${online(p.pid) ? "" : "off"}">${tag(p.pid, p.pid === S.hostPid ? " 👑" : "")}${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}<span class="spacer"></span>${h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}" title="Tirar da sala">✕</button>` : ""}</div>`).join("")}</div>
      ${me() ? `<div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1" autocomplete="off"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
      ${h ? `<button class="btn gold big" data-a="start" ${S.players.length < 2 ? "disabled" : ""}>${S.players.length < 2 ? "Precisa de pelo menos 2 jogadores" : "Começar partida"}</button>` : `<div class="flash small">Esperando o anfitrião começar a partida.</div>`}</div>
    ${chatBox()}</div></div>`;
}

/* ---------- respostas ---------- */
function answerView() {
  const mine = S.cards.filter(c => c.pid === MYPID), h = isHost();
  const others = S.players.map(p => { const cs = S.cards.filter(c => c.pid === p.pid), done = cs.every(c => c.ans || c.done); return `<span class="stat ${done ? "done" : ""}">${tag(p.pid)}${done ? "✓" : "…"}</span>`; }).join("");
  const tools = h ? `<div class="row hosttools"><button class="btn sm" data-a="reroll">🎲 Sortear outro tema</button><button class="btn sm ${UI.custom ? "gold" : ""}" data-a="customopen">✍️ Escrever um tema</button><button class="btn sm ghost" data-a="next">Encerrar respostas</button></div>
    ${UI.custom ? `<div class="custom grid3"><label class="f">Tema<input type="text" id="ct" maxlength="70" placeholder="Ex.: Lanches do McDonald's" autocomplete="off"></label><label class="f">Ponta baixa (${tierMode() ? "F" : "1"})<input type="text" id="clo" maxlength="30" placeholder="pior" autocomplete="off"></label><label class="f">Ponta alta (${tierMode() ? "S" : "100"})<input type="text" id="chi" maxlength="30" placeholder="melhor" autocomplete="off"></label><button class="btn gold" data-a="custom">Usar este tema</button></div>` : ""}` : "";
  return themeBanner(tools) +
    (mine.length ? `<div class="sec"><h2>${mine.length > 1 ? "Suas cartas" : "Sua carta"}</h2><span class="muted small">Só você vê. Responda algo do tema que combine com ${tierMode() ? "o seu tier" : "o seu número"}.</span></div>
    <div class="mycards">${mine.map((c, k) => `<div class="card myc"><div class="deal" style="${animDelay(S.phaseT + VIN_MS - 400)}">${secretCard(c, { label: tierMode() ? tierHint(c.v) : numHint(c.v) })}</div><div class="col" style="flex:1">
      ${c.ans && UI.draft[c.id] == null ? `<div class="sent"><span class="muted small">Sua resposta</span><b>“${esc(c.ans)}”</b><button class="btn sm ghost" data-a="edit" data-k="${c.id}">Editar</button></div>`
        : `<label class="f" for="a_${c.id}">Sua resposta ${mine.length > 1 ? k + 1 : ""}<input type="text" id="a_${c.id}" data-draft="${c.id}" maxlength="60" value="${esc(UI.draft[c.id] != null ? UI.draft[c.id] : c.ans)}" placeholder="Ex.: ${esc(example())}" autocomplete="off" enterkeyhint="send"></label><button class="btn gold" data-a="ans" data-k="${c.id}">Enviar resposta</button>`}
      </div></div>`).join("")}</div>` : "") +
    `<div class="card col"><h3>Quem já respondeu</h3><div class="row wrapchips">${others}</div></div>`;
}
function numHint(v) { return v <= 10 ? "lá embaixo" : v <= 30 ? "baixo" : v <= 45 ? "meio pra baixo" : v <= 55 ? "bem no meio" : v <= 70 ? "meio pra cima" : v <= 90 ? "alto" : "lá em cima"; }
function tierHint(v) { return ["o topo", "muito bom", "bom", "mediano", "fraco", "o fundo"][v]; }
function example() { const e = { futebol: "Neymar", comida: "Lasanha", animais: "Capivara", lugares: "Paris" }; return (S.theme && e[S.theme.cat]) || "sua resposta"; }

/* ---------- ordem (escala): o MAIOR fica no topo ---------- */
function cardBack(cls) { return `<div class="cback ${cls || ""}"><span>${LOGO}</span></div>`; }
function ladderEnds(inner) { return `<div class="ladder"><div class="rail"><i></i></div><div class="lend hi"><b>${tierMode() ? "S" : "100"}</b>${esc(S.theme.hi)}<span>topo</span></div>${inner}<div class="lend lo"><b>${tierMode() ? "F" : "1"}</b>${esc(S.theme.lo)}<span>base</span></div></div>`; }
function orderView() {
  const co = coop(), list = co ? S.order : (S.priv[MYPID] || []);
  const mine = S.cards.filter(c => c.pid === MYPID);
  const intro = co ? `Todo mundo mexe na mesma lista. O <b>maior</b> fica no topo e o <b>menor</b> na base. Conversem, discutam e, quando concordarem, todos confirmam.`
    : `Monte <b>a sua</b> ordem das cartas dos outros, em segredo: o maior no topo, o menor na base. Pode conversar à vontade (e blefar).`;
  const rows = list.map((id, i) => ({ id, i })).reverse().map(({ id, i }) => orderRow(id, i, list.length)).join("");
  return themeBanner() + `<div class="tip"><span>💡</span><div>${intro} <span class="muted">Toque numa carta e depois no lugar para onde ela vai, ou use as setas.</span></div></div>
    ${!co && mine.length ? `<div class="row ref"><span class="muted small">Sua referência:</span>${mine.map(c => `<span class="refc">${numCard(c.v, { cls: "xs" })}“${esc(c.ans)}”</span>`).join("")}</div>` : ""}
    ${ladderEnds(rows)}
    ${!co ? `<p class="muted small">${S.privDone || 0} jogadores montando. Cada ordem só aparece no fim.</p>` : ""}
    ${readyBtn(co ? "Confirmar a ordem do grupo" : "Minha ordem está pronta", co ? "Confirmado ✓ (se alguém mexer, desconfirma)" : undefined)}`;
}
function orderRow(id, i, n) {
  const c = cardBy(id), mineC = c.pid === MYPID, sel = UI.sel === id, lm = S.lastMove && S.lastMove.id === id && now() - S.lastMove.t < 2500;
  return `<div class="orow ${sel ? "sel" : ""} ${UI.sel && !sel ? "target" : ""} ${lm ? "moved" : ""} ${mineC ? "mine" : ""}" data-a="pick" data-k="${id}" data-i="${i}" style="--c:${pl(c.pid).color}">
    <span class="pos num">${i + 1}º</span>${mineC ? numCard(c.v, { cls: "xs" }) : cardBack("xs")}
    <div class="otxt"><b>${esc(c.ans)}</b>${tag(c.pid)}</div>
    <div class="arrows"><button class="btn sm ghost" data-a="mv" data-k="${id}" data-d="1" ${i === n - 1 ? "disabled" : ""} aria-label="Subir">▲</button><button class="btn sm ghost" data-a="mv" data-k="${id}" data-d="-1" ${i === 0 ? "disabled" : ""} aria-label="Descer">▼</button></div></div>`;
}
function moveTo(id, to) {
  if (coop()) { act({ t: "move", id, to }); const L = S.order, i = L.indexOf(id); L.splice(i, 1); L.splice(to, 0, id); S.lastMove = { id, t: now() }; }
  else { const L = (S.priv[MYPID] || []).slice(), i = L.indexOf(id); L.splice(i, 1); L.splice(to, 0, id); S.priv[MYPID] = L; act({ t: "myorder", list: L }); }
  render();
}

/* ---------- revelação: de baixo pra cima, uma por vez ---------- */
function animDelay(t0) { return `animation-delay:${-Math.max(0, now() - (t0 || 0))}ms`; }
function revealView() {
  const r = S.res, co = coop(), n = r.n || r.order.length, k = Math.min(S.revN || 0, n), all = k >= n, fresh = now() - (S.revT || 0) < 1600;
  const rows = [];
  for (let i = n - 1; i >= 0; i--) {
    const id = r.order[i], c = id && cardBy(id), on = i < k && c && c.v != null, isNew = on && i === k - 1 && fresh;
    const bad = co && on && r.wrong.includes(id);
    if (!c) { rows.push(`<div class="orow rv slot"><span class="pos num">${i + 1}º</span>${cardBack("xs")}<div class="otxt"><b class="muted">?</b></div></div>`); continue; }
    rows.push(`<div class="orow rv ${on ? "on" : ""} ${isNew ? "now" : ""} ${bad ? "bad" : co && on ? "good" : ""} ${i === k ? "next" : ""}" style="--c:${pl(c.pid).color};${isNew ? animDelay(S.revT) : ""}">
      <span class="pos num">${i + 1}º</span><div class="flip ${on ? "open" : ""}" style="${isNew ? animDelay(S.revT) : ""}">${cardBack("xs")}${on ? numCard(c.v, { cls: "xs" }) : ""}</div>
      <div class="otxt"><b>${esc(c.ans)}</b>${tag(c.pid)}</div>${bad ? `<span class="mark">💔</span>` : co && on ? `<span class="mark">✓</span>` : i === k ? `<span class="mark nx">⏳</span>` : ""}</div>`);
  }
  const prog = `<div class="revprog"><div class="dots">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? (co && r.wrong.includes(r.order[i]) ? "bad" : "on") : ""}"></i>`).join("")}</div><span>${all ? "Tudo revelado" : `Revelando ${k + 1}º de ${n}`}</span>
    ${!all ? (isHost() ? `<button class="btn sm gold" data-a="revnext">Revelar próxima</button><button class="btn sm ghost" data-a="revall">Revelar todas</button>` : "") + dlEl(S.dl) : ""}</div>`;
  let res = "";
  if (all && co) res = r.perfect ? `<div class="result good pop"><b>Sintonia perfeita!</b><span>Ninguém fora do lugar. O grupo ganhou uma vida.</span>${livesHTML()}</div>`
    : `<div class="result bad pop"><b>${r.lost} ${plural(r.lost, "carta fora", "cartas fora")} de ordem</b><span>Cada carta com uma menor acima dela custa uma vida. ${r.lives <= 0 ? "As vidas acabaram!" : "Ainda dá!"}</span>${livesHTML()}</div>`;
  if (all && !co && r.gain) {
    const rk = S.players.slice().sort((a, b) => (r.gain[b.pid].order + r.gain[b.pid].bonus) - (r.gain[a.pid].order + r.gain[a.pid].bonus));
    const mine = (r.priv && r.priv[MYPID]) || [];
    res = `<div class="card col pop"><h3>Pontos da rodada</h3><div class="board">${rk.map(p => { const g = r.gain[p.pid]; return `<div class="${p.pid === MYPID ? "mine" : ""}">${tag(p.pid)}<span class="spacer"></span><span class="muted small">ordem +${g.order}${g.bonus ? ` · resposta clara +${g.bonus}` : ""}</span><b class="num">+${g.order + g.bonus}</b></div>`; }).join("")}</div></div>
    ${mine.length ? `<div class="card col"><h3>A sua ordem (do maior para o menor)</h3><div class="mineorder">${mine.slice().reverse().map(id => { const c = cardBy(id), i = mine.indexOf(id), tr = mine.slice().sort((a, b) => cardBy(a).v - cardBy(b).v).indexOf(id), d = Math.abs(i - tr); return `<span class="${d === 0 ? "ok" : d === 1 ? "near" : "bad"}">${numCard(c.v, { cls: "xs" })}${esc(c.ans)}</span>`; }).join("")}</div></div>` : ""}`;
  }
  return themeBanner() + `<div class="sec"><h2>${co ? "A ordem do grupo" : "A ordem verdadeira"}</h2><span class="muted small">de baixo pra cima</span></div>${prog}
    ${ladderEnds(rows.join(""))}${res}${all ? readyBtn(S.round >= S.settings.rounds || (co && r.lives <= 0) ? "Ver o resultado final" : "Próxima rodada") : ""}`;
}

/* ---------- tier list ---------- */
function tierRows(hl) {
  const done = S.tier.done; return `<div class="tiers">${TIER.map((t, i) => `<div class="trow"><span class="tl" style="--k:${TCOL[i]}">${t}</span><div class="titems">${done.filter(d => d.placed === i).map(d => { const c = cardBy(d.id); return `<span class="titem ${d.id === hl ? "hl" : ""} ${d.real === d.placed ? "hit" : ""}" style="--c:${pl(c.pid).color}">${esc(c.ans)}<small>${esc(pl(c.pid).name)}${d.real !== d.placed ? ` · era ${TIER[d.real]}` : " ✓"}</small></span>`; }).join("")}</div></div>`).join("")}</div>`;
}
function tvoteView() {
  const c = cardBy(S.tier.queue[S.tier.cur]), own = c.pid === MYPID, myV = S.tier.votes[MYPID];
  const vs = S.players.filter(p => p.pid !== c.pid), voted = S.tier.voted || [];
  return themeBanner() + `<div class="sec"><h2>Carta ${S.tier.cur + 1} de ${S.tier.queue.length}</h2><span class="muted small">Em que tier essa resposta fica?</span></div>
    <div class="card vcard" style="--c:${pl(c.pid).color}"><div class="vtop">${tag(c.pid)}<span class="spacer"></span>${own ? tierCard(c.v, { cls: "sm", label: "seu tier" }) : cardBack("sm")}</div><b class="big">“${esc(c.ans)}”</b></div>
    ${own ? `<div class="flash">É a sua carta: você não vota nela. Defenda (ou blefe) na conversa enquanto os outros decidem.</div>` : me() ? `<div class="vbtns">${TIER.map((t, i) => `<button class="${myV === i ? "on" : ""}" style="--k:${TCOL[i]}" data-a="vote" data-k="${i}">${t}</button>`).join("")}</div><p class="muted small">${myV != null ? "Voto registrado. Dá pra trocar até todos votarem." : "Toque no tier."}</p>` : ""}
    <div class="row wrapchips">${vs.map(p => `<span class="stat ${voted.includes(p.pid) ? "done" : ""}">${tag(p.pid)}${voted.includes(p.pid) ? "✓" : "…"}</span>`).join("")}${isHost() ? `<button class="btn sm ghost" data-a="next">Fechar votação</button>` : ""}</div>
    <div class="sec"><h3>Tier list da rodada</h3></div>${tierRows()}`;
}
function tshowView() {
  const r = S.tier.last, c = cardBy(r.id), mx = Math.max(1, ...r.cnt), hit = r.placed === r.real;
  const myG = r.pts[MYPID] || 0;
  return themeBanner() + `<div class="card vcard"><div class="vtop">${tag(c.pid)}<span class="spacer"></span><span class="muted small">Carta ${S.tier.cur + 1} de ${S.tier.queue.length}</span></div><b class="big">“${esc(c.ans)}”</b>
    <div class="vres"><div><small>O grupo colocou em</small>${tierCard(r.placed, { cls: "flipin" })}</div><div><small>O tier real era</small>${tierCard(r.real, { cls: "flipin d2" })}</div></div>
    <div class="result ${hit ? "good" : Math.abs(r.placed - r.real) === 1 ? "near" : "bad"}"><b>${hit ? "Na mosca!" : Math.abs(r.placed - r.real) === 1 ? "Quase!" : "Errou feio!"}</b>${me() ? `<span>${myG ? `Você ganhou <b>+${myG}</b>.` : "Você não pontuou nesta carta."}</span>` : ""}</div>
    <div class="bars">${TIER.map((t, i) => `<div><span class="tl" style="--k:${TCOL[i]}">${t}</span><i style="width:${r.cnt[i] / mx * 100}%;--k:${TCOL[i]}"></i><span class="who">${Object.entries(r.votes).filter(([p, v]) => v === i && p !== c.pid).map(([p]) => esc(pl(p).name)).join(", ")}</span></div>`).join("")}</div></div>
    ${readyBtn(S.tier.cur + 1 >= S.tier.queue.length ? "Ver a tier list" : "Próxima carta")}${dlEl(S.dl) ? `<p class="muted small">Segue sozinho em alguns segundos.</p>` : ""}`;
}
function tboardView() {
  const last = S.round >= S.settings.rounds;
  return themeBanner() + `<div class="sec"><h2>A tier list da rodada</h2><span class="muted small">✓ = ficou no tier certo</span></div>${tierRows()}${readyBtn(last ? "Ver o resultado final" : "Próxima rodada")}`;
}

/* ---------- fim ---------- */
function finalView() {
  const h = isHost(), again = h ? `<button class="btn gold big" data-a="again">Jogar de novo</button>` : `<span class="muted small">O anfitrião pode começar outra partida.</span>`;
  if (coop() && S.coop) {
    const won = S.won;
    return `<section class="endhero ${won ? "good" : "bad"}"><span class="kick">${won ? "Vitória do grupo" : "Fim de jogo"}</span><h1>${won ? "Vocês estão em sintonia!" : "Perderam a sintonia"}</h1><p>${won ? `Sobreviveram às ${S.settings.rounds} rodadas com ${S.coop.lives} ${plural(S.coop.lives, "vida", "vidas")} sobrando e ${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")}.` : `As vidas acabaram na rodada ${S.round}. ${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")} no caminho.`}</p>${livesHTML()}</section>
      <div class="card col"><h3>Rodadas</h3><div class="hist big">${S.coop.hist.map(x => `<div><span class="muted">Rodada ${x.round}</span> <span class="el">${esc(x.theme)}</span> <b class="${x.lost ? "bad" : "ok"}">${x.lost ? `−${x.lost} ${plural(x.lost, "vida", "vidas")}` : "Perfeita"}</b></div>`).join("")}</div></div><div class="row">${again}</div>`;
  }
  const rk = S.players.slice().sort((a, b) => b.pts - a.pts), top = rk.slice(0, 3), ord = [1, 0, 2].filter(i => top[i]);
  return `<section class="endhero"><span class="kick">Resultado final</span><h1>${esc(rk[0].name)} ${rk[1] && rk[1].pts === rk[0].pts ? "e cia. empataram" : "venceu!"}</h1><p>${tierMode() ? "Tier List" : "Escala individual"} · ${S.settings.rounds} rodadas</p>
    <div class="podium">${ord.map(i => { const p = top[i]; return `<div class="pd p${i + 1}" style="--c:${p.color}"><span class="av">${esc(p.av || p.name[0].toUpperCase())}</span><b>${esc(p.name)}</b><span class="num">${p.pts} ${plural(p.pts, "pt", "pts")}</span><i>${i + 1}º</i></div>`; }).join("")}</div></section>
    <div class="card col"><h3>Classificação</h3><div class="board">${rk.map((p, i) => `<div class="${p.pid === MYPID ? "mine" : ""}"><span class="pos num">${i + 1}</span>${tag(p.pid)}<span class="spacer"></span><b class="num">${p.pts}</b></div>`).join("")}</div></div><div class="row">${again}</div>`;
}

/* ---------- como funciona ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox col" data-stop="1"><div class="row"><h2>Como funciona</h2><span class="spacer"></span><button class="btn sm" data-a="rulesclose">Fechar</button></div>
  <h3>🎚️ Escala</h3><ul><li>Cada jogador recebe um número secreto de 1 a 100. Ninguém tem número repetido.</li><li>Sai um tema, por exemplo <i>Seleções do mundo (1 = mais fraca, 100 = mais forte)</i>. Quem tirou 7 pode responder “Venezuela”; quem tirou 96, “Brasil”.</li><li>Todo mundo vê as respostas, mas não os números. O grupo conversa e monta a lista com o maior no topo e o menor na base.</li><li>Os números são revelados um por um, de baixo pra cima.</li></ul>
  <p><b>Cooperativo:</b> uma única ordem para o grupo todo. Cada carta que tem uma carta menor acima dela custa uma vida (igual ao Ito). Rodada perfeita devolve uma vida. Sobrevivam até o fim.</p>
  <p><b>Individual:</b> cada um monta em segredo a sua ordem das cartas dos outros. Posição exata +2, errou por uma +1. Se a maioria acertar a posição exata da sua carta, você ganha +2 por responder bem.</p>
  <h3>🏆 Tier List</h3><ul><li>Cada jogador recebe um tier secreto: S, A, B, C, D ou F. Pode repetir.</li><li>Cada um responde algo do tema que combine com o seu tier.</li><li>As cartas são julgadas uma por vez. Todo mundo vota no tier, menos o dono da carta.</li><li>A carta vai para o tier mais votado. Empate: vale o tier mais perto da média dos votos.</li><li>Votou no tier real: +2 (vizinho: +1). Sua carta ficou no seu tier real: +3 (vizinho: +1).</li></ul>
  <h3>Dicas</h3><ul><li>Joguem em call: a graça é discutir. O app guarda as respostas e monta a lista.</li><li>O anfitrião pode sortear outro tema ou escrever um tema próprio na hora.</li><li>“Cartas por jogador 1 → 2”: na segunda metade da partida cada um recebe 2 cartas.</li></ul></div></div>`;
}

/* ---------- relógios e animação ---------- */
function clocks() {
  document.querySelectorAll("[data-dl]").forEach(el => { const d = +el.dataset.dl; if (!d) { el.textContent = ""; return; } const s = Math.max(0, Math.ceil((d - now()) / 1000)); el.textContent = s >= 60 ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : s + "s"; el.classList.toggle("hot", s <= 10); });
}
setInterval(() => {
  clocks();
  if (!S) return;
  const v = vinOn(); if (v !== UI.vinWas) { UI.vinWas = v; render(); }
}, 250);

/* ---------- cliques ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-a]"); if (!el) return;
  const stop = e.target.closest("[data-stop]"); if (stop && el.contains(stop) && el !== stop) return;
  const a = el.dataset.a, k = el.dataset.k;
  if (el.tagName === "A") return;
  e.preventDefault();
  switch (a) {
    case "home": if (!S) window.scrollTo(0, 0); break;
    case "rules": UI.rules = true; render(); break;
    case "rulesclose": UI.rules = false; render(); break;
    case "av": store("sin_av", store("sin_av") === k ? null : k); render(); break;
    case "create": case "join": case "rejoin": {
      const nm = ($("#nm") ? $("#nm").value : UI.name).trim(); if (!nm) { UI.err = "Coloque o seu nome."; render(); return; }
      UI.name = nm; store("sin_name", nm); UI.err = "";
      const code = a === "create" ? newCode() : a === "rejoin" ? k : ($("#code").value || "").trim().toUpperCase();
      if (!/^[A-Z]{4}$/.test(code)) { UI.err = "O código tem 4 letras."; render(); return; }
      NET.joined = false; history.replaceState(null, "", "?sala=" + code); srvConnect(code, a === "create"); toast(a === "create" ? "Criando a sala..." : "Entrando..."); break;
    }
    case "copy": copyLink(); break;
    case "leave": if (!UI.leaveAsk) { UI.leaveAsk = true; render(); setTimeout(() => { UI.leaveAsk = false; render(); }, 3000); } else { UI.leaveAsk = false; leaveRoom(); } break;
    case "set": act({ t: "set", k, v: el.dataset.v }); break;
    case "kick": act({ t: "kick", pid: k }); break;
    case "rename": { const v = $("#rn").value.trim(); if (v) { UI.name = v; store("sin_name", v); act({ t: "rename", name: v }); } break; }
    case "start": act({ t: "start" }); break;
    case "chat": sendChat(); break;
    case "ans": sendAns(k); break;
    case "edit": UI.draft[k] = cardBy(k).ans; render(); { const i = $("#a_" + k); if (i) i.focus(); } break;
    case "reroll": act({ t: "reroll" }); break;
    case "customopen": UI.custom = !UI.custom; render(); break;
    case "custom": { const title = $("#ct").value.trim(); if (!title) { toast("Escreva o tema."); return; } act({ t: "custom", title, lo: $("#clo").value, hi: $("#chi").value }); UI.custom = false; break; }
    case "pick": {
      if (e.target.closest("[data-a=mv]")) return;
      if (!me()) return;
      if (!UI.sel) { UI.sel = k; render(); return; }
      if (UI.sel === k) { UI.sel = null; render(); return; }
      const id = UI.sel; UI.sel = null; moveTo(id, +el.dataset.i); break;
    }
    case "mv": { if (!me()) return; const L = coop() ? S.order : S.priv[MYPID]; const i = L.indexOf(k); UI.sel = null; moveTo(k, Math.max(0, Math.min(L.length - 1, i + +el.dataset.d))); break; }
    case "revnext": act({ t: "revnext" }); break;
    case "revall": act({ t: "revall" }); break;
    case "mute": UI.mute = !UI.mute; store("sin_mute", UI.mute ? "1" : null); render(); break;
    case "vin": UI.vinSeen = S.round; render(); break;
    case "ready": act({ t: "ready" }); break;
    case "next": act({ t: "next" }); break;
    case "vote": act({ t: "vote", v: +k }); S.tier.votes[MYPID] = +k; render(); break;
    case "again": act({ t: "again" }); break;
  }
});
document.addEventListener("input", e => { const d = e.target.dataset && e.target.dataset.draft; if (d) UI.draft[d] = e.target.value; if (e.target.id === "nm") UI.name = e.target.value; });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && UI.rules) { UI.rules = false; render(); return; }
  if (e.key !== "Enter") return;
  if (e.target.id === "chatin") { e.preventDefault(); sendChat(); }
  else if (e.target.dataset && e.target.dataset.draft) { e.preventDefault(); sendAns(e.target.dataset.draft); }
  else if (e.target.id === "code") { e.preventDefault(); document.querySelector("[data-a=join]").click(); }
});
function sendChat() { const i = $("#chatin"); if (!i || !i.value.trim()) return; act({ t: "chat", txt: i.value }); i.value = ""; }
function sendAns(id) { const i = $("#a_" + id); const v = (i ? i.value : UI.draft[id] || "").trim(); if (!v) { toast("Escreva a sua resposta."); return; } act({ t: "ans", id, txt: v }); const c = cardBy(id); if (c) c.ans = v; delete UI.draft[id]; render(); }
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && NET.code && (!NET.ws || NET.ws.readyState > 1)) { NET.ws = null; srvConnect(NET.code, false); } });
window.addEventListener("resize", () => { clearTimeout(UI.rs); UI.rs = setTimeout(render, 200); });

/* ---------- início ---------- */
(function boot() {
  const q = new URLSearchParams(location.search), sala = (q.get("sala") || "").toUpperCase();
  if (/^[A-Z]{4}$/.test(sala)) { if (UI.name && window.CG_SERVER) { srvConnect(sala, false); } else UI.invite = sala; }
  render();
})();
