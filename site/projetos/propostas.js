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
// - fase: em que ponto está. 1 Ideia, 2 Estudo, 3 Proposta, 4 No ar.
// - titulo, gancho: { pt, en }. Gancho curto: no celular aparecem só três linhas.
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
    titulo: { pt: "galera.club: uma plataforma brasileira que já está no ar", en: "galera.club: a Brazilian platform that is already live" },
    gancho: {
      pt: "Uma plataforma brasileira de link na bio, com Pix na página e pedido no WhatsApp, sem taxa por venda.",
      en: "A Brazilian link-in-bio platform, with Pix payments on the page and orders via WhatsApp, with no fee per sale.",
    },
  },
  {
    id: "reindustrializacao",
    href: "/projetos/reindustrializacao/",
    img: "/projetos/img/reindustrializacao.svg",
    cor: "amarelo",
    tipo: "projeto",
    fase: 3,
    titulo: { pt: "Reindustrializar o Brasil com o dinheiro que já existe", en: "Reindustrializing Brazil with money that already exists" },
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
    titulo: { pt: "Desafio Dumont: um carro brasileiro modular", en: "Dumont Challenge: a modular Brazilian car" },
    gancho: {
      pt: "Um desafio aberto para criar um carro simples, fácil de consertar e de personalizar, com oficinas pelo país.",
      en: "An open challenge to build a simple car that is easy to repair and customize, with workshops across the country.",
    },
  },
  {
    id: "sistema-brasil",
    href: "/projetos/sistema-brasil/",
    img: "/projetos/img/sistema-brasil.svg",
    cor: "azul",
    tipo: "projeto",
    fase: 3,
    titulo: { pt: "Sistema Brasil: sistema operacional e loja auditada", en: "Sistema Brasil: Brazilian Linux OS and audited app store" },
    gancho: {
      pt: "Um sistema brasileiro baseado em Linux para escola, trabalho e governo, com loja de aplicativos auditada e IA fiscal sem invenção.",
      en: "A Brazilian Linux operating system for schools, work and government, with an audited app store and rule-checked tax AI.",
    },
  },
  {
    id: "regras-para-bets",
    href: "/projetos/regras-para-bets/",
    img: "/projetos/img/regras-para-bets.svg",
    cor: "amarelo",
    tipo: "projeto",
    fase: 3,
    titulo: { pt: "Bets: nem faroeste, nem proibição cega", en: "Betting rules: neither Wild West nor blind ban" },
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
    titulo: { pt: "Cartório digital: o imóvel no seu nome num balcão só", en: "Digital notary office: your property in your name at one counter" },
    gancho: {
      pt: "Passar um imóvel para o seu nome leva 14 etapas e uns 5% do valor. Para onde vai cada real, e como simplificar.",
      en: "Putting a property in your name takes 14 steps and about 5% of its value. Where each real goes, and how to simplify it.",
    },
  },
  {
    id: "brasil-responde",
    href: "/projetos/brasil-responde/",
    img: "/projetos/img/brasil-responde.svg",
    cor: "roxo",
    tipo: "projeto",
    fase: 1,
    titulo: { pt: "Brasil Responde: ouvir quem vive o problema antes de votar a lei", en: "Brazil Answers: hearing from the people who live the problem before voting on the law" },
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
    titulo: { pt: "Pena do tamanho do dano: corrupção medida em Bolsas Família", en: "A sentence the size of the harm: corruption measured in Bolsa Família payments" },
    gancho: {
      pt: "Cada R$ 690 desviados é o Bolsa Família de uma família por um mês. Uma calculadora e uma pena que sobe em degraus.",
      en: "Every R$ 690 stolen is one family's Bolsa Família for a month. A calculator and a sentence that rises in steps.",
    },
  },
  {
    id: "regulacao-da-cannabis",
    href: "/projetos/regulacao-da-cannabis/",
    img: "/projetos/img/regulacao-da-cannabis.svg",
    cor: "verde",
    tipo: "projeto",
    fase: 1,
    titulo: { pt: "A maconha já tem regra: a do tráfico", en: "Cannabis already has rules: the dealers'" },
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
    titulo: { pt: "O aluguel que vira a sua casa", en: "The rent that becomes your home" },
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
    titulo: { pt: "Rua boa, gasto menor, conta aberta", en: "Good streets, lower costs, open books" },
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
    titulo: { pt: "Onde Goiânia alaga e o que dá para mudar", en: "Where Goiânia floods and what can change" },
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
    titulo: { pt: "Ferramentas que importam: sites cívicos auditados", en: "Tools that matter: audited Brazilian civic tools" },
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
    titulo: { pt: "Qual caminho faz sentido pra mim?", en: "Which path makes sense for me?" },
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
    titulo: { pt: "Leis com mentalidade de software", en: "Laws with a software mindset" },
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
    titulo: { pt: "O Brasil explicado de um jeito simples", en: "Brazil explained simply" },
    gancho: {
      pt: "Você sabe como nasce uma lei? Vídeos curtos para entender os sistemas que decidem a vida de todo mundo.",
      en: "Do you know how a law is made? Short videos to understand the systems that shape everyone's life.",
    },
  },
];
