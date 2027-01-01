/* ===== a mesa da turma: todo mundo sentado, como numa rodada de Ito na vida real =====
   Sala de espera: a mesa enchendo. Respostas (modo cooperativo): quem já escreveu põe a carta virada para baixo na mesa.
   Ordem e revelação: as cartas vão para o meio e a turma arruma tudo ali. Individual: cada um arruma a própria ordem e a verdadeira é montada no meio. Duplas: os parceiros sentam de frente, um põe a dica e o outro o chute. */
const RODA = (() => {
  const T = "#14202b", z = `stroke="${T}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;
  const LONGO = [3, 7, 10, 11, 14, 16, 21, 22, 26], braco = (d, c) => `<path d="${d}" fill="none" stroke="${T}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="7.500" stroke-linecap="round" stroke-linejoin="round"/>`;
  const veste = (p, x, y, w) => { const n = kitNum(p.av); return kitSVG(kitIdx(p.av, p.name), n ? String(n) : kitIni(p.name)).replace('<svg class="kit kit4"', `<svg x="${x}" y="${y}" width="${w}" height="${w}"`); };
  // de frente, do outro lado da mesa. faz: "escreve", "maos" (mãos na mesa), "festa" ou "triste"
  function frente(p, faz) {
    const L = PERS.look(PERS.lk(p)), pele = PERS.PELE[L[0]], festa = faz === "festa";
    const maos = festa ? "" : braco("M17 62L6 92L30 107", pele) + braco("M83 62L94 92L70 107", pele) + (faz === "escreve" ? `<g class="rabisca"><path d="M34 99L62 97L66 112L30 112Z" fill="#fff" ${z}/><path d="M64 106L76 84" stroke="${T}" stroke-width="8" stroke-linecap="round"/><path d="M64.500 105L75.500 85" stroke="#ffc83d" stroke-width="4" stroke-linecap="round"/></g>` : "");
    return `<svg class="la" viewBox="-14 -42 128 154" aria-hidden="true"><path d="M-4 112V52C-4 40 104 40 104 52V112Z" fill="#3a2166" ${z}/><g class="${festa ? "pula" : "balanca"}">${PERS.corpo(p, festa ? "festa" : "mesa", faz === "triste" ? "x" : festa || faz === "maos" ? "feliz" : "ok")}${maos}</g></svg>`;
  }
  // de costas, do lado de cá da mesa
  function costas(p, faz) {
    const L = PERS.look(PERS.lk(p)), s = PERS.PELE[L[0]], C = PERS.TINTA[L[2]], c = L[1], a = L[3], cor = p.color || "#e5342b";
    const cab = c === 0 || c === 15 ? `<path d="M-19-2C-20-22 20-22 19-2C20 12 10 20 0 20S-20 12-19-2Z" fill="${s}" ${z}/>${c ? `<path d="M-19 2C-16 16 16 16 19 2C18 14 10 20 0 20S-18 14-19 2Z" fill="${C}"/>` : `<path d="M-8-12C-4-15 2-15 5-13" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round" fill="none"/>`}`
      : c === 5 ? `<circle cx="0" cy="-8" r="27" fill="${C}" ${z}/>` : c === 4 ? `<path d="M-19-2C-20-22 20-22 19-2C20 12 10 20 0 20S-20 12-19-2Z" fill="${s}" ${z}/><path d="M-5 16C-7-36 7-36 5 16Z" fill="${C}" ${z}/>`
      : `${LONGO.includes(c) ? `<path d="M-20-4C-26 10-24 24-22 30H22C24 24 26 10 20-4Z" fill="${C}" ${z}/>` : ""}<path d="M-20 0C-24-29 24-29 20 0C21 12 12 17 0 17S-21 12-20 0Z" fill="${C}" ${z}/>${[12, 25].includes(c) ? `<g fill="${C}" ${z}><circle cx="-22" cy="-16" r="9"/><circle cx="22" cy="-16" r="9"/></g>` : c === 17 ? `<circle cx="0" cy="-25" r="8" fill="${C}" ${z}/>` : ""}`;
    const chap = [2, 4, 8, 11, 18, 25].includes(a) ? `<path d="M-21-3C-22-32 22-32 21-3C10 1-10 1-21-3Z" fill="${cor}" ${z}/>${a === 2 ? `<circle cx="0" cy="-28" r="6" fill="#fff6de" ${z}/>` : a === 11 ? `<path d="M-14-2C-10 7 10 7 14-2Z" fill="${cor}" ${z}/>` : ""}` : a === 3 || a === 13 || a === 14 || a === 23 ? `<path d="M-15-8L-15-31H15V-8Z" fill="${{ 3: "#fff6de", 13: "#e9bd5c", 14: "#26313d", 23: "#fff" }[a]}" ${z}/><path d="M-28-4C-14-12 14-12 28-4C14 1-14 1-28-4Z" fill="${{ 3: "#fff6de", 13: "#e9bd5c", 14: "#26313d", 23: "#fff" }[a]}" ${z}/>`
      : a === 6 ? `<path d="M-21 3C-25-32 25-32 21 3" fill="none" stroke="${T}" stroke-width="7"/><rect x="-27" y="-5" width="9" height="15" rx="4" fill="#ffc83d" ${z}/><rect x="18" y="-5" width="9" height="15" rx="4" fill="#ffc83d" ${z}/>` : a === 9 ? `<path d="M-18-10L-21-29L-9-20L0-33L9-20L21-29L18-10C8-14-8-14-18-10Z" fill="#ffc83d" ${z}/>` : a === 5 ? `<path d="M-20-9C-8-6 8-6 20-9V-3C8 0-8 0-20-3Z" fill="#fff" ${z}/>` : "";
    return `<svg viewBox="-14 -36 128 140" aria-hidden="true"><g class="${faz === "festa" ? "pula" : "balanca"}">${braco(faz === "festa" ? "M18 60L0 18" : "M18 60L4 46", s)}${braco(faz === "festa" ? "M82 60L100 18" : "M82 60L96 46", s)}${veste(p, 2, 24, 96)}<g transform="translate(50 14) scale(1.150)"><circle cx="-19" cy="3" r="4.500" fill="${s}" ${z}/><circle cx="19" cy="3" r="4.500" fill="${s}" ${z}/>${cab}${chap}</g></g><path d="M2 104V72C2 62 98 62 98 72V104Z" fill="#4b2a80" ${z}/><path d="M22 104V80M50 104V78M78 104V80" stroke="#2b1550" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  const vazia = la => `<svg viewBox="-14 ${la ? -42 : -36} 128 ${la ? 154 : 140}" aria-hidden="true"><path d="M2 ${la ? 112 : 104}V${la ? 52 : 72}C2 ${la ? 40 : 62} 98 ${la ? 40 : 62} 98 ${la ? 52 : 72}V${la ? 112 : 104}Z" fill="#4b2a8055" stroke="#8d6fd0" stroke-width="3" stroke-dasharray="8 7"/></svg>`;
  // quem olha a tela fica sempre no meio do lado de lá; os outros seguem na ordem da roda
  function ordem() { const L = S.players.slice(), i = L.findIndex(p => p.pid === MYPID); return i > 0 ? L.slice(i).concat(L.slice(0, i)) : L; }
  function mesas(L) {
    const max = isMobile() ? 10 : 20, um = isMobile() ? 5 : 7, n = Math.ceil(L.length / max), R = [];
    for (let k = 0; k < n; k++) { const q = L.slice(Math.round(k * L.length / n), Math.round((k + 1) * L.length / n)), la = q.length <= um ? q.length : Math.ceil(q.length / 2);
      // roda no sentido do relógio: a primeira pessoa vai para o meio da fila de lá
      const d = Math.floor(la / 2), r = q.slice(q.length - d).concat(q.slice(0, q.length - d)); R.push([r.slice(0, la), r.slice(la).reverse()]); }
    return R;
  }
  const lugar = (p, la, x) => p === 0 ? `<figure class="sen nada"></figure>` : !p ? `<figure class="sen vaga">${vazia(la)}<figcaption><b>Cadeira livre</b></figcaption></figure>`
    : `<figure class="sen ${p.pid === MYPID ? "eu" : ""} ${online(p.pid) ? "" : "off"} ${x.ok ? "ok" : ""}" style="--c:${p.color}">${x.fala ? `<span class="fala" aria-hidden="true"><i></i><i></i><i></i></span>` : ""}${la ? frente(p, x.faz) : costas(p, x.faz)}${x.acao || ""}<figcaption><b>${p.pid === S.hostPid ? `<span class="cr">👑 </span>` : ""}${esc(p.name)}</b>${x.ok ? `<span class="tk2" title="${x.ok}">${ic("check")}</span>` : ""}</figcaption></figure>`;
  const tampo = (la, ca, meio, slot) => `<div class="roda"><div class="fila la">${la[0]}</div><div class="tampo">${slot ? `<div class="fila slots">${la[1]}</div>` : ""}<div class="meio">${meio}</div>${slot && ca[1] ? `<div class="fila slots">${ca[1]}</div>` : ""}</div>${ca[0] ? `<div class="fila ca">${ca[0]}</div>` : ""}</div>`;
  function sala() {
    const h = isHost(), L = ordem(); if (L.length < 20) L.push(null);
    return `<section class="rodas" aria-label="Quem está na mesa">${mesas(L).map(([a, b], k) => { const f = (q, la) => q.map((p, i) => lugar(p, la, { faz: i % 3 === 2 ? "festa" : "maos", acao: h && p && p.pid !== MYPID ? `<button class="tirar" data-a="kick" data-k="${p.pid}" title="Tirar da sala" aria-label="Tirar ${esc(p.name)} da sala">×</button>` : "" })).join("");
      return tampo([f(a, 1)], [b.length ? f(b, 0) : ""], k ? "" : `<div class="baralho" aria-hidden="true">${cardBack("xs")}${cardBack("xs")}${cardBack("xs")}</div><p><b class="num">${S.players.length}</b> na mesa<small>cabem até 20</small></p>`); }).join("")}</section>`;
  }
  // mesa com uma vaga de carta na frente de cada pessoa. f(pessoa) diz o que ela faz e o que está na frente dela
  function volta(f, meio, M) {
    const fila = (q, la) => q.map(p => p ? lugar(p, la, f(p)) : lugar(0, la)).join(""), slots = q => q.map(p => `<div class="lugc">${p ? f(p).slot || "" : ""}</div>`).join("");
    return `<section class="rodas" aria-label="A mesa da turma">${(M || mesas(ordem())).map(([a, b, faixa], k) => tampo([fila(a, 1), slots(a)], [b.length ? fila(b, 0) : "", b.length ? slots(b) : ""], (faixa || "") + (k ? "" : meio), 1)).join("")}</section>`;
  }
  // guarda quando cada carta caiu na mesa, para a animação não recomeçar a cada atualização
  function posta(id, tem, dentro, r) {
    const kk = S.uid + S.round + S.phase + (S.phase === "tvote" ? S.tier.cur : ""), K = UI.roda && UI.roda.r === kk ? UI.roda : (UI.roda = { r: kk, t: {}, novo: Date.now() });
    if (!tem) { delete K.t[id]; return `<span class="falta"></span>`; }
    if (!K.t[id]) K.t[id] = Date.now() - K.novo < 60 ? 1 : Date.now(); const d = Date.now() - K.t[id];
    return `<span class="posta ${d < 1100 ? "cai" : ""}" style="--r:${r || 0}deg;${d < 1100 ? `animation-delay:-${d}ms` : ""}">${dentro || cardBack("xs")}</span>`;
  }
  const torto = (p, i) => ((i || 0) * 9 + p.name.length * 7) % 13 - 6, pronta = c => !!(c.ans || c.done);
  // duplas: quem joga junto senta de frente. Num trio, a terceira pessoa fica ao lado
  const COR = ["#ffd24a", "#36c9ff", "#ff7ac8", "#5ee08a", "#ff9d4d", "#b79bff", "#ff6b6b", "#d7e36b", "#6be3d2", "#e0b08a"];
  function pares() {
    const T = S.teams.map((t, i) => ({ t: t.includes(MYPID) ? [MYPID].concat(t.filter(x => x !== MYPID)) : t.slice(), i })), eu = T.findIndex(x => x.t[0] === MYPID), G = eu > 0 ? T.slice(eu).concat(T.slice(0, eu)) : T;
    const C = G.flatMap(({ t, i }) => [[t[0], t[1], i]].concat(t.slice(2).map(x => [x, 0, i]))), max = isMobile() ? 5 : 10, n = Math.ceil(C.length / max), R = [];
    for (let k = 0; k < n; k++) { let q = C.slice(Math.round(k * C.length / n), Math.round((k + 1) * C.length / n)); const d = Math.floor(q.length / 2); if (!q.some((x, z) => z && x[2] === q[z - 1][2])) q = q.slice(q.length - d).concat(q.slice(0, q.length - d));
      R.push([q.map(x => pl(x[0])), q.map(x => x[1] ? pl(x[1]) : 0), `<div class="fila faixas">${q.map(x => `<span style="--t:${COR[x[2] % COR.length]}">Dupla ${x[2] + 1}</span>`).join("")}</div>`]); }
    return R;
  }
  const conta = (ja, tot, um, mais, sub) => `<p aria-live="polite"><b class="num">${ja} de ${tot}</b> ${tot === 1 ? um : mais}<small>${sub}</small></p>`;
  function respostas() {
    const tot = S.cards.length, ja = S.cards.filter(pronta).length, du = duo();
    return volta(p => { const cs = S.cards.filter(c => c.pid === p.pid); if (!cs.length) return { faz: "maos" }; const ok = cs.every(pronta);
      return { faz: ok ? "maos" : "escreve", fala: !ok && online(p.pid), ok: ok ? "já escreveu" : "", slot: cs.map((c, i) => posta(c.id, pronta(c), "", torto(p, i))).join("") }; },
    du ? conta(ja, tot, "dica na mesa", "dicas na mesa", "quem está de frente vai tentar adivinhar") : conta(ja, tot, "carta na mesa", "cartas na mesa", "viradas para baixo até todo mundo escrever"), du ? pares() : 0);
  }
  // duplas: a dica já está na mesa e quem está de frente põe o chute virado para baixo
  function chutes() {
    const foi = S.guessed || [], tot = S.players.filter(p => S.teams.some(t => t.includes(p.pid)) && !S.cards.some(c => c.pid === p.pid)).length;
    return volta(p => { const c = S.cards.find(c => c.pid === p.pid); if (c) return { faz: "maos", slot: posta("d" + c.id, 1, "", torto(p)) }; const ok = foi.includes(p.pid); return { faz: ok ? "maos" : "escreve", fala: !ok && online(p.pid), ok: ok ? "já chutou" : "", slot: posta("g" + p.pid, ok, "", torto(p)) }; },
      conta(foi.length, tot, "chute na mesa", "chutes na mesa", "tudo virado até a revelação"), pares());
  }
  const valor = v => tierMode() ? tierCard(v, { cls: "xs" }) : numCard(v, { cls: "xs" });
  function duplas() {
    const r = S.res, n = r.order.length, k = Math.min(S.revN || 0, n), all = k >= n;
    return volta(p => { const ti = S.teams.findIndex(t => t.includes(p.pid)), z = r.order.findIndex(id => cardBy(id).team === ti); if (z < 0) return { faz: "maos" }; const id = r.order[z], c = cardBy(id), d = r.duo[id], on = z < k && !d.hidden, v = c.pid === p.pid ? c.v : (d.guesses || {})[p.pid];
      return { faz: on && (all || z === k - 1) ? d.pts ? "festa" : "triste" : "maos", ok: all && p.ready ? "pronto" : "", slot: on ? v == null ? `<span class="falta"></span>` : posta("r" + p.pid, 1, valor(v), 0) : posta("v" + p.pid, 1, "", torto(p)) }; },
      `<p>${all ? "Tudo virado" : `<b class="num">${k} de ${n}</b> duplas reveladas`}<small>de um lado a carta de verdade, do outro o chute</small></p>`, pares());
  }
  // tier list individual: a resposta no meio e um voto na frente de cada pessoa
  function votos() {
    const c = cardBy(S.tier.queue[S.tier.cur]), foi = S.tier.voted || [];
    return volta(p => { const ok = foi.includes(p.pid); return { faz: ok ? "maos" : "escreve", fala: !ok && online(p.pid), ok: ok ? "já votou" : "", slot: posta("t" + p.pid, ok, "", torto(p)) }; },
      `<p class="frase"><small>${esc(pl(c.pid).name)} respondeu</small><b>“${esc(c.ans)}”</b><small>${foi.length} de ${S.players.length} votos na mesa</small></p>`);
  }
  function abertos() {
    const r = S.tier.last, c = cardBy(r.id);
    return volta(p => { const dono = p.pid === c.pid, v = dono ? r.self : r.votes[p.pid]; return { faz: r.pts[p.pid] > 0 ? "festa" : "maos", ok: p.ready ? "pronto" : "", slot: v == null ? `<span class="falta"></span>` : posta("a" + p.pid, 1, tierCard(v, { cls: "xs" }), 0) }; },
      `<p>A turma pôs em ${tierChip(r.placed)} e era ${tierChip(r.real)}<small>quem comemora pontuou</small></p>`);
  }
  const filas = L => { const k = Math.ceil(L.length / (isMobile() ? 7 : 10)), R = []; for (let i = 0; i < k; i++) R.push(L.slice(Math.round(i * L.length / k), Math.round((i + 1) * L.length / k))); return R; };
  // ordem, tier list e revelação: as cartas ficam no meio e a turma em volta
  function centro(dentro, x) {
    x = x || {}; const d = now() - (S.phaseT || 0), chega = ["order", "tplace"].includes(S.phase) && d < 3600, L = ordem(), n = S.cards.length;
    const monte = chega && d < 1900 ? `<div class="monte" aria-hidden="true">${S.cards.map((c, i) => `<span style="--x:${n > 1 ? Math.round((i / (n - 1) - .5) * 90) : 0};--r:${(i * 37) % 24 - 12}deg;animation-delay:${i * 30 - d}ms">${cardBack("sm")}</span>`).join("")}</div>` : "";
    return `<section class="roda arruma ${chega ? "chega" : ""}" style="--d:${-Math.round(d)}ms">${filas(L).map(q => `<div class="fila la">${q.map(p => lugar(p, 1, { faz: (x.faz || {})[p.pid] || x.todos || "maos", fala: x.pensa && !p.ready && online(p.pid), ok: p.ready ? "pronto" : "" })).join("")}</div>`).join("")}<div class="tampo">${monte}${dentro}</div></section>`;
  }
  return { sala, respostas, centro, chutes, duplas, votos, abertos };
})();
