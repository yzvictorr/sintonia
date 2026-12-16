# Sintonia 🎚️

Jogo de temas para jogar online com os amigos, cada um no próprio celular. 562 temas em 25 categorias.

Servidor das salas: Cloudflare (Workers + Durable Objects) · Site: Vercel

## Modos
- **Escala** (inspirado no Ito): cada um recebe um número secreto de 1 a 100 (sem repetir), responde algo do tema que combine com o número e o grupo ordena do menor para o maior.
  - *Cooperativo*: uma ordem só para o grupo. A lista fica com o maior no topo; os números são revelados de baixo pra cima, um por vez (o anfitrião revela, ou sozinho a cada 4 s). Cada carta com uma carta menor acima dela custa uma vida (regra do Ito); rodada perfeita devolve uma vida.
  - *Individual*: cada um monta em segredo a sua ordem das cartas dos outros. Posição exata +2, vizinha +1. Se a maioria acertar a posição exata da sua carta, +2 para você.
- **Tier List**: cada um recebe um tier secreto (S, A, B, C, D ou F, pode repetir). As cartas são votadas uma a uma (o dono não vota) e vão para o tier mais votado. Empate: o tier mais perto da média dos votos. Votou no tier real +2 (vizinho +1); sua carta no seu tier real +3 (vizinho +1).

O anfitrião escolhe modo, rodadas, cartas por jogador (1, 2 ou 1 → 2), vidas, tempos e categorias. Durante a partida pode sortear outro tema ou escrever um tema próprio. Os números e tiers secretos ficam só no servidor: cada jogador recebe apenas o que pode ver.

## Estrutura
```
src/      temas.js (banco de temas), engine.js (regras), app.js (telas e rede), server.js (sala na Cloudflare),
          style.css (base do Prancheta FC) + sintonia.css (peças do Sintonia), head.html, logo.svg
docs/     site (Vercel): index.html + config.js (endereço do servidor)
server/   worker.js gerado para a Cloudflare
tests/    node tests/test_game.js
```
Depois de mexer em `src/`, rode `python build.py` (ou `python3 build.py`).

## Publicar
1. Rode `publicar.bat` (cria/atualiza o repositório yzvictorr/sintonia no GitHub). Crie antes o repositório vazio **sintonia** no GitHub.
2. Cloudflare: *Workers & Pages > Create > Import a repository* com este repositório (lê o `wrangler.jsonc`, nome **sintonia-salas**).
3. Confira se o endereço do Worker é o mesmo de `docs/config.js` (https://sintonia-salas.victor-rodrigues38.workers.dev). Se for outro, troque lá e publique de novo.
4. Vercel: importar o repositório, *Framework: Other*, sem build, *Output Directory* `docs`.
