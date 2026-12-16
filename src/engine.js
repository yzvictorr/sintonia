/* ===== Sintonia: regras do jogo =====
   Roda no servidor da sala (Cloudflare) e nos testes. O estado S fica só no servidor;
   cada jogador recebe view(S, pid), sem os números e tiers secretos dos outros. */

const TIERS = ["S", "A", "B", "C", "D", "F"];
const COLORS = ["#00e5ff", "#ff2bd6", "#f7c948", "#19c37d", "#ff7a45", "#a98bff", "#ff4d61", "#3fa9f5", "#c6f432", "#ff9ecb", "#2fe0c0", "#ffd24a", "#8b9dff", "#ff6b9e", "#7ee787", "#ffb86b"];
const MAX_PLAYERS = 16;
const DEF = { mode: "escala", play: "coop", cats: [], rounds: 5, cards: 1, lives: 3, tAns: 90, tOrd: 180, tVote: 45 };

function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }

function newGame(code, pid, name) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", settings: Object.assign({}, DEF), players: [], round: 0, theme: null, used: [], cards: [], chat: [], log: [], on: {}, rev: 0, seqs: {}, uid: code + ":" + Date.now() };
  addPlayer(S, pid, name);
  return S;
}
function addPlayer(S, pid, name) {
  if (S.players.some(p => p.pid === pid)) return false;
  if (S.players.length >= MAX_PLAYERS) return false;
  const used = new Set(S.players.map(p => p.color));
  const color = COLORS.find(c => !used.has(c)) || COLORS[S.players.length % COLORS.length];
  S.players.push({ pid, name: cleanTxt(name, 16) || "Jogador", color, av: "", pts: 0, ready: false });
  return true;
}
function P(S, pid) { return S.players.find(p => p.pid === pid); }
function addLog(S, t, k) { S.log.push({ t, k: k || "" }); if (S.log.length > 40) S.log.splice(0, S.log.length - 40); }
function isOn(S, pid) { return !S.on || S.on[pid] !== 0; } // sem informação = online

/* ---------- temas ---------- */
function themePool(S) {
  const sel = S.settings.cats && S.settings.cats.length ? S.settings.cats : CATS.map(c => c.id);
  const pool = [];
  CATS.forEach(c => { if (sel.includes(c.id)) c.list.forEach((th, i) => pool.push(Object.assign({ cat: c.id, key: c.id + ":" + i }, th))); });
  return pool;
}
function drawTheme(S) {
  const pool = themePool(S); let free = pool.filter(x => !S.used.includes(x.key));
  if (!free.length) { S.used = S.used.filter(k => !pool.some(x => x.key === k)); free = pool; }
  const th = free[rnd(free.length)]; S.used.push(th.key); return th;
}

/* ---------- rodadas ---------- */
function cardsPer(S) { const c = S.settings.cards; if (c === "up") return S.round > Math.ceil(S.settings.rounds / 2) ? 2 : 1; return clamp(+c || 1, 1, 3); }
function dealTiers(n) {
  const minDistinct = Math.min(n, 4), maxEach = Math.max(1, Math.ceil(n / 3));
  for (let k = 0; k < 200; k++) {
    const t = Array.from({ length: n }, () => rnd(6)), cnt = [0, 0, 0, 0, 0, 0]; t.forEach(x => cnt[x]++);
    if (new Set(t).size >= minDistinct && Math.max(...cnt) <= maxEach) return t;
  }
  return Array.from({ length: n }, (_, i) => i % 6);
}
function startRound(S, t) {
  S.round++; S.theme = drawTheme(S); S.res = null; S.tier = null; S.order = null; S.priv = {};
  const per = cardsPer(S), cards = [];
  S.players.forEach(p => { for (let k = 0; k < per; k++) cards.push({ id: "c" + S.round + "_" + cards.length, pid: p.pid, v: 0, ans: "" }); });
  if (S.settings.mode === "escala") { const nums = shuffle(Array.from({ length: 100 }, (_, i) => i + 1)); cards.forEach((c, i) => c.v = nums[i]); }
  else { const ts = dealTiers(cards.length); cards.forEach((c, i) => c.v = ts[i]); }
  S.cards = cards; S.phase = "answer"; S.phaseT = t; S.dl = S.settings.tAns ? t + S.settings.tAns * 1000 : 0;
  S.players.forEach(p => p.ready = false);
  addLog(S, `Rodada ${S.round}: ${S.theme.t}`, "round");
}
function allAnswered(S) { return S.cards.every(c => c.ans || !isOn(S, c.pid)); }
function fillBlank(S) { S.cards.forEach(c => { if (!c.ans) c.ans = "(sem resposta)"; }); }

