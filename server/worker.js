// GERADO pelo build.py a partir de src/. Não edite aqui.
/* ===== Sintonia: banco de temas =====
   Cada tema: "Título|ponta baixa|ponta alta". Sem as pontas, vale "pior|melhor".
   No modo Escala, 1 = ponta baixa e 100 = ponta alta. Na Tier List, F = ponta baixa e S = ponta alta. */
const CATS = [];
function cat(id, ic, name, list) { CATS.push({ id, ic, name, list: list.map(s => { const [t, lo, hi] = s.split("|"); return { t, lo: lo || "pior", hi: hi || "melhor" }; }) }); }

cat("futebol", "⚽", "Futebol", [
  "Uniformes de goleiro|mais feio|mais bonito",
  "Jogadores pra ter no time da pelada|pior|melhor",
  "Lances de futebol|mais fácil|mais difícil",
  "Árbitros e VAR: lances polêmicos|menos polêmico|mais polêmico",
  "Jogadores da base que estouraram|menos promissor|mais promissor",
  "Times sul-americanos|mais fraco|mais forte",
  "Jogos de Copa do Mundo|mais esquecível|mais épico",
  "Seleções do mundo|mais fraca|mais forte",
  "Times brasileiros|menor|maior",
  "Times europeus|mais fraco|mais forte",
  "Jogadores da história|mais esquecível|mais lendário",
  "Camisas de time|mais feia|mais bonita",
  "Escudos de time|mais feio|mais bonito",
  "Estádios|pior|melhor",
  "Técnicos|pior|melhor",
  "Goleiros|mais frangueiro|mais paredão",
  "Zagueiros|mais caneleiro|mais xerife",
  "Atacantes|mais perna de pau|mais matador",
  "Jogadores brasileiros atuais|mais fraco|mais craque",
  "Campeonatos|menos importante|mais importante",
  "Rivalidades|mais sem graça|mais quente",
  "Narradores e comentaristas|mais chato|mais icônico",
  "Contratações|mais fracassada|mais acertada",
  "Jogadores que foram pra Arábia|pior escolha|melhor escolha",
  "Comemorações de gol|mais sem graça|mais marcante",
  "Torcidas|mais fria|mais apaixonada",
  "Jogadores de Copa do Mundo|mais apagado|mais decisivo",
  "Finais históricas|mais esquecível|mais épica",
  "Mascotes de time|mais feio|mais carismático",
  "Ligas nacionais|mais fraca|mais forte",
  "Jogadores com cabelo marcante|mais feio|mais estiloso",
  "Chuteiras|mais feia|mais bonita",
  "Polêmicas do futebol|menor|maior",
  "Jogadores que viraram técnico|pior|melhor",
  "Times do seu estado|mais fraco|mais forte",
  "Laterais|mais fraco|mais monstro",
  "Meias camisa 10|mais fraco|mais genial",
  "Jogadores do FIFA/EA FC no Ultimate Team|mais bagre|mais meta",
  "Cobradores de falta|pior cobrador|melhor cobrador",
  "Apelidos de jogadores|mais sem graça|mais genial"
]);

cat("kings", "👑", "Kings League", [
  "Jogadores da Kings que iriam bem no futebol profissional|menos chance|mais chance",
  "Mecânicas pra adicionar na Kings|pior ideia|melhor ideia",
  "Patrocinadores e marcas na Kings|pior|melhor",
  "Viradas na Kings League|menos épica|mais épica",
  "Times da Kings League Brasil|mais fraco|mais forte",
  "Presidentes da Kings League|mais sem graça|mais carismático",
  "Jogadores da Kings League Brasil|mais fraco|mais craque",
  "Cartas secretas da Kings|mais inútil|mais apelona",
  "Regras da Kings League|mais sem graça|mais divertida",
  "Uniformes da Kings|mais feio|mais bonito",
  "Escudos da Kings League|mais feio|mais bonito",
  "Goleiros da Kings|mais frangueiro|mais paredão",
  "Draft da Kings: escolhas|pior escolha|melhor escolha",
  "Jogadores 12 (convidados)|pior|melhor",
  "Narradores e streamers da Kings|mais chato|mais icônico",
  "Ex-jogadores profissionais na Kings|mais apagado|mais decisivo",
  "Ligas da Kings pelo mundo|mais sem graça|mais forte",
  "Momentos da Kings League|mais esquecível|mais épico",
  "Pênaltis presidenciais|pior cobrança|melhor cobrança",
  "Polêmicas da Kings|menor|maior",
  "Estreantes da Kings|mais decepcionante|mais surpreendente",
  "Comemorações na Kings|mais sem graça|mais marcante",
  "Rivalidades da Kings|mais morna|mais quente",
  "Jogadores que mais pistolam|mais calmo|mais esquentado"
]);

