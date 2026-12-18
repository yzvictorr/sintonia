
/* ---------- ícones desenhados (traço único, 24×24) no lugar dos emojis ---------- */
const ICO = {
  olho: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  olhox: '<path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 6.4 0 10 6 10 6a17 17 0 0 1-3 3.6M6.6 6.7A16.6 16.6 0 0 0 2 12s3.6 6.5 10 6.5c1.8 0 3.3-.5 4.6-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  bola: '<circle cx="12" cy="12" r="9"/><path d="M12 7.6l3.5 2.5-1.3 4.1H9.8l-1.3-4.1z"/><path d="M12 7.6V3.2M15.5 10.1l4.2-1.4M14.2 14.2l2.6 3.6M9.8 14.2l-2.6 3.6M8.5 10.1L4.3 8.7"/>',
  chuteira: '<path d="M3 15.5V9.5h4.5l1.5 2h3.5l2-1.5h1.5c2.5 0 5 1.5 5 4v1.5z"/><path d="M3 15.5v1.5h18v-1.5M6.5 17v2.2M10.5 17v2.2M14.5 17v2.2M18.5 17v2.2M10 9.5l1.2-1.8M13 10l1.2-1.8"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M10.5 18.2h3"/>',
  dupla: '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M2.5 20c0-3.3 2.5-5.6 5.5-5.6s5.5 2.3 5.5 5.6M13.2 15c.9-.6 2-.9 3.3-.9 2.8 0 5 2.1 5 5.4"/>',
  moeda: '<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.5-.9-1.5-1.4-2.6-1.4-1.5 0-2.6.8-2.6 2s1 1.6 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2.1-.5-2.6-1.4M12 6.4v1.6M12 16v1.6"/>',
  taca: '<path d="M7 3.5h10v4.5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.2a3 3 0 0 0 3.1 4M17 5.5h2.8a3 3 0 0 1-3.1 4M12 13v3.5M8.5 20.5h7M9.5 16.5h5v4h-5z"/>',
  estrela: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.6 2.6 0 1 1 3.7 2.4c-.7.3-1.1.9-1.1 1.6v.6M12 16.9v.2"/>',
  contrato: '<path d="M6 2.5h8.5l4 4v15H6z"/><path d="M14.5 2.5v4h4M9 11h7M9 14.5h4.5M13 19.2l4.2-4.2 1.6 1.6-4.2 4.2H13z"/>',
  lesao: '<path d="M4.4 15.3l10.9-10.9a3.1 3.1 0 0 1 4.3 0l0 0a3.1 3.1 0 0 1 0 4.3L8.7 19.6a3.1 3.1 0 0 1-4.3 0l0 0a3.1 3.1 0 0 1 0-4.3z"/><path d="M9.4 9.4l5.2 5.2M11 12h.01M12.6 10.4h.01M12.6 13.6h.01M14.2 12h.01"/>',
  cartas: '<rect x="4" y="7" width="11" height="14" rx="1.6"/><path d="M8 7V4.6A1.6 1.6 0 0 1 9.6 3h8.8A1.6 1.6 0 0 1 20 4.6v11.8a1.6 1.6 0 0 1-1.6 1.6H15"/>',
  bifurca: '<path d="M12 22v-8.5M12 13.5L6.5 8M12 13.5L17.5 8M6.5 8V3.5M6.5 3.5L4 6M6.5 3.5L9 6M17.5 8V3.5M17.5 3.5L15 6M17.5 3.5L20 6"/>',
  broto: '<path d="M12 21v-9.5"/><path d="M12 11.5c0-4.2-3-6.5-7.5-6.5 0 4.2 3 6.5 7.5 6.5zM12 14c0-3.3 2.6-5.5 6.5-5.5 0 3.3-2.6 5.5-6.5 5.5z"/>',
  guardasol: '<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM12 3c-2.5 2.5-3.5 5.5-3.5 9M12 3c2.5 2.5 3.5 5.5 3.5 9M12 12v8.5M8.5 21h7"/>',
  estadio: '<path d="M2.5 10c3.2-3.4 15.8-3.4 19 0v7.5c-3.2 3.4-15.8 3.4-19 0z"/><path d="M2.5 10c3.2 3.4 15.8 3.4 19 0M6 7.6V3.5M18 7.6V3.5M4.5 3.5h3M16.5 3.5h3M12 12.5v6"/>',
  escudo: '<path d="M12 2.5l8 3v6c0 5-3.4 8.7-8 10.5-4.6-1.8-8-5.5-8-10.5v-6z"/>',
  alvo: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  espadas: '<path d="M4 4l10 10M4 4h3.5M4 4v3.5M20 4L10 14M20 4h-3.5M20 4v3.5M8 13l-4 4 3 3 4-4M16 13l4 4-3 3-4-4"/>',
  carrinho: '<path d="M2.5 4h2.6l2.4 11h10.4L20.5 7.5H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  casa: '<path d="M3 11l9-7 9 7v9.5H3z"/><path d="M9.5 20.5V14h5v6.5"/>',
  coroa: '<path d="M3 8l4.5 4.5L12 5l4.5 7.5L21 8l-2 11H5z"/><path d="M5 19h14"/>',
  microfone: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4M8.5 21.5h7"/>',
  aviao: '<path d="M21.5 4.5L2.5 11l6.5 2.5L21.5 4.5zM9 13.5l2.5 6.5 3-4.5M21.5 4.5L14.5 16"/>',
  coracao: '<path d="M12 20s-8.5-5.2-8.5-11.2A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.3C20.5 14.8 12 20 12 20z"/>',
  nota: '<rect x="2.5" y="6" width="19" height="12" rx="1.8"/><circle cx="12" cy="12" r="3"/><path d="M6 9.5v5M18 9.5v5"/>',
  livro: '<path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19.5v15.5H6.2A2.2 2.2 0 0 0 4 20.7z"/><path d="M4 20.7A2.2 2.2 0 0 1 6.2 18.5h13.3V21H6.2"/>',
  dado: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
  raio: '<path d="M13.5 2.5L4.5 13.5h6.5l-1 8 9-11h-6.5z"/>',
  apito: '<path d="M3 11.5a5.5 5.5 0 1 0 11 0V9h7.5V5.5H8.5A5.5 5.5 0 0 0 3 11z"/><circle cx="8.5" cy="11.5" r="1.6"/>',
  grupo: '<circle cx="12" cy="7.5" r="3"/><circle cx="5.5" cy="9.5" r="2.2"/><circle cx="18.5" cy="9.5" r="2.2"/><path d="M6.5 20.5c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5M1.5 19c0-2.3 1.7-4 4-4M22.5 19c0-2.3-1.7-4-4-4"/>',
  mapa: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  balao: '<path d="M4 5.5h16v10.5H10l-4.5 4v-4H4z"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>',
  bandeira: '<path d="M5 21V3.5M5 4h12.5l-2.5 4 2.5 4H5"/>',
  cadeado: '<rect x="5" y="10.5" width="14" height="10.5" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  setas: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
  predio: '<path d="M4 21V5.5l8-3v18.5M12 21V9l8 2.5V21M7 8.5h2M7 12h2M7 15.5h2M15 14h2M15 17.5h2M2.5 21h19"/>'
};
function ico(n, cls) { return `<svg class="ico ${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[n] || ICO.bola}</svg>`; }
/* não redesenha a tela no meio de um toque/clique (senão o botão some e o clique se perde) */
const HOLD = { down: false, pend: false, at: 0 };
function holdRender(fn) { if (HOLD.down && Date.now() - HOLD.at < 1500) { HOLD.pend = fn; return true; } return false; }
document.addEventListener("pointerdown", () => { HOLD.down = true; HOLD.at = Date.now(); }, true);
["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, () => { HOLD.down = false; if (HOLD.pend) { const f = HOLD.pend; HOLD.pend = false; setTimeout(f, 40); } }, true));
/* ================= Sintonia: telas e rede ================= */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
const MYPID = store("sin_pid") || (() => { const p = "p" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36); store("sin_pid", p); return p; })();
const TIER = ["S", "A", "B", "C", "D", "F"];
const TCOL = ["#ff3b6b", "#ff8a3d", "#ffd23f", "#7ee36b", "#3fc6ff", "#9a7bff"];
/* ---------- camisas (avatar dos jogadores): padrões de clubes de verdade, sem escudo ---------- */
// [padrão, cor 1, cor 2, cor 3, clube] · v listras verticais, h horizontais, s faixa diagonal, c faixa central, b faixa no peito, m mangas, x metades, p lisa
const AVKITS = [
  ["h", "#c8102e", "#111111", "", "Flamengo"], ["p", "#ffffff", "#111111", "", "Corinthians"], ["p", "#006437", "#ffffff", "", "Palmeiras"], ["b", "#ffffff", "#e30613", "#111111", "São Paulo"],
  ["p", "#ffffff", "#111111", "", "Santos"], ["s", "#111111", "#ffffff", "", "Vasco"], ["v", "#8a1538", "#00613c", "#ffffff", "Fluminense"], ["v", "#111111", "#ffffff", "", "Botafogo"],
  ["v", "#0d80bf", "#111111", "#ffffff", "Grêmio"], ["p", "#e30613", "#ffffff", "", "Internacional"], ["v", "#ffffff", "#111111", "", "Atlético-MG"], ["p", "#0033a0", "#ffffff", "", "Cruzeiro"],
  ["b", "#ffffff", "#0055a4", "#e30613", "Bahia"], ["h", "#d0101b", "#0b3d91", "#ffffff", "Fortaleza"], ["h", "#d71920", "#111111", "", "Sport"], ["v", "#c8102e", "#111111", "", "Athletico-PR"],
  ["v", "#111111", "#ffffff", "", "Ceará"], ["h", "#cc1010", "#111111", "", "Vitória"],
  ["p", "#ffffff", "#e8c400", "", "Real Madrid"], ["v", "#a50044", "#004d98", "", "Barcelona"], ["p", "#6cabdd", "#ffffff", "", "Manchester City"], ["p", "#c8102e", "#ffffff", "", "Liverpool"],
  ["p", "#da291c", "#111111", "", "Manchester United"], ["m", "#ef0107", "#ffffff", "", "Arsenal"], ["p", "#034694", "#ffffff", "", "Chelsea"], ["p", "#dc052d", "#ffffff", "", "Bayern"],
  ["c", "#0a1d4a", "#d0101b", "#ffffff", "PSG"], ["v", "#ffffff", "#111111", "", "Juventus"], ["v", "#d0101b", "#111111", "", "Milan"], ["v", "#0a4aa6", "#111111", "", "Inter de Milão"],
  ["p", "#fde100", "#111111", "", "Borussia Dortmund"], ["v", "#d0101b", "#ffffff", "", "Atlético de Madrid"], ["p", "#e30613", "#ffffff", "", "Benfica"], ["v", "#1d4fa8", "#ffffff", "", "Porto"]
];
const AVKITS_BR = 18; // as 18 primeiras são do Brasil
function kitIdx(av, name) { const m = /^k(\d+)$/.exec(av || ""); if (m && AVKITS[+m[1]]) return +m[1]; let h = 0; for (const c of String(name || av || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % AVKITS.length; }
function kitSVG(k, txt) {
  const [pat, c1, c2, c3x] = AVKITS[k] || AVKITS[0], c3 = c3x || c2, id = "kt" + (kitSVG.n = (kitSVG.n || 0) + 1);
  const SH = "M30 12 L42 8 Q50 16 58 8 L70 12 L92 26 L82 44 L72 38 L72 92 L28 92 L28 38 L18 44 L8 26 Z";
  let d = "";
  if (pat === "v") for (let i = 1; i < 9; i += 2) d += `<rect x="${i * 11.1}" y="0" width="11.1" height="100" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "h") for (let i = 1; i < 8; i += 2) d += `<rect x="0" y="${8 + i * 11}" width="100" height="11" fill="${c3x && i % 4 === 3 ? c3 : c2}"/>`;
  if (pat === "s") d = `<path d="M18 20 L34 8 L86 92 L70 92 Z" fill="${c2}"/>`;
  if (pat === "c") d = `<rect x="40" y="0" width="20" height="100" fill="${c2}"/>${c3x ? `<rect x="37" y="0" width="3" height="100" fill="${c3}"/><rect x="60" y="0" width="3" height="100" fill="${c3}"/>` : ""}`;
  if (pat === "b") d = c3x ? `<rect x="0" y="38" width="100" height="7" fill="${c2}"/><rect x="0" y="45" width="100" height="4" fill="#ffffff"/><rect x="0" y="49" width="100" height="7" fill="${c3}"/>` : `<rect x="0" y="40" width="100" height="16" fill="${c2}"/>`;
  if (pat === "m") d = `<path d="M70 12 L92 26 L82 44 L72 38 Z M30 12 L8 26 L18 44 L28 38 Z" fill="${c2}"/>`;
  if (pat === "x") d = `<rect x="50" y="0" width="50" height="100" fill="${c2}"/>`;
  const light = pat === "p" && /^#(f|e|6c|fd)/i.test(c1);
  const t = txt ? `<text x="50" y="75" text-anchor="middle" font-family="Archivo, Inter, sans-serif" font-weight="900" font-size="32" fill="${light ? "#111" : "#fff"}" stroke="rgba(0,0,0,.5)" stroke-width="${light ? 0 : 1.2}">${String(txt).replace(/[<>&"]/g, "")}</text>` : "";
  return `<svg class="kit" viewBox="4 4 92 92" aria-hidden="true"><defs><clipPath id="${id}"><path d="${SH}"/></clipPath></defs><path d="${SH}" fill="${c1}"/><g clip-path="url(#${id})">${d}</g><path d="M44 8 Q50 16 56 8 L58 9 Q50 22 42 9Z" fill="${pat === "p" ? c2 : "#fff"}"/><path d="${SH}" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/>${t}</svg>`;
}
function kitIni(name) { const w = String(name || "?").trim().split(/\s+/); return ((w[0] || "?")[0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase(); }
/* camisa de um jogador da sala (p = {av, name}) */
function AV(p) { return p ? kitSVG(kitIdx(p.av, p.name), kitIni(p.name)) : kitSVG(0, "?"); }
/* seletor de camisa da tela inicial: Brasil e Europa */
const KSHORT = { "Manchester City": "Man. City", "Manchester United": "Man. United", "Inter de Milão": "Inter", "Borussia Dortmund": "Dortmund", "Atlético de Madrid": "Atl. Madrid", "Internacional": "Inter-RS", "Athletico-PR": "Athletico" };
function kitPicker(cur, name) {
  const k = /^k\d+$/.test(cur || "") ? kitIdx(cur, name) : -1, ini = kitIni(name || "?");
  const b = i => `<button type="button" class="${i === k ? "on" : ""}" data-a="av" data-k="k${i}" title="${AVKITS[i][4]}" aria-label="Camisa do ${AVKITS[i][4]}">${kitSVG(i, ini)}<small>${KSHORT[AVKITS[i][4]] || AVKITS[i][4]}</small></button>`;
  const all = AVKITS.map((_, i) => i);
  return `<div class="kitg"><span class="kitl">🇧🇷 Brasil</span><div class="kits">${all.slice(0, AVKITS_BR).map(b).join("")}</div><span class="kitl">🇪🇺 Europa</span><div class="kits">${all.slice(AVKITS_BR).map(b).join("")}</div>${k >= 0 ? `<span class="kitsel">Você vai jogar com a camisa do <b>${AVKITS[k][4]}</b></span>` : ""}</div>`;
}

/* ---------- troca a tela sem derrubar o campo em que a pessoa está digitando ---------- */
function setApp(html, root) {
  root = root || document.getElementById("app");
  const ae = document.activeElement;
  const typing = ae && ae.id && root.contains(ae) && (ae.tagName === "TEXTAREA" || (ae.tagName === "INPUT" && /^(text|search|email|tel|url|password|)$/.test(ae.type || "")));
  if (!typing) { root.innerHTML = html; return; }
  const tmp = root.cloneNode(false); tmp.innerHTML = html;
  const nw = tmp.querySelector("#" + (window.CSS && CSS.escape ? CSS.escape(ae.id) : ae.id));
  if (!nw || nw.tagName !== ae.tagName) { root.innerHTML = html; return; }
  const sync = (o, n) => { for (const a of [...o.attributes]) if (!n.hasAttribute(a.name) && a.name !== "value") o.removeAttribute(a.name); for (const a of [...n.attributes]) if (a.name !== "value" && o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); };
  const walk = (o, n) => {
    if (o === ae) { sync(o, n); return true; }
    const nk = [...n.childNodes], ki = nk.findIndex(c => c === nw || (c.contains && c.contains(nw)));
    const ok = [...o.childNodes].find(c => c === ae || (c.contains && c.contains(ae)));
    if (ki < 0 || !ok || ok.nodeName !== nk[ki].nodeName) return false;
    for (const c of [...o.childNodes]) if (c !== ok) o.removeChild(c);
    nk.forEach((c, i) => { if (i < ki) o.insertBefore(c, ok); else if (i > ki) o.appendChild(c); });
    if (o !== root) sync(o, n);
    return walk(ok, nk[ki]);
  };
  if (!walk(root, tmp)) root.innerHTML = html;
}

let S = null;
const UI = { theme: store("sin_theme") || "neon", drawer: null, chatSeen: 0, streamer: !!store("sin_streamer"), mute: !!store("sin_mute"), name: store("sin_name") || "", err: "", draft: {}, sel: null, invite: "", rules: false, custom: false, leaveAsk: false };
const NET = { ws: null, code: null, seq: Date.now(), queue: [], tries: 0, hb: null, off: 0, joined: false };

/* ---------- utilidades ---------- */
function me() { return S ? S.players.find(p => p.pid === MYPID) : null; }
function isHost() { return !!S && S.hostPid === MYPID; }
function now() { return Date.now() + (NET.off || 0); }
function pl(pid) { return S.players.find(p => p.pid === pid) || { name: "?", color: "#8d9bb4", av: "" }; }
function cardBy(id) { return S.cards.find(c => c.id === id); }
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("on"), 2600); }
function isMobile() { return window.innerWidth < 760; }
function coop() { return S.settings.play === "coop"; }
function duo() { return S.settings.play === "duplas"; }
function myTeam() { return (S.teams || []).findIndex(t => t.includes(MYPID)); }
function teamName(ti) { return (S.teams[ti] || []).map(pid => pl(pid).name).join(" + "); }
function teamTag(ti) { return `<span class="teamtag">${(S.teams[ti] || []).map(pid => tag(pid)).join("")}</span>`; }
function escCoop() { return !tierMode() && coop(); }
function fmtL(x) { return String(Math.round(x * 2) / 2).replace(".", ","); }
// modo streamer: esconde o código da sala e os seus segredos
function hideMine() { return UI.streamer && !(UI.peek && Date.now() - UI.peek < 3000); }
function codeTxt(c) { return UI.streamer ? "••••" : esc(c); }
function myVal(c) { return c.pid === MYPID && hideMine() ? null : c.v; }
function tierMode() { return S.settings.mode === "tier"; }
function catOf(id) { if (id === "turma") return { id: "turma", ic: "👥", name: S && S.turma ? "Turma " + S.turma.name : "Temas da turma" }; return CATS.find(c => c.id === id); }
function numCol(v) { const h = 205 - (v - 1) / 99 * 215; return `hsl(${(h + 360) % 360} 95% 58%)`; }
function dlEl(d) { return d ? `<b class="clock num" data-dl="${d}">–</b>` : ""; }
function plural(n, a, b) { return n === 1 ? a : b; }
function tag(pid, extra) { const p = pl(pid); return `<span class="tagw" style="--c:${p.color}"><i class="av">${AV(p)}</i>${esc(p.name)}${extra || ""}</span>`; }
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
    if (S.phase === "lobby" && isHost() && !S.turma && store("sin_turma") && UI.turmaTried !== S.code) { UI.turmaTried = S.code; act({ t: "turma", name: store("sin_turma") }); }
    rememberRoom(); render(); effects(prev);
  }
}
function rooms() { try { return JSON.parse(store("sin_rooms") || "[]").filter(r => Date.now() - r.t < 864e5).slice(0, 1); } catch (e) { return []; } }
// só guarda a sala que ainda está rolando; partida encerrada sai da lista de "voltar"
function rememberRoom() { if (!S || !me()) return; if (S.phase === "final") { if (rooms().some(r => r.code === S.code)) store("sin_rooms", JSON.stringify(rooms().filter(r => r.code !== S.code))); return; } store("sin_rooms", JSON.stringify([{ code: S.code, t: Date.now() }])); }
function leaveRoom() { UI.invite = ""; if (NET.ws && S && S.phase === "lobby" && me()) act({ t: "leave" }); if (NET.ws) { srvSend({ t: "bye" }); try { NET.ws.close(); } catch (e) { } } NET.ws = null; NET.code = null; NET.joined = false; NET.queue = []; S = null; store("sin_last", null); history.replaceState(null, "", location.pathname); render(); }
function newCode() { const A = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let c = ""; for (let i = 0; i < 4; i++) c += A[Math.floor(Math.random() * A.length)]; return c; }
function roomLink(code) { return location.origin + location.pathname + "?sala=" + code; }
async function copyLink() {
  const url = roomLink(S.code);
  if (navigator.share && isMobile()) { try { await navigator.share({ title: "Sintonia", text: "Bora jogar Sintonia! Sala " + S.code, url }); return; } catch (e) { } }
  try { await navigator.clipboard.writeText(url); toast("Link da sala copiado! Manda pros amigos."); } catch (e) { toast(url); }
}