function toOrder(S, t) {
  fillBlank(S);
  if (S.settings.mode === "tier") return toTierVote(S, t);
  S.phase = "order"; S.phaseT = t; S.dl = S.settings.tOrd ? t + S.settings.tOrd * 1000 : 0;
  S.players.forEach(p => p.ready = false);
  if (S.settings.play === "coop") S.order = shuffle(S.cards.map(c => c.id));
  else { S.priv = {}; S.players.forEach(p => { S.priv[p.pid] = shuffle(S.cards.filter(c => c.pid !== p.pid).map(c => c.id)); }); }
}
// maior subsequência crescente: as cartas fora dela são as que estavam no lugar errado
function lisKeep(vals) {
  const n = vals.length, len = Array(n).fill(1), prev = Array(n).fill(-1);
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (vals[j] < vals[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
  let best = -1; for (let i = 0; i < n; i++) if (best < 0 || len[i] > len[best]) best = i;
  const keep = new Set(); for (let i = best; i >= 0; i = prev[i]) keep.add(i); return keep;
}
function card(S, id) { return S.cards.find(c => c.id === id); }
const REV_FIRST = 2200, REV_MS = 4200;
function toReveal(S, t) {
  S.phase = "reveal"; S.phaseT = t; S.players.forEach(p => p.ready = false);
  S.revN = 0; S.dl = t + REV_FIRST;
  const truth = S.cards.slice().sort((a, b) => a.v - b.v).map(c => c.id);
  if (S.settings.play === "coop") {
    // regra do Ito: uma carta está errada se tem alguma carta MENOR colocada acima dela
    const vals = S.order.map(id => card(S, id).v);
    const wrong = S.order.filter((id, i) => vals.slice(i + 1).some(v => v < vals[i])), lost = wrong.length, perfect = lost === 0;
    const lives0 = S.coop.lives;
    S.coop.lives -= lost; if (perfect) { S.coop.lives = Math.min(S.coop.lives + 1, S.settings.lives + 3); S.coop.perfect++; }
    S.coop.hist.push({ round: S.round, theme: S.theme.t, lost, n: S.cards.length });
    S.res = { truth, order: S.order.slice(), wrong, lost, perfect, lives: S.coop.lives, lives0 };
    S.coopShow = lives0; // vidas mostradas durante a revelação
  } else {
    const gain = {}, exact = {}; S.players.forEach(p => gain[p.pid] = { order: 0, bonus: 0 });
    S.players.forEach(p => {
      const L = S.priv[p.pid] || [], tr = L.slice().sort((a, b) => card(S, a).v - card(S, b).v);
      L.forEach((id, i) => { const d = Math.abs(i - tr.indexOf(id)); gain[p.pid].order += d === 0 ? 2 : d === 1 ? 1 : 0; if (d === 0) exact[id] = (exact[id] || 0) + 1; });
    });
    S.cards.forEach(c => { const judges = S.players.filter(p => p.pid !== c.pid && (S.priv[p.pid] || []).length).length; if (judges && (exact[c.id] || 0) > judges / 2) gain[c.pid].bonus += 2; });
    S.res = { truth, gain, exact, priv: S.priv, order: truth };
  }
}
function revList(S) { return S.res ? S.res.order : []; }
function revDone(S) { return S.phase === "reveal" && S.revN >= revList(S).length; }
function revStep(S, t, all) {
  const n = revList(S).length; if (S.revN >= n) return false;
  S.revN = all ? n : S.revN + 1;
  if (S.settings.play === "coop") { const shown = revList(S).slice(0, S.revN); S.coopShow = S.res.lives0 - S.res.wrong.filter(id => shown.includes(id)).length; }
  if (S.revN >= n) { S.dl = 0; finishReveal(S); } else S.dl = t + REV_MS;
  S.revT = t; return true;
}
function finishReveal(S) {
  if (S.settings.play === "coop") { const r = S.res; addLog(S, r.perfect ? `Rodada perfeita! +1 vida (${S.coop.lives})` : `${r.lost} ${r.lost === 1 ? "carta fora" : "cartas fora"} de ordem: −${r.lost} ${r.lost === 1 ? "vida" : "vidas"} (${Math.max(0, S.coop.lives)})`, r.perfect ? "good" : "bad"); S.coopShow = S.coop.lives; }
  else S.players.forEach(p => p.pts += S.res.gain[p.pid].order + S.res.gain[p.pid].bonus);
}

/* ---------- tier list ---------- */
function toTierVote(S, t) {
  S.tier = { queue: shuffle(S.cards.map(c => c.id)), cur: 0, votes: {}, done: [] };
  S.phase = "tvote"; S.phaseT = t; S.dl = S.settings.tVote ? t + S.settings.tVote * 1000 : 0; S.players.forEach(p => p.ready = false);
}
function curCard(S) { return S.tier && card(S, S.tier.queue[S.tier.cur]); }
function voters(S) { const c = curCard(S); return S.players.filter(p => c && p.pid !== c.pid); }
function allVoted(S) { return voters(S).every(p => S.tier.votes[p.pid] != null || !isOn(S, p.pid)); }
function tierClose(S, t) {
  const c = curCard(S), V = S.tier.votes, cnt = [0, 0, 0, 0, 0, 0]; let sum = 0, n = 0;
  Object.entries(V).forEach(([pid, v]) => { if (pid !== c.pid) { cnt[v]++; sum += v; n++; } });
  let placed;
  if (!n) placed = 2; // ninguém votou: fica no meio (B)
  else { const mx = Math.max(...cnt), tied = cnt.map((x, i) => x === mx ? i : -1).filter(i => i >= 0), avg = sum / n; placed = tied.sort((a, b) => Math.abs(a - avg) - Math.abs(b - avg) || a - b)[0]; }
  const pts = {};
  Object.entries(V).forEach(([pid, v]) => { if (pid === c.pid) return; const d = Math.abs(v - c.v); const g = d === 0 ? 2 : d === 1 ? 1 : 0; if (g) pts[pid] = (pts[pid] || 0) + g; });
  const dOwn = Math.abs(placed - c.v), go = dOwn === 0 ? 3 : dOwn === 1 ? 1 : 0; if (go) pts[c.pid] = (pts[c.pid] || 0) + go;
  Object.entries(pts).forEach(([pid, g]) => { const p = P(S, pid); if (p) p.pts += g; });
  const r = { id: c.id, placed, real: c.v, cnt, votes: Object.assign({}, V), pts };
  S.tier.done.push(r); S.tier.last = r;
  S.phase = "tshow"; S.phaseT = t; S.dl = t + 9000; S.players.forEach(p => p.ready = false);
}
function tierNext(S, t) {
  S.tier.cur++; S.tier.votes = {};
  if (S.tier.cur >= S.tier.queue.length) { S.phase = "tboard"; S.phaseT = t; S.dl = 0; S.players.forEach(p => p.ready = false); return; }
  S.phase = "tvote"; S.phaseT = t; S.dl = S.settings.tVote ? t + S.settings.tVote * 1000 : 0; S.players.forEach(p => p.ready = false);
}

function endRound(S, t) {
  const coopDead = S.settings.mode === "escala" && S.settings.play === "coop" && S.coop.lives <= 0;
  if (coopDead || S.round >= S.settings.rounds) { S.phase = "final"; S.phaseT = t; S.dl = 0; S.won = S.settings.mode === "escala" && S.settings.play === "coop" ? !coopDead : null; S.players.forEach(p => p.ready = false); return; }
  startRound(S, t);
}
function allReady(S) { return S.players.every(p => p.ready || !isOn(S, p.pid)); }
function advance(S, t) {
  switch (S.phase) {
    case "answer": return toOrder(S, t), true;
    case "order": return toReveal(S, t), true;
    case "reveal": if (!revDone(S)) return revStep(S, t, true); return endRound(S, t), true;
    case "tvote": return tierClose(S, t), true;
    case "tshow": return tierNext(S, t), true;
    case "tboard": return endRound(S, t), true;
  }
  return false;
}

/* ---------- ações dos jogadores ---------- */
function applyAction(S, a, pid, t) {
  const me = P(S, pid), host = pid === S.hostPid, st = S.settings;
  switch (a.t) {
    case "join": if (S.phase !== "lobby") return false; return addPlayer(S, pid, a.name);
    case "leave": if (S.phase !== "lobby" || !me || pid === S.owner) return false; S.players = S.players.filter(p => p.pid !== pid); return true;
    case "kick": if (!host || S.phase !== "lobby" || a.pid === pid) return false; S.players = S.players.filter(p => p.pid !== a.pid); return true;
    case "rename": if (!me) return false; me.name = cleanTxt(a.name, 16) || me.name; return true;
    case "avatar": if (!me) return false; me.av = cleanTxt(a.av, 4); return true;
    case "chat": { const txt = cleanTxt(a.txt, 200); if (!txt) return false; S.chat.push({ n: me ? me.name : "Espectador", c: me ? me.color : "#8d9bb4", txt }); if (S.chat.length > 60) S.chat.splice(0, S.chat.length - 60); return true; }
    case "set": {
      if (!host || S.phase !== "lobby") return false;
      const k = a.k, v = a.v;
      if (k === "mode" && ["escala", "tier"].includes(v)) st.mode = v;
      else if (k === "play" && ["coop", "solo"].includes(v)) st.play = v;
      else if (k === "rounds") st.rounds = clamp(+v || 5, 1, 30);
      else if (k === "cards") st.cards = v === "up" ? "up" : clamp(+v || 1, 1, 3);
      else if (k === "lives") st.lives = clamp(+v || 3, 1, 10);
      else if (["tAns", "tOrd", "tVote"].includes(k)) st[k] = clamp(+v || 0, 0, 900);
      else if (k === "cat") { const all = CATS.map(c => c.id); let cur = st.cats.length ? st.cats.slice() : all.slice(); cur = cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v); st.cats = cur.length === all.length || !cur.length ? [] : cur; }
      else if (k === "allcats") st.cats = [];
      else if (k === "onlycat" && CATS.some(c => c.id === v)) st.cats = [v];
      else return false;
      return true;
    }
    case "start": {
      if (!host || S.phase !== "lobby" || S.players.length < 2) return false;
      S.round = 0; S.players.forEach(p => p.pts = 0); S.coop = { lives: st.lives, perfect: 0, hist: [] }; S.won = null;
      addLog(S, st.mode === "tier" ? "Começou a Tier List!" : st.play === "coop" ? "Começou a Escala cooperativa!" : "Começou a Escala individual!", "round");
      startRound(S, t); return true;
    }
    case "ans": {
      if (S.phase !== "answer") return false; const c = card(S, a.id); if (!c || c.pid !== pid) return false;
      c.ans = cleanTxt(a.txt, 60); if (allAnswered(S) && S.cards.every(x => x.ans)) toOrder(S, t); return true;
    }
    case "reroll": { if (!host || S.phase !== "answer") return false; S.theme = drawTheme(S); S.cards.forEach(c => c.ans = ""); S.dl = st.tAns ? t + st.tAns * 1000 : 0; addLog(S, `Tema trocado: ${S.theme.t}`); return true; }
    case "custom": {
      if (!host || S.phase !== "answer") return false; const tt = cleanTxt(a.title, 70); if (!tt) return false;
      S.theme = { t: tt, lo: cleanTxt(a.lo, 30) || "pior", hi: cleanTxt(a.hi, 30) || "melhor", cat: "custom", key: "custom" };
      S.cards.forEach(c => c.ans = ""); S.dl = st.tAns ? t + st.tAns * 1000 : 0; addLog(S, `Tema do anfitrião: ${tt}`); return true;
    }
    case "move": { // escala cooperativa: qualquer um mexe na ordem do grupo
      if (S.phase !== "order" || st.play !== "coop" || !me) return false;
      const i = S.order.indexOf(a.id); if (i < 0) return false; const to = clamp(+a.to, 0, S.order.length - 1);
      S.order.splice(i, 1); S.order.splice(to, 0, a.id); S.players.forEach(p => p.ready = false); S.lastMove = { pid, id: a.id, t }; return true;
    }
    case "myorder": {
      if (S.phase !== "order" || st.play !== "solo" || !me) return false;
      const cur = S.priv[pid] || [], L = Array.isArray(a.list) ? a.list.map(String) : [];
      if (L.length !== cur.length || !cur.every(id => L.includes(id))) return false; S.priv[pid] = L; return true;
    }
    case "vote": {
      if (S.phase !== "tvote" || !me) return false; const c = curCard(S); if (!c || c.pid === pid) return false;
      const v = +a.v; if (!(v >= 0 && v <= 5)) return false; S.tier.votes[pid] = v; if (allVoted(S)) tierClose(S, t); return true;
    }
    case "revnext": if (!host || S.phase !== "reveal") return false; return revStep(S, t, false);
    case "revall": if (!host || S.phase !== "reveal") return false; return revStep(S, t, true);
    case "ready": {
      if (S.phase === "reveal" && !revDone(S)) return false;
      if (!me || !["order", "reveal", "tshow", "tboard"].includes(S.phase)) return false;
      me.ready = a.v == null ? !me.ready : !!a.v; if (allReady(S)) advance(S, t); return true;
    }
    case "next": if (!host) return false; return advance(S, t);
    case "again": {
      if (!host || S.phase !== "final") return false;
      S.phase = "lobby"; S.round = 0; S.cards = []; S.theme = null; S.res = null; S.tier = null; S.players.forEach(p => { p.pts = 0; p.ready = false; }); S.uid = S.code + ":" + t; return true;
    }
    case "end": if (!host || S.phase === "lobby" || S.phase === "final") return false; S.phase = "final"; S.dl = 0; S.won = st.mode === "escala" && st.play === "coop" ? S.coop.lives > 0 : null; return true;
  }
  return false;
}

// relógio do servidor: prazos vencidos e quem saiu
function gameTick(S, t) {
  if (S.phase === "reveal") { if (S.dl && t >= S.dl) return revStep(S, t, false); return false; }
  if (S.dl && t >= S.dl) { S.dl = 0; return advance(S, t); }
  if (S.phase === "answer" && S.cards.length && allAnswered(S) && S.cards.some(c => !c.ans) && t - S.phaseT > 3000) { toOrder(S, t); return true; }
  if (S.phase === "tvote" && allVoted(S) && t - S.phaseT > 1500) { tierClose(S, t); return true; }
  return false;
}

/* ---------- o que cada jogador pode ver ---------- */
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S));
  delete V.used; delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  const open = ["final", "tboard"].includes(S.phase);
  const doneT = new Set(S.tier ? S.tier.done.map(d => d.id) : []);
  let shown = new Set();
  if (S.phase === "reveal") shown = new Set(revList(S).slice(0, S.revN));
  V.cards.forEach(c => { if (c.pid !== pid && !open && !doneT.has(c.id) && !shown.has(c.id) && !(S.phase === "reveal" && revDone(S))) c.v = null; });
  if (S.phase === "answer") V.cards.forEach(c => { if (c.pid !== pid) { c.done = !!c.ans; c.ans = ""; } });
  if (S.phase === "order" && S.settings.play === "solo") { V.priv = {}; V.priv[pid] = S.priv[pid]; V.privDone = Object.keys(S.priv).length; }
  if (S.phase === "reveal" && !revDone(S) && V.res) {
    const r = V.res, n = r.order.length; r.n = n;
    if (S.settings.play === "coop") { r.wrong = r.wrong.filter(id => shown.has(id)); r.lost = r.perfect = r.lives = null; V.coop.lives = S.coopShow; V.coop.hist = V.coop.hist.slice(0, -1); if (S.res.perfect) V.coop.perfect--; }
    else { r.truth = r.order = r.order.slice(0, S.revN); r.gain = r.exact = null; r.priv = { [pid]: S.res.priv[pid] }; }
  }
  if (V.tier && S.phase === "tvote") { V.tier.voted = Object.keys(S.tier.votes); V.tier.votes = S.tier.votes[pid] != null ? { [pid]: S.tier.votes[pid] } : {}; }
  return V;
}

if (typeof module !== "undefined") module.exports = { TIERS, DEF, newGame, applyAction, gameTick, view, lisKeep, dealTiers, themePool, P };
