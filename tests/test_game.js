// node tests/test_game.js : simula partidas inteiras dos três modos
global.CATS = require("../src/temas.js").CATS;
const E = require("../src/engine.js");
const { ALL_THEMES } = require("../src/temas.js");
let t = 1e12; const ok = (c, m) => { if (!c) { console.error("FALHOU:", m); process.exit(1); } };
function game(mode, play, n, cards) {
  const S = E.newGame("ABCD", "p0", "Ana"); for (let i = 1; i < n; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, t);
  const h = (a, pid) => E.applyAction(S, a, pid || "p0", t);
  h({ t: "set", k: "mode", v: mode }); h({ t: "set", k: "play", v: play }); h({ t: "set", k: "rounds", v: 4 }); h({ t: "set", k: "cards", v: cards });
  ok(h({ t: "start" }), "start");
  let guard = 0;
  while (S.phase !== "final" && guard++ < 500) {
    t += 1000;
    if (S.phase === "answer") {
      const v = E.view(S, "p1"); ok(v.cards.filter(c => c.pid !== "p1").every(c => c.v === null), "segredo vazou");
      if (mode === "escala") { const vs = S.cards.map(c => c.v); ok(new Set(vs).size === vs.length, "número repetido"); }
      S.cards.forEach(c => h({ t: "ans", id: c.id, txt: "resp " + c.v }, c.pid));
    } else if (S.phase === "order") {
      if (play === "coop") { const s = S.cards.slice().sort((a, b) => a.v - b.v); ok(!h({ t: "move", id: s[0].id, to: 1 }, "p1"), "quem não é anfitrião mexeu na ordem do grupo"); if (S.round % 2) s.forEach((c, i) => h({ t: "move", id: c.id, to: i }, S.hostPid)); }
      else S.players.forEach(p => { const L = S.priv[p.pid].slice().sort((a, b) => S.cards.find(c => c.id === a).v - S.cards.find(c => c.id === b).v); ok(L.length === S.cards.length, "a própria carta entra na ordem"); h({ t: "myorder", list: L }, p.pid); });
      S.players.forEach(p => h({ t: "ready", v: 1 }, p.pid));
    } else if (S.phase === "tplace") {
      S.cards.forEach((c, i) => { const by = S.players.find(p => p.pid !== c.pid).pid; h({ t: "tplace", id: c.id, tier: i % 3 ? c.v : (c.v + 1) % 6 }, by); });
      ok(!h({ t: "tplace", id: S.cards[0].id, tier: 0 }, S.cards[0].pid), "dono mexeu na própria carta");
      S.players.forEach(p => h({ t: "ready", v: 1 }, p.pid));
    } else if (S.phase === "guess") {
      const v = E.view(S, "p1"); ok(Object.keys(v.guess).every(k => k === "p1"), "chute vazou");
      S.cards.forEach(c => S.teams[c.team].filter(x => x !== c.pid).forEach((pid, i) => h({ t: "guess", v: mode === "tier" ? (c.v + i) % 6 : Math.min(100, c.v + i * 7) }, pid)));
    } else if (S.phase === "tvote") {
      const c = S.cards.find(c => c.id === S.tier.queue[S.tier.cur]); const own = E.P(S, c.pid), p0 = own.pts; h({ t: "vote", v: c.v }, c.pid); // o palpite do dono não entra na votação
      S.players.forEach(p => { if (p.pid !== c.pid) h({ t: "vote", v: c.v }, p.pid); }); const r = S.tier.last, mul = S.flash ? 2 : 1;
      ok(r.cnt.reduce((a, b) => a + b, 0) === S.players.length - 1 && r.votes[c.pid] == null, "voto do dono contou"); ok(r.selfHit && own.pts - p0 === (3 + 2) * mul, "palpite certo do dono vale 2");
    } else if (S.phase === "reveal" && S.revN < S.res.order.length) {
      const v = E.view(S, "p2"); const hidden = S.res.order.slice(S.revN).filter(id => S.cards.find(c => c.id === id).pid !== "p2");
      ok(hidden.every(id => v.cards.find(c => c.id === id).v === null), "revelação vazou");
      t += 5000; E.gameTick(S, t);
    } else S.players.forEach(p => h({ t: "ready", v: 1 }, p.pid));
  }
  ok(S.phase === "final", "não terminou " + mode + play);
  return S;
}
{ // duplas: cravar vale 10 na escala e 5 no tier
  const S = E.newGame("ABCD", "p0", "Ana"); for (let i = 1; i < 4; i++) E.applyAction(S, { t: "join", name: "J" + i }, "p" + i, t); const h = (a, p) => E.applyAction(S, a, p || "p0", t);
  h({ t: "set", k: "mode", v: "escala" }); h({ t: "set", k: "play", v: "duplas" }); h({ t: "start" }); S.cards.forEach((c, i) => { c.v = 50; h({ t: "ans", id: c.id, txt: "x" }, c.pid); });
  S.cards.forEach((c, i) => S.teams[c.team].filter(x => x !== c.pid).forEach(p => h({ t: "guess", v: 50 + i }, p))); const D = S.cards.map(c => S.res.duo[c.id]); ok(D[0].pts === 10 && D[0].hit && D[1].pts === 5 && !D[1].hit, "cravar 10, quase 5: " + JSON.stringify(D));
}
let S = game("escala", "coop", 5, 1); console.log("coop:", S.won ? "venceu" : "perdeu", "vidas", S.coop.lives, S.coop.hist.map(h => h.lost).join(","));
S = game("escala", "solo", 6, "up"); console.log("solo:", S.players.map(p => p.name + " " + p.pts).join(" | "));
S = game("tier", "coop", 7, 1); console.log("tier coop:", S.won ? "venceu" : "perdeu", "vidas", S.coop.lives, S.coop.hist.map(h => h.lost + (h.flash ? "⚡" : "")).join(","));
S = game("escala", "duplas", 7, 1); console.log("duplas escala:", S.teams.map((t, i) => t.map(p => S.players.find(x => x.pid === p).name).join("+") + "=" + S.teamPts[i]).join(" | "), "| blefe:", S.blefe && S.blefe.detail);
S = game("tier", "duplas", 4, 1); console.log("duplas tier:", S.teamPts.join(","), "| stats:", JSON.stringify(S.stats));
S = game("tier", "solo", 7, 1); console.log("tier:", S.players.map(p => p.name + " " + p.pts).join(" | "));
// temas da turma: fatia de rodadas respeitada, sem repetir, sugestão de qualquer jogador só na sala de espera
[[50, 8, 10], [100, 8, 10], [50, 2, 10], [0, 8, 10]].forEach(([tw, qt, rounds]) => { for (let k = 0; k < 200; k++) {
  const S = E.newGame("ABCD", "p0", "Ana"); E.applyAction(S, { t: "join", name: "Bia" }, "p1", t);
  ok(!E.applyAction(S, { t: "turmaAdd", title: "sem turma" }, "p1", t), "sugeriu sem turma");
  E.applyAction(S, { t: "turmaSet", name: "resenha", list: [] }, "p0", t);
  for (let i = 0; i < qt; i++) ok(E.applyAction(S, { t: "turmaAdd", title: "tema " + i }, i % 2 ? "p1" : "p0", t), "sugestão recusada");
  ok(!E.applyAction(S, { t: "turmaAdd", title: "TEMA 1" }, "p1", t), "tema repetido entrou"); ok(!E.applyAction(S, { t: "set", k: "tw", v: 100 }, "p1", t), "não anfitrião mudou");
  E.applyAction(S, { t: "set", k: "tw", v: tw }, "p0", t); E.applyAction(S, { t: "set", k: "rounds", v: rounds }, "p0", t); E.applyAction(S, { t: "set", k: "lives", v: 10 }, "p0", t); E.applyAction(S, { t: "start" }, "p0", t);
  ok(!E.applyAction(S, { t: "turmaAdd", title: "no meio" }, "p1", t), "sugeriu durante a partida");
  const seen = [S.theme]; for (let r = 2; r <= rounds; r++) { S.round = r; const th = E.drawTheme(S); seen.push(th); }
  const m = seen.filter(x => x.cat === "turma"); ok(new Set(seen.map(x => x.key)).size === seen.length, "tema repetido"); ok(m.every(x => x.by), "sem autor");
  if (tw === 50) ok(m.length === Math.min(qt, 5), "metade: " + m.length); if (tw === 100) ok(m.length === Math.min(qt, rounds), "todas: " + m.length);
} });
// categorias: o toque marca só o que se quer jogar; sem nada marcado, valem todas
{ const S = E.newGame("ABCD", "p0", "Ana"), set = (k, v, p) => E.applyAction(S, { t: "set", k, v }, p || "p0", t), [a, b] = CATS.map(c => c.id); E.applyAction(S, { t: "join", name: "Bia" }, "p1", t);
  set("cat", a); ok(S.settings.cats.join() === a, "primeiro toque marca só uma"); set("cat", b); ok(S.settings.cats.length === 2, "segundo toque soma"); set("cat", a); ok(S.settings.cats.join() === b, "toque de novo tira");
  ok(!set("cat", "nada") && !set("cat", a, "p1"), "categoria inválida ou de quem não é anfitrião"); for (let i = 0; i < 60; i++) ok(E.drawTheme(S).cat === b, "sorteou fora da escolha");
  set("cat", b); ok(!S.settings.cats.length, "sem nada volta para todas"); CATS.forEach(c => set("cat", c.id)); ok(!S.settings.cats.length, "todas marcadas"); set("cat", a); set("allcats", 1); ok(!S.settings.cats.length, "botão de todas"); }
for (let n = 1; n <= 24; n++) { const d = E.dealTiers(n); ok(d.length === n, "tiers"); }
console.log("polêmica:", S.contro && S.contro.ans, "| blefe:", S.blefe && S.blefe.detail);
console.log("temas:", ALL_THEMES, "| tudo certo");
