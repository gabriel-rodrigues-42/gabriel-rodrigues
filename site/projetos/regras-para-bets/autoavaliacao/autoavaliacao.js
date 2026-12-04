/* Questionário PGSI (Problem Gambling Severity Index · Ferris & Wynne, 2001).
   9 perguntas oficiais, escala 0 a 3, total 0 a 27.
   Roda 100% no aparelho: zero cookies, zero localStorage, zero envio para servidor. */

(() => {
  const EN = document.documentElement.lang.toLowerCase().startsWith("en");

  const DATA = EN ? {
    stepLabel: (i, n) => `Question ${i} of ${n}`,
    timeframe: "Past 12 months",
    backBtn: "Previous question",
    privacyHint: "Nothing is stored or sent anywhere.",
    retakeBtn: "Retake test (clears answers)",
    simBtn: "Open Slot Machine X-Ray",
    simHref: "/en/projetos/regras-para-bets/simulador/",
    options: [
      { pts: 0, label: "Never" },
      { pts: 1, label: "Sometimes" },
      { pts: 2, label: "Most of the time" },
      { pts: 3, label: "Almost always" }
    ],
    questions: [
      { tag: "Betting beyond budget", text: "Have you bet more than you could really afford to lose?" },
      { tag: "Needing higher stakes", text: "Have you needed to gamble with larger amounts of money to get the same feeling of excitement?" },
      { tag: "Chasing losses", text: "Have you gone back on another day to try to win back the money you lost?" },
      { tag: "Borrowing or selling items", text: "Have you borrowed money or sold anything to gamble?" },
      { tag: "Sensing a problem", text: "Have you felt that you might have a problem with gambling?" },
      { tag: "Criticism from others", text: "Have people criticized your betting or told you that you had a gambling problem, whether or not you thought it was true?" },
      { tag: "Feelings of guilt", text: "Have you felt guilty about the way you gamble or what happens when you gamble?" },
      { tag: "Stress or health impact", text: "Has gambling caused you any health problems, including stress or anxiety?" },
      { tag: "Household financial strain", text: "Has your gambling caused any financial problems for you or your household?" }
    ],
    gaugeLabels: ["0 · Non-problem", "1–2 · Low", "3–7 · Moderate", "8–27 · Problem"],
    yourScorePin: (s) => `You: ${s}`,
    signalsTitle: "Patterns flagged in your answers",
    signalsNone: "None of the 9 risk behaviors were reported over the past 12 months.",
    actionsTitle: "Recommended friction steps",
    supportTitle: "Free, confidential support",
    disclaimer: "Screening tool only, not a clinical diagnosis. If you are worried about your gambling or someone close to you, speak with a healthcare professional or a confidential helpline.",
    tiers: [
      {
        cls: "faixa-0", boxCls: "limpo", label: "Non-problem (0)",
        summary: "Your score is 0 out of 27. You did not report gambling-related harm patterns over the past 12 months.",
        actions: [
          "If you ever bet, decide a hard entertainment budget before starting and never use money meant for bills.",
          "Avoid 24/7 mobile slots and autoplay, which are engineered to speed up losses.",
          "Explore the Slot Machine X-Ray to see how near-misses and fake win celebrations work."
        ],
        support: [
          { name: "Brazil SUS / CAPS (136)", desc: "Free public mental-health network if you ever need guidance for yourself or a relative." },
          { name: "GamCare (UK · 0808 8020 133)", desc: "Free 24/7 information and self-help guides." }
        ]
      },
      {
        cls: "faixa-1", boxCls: "", label: "Low risk (1–2)",
        summary: "Your score is between 1 and 2 out of 27. Early warning signs appeared occasionally, with low current harm, making this the best moment to add protective friction.",
        actions: [
          "Set a strict monthly spending cap across all accounts before your next session.",
          "Never go back to chase a loss and turn off promotional notifications or SMS.",
          "Review the Slot Machine X-Ray to strip away the illusion of control."
        ],
        support: [
          { name: "Brazil SUS / CAPS (dial 136)", desc: "Free public preventive counseling at Basic Health Units (UBS) and CAPS." },
          { name: "Jogadores Anônimos Brasil", desc: "Free, anonymous peer meetings in person and online." },
          { name: "GamCare (0808 8020 133) · US 1-800-GAMBLER", desc: "Free confidential chat and helpline." }
        ]
      },
      {
        cls: "faixa-2", boxCls: "alerta", label: "Moderate risk (3–7)",
        summary: "Your score is between 3 and 7 out of 27. Gambling is starting to cause negative financial or emotional consequences. Adding hard barriers now prevents escalation.",
        actions: [
          "Activate a cooling-off pause or national self-exclusion (gov.br/autoexclusaoapostas in Brazil; GAMSTOP in the UK).",
          "Remove betting apps from your phone and ask your bank to block gambling transactions.",
          "Talk openly with a trusted friend or family member so you are not dealing with this alone."
        ],
        support: [
          { name: "SUS / CAPS (dial 136) · PRO-AMJO (USP)", desc: "Free specialized clinical care in Brazil for gambling disorder." },
          { name: "Jogadores Anônimos Brasil", desc: "Free, confidential mutual-support meetings." },
          { name: "GamCare (UK 0808 8020 133) · Gordon Moody", desc: "Free confidential counseling and residential support pathways." },
          { name: "CVV (Brazil · dial 188)", desc: "Free 24/7 confidential emotional support." }
        ]
      },
      {
        cls: "faixa-3", boxCls: "urgente", label: "High risk · Problem gambling (8–27)",
        summary: "Your score is 8 or higher out of 27. This indicates significant gambling-related harm and a possible loss of control. Reaching out for help is a practical step, not a moral failure.",
        actions: [
          "Trigger indefinite national self-exclusion today (gov.br/autoexclusaoapostas in Brazil; GAMSTOP in the UK; Spelpaus in Sweden).",
          "Put immediate bank blocks on betting transfers and ask someone you trust to help oversee essential bills.",
          "Do not try to win back losses: the math guarantees further losses over time.",
          "If debts are piling up in Brazil, seek Procon or the Public Defender under the Over-Indebtedness Law (Law 14.181/2021)."
        ],
        support: [
          { name: "SUS / CAPS (dial 136) · PRO-AMJO / IPq-HC-FMUSP", desc: "Free medical and psychological treatment for gambling disorder in Brazil." },
          { name: "CVV (dial 188 · 24/7)", desc: "Free, confidential emotional support anytime if anxiety or distress feels overwhelming." },
          { name: "Jogadores Anônimos Brasil", desc: "Free anonymous support groups across Brazil and online." },
          { name: "GamCare (0808 8020 133) · Gordon Moody · 1-800-GAMBLER", desc: "Free international confidential treatment and crisis lines." }
        ]
      }
    ]
  } : {
    stepLabel: (i, n) => `Pergunta ${i} de ${n}`,
    timeframe: "Nos últimos 12 meses",
    backBtn: "Pergunta anterior",
    privacyHint: "Nada é gravado nem enviado para nenhum servidor.",
    retakeBtn: "Refazer teste (limpar respostas)",
    simBtn: "Abrir o Raio-X do Caça-Níquel",
    simHref: "/projetos/regras-para-bets/simulador/",
    options: [
      { pts: 0, label: "Nunca" },
      { pts: 1, label: "Às vezes" },
      { pts: 2, label: "Na maioria das vezes" },
      { pts: 3, label: "Quase sempre" }
    ],
    questions: [
      { tag: "Apostar além do orçamento", text: "Você apostou mais dinheiro do que realmente podia perder?" },
      { tag: "Aumentar valores pela emoção", text: "Você precisou apostar quantias maiores de dinheiro para sentir a mesma emoção?" },
      { tag: "Perseguir perdas", text: "Você voltou a apostar em outro dia para tentar recuperar o dinheiro que perdeu?" },
      { tag: "Pedir emprestado ou vender bens", text: "Você pediu dinheiro emprestado ou vendeu alguma coisa para poder apostar?" },
      { tag: "Percepção de problema", text: "Você sentiu que poderia estar com um problema relacionado a apostas?" },
      { tag: "Críticas de outras pessoas", text: "Alguém criticou suas apostas ou disse que você tinha um problema com jogo, mesmo que você não concordasse?" },
      { tag: "Sentimento de culpa", text: "Você sentiu culpa pela forma como aposta ou pelo que acontece quando você aposta?" },
      { tag: "Estresse ou impacto na saúde", text: "As apostas causaram algum problema de saúde em você, incluindo estresse ou ansiedade?" },
      { tag: "Impacto financeiro em casa", text: "Suas apostas causaram problemas financeiros para você ou para a sua família?" }
    ],
    gaugeLabels: ["0 · Sem risco", "1–2 · Baixo", "3–7 · Moderado", "8–27 · Risco alto"],
    yourScorePin: (s) => `Você: ${s}`,
    signalsTitle: "Padrões que apareceram nas suas respostas",
    signalsNone: "Nenhum dos 9 sinais de risco apareceu nos últimos 12 meses.",
    actionsTitle: "Passos práticos de proteção agora",
    supportTitle: "Apoio gratuito e sigiloso",
    disclaimer: "Esta é uma ferramenta de triagem educativa validada internacionalmente, não um diagnóstico médico. Se as apostas estão pesando na sua vida ou na de alguém próximo, procure acolhimento profissional gratuito.",
    tiers: [
      {
        cls: "faixa-0", boxCls: "limpo", label: "Sem risco detectado (0)",
        summary: "Sua pontuação foi 0 de 27. Você não relatou sinais de prejuízo ligado a apostas nos últimos 12 meses.",
        actions: [
          "Se decidir apostar, defina um teto fixo de lazer antes de começar e nunca encoste em dinheiro de contas da casa.",
          "Passe longe de caça-níqueis de celular 24h e giro automático, desenhados para acelerar perdas.",
          "Teste o Raio-X do Caça-Níquel para reconhecer de longe os truques de quase-ganho e falsa comemoração."
        ],
        support: [
          { name: "Ouvidoria do SUS (disque 136)", desc: "Informação gratuita sobre a rede pública de saúde mental (UBS e CAPS) caso você ou um familiar precise." },
          { name: "CVV (disque 188)", desc: "Apoio emocional gratuito e sigiloso, 24 horas por dia." }
        ]
      },
      {
        cls: "faixa-1", boxCls: "", label: "Baixo risco (1–2)",
        summary: "Sua pontuação ficou entre 1 e 2 de 27. Apareceram sinais pontuais, ainda sem dano grave: é a melhor hora para colocar travas simples antes que vire hábito.",
        actions: [
          "Defina um limite mensal pequeno antes de entrar e nunca aumente no meio da semana.",
          "Desative notificações, SMS e mensagens promocionais de casas de apostas.",
          "Nunca volte no dia seguinte para tentar recuperar uma perda."
        ],
        support: [
          { name: "SUS · UBS e CAPS (disque 136)", desc: "Acolhimento gratuito em saúde mental na rede pública do seu município." },
          { name: "Jogadores Anônimos do Brasil", desc: "Reuniões gratuitas e anônimas (presenciais e online) sem mensalidade." },
          { name: "CVV (disque 188)", desc: "Escuta gratuita e sigilosa 24h." }
        ]
      },
      {
        cls: "faixa-2", boxCls: "alerta", label: "Risco moderado (3–7)",
        summary: "Sua pontuação ficou entre 3 e 7 de 27. As apostas já começam a gerar impacto financeiro ou emocional. Colocar barreiras concretas agora evita que o quadro se agrave.",
        actions: [
          "Faça uma pausa imediata ou solicite a autoexclusão centralizada pelo gov.br (gov.br/autoexclusaoapostas).",
          "Apague aplicativos de aposta do celular e peça ao seu banco o bloqueio de transferências para sites de jogo.",
          "Converse com alguém de confiança da família ou um amigo próximo para não carregar isso sozinho."
        ],
        support: [
          { name: "SUS / CAPS (disque 136)", desc: "Atendimento psicológico e psiquiátrico gratuito pelo SUS no seu município." },
          { name: "PRO-AMJO (IPq · HC-FMUSP)", desc: "Programa ambulatorial público de referência nacional em tratamento do transtorno do jogo." },
          { name: "Jogadores Anônimos do Brasil", desc: "Grupos gratuitos e sigilosos de apoio mútuo em todo o país e online." },
          { name: "CVV (disque 188 · 24h)", desc: "Apoio emocional gratuito se a ansiedade ou a culpa estiverem pesando." }
        ]
      },
      {
        cls: "faixa-3", boxCls: "urgente", label: "Risco alto · Jogo problemático (8–27)",
        summary: "Sua pontuação foi 8 ou mais de 27. Isso aponta prejuízo relevante e possível perda de controle sobre as apostas. Pedir ajuda é uma decisão prática de proteção, não motivo de vergonha.",
        actions: [
          "Solicite hoje a autoexclusão por tempo indeterminado no gov.br (gov.br/autoexclusaoapostas) e apague os aplicativos.",
          "Bloqueie cartões e transferências para jogos junto ao banco e peça a alguém de confiança para ajudar a proteger o dinheiro das contas essenciais.",
          "Não tente recuperar o prejuízo apostando mais: a matemática da máquina garante perdas maiores com o tempo.",
          "Se houver dívidas acumuladas, procure o Procon ou a Defensoria Pública com base na Lei do Superendividamento (Lei 14.181/2021)."
        ],
        support: [
          { name: "SUS / CAPS e UBS (disque 136)", desc: "Porta de entrada gratuita do SUS para tratamento contínuo do transtorno do jogo." },
          { name: "PRO-AMJO (IPq · HC-FMUSP)", desc: "Ambulatório público pioneiro em pesquisa e tratamento gratuito do jogo patológico." },
          { name: "CVV (disque 188 · 24h gratuito)", desc: "Atendimento emocional imediato e sigiloso a qualquer hora do dia ou da noite." },
          { name: "Jogadores Anônimos do Brasil", desc: "Reuniões diárias gratuitas e anônimas (presenciais e online)." }
        ]
      }
    ]
  };

  const app = document.getElementById("pgsi-app");
  if (!app) return;

  let step = 0;
  let answers = new Array(DATA.questions.length).fill(null);

  function getTier(score) {
    if (score === 0) return DATA.tiers[0];
    if (score <= 2) return DATA.tiers[1];
    if (score <= 7) return DATA.tiers[2];
    return DATA.tiers[3];
  }

  function renderQuestion() {
    const total = DATA.questions.length;
    const q = DATA.questions[step];
    const pct = Math.round((step / total) * 100);
    app.textContent = "";

    const topo = document.createElement("div");
    topo.className = "pgsi-topo";
    const cont = document.createElement("span");
    cont.className = "pgsi-contador";
    cont.textContent = DATA.stepLabel(step + 1, total);
    const prazo = document.createElement("span");
    prazo.className = "pgsi-prazo";
    prazo.textContent = DATA.timeframe;
    topo.append(cont, prazo);

    const barra = document.createElement("div");
    barra.className = "barra-progresso";
    barra.setAttribute("role", "progressbar");
    barra.setAttribute("aria-valuemin", "0");
    barra.setAttribute("aria-valuemax", String(total));
    barra.setAttribute("aria-valuenow", String(step));
    const fill = document.createElement("div");
    fill.className = "barra-preenchida";
    fill.style.width = `${pct}%`;
    barra.appendChild(fill);

    const h2 = document.createElement("h2");
    h2.className = "pgsi-pergunta";
    h2.textContent = q.text;

    const lista = document.createElement("div");
    lista.className = "opcoes-lista";
    lista.setAttribute("role", "group");
    lista.setAttribute("aria-label", q.text);

    DATA.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opcao-btn";
      btn.setAttribute("aria-pressed", String(answers[step] === opt.pts));
      const pts = document.createElement("span");
      pts.className = "opcao-pts";
      pts.textContent = String(opt.pts);
      const lbl = document.createElement("span");
      lbl.className = "opcao-rotulo";
      lbl.textContent = opt.label;
      btn.append(pts, lbl);
      btn.addEventListener("click", () => {
        answers[step] = opt.pts;
        if (step < total - 1) {
          step += 1;
          renderQuestion();
        } else {
          renderResult();
        }
      });
      lista.appendChild(btn);
    });

    const rodape = document.createElement("div");
    rodape.className = "pgsi-rodape";
    const back = document.createElement("button");
    back.type = "button";
    back.className = "btn-voltar-q";
    back.textContent = DATA.backBtn;
    back.disabled = step === 0;
    back.addEventListener("click", () => {
      if (step > 0) {
        step -= 1;
        renderQuestion();
      }
    });
    const dica = document.createElement("span");
    dica.className = "dica-privacidade";
    dica.textContent = DATA.privacyHint;
    rodape.append(back, dica);

    app.append(topo, barra, h2, lista, rodape);
  }

  function renderResult() {
    const score = answers.reduce((acc, v) => acc + (v || 0), 0);
    const tier = getTier(score);
    app.textContent = "";

    // Barra cheia 100%
    const barra = document.createElement("div");
    barra.className = "barra-progresso";
    const fill = document.createElement("div");
    fill.className = "barra-preenchida";
    fill.style.width = "100%";
    barra.appendChild(fill);

    // Cabeçalho do resultado
    const cab = document.createElement("div");
    cab.className = "resultado-cabeca";
    const pBloco = document.createElement("div");
    pBloco.className = "pontuacao-bloco";
    const pNum = document.createElement("span");
    pNum.className = "pontuacao-num";
    pNum.id = "pgsi-score";
    pNum.textContent = String(score);
    const pMax = document.createElement("span");
    pMax.className = "pontuacao-max";
    pMax.textContent = "/ 27";
    pBloco.append(pNum, pMax);

    const badge = document.createElement("span");
    badge.className = "faixa-badge " + tier.cls;
    badge.id = "pgsi-faixa";
    badge.textContent = tier.label;
    cab.append(pBloco, badge);

    // Medidor visual proporcional (0..27)
    const medWrap = document.createElement("div");
    medWrap.className = "medidor-wrap";
    const medBar = document.createElement("div");
    medBar.className = "medidor-barra";
    ["s0", "s1", "s2", "s3"].forEach((s) => {
      const seg = document.createElement("div");
      seg.className = "medidor-seg " + s;
      medBar.appendChild(seg);
    });
    const pinLine = document.createElement("div");
    pinLine.className = "medidor-marcador-linha";
    const pin = document.createElement("span");
    pin.className = "medidor-pino";
    const pinPct = Math.min(96, Math.max(4, (score / 27) * 100));
    pin.style.left = `${pinPct}%`;
    pin.textContent = `▲ ${DATA.yourScorePin(score)}`;
    pinLine.appendChild(pin);

    const leg = document.createElement("div");
    leg.className = "medidor-legendas";
    DATA.gaugeLabels.forEach((l) => {
      const sp = document.createElement("span");
      sp.textContent = l;
      leg.appendChild(sp);
    });
    medWrap.append(medBar, pinLine, leg);

    // Resumo empático
    const resBox = document.createElement("div");
    resBox.className = "resultado-resumo " + tier.boxCls;
    const resP = document.createElement("p");
    resP.textContent = tier.summary;
    resBox.appendChild(resP);

    // Mapa dos padrões que pontuaram
    const sinBloco = document.createElement("div");
    sinBloco.className = "sinais-bloco";
    const sinH = document.createElement("h3");
    sinH.textContent = DATA.signalsTitle;
    sinBloco.appendChild(sinH);

    const flagged = DATA.questions
      .map((q, i) => ({ tag: q.tag, pts: answers[i] || 0 }))
      .filter((x) => x.pts > 0)
      .sort((a, b) => b.pts - a.pts);

    if (flagged.length === 0) {
      const pNone = document.createElement("p");
      pNone.textContent = DATA.signalsNone;
      sinBloco.appendChild(pNone);
    } else {
      const ul = document.createElement("ul");
      ul.className = "sinais-lista";
      flagged.forEach((f) => {
        const li = document.createElement("li");
        const sTag = document.createElement("span");
        sTag.textContent = f.tag;
        const sPill = document.createElement("span");
        sPill.className = "sinal-pill" + (f.pts >= 2 ? " alto" : "");
        sPill.textContent = `${DATA.options[f.pts].label} (+${f.pts})`;
        li.append(sTag, sPill);
        ul.appendChild(li);
      });
      sinBloco.appendChild(ul);
    }

    // Duas caixas: Fricção imediata + Ponte para apoio
    const duas = document.createElement("div");
    duas.className = "duas-caixas";

    const cAcao = document.createElement("div");
    cAcao.className = "caixa-acao";
    const hAcao = document.createElement("h3");
    hAcao.textContent = DATA.actionsTitle;
    const ulAcao = document.createElement("ul");
    tier.actions.forEach((txt) => {
      const li = document.createElement("li");
      li.textContent = txt;
      ulAcao.appendChild(li);
    });
    cAcao.append(hAcao, ulAcao);

    const cApoio = document.createElement("div");
    cApoio.className = "caixa-apoio";
    const hApoio = document.createElement("h3");
    hApoio.textContent = DATA.supportTitle;
    const ulApoio = document.createElement("ul");
    tier.support.forEach((s) => {
      const li = document.createElement("li");
      const st = document.createElement("strong");
      st.textContent = s.name + ": ";
      li.append(st, document.createTextNode(s.desc));
      ulApoio.appendChild(li);
    });
    cApoio.append(hApoio, ulApoio);
    duas.append(cAcao, cApoio);

    const disc = document.createElement("p");
    disc.className = "nota-nao-diagnostico";
    disc.textContent = DATA.disclaimer;

    const acoes = document.createElement("div");
    acoes.className = "resultado-acoes";
    const btnRetake = document.createElement("button");
    btnRetake.type = "button";
    btnRetake.className = "botao secundario";
    btnRetake.id = "btn-refazer";
    btnRetake.textContent = DATA.retakeBtn;
    btnRetake.addEventListener("click", () => {
      answers = new Array(DATA.questions.length).fill(null);
      step = 0;
      renderQuestion();
    });
    const btnSim = document.createElement("a");
    btnSim.className = "botao";
    btnSim.href = DATA.simHref;
    btnSim.textContent = DATA.simBtn;
    acoes.append(btnRetake, btnSim);

    app.append(barra, cab, medWrap, resBox, sinBloco, duas, disc, acoes);
  }

  renderQuestion();
})();