/* ---------- ícones (traço, no estilo do jogo) ---------- */
const IC = {
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.2 1.2"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
  sound: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
  mute: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6M21 9l-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  cam: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  exit: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
  photo: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 20h8M9 17h6"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5.5 6"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  grip: '<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
};
function ic(n, cls) { return `<svg class="ic ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ""}</svg>`; }
const THEMES = [["neon", "Neon"], ["papel", "Papel"], ["estadio", "Estádio"]];

/* ---------- peças visuais ---------- */
const LOGO = `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00e5ff"/><stop offset="1" stop-color="#ff2bd6"/></linearGradient></defs>
<rect x="8" y="8" width="104" height="104" rx="28" fill="#110a22" stroke="url(#lg1)" stroke-width="5"/>
<path d="M28 78a32 32 0 0 1 64 0" fill="none" stroke="#2c1c52" stroke-width="10" stroke-linecap="round"/>
<path d="M28 78a32 32 0 0 1 64 0" fill="none" stroke="url(#lg1)" stroke-width="10" stroke-linecap="round" stroke-dasharray="2 9.5"/>
<path d="M60 78 L80 52" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="78" r="7" fill="#fff"/>
<path d="M30 96q7.5-8 15 0t15 0 15 0 15 0" fill="none" stroke="url(#lg1)" stroke-width="4" stroke-linecap="round"/></svg>`;
function numCard(v, opt) { opt = opt || {}; const hid = v == null; return `<div class="ncard ${hid ? "hid" : ""} ${opt.cls || ""}" style="--k:${hid ? "#2c1c52" : numCol(v)}">${hid ? `<b>?</b>` : `<b class="num">${v}</b>`}<span class="gauge"><i style="width:${hid ? 0 : v}%"></i></span>${opt.label ? `<small>${opt.label}</small>` : ""}</div>`; }
function tierCard(v, opt) { opt = opt || {}; const hid = v == null; return `<div class="tcard ${hid ? "hid" : ""} ${opt.cls || ""}" style="--k:${hid ? "#2c1c52" : TCOL[v]}"><b>${hid ? "?" : TIER[v]}</b>${opt.label ? `<small>${opt.label}</small>` : ""}</div>`; }
function secretCard(c, opt) { const v = myVal(c); return tierMode() ? tierCard(v, opt) : numCard(v, opt); }
function tierChip(v) { return `<span class="tchip" style="--k:${TCOL[v]}">${TIER[v]}</span>`; }
function scaleBar(th) {
  const lo = tierMode() ? "F" : "1", hi = tierMode() ? "S" : "100";
  return `<div class="scale"><span><b>${lo}</b>${esc(th.lo)}</span><i></i><span class="r">${esc(th.hi)}<b>${hi}</b></span></div>`;
}
function themeBanner(extra) {
  const th = S.theme; if (!th) return ""; const c = catOf(th.cat);
  return `<section class="theme ${S.flash ? "isflash" : ""}">${eqBars()}<div class="tk"><span>${c ? c.ic + " " + esc(c.name) : "✍️ Tema do anfitrião"}</span><span class="pill">Rodada ${S.round}/${S.settings.rounds}</span>${S.flash ? `<span class="pill flashp">⚡ Relâmpago</span>` : ""}${coop() ? livesHTML() : ""}${S.phase === "reveal" ? "" : dlEl(S.dl)}</div>
    <h1>${esc(th.t)}</h1>${scaleBar(th)}${extra || ""}</section>${mesa()}`;
}
function eqBars() { if (!eqBars.h) eqBars.h = Array.from({ length: 48 }, (_, i) => `<i style="--h:${20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%;--d:${(i * 137 % 100) / 50}s"></i>`).join(""); return `<div class="eq" aria-hidden="true">${eqBars.h}</div>`; }
function livesHTML() { const n = Math.max(0, S.coop ? S.coop.lives : 0), f = Math.floor(n), half = n - f >= 0.5; return `<span class="lives ${UI.hurtT && Date.now() - UI.hurtT < 900 ? "hurt" : ""}" title="Vidas do grupo">${"<i>❤️</i>".repeat(Math.min(f, 10))}${half ? `<i class="half">❤️</i>` : ""}${n <= 0 ? "💀" : ""}<b class="num">${fmtL(n)}</b></span>`; }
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
  return `<div class="vin ${S.flash ? "isflash" : ""}" data-a="vin" style="${d}"><div class="vinbox" style="${d}">${S.flash ? `<div class="flashbig">⚡ Rodada relâmpago ⚡</div><span class="kick">Tempo curto, sem chat${coop() ? " · perfeita vale +2 vidas" : " · pontos em dobro"}</span>` : `<span class="kick">Rodada ${S.round} de ${S.settings.rounds}</span>`}<div class="vincat">${c ? c.ic + " " + esc(c.name) : "✍️ Tema do anfitrião"}</div><h1>${esc(S.theme.t)}</h1>${scaleBar(S.theme)}</div></div>`;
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
    const r = S.res, list = r.order.slice(prev.revN || 0, S.revN), anyBad = coop() && list.some(id => (r.cost || {})[id] > 0);
    const c = cardBy(list[list.length - 1]); SFX.flip(c && (tierMode() ? 90 - c.v * 12 : c.v));
    if (anyBad) { setTimeout(SFX.bad, 350); UI.hurtT = Date.now() + 350; }
    if (S.revN >= (r.n || r.order.length) && r.order.length === (r.n || r.order.length)) { if (coop() && r.perfect) { setTimeout(() => { SFX.win(); confetti(); }, 500); } }
  }
  if (S.phase === "tshow" && prev && prev.phase === "tvote") { const x = S.tier.last; setTimeout(() => x.placed === x.real ? (SFX.win(), confetti(50)) : SFX.flip(50 + (5 - x.real) * 10), 500); }
  if (S.phase === "final" && prev && prev.phase !== "final" && S.won !== false) setTimeout(() => { SFX.win(); confetti(140); }, 300);
}

