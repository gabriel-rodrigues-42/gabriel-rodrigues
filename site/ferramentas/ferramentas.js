// Monta o catálogo de /ferramentas/ e /en/ferramentas/ a partir de catalogo.js.
(function () {
  const en = (document.documentElement.lang || "").toLowerCase().startsWith("en");
  const REPO = "https://github.com/gabriel-rodrigues-42/gabriel-rodrigues";
  const URL_INDICAR = REPO + "/issues/new?template=4-indicar-ferramenta.yml";
  const DIAS_VALIDADE = 180;

  const T = en
    ? {
        todos: "All",
        codigoAberto: "Open Source Seal",
        dadosAbertos: "Open Data Seal",
        seloCodigo: "✓ Verified · Open Source",
        seloDados: "✓ Verified · Open Data",
        primeiroExterno: "1st audited site",
        feitaAqui: "Built here",
        revisaoVencida: "Re-audit due",
        auditadoEm: "Audited on",
        porQueImporta: "Why it matters:",
        oQueFalta: "What is still missing:",
        criador: "Creator:",
        indicadoPor: "Recommended by:",
        fontes: "Official sources:",
        abrirSite: "Open tool ↗",
        verCodigo: "View source code ↗",
        verMetodologia: "Read methodology ↗",
        indicarBotao: "Suggest a tool or idea ↗",
        pegarIdeia: "Build or comment on GitHub ↗",
        dadosPublicos: "Public data needed:",
        vazio: "No tool matches this filter yet. Know a good one? Suggest it on GitHub.",
        criterios: {
          fonte_oficial: "Official public sources linked",
          metodologia: "Public methodology",
          privacidade: "Clean privacy (no ad tracking)",
          sem_partidarismo: "Non-partisan rules",
          codigo_aberto: "Public open-source repository",
        },
      }
    : {
        todos: "Todas",
        codigoAberto: "Selo Código Aberto",
        dadosAbertos: "Selo Dados Abertos",
        seloCodigo: "✓ Verificado · Código Aberto",
        seloDados: "✓ Verificado · Dados Abertos",
        primeiroExterno: "1º site auditado",
        feitaAqui: "Feita por aqui",
        revisaoVencida: "Revisão pendente",
        auditadoEm: "Auditado em",
        porQueImporta: "Por que importa:",
        oQueFalta: "O que ainda falta:",
        criador: "Quem faz:",
        indicadoPor: "Indicado por:",
        fontes: "Fontes oficiais:",
        abrirSite: "Abrir ferramenta ↗",
        verCodigo: "Ver código aberto ↗",
        verMetodologia: "Ver metodologia ↗",
        indicarBotao: "Indicar ferramenta ou ideia ↗",
        pegarIdeia: "Quero construir ou comentar ↗",
        dadosPublicos: "Dados públicos:",
        vazio: "Nenhuma ferramenta encontrada nesse filtro. Conhece uma boa? Indique no GitHub.",
        criterios: {
          fonte_oficial: "Fonte oficial linkada",
          metodologia: "Metodologia pública",
          privacidade: "Privacidade limpa (sem rastreio)",
          sem_partidarismo: "Sem partidarismo",
          codigo_aberto: "Código aberto auditável",
        },
      };

  const esc = (s) =>
    String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const loc = (v) => (typeof v === "string" ? v : v && (en ? v.en : v.pt)) || "";

  function fmtData(iso) {
    if (!iso) return "";
    const [a, m, d] = iso.split("-");
    if (!a || !m || !d) return iso;
    return en ? `${a}-${m}-${d}` : `${d}/${m}/${a}`;
  }

  function venceuAuditoria(iso) {
    if (!iso) return false;
    const ms = Date.now() - new Date(iso + "T00:00:00Z").getTime();
    return ms > DIAS_VALIDADE * 86400000;
  }

  let filtroSelo = "todos";
  let buscaTexto = "";

  function renderLista() {
    const cont = document.getElementById("lista-ferramentas");
    if (!cont) return;
    const lista = window.FERRAMENTAS || [];
    const q = buscaTexto.trim().toLowerCase();

    const filtradas = lista.filter((f) => {
      if (filtroSelo !== "todos" && f.selo !== filtroSelo) return false;
      if (q) {
        const texto = [loc(f.nome), loc(f.resumo), loc(f.por_que_importa), f.criador, f.fontes].join(" ").toLowerCase();
        if (!texto.includes(q)) return false;
      }
      return true;
    });

    if (!filtradas.length) {
      cont.innerHTML = `<div class="vazio"><p>${esc(T.vazio)}</p><a class="botao" target="_blank" rel="noopener" href="${URL_INDICAR}">${esc(T.indicarBotao)}</a></div>`;
      return;
    }

    const ordemCriterios = ["fonte_oficial", "metodologia", "privacidade", "sem_partidarismo", "codigo_aberto"];

    cont.innerHTML = filtradas
      .map((f) => {
        const hrefSite = en && f.url_en ? f.url_en : f.url;
        const externo = /^https?:\/\//.test(hrefSite);
        const seloTexto = f.selo === "codigo-aberto" ? T.seloCodigo : T.seloDados;
        const vencido = venceuAuditoria(f.auditado_em);
        const checks = ordemCriterios
          .map((k) => {
            const ok = Boolean(f.criterios && f.criterios[k]);
            return `<li class="${ok ? "sim" : "nao"}"><span class="marca" aria-hidden="true">${ok ? "✓" : "○"}</span><span>${esc(T.criterios[k])}</span></li>`;
          })
          .join("");

        return `
          <article class="cartao ficha ${f.destaque ? "destaque" : ""}" id="${esc(f.id)}" data-leitura-parte>
            <div class="ficha-topo">
              <div class="selos-linha">
                <span class="selo-auditoria ${esc(f.selo)}">${esc(seloTexto)}</span>
                ${f.destaque ? `<span class="selo-aux estreia">${esc(T.primeiroExterno)}</span>` : ""}
                ${f.feita_aqui ? `<span class="selo-aux">${esc(T.feitaAqui)}</span>` : ""}
                ${f.licenca ? `<span class="selo-aux">${esc(f.licenca)}</span>` : ""}
                ${vencido ? `<span class="selo-aux vencido">${esc(T.revisaoVencida)}</span>` : ""}
              </div>
              <span class="data-auditoria">${esc(T.auditadoEm)} ${esc(fmtData(f.auditado_em))}</span>
            </div>

            <h3 class="ficha-titulo">${esc(loc(f.nome))}</h3>
            <p class="ficha-resumo">${esc(loc(f.resumo))}</p>

            <div class="ficha-bloco importa">
              <strong>${esc(T.porQueImporta)}</strong> ${esc(loc(f.por_que_importa))}
            </div>
            <div class="ficha-bloco falta">
              <strong>${esc(T.oQueFalta)}</strong> ${esc(loc(f.o_que_falta))}
            </div>

            <ul class="checklist" aria-label="${esc(T.auditadoEm)} ${esc(fmtData(f.auditado_em))}">
              ${checks}
            </ul>

            <div class="ficha-meta">
              <span><strong>${esc(T.criador)}</strong> ${esc(f.criador)}</span>
              <span><strong>${esc(T.indicadoPor)}</strong> ${esc(f.indicado_por)}</span>
              <span><strong>${esc(T.fontes)}</strong> ${esc(f.fontes)}</span>
            </div>

            <div class="ficha-acoes">
              <a class="botao" href="${esc(hrefSite)}" ${externo ? 'target="_blank" rel="noopener"' : ""}>${esc(T.abrirSite)}</a>
              ${f.url_codigo ? `<a class="botao secundario" target="_blank" rel="noopener" href="${esc(f.url_codigo)}">${esc(T.verCodigo)}</a>` : ""}
              ${f.url_metodologia ? `<a class="botao secundario" ${/^https?:\/\//.test(f.url_metodologia) ? 'target="_blank" rel="noopener"' : ""} href="${esc(f.url_metodologia)}">${esc(T.verMetodologia)}</a>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderIdeias() {
    const cont = document.getElementById("lista-ideias-abertas");
    if (!cont) return;
    const ideias = window.IDEIAS_FERRAMENTAS || [];
    cont.innerHTML = ideias
      .map((id) => {
        const hrefRef = en && id.link_ref_en ? id.link_ref_en : id.link_ref;
        const ext = hrefRef && /^https?:\/\//.test(hrefRef);
        const issueUrl =
          URL_INDICAR + "&nome=" + encodeURIComponent(loc(id.titulo)) + "&tipo=" + encodeURIComponent("Ideia de ferramenta aberta para construir");
        return `
          <article class="ideia-card" data-leitura-parte>
            <h3>${esc(loc(id.titulo))}</h3>
            <p>${esc(loc(id.descricao))}</p>
            <div class="ideia-dados"><strong>${esc(T.dadosPublicos)}</strong> ${esc(loc(id.dados))}</div>
            <div class="ficha-acoes">
              <a class="botao secundario" target="_blank" rel="noopener" href="${esc(issueUrl)}">${esc(T.pegarIdeia)}</a>
              ${hrefRef ? `<a class="link-seta" href="${esc(hrefRef)}" ${ext ? 'target="_blank" rel="noopener"' : ""}>${esc(loc(id.link_ref_texto))} →</a>` : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function montarControles() {
    const lista = window.FERRAMENTAS || [];
    const nCod = lista.filter((f) => f.selo === "codigo-aberto").length;
    const nDad = lista.filter((f) => f.selo === "dados-abertos").length;
    const filtros = document.getElementById("filtros-selo");
    if (filtros) {
      const botoes = [
        ["todos", `${T.todos} (${lista.length})`],
        ["codigo-aberto", `${T.codigoAberto} (${nCod})`],
        ["dados-abertos", `${T.dadosAbertos} (${nDad})`],
      ];
      filtros.innerHTML = botoes
        .map(([val, label]) => `<button type="button" class="filtro" data-selo="${val}" aria-pressed="${val === filtroSelo}">${esc(label)}</button>`)
        .join("");
      filtros.addEventListener("click", (ev) => {
        const btn = ev.target.closest("button[data-selo]");
        if (!btn) return;
        filtroSelo = btn.dataset.selo;
        filtros.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.selo === filtroSelo)));
        renderLista();
      });
    }

    const inp = document.getElementById("busca-ferramentas");
    if (inp) {
      inp.addEventListener("input", () => {
        buscaTexto = inp.value;
        renderLista();
      });
    }
  }

  montarControles();
  renderLista();
  renderIdeias();
})();