cat("esportes", "🏀", "Outros esportes", [
  "Posições em esportes coletivos|mais fácil|mais difícil",
  "Esportes pra jogar com os amigos|pior|melhor",
  "Esportes de inverno|mais tranquilo|mais insano",
  "Esportes|mais barato|mais caro",
  "Esportes olímpicos|mais chato de assistir|mais emocionante",
  "Esportes|mais fácil|mais difícil",
  "Esportes|menos perigoso|mais perigoso",
  "Atletas brasileiros|menos lembrado|mais lendário",
  "Jogadores de basquete|mais fraco|mais lendário",
  "Pilotos de Fórmula 1|mais fraco|mais lendário",
  "Lutadores de UFC|mais fraco|mais perigoso",
  "Times da NBA|mais fraco|mais forte",
  "Times da NFL|mais fraco|mais forte",
  "Esportes radicais|mais tranquilo|mais insano",
  "Tenistas|mais fraco|mais lendário",
  "Modalidades da academia|mais fácil|mais sofrida",
  "Jogos de bar (sinuca, dardo...)|mais chato|mais divertido",
  "Esportes de praia|mais chato|mais divertido",
  "Atletas que viraram meme|menos engraçado|mais icônico",
  "Esportes pra assistir na TV|mais chato|mais legal",
  "Skatistas e surfistas|menos famoso|mais famoso"
]);

cat("comida", "🍔", "Comidas", [
  "Sabores de salgadinho|pior|melhor",
  "Pratos de restaurante por quilo|pior|melhor",
  "Comidas pra comer de colher|pior|melhor",
  "Comidas de cinema|pior|melhor",
  "Comidas|mais nojenta|mais gostosa",
  "Comidas|mais saudável|mais gordurosa",
  "Comidas|mais barata|mais cara",
  "Sabores de pizza|pior|melhor",
  "Lanches de fast-food|pior|melhor",
  "Doces|pior|melhor",
  "Salgados de festa|pior|melhor",
  "Frutas|pior|melhor",
  "Legumes e verduras|mais odiado|mais amado",
  "Comidas de café da manhã|pior|melhor",
  "Sorvetes|pior sabor|melhor sabor",
  "Comidas típicas brasileiras|pior|melhor",
  "Comidas japonesas|pior|melhor",
  "Comidas apimentadas|mais suave|mais ardida",
  "Comidas de rua|pior|melhor",
  "Recheios de pastel|pior|melhor",
  "Acompanhamentos do churrasco|pior|melhor",
  "Carnes do churrasco|pior|melhor",
  "Biscoitos e bolachas|pior|melhor",
  "Comidas de madrugada|pior|melhor",
  "Comidas pra levar numa viagem|pior ideia|melhor ideia",
  "Combinações estranhas (ex.: pizza com abacaxi)|mais nojenta|mais aprovada",
  "Comidas de festa junina|pior|melhor",
  "Comidas difíceis de comer em público|mais fácil|mais vergonhosa",
  "Temperos e molhos|pior|melhor",
  "Chocolates|pior|melhor",
  "Comidas de hospital e cantina|pior|melhor",
  "Pratos que a sua mãe faz|pior|melhor",
  "Comidas pra comer vendo jogo|pior|melhor"
]);

cat("bebida", "🥤", "Bebidas", [
  "Cafés de padaria e cafeteria|pior|melhor",
  "Bebidas de infância|pior|melhor",
  "Bebidas de posto de gasolina|pior|melhor",
  "Bebidas pra acompanhar pizza|pior|melhor",
  "Sabores de suco em pó|pior|melhor",
  "Bebidas pra calor|pior|melhor",
  "Bebidas|mais doce|mais amarga",
  "Chás|pior|melhor",
  "Bebidas|pior|melhor",
  "Refrigerantes|pior|melhor",
  "Sucos|pior|melhor",
  "Bebidas quentes|pior|melhor",
  "Bebidas de festa|mais fraca|mais forte",
  "Energéticos e isotônicos|pior|melhor",
  "Sabores de milkshake|pior|melhor",
  "Bebidas pra ressaca|pior|melhor",
  "Bebidas|mais barata|mais cara",
  "Drinks e coquetéis|pior|melhor"
]);