/* ---------- moldura ---------- */
const PH = { guess: "Chutes", lobby: "Sala de espera", answer: "Respostas", order: "Montando a ordem", tplace: "Montando a tier list", reveal: "Revelação", tvote: "Votação", tshow: "Resultado", tboard: "Tier list", final: "Fim de jogo" };
function render() {
  if (holdRender(render)) return;
  if (UI.hold) { UI.pending = true; return; }
  document.body.dataset.theme = UI.theme;
  const ae = document.activeElement, keep = ae && ae.id ? { id: ae.id, s: ae.selectionStart } : null;
  const key = S ? S.phase + S.round + (S.tier ? S.tier.cur : "") : "home"; const changed = key !== render.key, sy = changed ? 0 : window.scrollY; render.key = key;
  const ch = document.querySelector(".chat .msgs"), atBottom = !ch || ch.scrollHeight - ch.scrollTop - ch.clientHeight < 40;
  setApp(topBar() + `<main class="wrap ${changed ? "enter" : ""}">${S ? room() : homeView()}</main>` + (UI.rules ? rulesModal() : "") + (UI.qr ? qrModal() : "") + vinheta() + mobileBar() + menuSheet());
  if (UI.qr) drawQR();
  if (keep) { const el = document.getElementById(keep.id); if (el) { el.focus(); if (keep.s != null && el.setSelectionRange) try { el.setSelectionRange(keep.s, keep.s); } catch (e) { } } }
  window.scrollTo(0, sy);
  const ch2 = document.querySelector(".chat .msgs"); if (ch2 && atBottom) ch2.scrollTop = ch2.scrollHeight;
  clocks();
}
function topBar() {
  const mob = isMobile();
  const code = S ? `<span class="chip">${mob ? "" : "Sala "}<b>${codeTxt(S.code)}</b><button class="btn sm ghost icb" data-a="copy" title="Copiar o link da sala">${ic("link")}${mob ? "" : " Link"}</button></span>` : "";
  return `<header class="top"><div class="wrap"><div class="brand" data-a="home">${LOGO}${S && mob ? "" : `<span>Sin<b>tonia</b></span>`}</div>${code}
    ${S && S.phase !== "lobby" && !mob ? `<span class="chip ph">${PH[S.phase] || ""}</span>` : ""}<span class="spacer"></span>
    ${mob ? `<button class="btn sm ghost icb" data-a="menu" title="Opções">${ic("menu")}</button>` : `<button class="btn sm ghost icb" data-a="theme" title="Visual: ${THEMES.find(t => t[0] === UI.theme)[1]}">${ic("palette")}</button><button class="btn sm ${UI.streamer ? "red" : "ghost"} icb" data-a="streamer" title="Modo streamer: esconde o código da sala e as suas cartas">${ic("cam")}${UI.streamer && !mob ? " AO VIVO" : ""}</button><button class="btn sm ghost icb" data-a="mute" title="Som">${ic(UI.mute ? "mute" : "sound")}</button><button class="btn sm ghost icb" data-a="rules" title="Como funciona">${ic("help")} Como funciona</button>`}
    ${S ? `<button class="btn sm ${UI.leaveAsk ? "red" : "ghost"} icb" data-a="leave" title="Sair da sala">${ic("exit")}${UI.leaveAsk ? " Sair mesmo?" : mob ? "" : " Sair"}</button>` : ""}</div></header>`;
}
function menuSheet() { const mob = isMobile(); return `${UI.menu && mob ? `<div class="sheet2 top0" data-a="menuclose"><div class="sheetbox2 menubox" data-stop="1"><span class="handle"></span>
      <button class="btn icb" data-a="theme">${ic("palette")} Visual: ${THEMES.find(t => t[0] === UI.theme)[1]}</button>
      <button class="btn icb ${UI.streamer ? "red" : ""}" data-a="streamer">${ic("cam")} Modo streamer: ${UI.streamer ? "ligado" : "desligado"}</button>
      <button class="btn icb" data-a="mute">${ic(UI.mute ? "mute" : "sound")} Som: ${UI.mute ? "desligado" : "ligado"}</button>
      <button class="btn icb" data-a="rules">${ic("help")} Como funciona</button></div></div>` : ""}`; }
function room() {
  const v = { lobby: lobbyView, answer: answerView, order: orderView, tplace: tplaceView, guess: guessView, reveal: () => duo() ? duoRevealView() : tierMode() ? tRevealView() : revealView(), tvote: tvoteView, tshow: tshowView, tboard: tboardView, final: finalView }[S.phase];
  const spect = !me() ? `<div class="flash" style="margin-top:14px">👀 ${S.phase === "lobby" ? (S.players.length >= 16 ? "Sala cheia (16 jogadores). Você está assistindo." : "Entrando na sala...") : "A partida já começou: você está assistindo. Na próxima partida você entra."}</div>` : "";
  if (S.phase === "lobby") return spect + lobbyView();
  if (isMobile()) return spect + `<div class="col mobmain">${v ? v() : ""}</div>`;
  return spect + `<div class="side"><div class="col">${v ? v() : ""}</div><aside class="col">${sidePanel()}</aside></div>`;
}
function sidePanel() {
  const rk = S.players.slice().sort((a, b) => b.pts - a.pts);
  if (duo()) { const tp = S.teamPts || S.teams.map(() => 0), rk2 = S.teams.map((t, i) => i).sort((a, b) => tp[b] - tp[a]);
    return `<div class="card col"><h3>Placar das duplas</h3><div class="board">${rk2.map((ti, k) => `<div class="${ti === myTeam() ? "mine" : ""}"><span class="pos num">${k + 1}</span>${teamTag(ti)}<span class="spacer"></span><b class="num">${tp[ti] || 0}</b></div>`).join("")}</div></div>` + chatBox(); }
  const score = coop() ? `<div class="card col"><h3>Grupo</h3><div class="row">${livesHTML()}<span class="muted small">${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")}</span></div>${S.coop.hist.length ? `<div class="hist">${S.coop.hist.map(h => `<div><span class="muted">R${h.round}</span> <span class="el">${esc(h.theme)}</span> <b class="${h.lost ? "bad" : "ok"}">${h.flash ? "⚡" : ""}${h.lost ? "−" + fmtL(h.lost) : "✓"}</b></div>`).join("")}</div>` : ""}<div class="row wrapchips">${S.players.map(p => `<span class="${online(p.pid) ? "" : "off"}">${tag(p.pid)}</span>`).join("")}</div></div>`
    : `<div class="card col"><h3>Placar</h3><div class="board">${rk.map((p, i) => `<div class="${p.pid === MYPID ? "mine" : ""} ${online(p.pid) ? "" : "off"}"><span class="pos num">${i + 1}</span>${tag(p.pid)}<span class="spacer"></span><b class="num">${p.pts}</b></div>`).join("")}</div></div>`;
  return score + chatBox();
}
function chatBox() { if (S.flash && ["answer", "order", "tplace", "tvote"].includes(S.phase)) return `<div class="card chat col"><h3>Resenha</h3><div class="flash small">⚡ Rodada relâmpago: chat fechado até a revelação.</div></div>`; return `<div class="card chat col"><h3>Resenha</h3><div class="msgs">${(S.chat || []).map(c => `<div><b style="color:${c.c}">${esc(c.n)}:</b> ${esc(c.txt)}</div>`).join("") || `<span class="muted small">Ninguém falou nada ainda.</span>`}</div><div class="row"><input type="text" id="chatin" maxlength="200" placeholder="Mensagem" style="flex:1" autocomplete="off"><button class="btn sm" data-a="chat">Enviar</button></div></div>`; }

/* ---------- início ---------- */
function inviteView() {
  return `<section class="invwrap"><div class="card col play invcard" id="jogar"><span class="kick">Você foi convidado</span><h2>Sala <b class="num">${esc(UI.invite)}</b></h2><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off" enterkeyhint="go"></label><div class="f">Sua camisa${kitPicker(store("sin_av"), UI.name)}</div><input type="hidden" id="code" value="${esc(UI.invite)}"><button class="btn gold big" data-a="join">Entrar na sala</button><div class="err">${esc(UI.err)}</div><button class="btn sm ghost" data-a="noinv">Ver o jogo ou criar outra sala</button></div></section>`;
}
function homeView() {
  if (UI.invite && !NET.code) return inviteView();
  const total = CATS.reduce((n, c) => n + c.list.length, 0);
  const sample = [["Seleções do mundo", "mais fraca", "mais forte"]];
  return `<section class="hero2 sin"><div class="lights"><i></i><i></i></div><div class="hcol">
    <div class="hbrand">${LOGO}<span>Sin<b>tonia</b></span></div>
    <h1>Será que vocês<br><em>pensam igual?</em></h1>
    <p>Você recebe um número secreto de 1 a 100 e o tema da rodada, tipo "jogador mais superestimado". Responde algo que combine com o seu número e o grupo tenta colocar todo mundo na ordem certa sem ver as cartas. Dá briga.</p>
    <div class="row hcta"><a class="btn gold big" href="#jogar">Jogar agora</a><button class="btn big" data-a="rules">Como funciona</button></div>
    <div class="hstats"><div><b class="num">${total}</b><span>temas</span></div><div><b class="num">${CATS.length}</b><span>categorias</span></div><div><b class="num">2×3</b><span>modos</span></div><div><b class="num">16</b><span>jogadores por sala</span></div></div></div>
    <div class="demo2" aria-hidden="true"><div class="dth"><small>${ico("bola")} Futebol</small><b>Seleções do mundo</b><div class="scale"><span><b>1</b>mais fraca</span><i></i><span class="r">mais forte<b>100</b></span></div></div>
      <div class="dlad"><div class="drail"></div>${[["a", 96, "Brasil", "Dani"], ["b", 7, "Venezuela", "Igão"], ["c", 58, "Japão", "Lu"]].map(([k, v, a, n]) => `<div class="drow r${k}"><div class="dflip">${cardBack("xs")}${numCard(v, { cls: "xs" })}</div><div class="otxt"><b>${a}</b><small>${n}</small></div><span class="dok">✓</span></div>`).join("")}</div>
      <div class="dbadge">Sintonia perfeita! ${ico("raio")}</div></div></section>
  <div class="marquee"><div class="mtrack">${CATS.concat(CATS).map(c => `<span class="mq"><i>${c.ic}</i><b>${esc(c.name)}</b><em class="num">${c.list.length}</em></span>`).join("")}</div></div>
  <div class="sec"><h2>Dá pra jogar junto ou contra</h2><span class="pill">${ico("dupla")} Cooperativo</span><span class="pill">${ico("taca")} Individual</span><span class="pill">${ico("grupo")} Duplas</span></div>
  <div class="grid2 modes">
    <div class="card col mode m-esc"><div class="row"><div class="mini-cards">${numCard(12)}${numCard(81)}</div><div><span class="kick">Modo 1</span><h3>Escala</h3><span class="muted small">Inspirado no jogo de cartas Ito</span></div></div>
      <ol class="steps2"><li>Cada um recebe um número secreto de <b>1 a 100</b>. Ninguém repete.</li><li>Sai um tema e cada um responde algo que combine com o seu número.</li><li>O grupo conversa e monta a lista: <b>maior no topo, menor na base</b>.</li><li>Os números são revelados um por um, de baixo pra cima.</li></ol>
      <div class="row"><span class="pill">${ico("dupla")} Cooperativo: o grupo tem vidas</span><span class="pill">${ico("taca")} Individual: cada um monta a sua ordem</span></div></div>
    <div class="card col mode m-tier"><div class="row"><div class="mini-cards">${tierCard(0)}${tierCard(3)}</div><div><span class="kick">Modo 2</span><h3>Tier List</h3><span class="muted small">Do S ao F, com votação</span></div></div>
      <ol class="steps2"><li>Cada um recebe um tier secreto: <b>S, A, B, C, D ou F</b>. Pode repetir.</li><li>Sai um tema e cada um responde algo daquele nível.</li><li>O grupo monta a tier list junto (cooperativo) ou vota carta por carta (individual). Ninguém julga a própria carta.</li><li>Os tiers reais são revelados um por um.</li></ol>
      <div class="row"><span class="pill">${ico("dupla")} Cooperativo: o grupo monta a tier list junto</span><span class="pill">${ico("taca")} Individual: votação com pontos</span></div></div></div>
  ${UI.invite ? `<div class="flash invite" style="margin-top:18px">${ico("casa")} Você foi convidado para a sala <b>${esc(UI.invite)}</b>. Coloque seu nome e clique em <b>Entrar</b>.</div>` : ""}
  <div class="card col play on" id="jogar" style="margin-top:22px">
    <div class="row"><span class="pi">${ico("grupo")}</span><div><h3>Jogar online</h3><span class="muted small">Crie uma sala e mande o link para os amigos. Cada um joga no próprio celular.</span></div></div>
    <div class="grid2"><label class="f" for="nm">Seu nome<input type="text" id="nm" maxlength="16" value="${esc(UI.name)}" placeholder="Ex.: Igão" autocomplete="off"></label>
    <div class="f">Sua camisa${kitPicker(store("sin_av"), UI.name)}</div></div>
    ${window.CG_SERVER ? `<div class="row"><button class="btn gold big" data-a="create">Criar sala</button><span class="muted small">ou</span><input type="text" id="code" maxlength="4" placeholder="Código" value="${esc(UI.invite)}" style="max-width:130px;text-transform:uppercase" autocomplete="off"><button class="btn big" data-a="join">Entrar</button></div>
    ${rooms().length ? `<div class="row"><span class="small muted">Voltar para:</span>${rooms().slice(0, 3).map(r => `<button class="btn sm" data-a="rejoin" data-k="${esc(r.code)}">Sala ${codeTxt(r.code)}</button>`).join("")}</div>` : ""}`
    : `<div class="warn">O servidor das salas ainda não foi configurado nesta versão (arquivo <b>config.js</b>).</div>`}
    <div class="err">${esc(UI.err)}</div></div>
  <div class="sec"><h2>${total} temas em ${CATS.length} categorias</h2></div>
  <div class="catgrid">${CATS.map(c => `<div class="cat"><i>${c.ic}</i><b>${esc(c.name)}</b><small>${[...new Set(c.list.map(x => x.t))].slice(0, 3).map(esc).join(" · ")}…</small><em class="num">${c.list.length}</em></div>`).join("")}</div>`;
}

