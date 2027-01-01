/* ===== Sintonia: regras do jogo =====
   Roda no servidor da sala (Cloudflare) e nos testes. O estado S fica só no servidor;
   cada jogador recebe view(S, pid), sem os números e tiers secretos dos outros. */

const TIERS = ["S", "A", "B", "C", "D", "F"];
const COLORS = ["#00e5ff", "#ff2bd6", "#f7c948", "#19c37d", "#ff7a45", "#a98bff", "#ff4d61", "#3fa9f5", "#c6f432", "#ff9ecb", "#2fe0c0", "#ffd24a", "#8b9dff", "#ff6b9e", "#7ee787", "#ffb86b", "#ffffff", "#e056fd", "#b5651d", "#8d99ae"];
const MAX_PLAYERS = 20;
const DEF = { mode: "escala", play: "coop", cats: [], rounds: 5, cards: 1, lives: 3, tAns: 90, tOrd: 180, tVote: 45, flash: 1, tw: 50 }; // tw: % das rodadas com tema da turma
const FLASH = { tAns: 35, tOrd: 35, tVote: 15 }; // rodada relâmpago
const REV_FIRST = 2200, REV_MS = 4200, REV_MS_TIER = 3000;

function tlSnap(S, box, f) { box.tl = box.tl || []; const v = {}; S.players.forEach(p => { v[p.pid] = Math.round(f(p)); }); box.tl.push(v); if (box.tl.length > 90) box.tl = box.tl.filter((_, i) => i % 2 === 0 || i === box.tl.length - 1); } // linha do tempo para o gráfico do fim
const SELF_PTS = 2; // tier list individual: acertar onde a turma vai colocar a sua carta
function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function cleanTxt(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
function isCoop(S) { return S.settings.play === "coop"; }
function isDuo(S) { return S.settings.play === "duplas"; }
function isTier(S) { return S.settings.mode === "tier"; }
function tmr(S, k) { return S.flash ? FLASH[k] : S.settings[k]; }
function fmtL(x) { return String(Math.round(x * 2) / 2).replace(".", ","); }

function newGame(code, pid, name) {
  const S = { code, owner: pid, hostPid: pid, phase: "lobby", settings: Object.assign({}, DEF), players: [], round: 0, theme: null, used: [], cards: [], chat: [], log: [], on: {}, rev: 0, seqs: {}, uid: code + ":" + Date.now(), turma: null };
  addPlayer(S, pid, name); S.teams = [[pid]];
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

/* ---------- duplas ---------- */
function syncTeams(S) {
  const ids = S.players.map(p => p.pid);
  let T = (S.teams || []).map(t => t.filter(x => ids.includes(x))).filter(t => t.length);
  ids.forEach(pid => { if (T.some(t => t.includes(pid))) return; const open = T.find(t => t.length < 2); if (open) open.push(pid); else T.push([pid]); });
  S.teams = T;
}
function shuffleTeams(S) { const ids = shuffle(S.players.map(p => p.pid)), T = []; for (let i = 0; i < ids.length; i += 2) T.push(ids.slice(i, i + 2)); S.teams = T; fixSolo(S); }
function fixSolo(S) { // jogador sozinho vira trio com a menor dupla
  const T = S.teams, lone = T.findIndex(t => t.length === 1);
  if (lone >= 0 && T.length > 1) { const p = T[lone][0]; T.splice(lone, 1); T.slice().sort((a, b) => a.length - b.length)[0].push(p); }
}
function teamOf(S, pid) { return (S.teams || []).findIndex(t => t.includes(pid)); }
function giverOf(S, ti) { const t = S.teams[ti]; return t[(S.round - 1) % t.length]; }
// cravar vale o dobro da faixa seguinte: número exato 10, tier exato 5
function duoScore(S, d) { return isTier(S) ? (d === 0 ? 5 : d === 1 ? 1 : 0) : (d === 0 ? 10 : d <= 2 ? 5 : d <= 6 ? 4 : d <= 12 ? 3 : d <= 20 ? 2 : d <= 30 ? 1 : 0); }
/* ---------- estatísticas para o resumo ---------- */
function stat(S, pid) { S.stats = S.stats || {}; return S.stats[pid] = S.stats[pid] || { exact: 0, first: 0 }; }
function blefe(S, c, err, detail) { if (!(err > 0)) return; if (!S.blefe || err > S.blefe.err) S.blefe = { err, pid: c.pid, ans: c.ans, theme: S.theme.t, detail }; }

/* ---------- temas (banco fixo + temas da turma) ---------- */
function themePool(S) {
  const all = CATS.map(c => c.id).concat(S.turma && S.turma.list.length ? ["turma"] : []);
  const sel = S.settings.cats && S.settings.cats.length ? S.settings.cats : all;
  const pool = [];
  CATS.forEach(c => { if (sel.includes(c.id)) c.list.forEach((th, i) => pool.push(Object.assign({ cat: c.id, key: c.id + ":" + i }, th))); });
  if (sel.includes("turma") && S.turma) S.turma.list.forEach(th => pool.push({ t: th.t, lo: th.lo, hi: th.hi, by: th.by, cat: "turma", key: "turma:" + th.t }));
  return pool.length ? pool : CATS[0].list.map((th, i) => Object.assign({ cat: CATS[0].id, key: CATS[0].id + ":" + i }, th));
}
function drawTheme(S) {
  let pool = themePool(S);
  // temas da turma têm prioridade: garantem a fatia de rodadas escolhida (metade, por padrão) enquanto houver tema novo no banco
  const mine = pool.filter(x => x.cat === "turma" && !S.used.includes(x.key)), pct = S.settings.tw == null ? 50 : S.settings.tw;
  if (mine.length && pct) {
    const had = S.tn || 0, due = Math.floor(S.round * pct / 100);
    if (pct >= 100 || had < due || (had < Math.ceil(S.round * pct / 100) && rnd(2))) { const th = mine[rnd(mine.length)]; S.used.push(th.key); S.tn = had + 1; return th; }
    if (pool.some(x => x.cat !== "turma")) pool = pool.filter(x => x.cat !== "turma"); // a fatia da turma já saiu: agora é a vez do banco do jogo
  }
  let free = pool.filter(x => !S.used.includes(x.key));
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
  if (!isCoop(S)) tlSnap(S, S, p => p.pts || 0); S.round++;
  // rodada relâmpago: surpresa a partir da 2ª rodada, nunca duas seguidas
  S.flash = !!S.settings.flash && S.round > 1 && !S.lastFlash && Math.random() < 0.3; S.lastFlash = S.flash;
  S.theme = drawTheme(S); S.res = null; S.tier = null; S.order = null; S.priv = {}; S.place = null;
  const per = cardsPer(S), cards = [];
  if (isDuo(S)) S.teams.forEach((t, ti) => cards.push({ id: "c" + S.round + "_" + cards.length, pid: giverOf(S, ti), v: 0, ans: "", team: ti }));
  else S.players.forEach(p => { for (let k = 0; k < per; k++) cards.push({ id: "c" + S.round + "_" + cards.length, pid: p.pid, v: 0, ans: "" }); });
  S.firstAns = false; S.guess = {};
  if (!isTier(S)) { const nums = shuffle(Array.from({ length: 100 }, (_, i) => i + 1)); cards.forEach((c, i) => c.v = nums[i]); }
  else { const ts = dealTiers(cards.length); cards.forEach((c, i) => c.v = ts[i]); }
  S.cards = cards; S.phase = "answer"; S.phaseT = t; S.dl = tmr(S, "tAns") ? t + tmr(S, "tAns") * 1000 : 0;
  S.players.forEach(p => p.ready = false);
  addLog(S, `${S.flash ? "⚡ Rodada relâmpago" : "Rodada"} ${S.round}: ${S.theme.t}`, "round");
}
function allAnswered(S) { return S.cards.every(c => c.ans || !isOn(S, c.pid)); }
function fillBlank(S) { S.cards.forEach(c => { if (!c.ans) c.ans = "(sem resposta)"; }); }
function setPhase(S, ph, t, dlSec) { S.phase = ph; S.phaseT = t; S.dl = dlSec ? t + dlSec * 1000 : 0; S.players.forEach(p => p.ready = false); }

function toOrder(S, t) {
  fillBlank(S);
  if (isDuo(S)) { S.guess = {}; return setPhase(S, "guess", t, tmr(S, "tOrd")); }
  if (isTier(S)) {
    if (isCoop(S)) { S.place = {}; S.cards.forEach(c => S.place[c.id] = null); return setPhase(S, "tplace", t, tmr(S, "tOrd")); }
    return toTierVote(S, t);
  }
  setPhase(S, "order", t, tmr(S, "tOrd"));
  if (isCoop(S)) S.order = shuffle(S.cards.map(c => c.id));
  else { S.priv = {}; S.players.forEach(p => { S.priv[p.pid] = shuffle(S.cards.map(c => c.id)); // a própria carta também entra na ordem
    }); }
}
function card(S, id) { return S.cards.find(c => c.id === id); }
function lisKeep(vals) {
  const n = vals.length, len = Array(n).fill(1), prev = Array(n).fill(-1);
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (vals[j] < vals[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
  let best = -1; for (let i = 0; i < n; i++) if (best < 0 || len[i] > len[best]) best = i;
  const keep = new Set(); for (let i = best; i >= 0; i = prev[i]) keep.add(i); return keep;
}
// fecha a rodada cooperativa: custo de cada carta em vidas
function coopResult(S, order, cost) {
  const wrong = order.filter(id => cost[id] > 0), lost = order.reduce((s, id) => s + (cost[id] || 0), 0), perfect = lost === 0;
  const lives0 = S.coop.lives, bonus = perfect ? (S.flash ? 2 : 1) : 0;
  S.coop.lives = lives0 - lost; if (bonus) { S.coop.lives = Math.min(S.coop.lives + bonus, S.settings.lives + 3); S.coop.perfect++; }
  S.coop.hist.push({ round: S.round, theme: S.theme.t, lost, n: S.cards.length, flash: !!S.flash });
  S.coopShow = lives0;
  order.forEach(id => { const c = card(S, id); if (!cost[id]) stat(S, c.pid).exact++; });
  return { order, wrong, cost, lost, perfect, bonus, lives: S.coop.lives, lives0 };
}
function toReveal(S, t) {
  setPhase(S, "reveal", t, 0); S.revN = 0; S.dl = t + REV_FIRST;
  if (isDuo(S)) {
    const order = shuffle(S.cards.map(c => c.id)), teams = {}, mul = S.flash ? 2 : 1;
    S.cards.forEach(c => {
      const gs = S.teams[c.team].filter(x => x !== c.pid), g = {}, each = {};
      gs.forEach(pid => { if (S.guess[pid] != null) { g[pid] = S.guess[pid]; each[pid] = duoScore(S, Math.abs(S.guess[pid] - c.v)); if (Math.abs(S.guess[pid] - c.v) <= (isTier(S) ? 0 : 2)) stat(S, pid).exact++; } });
      const vals = Object.values(each), pts = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / gs.length) * mul : 0;
      const errs = Object.values(g).map(v => Math.abs(v - c.v) / (isTier(S) ? 5 : 99));
      if (errs.length) blefe(S, c, errs.reduce((a, b) => a + b, 0) / errs.length, `${isTier(S) ? "era " + TIERS[c.v] : "era " + c.v}, chutaram ${Object.values(g).map(v => isTier(S) ? TIERS[v] : v).join(" e ")}`);
      if (!gs.length) stat(S, c.pid);
      teams[c.id] = { team: c.team, guesses: g, each, pts, hit: Object.values(g).some(v => v === c.v) };
    });
    S.res = { order, duo: teams }; return;
  }
  if (isTier(S)) { // tier list cooperativa: revela do F até o S
    const order = S.cards.slice().sort((a, b) => S.place[b.id] - S.place[a.id] || S.cards.indexOf(a) - S.cards.indexOf(b)).map(c => c.id), cost = {};
    S.cards.forEach(c => { const d = Math.abs(S.place[c.id] - c.v); cost[c.id] = d === 0 ? 0 : d === 1 ? 0.5 : 1; blefe(S, c, d / 5, `era ${TIERS[c.v]}, ficou em ${TIERS[S.place[c.id]]}`); });
    S.res = coopResult(S, order, cost); S.res.place = Object.assign({}, S.place); return;
  }
  const truth = S.cards.slice().sort((a, b) => a.v - b.v).map(c => c.id);
  if (isCoop(S)) {
    // regra do Ito: uma carta está errada se tem alguma carta MENOR colocada acima dela
    const vals = S.order.map(id => card(S, id).v), cost = {};
    S.order.forEach((id, i) => { cost[id] = vals.slice(i + 1).some(v => v < vals[i]) ? 1 : 0; const c = card(S, id), d = Math.abs(i - truth.indexOf(id)); blefe(S, c, d / S.cards.length, `era ${c.v}, ficou em ${i + 1}º de ${S.cards.length}`); });
    S.res = coopResult(S, S.order.slice(), cost); S.res.truth = truth;
  } else {
    const gain = {}, exact = {}, miss = {}, judges = {}; S.players.forEach(p => gain[p.pid] = { order: 0, bonus: 0 });
    S.players.forEach(p => {
      const L = S.priv[p.pid] || [], tr = L.slice().sort((a, b) => card(S, a).v - card(S, b).v);
      L.forEach((id, i) => { const d = Math.abs(i - tr.indexOf(id)); gain[p.pid].order += d === 0 ? 2 : d === 1 ? 1 : 0; if (d === 0) stat(S, p.pid).exact++; if (card(S, id).pid === p.pid) return; /* a opinião do dono não conta para saber se a turma entendeu a carta */ if (d === 0) exact[id] = (exact[id] || 0) + 1; miss[id] = (miss[id] || 0) + d / Math.max(1, L.length); judges[id] = (judges[id] || 0) + 1; });
    });
    S.cards.forEach(c => { const judges = S.players.filter(p => p.pid !== c.pid && (S.priv[p.pid] || []).length).length; if (judges && (exact[c.id] || 0) > judges / 2) gain[c.pid].bonus += 2; });
    if (S.flash) Object.values(gain).forEach(g => { g.order *= 2; g.bonus *= 2; });
    S.cards.forEach(c => { if (judges[c.id]) blefe(S, c, miss[c.id] / judges[c.id], `era ${c.v}, quase ninguém acertou a posição`); });
    S.res = { truth, gain, exact, priv: S.priv, order: truth };
  }
}
function revList(S) { return S.res ? S.res.order : []; }
function revDone(S) { return S.phase === "reveal" && S.revN >= revList(S).length; }
function revStep(S, t, all) {
  const n = revList(S).length; if (S.revN >= n) return false;
  S.revN = all ? n : S.revN + 1;
  if (isCoop(S)) { const shown = revList(S).slice(0, S.revN); S.coopShow = S.res.lives0 - shown.reduce((s, id) => s + (S.res.cost[id] || 0), 0); }
  if (S.revN >= n) { S.dl = 0; finishReveal(S); } else S.dl = t + (isTier(S) ? REV_MS_TIER : REV_MS);
  S.revT = t; return true;
}
function finishReveal(S) {
  if (isCoop(S)) {
    const r = S.res, what = isTier(S) ? "fora do tier" : "fora de ordem";
    addLog(S, r.perfect ? `Rodada perfeita! +${r.bonus} vida (${fmtL(S.coop.lives)})` : `${r.wrong.length} ${r.wrong.length === 1 ? "carta" : "cartas"} ${what}: −${fmtL(r.lost)} (${fmtL(Math.max(0, S.coop.lives))})`, r.perfect ? "good" : "bad");
    S.coopShow = S.coop.lives;
  } else if (isDuo(S)) {
    S.teamPts = S.teamPts || S.teams.map(() => 0);
    Object.values(S.res.duo).forEach(r => { S.teamPts[r.team] = (S.teamPts[r.team] || 0) + r.pts; S.teams[r.team].forEach(pid => { const p = P(S, pid); if (p) p.pts += r.pts; }); });
  } else S.players.forEach(p => p.pts += S.res.gain[p.pid].order + S.res.gain[p.pid].bonus);
}

/* ---------- tier list por pontos ---------- */
function toTierVote(S, t) { S.tier = { queue: shuffle(S.cards.map(c => c.id)), cur: 0, votes: {}, done: [] }; setPhase(S, "tvote", t, tmr(S, "tVote")); }
function curCard(S) { return S.tier && card(S, S.tier.queue[S.tier.cur]); }
function voters(S) { const c = curCard(S); return S.players.filter(p => c && p.pid !== c.pid); }
function allVoted(S) { return S.players.every(p => S.tier.votes[p.pid] != null || !isOn(S, p.pid)); }
function tierClose(S, t) {
  const c = curCard(S), V = S.tier.votes, cnt = [0, 0, 0, 0, 0, 0]; let sum = 0, n = 0;
  Object.entries(V).forEach(([pid, v]) => { if (pid !== c.pid) { cnt[v]++; sum += v; n++; } });
  let placed;
  if (!n) placed = 2;
  else { const mx = Math.max(...cnt), tied = cnt.map((x, i) => x === mx ? i : -1).filter(i => i >= 0), avg = sum / n; placed = tied.sort((a, b) => Math.abs(a - avg) - Math.abs(b - avg) || a - b)[0]; }
  const pts = {}, mul = S.flash ? 2 : 1;
  Object.entries(V).forEach(([pid, v]) => { if (pid === c.pid) return; const d = Math.abs(v - c.v); if (d === 0) stat(S, pid).exact++; const g = (d === 0 ? 2 : d === 1 ? 1 : 0) * mul; if (g) pts[pid] = (pts[pid] || 0) + g; });
  blefe(S, c, Math.abs(placed - c.v) / 5, `era ${TIERS[c.v]}, o grupo colocou em ${TIERS[placed]}`);
  if (n > 1) { const avg = sum / n, vr = Object.entries(V).filter(([pid]) => pid !== c.pid).reduce((a, [, v]) => a + (v - avg) ** 2, 0) / n; if (vr > 0 && (!S.contro || vr > S.contro.v)) S.contro = { v: vr, pid: c.pid, ans: c.ans, theme: S.theme.t, cnt: cnt.slice() }; }
  const dOwn = Math.abs(placed - c.v), go = (dOwn === 0 ? 3 : dOwn === 1 ? 1 : 0) * mul; if (go) pts[c.pid] = (pts[c.pid] || 0) + go;
  const self = V[c.pid] != null ? V[c.pid] : null; if (self != null && n && self === placed) pts[c.pid] = (pts[c.pid] || 0) + SELF_PTS * mul; // o dono previu onde a turma ia colocar
  const votes = Object.assign({}, V); delete votes[c.pid];
  Object.entries(pts).forEach(([pid, g]) => { const p = P(S, pid); if (p) p.pts += g; });
  const r = { id: c.id, placed, real: c.v, cnt, votes, pts, self, selfHit: self != null && !!n && self === placed };
  S.tier.done.push(r); S.tier.last = r;
  setPhase(S, "tshow", t, 9);
}
function tierNext(S, t) {
  S.tier.cur++; S.tier.votes = {};
  if (S.tier.cur >= S.tier.queue.length) return setPhase(S, "tboard", t, 0);
  setPhase(S, "tvote", t, tmr(S, "tVote"));
}

function endRound(S, t) {
  const coopDead = isCoop(S) && S.coop.lives <= 0;
  if (coopDead || S.round >= S.settings.rounds) { if (!isCoop(S)) tlSnap(S, S, p => p.pts || 0); setPhase(S, "final", t, 0); S.flash = false; S.won = isCoop(S) ? !coopDead : null; return; }
  startRound(S, t);
}
function allReady(S) { return S.players.every(p => p.ready || !isOn(S, p.pid)); }
function advance(S, t) {
  switch (S.phase) {
    case "answer": return toOrder(S, t), true;
    case "order": case "tplace": case "guess": return toReveal(S, t), true;
    case "reveal": if (!revDone(S)) return revStep(S, t, true); return endRound(S, t), true;
    case "tvote": return tierClose(S, t), true;
    case "tshow": return tierNext(S, t), true;
    case "tboard": return endRound(S, t), true;
  }
  return false;
}
function chatLocked(S) { return !!S.flash && ["answer", "order", "tplace", "tvote", "guess"].includes(S.phase); }
function guessers(S) { return S.players.filter(p => teamOf(S, p.pid) >= 0 && !S.cards.some(c => c.pid === p.pid)); }
function allGuessed(S) { return guessers(S).every(p => S.guess[p.pid] != null || !isOn(S, p.pid)); }

/* ---------- ações dos jogadores ---------- */
function applyAction(S, a, pid, t) {
  // revanche: mesma sala, mesmos jogadores e configurações, começa direto
  if (a && a.t === "rematch") { if (!applyAction(S, { t: "again" }, pid, t)) return false; applyAction(S, { t: "start" }, pid, t); return true; }
  const me = P(S, pid), host = pid === S.hostPid, st = S.settings;
  switch (a.t) {
    case "join": if (S.phase !== "lobby") return false; if (!addPlayer(S, pid, a.name)) return false; syncTeams(S); return true;
    case "leave": if (S.phase !== "lobby" || !me || pid === S.owner) return false; S.players = S.players.filter(p => p.pid !== pid); syncTeams(S); return true;
    case "kick": if (!host || S.phase !== "lobby" || a.pid === pid) return false; S.players = S.players.filter(p => p.pid !== a.pid); syncTeams(S); return true;
    case "teamsShuffle": if (!host || S.phase !== "lobby") return false; shuffleTeams(S); return true;
    case "teamSwap": { // troca dois jogadores de lugar entre as duplas
      if (!host || S.phase !== "lobby") return false; syncTeams(S); const ta = teamOf(S, a.a), tb = teamOf(S, a.b); if (ta < 0 || tb < 0 || ta === tb) return false;
      const T = S.teams, ia = T[ta].indexOf(a.a), ib = T[tb].indexOf(a.b); T[ta][ia] = a.b; T[tb][ib] = a.a; return true;
    }
    case "guess": {
      if (S.phase !== "guess" || !me || !guessers(S).some(p => p.pid === pid)) return false;
      const v = Math.round(+a.v); if (isTier(S) ? !(v >= 0 && v <= 5) : !(v >= 1 && v <= 100)) return false;
      S.guess[pid] = v; if (allGuessed(S)) toReveal(S, t); return true;
    }
    case "rename": if (!me) return false; me.name = cleanTxt(a.name, 16) || me.name; return true;
    case "avatar": if (!me) return false; me.av = cleanTxt(a.av, 7); if (a.lk != null) me.lk = String(a.lk).replace(/[^\d.]/g, "").slice(0, 64); return true;
    case "chat": { if (chatLocked(S)) return false; const txt = cleanTxt(a.txt, 200); if (!txt) return false; S.chat.push({ n: me ? me.name : "Espectador", c: me ? me.color : "#8d9bb4", txt }); if (S.chat.length > 60) S.chat.splice(0, S.chat.length - 60); return true; }
    case "set": {
      if (!host || S.phase !== "lobby") return false;
      const k = a.k, v = a.v;
      if (k === "mode" && ["escala", "tier"].includes(v)) st.mode = v;
      else if (k === "play" && ["coop", "solo", "duplas"].includes(v)) { st.play = v; if (v === "duplas") syncTeams(S); }
      else if (k === "rounds") st.rounds = clamp(+v || 5, 1, 30);
      else if (k === "cards") st.cards = v === "up" ? "up" : clamp(+v || 1, 1, 3);
      else if (k === "lives") st.lives = clamp(+v || 3, 1, 10);
      else if (k === "flash") st.flash = +v ? 1 : 0;
      else if (k === "tw") { if (![0, 50, 100].includes(+v)) return false; st.tw = +v; }
      else if (["tAns", "tOrd", "tVote"].includes(k)) st[k] = clamp(+v || 0, 0, 900);
      else if (k === "cat") { const all = CATS.map(c => c.id).concat(S.turma && S.turma.list.length ? ["turma"] : []); if (!all.includes(v)) return false; let cur = st.cats.slice(); // nada marcado = todas misturadas; o toque marca só o que se quer jogar
        cur = cur.includes(v) ? cur.filter(x => x !== v) : cur.concat(v); st.cats = cur.length === all.length || !cur.length ? [] : cur; }
      else if (k === "allcats") st.cats = [];
      else return false;
      return true;
    }
    // temas da turma: o servidor busca/grava o banco e chama estas ações
    case "turmaSet": if (!host) return false; S.turma = a.name ? { name: cleanTxt(a.name, 24), list: (a.list || []).slice(0, 300) } : null; if (!S.turma) S.settings.cats = S.settings.cats.filter(c => c !== "turma"); return true;
    // qualquer jogador sugere um tema na sala de espera; o servidor grava no banco
    case "turmaAdd": {
      const tt = cleanTxt(a.title, 70); if (S.phase !== "lobby" || !S.turma || !me || tt.length < 3 || S.turma.list.length >= 300) return false;
      if (S.turma.list.some(x => x.t.toLowerCase() === tt.toLowerCase())) return false;
      S.turma.list.push({ t: tt, lo: cleanTxt(a.lo, 30) || "pior", hi: cleanTxt(a.hi, 30) || "melhor", by: me.name }); addLog(S, `${me.name} sugeriu um tema: ${tt}`); return true;
    }
    case "turmaList": if (!S.turma || a.name !== S.turma.name) return false; S.turma.list = (a.list || []).slice(0, 300); return true;
    case "start": {
      if (!host || S.phase !== "lobby" || S.players.length < 2) return false;
      if (isDuo(S)) { syncTeams(S); fixSolo(S); }
      S.round = 0; S.tn = 0; S.tl = []; S.players.forEach(p => p.pts = 0); S.coop = { lives: st.lives, perfect: 0, hist: [] }; S.won = null; S.lastFlash = false;
      S.stats = {}; S.players.forEach(p => stat(S, p.pid)); S.blefe = null; S.contro = null; S.teamPts = isDuo(S) ? S.teams.map(() => 0) : null;
      addLog(S, `Começou: ${st.mode === "tier" ? "Tier List" : "Escala"} ${isCoop(S) ? "cooperativa" : isDuo(S) ? "em duplas" : "individual"}!`, "round");
      startRound(S, t); return true;
    }
    case "ans": {
      if (S.phase !== "answer") return false; const c = card(S, a.id); if (!c || c.pid !== pid) return false;
      if (!S.firstAns) { S.firstAns = true; stat(S, pid).first++; }
      c.ans = cleanTxt(a.txt, 60); if (allAnswered(S) && S.cards.every(x => x.ans)) toOrder(S, t); return true;
    }
    case "reroll": { if (!host || S.phase !== "answer") return false; if (S.theme && S.theme.cat === "turma") S.tn = Math.max(0, (S.tn || 0) - 1); S.theme = drawTheme(S); S.cards.forEach(c => c.ans = ""); S.dl = tmr(S, "tAns") ? t + tmr(S, "tAns") * 1000 : 0; addLog(S, `Tema trocado: ${S.theme.t}`); return true; }
    case "custom": {
      if (!host || S.phase !== "answer") return false; const tt = cleanTxt(a.title, 70); if (!tt) return false;
      S.theme = { t: tt, lo: cleanTxt(a.lo, 30) || "pior", hi: cleanTxt(a.hi, 30) || "melhor", cat: "custom", key: "custom" };
      S.cards.forEach(c => c.ans = ""); S.dl = tmr(S, "tAns") ? t + tmr(S, "tAns") * 1000 : 0; addLog(S, `Tema do anfitrião: ${tt}`); return true;
    }
    case "move": {
      if (S.phase !== "order" || !isCoop(S) || !me || !host) return false; // em grupo só o anfitrião mexe na lista (os outros opinam no chat)
      const i = S.order.indexOf(a.id); if (i < 0) return false; const to = clamp(+a.to, 0, S.order.length - 1);
      S.order.splice(i, 1); S.order.splice(to, 0, a.id); S.players.forEach(p => p.ready = false); S.lastMove = { pid, id: a.id, t }; return true;
    }
    case "myorder": {
      if (S.phase !== "order" || isCoop(S) || !me) return false;
      const cur = S.priv[pid] || [], L = Array.isArray(a.list) ? a.list.map(String) : [];
      if (L.length !== cur.length || !cur.every(id => L.includes(id))) return false; S.priv[pid] = L; return true;
    }
    case "tplace": { // tier list cooperativa: ninguém mexe na própria carta
      if (S.phase !== "tplace" || !me) return false; const c = card(S, a.id); if (!c || c.pid === pid) return false;
      const v = a.tier == null || +a.tier < 0 ? null : +a.tier; if (v != null && !(v >= 0 && v <= 5)) return false;
      S.place[c.id] = v; S.players.forEach(p => p.ready = false); S.lastMove = { pid, id: c.id, t }; return true;
    }
    case "vote": {
      if (S.phase !== "tvote" || !me) return false; const c = curCard(S); if (!c) return false; // o voto do dono é um palpite: não entra na conta do tier
      const v = +a.v; if (!(v >= 0 && v <= 5)) return false; S.tier.votes[pid] = v; if (allVoted(S)) tierClose(S, t); return true;
    }
    case "like": { // curtir o tema da rodada (vale para o ranking de temas mais divertidos)
      if (!me || !S.theme || ["lobby", "final"].includes(S.phase)) return false;
      S.tlog = S.tlog || []; let e = S.tlog.find(x => x.r === S.round);
      if (!e) { e = { r: S.round, t: S.theme.t, lo: S.theme.lo, hi: S.theme.hi, l: [] }; S.tlog.push(e); }
      const i = e.l.indexOf(pid); if (i >= 0) e.l.splice(i, 1); else e.l.push(pid); S.lastLike = { t: e.t, lo: e.lo, hi: e.hi, d: i >= 0 ? -1 : 1 }; return true;
    }
    case "revnext": if (!host || S.phase !== "reveal") return false; return revStep(S, t, false);
    case "revall": if (!host || S.phase !== "reveal") return false; return revStep(S, t, true);
    case "ready": {
      if (!me || !["order", "tplace", "reveal", "tshow", "tboard"].includes(S.phase)) return false;
      if (S.phase === "reveal" && !revDone(S)) return false;
      if (S.phase === "tplace" && a.v !== false && !me.ready && Object.values(S.place).some(v => v == null)) return false;
      me.ready = a.v == null ? !me.ready : !!a.v; if (allReady(S)) advance(S, t); return true;
    }
    case "next": if (!host) return false; return advance(S, t);
    case "again": {
      if (!host || S.phase !== "final") return false;
      S.tlog = []; S.phase = "lobby"; S.round = 0; S.cards = []; S.theme = null; S.res = null; S.tier = null; S.place = null; S.flash = false; S.teamPts = null; S.players.forEach(p => { p.pts = 0; p.ready = false; }); syncTeams(S); S.uid = S.code + ":" + t; return true;
    }
    case "end": if (!host || S.phase === "lobby" || S.phase === "final") return false; setPhase(S, "final", t, 0); S.flash = false; S.won = isCoop(S) ? S.coop.lives > 0 : null; return true;
  }
  return false;
}

// relógio do servidor: prazos vencidos e quem saiu
function gameTick(S, t) {
  if (S.phase === "reveal") { if (S.dl && t >= S.dl) return revStep(S, t, false); return false; }
  if (S.dl && t >= S.dl) { S.dl = 0; return advance(S, t); }
  if (S.phase === "answer" && S.cards.length && allAnswered(S) && S.cards.some(c => !c.ans) && t - S.phaseT > 3000) { toOrder(S, t); return true; }
  if (S.phase === "tvote" && allVoted(S) && t - S.phaseT > 1500) { tierClose(S, t); return true; }
  if (S.phase === "guess" && allGuessed(S) && t - S.phaseT > 1500) { toReveal(S, t); return true; }
  return false;
}

/* ---------- o que cada jogador pode ver ---------- */
function view(S, pid) {
  const V = JSON.parse(JSON.stringify(S));
  delete V.used; delete V.seqs; V.seq = (S.seqs || {})[pid] || 0;
  const open = ["final", "tboard"].includes(S.phase) || revDone(S);
  const doneT = new Set(S.tier ? S.tier.done.map(d => d.id) : []);
  const shown = S.phase === "reveal" ? new Set(revList(S).slice(0, S.revN)) : new Set();
  V.cards.forEach(c => { if (c.pid !== pid && !open && !doneT.has(c.id) && !shown.has(c.id)) c.v = null; });
  if (S.phase === "answer") V.cards.forEach(c => { if (c.pid !== pid) { c.done = !!c.ans; c.ans = ""; } });
  if (S.phase === "order" && !isCoop(S)) { V.priv = {}; V.priv[pid] = S.priv[pid]; V.privDone = Object.keys(S.priv).length; }
  if (S.phase === "reveal" && !revDone(S) && V.res) {
    const r = V.res, n = r.order.length; r.n = n;
    if (isDuo(S)) { Object.keys(r.duo).forEach(id => { if (!shown.has(id)) r.duo[id] = { team: r.duo[id].team, hidden: true }; }); V.teamPts = S.teamPts; V.players.forEach(p => p.pts = S.players.find(x => x.pid === p.pid).pts); }
    else if (isCoop(S)) { r.wrong = r.wrong.filter(id => shown.has(id)); Object.keys(r.cost).forEach(id => { if (!shown.has(id)) delete r.cost[id]; }); r.lost = r.perfect = r.lives = r.bonus = null; V.coop.lives = S.coopShow; V.coop.hist = V.coop.hist.slice(0, -1); if (S.res.perfect) V.coop.perfect--; }
    else { r.truth = r.order = r.order.slice(0, S.revN); r.gain = r.exact = null; r.priv = { [pid]: S.res.priv[pid] }; }
  }
  if (S.phase === "guess") { V.guessed = Object.keys(S.guess); V.guess = S.guess[pid] != null ? { [pid]: S.guess[pid] } : {}; }
  if (V.tier && S.phase === "tvote") { V.tier.voted = Object.keys(S.tier.votes); V.tier.votes = S.tier.votes[pid] != null ? { [pid]: S.tier.votes[pid] } : {}; }
  return V;
}

if (typeof module !== "undefined") module.exports = { TIERS, DEF, newGame, applyAction, gameTick, view, lisKeep, dealTiers, themePool, drawTheme, P };
