// Contribuições do público: o que cada pessoa apontou numa proposta, o que mudou e quando.
// É a fonte única do fluxo "proposta viva". Quem lê os dados: <gr-melhorias> (/design-system/melhorias.js),
// na proposta, e a galeria <gr-propostas>, no cartão. Os dois perguntam por window.grContribuicoes (no fim).
//
// Fluxo de uma sugestão nova (passo a passo na vitrine, /design-system/#contribuicoes):
// 1. Chega (Threads, GitHub, e-mail): entra aqui só com data, autor e pt/en.titulo. Fica "Em estudo".
// 2. É avaliada com fonte oficial e ano. Não entra? Escreva pt/en.resposta: fica "Respondida".
// 3. Entra na página: escreva pt/en.mudou, a data em aplicada e marque o trecho no HTML com
//    data-contribuicao="<id>" (um bloco por sugestão). Itens soltos de lista usam data-contribuicao-item="<id>".
// 4. Crédito: credito: true só quando a pessoa concordou (disse sim, ou curtiu a resposta pública que avisou
//    do crédito). LGPD: o @ é dado pessoal. Sem isso, só o primeiro nome, sem @ e sem link. Quem pedir para
//    sair volta a false na hora.
// Nada mais precisa mudar: selo do topo, marca no texto, linha do tempo e contador da galeria vêm daqui.
//
// Campos:
// - id: nome único da sugestão (o mesmo do data-contribuicao).
// - proposta: o slug de /projetos/<slug>/.
// - data: dia da sugestão, AAAA-MM-DD. aplicada: dia em que a página mudou.
// - autor: { nome (só o primeiro), arroba, perfil }. credito: ver o passo 4.
// - origem: onde a sugestão foi feita ("Threads", "GitHub", "e-mail"). link: a crítica original
//   (só aparece com credito: true, porque mostraria o @).
// - pt e en: titulo (o que a pessoa apontou, em uma frase), mudou (o que mudou) e resposta (por que não entrou).
// O status sai sozinho: aplicada (tem a data aplicada), respondida (tem resposta) ou estudo.
//
// Nada de nome completo, cidade, contato ou print de perfil aqui. Este arquivo é público.

window.CONTRIBUICOES = [
  {
    id: "moradia-renda-informal",
    proposta: "moradia-que-vira-sua",
    data: "2026-12-01",
    aplicada: "2026-12-01",
    autor: { nome: "Elida", arroba: "@elidalauris", perfil: "https://www.threads.com/@elidalauris" },
    credito: true,
    origem: "Threads",
    link: "https://www.threads.com/@elidalauris/post/DgabWLNmtHV",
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
    aplicada: "2026-12-01",
    autor: { nome: "Daniel", arroba: "@danielbetcherdomingues", perfil: "https://www.threads.com/@danielbetcherdomingues" },
    credito: true,
    origem: "Threads",
    link: "https://www.threads.com/@danielbetcherdomingues/post/DgVlK4AnwoZ",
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

// Consulta única: as sugestões de uma proposta que têm texto no idioma, a mais recente primeiro.
// Cada uma ganha status, quando (data que vale para a ordem) e pessoa (o crédito já resolvido).
(function () {
  "use strict";
  const preparadas = window.CONTRIBUICOES.map((c) => {
    const status = c.aplicada ? "aplicada" : (c.pt.resposta || (c.en && c.en.resposta)) ? "respondida" : "estudo";
    const autor = c.autor || {};
    const comCredito = c.credito && autor.arroba;
    return Object.assign({}, c, {
      status,
      quando: c.aplicada || c.data,
      pessoa: { nome: comCredito ? autor.arroba : autor.nome || "", perfil: comCredito ? autor.perfil : "", link: comCredito ? c.link : "" },
    });
  }).sort((a, b) => b.quando.localeCompare(a.quando));
  window.grContribuicoes = (slug, lang) => preparadas.filter((c) => c.proposta === slug && c[lang]);
})();
