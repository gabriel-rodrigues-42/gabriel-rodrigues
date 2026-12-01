// Contribuições do público: o que cada pessoa apontou numa proposta, o que mudou e quando.
// Lido por <gr-melhorias> (/design-system/melhorias.js), no fim de cada proposta e no selo
// "Proposta viva" do topo, e pela galeria <gr-propostas>, que mostra a contagem no cartão.
//
// Uma entrada por sugestão, em qualquer ordem (o componente mostra a mais recente primeiro).
// Campos:
// - id: nome único da sugestão. O trecho da página que nasceu dela leva data-contribuicao="<id>"
//   (no <details>, no <p> ou em cada <li>) e ganha a marca "Sugestão do público" (melhorias.js).
// - proposta: o slug de /projetos/<slug>/.
// - data: dia da sugestão, AAAA-MM-DD. aplicada: dia em que a página mudou (só quando status = "aplicada").
// - status: "aplicada" (a página mudou), "estudo" (estou estudando) ou "respondida" (não entrou, e o
//   motivo fica em resposta).
// - autor: nome (só o primeiro nome, como a pessoa se apresenta), o @ público e o link do perfil.
//   credito: true quando a pessoa concordou com o crédito: disse sim, ou curtiu a resposta pública em que
//   o Gabriel avisou que daria o crédito a ela (LGPD: o @ é dado pessoal). Sem isso, a página mostra só o
//   primeiro nome, sem @ e sem link ("Elida, no Threads"). Quem pedir para sair volta a false na hora.
//   Sem nome, mostra "uma pessoa".
// - origem: onde a sugestão foi feita ("Threads", "GitHub", "e-mail"). link: a crítica original, se pública
//   e com crédito; sem crédito, o link não aparece (ele mostraria o @).
// - secao: âncora da parte da página que mudou (ex.: "#renda-informal").
// - pt e en: titulo (o que a pessoa apontou, em uma frase), mudou (o que mudou, ou o que estou estudando)
//   e resposta (só para "respondida").
//
// Nada de nome completo, cidade, contato ou print de perfil aqui. Este arquivo é público.

window.CONTRIBUICOES = [
  {
    id: "moradia-renda-informal",
    proposta: "moradia-que-vira-sua",
    data: "2026-12-01",
    status: "aplicada",
    aplicada: "2026-12-01",
    autor: { nome: "Elida", arroba: "@elidalauris", perfil: "https://www.threads.com/@elidalauris" },
    credito: true,
    origem: "Threads",
    link: "https://www.threads.com/@elidalauris/post/DgabWLNmtHV",
    secao: "#renda-informal",
    pt: {
      titulo: "Como o trabalhador informal comprova a renda para fixar a parcela?",
      mudou: "A página ganhou a parte \"Quem trabalha sem carteira, como prova a renda?\": renda declarada e conferida pelo Cadastro Único, outras provas aceitas, média de 12 meses para quem ganha diferente a cada mês e revisão uma vez por ano.",
    },
    en: {
      titulo: "How does an informal worker prove their income so the payment can be set?",
      mudou: "The page gained the section \"How does someone without a formal job prove their income?\": income declared and checked through the Single Registry, other accepted proof, a 12-month average for people whose income changes every month and a yearly review.",
    },
  },
  {
    id: "fsri-insumos-faixa-2",
    proposta: "reindustrializacao",
    data: "2026-11-30",
    status: "aplicada",
    aplicada: "2026-12-01",
    autor: { nome: "Daniel", arroba: "@danielbetcherdomingues", perfil: "https://www.threads.com/@danielbetcherdomingues" },
    credito: true,
    origem: "Threads",
    link: "https://www.threads.com/@danielbetcherdomingues/post/DgVlK4AnwoZ",
    secao: "#faixas",
    pt: {
      titulo: "A Faixa 2 precisa garantir os insumos de base: ímãs de terras raras, química de base e aço especial.",
      mudou: "A Faixa 2 passou a citar ímãs de terras raras, química de base e aço especial. Projeto de refino mineral agora só vai para a banca com licença ambiental e plano para o rejeito desde o início. Não entrou um piso de porcentagem: a Faixa 2 já ganha o desconto no imposto, e um piso novo apertaria a Faixa 1, que paga os juros.",
    },
    en: {
      titulo: "Tier 2 must secure basic inputs: rare-earth magnets, basic chemicals and special steel.",
      mudou: "Tier 2 now lists rare-earth magnets, basic chemicals and special steel. A mineral refining project now only goes to the panel with an environmental license and a waste plan from the start. No minimum percentage was added: Tier 2 already gets the tax discount, and a new floor would squeeze Tier 1, which pays the interest.",
    },
  },
];