/* ---------- sala de espera ---------- */
function lobbyView() {
  const st = S.settings, h = isHost(), dis = !h, all = !st.cats.length, T = S.turma;
  const cats = CATS.concat(T && T.list.length ? [Object.assign(catOf("turma"), { list: T.list })] : []);
  const nThemes = cats.filter(c => all || st.cats.includes(c.id)).reduce((n, c) => n + c.list.length, 0);
  const modeTxt = (st.mode === "tier" ? "Tier List " : "Escala ") + (st.play === "coop" ? "cooperativa" : st.play === "duplas" ? "em duplas" : "individual");
  const desc = st.play === "duplas" ? `Em cada dupla, um recebe ${st.mode === "tier" ? "um tier" : "um número"} e dá uma dica sobre o tema. O parceiro lê a dica e tenta adivinhar ${st.mode === "tier" ? "o tier" : "o número"}. Quanto mais perto, mais pontos para a dupla. Os papéis trocam a cada rodada.` : st.mode === "escala"
    ? (st.play === "coop" ? "Todos montam juntos uma única lista, o maior no topo. Cada carta com uma menor acima dela custa uma vida, e rodada perfeita devolve uma vida. Sobrevivam até a última rodada." : "Cada um monta em segredo a sua ordem das cartas dos outros. Posição exata: +2. Errou por uma: +1. Se a maioria acertar a posição da sua carta, você ganha +2 por responder bem.")
    : (st.play === "coop" ? "Todos montam juntos uma única tier list, arrastando as cartas para os tiers. Ninguém mexe na própria carta. Tier certo: nada. Errou por um tier: −½ vida. Errou por mais: −1 vida. Rodada perfeita devolve uma vida." : "As cartas são votadas uma por vez (o dono não vota). Votou no tier real: +2 (vizinho: +1). Sua carta ficou no seu tier real: +3 (vizinho: +1). Empate: vale o tier mais perto da média dos votos.");
  const tLabel = st.play === "duplas" ? "Tempo para chutar" : st.mode === "escala" ? "Tempo para ordenar" : st.play === "coop" ? "Tempo para montar a tier list" : null;
  return banner("Sala de espera", `Sala ${codeTxt(S.code)}`, "Manda o link pros amigos: quem abrir entra direto na sala.", `<button class="btn sm gold icb" data-a="copy">${ic("link")} ${isMobile() ? "Enviar link" : "Copiar link da sala"}</button><button class="btn sm icb" data-a="qr">${ic("qr")} QR code</button><span class="pill">${S.players.length}/16 jogadores</span><span class="pill">${modeTxt}</span>`) + dicaBox() +
  `<div class="side"><div class="col">
    <div class="card col"><div class="row"><h3>Modo de jogo</h3>${h ? "" : `<span class="muted small">(o anfitrião escolhe)</span>`}</div>
      <div class="grid2 modepick">
        <button class="mp ${st.mode === "escala" ? "on" : ""}" data-a="set" data-k="mode" data-v="escala" ${dis ? "disabled" : ""}><span class="mini-cards">${numCard(23)}${numCard(77)}</span><b>Escala</b><small>Números de 1 a 100, o maior no topo</small></button>
        <button class="mp ${st.mode === "tier" ? "on" : ""}" data-a="set" data-k="mode" data-v="tier" ${dis ? "disabled" : ""}><span class="mini-cards">${tierCard(0)}${tierCard(4)}</span><b>Tier List</b><small>Tiers de S a F</small></button></div>
      <label class="f">Como o grupo joga${seg("play", st.play, [["coop", "🤝 Cooperativo (vidas)"], ["solo", "🏆 Individual (pontos)"], ["duplas", "👥 Duplas (telepatia)"]], dis)}</label>
      <p class="muted small" style="margin:0">${desc}</p>
      <div class="grid2">
        <label class="f">Rodadas${seg("rounds", st.rounds, [[3, "3"], [5, "5"], [8, "8"], [10, "10"]], dis)}</label>
        <label class="f">Cartas por jogador${seg("cards", st.cards, [[1, "1"], [2, "2"], ["up", "1 → 2"]], dis)}</label>
        ${coop() ? `<label class="f">Vidas do grupo${seg("lives", st.lives, [[2, "2"], [3, "3"], [5, "5"]], dis)}</label>` : ""}
        <label class="f">Tempo para responder${seg("tAns", st.tAns, [[60, "60s"], [90, "90s"], [150, "2min30"], [0, "Livre"]], dis)}</label>
        ${tLabel ? `<label class="f">${tLabel}${seg("tOrd", st.tOrd, [[120, "2min"], [180, "3min"], [300, "5min"], [0, "Livre"]], dis)}</label>` : `<label class="f">Tempo de votação por carta${seg("tVote", st.tVote, [[30, "30s"], [45, "45s"], [90, "90s"], [0, "Livre"]], dis)}</label>`}
        <label class="f">⚡ Rodadas relâmpago${seg("flash", st.flash ? 1 : 0, [[1, "Sim"], [0, "Não"]], dis)}</label>
      </div>
      ${st.flash ? `<p class="muted small" style="margin:0">De vez em quando cai uma rodada surpresa: ${FLASH_TXT}, chat fechado e ${coop() ? "rodada perfeita vale +2 vidas" : "pontos em dobro"}.</p>` : ""}</div>
    <div class="card col"><div class="row"><h3>Categorias</h3><span class="pill">${nThemes} temas</span><span class="spacer"></span>${h && !all ? `<button class="btn sm" data-a="set" data-k="allcats" data-v="1">Marcar todas</button>` : ""}</div>
      <div class="catpick">${cats.map(c => `<button class="${all || st.cats.includes(c.id) ? "on" : ""} ${c.id === "turma" ? "turmacat" : ""}" data-a="set" data-k="cat" data-v="${c.id}" ${dis ? "disabled" : ""}><i>${c.ic}</i><span>${esc(c.name)}</span><em>${c.list.length}</em></button>`).join("")}</div>
      ${h ? `<span class="muted small">Toque para ligar e desligar. O anfitrião também pode trocar o tema ou escrever um tema próprio durante a partida.</span>` : ""}</div>
    ${turmaBox()}
  </div><div class="col">${st.play === "duplas" ? teamsBox() : ""}
    <div class="card col"><div class="row"><h3>Jogadores</h3><span class="pill">${S.players.length}/16</span></div>
      <div class="people">${S.players.map(p => `<div class="${online(p.pid) ? "" : "off"}">${tag(p.pid, p.pid === S.hostPid ? " 👑" : "")}${p.pid === MYPID ? `<span class="pill you">você</span>` : ""}<span class="spacer"></span>${h && p.pid !== MYPID ? `<button class="btn sm ghost" data-a="kick" data-k="${p.pid}" title="Tirar da sala">✕</button>` : ""}</div>`).join("")}</div>
      ${me() ? `<div class="row"><input type="text" id="rn" maxlength="16" value="${esc(me().name)}" style="flex:1" autocomplete="off"><button class="btn sm" data-a="rename">Trocar nome</button></div>` : ""}
      ${h ? `<button class="btn gold big" data-a="start" ${S.players.length < 2 ? "disabled" : ""}>${S.players.length < 2 ? "Precisa de pelo menos 2 jogadores" : "Começar partida"}</button>` : `<div class="flash small">Esperando o anfitrião começar a partida.</div>`}</div>
    ${chatBox()}</div></div>`;
}
const FLASH_TXT = "35 s para responder e para ordenar";
function turmaBox() {
  const T = S.turma, h = isHost();
  return `<div class="card col turma"><div class="row"><h3 class="icb">${ic("users")} Temas da turma</h3>${T ? `<span class="pill">${esc(T.name)} · ${T.list.length} ${plural(T.list.length, "tema", "temas")}</span>` : ""}</div>
    <span class="muted small">Todo tema que o anfitrião escrever na partida fica guardado no banco da turma e entra no sorteio das próximas partidas. Usem sempre o mesmo nome de turma.</span>
    ${h ? `<div class="row"><input type="text" id="turma" maxlength="24" placeholder="Nome da turma (ex.: resenha)" value="${esc(T ? T.name : store("sin_turma") || "")}" style="flex:1" autocomplete="off"><button class="btn sm ${T ? "" : "gold"}" data-a="turma">${T ? "Trocar" : "Usar turma"}</button></div>` : T ? "" : `<span class="small muted">O anfitrião ainda não escolheu uma turma.</span>`}
    ${T && T.list.length ? `<div class="tlist">${T.list.map(x => `<span class="tt"><b>${esc(x.t)}</b><small>${esc(x.lo)} → ${esc(x.hi)}</small>${h ? `<button class="btn sm ghost" data-a="turmadel" data-k="${esc(x.t)}" title="Apagar do banco">✕</button>` : ""}</span>`).join("")}</div>` : T ? `<span class="small muted">Ainda não tem nenhum tema. Durante a partida, use ✍️ "Escrever um tema".</span>` : ""}</div>`;
}

/* ---------- respostas ---------- */
function answerView() {
  const mine = S.cards.filter(c => c.pid === MYPID), h = isHost();
  const others = S.players.map(p => { const cs = S.cards.filter(c => c.pid === p.pid), done = cs.every(c => c.ans || c.done); return `<span class="stat ${done ? "done" : ""}">${tag(p.pid)}${done ? "✓" : "…"}</span>`; }).join("");
  const tools = h ? `<div class="row hosttools"><button class="btn sm icb" data-a="reroll">${ic("dice")} Sortear outro tema</button><button class="btn sm ${UI.custom ? "gold" : ""}" data-a="customopen">${ic("pen")} Escrever um tema</button><button class="btn sm ghost" data-a="next">Encerrar respostas</button></div>
    ${UI.custom ? `<div class="custom grid3"><label class="f">Tema<input type="text" id="ct" maxlength="70" placeholder="Ex.: Lanches do McDonald's" autocomplete="off"></label><label class="f">Ponta baixa (${tierMode() ? "F" : "1"})<input type="text" id="clo" maxlength="30" placeholder="pior" autocomplete="off"></label><label class="f">Ponta alta (${tierMode() ? "S" : "100"})<input type="text" id="chi" maxlength="30" placeholder="melhor" autocomplete="off"></label><button class="btn gold" data-a="custom">Usar este tema</button>${S.turma ? `<span class="muted small">Fica salvo nos temas da turma ${esc(S.turma.name)}.</span>` : ""}</div>` : ""}` : "";
  const duoWait = duo() && !mine.length && myTeam() >= 0 ? (() => { const c = S.cards.find(x => x.team === myTeam()); return `<div class="card duowait"><span class="big">🔮</span><div><h3>${esc(pl(c.pid).name)} está pensando na dica</h3><p class="muted">Nesta rodada quem responde é seu parceiro. Depois você vai ler a resposta e tentar adivinhar ${tierMode() ? "o tier" : "o número"} dele. Na próxima, os papéis trocam.</p></div></div>`; })() : "";
  return themeBanner(tools) + duoWait +
    (mine.length ? `<div class="sec"><h2>${mine.length > 1 ? "Suas cartas" : "Sua carta"}</h2><span class="muted small">Só você vê. ${duo() ? `Dê uma resposta que faça ${esc(S.teams[myTeam()].filter(x => x !== MYPID).map(x => pl(x).name).join(" e "))} adivinhar ${tierMode() ? "o seu tier" : "o seu número"}.` : `Responda algo do tema que combine com ${tierMode() ? "o seu tier" : "o seu número"}.`}</span></div>
    <div class="mycards">${mine.map((c, k) => `<div class="card myc"><div class="deal" style="${animDelay(S.phaseT + VIN_MS - 400)}">${secretCard(c, { label: hideMine() ? "escondido" : tierMode() ? tierHint(c.v) : numHint(c.v) })}${UI.streamer ? `<button class="btn sm ghost peek icb" data-a="peek">${ic("eye")} Ver por 3 s</button>` : ""}</div><div class="col" style="flex:1">
      ${c.ans && UI.draft[c.id] == null ? `<div class="sent"><span class="muted small">Sua resposta</span><b>“${esc(c.ans)}”</b><button class="btn sm ghost" data-a="edit" data-k="${c.id}">Editar</button></div>`
        : `<label class="f" for="a_${c.id}">Sua resposta ${mine.length > 1 ? k + 1 : ""}<input type="text" id="a_${c.id}" data-draft="${c.id}" maxlength="60" value="${esc(UI.draft[c.id] != null ? UI.draft[c.id] : c.ans)}" placeholder="Ex.: ${esc(example())}" autocomplete="off" enterkeyhint="send"></label><button class="btn gold" data-a="ans" data-k="${c.id}">Enviar resposta</button>`}
      </div></div>`).join("")}</div>` : "") +
    "";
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
  return themeBanner() + `<div class="tip"><span class="tipic">${ic("bolt")}</span><div>${intro} <span class="muted">Arraste pela alça, ou toque numa carta e depois no lugar para onde ela vai, ou use as setas.</span></div></div>
    ${!co && mine.length ? `<div class="row ref"><span class="muted small">Sua referência:</span>${mine.map(c => `<span class="refc">${numCard(myVal(c), { cls: "xs" })}“${esc(c.ans)}”</span>`).join("")}</div>` : ""}
    ${ladderEnds(rows)}
    ${!co ? `<p class="muted small">${S.privDone || 0} jogadores montando. Cada ordem só aparece no fim.</p>` : ""}
    ${readyBtn(co ? "Confirmar a ordem do grupo" : "Minha ordem está pronta", co ? "Confirmado ✓ (se alguém mexer, desconfirma)" : undefined)}`;
}
function orderRow(id, i, n) {
  const c = cardBy(id), mineC = c.pid === MYPID, sel = UI.sel === id, lm = S.lastMove && S.lastMove.id === id && now() - S.lastMove.t < 2500;
  return `<div class="orow ${sel ? "sel" : ""} ${UI.sel && !sel ? "target" : ""} ${lm ? "moved" : ""} ${mineC ? "mine" : ""}" data-a="pick" data-k="${id}" data-i="${i}" data-drag="${id}" data-dk="ladder" style="--c:${pl(c.pid).color}">
    <span class="grip" title="Arraste">${ic("grip")}</span><span class="pos num">${i + 1}º</span>${mineC && !hideMine() ? numCard(c.v, { cls: "xs" }) : cardBack("xs")}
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
    const bad = co && on && (r.cost || {})[id] > 0;
    if (!c) { rows.push(`<div class="orow rv slot"><span class="pos num">${i + 1}º</span>${cardBack("xs")}<div class="otxt"><b class="muted">?</b></div></div>`); continue; }
    rows.push(`<div class="orow rv ${on ? "on" : ""} ${isNew ? "now" : ""} ${bad ? "bad" : co && on ? "good" : ""} ${i === k ? "next" : ""}" style="--c:${pl(c.pid).color};${isNew ? animDelay(S.revT) : ""}">
      <span class="pos num">${i + 1}º</span><div class="flip ${on ? "open" : ""}" style="${isNew ? animDelay(S.revT) : ""}">${cardBack("xs")}${on ? numCard(c.v, { cls: "xs" }) : ""}</div>
      <div class="otxt"><b>${esc(c.ans)}</b>${tag(c.pid)}</div>${bad ? `<span class="mark">💔</span>` : co && on ? `<span class="mark">✓</span>` : i === k ? `<span class="mark nx">⏳</span>` : ""}</div>`);
  }
  const prog = `<div class="revprog"><div class="dots">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? (co && (r.cost || {})[r.order[i]] > 0 ? "bad" : "on") : ""}"></i>`).join("")}</div><span>${all ? "Tudo revelado" : `Revelando ${k + 1}º de ${n}`}</span>
    ${!all ? (isHost() ? `<button class="btn sm gold" data-a="revnext">Revelar próxima</button><button class="btn sm ghost" data-a="revall">Revelar todas</button>` : "") + dlEl(S.dl) : ""}</div>`;
  let res = "";
  if (all && co) res = r.perfect ? `<div class="result good pop"><b>Sintonia perfeita!</b><span>Ninguém fora do lugar. O grupo ganhou ${r.bonus > 1 ? r.bonus + " vidas" : "uma vida"}.</span>${livesHTML()}</div>`
    : `<div class="result bad pop"><b>${r.wrong.length} ${plural(r.wrong.length, "carta fora", "cartas fora")} de ordem</b><span>Cada carta com uma menor acima dela custa uma vida. ${r.lives <= 0 ? "As vidas acabaram!" : "Ainda dá!"}</span>${livesHTML()}</div>`;
  if (all && !co && r.gain) {
    const rk = S.players.slice().sort((a, b) => (r.gain[b.pid].order + r.gain[b.pid].bonus) - (r.gain[a.pid].order + r.gain[a.pid].bonus));
    const mine = (r.priv && r.priv[MYPID]) || [];
    res = `<div class="card col pop"><h3>Pontos da rodada</h3><div class="board">${rk.map(p => { const g = r.gain[p.pid]; return `<div class="${p.pid === MYPID ? "mine" : ""}">${tag(p.pid)}<span class="spacer"></span><span class="muted small">ordem +${g.order}${g.bonus ? ` · resposta clara +${g.bonus}` : ""}</span><b class="num">+${g.order + g.bonus}</b></div>`; }).join("")}</div></div>
    ${mine.length ? `<div class="card col"><h3>A sua ordem (do maior para o menor)</h3><div class="mineorder">${mine.slice().reverse().map(id => { const c = cardBy(id), i = mine.indexOf(id), tr = mine.slice().sort((a, b) => cardBy(a).v - cardBy(b).v).indexOf(id), d = Math.abs(i - tr); return `<span class="${d === 0 ? "ok" : d === 1 ? "near" : "bad"}">${numCard(c.v, { cls: "xs" })}${esc(c.ans)}</span>`; }).join("")}</div></div>` : ""}`;
  }
  return themeBanner() + `<div class="sec"><h2>${co ? "A ordem do grupo" : "A ordem verdadeira"}</h2><span class="muted small">de baixo pra cima</span></div>${prog}
    ${ladderEnds(rows.join(""))}${res}${all ? imgBtn() : ""}${all ? readyBtn(S.round >= S.settings.rounds || (co && r.lives <= 0) ? "Ver o resultado final" : "Próxima rodada") : ""}`;
}

/* ---------- tier list ---------- */
function tierRows(hl) {
  const done = S.tier.done; return `<div class="tiers">${TIER.map((t, i) => `<div class="trow"><span class="tl" style="--k:${TCOL[i]}">${t}</span><div class="titems">${done.filter(d => d.placed === i).map(d => { const c = cardBy(d.id); return `<span class="titem ${d.id === hl ? "hl" : ""} ${d.real === d.placed ? "hit" : ""}" style="--c:${pl(c.pid).color}">${esc(c.ans)}<small>${esc(pl(c.pid).name)}${d.real !== d.placed ? ` · era ${TIER[d.real]}` : " ✓"}</small></span>`; }).join("")}</div></div>`).join("")}</div>`;
}
function tvoteView() {
  const c = cardBy(S.tier.queue[S.tier.cur]), own = c.pid === MYPID, myV = S.tier.votes[MYPID];
  const vs = S.players.filter(p => p.pid !== c.pid), voted = S.tier.voted || [];
  return themeBanner() + `<div class="sec"><h2>Carta ${S.tier.cur + 1} de ${S.tier.queue.length}</h2><span class="muted small">Em que tier essa resposta fica?</span></div>
    <div class="card vcard" style="--c:${pl(c.pid).color}"><div class="vtop">${tag(c.pid)}<span class="spacer"></span>${own ? tierCard(myVal(c), { cls: "sm", label: "seu tier" }) : cardBack("sm")}</div><b class="big">“${esc(c.ans)}”</b></div>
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
  return themeBanner() + `<div class="sec"><h2>A tier list da rodada</h2><span class="muted small">✓ = ficou no tier certo</span></div>${tierRows()}${imgBtn()}${readyBtn(last ? "Ver o resultado final" : "Próxima rodada")}`;
}