cat("lugares", "🌍", "Lugares e viagens", [
  "Lugares pra assistir um jogo|pior|melhor",
  "Países da Copa do Mundo como sede|pior|melhor",
  "Cidades pra fazer intercâmbio|pior|melhor",
  "Lugares pra passar as férias com a família|pior|melhor",
  "Países pra visitar|pior|melhor",
  "Países pra morar|pior|melhor",
  "Cidades do mundo|mais sem graça|mais incrível",
  "Praias|pior|melhor",
  "Destinos de lua de mel|pior|melhor",
  "Lugares pra um primeiro encontro|pior|melhor",
  "Lugares|mais tranquilo|mais caótico",
  "Lugares|mais frio|mais quente",
  "Lugares|mais seguro|mais perigoso",
  "Pontos turísticos|mais sem graça|mais impressionante",
  "Lugares pra passar o Réveillon|pior|melhor",
  "Lugares pra se esconder num apocalipse zumbi|pior|melhor",
  "Lugares pra tirar um cochilo|pior|melhor",
  "Lugares de uma cidade|mais chato|mais legal",
  "Parques de diversão e atrações|mais sem graça|mais radical",
  "Continentes e regiões|menos visitável|mais visitável",
  "Lugares pra trabalhar|pior|melhor",
  "Lugares pra fazer uma festa|pior|melhor",
  "Meios de hospedagem|pior|melhor",
  "Lugares com mais gente|mais vazio|mais lotado"
]);

cat("brasil", "🇧🇷", "Brasil", [
  "Comidas de festa brasileira|pior|melhor",
  "Cidades pra morar no Brasil|pior|melhor",
  "Expressões de vó|mais sem sentido|mais sábia",
  "Personagens do folclore e do Sítio|pior|melhor",
  "Programas de domingo na TV|pior|melhor",
  "Estados brasileiros|pior|melhor",
  "Capitais brasileiras|pior|melhor",
  "Sotaques do Brasil|mais estranho|mais bonito",
  "Gírias brasileiras|mais cringe|mais engraçada",
  "Festas brasileiras|mais sem graça|mais animada",
  "Programas de TV brasileiros|pior|melhor",
  "Novelas|pior|melhor",
  "Coisas que só acontecem no Brasil|menos absurda|mais absurda",
  "Marcas brasileiras|pior|melhor",
  "Músicas de festa brasileiras|pior|melhor",
  "Feriados|pior|melhor",
  "Lendas do folclore|menos assustadora|mais assustadora",
  "Comidas de cada região|pior|melhor",
  "Praias brasileiras|pior|melhor",
  "Cidades do interior|mais parada|mais animada",
  "Times da Série A|mais fraco|mais forte",
  "Memes brasileiros|mais sem graça|mais icônico",
  "Apresentadores de TV|mais chato|mais icônico",
  "Personagens de novela|mais esquecível|mais marcante"
]);

cat("profissoes", "💼", "Profissões", [
  "Profissões pra ter no seu grupo de amigos|mais inútil|mais útil",
  "Profissões de filme|mais sem graça|mais legal",
  "Profissões|menos famosa|mais famosa",
  "Profissões|mais tranquila|mais estressante",
  "Profissões|menor salário|maior salário",
  "Profissões|menos importante|mais importante",
  "Profissões|mais chata|mais legal",
  "Profissões|mais segura|mais perigosa",
  "Profissões|menos respeitada|mais respeitada",
  "Profissões pra ter num apocalipse|mais inútil|mais útil",
  "Profissões|mais fácil de entrar|mais difícil de entrar",
  "Profissões pra ter um crush|menos atraente|mais atraente",
  "Profissões que vão acabar com a IA|menos ameaçada|mais ameaçada",
  "Profissões de criança (quando crescer...)|menos sonhada|mais sonhada",
  "Profissões|mais sedentária|mais cansativa",
  "Profissões|menos estudo|mais estudo",
  "Trabalhos de fim de semana e bicos|pior|melhor",
  "Cargos numa empresa|menos poder|mais poder"
]);

cat("objetos", "🧰", "Objetos", [
  "Objetos pra levar num acampamento|mais inútil|mais útil",
  "Objetos de quarto|mais dispensável|mais essencial",
  "Objetos que dariam um bom troféu|pior|melhor",
  "Objetos|mais fácil de quebrar|mais difícil de quebrar",
  "Objetos|mais inútil|mais útil",
  "Objetos|mais leve|mais pesado",
  "Objetos|menor|maior",
  "Objetos|mais barato|mais caro",
  "Objetos pra levar numa ilha deserta|mais inútil|mais útil",
  "Objetos como arma numa briga|pior|melhor",
  "Presentes de amigo secreto|pior|melhor",
  "Objetos de cozinha|mais inútil|mais essencial",
  "Objetos que você perde fácil|menos perdido|mais perdido",
  "Coisas que tem na bolsa ou mochila|mais inútil|mais essencial",
  "Objetos|mais macio|mais duro",
  "Objetos|mais frágil|mais resistente",
  "Itens de escritório|mais inútil|mais útil",
  "Ferramentas|mais inútil|mais útil",
  "Objetos que dariam um bom chapéu|pior|melhor",
  "Móveis|mais dispensável|mais essencial",
  "Itens de banheiro|mais dispensável|mais essencial",
  "Objetos antigos|mais esquecido|mais nostálgico",
  "Brinquedos|pior|melhor",
  "Objetos|menos barulhento|mais barulhento"
]);

