// Proposta viva: mostra o que o público já apontou numa proposta, o que mudou e quando.
// Os dados e a consulta ficam em /projetos/contribuicoes.js (o fluxo está explicado no topo de lá).
//
// Uso, no <head>, depois de tokens.css e componentes.css:
//   <link rel="stylesheet" href="/design-system/melhorias.css">
//   <script src="/projetos/contribuicoes.js" defer></script>
//   <script src="/design-system/melhorias.js" defer></script>
// e no corpo:
//   <gr-melhorias resumo></gr-melhorias>  no fim do <header>: selo "Proposta viva" que leva à lista.
//                                         Some quando a proposta ainda não tem sugestão.
//   <gr-melhorias></gr-melhorias>         antes de <gr-contribuir>: placar e linha do tempo.
// Marca no texto (roda sozinha, com ou sem os elementos acima):
//   data-contribuicao="<id>"       no bloco que nasceu da sugestão: fundo verde-claro e etiqueta
//                                  "Sugestão do público · Sugerido por ...". O primeiro bloco ganha um id,
//                                  e o "Ver na página" da linha do tempo leva até ele: abre a aba (role="tab")
//                                  ou o <details> onde o trecho está guardado, rola e acende a caixa.
//   data-contribuicao-item="<id>"  num item solto (um <li>): só um ✦ e o crédito no title.
//   Dentro do bloco, dois encaixes opcionais: [data-contribuicao-selo] recebe a pílula (ex.: o título de
//   um <details>, para aparecer fechado) e [data-contribuicao-etiqueta] recebe a etiqueta (senão, o início
//   do bloco).
// A proposta é o slug de /projetos/<slug>/ (ou o atributo proposta="slug"). Textos pelo lang da página.