/* ---------- tier list cooperativa ---------- */
function tcChip(c, extra, cls) { return `<span class="tc ${cls || ""}" style="--c:${pl(c.pid).color}"><b>${esc(c.ans)}</b><small>${esc(pl(c.pid).name)}${extra || ""}</small></span>`; }
function tplaceView() {
  const P = S.place, sel = UI.sel, left = Object.values(P).filter(v => v == null).length;
  const chip = c => {
    const mine = c.pid === MYPID, lm = S.lastMove && S.lastMove.id === c.id && now() - S.lastMove.t < 2500;
    if (mine) { const v = myVal(c); return `<span class="tc mine" style="--c:${pl(c.pid).color}"><b>🔒 ${esc(c.ans)}</b><small>sua carta${v != null ? ` · você é ${TIER[v]}` : ""}</small></span>`; }
    return `<button class="tc ${sel === c.id ? "sel" : ""} ${lm ? "moved" : ""}" style="--c:${pl(c.pid).color}" data-a="tsel" data-k="${c.id}" data-drag="${c.id}" data-dk="tier"><b>${esc(c.ans)}</b><small>${esc(pl(c.pid).name)}</small></button>`;
  };
  const row = i => `<div class="trow drop ${sel ? "can" : ""}" style="--k:${TCOL[i]}" data-a="tput" data-k="${i}"><span class="tl" style="--k:${TCOL[i]}">${TIER[i]}</span><div class="titems">${S.cards.filter(c => P[c.id] === i).map(chip).join("")}</div></div>`;
  return themeBanner() + `<div class="tip"><span class="tipic">${ic("bolt")}</span><div>Montem juntos a tier list: arraste as cartas para os tiers (ou toque na carta e depois no tier). <b>Ninguém mexe na própria carta</b> (🔒) e não vale contar o seu tier. <span class="muted">Tier certo não custa nada, errar por um tier custa ½ vida, errar por mais custa 1 vida.</span></div></div>
    <div class="tiers coopb">${TIER.map((_, i) => row(i)).join("")}</div>
    <div class="pool drop ${sel ? "can" : ""}" data-a="tput" data-k="-1"><span class="muted small">${left ? `Sem tier (${left})` : "Todas as cartas estão num tier"}</span><div class="titems">${S.cards.filter(c => P[c.id] == null).map(chip).join("")}</div></div>
    ${readyBtn(left ? `Faltam ${left} ${plural(left, "carta", "cartas")}` : "Confirmar a tier list do grupo", "Confirmado ✓ (se alguém mexer, desconfirma)")}`;
}
function tRevealView() {
  const r = S.res, n = r.n || r.order.length, k = Math.min(S.revN || 0, n), all = k >= n, fresh = now() - (S.revT || 0) < 1600;
  const idx = id => r.order.indexOf(id);
  const chip = c => {
    const i = idx(c.id), on = i < k && c.v != null, isNew = on && i === k - 1 && fresh, cost = (r.cost || {})[c.id];
    if (!on) return `<span class="tc hid ${i === k ? "next" : ""}" style="--c:${pl(c.pid).color}"><b>${esc(c.ans)}</b><small>${esc(pl(c.pid).name)} · ?</small></span>`;
    const st = cost === 0 ? "hit" : cost === 0.5 ? "near" : "miss";
    return `<span class="tc rv ${st} ${isNew ? "now" : ""}" style="--c:${pl(c.pid).color};${isNew ? animDelay(S.revT) : ""}"><b>${esc(c.ans)}</b><small>${esc(pl(c.pid).name)} · era ${tierChip(c.v)} ${cost === 0 ? "✓" : cost === 0.5 ? "−½" : "💔"}</small></span>`;
  };
  const rows = TIER.map((t, i) => `<div class="trow" style="--k:${TCOL[i]}"><span class="tl" style="--k:${TCOL[i]}">${t}</span><div class="titems">${S.cards.filter(c => r.place[c.id] === i).map(chip).join("")}</div></div>`).join("");
  const prog = `<div class="revprog"><div class="dots">${Array.from({ length: n }, (_, i) => { const cs = (r.cost || {})[r.order[i]]; return `<i class="${i < k ? (cs === 0 ? "on" : cs === 0.5 ? "near" : "bad") : ""}"></i>`; }).join("")}</div><span>${all ? "Tudo revelado" : `Revelando ${k + 1}ª de ${n} (do F ao S)`}</span>
    ${!all ? (isHost() ? `<button class="btn sm gold" data-a="revnext">Revelar próxima</button><button class="btn sm ghost" data-a="revall">Revelar todas</button>` : "") + dlEl(S.dl) : ""}</div>`;
  let res = "";
  if (all) res = r.perfect ? `<div class="result good pop"><b>Tier list perfeita!</b><span>Tudo no tier certo. O grupo ganhou ${r.bonus > 1 ? r.bonus + " vidas" : "uma vida"}.</span>${livesHTML()}</div>`
    : `<div class="result bad pop"><b>−${fmtL(r.lost)} ${r.lost > 1 ? "vidas" : "vida"}</b><span>${r.wrong.length} ${plural(r.wrong.length, "carta fora do tier", "cartas fora do tier")}. ${r.lives <= 0 ? "As vidas acabaram!" : "Ainda dá!"}</span>${livesHTML()}</div>`;
  return themeBanner() + `<div class="sec"><h2>A tier list do grupo</h2><span class="muted small">revelando do F ao S</span></div>${prog}<div class="tiers coopb">${rows}</div>${res}${all ? imgBtn() : ""}${all ? readyBtn(S.round >= S.settings.rounds || r.lives <= 0 ? "Ver o resultado final" : "Próxima rodada") : ""}`;
}

