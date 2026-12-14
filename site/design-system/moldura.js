// Moldura do site: o cabeçalho e o rodapé que levam o contexto do Gabriel para todas as páginas.
// O seletor PT/EN fica no rodapé. Para mudar o menu, a frase de missão ou os links do rodapé, edite só este arquivo (nos dois idiomas, em T).
// Carregue no <head> (sem defer) junto com moldura.css e use <gr-cabecalho> e <gr-rodape> no corpo.

(function () {
  "use strict";

  // Idioma: português é o padrão. A versão em inglês de /x/ fica em /en/x/ e tem <html lang="en">.
  const EN = /^en\b/i.test(document.documentElement.lang) || location.pathname === "/en" || location.pathname.startsWith("/en/");
  const RAIZ = EN ? "/en/" : "/";
  // Pasta deste arquivo: o leitor (modo leitura) mora ao lado.
  const PASTA = document.currentScript ? new URL(".", document.currentScript.src).pathname : "/design-system/";
  // Caminho sem o /en, para marcar o item do menu da página atual nos dois idiomas.
  const semIdioma = location.pathname.replace(/^\/en(?=\/|$)/, "") || "/";

  const T = EN ? {
    missao: "Software developer in Goiânia, Brazil. I study ideas and proposals to improve Brazil with the mindset of software engineering: measure, test, review in public and fix.",
    menu: ["Proposals", "Path", "About"],
    menuRotulo: "Main menu",
    apoiar: "Support",
    marca: "Gabriel Rodrigues, home page",
    rodape: ["Do you think I should try?", "Open source on GitHub", "Privacy", "Cookies", "Design system"],
    aviso: "Personal, informational pre-campaign website. No request for votes. Proposals under construction, open to your review.",
    cookiesRotulo: "Analytics cookies",
    cookies: "May I count visits with Google Analytics? No ads.",
    cookiesCurto: "May I count visits?",
    cookiesAnotado: "Got it.",
    nao: "No",
    sim: "Yes",
    saibaMais: "Learn more",
    idiomaRotulo: "Language",
    leitura: "Reading mode",
    leituraTitulo: "Adds a play button to every page and section, to listen with captions",
    buscar: "Search",
    buscarRotulo: "Search the site",
    menuAtalhos: "Shortcuts",
  } : {
    missao: "Desenvolvedor de software em Goiânia (GO). Estudo ideias e propostas para melhorar o Brasil com o jeito de trabalhar da engenharia de software: medir, testar, revisar em público e corrigir.",
    menu: ["Propostas", "Caminho", "Sobre"],
    menuRotulo: "Menu principal",
    apoiar: "Apoiar",
    marca: "Gabriel Rodrigues, página inicial",
    rodape: ["Acredita que eu devo tentar?", "Código aberto no GitHub", "Privacidade", "Cookies", "Design system"],
    aviso: "Site pessoal e informativo de pré-campanha. Não há pedido de voto. Propostas em construção, abertas à sua revisão.",
    cookiesRotulo: "Cookies de medição",
    cookies: "Posso contar as visitas com o Google Analytics? Sem anúncios.",
    cookiesCurto: "Posso contar as visitas?",
    cookiesAnotado: "Anotado.",
    nao: "Não",
    sim: "Sim",
    saibaMais: "Saiba mais",
    idiomaRotulo: "Idioma",
    leitura: "Modo leitura",
    leituraTitulo: "Coloca um botão de play em cada página e seção, para ouvir com legendas",
    buscar: "Buscar",
    buscarRotulo: "Buscar no site",
    menuAtalhos: "Atalhos",
  };

  // Ícones do menu (traço, herdam a cor do texto).
  const ICONE = {
    propostas: '<path d="M4 5.5h7v6H4zM13 5.5h7v6h-7zM4 13.5h7v6H4zM13 13.5h7v6h-7z"/>',
    caminho: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
    sobre: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
    buscar: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  };
  const svg = (nome) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONE[nome]}</svg>`;

  const MENU = [
    { href: RAIZ + "projetos/", icone: "propostas", texto: T.menu[0], ativo: (p) => p.startsWith("/projetos/") || p.startsWith("/ideias/") },
    { href: RAIZ + "caminho/", icone: "caminho", texto: T.menu[1], ativo: (p) => p.startsWith("/caminho/") },
    { href: RAIZ + "sobre/", icone: "sobre", texto: T.menu[2], ativo: (p) => p.startsWith("/sobre/") },
  ];

  // Endereço da mesma página no outro idioma. Vem do <link rel="alternate" hreflang> do <head>
  // (toda página traduzida tem); sem ele, vai para a página inicial do outro idioma.
  function outroIdioma() {
    const alvo = document.querySelector(`link[rel="alternate"][hreflang="${EN ? "pt-BR" : "en"}"]`);
    let url = alvo ? new URL(alvo.href, location.href) : new URL(EN ? "/" : "/en/", location.href);
    if (url.hostname === "gabriel-rodrigues.com" || url.hostname === "www.gabriel-rodrigues.com") url = new URL(url.pathname, location.origin);
    return url.pathname + (url.pathname === location.pathname ? "" : location.hash);
  }

  // Logo do Gabriel: um G com duas pessoas e estrelas. As cores vêm de tokens.css
  // (--logo-g, --logo-pessoas, --logo-estrelas). Cópia em arquivo: /design-system/img/logo.svg.
  const LOGO = `
  <g fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <g class="logo-g" stroke="var(--logo-g, #009c3b)">
      <path pathLength="1" d="M45.15 34.99H57.78A25.83 25.83 0 1 1 44.91 11.1C40.1 12.69 36.58 15.04 32.82 17.38C28.13 21.14 22.26 20.91 14.39 21.84"/>
      <path pathLength="1" d="M30.24 11.28C23.66 12.45 17.56 15.86 13.98 21.97A21.25 21.25 0 1 0 52.29 39.57H45.15"/>
    </g>
    <g class="logo-pessoas" stroke="var(--logo-pessoas, #002776)">
      <g class="logo-pessoa-1">
      <path d="M29.65 32.76H23.9A3.99 3.99 0 0 0 19.91 36.75V43.21A1.41 1.41 0 0 0 22.73 43.21M22.73 38.28V52.25M26.6 45.44V53.78"/>
      <circle cx="26.31" cy="28.07" r="2.76"/>
      </g>
      <g class="logo-pessoa-2">
      <path d="M33.53 36.17V54.01M33.53 42.98A1.41 1.41 0 0 1 30.71 42.98M30.71 53.54V36.17C30.71 32.29 32.82 30.3 36.93 30.06C41.04 29.83 44.33 27.01 46.68 23.49C47.61 22.08 49.96 22.78 49.02 24.66C47.14 28.18 43.97 31.71 43.15 32.65C42.45 33.58 42.33 34.64 42.33 35.46V51.66M37.64 44.27V53.54"/>
      <circle cx="37.17" cy="25.37" r="2.76"/>
      </g>
    </g>
  </g>
  <g class="logo-estrelas" fill="var(--logo-estrelas, #c9a800)">
    <path d="M50.43 10.1Q51.02 12.81 53.72 13.39Q51.02 13.98 50.43 16.68Q49.84 13.98 47.14 13.39Q49.84 12.81 50.43 10.1Z"/>
    <path d="M54.42 18.32Q54.78 19.85 56.3 20.2Q54.78 20.55 54.42 22.08Q54.07 20.55 52.55 20.2Q54.07 19.85 54.42 18.32Z"/>
    <path d="M44.56 15.74Q44.91 17.27 46.44 17.62Q44.91 17.97 44.56 19.5Q44.21 17.97 42.68 17.62Q44.21 17.27 44.56 15.74Z"/>
  </g>
`;


  class Cabecalho extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = "1";
      // Os mesmos links vão no topo (computador) e na barra de baixo (celular).
      const links = (icone) => MENU.map((m) =>
        `<a href="${m.href}" data-estrela${m.ativo(semIdioma) ? ' aria-current="page"' : ""}>${icone ? `<span class="moldura-barra-icone">${svg(m.icone)}</span>` : ""}${m.texto}</a>`
      ).join("");
      this.innerHTML = `
        <header class="moldura-topo">
          <div class="moldura-topo-dentro">
            <a class="moldura-marca" href="${RAIZ}" data-estrela aria-label="${T.marca}">
              <svg class="moldura-logo" viewBox="4 5 56 55" aria-hidden="true" focusable="false">${LOGO}</svg>
              <span class="moldura-oculto">Gabriel Rodrigues</span>
            </a>
            <nav class="moldura-menu" aria-label="${T.menuRotulo}">${links(false)}</nav>
            <div class="moldura-acoes">
              <button type="button" class="moldura-buscar" data-buscar aria-label="${T.buscarRotulo}" title="${T.buscarRotulo}" aria-haspopup="dialog">${svg("buscar")}</button>
              <a class="moldura-apoiar" href="${RAIZ}#apoiar">${T.apoiar}</a>
            </div>
          </div>
        </header>
        <nav class="moldura-barra" aria-label="${T.menuAtalhos}">
          ${links(true)}
          <button type="button" data-buscar aria-haspopup="dialog"><span class="moldura-barra-icone">${svg("buscar")}</span>${T.buscar}</button>
        </nav>`;
    }
  }

  // ---------- Animação do logo ----------
  // Ao tocar no logo, o G se desenha em volta das pessoas, a da frente sobe e as estrelas piscam.
  // Depois a página vai para o início. Quem pediu menos movimento não vê animação.
  const menosMovimento = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Clique comum: botão principal, sem Ctrl/⌘/Shift (que abrem em outra aba ou janela).
  const cliqueComum = (e) => e.button === 0 && !(e.ctrlKey || e.metaKey || e.shiftKey);
  const centro = (b) => [b.left + b.width / 2, b.top + b.height / 2];

  function animarLogo(marca) {
    const logo = marca.querySelector(".moldura-logo");
    logo.removeAttribute("data-anima");
    void logo.getBoundingClientRect(); // reinicia a animação se a pessoa tocar de novo
    logo.setAttribute("data-anima", "");
    return new Promise((ok) => setTimeout(() => { logo.removeAttribute("data-anima"); ok(); }, 950));
  }

  document.addEventListener("click", (e) => {
    const marca = e.target.closest(".moldura-marca");
    if (!marca || !cliqueComum(e) || menosMovimento()) return;
    e.preventDefault();
    const noInicio = location.pathname === marca.pathname;
    if (noInicio) scrollTo({ top: 0, behavior: "smooth" });
    const fim = animarLogo(marca);
    // Fora do início, a animação toca e logo depois a página muda.
    if (!noInicio) fim.then(() => { location.href = marca.href; });
  });

  // ---------- Estrela-guia do Apoiar ----------
  // Ao tocar num link para o formulário de apoio (#apoiar, como o Apoiar do cabeçalho), uma das estrelas
  // do logo sai do link, faz uma curva enquanto a página desce e pousa na palavra em destaque do título
  // ("tentar"), que ganha um sublinhado amarelo. Vindo de outra página, a estrela sai do Apoiar quando
  // o formulário aparece. Quem pediu menos movimento só pula para o formulário. CSS em moldura.css.
  const ESTRELA = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 0Q11.4 8.6 20 10Q11.4 11.4 10 20Q8.6 11.4 0 10Q8.6 8.6 10 0Z"/></svg>';
  const suave = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  // Onde a página para, com o formulário logo abaixo do topo (respeita o scroll-padding-top).
  function destinoApoio(secao) {
    const folga = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    return Math.max(0, Math.min(max, scrollY + secao.getBoundingClientRect().top - folga));
  }

  // Rolagem feita aqui (e não com behavior: "smooth") para a estrela saber onde a palavra vai estar e quando.
  function rolarAte(ate, duracao) {
    const de = scrollY;
    return new Promise((pronto) => {
      if (Math.abs(ate - de) < 2) { scrollTo(0, ate); pronto(); return; }
      const inicio = performance.now();
      const passo = (agora) => {
        const t = Math.min(1, (agora - inicio) / duracao);
        scrollTo(0, de + (ate - de) * suave(t));
        if (t < 1) requestAnimationFrame(passo); else pronto();
      };
      requestAnimationFrame(passo);
    });
  }

  // Leva a estrela de (x0, y0) até (x1, y1) na tela, numa curva, e no fim ela brilha e some.
  async function voarEstrela(x0, y0, x1, y1, duracao) {
    const astro = document.createElement("span");
    astro.className = "moldura-estrela";
    astro.innerHTML = ESTRELA;
    document.body.append(astro);
    const cx = Math.min(innerWidth * .2, x1 - 60), cy = (y0 + y1) / 2 + innerHeight * .15;
    const quadros = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      quadros.push({ transform: `translate(${x - 10}px, ${y - 10}px) rotate(${t * 360}deg) scale(${1 + Math.sin(t * Math.PI) * .9})` });
    }
    await astro.animate(quadros, { duration: duracao, easing: "cubic-bezier(.45, 0, .25, 1)", fill: "both" }).finished;
    const aqui = `translate(${x1 - 10}px, ${y1 - 10}px)`;
    await astro.animate([
      { opacity: 1, transform: `${aqui} rotate(360deg) scale(1)` },
      { opacity: 1, transform: `${aqui} rotate(400deg) scale(1.5)`, offset: .4 },
      { opacity: 0, transform: `${aqui} rotate(450deg) scale(.4)` },
    ], { duration: 520, easing: "ease-out", fill: "both" }).finished;
    astro.remove();
  }

  function sublinhar(palavra) {
    palavra.classList.remove("moldura-sublinhado");
    void palavra.offsetWidth;
    palavra.classList.add("moldura-sublinhado");
    palavra.addEventListener("animationend", () => palavra.classList.remove("moldura-sublinhado"), { once: true });
  }

  // O foco vai para o título do formulário, para quem usa teclado ou leitor de tela seguir dali.
  function focarApoio(secao) {
    const titulo = secao.querySelector("h2");
    if (!titulo) return;
    titulo.setAttribute("tabindex", "-1");
    titulo.focus({ preventScroll: true });
  }

  let estrelaVoando = false;
  document.addEventListener("click", async (e) => {
    const link = e.target.closest('a[href$="#apoiar"]');
    const secao = document.getElementById("apoiar");
    if (!link || !secao || link.pathname !== location.pathname || e.defaultPrevented || !cliqueComum(e)) return;
    e.preventDefault();
    if (estrelaVoando) return;
    history.pushState(null, "", "#apoiar");
    const para = destinoApoio(secao);
    const palavra = secao.querySelector("h2 .destaque");
    if (menosMovimento() || !palavra) { scrollTo(0, para); focarApoio(secao); return; }
    estrelaVoando = true;
    const [x0, y0] = centro(link.getBoundingClientRect());
    const p = palavra.getBoundingClientRect();
    const DURACAO = 700;
    // O ponto final é onde a palavra vai estar quando a rolagem acabar: a pontinha de cima, à direita.
    await Promise.all([
      voarEstrela(x0, y0, p.right + 6, p.top - (para - scrollY) + 4, DURACAO + 150),
      rolarAte(para, DURACAO).then(() => sublinhar(palavra)),
    ]);
    focarApoio(secao);
    estrelaVoando = false;
  });

  // Leva a estrela de (x0, y0) até a pontinha de cima, à direita, da palavra, e chama depois() quando ela
  // pousa. Palavra fora da tela: sem voo, depois() na hora.
  function pousarNa(palavra, x0, y0, duracao, depois) {
    const p = palavra.getBoundingClientRect();
    const voa = p.bottom > 0 && p.top < innerHeight;
    if (voa) voarEstrela(Math.min(x0, innerWidth - 20), Math.min(y0, innerHeight - 20), p.right + 6, p.top + 4, duracao);
    setTimeout(depois, voa ? duracao : 0);
  }

  // Chegou de outra página pelo Apoiar (/#apoiar): a estrela sai do Apoiar do cabeçalho (ou do canto de cima,
  // se ele estiver fora da tela) e pousa na palavra, que já está na tela.
  addEventListener("load", () => {
    if (location.hash !== "#apoiar" || menosMovimento()) return;
    const palavra = document.querySelector("#apoiar h2 .destaque");
    if (!palavra) return;
    setTimeout(() => {
      const b = document.querySelector(".moldura-apoiar")?.getBoundingClientRect();
      const [x0, y0] = b && b.bottom > 0 && b.width ? centro(b) : [innerWidth - 24, 0];
      pousarNa(palavra, x0, y0, 650, () => sublinhar(palavra));
    }, 150);
  });

  // ---------- Estrela entre páginas ----------
  // Todo link com data-estrela (logo, menu, barra de baixo, cartões da galeria, "Abrir o simulador", links da home e do Sobre) guarda de
  // onde a estrela sai: o ponto do toque (ou o meio do link, no teclado). A página seguinte a pousa no
  // h1 .destaque e acende o marca-texto quando ela chega. CSS em moldura.css.
  // Fase de captura: roda antes do logo, que cancela o clique para tocar a animação dele.
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-estrela]");
    if (!link || link.origin !== location.origin || link.pathname === location.pathname
      || !cliqueComum(e) || menosMovimento()) return;
    const [x, y] = e.detail ? [e.clientX, e.clientY] : centro(link.getBoundingClientRect());
    try { sessionStorage.setItem("gr-estrela", JSON.stringify({ x, y, para: link.pathname })); } catch {}
  }, true);
  let chegando = null;
  try { chegando = JSON.parse(sessionStorage.getItem("gr-estrela")); sessionStorage.removeItem("gr-estrela"); } catch {}
  if (chegando?.para === location.pathname && !menosMovimento()) {
    // Até a estrela chegar, o marca-texto fica apagado. Espera só o HTML e as fontes (o lugar do título),
    // não as imagens.
    const raiz = document.documentElement, acender = () => raiz.classList.remove("estrela-chegando");
    raiz.classList.add("estrela-chegando");
    new Promise((ok) => document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", ok) : ok())
      .then(() => document.fonts.ready)
      .then(() => requestAnimationFrame(() => {
        const palavra = document.querySelector("h1 .destaque");
        palavra ? pousarNa(palavra, chegando.x, chegando.y, 750, acender) : acender();
      }));
  }

  // ---------- Revelar ao rolar ----------
  // Todo elemento com .revelar aparece quando entra na tela (o CSS está em componentes.css).
  function revelarAoRolar() {
    const itens = document.querySelectorAll(".revelar");
    if (!itens.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }), { threshold: .12 });
    itens.forEach((el) => io.observe(el));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", revelarAoRolar);
  else revelarAoRolar();

  // ---------- Texto curto: uma frase por linha ----------
  // Em todo elemento com .frases, cada frase vira um <span class="frase"> (o CSS em componentes.css
  // põe uma por linha). Quebra depois de . ! ? … quando a próxima começa com maiúscula, então
  // "art. 108" e "R$ 1.500" ficam inteiros. Links e negritos no meio seguem com a frase deles.
  // Componente que escreve o texto depois (como <gr-contribuir>) chama window.grFrases(el).
  const FIM_DE_FRASE = /(?<=[.!?…]["”»)]?)\s+(?=["“«(]?\p{Lu})/u;
  function dividirFrases(el) {
    if (el.querySelector(":scope > .frase")) return;
    const frases = [[]];
    for (const no of [...el.childNodes]) {
      if (no.nodeType !== Node.TEXT_NODE) { frases.at(-1).push(no); continue; }
      no.textContent.split(FIM_DE_FRASE).forEach((t, i) => {
        if (i) frases.push([]);
        if (t) frases.at(-1).push(document.createTextNode(t));
      });
    }
    if (frases.length < 2) return;
    el.replaceChildren();
    frases.forEach((nos, i) => {
      const s = document.createElement("span");
      s.className = "frase";
      s.append(...nos);
      el.append(s);
      if (i < frases.length - 1) el.append(" "); // o texto copiado e o lido em voz alta continuam com espaço
    });
  }
  window.grFrases = dividirFrases;
  // O título de pergunta dos blocos Aprofundar (proposta.css) segue a mesma regra, sem precisar da classe.
  function dividirTodas() { document.querySelectorAll(".frases, .aprofundar-titulo").forEach(dividirFrases); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", dividirTodas);
  else dividirTodas();

  // ---------- Módulos carregados sob demanda (busca e modo leitura) ----------
  // Põe nome.css e nome.js na página uma vez só e espera os dois.
  // Se o script falhar, a próxima chamada tenta de novo.
  const carregando = {};
  function carregarModulo(nome, versao) {
    if (carregando[nome]) return carregando[nome];
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = PASTA + nome + ".css?v=" + versao;
    const cssPronto = new Promise((ok) => { css.onload = ok; css.onerror = ok; });
    document.head.appendChild(css);
    carregando[nome] = Promise.all([cssPronto, new Promise((ok, erro) => {
      const s = document.createElement("script");
      s.src = PASTA + nome + ".js?v=" + versao;
      s.onload = ok;
      s.onerror = () => { carregando[nome] = null; css.remove(); erro(); };
      document.head.appendChild(s);
    })]);
    return carregando[nome];
  }

  // ---------- Busca ----------
  // A lupa carrega busca.js + busca.css só no primeiro toque.
  const VERSAO_BUSCA = "dev"; // o deploy troca pelo hash (scripts/versao/carimbar.py)
  const carregarBusca = () => carregarModulo("busca", VERSAO_BUSCA);
  function abrirBusca() {
    carregarBusca().then(() => window.GRBusca.abrir(), () => { location.href = RAIZ + "projetos/"; });
  }
  // Adianta o download quando o dedo ou o mouse chega perto da lupa.
  // Os ouvintes saem assim que o índice começa a baixar.
  const adiantar = new AbortController();
  ["pointerover", "touchstart", "focusin"].forEach((ev) => document.addEventListener(ev, (e) => {
    if (!e.target.closest || !e.target.closest("[data-buscar]")) return;
    adiantar.abort();
    carregarBusca().then(() => window.GRBusca.carregar()).catch(() => {});
  }, { passive: true, signal: adiantar.signal }));
  // Atalho de teclado: "/" abre a busca (fora de campos de texto).
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    abrirBusca();
  });

  class Rodape extends HTMLElement {
    connectedCallback() {
      if (this.dataset.pronto) return;
      this.dataset.pronto = "1";
      this.innerHTML = `
        <footer class="moldura-rodape">
          <div class="moldura-rodape-dentro">
            <div>
              <strong>Gabriel Rodrigues</strong>
              <p>${T.missao}</p>
            </div>
            <ul>
              <li><a href="${RAIZ}#apoiar">${T.rodape[0]}</a></li>
              <li><a href="https://galera.club/gabriel">galera.club/gabriel</a></li>
              <li><a href="https://github.com/gabriel-rodrigues-42/gabriel-rodrigues">${T.rodape[1]}</a></li>
              <li><a href="${RAIZ}privacidade/">${T.rodape[2]}</a> · <a href="#" data-cookies>${T.rodape[3]}</a> · <a href="/design-system/">${T.rodape[4]}</a></li>
            </ul>
            <div class="moldura-ajustes">
              <div class="moldura-idioma" role="group" aria-label="${T.idiomaRotulo}">
                <a href="${EN ? outroIdioma() : location.pathname}" lang="pt-BR" hreflang="pt-BR" title="Ler em português"${EN ? "" : ' aria-current="true"'} data-idioma="pt">PT</a>
                <a href="${EN ? location.pathname : outroIdioma()}" lang="en" hreflang="en" title="Read in English"${EN ? ' aria-current="true"' : ""} data-idioma="en">EN</a>
              </div>
              <button type="button" class="moldura-leitura" aria-pressed="${leituraLigada()}" title="${T.leituraTitulo}" data-modo-leitura-botao>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.2 6.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                <span>${T.leitura}</span>
                <span class="moldura-chave" aria-hidden="true"></span>
              </button>
            </div>
            <p class="moldura-aviso">${T.aviso}</p>
          </div>
        </footer>`;
    }
  }

  // ---------- Modo leitura ----------
  // Ligado no rodapé, carrega leitor.js + leitor.css, que põem um ▶ em cada página e seção
  // e mostram as legendas. A escolha fica no navegador (localStorage).
  const CHAVE_LEITURA = "gr-modo-leitura"; // "ligado" | ausente
  const VERSAO_LEITOR = "dev"; // o deploy troca pelo hash (scripts/versao/carimbar.py)
  function leituraLigada() { try { return localStorage.getItem(CHAVE_LEITURA) === "ligado"; } catch { return false; } }
  function salvarLeitura(ligada) {
    try { ligada ? localStorage.setItem(CHAVE_LEITURA, "ligado") : localStorage.removeItem(CHAVE_LEITURA); } catch { /* sem armazenamento: vale só nesta página */ }
  }

  const carregarLeitor = () => carregarModulo("leitor", VERSAO_LEITOR);

  function aplicarLeitura(ligada) {
    document.querySelectorAll("[data-modo-leitura-botao]").forEach((b) => b.setAttribute("aria-pressed", String(ligada)));
    if (ligada) carregarLeitor().then(() => window.GRLeitor.ligar(), () => {});
    else if (window.GRLeitor) window.GRLeitor.desligar();
  }

  if (leituraLigada()) aplicarLeitura(true);

  // ---------- Medição (Google Tag Manager) só com consentimento ----------
  // LGPD: nada de Google até a pessoa aceitar. Com o aceite, o GTM carrega e o Consent Mode
  // libera só a medição de visitas (analytics_storage); anúncios ficam sempre negados.
  // A escolha fica no navegador (localStorage) e pode ser mudada pelo link "Cookies" do rodapé.
  const GTM_ID = "GTM-KQKJVCCZ";
  const CHAVE = "gr-consentimento"; // "aceito" | "recusado"

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });

  const lerEscolha = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
  const salvarEscolha = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* sem armazenamento: pergunta de novo na próxima visita */ } };

  let gtmCarregado = false;
  function carregarGtm() {
    if (gtmCarregado) return;
    gtmCarregado = true;
    gtag("consent", "update", { analytics_storage: "granted" });
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(s);
  }

  // Eventos de medição (GA4, pelo GTM). Só saem com o aceite da pílula de cookies: sem aceite,
  // nada vai para o dataLayer. Nunca mande dado pessoal (nome, email, cidade, valor do simulador):
  // só o nome do evento e de que página ou proposta ele veio. Lista e nomes em
  // docs/medicao.md, junto com o passo a passo do GTM e dos eventos-chave no GA4.
  // Uso: window.grMedir("apoio_proposta", { proposta: "cidade-esponja" }).
  window.grMedir = (evento, params = {}) => {
    if (lerEscolha() !== "aceito") return;
    window.dataLayer.push({ event: evento, idioma: EN ? "en" : "pt", ...params });
  };
  // Atalho para o evento "share" (nome recomendado pelo Google): metodo é whatsapp, threads,
  // facebook, x, nativo (menu do aparelho), copiar_link ou imagem.
  window.grCompartilhou = (metodo, tipo, item = location.pathname) =>
    window.grMedir("share", { method: metodo, content_type: tipo, item_id: item });

  // Links de compartilhar que já existem no HTML (WhatsApp, Threads, Facebook, X) contam sozinhos.
  const REDES = [["wa.me", "whatsapp"], ["api.whatsapp.com", "whatsapp"], ["threads.net", "threads"], ["threads.com", "threads"],
    ["facebook.com", "facebook"], ["x.com", "x"], ["twitter.com", "x"]];
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href^='https://']");
    if (!a) return;
    let u;
    try { u = new URL(a.href); } catch { return; }
    const rede = REDES.find(([h]) => u.hostname === h || u.hostname.endsWith("." + h));
    const ehPartilha = rede && (rede[1] === "whatsapp" || /intent|share/.test(u.pathname));
    if (!rede || !ehPartilha) return;
    const tipo = a.closest("[data-medir-tipo]")?.dataset.medirTipo || (location.pathname.includes("/projetos/") ? "proposta" : "pagina");
    window.grCompartilhou(rede[1], tipo);
  }, true);

  // Biscoito de chocolate que leva três mordidas (máscara com três círculos que crescem) e solta farelos.
  const BISCOITO = `<svg class="moldura-biscoito" viewBox="0 0 40 40" aria-hidden="true">
      <mask id="moldura-mordidas"><rect width="40" height="40" fill="#fff"/>
        <circle class="m1" cx="35" cy="9" r="8.5"/><circle class="m2" cx="39" cy="20" r="8.5"/><circle class="m3" cx="36" cy="31" r="8.5"/></mask>
      <g mask="url(#moldura-mordidas)">
        <circle cx="20" cy="20" r="17" class="massa"/>
        <circle cx="13" cy="13" r="2.4" class="gota"/><circle cx="22" cy="10" r="1.8" class="gota"/><circle cx="11" cy="23" r="2" class="gota"/>
        <circle cx="19" cy="20" r="2.2" class="gota"/><circle cx="26" cy="27" r="2.4" class="gota"/><circle cx="16" cy="30" r="1.7" class="gota"/><circle cx="28" cy="16" r="1.6" class="gota"/>
      </g>
      <circle class="farelo f1" cx="33" cy="12" r="1.2"/><circle class="farelo f2" cx="36" cy="21" r="1"/><circle class="farelo f3" cx="33" cy="30" r="1.3"/>
    </svg>`;

  // Pílula pequena no canto: só a pergunta, "?" para os detalhes e Não/Sim com o mesmo peso
  // (mesmo tamanho, mesma cor), como pede o guia de cookies da ANPD. Nunca cobre o painel de apoio.
  function mostrarAviso() {
    if (document.querySelector(".moldura-cookies")) return;
    const aviso = document.createElement("div");
    aviso.className = "moldura-cookies";
    aviso.setAttribute("role", "region");
    aviso.setAttribute("aria-label", T.cookiesRotulo);
    aviso.innerHTML = `
      <p>${T.cookiesCurto} <a class="moldura-cookies-info" href="${RAIZ}privacidade/#cookies" aria-label="${T.saibaMais}: ${T.cookies}" title="${T.cookies}">?</a></p>
      <div class="moldura-cookies-botoes">
        <button type="button" data-escolha="recusado">${T.nao}</button>
        <button type="button" data-escolha="aceito">${T.sim}</button>
      </div>`;
    aviso.addEventListener("click", (e) => {
      const b = e.target.closest("[data-escolha]");
      if (!b) return;
      const escolha = b.dataset.escolha;
      salvarEscolha(escolha);
      if (escolha === "aceito") carregarGtm();
      // Depois de QUALQUER resposta, a mesma mordida no biscoito (menos de 1 s) e a pílula some.
      // É igual para Sim e Não, para não premiar o aceite (guia de cookies da ANPD).
      const fim = () => {
        aviso.remove();
        if (escolha === "recusado" && gtmCarregado) location.reload(); // recusou depois de aceitar: recarrega sem o GTM
      };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { fim(); return; }
      aviso.classList.add("moldura-cookies-mordida");
      aviso.setAttribute("aria-live", "polite");
      aviso.innerHTML = `${BISCOITO}<p>${T.cookiesAnotado}</p>`;
      setTimeout(fim, 1300);
    });
    document.body.appendChild(aviso);
  }

  const escolha = lerEscolha();
  if (escolha === "aceito") carregarGtm();
  document.addEventListener("DOMContentLoaded", () => { if (!lerEscolha()) mostrarAviso(); });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-buscar]")) { abrirBusca(); return; }
    const botaoLeitura = e.target.closest("[data-modo-leitura-botao]");
    if (botaoLeitura) {
      const ligada = botaoLeitura.getAttribute("aria-pressed") !== "true";
      salvarLeitura(ligada);
      aplicarLeitura(ligada);
      return;
    }
    // Troca de idioma: recalcula na hora, para levar junto o # atual (ex.: respostas do /caminho/).
    const idioma = e.target.closest(".moldura-idioma a:not([aria-current])");
    if (idioma) idioma.href = outroIdioma();
    if (!e.target.closest("[data-cookies]")) return;
    e.preventDefault();
    mostrarAviso();
  });

  if (!customElements.get("gr-cabecalho")) customElements.define("gr-cabecalho", Cabecalho);
  if (!customElements.get("gr-rodape")) customElements.define("gr-rodape", Rodape);

  // ---------- [TEMPORÁRIO PR #137] Seletor de 3 modos de título (Cartola / Curta / Lista) ----------
  const CHAVE_MODO = "gr_modo_titulo";
  const MODOS_VALIDOS = new Set(["1", "2", "3"]);
  function lerModoTitulo() {
    try {
      const q = new URLSearchParams(location.search).get("modo");
      if (MODOS_VALIDOS.has(q)) { localStorage.setItem(CHAVE_MODO, q); return q; }
      const salvo = localStorage.getItem(CHAVE_MODO);
      if (MODOS_VALIDOS.has(salvo)) return salvo;
    } catch {}
    return "1";
  }
  function faixaTamanhoTitulo(texto) {
    const t = (texto || "").trim();
    const maior = Math.max(0, ...t.split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "").length));
    if (t.length <= 34 && maior <= 12) return "curto";
    if (t.length <= 52 && maior <= 14) return "medio";
    return "longo";
  }
  const modoInicial = lerModoTitulo();
  document.documentElement.dataset.modoTitulo = modoInicial;

  function iniciarSeletorModos() {
    const mSlug = location.pathname.match(/^\/(?:en\/)?projetos\/([a-z0-9-]+)\/?$/);
    const slug = mSlug && mSlug[1] !== "_modelo" ? mSlug[1] : "";
    const temGaleria = !!document.querySelector("gr-propostas");
    if (!temGaleria && !slug) return;

    const L = EN ? "en" : "pt";
    const h1 = slug ? document.querySelector("main header h1") : null;
    const h1Original = h1 ? h1.innerHTML : "";
    const h1TextoOriginal = h1 ? h1.textContent.trim() : "";
    let propostaAtual = null;
    let cartolaEl = null;

    function aplicarNaPagina(modo) {
      if (!h1) return;
      if (propostaAtual && propostaAtual.cartola && propostaAtual.cartola[L] && !cartolaEl) {
        cartolaEl = document.createElement("span");
        cartolaEl.className = "proposta-cartola";
        cartolaEl.textContent = propostaAtual.cartola[L];
        h1.parentNode.insertBefore(cartolaEl, h1);
      }
      const curto = propostaAtual && propostaAtual.tituloCurto && propostaAtual.tituloCurto[L];
      if (modo === "2" && curto && curto.replace(/\.$/, "") !== h1TextoOriginal.replace(/\.$/, "")) {
        const partes = curto.split(FIM_DE_FRASE);
        h1.replaceChildren();
        if (partes.length >= 2) {
          h1.append(document.createTextNode(partes[0] + " "));
          const linha = document.createElement("span");
          linha.className = "linha";
          const dest = document.createElement("span");
          dest.className = "destaque";
          dest.textContent = partes.slice(1).join(" ");
          linha.append(dest);
          h1.append(linha);
        } else {
          const idx = curto.indexOf(": ");
          if (idx > 0) {
            h1.append(document.createTextNode(curto.slice(0, idx + 2)));
            const dest = document.createElement("span");
            dest.className = "destaque";
            dest.textContent = curto.slice(idx + 2);
            h1.append(dest);
          } else {
            h1.textContent = curto;
          }
        }
      } else {
        h1.innerHTML = h1Original;
      }
      h1.dataset.tam = faixaTamanhoTitulo(h1.textContent);
    }

    if (h1) {
      h1.dataset.tam = faixaTamanhoTitulo(h1.textContent);
      const carregarProposta = () => {
        propostaAtual = (window.PROPOSTAS || []).find((p) => p.id === slug) || null;
        aplicarNaPagina(document.documentElement.dataset.modoTitulo || "1");
      };
      if (window.PROPOSTAS) carregarProposta();
      else {
        const s = document.createElement("script");
        s.src = "/projetos/propostas.js";
        s.onload = carregarProposta;
        document.head.appendChild(s);
      }
    }

    const rotulos = EN
      ? [["1", "1 · Kicker"], ["2", "2 · Short"], ["3", "3 · List"]]
      : [["1", "1 · Cartola"], ["2", "2 · Curta"], ["3", "3 · Lista"]];
    const pilula = document.createElement("div");
    pilula.className = "modo-pilula";
    pilula.setAttribute("role", "group");
    pilula.setAttribute("aria-label", EN ? "Title layout mode" : "Modo de teste dos títulos");
    const botoes = rotulos.map(([valor, texto]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = texto;
      b.dataset.modo = valor;
      b.setAttribute("aria-pressed", String(valor === (document.documentElement.dataset.modoTitulo || "1")));
      b.addEventListener("click", () => {
        document.documentElement.dataset.modoTitulo = valor;
        try { localStorage.setItem(CHAVE_MODO, valor); } catch {}
        try {
          const u = new URL(location.href);
          u.searchParams.set("modo", valor);
          history.replaceState(null, "", u);
        } catch {}
        botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        aplicarNaPagina(valor);
        window.dispatchEvent(new CustomEvent("gr-modo-titulo", { detail: { modo: valor } }));
      });
      return b;
    });
    pilula.append(...botoes);
    document.body.appendChild(pilula);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarSeletorModos);
  else iniciarSeletorModos();
})();