cat("animais", "🐾", "Animais", [
  "Animais pra ter no time de futebol|pior|melhor",
  "Animais|mais preguiçoso|mais agitado",
  "Animais do Brasil|mais sem graça|mais incrível",
  "Animais pra dividir apartamento|pior|melhor",
  "Animais|mais fedido|mais cheiroso",
  "Animais|mais fraco|mais forte",
  "Animais|mais feio|mais fofo",
  "Animais|mais lento|mais rápido",
  "Animais|menos perigoso|mais perigoso",
  "Animais de estimação|pior|melhor",
  "Animais|menor|maior",
  "Animais|mais burro|mais inteligente",
  "Animais pra ter como montaria|pior|melhor",
  "Animais marinhos|mais sem graça|mais incrível",
  "Insetos|menos nojento|mais nojento",
  "Animais|mais silencioso|mais barulhento",
  "Raças de cachorro|pior|melhor",
  "Animais que você venceria numa briga|mais fácil|impossível",
  "Animais pra ser numa outra vida|pior|melhor",
  "Aves|mais sem graça|mais bonita",
  "Animais pré-históricos|mais fraco|mais assustador",
  "Mascotes de marca|mais feio|mais carismático"
]);

cat("filmes", "🎬", "Filmes e séries", [
  "Filmes de super-herói|pior|melhor",
  "Personagens de Disney e Pixar|pior|melhor",
  "Plot twists|menos surpreendente|mais surpreendente",
  "Mortes de personagens|menos triste|mais triste",
  "Filmes de futebol|pior|melhor",
  "Filmes|pior|melhor",
  "Séries|pior|melhor",
  "Vilões|mais fraco|mais assustador",
  "Super-heróis|mais fraco|mais forte",
  "Animações|pior|melhor",
  "Filmes de terror|menos assustador|mais assustador",
  "Filmes de comédia|menos engraçado|mais engraçado",
  "Finais de série|mais decepcionante|mais perfeito",
  "Personagens de desenho|pior|melhor",
  "Animes|pior|melhor",
  "Personagens de anime|mais fraco|mais forte",
  "Sagas de filmes|pior|melhor",
  "Atores e atrizes|pior|melhor",
  "Filmes que fazem chorar|menos triste|mais triste",
  "Desenhos da infância|pior|melhor",
  "Personagens pra ser seu melhor amigo|pior|melhor",
  "Filmes pra ver no encontro|pior|melhor",
  "Doramas e séries estrangeiras|pior|melhor",
  "Reality shows|pior|melhor",
  "Participantes de BBB|mais esquecível|mais icônico",
  "Plataformas de streaming|pior|melhor",
  "Filmes de Natal e Sessão da Tarde|pior|melhor",
  "Personagens|mais burro|mais inteligente"
]);

cat("musica", "🎵", "Música", [
  "Ritmos brasileiros|pior|melhor",
  "Músicas de Copa do Mundo|pior|melhor",
  "Músicas pra viajar de carro|pior|melhor",
  "Bandas e cantores dos anos 2000|pior|melhor",
  "Gêneros musicais|pior|melhor",
  "Cantores e cantoras|pior|melhor",
  "Bandas|pior|melhor",
  "Músicas pra festa|pior|melhor",
  "Músicas pra chorar|menos triste|mais triste",
  "Músicas que grudam na cabeça|menos chiclete|mais chiclete",
  "Rappers e trappers|pior|melhor",
  "Cantores sertanejos|pior|melhor",
  "Funkeiros|pior|melhor",
  "Instrumentos musicais|mais fácil|mais difícil",
  "Instrumentos musicais|mais chato|mais legal",
  "Músicas de academia|pior|melhor",
  "Clipes musicais|pior|melhor",
  "Shows e festivais|pior|melhor",
  "Músicas de abertura (novela, anime, série)|pior|melhor",
  "Músicas pra karaokê|pior|melhor",
  "Hits que envelheceram|pior|melhor",
  "Artistas internacionais|pior|melhor"
]);

cat("games", "🎮", "Games", [
  "Jogos de corrida|pior|melhor",
  "Personagens de Mario e Nintendo|pior|melhor",
  "Jogos de luta|pior|melhor",
  "Easter eggs e segredos|menos impressionante|mais impressionante",
  "Jogos de mundo aberto|pior|melhor",
  "Jogos de videogame|pior|melhor",
  "Personagens de games|mais fraco|mais forte",
  "Consoles|pior|melhor",
  "Jogos de celular|pior|melhor",
  "Jogos de tabuleiro e cartas|pior|melhor",
  "Jogos|mais fácil|mais difícil",
  "Jogos que causam raiva|mais tranquilo|mais estressante",
  "Chefões de games|mais fácil|mais difícil",
  "Jogos multiplayer pra jogar com amigos|pior|melhor",
  "Jogos de terror|menos assustador|mais assustador",
  "Jogos de infância|pior|melhor",
  "Mapas e fases|pior|melhor",
  "Armas de games|mais fraca|mais apelona",
  "Streamers de games|pior|melhor",
  "Jogos de futebol (FIFA, PES, Fut...)|pior|melhor",
  "Franquias de games|pior|melhor",
  "Mascotes de games|mais feio|mais carismático",
  "Jogos de navegador e flash|pior|melhor"
]);