/* ---------- salvar a rodada como imagem ---------- */
function imgBtn() { return `<div class="row imgbar"><button class="btn icb" data-a="saveimg">${ic("photo")} Salvar imagem da rodada</button><span class="muted small">pra mandar no grupo</span></div>`; }
function roundData() {
  const th = S.theme, tier = tierMode();
  if (tier) {
    let items;
    if (coop() && S.res && S.res.place) items = S.cards.map(c => ({ c, placed: S.res.place[c.id], real: c.v }));
    else items = (S.tier ? S.tier.done : []).map(d => ({ c: cardBy(d.id), placed: d.placed, real: d.real }));
    return { th, tier, items };
  }
  const list = (coop() ? S.res.order : S.res.truth || S.res.order).slice().reverse();
  return { th, tier, items: list.map(id => ({ c: cardBy(id), bad: coop() && (S.res.cost || {})[id] > 0 })) };
}
function wrapText(g, txt, maxW) { const words = String(txt).split(" "), lines = []; let cur = ""; words.forEach(w => { const t = cur ? cur + " " + w : w; if (g.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); return lines; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
async function saveImage() {
  try { await Promise.all(["900 60px 'Big Shoulders Display'", "800 30px Archivo", "600 24px Archivo"].map(f => document.fonts.load(f))); } catch (e) { }
  const d = roundData(), W = 1080, PAD = 60, D = "'Big Shoulders Display', 'Arial Narrow', sans-serif", B = "Archivo, system-ui, sans-serif";
  const cv = document.createElement("canvas"), g = cv.getContext("2d");
  const layout = draw => {
    let y = 0; const H = cv.height;
    if (draw) {
      const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#170b30"); bg.addColorStop(1, "#05020c"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      const gl = g.createRadialGradient(W, 0, 0, W, 0, 700); gl.addColorStop(0, "rgba(255,43,214,.28)"); gl.addColorStop(1, "rgba(255,43,214,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
      const gl2 = g.createRadialGradient(0, H, 0, 0, H, 700); gl2.addColorStop(0, "rgba(0,229,255,.2)"); gl2.addColorStop(1, "rgba(0,229,255,0)"); g.fillStyle = gl2; g.fillRect(0, 0, W, H);
    }
    y = 70;
    if (draw) { const gr = g.createLinearGradient(PAD, 0, PAD + 260, 0); gr.addColorStop(0, "#00e5ff"); gr.addColorStop(1, "#ff2bd6"); g.fillStyle = gr; g.font = `900 44px ${D}`; g.fillText("SINTONIA", PAD, y); g.fillStyle = "#cfd3ee"; g.font = `700 24px ${B}`; g.textAlign = "right"; const c = catOf(d.th.cat); g.fillText(`${c ? c.name : "Tema do anfitrião"} · Rodada ${S.round}${S.flash ? " ⚡" : ""}`, W - PAD, y); g.textAlign = "left"; }
    y += 40; g.font = `900 88px ${D}`; const tl = wrapText(g, d.th.t.toUpperCase(), W - PAD * 2);
    tl.forEach(l => { y += 84; if (draw) { g.fillStyle = "#fff"; g.fillText(l, PAD, y); } });
    y += 46; if (draw) { const lo = d.tier ? "F" : "1", hi = d.tier ? "S" : "100"; g.font = `700 26px ${B}`; g.fillStyle = "#00e5ff"; g.fillText(`${lo} · ${d.th.lo}`, PAD, y); g.textAlign = "right"; g.fillStyle = "#ff2bd6"; g.fillText(`${d.th.hi} · ${hi}`, W - PAD, y); g.textAlign = "left"; const bw = W - PAD * 2, bar = g.createLinearGradient(PAD, 0, PAD + bw, 0); bar.addColorStop(0, "#00e5ff"); bar.addColorStop(.5, "#b48bff"); bar.addColorStop(1, "#ff2bd6"); g.fillStyle = bar; rr(g, PAD, y + 16, bw, 8, 4); g.fill(); }
    y += 60;
    if (d.tier) {
      TIER.forEach((t, i) => {
        const its = d.items.filter(x => x.placed === i), x0 = PAD + 110, maxX = W - PAD - 10; let x = x0, lines = 1; g.font = `800 26px ${B}`;
        const pos = its.map(it => { const label = it.c.ans + (it.real !== it.placed ? `  (era ${TIER[it.real]})` : "  ✓"); const w = Math.min(g.measureText(label).width + 36, maxX - x0); if (x + w > maxX) { x = x0; lines++; } const p = { x, line: lines - 1, w, label, it }; x += w + 12; return p; });
        const rowH = Math.max(100, lines * 62 + 24);
        if (draw) {
          g.fillStyle = "rgba(255,255,255,.04)"; rr(g, PAD, y, W - PAD * 2, rowH, 16); g.fill();
          g.fillStyle = TCOL[i]; rr(g, PAD, y, 96, rowH, 16); g.fill(); g.fillStyle = "#08020f"; g.font = `900 60px ${D}`; g.textAlign = "center"; g.fillText(t, PAD + 48, y + rowH / 2 + 21); g.textAlign = "left";
          pos.forEach(p => { const py = y + 14 + p.line * 62, col = pl(p.it.c.pid).color; g.fillStyle = "#1d1238"; rr(g, p.x, py, p.w, 50, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 2.5; rr(g, p.x, py, p.w, 50, 12); g.stroke(); g.fillStyle = p.it.real === p.it.placed ? "#fff" : "#ffb3bd"; g.font = `800 26px ${B}`; g.save(); g.beginPath(); g.rect(p.x, py, p.w - 10, 50); g.clip(); g.fillText(p.label, p.x + 18, py + 34); g.restore(); });
        }
        y += rowH + 10;
      });
    } else {
      d.items.forEach((it, k) => {
        const c = it.c, rowH = 92;
        if (draw) {
          g.fillStyle = it.bad ? "rgba(255,77,97,.16)" : "rgba(255,255,255,.05)"; rr(g, PAD, y, W - PAD * 2, rowH, 16); g.fill();
          g.strokeStyle = it.bad ? "rgba(255,77,97,.8)" : "rgba(180,139,255,.35)"; g.lineWidth = 2; rr(g, PAD, y, W - PAD * 2, rowH, 16); g.stroke();
          const col = numCol(c.v); g.fillStyle = "#0a0516"; rr(g, PAD + 16, y + 12, 86, 68, 12); g.fill(); g.strokeStyle = col; g.lineWidth = 3; rr(g, PAD + 16, y + 12, 86, 68, 12); g.stroke();
          g.fillStyle = "#fff"; g.font = `900 50px ${D}`; g.textAlign = "center"; g.fillText(c.v, PAD + 59, y + 64); g.textAlign = "left";
          g.font = `800 34px ${B}`; g.fillStyle = it.bad ? "#ff8a98" : "#fff"; g.fillText(wrapText(g, c.ans, W - PAD * 2 - 330)[0], PAD + 124, y + 46);
          g.font = `700 22px ${B}`; g.fillStyle = pl(c.pid).color; g.fillText(pl(c.pid).name, PAD + 124, y + 76);
          g.textAlign = "right"; g.font = `900 34px ${D}`; g.fillStyle = it.bad ? "#ff4d61" : "#8d9bb4"; g.fillText(it.bad ? "✗" : `${d.items.length - k}º`, W - PAD - 24, y + 58); g.textAlign = "left";
        }
        y += rowH + 10;
      });
    }
    y += 30;
    if (draw) { g.fillStyle = "#8d9bb4"; g.font = `600 22px ${B}`; g.fillText(location.host || "sintonia", PAD, y); if (coop() && S.res && S.res.lost != null) { g.textAlign = "right"; g.fillStyle = S.res.perfect ? "#19c37d" : "#ff8a98"; g.fillText(S.res.perfect ? "Rodada perfeita! ✨" : `−${fmtL(S.res.lost)} ${S.res.lost > 1 ? "vidas" : "vida"}`, W - PAD, y); g.textAlign = "left"; } }
    return y + 40;
  };
  cv.width = W; cv.height = 2000; const H = layout(false); cv.height = H; layout(true);
  cv.toBlob(async blob => {
    const name = `sintonia-rodada-${S.round}.png`, file = new File([blob], name, { type: "image/png" });
    if (isMobile() && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "Sintonia" }); return; } catch (e) { } }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast("Imagem salva! 📸");
  }, "image/png");
}

/* ---------- duplas (telepatia) ---------- */
function guessView() {
  const ti = myTeam(), mineC = S.cards.find(c => c.team === ti), amGiver = mineC && mineC.pid === MYPID, g = (S.guess || {})[MYPID];
  if (UI.gv == null || UI.gvRound !== S.round) { UI.gv = g != null ? g : tierMode() ? 2 : 50; UI.gvRound = S.round; }
  let mine = "";
  if (mineC && amGiver) mine = `<div class="card duowait"><span class="big">🤞</span><div><h3>Sua dica: “${esc(mineC.ans)}”</h3><p class="muted">${esc(S.teams[ti].filter(x => x !== MYPID).map(x => pl(x).name).join(" e "))} está tentando adivinhar ${tierMode() ? "o seu tier" : "o seu número"} (${myVal(mineC) != null ? (tierMode() ? TIER[mineC.v] : mineC.v) : "escondido"}). Sem soprar!</p></div></div>`;
  else if (mineC) {
    const v = UI.gv;
    mine = `<div class="card guessc"><div class="vtop">${tag(mineC.pid)}<span class="muted small">deu a dica</span></div><b class="big">“${esc(mineC.ans)}”</b>
      ${tierMode() ? `<div class="vbtns">${TIER.map((t, i) => `<button class="${g === i ? "on" : ""}" style="--k:${TCOL[i]}" data-a="guesst" data-k="${i}">${t}</button>`).join("")}</div>`
        : `<div class="gnum" style="--k:${numCol(v)}"><b class="num" id="gvshow">${v}</b></div>
           <input type="range" min="1" max="100" value="${v}" id="gv" class="gslider" style="--p:${v}%">
           <div class="scale"><span><b>1</b>${esc(S.theme.lo)}</span><i></i><span class="r">${esc(S.theme.hi)}<b>100</b></span></div>
           <div class="row"><button class="btn sm ghost" data-a="gstep" data-k="-1">−1</button><button class="btn big ${g === v ? "" : "gold"}" data-a="guessn">${g != null ? (g === v ? `Chute enviado: ${g} ✓` : "Trocar o chute") : "Chutar " + v}</button><button class="btn sm ghost" data-a="gstep" data-k="1">+1</button></div>`}
      <p class="muted small">${g != null ? "Dá pra trocar até todo mundo chutar." : "Leia a dica e chute."} Pontos: ${tierMode() ? "tier exato 3, vizinho 1" : "até 2 de diferença 5, até 6: 4, até 12: 3, até 20: 2, até 30: 1"}${S.flash ? " (em dobro ⚡)" : ""}.</p></div>`;
  }
  const others = S.cards.filter(c => c.team !== ti).map(c => `<div class="oclue">${teamTag(c.team)}<b>“${esc(c.ans)}”</b><small class="muted">dica de ${esc(pl(c.pid).name)}</small></div>`).join("");
  return themeBanner() + mine + (others ? `<div class="sec"><h3>As dicas das outras duplas</h3></div><div class="oclues">${others}</div>` : "") + (isHost() ? `<div class="row" style="margin-top:12px"><button class="btn sm ghost" data-a="next">Encerrar chutes</button></div>` : "");
}
function duoRevealView() {
  const r = S.res, n = r.order.length, k = Math.min(S.revN || 0, n), all = k >= n, fresh = now() - (S.revT || 0) < 1600;
  const rows = r.order.map((id, i) => {
    const c = cardBy(id), d = r.duo[id], on = i < k && !d.hidden, isNew = on && i === k - 1 && fresh;
    if (!on) return `<div class="duorow ${i === k ? "next" : ""}">${teamTag(d.team)}<b class="dclue">“${esc(c.ans)}”</b><span class="muted small">${i === k ? "⏳ próxima" : "?"}</span></div>`;
    const mark = (v, cls, lab) => `<span class="mk ${cls}" style="left:${tierMode() ? (5 - v) / 5 * 100 : (v - 1) / 99 * 100}%"><i>${lab}</i></span>`;
    return `<div class="duorow on ${isNew ? "now" : ""}" style="${isNew ? animDelay(S.revT) : ""}">${teamTag(d.team)}<b class="dclue">“${esc(c.ans)}”</b>
      <div class="dbar ${tierMode() ? "tier" : ""}">${mark(c.v, "real", tierMode() ? TIER[c.v] : c.v)}${Object.entries(d.guesses).map(([pid, v]) => mark(v, "gs", esc(pl(pid).name) + " " + (tierMode() ? TIER[v] : v))).join("")}</div>
      <b class="dpts ${d.pts ? "ok" : "bad"}">+${d.pts}</b></div>`;
  }).join("");
  const prog = `<div class="revprog"><div class="dots">${Array.from({ length: n }, (_, i) => `<i class="${i < k ? "on" : ""}"></i>`).join("")}</div><span>${all ? "Tudo revelado" : `Revelando dupla ${k + 1} de ${n}`}</span>${!all ? (isHost() ? `<button class="btn sm gold" data-a="revnext">Revelar próxima</button><button class="btn sm ghost" data-a="revall">Revelar todas</button>` : "") + dlEl(S.dl) : ""}</div>`;
  return themeBanner() + `<div class="sec"><h2>Telepatia</h2><span class="muted small">a dica, ${tierMode() ? "o tier" : "o número"} real e os chutes</span></div>${prog}<div class="duos">${rows}</div>${all ? imgBtn() + readyBtn(S.round >= S.settings.rounds ? "Ver o resultado final" : "Próxima rodada") : ""}`;
}
function teamsBox() {
  const h = isHost(), sel = UI.swapSel;
  return `<div class="card col teams"><div class="row"><h3 class="icb">${ic("users")} Duplas</h3><span class="spacer"></span>${h ? `<button class="btn sm gold icb" data-a="teamsShuffle">${ic("dice")} Sortear duplas</button>` : ""}</div>
    <span class="muted small">${h ? "Para trocar, toque em um jogador e depois em outro de outra dupla." : "O anfitrião sorteia e pode trocar as duplas."} Com número ímpar, uma dupla vira trio. Cada rodada um da dupla dá a dica e o outro chuta, e os papéis alternam.</span>
    <div class="tgrid">${(S.teams || []).map((t, i) => `<div class="tbox"><span class="muted small">Dupla ${i + 1}</span>${t.map(pid => `<button class="tmem ${sel === pid ? "sel" : ""}" data-a="tswap" data-k="${pid}" ${h ? "" : "disabled"}>${tag(pid)}</button>`).join("")}</div>`).join("")}</div></div>`;
}

/* ---------- mesa de jogadores ---------- */
function pStatus(p) {
  const ph = S.phase, on = online(p.pid);
  if (!on) return ["off", "💤"];
  if (ph === "answer") { const cs = S.cards.filter(c => c.pid === p.pid); if (!cs.length) return ["role", duo() ? "👂" : ""]; return cs.every(c => c.ans || c.done) ? ["ok", ""] : ["typing", ""]; }
  if (ph === "guess") { if (S.cards.some(c => c.pid === p.pid)) return ["role", "💡"]; return (S.guessed || []).includes(p.pid) ? ["ok", ""] : ["typing", ""]; }
  if (ph === "tvote") { const c = cardBy(S.tier.queue[S.tier.cur]); if (c && c.pid === p.pid) return ["role", "🃏"]; return (S.tier.voted || []).includes(p.pid) ? ["ok", ""] : ["typing", ""]; }
  if (ph === "reveal" && S.res) { const id = S.res.order[(S.revN || 0) - 1], c = id && cardBy(id); if (c && c.pid === p.pid && now() - (S.revT || 0) < 2500) return ["spot", ""]; }
  if (["order", "tplace", "reveal", "tshow", "tboard"].includes(ph)) return p.ready ? ["ok", ""] : ["wait", ""];
  return ["", ""];
}
function avatar(p, big) { return `<span class="ava ${big ? "big" : ""}" style="--c:${p.color}">${AV(p)}</span>`; }
function mesa() {
  if (!S || S.phase === "lobby" || S.phase === "final") return "";
  return `<div class="mesa">${S.players.map(p => { const [st, b] = pStatus(p); return `<div class="seat ${st} ${p.pid === MYPID ? "me" : ""}" title="${esc(p.name)}">${avatar(p)}${p.pid === S.hostPid ? `<i class="crown">👑</i>` : ""}<span class="badge">${st === "ok" ? ic("check") : st === "typing" ? "<i></i><i></i><i></i>" : b}</span><small>${esc(p.name)}</small></div>`; }).join("")}</div>`;
}

/* ---------- celular: barra fixa + gaveta ---------- */
function mobileBar() {
  if (!S || !isMobile() || S.phase === "lobby") return "";
  if (UI.drawer === "chat") UI.chatSeen = (S.chat || []).length;
  const unread = Math.max(0, (S.chat || []).length - (UI.chatSeen || 0));
  const board = sidePanel().split('<div class="card chat col">')[0];
  return `<nav class="mbar"><button class="${UI.drawer === "board" ? "on" : ""}" data-a="drawer" data-k="board">${ic(coop() ? "heart" : "trophy")}<span>${coop() ? "Grupo" : "Placar"}</span></button><button class="${UI.drawer === "chat" ? "on" : ""}" data-a="drawer" data-k="chat">${ic("chat")}<span>Resenha</span>${unread && UI.drawer !== "chat" ? `<b class="dotn">${unread}</b>` : ""}</button></nav>
    ${UI.drawer ? `<div class="sheet2" data-a="drawerclose"><div class="sheetbox2" data-stop="1"><span class="handle"></span>${UI.drawer === "chat" ? chatBox() : board}</div></div>` : ""}`;
}

/* ---------- QR code da sala ---------- */
function qrModal() { return `<div class="modal" data-a="qrclose"><div class="mbox qrbox" data-stop="1"><h2>Aponte a câmera</h2><div id="qrc" class="qrc"><span class="muted">Gerando…</span></div><b class="qrcode num">${codeTxt(S.code)}</b><span class="muted small">${UI.streamer ? "" : esc(roomLink(S.code))}</span><button class="btn" data-a="qrclose">Fechar</button></div></div>`; }
function drawQR() {
  const go = () => { const el = $("#qrc"); if (!el || !window.qrcode) return; const q = qrcode(0, "M"); q.addData(roomLink(S.code)); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); };
  if (window.qrcode) return go();
  if (!drawQR.l) { drawQR.l = 1; const sc = document.createElement("script"); sc.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"; sc.onload = go; sc.onerror = () => { const el = $("#qrc"); if (el) el.innerHTML = '<span class="muted">Não deu para gerar o QR agora. Use o link.</span>'; }; document.head.appendChild(sc); }
}

/* ---------- arrastar as cartas (mouse e dedo) ---------- */
const DRAG = { c: null };
document.addEventListener("pointerdown", e => {
  const el = e.target.closest("[data-drag]"); if (!el || !S || !me()) return;
  const viaGrip = !!e.target.closest(".grip"), isTc = el.classList.contains("tc");
  if (e.pointerType !== "mouse" && !viaGrip && !isTc) return; if (e.target.closest(".arrows")) return;
  DRAG.c = { id: el.dataset.drag, kind: el.dataset.dk, x0: e.clientX, y0: e.clientY, el, on: false };
});
document.addEventListener("pointermove", e => {
  const d = DRAG.c; if (!d) return;
  if (!d.on) { if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 7) return; d.on = true; UI.hold = true; const r = d.el.getBoundingClientRect(); d.dx = e.clientX - r.left; d.dy = e.clientY - r.top; d.g = d.el.cloneNode(true); d.g.classList.add("dghost"); d.g.style.width = r.width + "px"; document.body.appendChild(d.g); d.el.classList.add("dragging"); }
  e.preventDefault(); d.g.style.transform = `translate(${e.clientX - d.dx}px,${e.clientY - d.dy}px) rotate(-2deg)`;
  d.g.style.visibility = "hidden"; const under = document.elementFromPoint(e.clientX, e.clientY); d.g.style.visibility = "";
  document.querySelectorAll(".dropon").forEach(x => x.classList.remove("dropon"));
  d.t = d.kind === "ladder" ? under && under.closest(".orow[data-i]") : under && under.closest(".drop"); if (d.t) d.t.classList.add("dropon");
  if (e.clientY < 70) window.scrollBy(0, -12); else if (e.clientY > innerHeight - 90) window.scrollBy(0, 12);
}, { passive: false });
function endDrag() {
  const d = DRAG.c; DRAG.c = null; if (!d || !d.on) return;
  UI.justDragged = Date.now(); d.g.remove(); d.el.classList.remove("dragging"); document.querySelectorAll(".dropon").forEach(x => x.classList.remove("dropon"));
  UI.hold = false; UI.sel = null;
  if (d.t && d.kind === "ladder") moveTo(d.id, +d.t.dataset.i);
  else if (d.t && d.kind === "tier") { const k = +d.t.dataset.k; act({ t: "tplace", id: d.id, tier: k }); S.place[d.id] = k < 0 ? null : k; S.lastMove = { id: d.id, t: now() }; render(); }
  else render();
}
document.addEventListener("pointerup", endDrag); document.addEventListener("pointercancel", endDrag);
// o slider de chute também segura a tela enquanto o dedo está nele
document.addEventListener("pointerdown", e => { if (e.target.id === "gv") UI.hold = true; });
document.addEventListener("pointerup", () => { if (UI.hold && !DRAG.c) { UI.hold = false; if (UI.pending) { UI.pending = false; render(); } } });

