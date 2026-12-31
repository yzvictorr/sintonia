// quem ganhou, para o ranking da resenha: null enquanto não acabou. Em dupla, os dois têm a mesma colocação.
// No modo em grupo todos jogam juntos: em vez de ponto, vale o recorde de rodadas perfeitas
const JOGO_CONTA = "sintonia";
function resultado(S) {
  if (S.phase !== "final") return null;
  if (isCoop(S)) return S.coop ? S.players.map(p => ({ pid: p.pid, nome: p.name, rec: S.coop.perfect || 0, de: S.settings.rounds })) : [];
  const time = p => isDuo(S) && S.teams ? S.teams.findIndex(t => t.includes(p.pid)) : -1, pt = p => time(p) >= 0 ? (S.teamPts || {})[time(p)] || 0 : p.pts || 0;
  return S.players.map(p => ({ pid: p.pid, nome: p.name, pos: 1 + S.players.filter(x => pt(x) > pt(p)).length }));
}