(function () {
  "use strict";

  const EN = /^en\b/i.test(document.documentElement.lang);
  const L = EN ? "en" : "pt";
  const dataCurta = new Intl.DateTimeFormat(EN ? "en-GB" : "pt-BR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const formatar = (iso) => dataCurta.format(new Date(iso + "T12:00:00Z"));
  const plural = (n, [um, varios]) => `${n} ${n === 1 ? um : varios}`;

  const T = EN ? {
    selo: "Living proposal",
    titulo: "Who helped improve it",
    texto: "This proposal changes with the criticism of the people who read it. Here is what each person pointed out, what changed and when.",
    vazio: "Nobody has suggested a change here yet. You can be the first: use the card below.",
    sugestoes: ["suggestion from readers", "suggestions from readers"],
    status: { aplicada: ["applied", "applied", "Applied"], estudo: ["under study", "under study", "Under study"], respondida: ["answered", "answered", "Answered"] },
    total: ["suggestion", "suggestions"],
    por: "Pointed out by ",
    no: (origem, d) => ` on ${origem}, on ${d}.`,
    anonimo: "a reader",
    ultima: (d) => `latest on ${d}`,
    ver: "See it on the page",
    original: "Read the original comment",
    resposta: "My answer: ",
    marca: "Reader suggestion",
    sugerido: (nome, origem, d) => `Suggested by ${nome} on ${origem} · ${d}`,
    nota: "Usernames only appear with the person's agreement. Want your name removed? Just tell me on the original thread or on GitHub.",
  } : {
    selo: "Proposta viva",
    titulo: "Quem ajudou a melhorar",
    texto: "Esta proposta muda com a crítica de quem lê. Aqui fica o que cada pessoa apontou, o que mudou e quando.",
    vazio: "Ninguém sugeriu mudança aqui ainda. Você pode ser a primeira pessoa: use o cartão logo abaixo.",
    sugestoes: ["sugestão do público", "sugestões do público"],
    status: { aplicada: ["aplicada", "aplicadas", "Aplicada"], estudo: ["em estudo", "em estudo", "Em estudo"], respondida: ["respondida", "respondidas", "Respondida"] },
    total: ["sugestão", "sugestões"],
    por: "Apontado por ",
    no: (origem, d) => ` no ${origem}, em ${d}.`,
    anonimo: "uma pessoa",
    ultima: (d) => `a última em ${d}`,
    ver: "Ver na página",
    original: "Ler o comentário original",
    resposta: "Minha resposta: ",
    marca: "Sugestão do público",
    sugerido: (nome, origem, d) => `Sugerido por ${nome}, no ${origem} · ${d}`,
    nota: "O @ só aparece com a concordância da pessoa. Quer tirar seu nome? É só me avisar na conversa original ou no GitHub.",
  };

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function link(classe, texto, href) {
    const a = el("a", classe, texto);
    a.href = href;
    if (/^https?:/.test(href)) a.rel = "noopener";
    return a;
  }

  const slugDaPagina = () => (location.pathname.match(/^(?:\/en)?\/projetos\/([a-z0-9-]+)\/?/) || [])[1] || "";
  const daProposta = (slug) => (window.grContribuicoes ? window.grContribuicoes(slug, L) : []);
  const nome = (c) => c.pessoa.nome || T.anonimo;
  const ancoras = new Map(); // id da sugestão → id do primeiro bloco marcado (marcar)

  function resumo(host, lista) {
    if (!lista.length) { host.hidden = true; return; }
    const texto = el("span", "melhorias-resumo-texto");
    texto.append(el("strong", "", T.selo), el("span", "", plural(lista.length, T.sugestoes) + " · " + T.ultima(formatar(lista[0].quando))));
    const a = link("melhorias-resumo", null, "#melhorias");
    a.append(el("span", "melhorias-pulso"), texto, el("span", "melhorias-resumo-seta", "→"));
    host.replaceChildren(a);
  }

  function item(c) {
    const t = c[L];
    const li = el("li", "melhoria " + c.status);
    li.id = "melhoria-" + c.id;

    const topo = el("p", "melhoria-topo");
    const data = el("time", "melhoria-data", formatar(c.quando));
    data.dateTime = c.quando;
    topo.append(el("span", "pilula " + c.status, T.status[c.status][2]), data);

    const quem = el("p", "melhoria-quem");
    quem.append(T.por, c.pessoa.perfil ? link("", nome(c), c.pessoa.perfil) : nome(c), T.no(c.origem, formatar(c.data)));

    li.append(el("span", "melhoria-ponto"), topo, el("p", "melhoria-titulo", t.titulo), quem);
    if (t.mudou) li.append(el("p", "melhoria-mudou", t.mudou));
    if (c.status === "respondida") {
      const r = el("p", "melhoria-mudou");
      r.append(el("strong", "", T.resposta), t.resposta);
      li.append(r);
    }

    const links = el("p", "melhoria-links");
    if (ancoras.has(c.id)) links.append(link("link-seta", T.ver + " →", "#" + ancoras.get(c.id)));
    if (c.pessoa.link) links.append(link("link-seta", T.original + " ↗", c.pessoa.link));
    if (links.childNodes.length) li.append(links);
    return li;
  }

  function completo(host, lista) {
    const secao = el("section", "melhorias");
    secao.id = "melhorias";
    secao.setAttribute("aria-labelledby", "melhorias-titulo");
    const cartao = el("div", "cartao melhorias-cartao");
    const h2 = el("h2", "melhorias-titulo", T.titulo);
    h2.id = "melhorias-titulo";
    const texto = el("p", "melhorias-texto frases", T.texto);
    if (window.grFrases) window.grFrases(texto);
    cartao.append(el("span", "selo", T.selo), h2, texto);

    if (!lista.length) {
      cartao.append(el("p", "melhorias-vazio", T.vazio));
    } else {
      const placar = el("ul", "melhorias-placar");
      const linha = (n, nomes, classe) => {
        const li = el("li", classe);
        li.append(el("strong", "", String(n)), el("span", "", n === 1 ? nomes[0] : nomes[1]));
        placar.append(li);
      };
      linha(lista.length, T.total, "");
      for (const s of Object.keys(T.status)) {
        const n = lista.filter((c) => c.status === s).length;
        if (n) linha(n, T.status[s], "placar-" + s);
      }
      const ol = el("ol", "melhorias-linha");
      lista.forEach((c) => ol.append(item(c)));
      cartao.append(placar, ol, el("p", "melhorias-nota", T.nota));
    }
    secao.append(cartao);
    host.replaceChildren(secao);
  }

  // Marca no texto. Roda uma vez por página, antes da linha do tempo (que aponta para os ids criados aqui).
  function marcar(lista) {
    if (!lista.length) return;
    const porId = new Map(lista.map((c) => [c.id, c]));
    document.querySelectorAll("[data-contribuicao-item]").forEach((alvo) => {
      const c = porId.get(alvo.dataset.contribuicaoItem);
      if (!c) return;
      alvo.classList.add("contribuicao-item");
      alvo.title = T.sugerido(nome(c), c.origem, formatar(c.quando));
    });
    document.querySelectorAll("[data-contribuicao]").forEach((alvo) => {
      const c = porId.get(alvo.dataset.contribuicao);
      if (!c) return;
      alvo.classList.add("contribuicao");
      if (!ancoras.has(c.id)) ancoras.set(c.id, alvo.id || (alvo.id = "contribuicao-" + c.id));

      const etiqueta = link("contribuicao-etiqueta", null, "#melhoria-" + c.id);
      const encaixeSelo = alvo.querySelector("[data-contribuicao-selo]");
      if (encaixeSelo) encaixeSelo.append(el("span", "pilula aplicada", T.marca));
      else etiqueta.append(el("strong", "", T.marca));
      etiqueta.append(el("span", "", T.sugerido(nome(c), c.origem, formatar(c.quando))));
      (alvo.querySelector("[data-contribuicao-etiqueta]") || alvo).prepend(etiqueta);
    });
  }

  // Leva até um trecho marcado, mesmo guardado numa aba escondida ou num <details> fechado.
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  function revelar(alvo) {
    for (let n = alvo; n && n !== document.body; n = n.parentElement) {
      if (n.tagName === "DETAILS") n.open = true;
      // Bloco .revelar ainda escondido: aparece já no lugar, senão a rolagem mira 24px abaixo.
      if (n.classList.contains("revelar") && !n.classList.contains("visivel")) {
        n.style.transition = "none";
        n.classList.add("visivel");
      }
      if (n.hidden && n.getAttribute("role") === "tabpanel") {
        const aba = document.querySelector(`[role="tab"][aria-controls="${n.id}"]`);
        if (aba) aba.click(); // a página troca de aba do jeito dela (aria-selected, as outras somem)
        if (n.hidden) n.hidden = false;
      }
    }
    // Caixa alta (um <details> aberto) começa no topo; caixa curta fica no meio da tela.
    const bloco = alvo.offsetHeight > innerHeight * 0.6 ? "start" : "center";
    alvo.scrollIntoView({ behavior: semMovimento.matches ? "auto" : "smooth", block: bloco });
    // Imagem que carrega no caminho muda a altura da página: quando a rolagem para, confere e acerta.
    let antes = -1, voltas = 0;
    const conferir = () => {
      if (scrollY !== antes && ++voltas < 40) { antes = scrollY; setTimeout(conferir, 120); return; }
      const folga = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (bloco === "start" && Math.abs(alvo.getBoundingClientRect().top - folga) > 4) alvo.scrollIntoView({ block: "start" });
      // Acende a caixa só quando ela já está na tela.
      alvo.classList.remove("contribuicao-realce");
      void alvo.offsetWidth; // reinicia a animação num segundo toque
      alvo.classList.add("contribuicao-realce");
      clearTimeout(alvo.realce);
      alvo.realce = setTimeout(() => alvo.classList.remove("contribuicao-realce"), 2400);
    };
    setTimeout(conferir, 120);
    if (!alvo.hasAttribute("tabindex")) alvo.tabIndex = -1;
    alvo.focus({ preventScroll: true });
  }
  const trechoDo = (hash) => {
    const alvo = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    return alvo && alvo.classList.contains("contribuicao") ? alvo : null;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    const alvo = a && trechoDo(a.getAttribute("href"));
    if (!alvo || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    history.pushState(null, "", a.getAttribute("href"));
    revelar(alvo);
  });
  window.addEventListener("popstate", () => { const alvo = trechoDo(location.hash); if (alvo) revelar(alvo); });

  let marcado = false;
  function marcarUmaVez() {
    if (marcado) return;
    marcado = true;
    // Na proposta, o slug vem do endereço. Fora dela (a vitrine do design system), do atributo proposta.
    const fixo = document.querySelector("gr-melhorias[proposta]");
    marcar(daProposta(slugDaPagina() || (fixo ? fixo.getAttribute("proposta") : "")));
    // Link de fora direto para o trecho (o id só existe depois de marcar).
    const alvo = trechoDo(location.hash);
    if (alvo) revelar(alvo);
  }

  class Melhorias extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = "1";
      const lista = daProposta(this.getAttribute("proposta") || slugDaPagina());
      if (this.hasAttribute("resumo")) { resumo(this, lista); return; }
      marcarUmaVez(); // antes, para o "Ver na página" achar o trecho marcado
      completo(this, lista);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", marcarUmaVez, { once: true });
  else marcarUmaVez();
  if (!customElements.get("gr-melhorias")) customElements.define("gr-melhorias", Melhorias);
})();