/* ---------- brilho holográfico das cartas ---------- */
let holoT = 0;
function holo(x, y) { const t = Date.now(); if (t - holoT < 40) return; holoT = t; document.documentElement.style.setProperty("--hx", (x * 100).toFixed(1) + "%"); document.documentElement.style.setProperty("--hy", (y * 100).toFixed(1) + "%"); }
document.addEventListener("pointermove", e => holo(e.clientX / innerWidth, e.clientY / innerHeight), { passive: true });
window.addEventListener("deviceorientation", e => { if (e.gamma == null) return; holo(Math.min(1, Math.max(0, (e.gamma + 45) / 90)), Math.min(1, Math.max(0, (e.beta - 10) / 80))); });

/* ---------- fim ---------- */
function awards() {
  const A = [], stt = S.stats || {}, P = S.players;
  const best = (f, min) => { let b = null; P.forEach(p => { const v = f(p); if (v >= (min || 1) && (!b || v > b.v)) b = { p, v }; }); return b; };
  if (!coop()) { if (duo()) { const tp = S.teamPts || [], ti = tp.indexOf(Math.max(...tp)); if (ti >= 0) A.push({ ic: "🏆", t: "Dupla campeã", who: teamName(ti), d: `${tp[ti]} ${plural(tp[ti], "ponto", "pontos")}` }); } else { const b = best(p => p.pts, 0); if (b) A.push({ ic: "🏆", t: "Campeão", who: b.p.name, d: `${b.v} ${plural(b.v, "ponto", "pontos")}`, c: b.p.color }); } }
  const ex = best(p => (stt[p.pid] || {}).exact || 0);
  if (ex) A.push({ ic: "🎯", t: coop() ? "Respostas mais claras" : "Mais em sintonia", who: ex.p.name, d: `${ex.v} ${coop() ? plural(ex.v, "carta no lugar certo", "cartas no lugar certo") : duo() ? plural(ex.v, "chute na mosca", "chutes na mosca") : plural(ex.v, "acerto exato", "acertos exatos")}`, c: ex.p.color });
  if (S.blefe) A.push({ ic: "🃏", t: "Carta que mais enganou", who: pl(S.blefe.pid).name, d: `“${S.blefe.ans}” em ${S.blefe.theme}: ${S.blefe.detail}`, c: pl(S.blefe.pid).color });
  if (S.contro) A.push({ ic: "🔥", t: "Mais polêmica", who: pl(S.contro.pid).name, d: `“${S.contro.ans}” dividiu a votação (${S.contro.cnt.map((n, i) => n ? TIER[i] + "×" + n : "").filter(Boolean).join(" ")})`, c: pl(S.contro.pid).color });
  const fa = best(p => (stt[p.pid] || {}).first || 0);
  if (fa) A.push({ ic: "⚡", t: "Mais rápido", who: fa.p.name, d: `respondeu primeiro ${fa.v} ${plural(fa.v, "vez", "vezes")}`, c: fa.p.color });
  if (coop() && S.coop) A.push({ ic: "✨", t: "Rodadas perfeitas", who: "O grupo", d: `${S.coop.perfect} de ${S.coop.hist.length}` });
  return A;
}
function awardsHTML() { const A = awards(); return A.length ? `<div class="sec"><h2>Prêmios da partida</h2></div><div class="awards">${A.map((a, k) => `<div class="award" style="--c:${a.c || "var(--cy)"};animation-delay:${k * 0.12}s"><span class="aic">${a.ic}</span><small>${esc(a.t)}</small><b>${esc(a.who)}</b><span class="muted small">${esc(a.d)}</span></div>`).join("")}</div>` : ""; }
function finalView() {
  const h = isHost(), again = `<div class="row endbar"><button class="btn icb" data-a="saveresumo">${ic("photo")} Salvar imagem do resumo</button>${h ? `<button class="btn gold big" data-a="again">Jogar de novo</button>` : `<span class="muted small">O anfitrião pode começar outra partida.</span>`}</div>`;
  if (coop() && S.coop) {
    const won = S.won;
    return `<section class="endhero ${won ? "good" : "bad"}"><span class="kick">${won ? "Vitória do grupo" : "Fim de jogo"}</span><h1>${won ? "Vocês estão em sintonia!" : "Perderam a sintonia"}</h1><p>${won ? `Sobreviveram às ${S.settings.rounds} rodadas com ${fmtL(S.coop.lives)} ${S.coop.lives > 1 ? "vidas" : "vida"} sobrando e ${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")}.` : `As vidas acabaram na rodada ${S.round}. ${S.coop.perfect} ${plural(S.coop.perfect, "rodada perfeita", "rodadas perfeitas")} no caminho.`}</p>${livesHTML()}</section>
      ${awardsHTML()}<div class="card col"><h3>Rodadas</h3><div class="hist big">${S.coop.hist.map(x => `<div><span class="muted">Rodada ${x.round}</span> <span class="el">${esc(x.theme)}</span> <b class="${x.lost ? "bad" : "ok"}">${x.flash ? "⚡ " : ""}${x.lost ? `−${fmtL(x.lost)} ${x.lost > 1 ? "vidas" : "vida"}` : "Perfeita"}</b></div>`).join("")}</div></div>${again}`;
  }
  if (duo()) {
    const tp = S.teamPts || [], rk = S.teams.map((t, i) => i).sort((a, b) => tp[b] - tp[a]), top = rk.slice(0, 3), ord = [1, 0, 2].filter(i => top[i] != null);
    return `<section class="endhero"><span class="kick">Resultado final · Duplas</span><h1>${esc(teamName(rk[0]))} ${rk[1] != null && tp[rk[1]] === tp[rk[0]] ? "empataram no topo" : "venceram!"}</h1><p>${tierMode() ? "Tier List" : "Escala"} em duplas · ${S.settings.rounds} rodadas</p>
      <div class="podium">${ord.map(i => { const ti = top[i], col = pl(S.teams[ti][0]).color; return `<div class="pd p${i + 1}" style="--c:${col}"><span class="avs2">${S.teams[ti].map(pid => avatar(pl(pid))).join("")}</span><b>${esc(teamName(ti))}</b><span class="num">${tp[ti]} ${plural(tp[ti], "pt", "pts")}</span><i>${i + 1}º</i></div>`; }).join("")}</div></section>
      ${awardsHTML()}<div class="card col"><h3>Classificação</h3><div class="board">${rk.map((ti, k) => `<div class="${ti === myTeam() ? "mine" : ""}"><span class="pos num">${k + 1}</span>${teamTag(ti)}<span class="spacer"></span><b class="num">${tp[ti]}</b></div>`).join("")}</div></div>${again}`;
  }
  const rk = S.players.slice().sort((a, b) => b.pts - a.pts), top = rk.slice(0, 3), ord = [1, 0, 2].filter(i => top[i]);
  return `<section class="endhero"><span class="kick">Resultado final</span><h1>${esc(rk[0].name)} ${rk[1] && rk[1].pts === rk[0].pts ? "e cia. empataram" : "venceu!"}</h1><p>${tierMode() ? "Tier List individual" : "Escala individual"} · ${S.settings.rounds} rodadas</p>
    <div class="podium">${ord.map(i => { const p = top[i]; return `<div class="pd p${i + 1}" style="--c:${p.color}">${avatar(p, true)}<b>${esc(p.name)}</b><span class="num">${p.pts} ${plural(p.pts, "pt", "pts")}</span><i>${i + 1}º</i></div>`; }).join("")}</div></section>
    ${awardsHTML()}<div class="card col"><h3>Classificação</h3><div class="board">${rk.map((p, i) => `<div class="${p.pid === MYPID ? "mine" : ""}"><span class="pos num">${i + 1}</span>${tag(p.pid)}<span class="spacer"></span><b class="num">${p.pts}</b></div>`).join("")}</div></div>${again}`;
}
async function saveResumo() {
  try { await Promise.all(["900 60px 'Big Shoulders Display'", "800 30px Archivo"].map(f => document.fonts.load(f))); } catch (e) { }
  const W = 1080, PAD = 60, D = "'Big Shoulders Display', 'Arial Narrow', sans-serif", B = "Archivo, system-ui, sans-serif", A = awards();
  const lines = coop() ? [] : duo() ? S.teams.map((t, i) => ({ n: teamName(i), v: (S.teamPts || [])[i] || 0, c: pl(t[0]).color })).sort((a, b) => b.v - a.v) : S.players.map(p => ({ n: p.name, v: p.pts, c: p.color })).sort((a, b) => b.v - a.v);
  const H = 330 + (coop() ? 120 : lines.length * 64 + 30) + A.length * 120 + 80;
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const g = cv.getContext("2d");
  const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, "#170b30"); bg.addColorStop(1, "#05020c"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const gl = g.createRadialGradient(W / 2, 0, 0, W / 2, 0, 800); gl.addColorStop(0, "rgba(0,229,255,.22)"); gl.addColorStop(1, "rgba(0,229,255,0)"); g.fillStyle = gl; g.fillRect(0, 0, W, H);
  let y = 80; const gr = g.createLinearGradient(PAD, 0, PAD + 260, 0); gr.addColorStop(0, "#00e5ff"); gr.addColorStop(1, "#ff2bd6"); g.fillStyle = gr; g.font = `900 44px ${D}`; g.fillText("SINTONIA", PAD, y);
  g.textAlign = "right"; g.fillStyle = "#cfd3ee"; g.font = `700 24px ${B}`; g.fillText(`${tierMode() ? "Tier List" : "Escala"} ${coop() ? "cooperativa" : duo() ? "em duplas" : "individual"} · ${S.round} ${S.round === 1 ? "rodada" : "rodadas"}`, W - PAD, y); g.textAlign = "left";
  y += 110; g.fillStyle = "#fff"; g.font = `900 92px ${D}`;
  const title = coop() ? (S.won ? "VOCÊS ESTÃO EM SINTONIA!" : "PERDERAM A SINTONIA") : (lines[0].n + (duo() ? " VENCERAM!" : " VENCEU!")).toUpperCase();
  wrapText(g, title, W - PAD * 2).slice(0, 2).forEach((l, k) => g.fillText(l, PAD, y + k * 86)); y += 120;
  if (coop()) { g.font = `800 34px ${B}`; g.fillStyle = S.won ? "#19c37d" : "#ff8a98"; g.fillText(`${S.coop.perfect} ${S.coop.perfect === 1 ? "rodada perfeita" : "rodadas perfeitas"} · ${fmtL(Math.max(0, S.coop.lives))} ${S.coop.lives > 1 ? "vidas" : "vida"} no fim`, PAD, y); y += 90; }
  else lines.forEach((l, k) => { g.fillStyle = k === 0 ? "rgba(255,210,63,.16)" : "rgba(255,255,255,.05)"; rr(g, PAD, y, W - PAD * 2, 54, 12); g.fill(); g.fillStyle = "#8d9bb4"; g.font = `900 30px ${D}`; g.fillText(`${k + 1}º`, PAD + 18, y + 38); g.fillStyle = l.c; g.font = `800 28px ${B}`; g.fillText(l.n, PAD + 80, y + 37); g.textAlign = "right"; g.fillStyle = "#fff"; g.font = `900 34px ${D}`; g.fillText(`${l.v} ${l.v === 1 ? "pt" : "pts"}`, W - PAD - 18, y + 39); g.textAlign = "left"; y += 64; });
  y += 20;
  A.forEach(a => { g.fillStyle = "rgba(255,255,255,.05)"; rr(g, PAD, y, W - PAD * 2, 104, 16); g.fill(); g.fillStyle = "#fff"; g.font = `48px ${B}`; g.fillText(a.ic, PAD + 22, y + 68); g.fillStyle = "#8d9bb4"; g.font = `700 20px ${B}`; g.fillText(a.t.toUpperCase(), PAD + 100, y + 34); g.fillStyle = a.c || "#00e5ff"; g.font = `900 36px ${D}`; g.fillText(a.who, PAD + 100, y + 70); g.fillStyle = "#cfd3ee"; g.font = `600 20px ${B}`; g.fillText(wrapText(g, a.d, W - PAD * 2 - 120)[0], PAD + 100, y + 94); y += 120; });
  g.fillStyle = "#8d9bb4"; g.font = `600 22px ${B}`; g.fillText(location.host || "sintonia", PAD, H - 40);
  cv.toBlob(async blob => { const name = "sintonia-resumo.png", file = new File([blob], name, { type: "image/png" }); if (isMobile() && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "Sintonia" }); return; } catch (e) { } } const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast("Imagem salva! 📸"); }, "image/png");
}

/* ---------- como funciona ---------- */
function rulesModal() {
  return `<div class="modal" data-a="rulesclose"><div class="mbox col" data-stop="1"><div class="row"><h2>Como funciona</h2><span class="spacer"></span><button class="btn sm" data-a="rulesclose">Fechar</button></div>
  <h3>🎚️ Escala</h3><ul><li>Cada jogador recebe um número secreto de 1 a 100. Ninguém tem número repetido.</li><li>Sai um tema, por exemplo <i>Seleções do mundo (1 = mais fraca, 100 = mais forte)</i>. Quem tirou 7 pode responder “Venezuela”; quem tirou 96, “Brasil”.</li><li>Todo mundo vê as respostas, mas não os números. O grupo conversa e monta a lista com o maior no topo e o menor na base.</li><li>Os números são revelados um por um, de baixo pra cima.</li></ul>
  <p><b>Cooperativo:</b> uma única ordem para o grupo todo. Cada carta que tem uma carta menor acima dela custa uma vida (igual ao Ito). Rodada perfeita devolve uma vida. Sobrevivam até o fim.</p>
  <p><b>Individual:</b> cada um monta em segredo a sua ordem das cartas dos outros. Posição exata +2, errou por uma +1. Se a maioria acertar a posição exata da sua carta, você ganha +2 por responder bem.</p>
  <h3>🏆 Tier List</h3><ul><li>Cada jogador recebe um tier secreto: S, A, B, C, D ou F. Pode repetir.</li><li>Cada um responde algo do tema que combine com o seu tier.</li><li>As cartas são julgadas uma por vez. Todo mundo vota no tier, menos o dono da carta.</li><li>A carta vai para o tier mais votado. Empate: vale o tier mais perto da média dos votos.</li><li>Votou no tier real: +2 (vizinho: +1). Sua carta ficou no seu tier real: +3 (vizinho: +1).</li></ul>
  <p><b>Tier List cooperativa:</b> o grupo monta junto uma tier list só, arrastando as cartas (ninguém mexe na própria). A revelação vai do F ao S. Tier certo não custa nada, errar por um tier custa ½ vida, errar por mais custa 1 vida. Rodada perfeita devolve uma vida.</p>
  <h3>👥 Duplas (telepatia)</h3><ul><li>Os jogadores são sorteados em duplas (com número ímpar, uma vira trio). O anfitrião pode trocar antes de começar.</li><li>Em cada rodada, um da dupla recebe o número (ou tier) e dá uma dica sobre o tema. O parceiro lê a dica e chuta. Os papéis trocam a cada rodada.</li><li>Escala: até 2 de diferença vale 5 pontos, até 6 vale 4, até 12 vale 3, até 20 vale 2 e até 30 vale 1. Tier List: tier exato 3, vizinho 1.</li></ul>
  <h3>⚡ Rodada relâmpago</h3><ul><li>De vez em quando, a partir da 2ª rodada, cai uma rodada surpresa: 35 s para responder e para ordenar (15 s por voto), chat fechado.</li><li>No cooperativo, rodada perfeita vale +2 vidas. No individual, os pontos valem em dobro.</li></ul>
  <h3 class="icb">${ic("users")} Temas da turma</h3><ul><li>O anfitrião escolhe um nome de turma na sala de espera. Todo tema escrito durante a partida fica guardado nesse banco e entra no sorteio das próximas partidas de quem usar o mesmo nome.</li></ul>
  <h3>🎥 Modo streamer e 📸 imagem</h3><ul><li>O modo streamer esconde o código da sala e as suas cartas (tem um botão para espiar por 3 s).</li><li>No fim de cada rodada dá para salvar uma imagem com a escala ou a tier list para mandar no grupo.</li></ul>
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
  if (Date.now() - (UI.justDragged || 0) < 350) { e.preventDefault(); return; }
  const el = e.target.closest("[data-a]"); if (!el) return;
  const stop = e.target.closest("[data-stop]"); if (stop && el.contains(stop) && el !== stop) return;
  const a = el.dataset.a, k = el.dataset.k;
  if (el.tagName === "A") return;
  e.preventDefault();
  switch (a) {
    case "home": if (!S) window.scrollTo(0, 0); break;
    case "rules": UI.rules = true; UI.menu = false; render(); break;
    case "rulesclose": UI.rules = false; render(); break;
    case "noinv": UI.invite = ""; UI.err = ""; history.replaceState(null, "", location.pathname); return render();
    case "av": store("sin_av", k); if (S && me()) act({ t: "avatar", av: k }); render(); break;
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
    case "theme": { const i = THEMES.findIndex(t => t[0] === UI.theme); UI.theme = THEMES[(i + 1) % THEMES.length][0]; store("sin_theme", UI.theme); toast("Visual: " + THEMES.find(t => t[0] === UI.theme)[1]); render(); break; }
    case "qr": UI.qr = true; render(); break;
    case "menu": UI.menu = !UI.menu; render(); break;
    case "menuclose": UI.menu = false; render(); break;
    case "qrclose": UI.qr = false; render(); break;
    case "drawer": UI.drawer = UI.drawer === k ? null : k; if (UI.drawer === "chat") UI.chatSeen = (S.chat || []).length; render(); if (UI.drawer === "chat") { const m = document.querySelector(".sheet2 .msgs"); if (m) m.scrollTop = m.scrollHeight; } break;
    case "drawerclose": UI.drawer = null; render(); break;
    case "teamsShuffle": act({ t: "teamsShuffle" }); UI.swapSel = null; break;
    case "tswap": if (!UI.swapSel) { UI.swapSel = k; render(); } else if (UI.swapSel === k) { UI.swapSel = null; render(); } else { act({ t: "teamSwap", a: UI.swapSel, b: k }); UI.swapSel = null; } break;
    case "guesst": act({ t: "guess", v: +k }); S.guess = S.guess || {}; S.guess[MYPID] = +k; render(); break;
    case "guessn": act({ t: "guess", v: UI.gv }); S.guess = S.guess || {}; S.guess[MYPID] = UI.gv; render(); break;
    case "gstep": UI.gv = Math.max(1, Math.min(100, UI.gv + +k)); render(); break;
    case "streamer": UI.streamer = !UI.streamer; store("sin_streamer", UI.streamer ? "1" : null); toast(UI.streamer ? "Modo streamer ligado: código da sala e suas cartas escondidos." : "Modo streamer desligado."); render(); break;
    case "peek": UI.peek = Date.now(); render(); setTimeout(render, 3100); break;
    case "saveimg": saveImage(); break;
    case "saveresumo": saveResumo(); break;
    case "tsel": if (!me()) return; UI.sel = UI.sel === k ? null : k; render(); break;
    case "tput": { if (!me() || !UI.sel) return; const id = UI.sel; UI.sel = null; act({ t: "tplace", id, tier: +k }); S.place[id] = +k < 0 ? null : +k; S.lastMove = { id, t: now() }; render(); break; }
    case "turma": { const v = ($("#turma").value || "").trim(); store("sin_turma", v || null); act({ t: "turma", name: v }); toast(v ? "Carregando os temas da turma " + v + "..." : "Turma removida."); break; }
    case "turmadel": act({ t: "turmaDel", title: k }); break;
    case "mute": UI.mute = !UI.mute; store("sin_mute", UI.mute ? "1" : null); render(); break;
    case "vin": UI.vinSeen = S.round; render(); break;
    case "ready": act({ t: "ready" }); break;
    case "next": act({ t: "next" }); break;
    case "vote": act({ t: "vote", v: +k }); S.tier.votes[MYPID] = +k; render(); break;
    case "again": act({ t: "again" }); break;
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "gv") { UI.gv = +e.target.value; const b = $("#gvshow"); if (b) { b.textContent = UI.gv; b.parentElement.style.setProperty("--k", numCol(UI.gv)); } e.target.style.setProperty("--p", UI.gv + "%"); const bt = document.querySelector("[data-a=guessn]"); if (bt) bt.textContent = "Chutar " + UI.gv; return; } const d = e.target.dataset && e.target.dataset.draft; if (d) UI.draft[d] = e.target.value; if (e.target.id === "nm") UI.name = e.target.value; });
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
  if (!/^k\d+$/.test(store("sin_av") || "")) store("sin_av", "k" + Math.floor(Math.random() * AVKITS.length));
  const q = new URLSearchParams(location.search), sala = (q.get("sala") || "").toUpperCase();
  if (/^[A-Z]{4}$/.test(sala)) { if (UI.name && window.CG_SERVER) { srvConnect(sala, false); } else UI.invite = sala; }
  render();
})();

