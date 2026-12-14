// Propostas: a galeria de cartões da página inicial e de /projetos/ (componente <gr-propostas>, em
// /design-system/galeria.js). Uma entrada por proposta, na ordem em que aparecem. A primeira ganha o
// cartão grande. Os textos ficam aqui nos dois idiomas: mudou o português, mude o inglês junto.
//
// Campos:
// - id: o mesmo id de ideias.js, quando existir (a galeria não repete a ideia que já está aqui).
// - href: endereço em português. Em inglês, a galeria põe /en na frente.
// - img: miniatura em /projetos/img/ (SVG 700x560, fundo transparente, ilustração editorial plana
//   desenhada por scripts/miniaturas/desenhar.py com as cores de tokens.css). Sem imagem, usa
//   /projetos/img/ideia.svg.
// - cor: fundo do palco da miniatura. Uma de: verde, amarelo, azul, coral, turquesa, roxo.
// - tipo: projeto, ferramenta ou ideia (vira o selo do cartão).
// - fase: em que ponto está. 1 Ideia, 2 Estudo, 3 Proposta, 4 No ar. Mantenha alinhada com o selo
//   (.selo) no topo da página da proposta (PT e EN).
// - cartola: { pt, en }. Rótulo curto de tema (1 a 3 palavras) usado como chapéu/cartola editorial.
// - titulo, tituloCurto, gancho: { pt, en }. Mantenha titulo alinhado com o <h1> da página da proposta
//   (PT e EN) e evite repetir o título no gancho. Gancho curto: no celular aparecem só três linhas.
//
// Ideias novas de ideias.js entram sozinhas no fim da galeria (fase 1, imagem padrão).
// Quando ganharem página e miniatura própria, entram aqui.