cat("internet", "🌐", "Internet", [
  "Tipos de story|mais chato|mais legal",
  "Tipos de grupo de WhatsApp|pior|melhor",
  "Jeitos de responder mensagem|mais grosso|mais simpático",
  "Plataformas de vídeo|pior|melhor",
  "Redes sociais|pior|melhor",
  "Memes|mais sem graça|mais engraçado",
  "Youtubers|pior|melhor",
  "Influenciadores|pior|melhor",
  "Trends e desafios|mais sem graça|mais viral",
  "Aplicativos|mais inútil|mais útil",
  "Tipos de vídeo|mais chato|mais viciante",
  "Polêmicas da internet|menor|maior",
  "Emojis|mais inútil|mais usado",
  "Tipos de comentário|mais tóxico|mais engraçado",
  "Golpes da internet|mais fraco|mais convincente",
  "Coisas pra pesquisar no Google|mais normal|mais vergonhosa",
  "Bordões da internet|mais sem graça|mais icônico",
  "Sites|pior|melhor",
  "Podcasts|pior|melhor",
  "Lives e streamers|pior|melhor",
  "Tipos de figurinha de WhatsApp|mais sem graça|mais engraçada"
]);

cat("famosos", "⭐", "Famosos", [
  "Famosos que você confiaria um segredo|pior|melhor",
  "Famosos pra dividir apartamento|pior|melhor",
  "Famosos pra ser seu técnico de futebol|pior|melhor",
  "Famosos que seriam ótimos professores|pior|melhor",
  "Bilionários|menos simpático|mais simpático",
  "Famosos pra fazer dupla num quiz|pior|melhor",
  "Famosos|menos famoso|mais famoso",
  "Famosos|mais pobre|mais rico",
  "Famosos pra jantar junto|pior|melhor",
  "Famosos pra ter como vizinho|pior|melhor",
  "Famosos pra ser presidente do Brasil|pior|melhor",
  "Famosos pra estar num grupo de sobrevivência|pior|melhor",
  "Comediantes|menos engraçado|mais engraçado",
  "Famosos que sumiram|menos lembrado|mais saudade",
  "Famosos|mais calmo|mais polêmico",
  "Personalidades históricas|menos importante|mais importante",
  "Cientistas e inventores|menos importante|mais importante",
  "Famosos pra trocar de vida por um dia|pior|melhor",
  "Casais famosos|mais esquisito|mais perfeito",
  "Famosos|mais simpático|mais metido"
]);

cat("escola", "🎓", "Escola e faculdade", [
  "Professores de filme e série|pior|melhor",
  "Coisas que acontecem na formatura|pior|melhor",
  "Atividades extracurriculares|mais chata|mais legal",
  "Excursões e passeios da escola|pior|melhor",
  "Colas e jeitos de passar na prova|mais arriscado|mais genial",
  "Lugares da escola|pior|melhor",
  "Matérias da escola|pior|melhor",
  "Matérias da escola|mais fácil|mais difícil",
  "Cursos de faculdade|mais fácil|mais difícil",
  "Cursos de faculdade|pior|melhor",
  "Tipos de professor|pior|melhor",
  "Tipos de aluno|pior|melhor",
  "Desculpas pra faltar aula|pior|melhor",
  "Lanches da cantina|pior|melhor",
  "Trabalhos em grupo: tipos de colega|pior|melhor",
  "Momentos da escola|pior|melhor",
  "Materiais escolares|mais inútil|mais útil",
  "Provas e avaliações|mais fácil|mais difícil",
  "Brincadeiras do recreio|pior|melhor",
  "Lugares pra estudar|pior|melhor"
]);