document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nm" && !S) { e.preventDefault(); const b = document.querySelector(UI.invite ? '[data-a="join"]' : '[data-a="create"]'); if (b) b.click(); } });
document.addEventListener("input", e => { if (e.target && e.target.id === "nm") document.querySelectorAll(".kits text").forEach(x => { x.textContent = kitIni(e.target.value || "?"); }); });

/* ---------- sons de estádio (ruído filtrado: torcida, apito de verdade, rede, dado) ---------- */
const SOM = {
  ctx() { if (UI.mute) return null; try { const A = UI.ac || (UI.ac = new (window.AudioContext || window.webkitAudioContext)()); if (A.state === "suspended") A.resume(); return A; } catch (e) { return null; } },
  buf(A) { if (SOM._b && SOM._b.sampleRate === A.sampleRate) return SOM._b; const n = A.sampleRate * 2, b = A.createBuffer(1, n, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return SOM._b = b; },
  noise(dur, freq, vol, when, q, type, sweep) {
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const s = A.createBufferSource(); s.buffer = SOM.buf(A); s.loop = true;
    const f = A.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.setValueAtTime(freq, t); if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur); f.Q.value = q || 1;
    const g = A.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.25, dur * 0.3)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(A.destination); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  },
  trill(f0, dur, vol, when) { // apito com "pea" vibrando
    const A = SOM.ctx(); if (!A) return; const t = A.currentTime + (when || 0);
    const o = A.createOscillator(), l = A.createOscillator(), lg = A.createGain(), g = A.createGain();
    o.type = "sine"; o.frequency.value = f0; l.frequency.value = 38; lg.gain.value = f0 * 0.06; l.connect(lg); lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(A.destination); o.start(t); l.start(t); o.stop(t + dur + 0.02); l.stop(t + dur + 0.02);
    SOM.noise(dur, f0, vol * 0.5, when, 6);
  }
};
if (typeof SFX !== "undefined") {
  const old = Object.assign({}, SFX);
  SFX.whistle = () => { SOM.trill(2650, 0.22, 0.09); SOM.trill(2650, 0.5, 0.09, 0.3); };
  SFX.goal = () => { SOM.noise(0.12, 900, 0.25, 0, 1.5, "lowpass"); SOM.noise(2.4, 700, 0.22, 0.05, 0.6); SOM.noise(2.2, 1600, 0.08, 0.15, 0.8); if (old.goal) old.goal(); };
  SFX.bad = () => { SOM.noise(1.1, 520, 0.16, 0, 1.2, "bandpass", 260); if (old.bad) old.bad(); };
  SFX.dice = () => { for (let k = 0; k < 7; k++) SOM.noise(0.045, 2200 + Math.random() * 1800, 0.22, k * 0.065 + Math.random() * 0.02, 3); };
  SFX.cash = () => { SOM.noise(0.06, 5200, 0.12, 0, 4); if (old.cash) old.cash(); };
  SFX.card = () => { SOM.noise(0.12, 3000, 0.1, 0, 0.8, "highpass", 6000); };
  SFX.turn = () => { SOM.trill(2650, 0.16, 0.06); if (old.turn) setTimeout(old.turn, 120); };
  if (old.win) SFX.win = () => { SOM.noise(3.2, 650, 0.2, 0, 0.5); SOM.trill(2650, 0.25, 0.08, 0.1); SOM.trill(2650, 0.25, 0.08, 0.45); SOM.trill(2650, 0.8, 0.08, 0.8); old.win(); };
}
/* ---------- vibração no celular (segue o botão de som) e vinheta de campeão ---------- */
function buzz(p) { try { if (!UI.mute && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
(function () {
  if (typeof SFX === "undefined") return;
  const W = { turn: [70, 50, 70], round: [60], win: [120, 60, 120, 60, 240], goal: [90, 40, 90], bad: [180], take: [60, 30, 60] };
  Object.keys(W).forEach(k => { const f = SFX[k]; if (typeof f === "function") SFX[k] = function () { buzz(W[k]); return f.apply(this, arguments); }; });
})();
const VIN = { seen: null };
function vinheta() {
  if (typeof S === "undefined" || !S || S.phase !== "final" || !S.win) return;
  const w = S.win, key = (S.code || "") + ":" + (w.t || w.reason || "");
  if (VIN.seen === key) return; VIN.seen = key;
  if (w.t && Date.now() - w.t > 20000) return; // quem chegou depois não vê a vinheta
  const p = w.pid && S.players ? S.players.find(x => x.pid === w.pid) : null;
  const team = w.team != null && typeof TEAM !== "undefined" ? TEAM[w.team] : null;
  const mine = (p && p.pid === MYPID) || (team && S.players && S.players.some(x => x.pid === MYPID && x.team === w.team));
  const name = p ? p.name : team ? "Time " + team.n : "Fim de jogo";
  const cols = ["var(--acc)", "var(--acc2)", "#ffffff", "var(--acc)"];
  let conf = ""; for (let i = 0; i < 70; i++) conf += `<i style="left:${Math.random() * 100}%;background:${cols[i % 4]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.6).toFixed(2)}s;--r:${Math.round(Math.random() * 720 - 360)}deg;width:${6 + Math.round(Math.random() * 6)}px"></i>`;
  const el = document.createElement("div"); el.className = "vinheta";
  el.innerHTML = `<div class="vin-conf">${conf}</div><div class="vin-in"><span class="vin-k">${mine ? "Você é o campeão!" : "Fim de jogo"}</span><div class="vin-kit">${p && typeof AV === "function" ? AV(p) : "🏆"}</div><b class="vin-n">${esc(name)}</b><span class="vin-r">${esc(w.reason || "")}</span><span class="vin-tap">toque para ver o resultado</span></div>`;
  document.body.appendChild(el);
  buzz([120, 60, 120, 60, 300]);
  const close = () => { el.classList.add("out"); setTimeout(() => el.remove(), 500); };
  el.onclick = close; setTimeout(close, 4200);
}
setInterval(vinheta, 400);

/* tarja de TV: "sua vez", "começou" */
function tarja(txt, sub) {
  const el = document.createElement("div"); el.className = "tarja";
  el.innerHTML = `<b>${esc(txt)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}`;
  document.body.appendChild(el); setTimeout(() => el.classList.add("out"), 1700); setTimeout(() => el.remove(), 2200);
}
(function () { if (typeof SFX === "undefined" || typeof SFX.turn !== "function") return; const f = SFX.turn; SFX.turn = function () { tarja("Sua vez!", "o jogo está esperando você"); return f.apply(this, arguments); }; })();
const PHW = { last: null };
setInterval(() => { if (typeof S === "undefined" || !S) { PHW.last = null; return; } if (PHW.last === "lobby" && S.phase !== "lobby" && S.phase !== "final") tarja("Bola rolando!", "a partida começou"); PHW.last = S.phase; }, 300);

/* ---------- dicas na sala de espera ---------- */
const DICAS = ["Número baixo pede resposta fraca do tema. Número alto, a mais forte que você lembrar.", "Antes de ordenar, deixe todo mundo explicar a própria resposta.", "No modo duplas, combine o raciocínio, não o número.", "Na Tier List, o voto da maioria decide o tier final."];
function dicaTxt() { return DICAS[Math.floor(Date.now() / 7000) % DICAS.length]; }
function dicaBox() { return `<div class="dica" aria-live="polite"><span class="ld"><i></i><i></i><i></i></span><b>Enquanto a galera chega</b><span class="tx">${dicaTxt()}</span></div>`; }
setInterval(() => { const t = document.querySelector(".dica .tx"); if (t && t.textContent !== dicaTxt()) { t.textContent = dicaTxt(); t.classList.remove("in"); void t.offsetWidth; t.classList.add("in"); } }, 1000);