window.PROPOSTAS = [
  {
    id: "galera-club",
    href: "/projetos/galera-club/",
    img: "/projetos/img/galera-club.svg",
    cor: "verde",
    tipo: "projeto",
    fase: 4,
    cartola: { pt: "galera.club", en: "galera.club" },
    titulo: { pt: "Uma plataforma brasileira que já está no ar", en: "A Brazilian platform that is already live" },
    tituloCurto: { pt: "galera.club: link na bio brasileiro, já no ar", en: "galera.club: Brazilian link-in-bio, live now" },
    gancho: {
      pt: "O galera.club é um link na bio brasileiro, com Pix na página e pedido no WhatsApp, sem taxa por venda.",
      en: "galera.club is a Brazilian link-in-bio platform, with Pix payments on the page and orders via WhatsApp, with no fee per sale.",
    },
  },
  {
    id: "reindustrializacao",
    href: "/projetos/reindustrializacao/",
    img: "/projetos/img/reindustrializacao.svg",
    cor: "amarelo",
    tipo: "projeto",
    fase: 3,
    cartola: { pt: "FSRI · Indústria", en: "FSRI · Industry" },
    titulo: { pt: "O dinheiro para reindustrializar o Brasil já existe. Ele só está parado.", en: "The money to reindustrialize Brazil already exists. It's just sitting still." },
    tituloCurto: { pt: "O dinheiro para reindustrializar o Brasil já existe. Ele só está parado.", en: "The money to reindustrialize Brazil already exists. It's just sitting still." },
    gancho: {
      pt: "Como fazer o crédito que os grandes patrimônios já usam virar fábrica, patente e plataforma brasileira.",
      en: "How to turn the credit that large fortunes already use into Brazilian factories, patents and platforms.",
    },
  },
  {
    id: "desafio-dumont",
    href: "/projetos/desafio-dumont/",
    img: "/projetos/img/desafio-dumont.svg",
    cor: "coral",
    tipo: "projeto",
    fase: 3,
    cartola: { pt: "Desafio Dumont", en: "Dumont Challenge" },
    titulo: { pt: "Um carro brasileiro que cada um pinta do seu jeito", en: "A Brazilian car that everyone paints their own way" },
    tituloCurto: { pt: "Desafio Dumont: um carro brasileiro modular", en: "Dumont Challenge: a modular Brazilian car" },
    gancho: {
      pt: "O Desafio Dumont é um desafio aberto para criar um carro modular, fácil de consertar e personalizar, com oficinas pelo país.",
      en: "The Dumont Challenge is an open competition to build a modular car that is easy to repair and customize, with workshops across the country.",
    },
  },
  {
    id: "sistema-brasil",
    href: "/projetos/sistema-brasil/",
    img: "/projetos/img/sistema-brasil.svg",
    cor: "azul",
    tipo: "projeto",
    fase: 3,
    cartola: { pt: "Sistema Brasil", en: "Sistema Brasil" },
    titulo: { pt: "Um sistema brasileiro para escola, trabalho e governo", en: "A Brazilian operating system for schools, work and government" },
    tituloCurto: { pt: "Sistema Brasil: Linux e loja auditada", en: "Sistema Brasil: Linux OS and audited store" },
    gancho: {
      pt: "O Sistema Brasil une base Linux, loja de aplicativos auditada e IA fiscal sobre regras oficiais, sem aluguel em dólar.",
      en: "Sistema Brasil combines a Linux base, an audited app store and rule-checked tax AI, cutting dollar licensing fees.",
    },
  },
  {
    id: "regras-para-bets",
    href: "/projetos/regras-para-bets/",
    img: "/projetos/img/regras-para-bets.svg",
    cor: "amarelo",
    tipo: "projeto",
    fase: 3,
    cartola: { pt: "Apostas e bets", en: "Betting rules" },
    titulo: { pt: "Bets: nem faroeste, nem proibição cega", en: "Betting rules: neither Wild West nor blind ban" },
    tituloCurto: { pt: "Bets: nem faroeste, nem proibição cega", en: "Betting: neither Wild West nor blind ban" },
    gancho: {
      pt: "Como as apostas falharam no Brasil, o que deu certo em seis países e cinco travas de KYC, limite por renda e marketing para proteger famílias.",
      en: "How betting failed in Brazil, what worked in six countries, and five KYC, income-limit and marketing locks to protect families.",
    },
  },
  {
    id: "cartorio-digital",
    href: "/projetos/cartorio-digital/",
    img: "/projetos/img/cartorio-digital.svg",
    cor: "azul",
    tipo: "projeto",
    fase: 3,
    cartola: { pt: "Cartório digital", en: "Digital notary" },
    titulo: { pt: "Passar um imóvel para o seu nome leva 14 etapas. Dá para ser uma.", en: "Putting a property in your name in Brazil takes 14 steps. It could take one." },
    tituloCurto: { pt: "Cartório digital: 14 etapas. Dá para ser uma.", en: "Digital notary: 14 steps. It could be one." },
    gancho: {
      pt: "O Cartório digital mostra para onde vão os 5% do valor do imóvel hoje e como simplificar tudo num balcão só.",
      en: "The Digital Notary Office breaks down where the 5% property transfer cost goes today and how to simplify it into one counter.",
    },
  },
  {
    id: "brasil-responde",
    href: "/projetos/brasil-responde/",
    img: "/projetos/img/brasil-responde.svg",
    cor: "roxo",
    tipo: "projeto",
    fase: 1,
    cartola: { pt: "Brasil Responde", en: "Brazil Answers" },
    titulo: { pt: "Brasil Responde: ouvir quem vive o problema antes de votar a lei", en: "Brazil Answers: hearing from the people who live the problem before voting on the law" },
    tituloCurto: { pt: "Brasil Responde: ouvir quem vive a lei", en: "Brazil Answers: hear who lives the law" },
    gancho: {
      pt: "Questionários pelo gov.br para quem é afetado por uma lei, anônimos ou com depoimento, com amostra sorteada.",
      en: "Questionnaires through gov.br for the people a law affects, anonymous or with a testimony, with a random sample.",
    },
  },
  {
    id: "pena-do-tamanho-do-dano",
    href: "/projetos/pena-do-tamanho-do-dano/",
    img: "/projetos/img/pena-do-tamanho-do-dano.svg",
    cor: "turquesa",
    tipo: "projeto",
    fase: 1,
    cartola: { pt: "Corrupção", en: "Corruption" },
    titulo: { pt: "Cada R$ 690 desviados é o Bolsa Família de uma família por um mês", en: "Every R$ 690 stolen is the Bolsa Família of one family for a month" },
    tituloCurto: { pt: "Corrupção medida em Bolsas Família", en: "Corruption measured in Bolsa Família" },
    gancho: {
      pt: "Uma calculadora de corrupção e uma pena que sobe em degraus, do tamanho do dano causado.",
      en: "A corruption-harm calculator and a stepped sentence scaled to the size of the damage.",
    },
  },
  {
    id: "regulacao-da-cannabis",
    href: "/projetos/regulacao-da-cannabis/",
    img: "/projetos/img/regulacao-da-cannabis.svg",
    cor: "verde",
    tipo: "projeto",
    fase: 1,
    cartola: { pt: "Cannabis", en: "Cannabis" },
    titulo: { pt: "A maconha já tem regra: a do tráfico", en: "Cannabis already has rules: the dealers'" },
    tituloCurto: { pt: "A maconha já tem regra: a do tráfico", en: "Cannabis already has rules: the dealers'" },
    gancho: {
      pt: "Cânhamo para a indústria e clubes para adultos a partir de 21 anos, com produto rastreado e imposto pago.",
      en: "Hemp for industry and clubs for adults aged 21 and over, with tracked products and taxes paid.",
    },
  },
  {
    id: "moradia-que-vira-sua",
    href: "/projetos/moradia-que-vira-sua/",
    img: "/projetos/img/moradia-que-vira-sua.svg",
    cor: "verde",
    tipo: "projeto",
    fase: 1,
    cartola: { pt: "Moradia", en: "Housing" },
    titulo: { pt: "O aluguel que vira a sua casa", en: "The rent that becomes your home" },
    tituloCurto: { pt: "O aluguel que vira a sua casa", en: "The rent that becomes your home" },
    gancho: {
      pt: "Moradia segura perto do ônibus, com jardim e mercado no térreo. Um ano grátis, e parte do aluguel compra o apartamento.",
      en: "Safe housing near the bus, with a garden and a grocery downstairs. One free year, and part of the rent buys the flat.",
    },
  },
  {
    id: "rua-boa",
    href: "/projetos/rua-boa/",
    img: "/projetos/img/rua-boa.svg",
    cor: "coral",
    tipo: "projeto",
    fase: 2,
    cartola: { pt: "Goiânia · Ruas", en: "Goiânia · Streets" },
    titulo: { pt: "Rua boa, gasto menor, conta aberta", en: "Good streets, lower costs, open books" },
    tituloCurto: { pt: "Rua boa, gasto menor, conta aberta", en: "Good streets, lower costs, open books" },
    gancho: {
      pt: "Câmera no caminhão de lixo acha o buraco antes da reclamação. Prazo por tipo de rua e mapa aberto do conserto.",
      en: "A camera on the garbage truck finds the pothole before anyone complains. Deadlines by street type and an open repair map.",
    },
  },
  {
    id: "cidade-esponja",
    href: "/projetos/cidade-esponja/",
    img: "/projetos/img/cidade-esponja.svg",
    cor: "turquesa",
    tipo: "projeto",
    fase: 2,
    cartola: { pt: "Goiânia · Chuva", en: "Goiânia · Floods" },
    titulo: { pt: "Onde Goiânia alaga e o que dá para mudar", en: "Where Goiânia floods and what can change" },
    tituloCurto: { pt: "Onde Goiânia alaga e o que mudar", en: "Where Goiânia floods and what to fix" },
    gancho: {
      pt: "134 pontos de alagamento, quase sempre nos mesmos lugares. O que mudar na lei e na Marginal, com um mapa para buscar o seu CEP.",
      en: "134 flood points, almost always in the same places. What to change in the law and on the Marginal, with a map to search your street.",
    },
  },
  {
    id: "ferramentas",
    href: "/ferramentas/",
    img: "/projetos/img/ferramentas.svg",
    cor: "azul",
    tipo: "ferramenta",
    fase: 4,
    cartola: { pt: "Sites cívicos", en: "Civic sites" },
    titulo: { pt: "Ferramentas que importam: sites cívicos auditados", en: "Tools that matter: audited Brazilian civic tools" },
    tituloCurto: { pt: "Ferramentas cívicas auditadas", en: "Audited Brazilian civic tools" },
    gancho: {
      pt: "Sites e ideias abertas verificadas com data de auditoria, fontes oficiais e selo de código aberto.",
      en: "Verified civic websites and open ideas with audit dates, official sources and an open-source seal.",
    },
  },
  {
    id: "qual-caminho",
    href: "/caminho/",
    img: "/projetos/img/qual-caminho.svg",
    cor: "turquesa",
    tipo: "ferramenta",
    fase: 4,
    cartola: { pt: "Questionário", en: "Quiz" },
    titulo: { pt: "Qual caminho faz sentido pra mim?", en: "Which path makes sense for me?" },
    tituloCurto: { pt: "Qual caminho faz sentido pra mim?", en: "Which path makes sense for me?" },
    gancho: {
      pt: "Sete perguntas para quem quer melhorar o Brasil e não sabe por onde começar, com dados da sua cidade.",
      en: "Seven questions for anyone who wants to improve Brazil and doesn't know where to start, with data from their city.",
    },
  },
  {
    id: "leis-com-mentalidade-de-software",
    href: "/ideias/#leis-com-mentalidade-de-software",
    img: "/projetos/img/leis-com-mentalidade-de-software.svg",
    cor: "roxo",
    tipo: "ideia",
    fase: 1,
    cartola: { pt: "Método", en: "Method" },
    titulo: { pt: "Leis com mentalidade de software", en: "Laws with a software mindset" },
    tituloCurto: { pt: "Leis com mentalidade de software", en: "Laws with a software mindset" },
    gancho: {
      pt: "Ninguém põe um sistema no ar sem saber medir se ele funcionou. Por que com as leis é diferente?",
      en: "Nobody ships software without knowing how to measure whether it worked. Why is it different with laws?",
    },
  },
  {
    id: "canal-do-youtube",
    href: "/ideias/#canal-do-youtube",
    img: "/projetos/img/canal-do-youtube.svg",
    cor: "amarelo",
    tipo: "ideia",
    fase: 2,
    cartola: { pt: "Vídeos", en: "Videos" },
    titulo: { pt: "O Brasil explicado de um jeito simples", en: "Brazil explained simply" },
    tituloCurto: { pt: "O Brasil explicado de um jeito simples", en: "Brazil explained simply" },
    gancho: {
      pt: "Você sabe como nasce uma lei? Vídeos curtos para entender os sistemas que decidem a vida de todo mundo.",
      en: "Do you know how a law is made? Short videos to understand the systems that shape everyone's life.",
    },
  },
];