cat("diaadia", "🏠", "Dia a dia", [
  "Rotinas da manhã|pior|melhor",
  "Coisas pra fazer em dia de chuva|pior|melhor",
  "Jeitos de dormir|pior|melhor",
  "Coisas que dão sono|menos sono|mais sono",
  "Tarefas de casa|mais tranquila|mais odiada",
  "Situações|menos constrangedora|mais constrangedora",
  "Situações|menos irritante|mais irritante",
  "Formas de acordar|pior|melhor",
  "Desculpas pra se atrasar|pior|melhor",
  "Barulhos|mais agradável|mais irritante",
  "Cheiros|pior|melhor",
  "Maneiras de passar o domingo|pior|melhor",
  "Coisas pra fazer no tédio|pior|melhor",
  "Perrengues|menor|maior",
  "Hábitos|mais saudável|mais destrutivo",
  "Coisas que dão preguiça|menos preguiça|mais preguiça",
  "Sensações|pior|melhor",
  "Coisas que dão medo|menos medo|mais medo",
  "Dores|mais leve|mais forte",
  "Formas de gastar dinheiro|pior|melhor",
  "Manias de pessoas|menos irritante|mais irritante",
  "Coisas que acontecem no ônibus ou metrô|menos bizarra|mais bizarra",
  "Formas de se locomover|pior|melhor",
  "Climas e estações|pior|melhor",
  "Horários do dia|pior|melhor",
  "Dias da semana e momentos do mês|pior|melhor"
]);

cat("relacoes", "💬", "Relacionamentos", [
  "Encontros de primeiro date|pior|melhor",
  "Jeitos de puxar conversa|pior|melhor",
  "Tipos de mensagem de bom dia|pior|melhor",
  "Lugares pra conhecer alguém|pior|melhor",
  "Atitudes num grupo de amigos|pior|melhor",
  "Datas pra comemorar namoro|pior|melhor",
  "Cantadas|pior|melhor",
  "Lugares pra pedir em casamento|pior|melhor",
  "Formas de terminar um namoro|mais cruel|mais respeitosa",
  "Presentes de namoro|pior|melhor",
  "Qualidades num crush|menos importante|mais importante",
  "Defeitos num crush|menos grave|mais grave",
  "Red flags|menor|maior",
  "Tipos de amigo|pior|melhor",
  "Programas pra fazer com os amigos|pior|melhor",
  "Mensagens pra mandar de madrugada|pior|melhor",
  "Situações no primeiro encontro|menos constrangedora|mais constrangedora",
  "Apelidos carinhosos|mais cringe|mais fofo",
  "Tipos de parente na festa de família|pior|melhor",
  "Motivos de briga|mais bobo|mais sério"
]);

cat("tecnologia", "📱", "Tecnologia", [
  "Apps de mensagem|pior|melhor",
  "Fones de ouvido e caixas de som|pior|melhor",
  "Funções do celular|mais inútil|mais útil",
  "Assistentes e IAs|pior|melhor",
  "Barulhos de notificação|mais agradável|mais irritante",
  "Aparelhos que todo mundo já teve|mais esquecido|mais nostálgico",
  "Celulares e marcas|pior|melhor",
  "Invenções|menos importante|mais importante",
  "Tecnologias|mais inútil|mais revolucionária",
  "Inteligências artificiais e robôs de filme|menos perigoso|mais perigoso",
  "Linguagens de programação|pior|melhor",
  "Gadgets|mais inútil|mais útil",
  "Sistemas operacionais|pior|melhor",
  "Problemas de tecnologia|menos irritante|mais irritante",
  "Aparelhos de casa|mais dispensável|mais essencial",
  "Tecnologias antigas|mais esquecida|mais nostálgica",
  "Senhas e jeitos de proteger a conta|mais fraca|mais forte",
  "Invenções do futuro|menos provável|mais provável"
]);

cat("transporte", "🚗", "Carros e transporte", [
  "Lugares no avião|pior|melhor",
  "Aplicativos de transporte e entrega|pior|melhor",
  "Carros de luxo|menos desejado|mais desejado",
  "Peças de carro|menos importante|mais importante",
  "Meios de transporte pra uma viagem longa|pior|melhor",
  "Coisas que dá pra fazer num engarrafamento|pior|melhor",
  "Bicicletas, patinetes e afins|pior|melhor",
  "Veículos|menos perigoso|mais perigoso",
  "Carros|pior|melhor",
  "Carros|mais barato|mais caro",
  "Meios de transporte|mais lento|mais rápido",
  "Meios de transporte|mais desconfortável|mais confortável",
  "Marcas de carro|pior|melhor",
  "Motos|pior|melhor",
  "Carros de filme e desenho|pior|melhor",
  "Situações no trânsito|menos estressante|mais estressante",
  "Veículos pra fugir da polícia num filme|pior|melhor",
  "Cores de carro|pior|melhor"
]);

cat("marcas", "🛍️", "Marcas e lojas", [
  "Marcas de celular|pior|melhor",
  "Marcas de refrigerante|pior|melhor",
  "Marcas de chocolate|pior|melhor",
  "Lojas de shopping|pior|melhor",
  "Bancos e apps de banco|pior|melhor",
  "Marcas de material esportivo|pior|melhor",
  "Marcas de bolacha|pior|melhor",
  "Pizzarias e hamburguerias famosas|pior|melhor",
  "Marcas|mais barata|mais cara",
  "Redes de fast-food|pior|melhor",
  "Lojas|pior|melhor",
  "Marcas de roupa|pior|melhor",
  "Marcas de tênis|pior|melhor",
  "Logos|mais feio|mais bonito",
  "Supermercados|pior|melhor",
  "Propagandas|pior|melhor",
  "Marcas de salgadinho|pior|melhor",
  "Itens de moda|mais cafona|mais estiloso",
  "Peças de roupa|mais desconfortável|mais confortável",
  "Cortes de cabelo|pior|melhor"
]);

