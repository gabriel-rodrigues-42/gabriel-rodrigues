// Botão Play "Anel Vivo" no avatar da Home e do Sobre + pílula + modal YouTube (16:9 no computador e Short 9:16 no celular).
(function () {
  "use strict";

  const VIDEOS = {
    completo: "9DdOGTlp0wo",
    curto: "QzeBsK53BF0",
  };

  const EN =
    /^en\b/i.test(document.documentElement.lang) ||
    location.pathname === "/en" ||
    location.pathname.startsWith("/en/");

  const T = EN
    ? {
        ariaBotao: "Watch The Code of Laws video",
        pilula: "Watch video",
        titulo: "The Code of Laws",
        chamadaForte: "Politics doesn't have to be a black box.",
        chamadaResto:
          "Watch the video and help improve every proposal like an open-source project. (Portuguese audio, captions on YouTube.)",
        girar: "Rotate your phone horizontally for full screen.",
        verCompleto: "Watch full video",
        verCurto: "Watch short version",
        fechar: "Close",
        fecharAviso: "Dismiss tip",
        privacidade: "No YouTube cookies until Play.",
        abrirYt: "Open on YouTube ↗",
      }
    : {
        ariaBotao: "Assistir ao vídeo O Código das Leis",
        pilula: "Assista ao vídeo",
        titulo: "O Código das Leis",
        chamadaForte: "A política não precisa ser caixa-preta.",
        chamadaResto:
          "Assista ao vídeo e ajude a melhorar cada proposta como num projeto de código aberto.",
        girar: "Gire o celular na horizontal para ver em tela cheia.",
        verCompleto: "Ver vídeo completo",
        verCurto: "Ver versão curta",
        fechar: "Fechar",
        fecharAviso: "Fechar aviso",
        privacidade: "Sem cookies do YouTube até clicar Play.",
        abrirYt: "Abrir no YouTube ↗",
      };

  const PLAY_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="margin-left:2px"><polygon points="6,4 21,12 6,20"/></svg>';

  function ehCelularRetrato() {
    return window.matchMedia("(max-width: 720px) and (orientation: portrait)").matches;
  }

  function urlYoutube(modo) {
    return modo === "curto"
      ? `https://youtube.com/shorts/${VIDEOS.curto}`
      : `https://youtu.be/${VIDEOS.completo}`;
  }

  function criarPilula(classeExtra) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `av-pilula ${classeExtra}`;
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = `<span class="av-pilula-ponto" aria-hidden="true"></span><span>${T.pilula}</span>`;
    return btn;
  }

  function criarIframeYoutube(modo) {
    const iframe = document.createElement("iframe");
    const id = VIDEOS[modo] || VIDEOS.completo;
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    iframe.title = T.titulo;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    return iframe;
  }

  function criarModal() {
    const modal = document.createElement("dialog");
    modal.className = "av-modal";
    modal.dataset.modo = "completo";
    modal.setAttribute("aria-label", T.titulo);
    modal.innerHTML = `
      <div class="av-modal-caixa" tabindex="-1">
        <div class="av-modal-topo-bloco">
          <div class="av-modal-topo">
            <img class="av-modal-mini-foto" src="/design-system/img/gabriel-foto.jpg" alt="" width="38" height="38">
            <h2 class="av-modal-titulo">${T.titulo}</h2>
          </div>
          <p class="av-chamada"><strong>${T.chamadaForte}</strong>${T.chamadaResto}</p>
        </div>

        <div class="av-meio">
          <div class="av-video-palco"></div>
        </div>

        <div class="av-modal-rodape">
          <div class="av-girar" hidden>
            <div class="av-girar-texto">
              <svg class="av-celular-icone" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="6" y="2" width="12" height="20" rx="2.5"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
              </svg>
              <span>${T.girar}</span>
            </div>
            <button type="button" class="av-girar-fechar" aria-label="${T.fecharAviso}">✕</button>
          </div>

          <div class="av-modal-rodape-linha">
            <div class="av-modal-meta">
              <span>${T.privacidade}</span>
              <a class="av-modal-yt" href="${urlYoutube("completo")}" target="_blank" rel="noopener noreferrer">${T.abrirYt}</a>
            </div>
            <div class="av-modal-acoes">
              <button type="button" class="av-modal-alternar">${T.verCurto}</button>
              <button type="button" class="av-modal-fechar">${T.fechar}</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function montar() {
    const secao = document.querySelector(".apresentacao");
    const foto = secao?.querySelector(".apresentacao-foto");
    if (!secao || !foto || foto.closest(".av-palco")) return;

    let avisoDispensado = false;
    let modoAtual = "completo";

    // Usa <figure> (não <div>) para não casar com .abertura > div { container-type: inline-size } no Sobre.
    const palco = document.createElement("figure");
    palco.className = "av-palco";

    const gatilho = document.createElement("button");
    gatilho.type = "button";
    gatilho.className = "av-gatilho";
    gatilho.setAttribute("aria-label", T.ariaBotao);
    gatilho.setAttribute("aria-haspopup", "dialog");

    const halo = document.createElement("span");
    halo.className = "av-halo";
    halo.setAttribute("aria-hidden", "true");

    const play = document.createElement("span");
    play.className = "av-play";
    play.setAttribute("aria-hidden", "true");
    play.innerHTML = PLAY_SVG;

    foto.parentNode.insertBefore(palco, foto);
    gatilho.append(halo, foto, play);

    const pilulaDesk = criarPilula("av-pilula-desktop");
    palco.append(gatilho, pilulaDesk);

    const selo = secao.querySelector(".selo");
    let pilulaMob = null;
    if (selo && !selo.parentElement.classList.contains("av-selo-linha")) {
      const linha = document.createElement("div");
      linha.className = "av-selo-linha";
      selo.parentNode.insertBefore(linha, selo);

      pilulaMob = criarPilula("av-pilula-mobile");
      const sep = document.createElement("span");
      sep.className = "av-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "-";

      linha.append(pilulaMob, sep, selo);
    }

    const modal = criarModal();
    const modalCaixa = modal.querySelector(".av-modal-caixa");
    const videoPalco = modal.querySelector(".av-video-palco");
    const girarBanner = modal.querySelector(".av-girar");
    const linkYt = modal.querySelector(".av-modal-yt");
    const btnAlternar = modal.querySelector(".av-modal-alternar");
    const btnFechar = modal.querySelector(".av-modal-fechar");
    const btnFecharGirar = modal.querySelector(".av-girar-fechar");

    function atualizarAvisoGirar() {
      girarBanner.hidden = avisoDispensado || modoAtual !== "completo" || !ehCelularRetrato();
    }

    function aplicarModo(modo) {
      modoAtual = modo === "curto" ? "curto" : "completo";
      modal.dataset.modo = modoAtual;
      linkYt.href = urlYoutube(modoAtual);
      btnAlternar.textContent = modoAtual === "curto" ? T.verCompleto : T.verCurto;
      atualizarAvisoGirar();
      videoPalco.replaceChildren(criarIframeYoutube(modoAtual));
    }

    function abrirModal() {
      avisoDispensado = false;
      const modoInicial = ehCelularRetrato() ? "curto" : "completo";
      aplicarModo(modoInicial);
      document.documentElement.classList.add("av-modal-aberto");
      if (typeof modal.showModal === "function") {
        modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      modalCaixa.focus({ preventScroll: true });
      if (typeof window.grMedir === "function") {
        window.grMedir("manifesto_video_abrir", {
          pagina: location.pathname,
          formato: modoInicial,
        });
      }
    }

    function limparModal() {
      videoPalco.replaceChildren();
      document.documentElement.classList.remove("av-modal-aberto");
    }

    function fecharModal() {
      limparModal();
      if (modal.open) modal.close();
    }

    gatilho.addEventListener("click", abrirModal);
    pilulaDesk.addEventListener("click", abrirModal);
    pilulaMob?.addEventListener("click", abrirModal);
    btnAlternar.addEventListener("click", () => {
      avisoDispensado = false;
      aplicarModo(modoAtual === "curto" ? "completo" : "curto");
    });
    btnFechar.addEventListener("click", fecharModal);
    btnFecharGirar.addEventListener("click", () => {
      avisoDispensado = true;
      atualizarAvisoGirar();
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) fecharModal();
    });
    modal.addEventListener("close", limparModal);

    window.addEventListener("resize", atualizarAvisoGirar);
    window.addEventListener("orientationchange", atualizarAvisoGirar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montar, { once: true });
  } else {
    montar();
  }
})();
