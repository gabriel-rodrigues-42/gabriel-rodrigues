// Roteiro guiado interativo em 4 passos no mapa da cidade esponja (PT e EN).
// Respeita prefers-reduced-motion e não interfere na busca por CEP.
(() => {
  const EN = document.documentElement.lang.startsWith("en");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const reduzido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const T = EN ? {
    etapasAria: "Tour steps",
    fecharAria: "Close guided tour",
    fechar: "Close ✕",
    anterior: "← Previous",
    proximo: "Next step →",
    finalizar: "See what I propose for Brazil ↓",
  } : {
    etapasAria: "Etapas do roteiro",
    fecharAria: "Fechar roteiro guiado",
    fechar: "Fechar ✕",
    anterior: "← Anterior",
    proximo: "Próximo passo →",
    finalizar: "Ver o que proponho para o Brasil ↓",
  };

  const PASSOS = [
    {
      id: "impacto",
      etapa: EN ? "Step 1 of 4 · The problem in numbers" : "Passo 1 de 4 · O problema em números",
      titulo: EN ? "81,000 people live within 500 m of points that have flooded" : "81 mil pessoas moram a até 500 m dos pontos que já alagaram",
      texto: EN
        ? "Goiânia jumped from 20 flood points in 2010 to 134 in 2025. We crossed the 21 publicly documented points with the 2022 Census (IBGE) and CNES: 81,200 residents, 46 health units and 18 schools nearby."
        : "Goiânia saltou de 20 pontos de alagamento em 2010 para 134 em 2025. Cruzamos os 21 pontos com fonte pública com o Censo 2022 (IBGE) e o CNES: são 81.200 moradores, 46 unidades de saúde e 18 escolas no entorno.",
      camadas: { pontos: true, risco: true, agua: true, exposicao: true, analise: false },
      acao: (OA) => {
        OA.marcar(null);
        OA.fichaInicio();
        OA.map.easeTo({ center: [-49.265, -16.685], zoom: 11.4, duration: reduzido() ? 0 : 900 });
      },
      alvo: "#bloco-mapa",
    },
    {
      id: "marginal",
      etapa: EN ? "Step 2 of 4 · Critical point" : "Passo 2 de 4 · Ponto crítico",
      titulo: EN ? "Marginal Botafogo: 2 deaths, 25 to 35 mm close the road" : "Marginal Botafogo: 2 mortes, 25 a 35 mm fecham a pista",
      texto: EN
        ? "Here is the card for the Marginal at the Jamel Cecílio viaduct: storm history, 6,620 residents nearby, the R$ 400 million official plan, and options compared with cities that opened up their streams."
        : "Abrimos a ficha real da Marginal no viaduto Jamel Cecílio: histórico de temporais, 6.620 moradores no entorno, o plano oficial de R$ 400 milhões e alternativas comparadas com cidades que abriram seus córregos.",
      camadas: { pontos: true, risco: true, agua: true, exposicao: true, analise: false },
      acao: (OA) => {
        OA.abrir("marginal-jamel", true);
        OA.map.easeTo({ center: OA.posicao("marginal-jamel") || [-49.247, -16.696], zoom: 13.8, duration: reduzido() ? 0 : 950 });
      },
      alvo: "#bloco-mapa",
    },
    {
      id: "validacao",
      etapa: EN ? "Step 3 of 4 · What did not work" : "Passo 3 de 4 · O que não funcionou",
      titulo: EN ? "Why a 30 m satellite misses where streets flood" : "Por que o satélite de 30 m não acerta onde a rua alaga",
      texto: EN
        ? "We turn on the blue low-ground layer (Copernicus GLO-30). We tested it and FABDEM against the 21 real points: only 1 fell inside. Street runoff depends on storm drains and culverts — which is why opening the 12 cm LiDAR and Civil Defense coordinates matters."
        : "Ligamos agora a camada azul de terreno baixo (Copernicus GLO-30). Testamos esse modelo e o FABDEM contra os 21 pontos reais: só 1 caiu dentro da mancha. Enxurrada urbana depende de bueiro e galeria — por isso abrir o LiDAR de 12 cm e as coordenadas da Defesa Civil é insubstituível.",
      camadas: { pontos: true, risco: true, agua: true, exposicao: false, analise: true },
      acao: (OA) => {
        OA.marcar(null);
        OA.map.easeTo({ center: [-49.262, -16.695], zoom: 12.1, duration: reduzido() ? 0 : 950 });
      },
      alvo: "#bloco-mapa",
    },
    {
      id: "simulador",
      etapa: EN ? "Step 4 of 4 · Simulator and Brazil scale" : "Passo 4 de 4 · Simulador e escala Brasil",
      titulo: EN ? "Make it rain on the Marginal and compare with the pilot park" : "Faça chover na Marginal e compare com o parque-piloto",
      texto: EN
        ? "Below the map, the simulator tests 45 mm of rain in one hour across Today, Official plan + pilot park (inspired by Seoul, Singapore and Copenhagen) and Elevated road. The same data pipeline already ran on Anápolis and Porto Alegre."
        : "Abaixo do mapa, o simulador testa 45 mm de chuva em uma hora nos cenários Hoje, Plano oficial + parque-piloto (inspirado em Seul, Cingapura e Copenhague) e Pista elevada. O mesmo pipeline de dados já rodou em Anápolis e Porto Alegre.",
      camadas: { pontos: true, risco: true, agua: true, exposicao: false, analise: false },
      acao: () => {
        const btnHoje = document.querySelector('[data-cenario="hoje"]');
        if (btnHoje) btnHoje.click();
        const faixa = document.getElementById("chuva");
        if (faixa) {
          faixa.value = "45";
          faixa.dispatchEvent(new Event("input", { bubbles: true }));
        }
      },
      alvo: "#cenarios",
    },
  ];

  function definirCamadas(desejado) {
    for (const [camada, ligar] of Object.entries(desejado)) {
      const b = document.querySelector(`[data-camada="${camada}"]`);
      if (!b || b.hidden) continue;
      const atual = b.getAttribute("aria-pressed") === "true";
      if (atual !== ligar) b.click();
    }
  }

  let indice = -1;
  const painel = document.getElementById("tour-painel");
  const btnAbrir = document.getElementById("abrir-tour");

  function renderizar() {
    if (!painel) return;
    if (indice < 0) {
      painel.hidden = true;
      btnAbrir?.setAttribute("aria-expanded", "false");
      return;
    }
    const p = PASSOS[indice];
    painel.hidden = false;
    btnAbrir?.setAttribute("aria-expanded", "true");
    painel.innerHTML = `
      <div class="tour-topo">
        <span class="tour-etapa">${esc(p.etapa)}</span>
        <div class="tour-pontos" role="tablist" aria-label="${esc(T.etapasAria)}">
          ${PASSOS.map((x, i) => `<button type="button" class="tour-ponto" data-tour-ir="${i}" aria-label="${esc(x.etapa)}" aria-current="${i === indice ? "step" : "false"}">${i + 1}</button>`).join("")}
        </div>
        <button type="button" class="tour-fechar" data-tour-fechar aria-label="${esc(T.fecharAria)}">${T.fechar}</button>
      </div>
      <h3 class="tour-titulo">${esc(p.titulo)}</h3>
      <p class="tour-texto">${esc(p.texto)}</p>
      <div class="tour-acoes">
        <button type="button" class="botao secundario" data-tour-ant ${indice === 0 ? "disabled" : ""}>${T.anterior}</button>
        ${indice < PASSOS.length - 1
          ? `<button type="button" class="botao" data-tour-prox>${T.proximo}</button>`
          : `<a class="botao" href="#brasil" data-tour-fechar>${T.finalizar}</a>`}
      </div>`;

    painel.querySelectorAll("[data-tour-fechar]").forEach((el) => el.addEventListener("click", () => { indice = -1; renderizar(); }));
    painel.querySelector("[data-tour-ant]")?.addEventListener("click", () => irPara(indice - 1));
    painel.querySelector("[data-tour-prox]")?.addEventListener("click", () => irPara(indice + 1));
    painel.querySelectorAll("[data-tour-ir]").forEach((b) => b.addEventListener("click", () => irPara(Number(b.dataset.tourIr))));
  }

  function irPara(n) {
    if (n < 0 || n >= PASSOS.length) return;
    indice = n;
    const p = PASSOS[indice];
    renderizar();
    definirCamadas(p.camadas);
    if (window.ondeAlaga) p.acao(window.ondeAlaga);
    const destino = document.querySelector(p.alvo);
    if (destino) {
      destino.scrollIntoView({ behavior: reduzido() ? "auto" : "smooth", block: "start" });
    }
  }

  btnAbrir?.addEventListener("click", () => {
    if (indice >= 0) { indice = -1; renderizar(); }
    else irPara(0);
  });

  window.ondeAlagaTour = { irPara, fechar: () => { indice = -1; renderizar(); }, passos: PASSOS };

  // ---------- Faixas horizontais de pílulas no celular (gradiente + setas ‹/›) ----------
  const ROLAR_ESQ = EN ? "Scroll options left" : "Rolar opções para a esquerda";
  const ROLAR_DIR = EN ? "Scroll options right" : "Rolar opções para a direita";
  const SVG_ESQ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  const SVG_DIR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  function prepararFaixa(faixa) {
    const trilha = faixa.querySelector(":scope > .chips");
    if (!trilha || faixa.dataset.faixaPronta) return;
    faixa.dataset.faixaPronta = "1";

    const btnEsq = document.createElement("button");
    btnEsq.type = "button";
    btnEsq.className = "faixa-seta esq";
    btnEsq.setAttribute("aria-label", ROLAR_ESQ);
    btnEsq.innerHTML = `<span>${SVG_ESQ}</span>`;
    btnEsq.hidden = true;

    const btnDir = document.createElement("button");
    btnDir.type = "button";
    btnDir.className = "faixa-seta dir";
    btnDir.setAttribute("aria-label", ROLAR_DIR);
    btnDir.innerHTML = `<span>${SVG_DIR}</span>`;
    btnDir.hidden = true;

    faixa.append(btnEsq, btnDir);

    const atualizar = () => {
      const sobra = trilha.scrollWidth - trilha.clientWidth;
      const rolavel = sobra > 4;
      faixa.toggleAttribute("data-rolavel", rolavel);
      btnEsq.hidden = !rolavel || trilha.scrollLeft <= 2;
      btnDir.hidden = !rolavel || trilha.scrollLeft >= sobra - 2;
    };

    const rolar = (dir) => {
      const passo = Math.max(160, Math.round(trilha.clientWidth * 0.68));
      trilha.scrollBy({ left: dir * passo, behavior: reduzido() ? "auto" : "smooth" });
    };

    btnEsq.addEventListener("click", () => rolar(-1));
    btnDir.addEventListener("click", () => rolar(1));
    trilha.addEventListener("scroll", atualizar, { passive: true });
    trilha.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip && faixa.hasAttribute("data-rolavel")) {
        chip.scrollIntoView({ inline: "nearest", block: "nearest", behavior: reduzido() ? "auto" : "smooth" });
      }
    });

    if (window.ResizeObserver) new ResizeObserver(atualizar).observe(trilha);
    if (window.MutationObserver) new MutationObserver(atualizar).observe(trilha, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    window.addEventListener("resize", atualizar, { passive: true });
    faixa._atualizarFaixa = atualizar;
    requestAnimationFrame(atualizar);
  }

  function ligarFaixas() {
    document.querySelectorAll(".faixa-chips").forEach((faixa) => {
      prepararFaixa(faixa);
      faixa._atualizarFaixa?.();
    });
  }

  window.ondeAlagaFaixas = ligarFaixas;
  ligarFaixas();
})();