cat("fantasia", "🦸", "Fantasia e poderes", [
  "Poderes de vilão|mais fraco|mais assustador",
  "Escolas de magia e academias de herói|pior|melhor",
  "Dragões e criaturas voadoras|mais fraco|mais poderoso",
  "Planetas e mundos de ficção|mais hostil|mais acolhedor",
  "Super-heróis sem poderes|mais fraco|mais perigoso",
  "Companheiros mágicos (pets de fantasia)|pior|melhor",
  "Bruxas, magos e feiticeiros|mais fraco|mais poderoso",
  "Pokémons|mais fraco|mais forte",
  "Sidekicks de herói|mais inútil|mais útil",
  "Superpoderes|mais inútil|mais apelão",
  "Criaturas mitológicas|mais fraca|mais poderosa",
  "Monstros|menos assustador|mais assustador",
  "Armas de fantasia|mais fraca|mais apelona",
  "Mundos de ficção pra morar|pior|melhor",
  "Maldições|mais leve|mais terrível",
  "Itens mágicos|mais inútil|mais útil",
  "Formas do fim do mundo|menos assustadora|mais assustadora",
  "Personagens pra te defender numa briga|pior|melhor",
  "Profissões de RPG (guerreiro, mago...)|mais fraca|mais forte",
  "Desejos pra pedir ao gênio|pior|melhor"
]);

cat("festas", "🎉", "Datas e festas", [
  "Músicas de aniversário e parabéns|pior|melhor",
  "Sobremesas de festa|pior|melhor",
  "Fantasias de Halloween|menos assustadora|mais assustadora",
  "Brindes e lembrancinhas|pior|melhor",
  "Dress codes|mais fácil|mais difícil",
  "Desculpas pra ir embora cedo da festa|pior|melhor",
  "Programas de Réveillon|pior|melhor",
  "Festas de formatura e casamento: momentos|pior|melhor",
  "Datas comemorativas|pior|melhor",
  "Fantasias de Carnaval|pior|melhor",
  "Temas de festa de aniversário|pior|melhor",
  "Atrações de festa|pior|melhor",
  "Brincadeiras de festa|pior|melhor",
  "Comidas de Natal|pior|melhor",
  "Presentes de Natal|pior|melhor",
  "Situações em casamento|menos constrangedora|mais constrangedora",
  "Tipos de convidado|pior|melhor",
  "Lugares pra comemorar a vitória do time|pior|melhor"
]);

cat("hipoteticos", "🤔", "E se...", [
  "Coisas pra fazer se fosse rico por um dia|pior|melhor",
  "Superpoderes pra ter no trabalho|mais inútil|mais útil",
  "Pessoas pra levar numa ilha deserta|pior|melhor",
  "Regras novas pro futebol|pior ideia|melhor ideia",
  "Leis que você criaria|pior ideia|melhor ideia",
  "Coisas pra fazer se ganhasse na Mega-Sena|pior ideia|melhor ideia",
  "Formas de ficar famoso|pior|melhor",
  "Planos de fuga de uma prisão|pior|melhor",
  "Coisas pra fazer no último dia da Terra|pior|melhor",
  "Motivos pra chegar atrasado no casamento|pior desculpa|melhor desculpa",
  "Coisas pra dizer numa entrevista de emprego|pior|melhor",
  "Coisas pra levar pra Marte|mais inútil|mais útil",
  "Talentos pra mostrar num show de calouros|pior|melhor",
  "Jeitos de ganhar uma discussão|pior|melhor",
  "Coisas que um alienígena acharia estranhas na Terra|menos estranha|mais estranha",
  "Coisas pra fazer invisível por um dia|mais inocente|mais ousada",
  "Coisas que você faria por R$ 1 milhão|mais fácil|mais difícil",
  "Mentiras pra contar pra mãe|pior|melhor",
  "Coisas pra fazer se fosse presidente por um dia|pior|melhor",
  "Viagens no tempo: épocas pra visitar|pior|melhor"
]);

