// Proposta viva: mostra o que o público já apontou numa proposta, o que mudou e quando.
// Os dados ficam em /projetos/contribuicoes.js (formato explicado no topo do arquivo).
//
// Uso, no <head> (sem defer), depois de tokens.css e componentes.css:
//   <link rel="stylesheet" href="/design-system/melhorias.css">
//   <script src="/projetos/contribuicoes.js"></script>
//   <script src="/design-system/melhorias.js"></script>
// e no corpo:
//   <gr-melhorias resumo></gr-melhorias>  no <header>, depois do texto de abertura: um selo "Proposta viva"
//                                         que leva à lista. Some quando a proposta ainda não tem sugestão.
//   <gr-melhorias></gr-melhorias>         antes de <gr-contribuir>: a linha do tempo, com o placar, o crédito
//                                         e o link para a parte da página que mudou.
// A proposta é o slug de /projetos/<slug>/ (ou o atributo proposta="slug"). Textos pelo lang da página.
// Crédito com o @ e link só quando a entrada tem credito: true (a pessoa disse sim). Sem isso, só o
// primeiro nome, sem link; sem nome, "uma pessoa".

(function () {
  "use strict";

  const EN = /^en\b/i.test(document.documentElement.lang);
  const L = EN ? "en" : "pt";
  const dataLonga = new Intl.DateTimeFormat(EN ? "en-GB" : "pt-BR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const formatar = (iso) => dataLonga.format(new Date(iso + "T12:00:00Z"));

  const T = EN ? {
    selo: "Living proposal",
    titulo: "Who helped improve it",
    texto: "This proposal changes with the criticism of the people who read it. Here is what each person pointed out, what changed and when.",
    vazio: "Nobody has suggested a change here yet. You can be the first: use the card below.",
    placar: { total: ["suggestion", "suggestions"], aplicada: ["applied", "applied"], estudo: ["under study", "under study"], respondida: ["answered", "answered"] },
    status: { aplicada: "Applied", estudo: "Under study", respondida: "Answered" },
    quem: (nome, origem) => `Pointed out by ${nome} on ${origem}`,
    anonimo: "a reader",
    em: (d) => `on ${d}`,
    aplicadaEm: (d) => `Page changed on ${d}`,
    ver: "See it on the page",
    original: "Read the original comment",
    resposta: "My answer",
    resumo: (n, d) => `${n} ${n === 1 ? "suggestion" : "suggestions"} from readers · latest on ${d}`,
    marca: "Reader suggestion",
    marcaDe: (nome, origem) => `Suggested by ${nome} on ${origem}`,
    nota: "Usernames only appear with the person's agreement. Want your name removed? Just tell me on the original thread or on GitHub.",
  } : {
    selo: "Proposta viva",
    titulo: "Quem ajudou a melhorar",
    texto: "Esta proposta muda com a crítica de quem lê. Aqui fica o que cada pessoa apontou, o que mudou e quando.",
    vazio: "Ninguém sugeriu mudança aqui ainda. Você pode ser a primeira pessoa: use o cartão logo abaixo.",
    placar: { total: ["sugestão", "sugestões"], aplicada: ["aplicada", "aplicadas"], estudo: ["em estudo", "em estudo"], respondida: ["respondida", "respondidas"] },
    status: { aplicada: "Aplicada", estudo: "Em estudo", respondida: "Respondida" },
    quem: (nome, origem) => `Apontado por ${nome} no ${origem}`,
    anonimo: "uma pessoa",
    em: (d) => `em ${d}`,
    aplicadaEm: (d) => `A página mudou em ${d}`,
    ver: "Ver na página",
    original: "Ler o comentário original",
    resposta: "Minha resposta",
    resumo: (n, d) => `${n} ${n === 1 ? "sugestão" : "sugestões"} do público · a última em ${d}`,
    marca: "Sugestão do público",
    marcaDe: (nome, origem) => `Sugerido por ${nome}, no ${origem}`,
    nota: "O @ só aparece com a concordância da pessoa. Quer tirar seu nome? É só me avisar na conversa original ou no GitHub.",
  };

  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }

  function slugDaPagina() {
    const m = location.pathname.match(/\/projetos\/([a-z0-9-]+)\//);
    return m ? m[1] : "";
  }

  // Mais recente primeiro: conta a data em que a página mudou, ou a da sugestão.
  const quando = (c) => c.aplicada || c.data;
  function daProposta(slug) {
    return (window.CONTRIBUICOES || [])
      .filter((c) => c.proposta === slug && c[L])
      .sort((a, b) => quando(b).localeCompare(quando(a)));
  }

  function resumo(host, lista) {
    if (!lista.length) { host.hidden = true; return; }
    const a = el("a", "melhorias-resumo");
    a.href = "#melhorias";
    const texto = el("span", "melhorias-resumo-texto");
    texto.append(el("strong", "", T.selo), el("span", "", T.resumo(lista.length, formatar(quando(lista[0])))));
    a.append(el("span", "melhorias-pulso"), texto, el("span", "melhorias-resumo-seta", "→"));
    host.replaceChildren(a);
  }

  function item(c) {
    const t = c[L];
    const li = el("li", "melhoria " + c.status);
    if (c.id) li.id = "melhoria-" + c.id;
    li.append(el("span", "melhoria-ponto"));

    const topo = el("p", "melhoria-topo");
    topo.append(el("span", "melhoria-status", T.status[c.status] || T.status.estudo));
    const data = el("time", "melhoria-data", formatar(quando(c)));
    data.dateTime = quando(c);
    topo.append(data);

    const titulo = el("p", "melhoria-titulo", t.titulo);

    const quem = el("p", "melhoria-quem");
    if (c.credito && c.autor && c.autor.arroba) {
      const perfil = el("a", "", c.autor.arroba);
      perfil.href = c.autor.perfil;
      perfil.rel = "noopener";
      const [antes, depois] = T.quem("\u0000", c.origem).split("\u0000");
      quem.append(antes, perfil, depois + ", " + T.em(formatar(c.data)) + ".");
    } else {
      quem.textContent = T.quem((c.autor && c.autor.nome) || T.anonimo, c.origem) + ", " + T.em(formatar(c.data)) + ".";
    }

    li.append(topo, titulo, quem, el("p", "melhoria-mudou", t.mudou));
    if (c.status === "respondida" && t.resposta) {
      const r = el("p", "melhoria-resposta");
      r.append(el("strong", "", T.resposta + ": "), t.resposta);
      li.append(r);
    }

    const links = el("p", "melhoria-links");
    if (c.status === "aplicada" && c.aplicada) links.append(el("span", "melhoria-aplicada", T.aplicadaEm(formatar(c.aplicada))));
    if (c.secao && c.status === "aplicada") {
      const ver = el("a", "link-seta", T.ver + " →");
      ver.href = c.secao;
      links.append(ver);
    }
    if (c.link && c.credito) {
      const orig = el("a", "link-seta", T.original + " ↗");
      orig.href = c.link;
      orig.rel = "noopener";
      links.append(orig);
    }
    if (links.childNodes.length) li.append(links);
    return li;
  }

  function completo(host, lista) {
    const secao = el("section", "melhorias");
    secao.id = "melhorias";
    secao.setAttribute("aria-labelledby", "melhorias-titulo");
    const cartao = el("div", "melhorias-cartao");
    const h2 = el("h2", "melhorias-titulo", T.titulo);
    h2.id = "melhorias-titulo";
    const texto = el("p", "melhorias-texto frases", T.texto);
    if (window.grFrases) window.grFrases(texto);
    cartao.append(el("span", "selo verde", T.selo), h2, texto);

    if (!lista.length) {
      cartao.append(el("p", "melhorias-vazio", T.vazio));
    } else {
      const conta = { total: lista.length, aplicada: 0, estudo: 0, respondida: 0 };
      for (const c of lista) conta[c.status] = (conta[c.status] || 0) + 1;
      const placar = el("ul", "melhorias-placar");
      for (const k of ["total", "aplicada", "estudo", "respondida"]) {
        if (k !== "total" && !conta[k]) continue;
        const li = el("li", "placar-" + k);
        li.append(el("strong", "", String(conta[k])), el("span", "", T.placar[k][conta[k] === 1 ? 0 : 1]));
        placar.append(li);
      }
      const linha = el("ol", "melhorias-linha");
      lista.forEach((c) => linha.append(item(c)));
      cartao.append(placar, linha, el("p", "melhorias-nota", T.nota));
    }
    secao.append(cartao);
    host.replaceChildren(secao);
  }

  // Marca no texto: todo trecho com data-contribuicao="<id>" ganha uma faixa verde e, menos nos itens de
  // lista, uma etiqueta "Sugestão do público" que leva ao item da linha do tempo. Num <details>, a etiqueta
  // vai no <summary>, para aparecer mesmo fechado.
  function nomeDe(c) {
    if (c.credito && c.autor && c.autor.arroba) return c.autor.arroba;
    return (c.autor && c.autor.nome) || T.anonimo;
  }
  function marcar(lista) {
    const porId = new Map(lista.filter((c) => c.id).map((c) => [c.id, c]));
    document.querySelectorAll("[data-contribuicao]").forEach((alvo) => {
      const c = porId.get(alvo.dataset.contribuicao);
      if (!c || alvo.classList.contains("contribuicao")) return;
      alvo.classList.add("contribuicao");
      if (alvo.tagName === "LI") { alvo.title = T.marcaDe(nomeDe(c), c.origem); return; }
      const a = el("a", "contribuicao-etiqueta");
      a.href = "#melhoria-" + c.id;
      a.append(el("strong", "", T.marca), el("span", "", T.marcaDe(nomeDe(c), c.origem) + " · " + formatar(quando(c))));
      if (alvo.tagName === "DETAILS") {
        const resumo = alvo.querySelector("summary .aprofundar-texto") || alvo.querySelector("summary");
        const selo = el("span", "contribuicao-selo", T.marca);
        resumo.append(selo);
        a.querySelector("strong").remove(); // o selo do <summary> já diz "Sugestão do público"
        (alvo.querySelector(".aprofundar-corpo") || alvo).prepend(a);
      } else {
        alvo.prepend(a);
      }
    });
  }

  class Melhorias extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = "1";
      const lista = daProposta(this.getAttribute("proposta") || slugDaPagina());
      if (this.hasAttribute("resumo")) { resumo(this, lista); return; }
      completo(this, lista);
      marcar(lista);
    }
  }

  // Para a galeria: quantas sugestões cada proposta já recebeu.
  window.grContribuicoes = (slug) => daProposta(slug).length;

  if (!customElements.get("gr-melhorias")) customElements.define("gr-melhorias", Melhorias);
})();
