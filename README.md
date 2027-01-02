# Sintonia 🎚️

Jogo de temas para jogar online com os amigos, cada um no próprio celular. 562 temas em 25 categorias.

Jogue em: https://sintoniajogo.vercel.app

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app (o botão no topo da página inicial leva até lá)

## Modos
- **Escala** (inspirado no Ito): cada um recebe um número secreto de 1 a 100 (sem repetir), responde algo do tema que combine com o número e o grupo monta a lista com o maior no topo e o menor na base.
  - *Cooperativo*: uma lista só para o grupo. Os números são revelados de baixo pra cima, um por vez (o anfitrião revela, ou sozinho a cada 4 s). Cada carta com uma carta menor acima dela custa uma vida (regra do Ito); rodada perfeita devolve uma vida.
  - *Individual*: cada um monta em segredo a sua ordem de todas as cartas, **com a própria no meio**. Posição exata +2, vizinha +1. Se a maioria dos outros acertar a posição exata da sua carta, +2 para você.
- **Tier List**: cada um recebe um tier secreto (S, A, B, C, D ou F, pode repetir) e responde algo do tema que combine com ele.
  - *Cooperativo*: o grupo monta junto uma tier list só, arrastando as cartas (ninguém mexe na própria). A revelação vai do F ao S, uma carta por vez. Tier certo não custa nada, errar por um tier custa ½ vida, errar por mais custa 1 vida; rodada perfeita devolve uma vida.
  - *Individual*: as cartas são votadas uma a uma e vão para o tier mais votado. O voto do dono não entra na conta: ele dá um **palpite de onde a turma vai colocar a carta** e ganha +2 se acertar. Empate: o tier mais perto da média dos votos. Votou no tier real +2 (vizinho +1); sua carta no seu tier real +3 (vizinho +1).
- **Duplas (telepatia)**, nos dois modos: os jogadores são sorteados em duplas (com número ímpar, uma vira trio) e o anfitrião pode trocar antes de começar. Em cada rodada um da dupla recebe o número ou o tier e dá uma dica; o parceiro lê a dica e chuta. Os papéis trocam a cada rodada. Escala: **cravar o número vale 10 pontos**, até 2 de diferença vale 5, até 6 vale 4, até 12 vale 3, até 20 vale 2 e até 30 vale 1. Tier List: **tier exato 5**, vizinho 1.

O anfitrião escolhe modo, rodadas, cartas por jogador (1, 2 ou 1 → 2), vidas, tempos e categorias. Nas categorias, basta tocar nas que quer jogar; sem nenhuma marcada, entram todas. Durante a partida pode sortear outro tema ou escrever um tema próprio.

## Extras
- **🧑 Personagem**: cada um monta o seu (rosto, cabelo, barba e acessórios) e veste a camisa do clube que escolher. É o mesmo editor do Traíra FC.
- **⚡ Rodada relâmpago**: a partir da 2ª rodada, de vez em quando cai uma rodada surpresa com 35 s para responder e para ordenar (15 s por voto) e chat fechado. No cooperativo, rodada perfeita vale +2 vidas; no individual, pontos em dobro.
- **👥 Temas da turma**: o anfitrião escolhe um nome de turma. Qualquer jogador sugere temas na sala de espera, e os escritos durante a partida também ficam guardados. Eles ocupam metade das rodadas (ou todas, ou misturados, à escolha do anfitrião).
- **📸 Imagem da rodada**: no fim de cada rodada dá para salvar uma imagem com a escala ou a tier list para mandar no grupo.
- **🏆 Resumo da partida**: no fim, prêmios automáticos (campeão, mais em sintonia, carta que mais enganou, mais polêmica e mais rápido) e uma imagem do resumo para mandar no grupo.
- **🎥 Modo streamer**: esconde o código da sala e as suas cartas, com um botão para espiar por 3 s.
- **Fim em tela cheia:** contagem 3, 2, 1 e a cena de quem venceu. No cooperativo, o coração do grupo se parte quando as vidas acabam. Um toque pula.

