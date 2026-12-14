// Galeria de propostas: cartões no estilo "seleção de fase" de videogame, com miniatura, selo,
// status (no ar ou em construção) e um medidor de fase. Usada na página inicial e em /projetos/.
//
// Uso, no <head> (sem defer), depois de tokens.css e componentes.css:
//   <link rel="stylesheet" href="/design-system/galeria.css">
//   <script src="/projetos/propostas.js"></script>
//   <script src="/projetos/contribuicoes.js" defer></script>   (opcional: mostra as sugestões do público no cartão)
//   <script src="/design-system/galeria.js"></script>
// e no corpo: <gr-propostas></gr-propostas>
// Se a página carregar /ideias/ideias.js (ou ideias-en.js), as ideias que ainda não estão em
// propostas.js entram no fim da galeria. Os textos seguem o lang da página (pt ou en).
//
// Dois modos de visualização (teste A/B 50/50 na primeira visita, salvo em localStorage e
// trocável pelo botão Grade / Lista ou por ?ver=grade|lista):
// - grade: cartões compactos em grade (título curto e direto no celular, sem gancho cortado).
// - lista: lista editorial em 1 coluna com miniatura 5:4 sem distorção e resumo completo.
//
// Com o atributo ordem="apoios" (em /projetos/), a galeria busca em /api/propostas quantos apoios
// cada proposta tem (o polegar de <gr-apoiar>, apoiar.js) e mostra primeiro as mais apoiadas.
// Empate fica na ordem de propostas.js. Aparece um seletor para voltar à ordem "Em destaque"
// (no começo da galeria, ou no elemento indicado em seletor="#id").
// O número só aparece no cartão a partir de 10 apoios. Teste com números de exemplo: ?apoio=demo.