cat("perrengues", "😱", "Medos e vergonhas", [
  "Coisas pra acontecer numa entrevista de emprego|menos grave|mais grave",
  "Lugares pra perder o celular|menos grave|mais grave",
  "Perrengues de viagem|menor|maior",
  "Situações no banheiro público|menos nojenta|mais nojenta",
  "Coisas pra esquecer em casa|menos grave|mais grave",
  "Barulhos de madrugada|menos assustador|mais assustador",
  "Situações com a crush|menos vergonhosa|mais vergonhosa",
  "Situações no trabalho ou na faculdade|menos vergonhosa|mais vergonhosa",
  "Pesadelos|menos assustador|mais assustador",
  "Perrengues de calor|menor|maior",
  "Medos|menos assustador|mais assustador",
  "Vergonhas|menor|maior",
  "Fobias|mais comum|mais estranha",
  "Situações de filme de terror|menos assustadora|mais assustadora",
  "Mancadas|menor|maior",
  "Lugares pra ficar preso|pior|melhor",
  "Notícias pra receber|pior|melhor",
  "Coisas pra encontrar no prato|menos nojenta|mais nojenta",
  "Jeitos de morrer num filme|mais sem graça|mais épico",
  "Mensagens pra mandar no grupo errado|menos grave|mais grave"
]);

const ALL_THEMES = CATS.reduce((n, c) => n + c.list.length, 0);
if (false) module.exports = { CATS, ALL_THEMES };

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
    case "avatar": if (!me) return false; me.av = cleanTxt(a.av, 7); if (a.lk != null) me.lk = String(a.lk).replace(/[^\d.]/g, "").slice(0, 44); return true;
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

if (false) module.exports = { TIERS, DEF, newGame, applyAction, gameTick, view, lisKeep, dealTiers, themePool, drawTheme, P };

// quem ganhou, para o ranking da resenha: null enquanto não acabou. Em dupla, os dois têm a mesma colocação.
// No modo em grupo todos jogam juntos: em vez de ponto, vale o recorde de rodadas perfeitas
const JOGO_CONTA = "sintonia";
function resultado(S) {
  if (S.phase !== "final") return null;
  if (isCoop(S)) return S.coop ? S.players.map(p => ({ pid: p.pid, nome: p.name, rec: S.coop.perfect || 0, de: S.settings.rounds })) : [];
  const time = p => isDuo(S) && S.teams ? S.teams.findIndex(t => t.includes(p.pid)) : -1, pt = p => time(p) >= 0 ? (S.teamPts || {})[time(p)] || 0 : p.pts || 0;
  return S.players.map(p => ({ pid: p.pid, nome: p.name, pos: 1 + S.players.filter(x => pt(x) > pt(p)).length }));
}

/* ==== conta da resenha na sala (arquivo igual nos jogos com conta; o placar.js de cada um diz quem ganhou) ====
   Quem entra logado manda o login; o servidor de contas (Worker do Prancheta) confere por uma ligação interna.
   No fim, a sala manda o resultado e recebe os pontos de cada um, que aparecem na tela em S.ctP.p. */
function contaUids(sala) { return sala.ctU = sala.ctU || sala.state.storage.get("uids").then(u => { sala.uids = u || {}; }, () => { sala.uids = {}; }); }
async function contaLiga(sala, pid, tok) {
  if (!tok || typeof tok !== "string" || tok.length > 300 || !sala.env.CONTAS) return;
  try { const q = await sala.env.CONTAS.quem(tok); if (!q) return; await contaUids(sala); if (sala.uids[pid] === q.uid) return; sala.uids[pid] = q.uid; await sala.state.storage.put("uids", sala.uids); } catch (e) { }
}
function contaFim(sala) {
  const S = sala.S, R = resultado(S), t = Date.now();
  if (!R) { if (S.ctP) { delete S.ctP; delete S.ct0; sala.commit(); } if (S.phase === "lobby") delete S.ct0; else if (!S.ct0) S.ct0 = t; return; }
  if (!sala.env.CONTAS || S.ctP && (S.ctP.p || sala.ctI || t - (sala.ctT || 0) < 8000)) return;
  if (!S.ctP) { S.ctP = { id: S.code + "-" + t.toString(36) + Math.random().toString(36).slice(2, 8), n: 0 }; sala.commit(); }
  if (!R.length || S.ct0 && t - S.ct0 < 120000 || S.ctP.n >= 5) { S.ctP.p = {}; sala.commit(); return; } // acabou sem vencedor, em menos de 2 minutos ou sem resposta: não conta
  S.ctP.n++; sala.ctT = t; sala.ctI = 1; const alvo = S.ctP;
  (async () => { await contaUids(sala); if (!R.some(p => sala.uids[p.pid])) return {}; const r = await sala.env.CONTAS.soma({ id: alvo.id, jogo: JOGO_CONTA, pl: R.map(p => Object.assign({}, p, { uid: sala.uids[p.pid] })) }); return r && r.ok ? r.p : null; })()
    .then(p => { sala.ctI = 0; if (p && sala.S && sala.S.ctP === alvo) { alvo.p = p; sala.commit(); } }, () => { sala.ctI = 0; });
}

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