## Categorias
Futebol, Kings League, Outros esportes, Comidas, Bebidas, Lugares e viagens, Brasil, Profissões, Objetos, Animais, Filmes e séries, Música, Games, Internet, Famosos, Escola e faculdade, Dia a dia, Relacionamentos, Tecnologia, Carros e transporte, Marcas e lojas, Fantasia e poderes, Datas e festas, E se... e Medos e vergonhas.

## Visual
Modo claro e modo escuro: o botão fica no topo e, no celular, no menu ☰, também durante a partida. A escolha fica guardada no aparelho.

Três temas (Neon, Papel e Estádio), cartas com brilho holográfico, mesa com os jogadores mostrando quem já respondeu, arrastar as cartas com o dedo ou o mouse, QR code da sala e, no celular, botão principal fixo embaixo com o placar e o chat numa gaveta.

## Como jogar e novidades 📖
O botão de regras abre o guia do jogo: a partida passo a passo, um exemplo, dicas e as regras completas. O megafone no topo da página inicial mostra o que mudou em cada atualização, com um ponto vermelho enquanto houver novidade não vista.
- `src/guia-texto.js`: os textos do guia deste jogo.
- `src/novidades.json`: a lista de atualizações, da mais nova para a mais antiga. **Toda publicação ganha uma entrada aqui**: `d` é a data, `t` o título e `i` os itens. O `build.py` copia para `docs/novidades.json`, que a Central da Resenha lê.
- `src/guia.js`: a janela, igual nos 9 jogos. Mudou num, copie para os outros.

## Conta e ranking da resenha 🏅
O login (Discord ou Google) é feito uma vez na Central e vale aqui. Quando a partida acaba, o servidor da sala manda o resultado para o servidor de contas, que fica no Prancheta, e a tela mostra os pontos. Sem conta dá para jogar igual, só não pontua.
- No modo em grupo não tem ponto: fica guardado o recorde de rodadas perfeitas e com quem foi. Em dupla, os dois ficam com a mesma colocação.
- `src/placar.js`: diz quem ganhou neste jogo. `src/conta-sala.js` (servidor) e `src/conta.js` (site) são iguais nos jogos com conta: mudou num, copie para os outros.
- A ligação com o Prancheta é interna do Cloudflare (`services`, no `wrangler.jsonc`), sem endereço na internet. **O servidor do Prancheta precisa ser publicado antes**, senão a publicação deste falha.
- As regras dos pontos estão no README do Prancheta. Teste: `node tests/test_contas.js`, lá.

## A mesa da turma 🃏
- Na sala de espera, todo mundo aparece sentado em volta da mesa, com uma cadeira livre para quem ainda vai chegar (`src/roda.js`).
- No modo cooperativo, a mesa simula uma rodada de Ito: quem escreveu põe a carta virada para baixo na frente, depois as cartas vão para o meio e a ordem é montada ali. Na revelação, o dono da carta comemora ou lamenta.
- No celular, grupos com mais de 10 pessoas aparecem em mais de uma mesa.
- No individual, a mesa mostra quem ainda está arrumando a própria ordem, e a ordem verdadeira é montada no meio. Na Tier List, cada voto fica virado na frente da pessoa até a votação fechar.
- Em duplas, quem joga junto senta de frente (num trio, a terceira pessoa fica ao lado). Um põe a dica, o outro põe o chute virado, e os dois números aparecem na revelação.

## Velocímetro de 1 a 100 🎯
No modo Escala, o tema mostra o mesmo velocímetro da página inicial (`marcador`, em `src/app.js`). O triângulo amarelo é o seu número e o ponteiro é uma marcação que só você vê. No modo Duplas, o chute é dado arrastando o ponteiro.

## Leveza no celular 📱
- `temhas.py` troca, na hora do build, cada regra `:has()` do CSS por uma classe posta por um script pequeno. Com `:has()`, até o relógio andando fazia o celular recalcular a página inteira.
- A largura da tela fica guardada em `LARG` e só muda no `resize`. Não leia `innerWidth` dentro de timer.
- Brilhos e barras que se repetem animam com `translate` e `scale`, nunca com `left` ou `width`.
- Mensagens acumuladas da sala viram um desenho só (`chegaS`), e as caixas com rolagem própria ficam onde estavam (`setApp`, em `src/app.js`).