(function () {
  "use strict";

  const EN = /^en\b/i.test(document.documentElement.lang);
  const L = EN ? "en" : "pt";
  const T = EN ? {
    fases: ["Idea", "Research", "Proposal", "Live"],
    fase: (n, nome) => `Stage ${n} of 4: ${nome}`,
    tipos: { projeto: "Project", ferramenta: "Tool", ideia: "Idea" },
    noAr: "Live",
    construcao: "In progress",
    ordem: "Order",
    maisApoiadas: "Most supported",
    destaque: "Featured",
    verRotulo: "Layout",
    grade: "Compact",
    lista: "List",
    apoios: (n) => `${n.toLocaleString("en")} supports`,
    sugestoes: (n) => `${n} ${n === 1 ? "suggestion" : "suggestions"} from readers`,
    colabPassos: ["Read the proposal", "Spot a flaw", "We improve together"],
    colabEstatico: "Read, critique, improve together",
  } : {
    fases: ["Ideia", "Estudo", "Proposta", "No ar"],
    fase: (n, nome) => `Fase ${n} de 4: ${nome}`,
    tipos: { projeto: "Projeto", ferramenta: "Ferramenta", ideia: "Ideia" },
    noAr: "No ar",
    construcao: "Em construção",
    ordem: "Ordem",
    maisApoiadas: "Mais apoiadas",
    destaque: "Em destaque",
    verRotulo: "Visualização",
    grade: "Curta",
    lista: "Lista",
    apoios: (n) => `${n.toLocaleString("pt-BR")} apoios`,
    sugestoes: (n) => `${n} ${n === 1 ? "sugestão" : "sugestões"} do público`,
    colabPassos: ["Leia a proposta", "Aponte uma crítica", "Melhoramos juntos"],
    colabEstatico: "Leia, critique e melhore junto",
  };
  const MINIMO_PARA_MOSTRAR = 10; // o mesmo de apoiar.js
  const POLEGAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v11"/><path d="M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8a2 2 0 0 1-1.9 1.4H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z"/></svg>';
  const ICONE_GRADE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="5" height="5" rx="1.2"/><rect x="9.5" y="1.5" width="5" height="5" rx="1.2"/><rect x="1.5" y="9.5" width="5" height="5" rx="1.2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1.2"/></svg>';
  const ICONE_LISTA = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="2" width="3.5" height="3.5" rx="1"/><path d="M7.5 3.75h7"/><rect x="1.5" y="10.5" width="3.5" height="3.5" rx="1"/><path d="M7.5 12.25h7"/></svg>';
  const CHAVE_VER = "gr_galeria_modo";
  const CHAVE_ORIGEM = "gr_galeria_origem";
  const slug = (href) => (href.match(/^\/projetos\/([a-z0-9-]+)\//) || [])[1] || "";

  const IMG_PADRAO = "/projetos/img/ideia.svg";
  const local = (href) => (EN && href.startsWith("/") ? "/en" + href : href);

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  // Faixa de tamanho do título (curto / medio / longo) para ajustar a fonte sem encolher demais.
  function faixaTamanho(texto) {
    const t = (texto || "").trim();
    const maiorPalavra = Math.max(0, ...t.split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length));
    if (t.length <= 34 && maiorPalavra <= 12) return "curto";
    if (t.length <= 52 && maiorPalavra <= 14) return "medio";
    return "longo";
  }

  // Sorteio A/B 50/50 na primeira visita, persistido no aparelho e trocável pelo usuário ou por ?ver=.
  function resolverVariante() {
    try {
      const q = (new URLSearchParams(location.search).get("ver") || "").toLowerCase();
      if (q === "grade" || q === "curta") {
        localStorage.setItem(CHAVE_VER, "grade");
        localStorage.setItem(CHAVE_ORIGEM, "link");
        return { variante: "grade", origem: "link" };
      }
      if (q === "lista") {
        localStorage.setItem(CHAVE_VER, "lista");
        localStorage.setItem(CHAVE_ORIGEM, "link");
        return { variante: "lista", origem: "link" };
      }
      const salvo = localStorage.getItem(CHAVE_VER);
      if (salvo === "grade" || salvo === "lista") {
        return { variante: salvo, origem: localStorage.getItem(CHAVE_ORIGEM) || "ab" };
      }
      const sorteado = Math.random() < 0.5 ? "grade" : "lista";
      localStorage.setItem(CHAVE_VER, sorteado);
      localStorage.setItem(CHAVE_ORIGEM, "ab");
      return { variante: sorteado, origem: "ab" };
    } catch {
      return { variante: "grade", origem: "ab" };
    }
  }

  // Convite animado em 3 tempos para propostas abertas que ainda não receberam sugestão do público.
  function criarColab(indice) {
    const box = el("span", "slot-colab");
    box.setAttribute("aria-label", T.colabEstatico);
    box.style.setProperty("--atraso", `${-(indice % 4) * 2.3}s`);
    const ponto = el("span", "slot-colab-ponto");
    ponto.setAttribute("aria-hidden", "true");
    const janela = el("span", "slot-colab-janela");
    janela.setAttribute("aria-hidden", "true");
    const faixa = el("span", "slot-colab-faixa");
    T.colabPassos.forEach((passo) => faixa.append(el("span", "", passo)));
    faixa.append(el("span", "", T.colabPassos[0])); // repete o primeiro para fechar o ciclo sem salto
    janela.append(faixa);
    const estatico = el("span", "slot-colab-estatico", T.colabEstatico);
    estatico.setAttribute("aria-hidden", "true");
    box.append(ponto, janela, estatico);
    return box;
  }

  function cartao(p, destaque, indice, ver) {
    const li = el("li", "slot" + (destaque ? " slot-destaque" : ""));
    li.dataset.cor = p.cor || "azul";
    const a = el("a");
    a.href = local(p.href);
    a.addEventListener("click", () => {
      window.grMedir?.("galeria_abrir_proposta", { proposta: p.id, variante: ver });
    });

    const palco = el("div", "slot-palco");
    const img = el("img");
    img.src = p.img || IMG_PADRAO;
    img.alt = "";
    img.width = 700; img.height = 560;
    img.loading = destaque ? "eager" : "lazy";
    img.decoding = "async";
    palco.append(img, el("span", "slot-tipo", T.tipos[p.tipo] || T.tipos.ideia));
    const noAr = p.fase >= 4;
    if (p.fase) {
      palco.append(el("span", "slot-status" + (noAr ? " no-ar" : ""), noAr ? T.noAr : T.construcao));
    }
    if (p.apoios >= MINIMO_PARA_MOSTRAR) {
      const ap = el("span", "slot-apoios");
      ap.innerHTML = POLEGAR;
      ap.append(el("span", "", T.apoios(p.apoios)));
      palco.append(ap);
    }

    const corpo = el("div", "slot-corpo");
    const cabeca = el("div", "slot-cabeca");
    const textoTitulo = (ver === "grade" && p.tituloCurto) ? p.tituloCurto : p.titulo;
    if (p.cartola) cabeca.append(el("span", "slot-cartola", p.cartola));
    const titulo = el("strong", "slot-titulo", textoTitulo);
    titulo.dataset.tam = faixaTamanho(textoTitulo);
    if (window.grFrases) window.grFrases(titulo);
    cabeca.append(titulo);
    corpo.append(cabeca, el("p", "slot-gancho", p.gancho));

    const rodape = el("div", "slot-rodape");
    if (p.fase) {
      const fase = el("div", "slot-fase");
      const nome = T.fases[p.fase - 1];
      const barras = el("span", "slot-barras");
      barras.setAttribute("role", "img");
      barras.setAttribute("aria-label", T.fase(p.fase, nome));
      for (let i = 1; i <= 4; i++) barras.append(el("i", i <= p.fase ? "cheia" : ""));
      fase.append(barras, el("span", "slot-fase-nome", nome));
      // Proposta viva: quantas sugestões do público ela já recebeu (/projetos/contribuicoes.js).
      const propSlug = slug(p.href);
      const n = window.grContribuicoes ? window.grContribuicoes(propSlug, L).length : 0;
      if (n) corpo.append(el("span", "slot-melhorias", T.sugestoes(n)));
      else if (propSlug) corpo.append(criarColab(indice));
      rodape.append(fase, el("span", "slot-status-inline" + (noAr ? " no-ar" : ""), noAr ? T.noAr : T.construcao));
      corpo.append(rodape);
    } else if (p.acao) {
      rodape.append(el("span", "slot-acao", p.acao + " →"));
      corpo.append(rodape);
    }
    const ir = el("span", "slot-ir");
    ir.setAttribute("aria-hidden", "true");
    a.dataset.estrela = ""; // a estrela sai do toque e pousa no título da proposta (moldura.js)
    a.append(palco, corpo, ir);
    li.append(a);
    return li;
  }

  class Propostas extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => this.connectedCallback(), { once: true });
        return;
      }
      this.dataset.pronto = "1";

      const { variante, origem } = resolverVariante();
      this.ver = variante;
      this.dataset.ver = variante;
      window.grMedir?.("galeria_variante", { variante, origem });

      const lista = (window.PROPOSTAS || []).map((p) => ({
        ...p,
        cartola: p.cartola ? p.cartola[L] : "",
        titulo: p.titulo[L],
        tituloCurto: p.tituloCurto ? p.tituloCurto[L] : "",
        gancho: p.gancho[L],
      }));
      const ja = new Set(lista.map((p) => p.id));
      (window.IDEIAS || []).filter((i) => !ja.has(i.id)).forEach((i) => lista.push({
        id: i.id, href: "/ideias/#" + encodeURIComponent(i.id), cor: "azul", tipo: "ideia", fase: 1,
        cartola: "", titulo: i.titulo, tituloCurto: "", gancho: i.gancho,
      }));

      this.lista = lista;
      this.atual = lista;
      this.ul = el("ul", "galeria");
      this.controles = el("div", "galeria-controles");
      if ((new URLSearchParams(location.search).get("barra") || "").toLowerCase() === "scroll") {
        this.controles.dataset.barra = "scroll";
      }
      this.controles.append(this.criarSeletorVer());

      this.desenhar(lista);
      this.replaceChildren(this.ul);
      const lugar = this.getAttribute("seletor") && document.querySelector(this.getAttribute("seletor"));
      if (lugar) lugar.replaceChildren(this.controles);
      else this.prepend(this.controles);

      if (this.getAttribute("ordem") === "apoios") this.ordenarPorApoios();
    }

    criarSeletorVer() {
      const grupo = el("div", "galeria-ver");
      grupo.setAttribute("role", "group");
      grupo.setAttribute("aria-label", T.verRotulo);
      const opcoes = [
        ["grade", ICONE_GRADE, T.grade],
        ["lista", ICONE_LISTA, T.lista],
      ];
      const botoes = opcoes.map(([valor, icone, texto]) => {
        const b = el("button", "galeria-ver-opcao");
        b.type = "button";
        b.dataset.ver = valor;
        b.setAttribute("aria-pressed", String(valor === this.ver));
        b.setAttribute("aria-label", texto);
        b.title = texto;
        b.innerHTML = icone;
        b.append(el("span", "galeria-ver-rotulo", texto));
        b.addEventListener("click", () => {
          if (this.ver === valor) return;
          this.ver = valor;
          this.dataset.ver = valor;
          try {
            localStorage.setItem(CHAVE_VER, valor);
            localStorage.setItem(CHAVE_ORIGEM, "escolha");
          } catch {}
          botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          this.desenhar(this.atual);
          window.grMedir?.("galeria_trocar_modo", { para: valor });
        });
        return b;
      });
      grupo.append(...botoes);
      return grupo;
    }

    desenhar(lista) {
      this.atual = lista;
      this.ul.replaceChildren(...lista.map((p, i) => cartao(p, i === 0, i, this.ver)));
    }

    async ordenarPorApoios() {
      const opcoes = el("div", "galeria-ordem");
      opcoes.setAttribute("role", "group");
      opcoes.setAttribute("aria-label", T.ordem);
      const botoes = [["apoios", T.maisApoiadas], ["destaque", T.destaque]].map(([valor, texto]) => {
        const b = el("button", "galeria-ordem-opcao", texto);
        b.type = "button";
        b.dataset.ordem = valor;
        b.setAttribute("aria-pressed", String(valor === "apoios"));
        b.addEventListener("click", () => {
          botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
          this.desenhar(valor === "apoios" ? this.porApoios : this.lista);
        });
        return b;
      });
      opcoes.append(...botoes);
      this.porApoios = this.lista;

      let apoios = {};
      // Teste: ?apoio=demo usa números de exemplo, para ver a ordem mudar.
      if (new URLSearchParams(location.search).has("apoio")) {
        apoios = { "cidade-esponja": 128, "regulacao-da-cannabis": 87, "moradia-que-vira-sua": 54, "reindustrializacao": 31, "cartorio-digital": 9 };
      } else try {
        const dados = await (await fetch("/api/propostas")).json();
        if (dados.ok) apoios = dados.apoios || {};
      } catch { return; } // sem servidor: fica a ordem em destaque, sem seletor de ordem
      this.lista = this.lista.map((p) => ({ ...p, apoios: apoios[slug(p.href)] || 0 }));
      this.porApoios = this.lista.map((p, i) => [p, i])
        .sort((a, b) => b[0].apoios - a[0].apoios || a[1] - b[1]).map(([p]) => p);
      this.desenhar(this.porApoios);
      this.controles.prepend(opcoes);
    }
  }

  customElements.define("gr-propostas", Propostas);
})();
