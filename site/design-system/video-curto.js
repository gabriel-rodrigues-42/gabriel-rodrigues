// Hoje sem uso nas páginas: os vídeos estão pausados. Para religar, veja docs/videos-no-site.md.
//
// Cartão de vídeo: toca o vídeo completo (16:9) ou o YouTube Short (9:16) dentro da página,
// sem mandar a pessoa embora e trocando automaticamente na data de estreia definida em videos.json.
//
// Uso, no <head>:
//   <link rel="stylesheet" href="/design-system/video-curto.css">
//   <script src="/design-system/video-curto.js" defer></script>
// e no lugar do cartão (de preferência logo depois da abertura):
//   <a class="video-curto" data-video="sobre" href="https://youtu.be/ID">
//     <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
//     <span><strong>Prefere ver em vídeo?</strong><span class="suave">Assista ao vídeo completo.</span></span>
//   </a>
//
// Ao tocar, abre uma janela (<dialog>) com o player do youtube-nocookie.com.
// O player só carrega no toque: antes disso, nenhum peso e nenhum cookie do YouTube.
// Sem JavaScript, o link abre direto no YouTube. Os textos seguem o lang da página (pt ou en).

(function () {
  "use strict";

  const VERSAO_VIDEOS = "";
  const en = document.documentElement.lang.startsWith("en");
  const T = en
    ? {
        fechar: "Close video",
        fora: "Open on YouTube",
        titulo: "Video on YouTube",
        verCurto: (d, resumo) =>
          resumo
            ? d
              ? `Watch the quick summary (${d})`
              : "Watch the quick summary"
            : d
              ? `Watch the phone version (${d})`
              : "Watch the phone version",
        verCompleto: (d) => (d ? `Watch the full video (${d})` : "Watch the full video"),
        subAmbos: (dc) =>
          dc ? `Full video (${dc}) or phone version, in\u00a0Portuguese.` : "Full video or phone version, in\u00a0Portuguese.",
        subAmbosResumo: (dc, dr, telaGrande) =>
          telaGrande
            ? dc && dr
              ? `Full video (${dc}) or quick summary (${dr}), in\u00a0Portuguese.`
              : "Full video or quick summary, in\u00a0Portuguese."
            : dc && dr
              ? `Quick summary (${dr}). The full video (${dc}) explains everything, in\u00a0Portuguese.`
              : "Quick summary. The full video explains everything, in\u00a0Portuguese.",
        subCompleto: (d) => (d ? `Watch the full video (${d}, in\u00a0Portuguese).` : "Watch the full video (in\u00a0Portuguese)."),
        subCurto: (d, resumo) =>
          resumo && d
            ? `Watch the quick summary (${d}, in\u00a0Portuguese).`
            : d
              ? `Watch the short video (${d}, in\u00a0Portuguese).`
              : "Watch the short video (in\u00a0Portuguese).",
      }
    : {
        fechar: "Fechar vídeo",
        fora: "Abrir no YouTube",
        titulo: "Vídeo no YouTube",
        verCurto: (d, resumo) =>
          resumo
            ? d
              ? `Ver resumo rápido (${d})`
              : "Ver resumo rápido"
            : d
              ? `Ver versão para celular (${d})`
              : "Ver versão para celular",
        verCompleto: (d) => (d ? `Ver vídeo completo (${d})` : "Ver vídeo completo"),
        subAmbos: (dc) => (dc ? `Vídeo completo (${dc}) ou versão para celular.` : "Vídeo completo ou versão para celular."),
        subAmbosResumo: (dc, dr, telaGrande) =>
          telaGrande
            ? dc && dr
              ? `Vídeo completo (${dc}) ou resumo rápido (${dr}).`
              : "Vídeo completo ou resumo rápido."
            : dc && dr
              ? `Resumo rápido (${dr}). O completo (${dc}) explica tudo.`
              : "Resumo rápido. O vídeo completo explica tudo.",
        subCompleto: (d) => (d ? `Assista ao vídeo completo (${d}).` : "Assista ao vídeo completo."),
        subCurto: (d, resumo) =>
          resumo && d
            ? `Assista ao resumo rápido (${d}).`
            : d
              ? `Assista ao vídeo curto (${d}).`
              : "Assista ao vídeo curto do Gabriel.",
      };

  function agoraMs() {
    if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
      const sim = new URLSearchParams(location.search).get("simular_data");
      const ms = sim ? Date.parse(sim) : NaN;
      if (!Number.isNaN(ms)) return ms;
    }
    return Date.now();
  }

  function idDoLink(href) {
    try {
      const u = new URL(href);
      const m = u.pathname.match(/^\/(?:shorts|embed)\/([\w-]{6,})/);
      if (m) return { id: m[1], formato: u.pathname.startsWith("/shorts/") ? "curto" : "completo" };
      if (u.hostname === "youtu.be") {
        const id = u.pathname.slice(1);
        return id ? { id, formato: "completo" } : null;
      }
      const v = u.searchParams.get("v");
      return v ? { id: v, formato: "completo" } : null;
    } catch {
      return null;
    }
  }

  function urlDoVideo(id, formato) {
    return formato === "curto"
      ? "https://youtube.com/shorts/" + encodeURIComponent(id)
      : "https://youtu.be/" + encodeURIComponent(id);
  }

  function itemDisponivel(item, agora) {
    if (!item) return null;
    const estreiaMs = item.estreia ? Date.parse(item.estreia) : 0;
    if (item.id && (Number.isNaN(estreiaMs) || agora >= estreiaMs)) {
      return { id: item.id, duracao: item.duracao || "", resumo: Boolean(item.resumo), anterior: false };
    }
    if (item.anterior) {
      return { id: item.anterior, duracao: "", resumo: Boolean(item.resumo), anterior: true };
    }
    return null;
  }

  const mqTelaGrande = window.matchMedia("(min-width: 720px)");

  function resolverSlot(entrada, agora) {
    const completo = itemDisponivel(entrada.completo, agora);
    let curto = itemDisponivel(entrada.curto, agora);
    const telaGrande = mqTelaGrande.matches;
    // Entre a estreia do vídeo completo e a do Short novo:
    // no computador mostra só o completo; no celular mantém o Short antigo (ex.: caminho),
    // exceto quando o Short novo é um resumo atualizado (ex.: FSRI), caso em que o antigo sai já na estreia do completo.
    if (completo && curto && curto.anterior && (telaGrande || curto.resumo)) curto = null;
    if (!completo && !curto) return null;

    // Computador prioriza o vídeo completo (16:9); celular prioriza o vertical (9:16) quando ambos estão no ar.
    const principal =
      completo && curto
        ? telaGrande
          ? { ...completo, formato: "completo" }
          : { ...curto, formato: "curto" }
        : completo
          ? { ...completo, formato: "completo" }
          : { ...curto, formato: "curto" };

    return { completo, curto, principal, telaGrande };
  }

  const slotsResolvidos = new WeakMap();

  function aplicarCatalogo(catalogo) {
    const agora = agoraMs();
    document.querySelectorAll("a.video-curto[data-video]").forEach((link) => {
      const chave = link.dataset.video;
      const entrada = catalogo && catalogo[chave];
      if (!entrada) return;

      const res = resolverSlot(entrada, agora);
      if (!res) {
        link.hidden = true;
        return;
      }

      link.hidden = false;
      link.href = urlDoVideo(res.principal.id, res.principal.formato);
      slotsResolvidos.set(link, res);

      const sub = link.querySelector("span.suave");
      if (sub) {
        if (res.completo && res.curto) {
          sub.textContent = res.curto.resumo
            ? T.subAmbosResumo(res.completo.duracao, res.curto.duracao, res.telaGrande)
            : T.subAmbos(res.completo.duracao);
        } else if (res.completo) {
          sub.textContent = T.subCompleto(res.completo.duracao);
        } else {
          sub.textContent = T.subCurto(res.curto.duracao, res.curto.resumo);
        }
      }
    });
  }

  let janela, tela, fora, alternar;
  let estadoAtual = null;

  function carregarNoPlayer(id, formato) {
    tela.classList.toggle("widescreen", formato === "completo");
    const quadro = document.createElement("iframe");
    quadro.src =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(id) +
      "?autoplay=1&playsinline=1&rel=0";
    quadro.title = T.titulo;
    quadro.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    quadro.allowFullscreen = true;
    quadro.referrerPolicy = "strict-origin-when-cross-origin";
    tela.replaceChildren(quadro);
    fora.href = urlDoVideo(id, formato);
  }

  function atualizarBotaoAlternar() {
    if (!estadoAtual || !estadoAtual.outro) {
      alternar.hidden = true;
      return;
    }
    alternar.hidden = false;
    alternar.textContent =
      estadoAtual.outro.formato === "curto"
        ? T.verCurto(estadoAtual.outro.duracao, estadoAtual.outro.resumo)
        : T.verCompleto(estadoAtual.outro.duracao);
  }

  function montarJanela() {
    janela = document.createElement("dialog");
    janela.className = "video-curto-janela";
    janela.setAttribute("aria-label", T.titulo);
    janela.innerHTML =
      '<div class="caixa"><div class="tela"></div><div class="acoes">' +
      '<button type="button" class="fechar"></button>' +
      '<button type="button" class="alternar" hidden></button>' +
      '<a class="fora" rel="noopener"></a></div></div>';
    tela = janela.querySelector(".tela");
    fora = janela.querySelector(".fora");
    alternar = janela.querySelector(".alternar");
    const fechar = janela.querySelector(".fechar");
    fechar.textContent = T.fechar;
    fora.textContent = T.fora;
    fechar.addEventListener("click", () => janela.close());
    alternar.addEventListener("click", () => {
      if (!estadoAtual || !estadoAtual.outro) return;
      const prox = estadoAtual.outro;
      estadoAtual = { atual: prox, outro: estadoAtual.atual };
      carregarNoPlayer(prox.id, prox.formato);
      atualizarBotaoAlternar();
    });
    // Tocar fora do vídeo também fecha.
    janela.addEventListener("click", (e) => {
      if (e.target === janela) janela.close();
    });
    janela.addEventListener("close", () => {
      tela.replaceChildren();
      estadoAtual = null;
    });
    document.body.append(janela);
  }

  function abrir(atual, outro) {
    if (!janela) montarJanela();
    estadoAtual = { atual, outro: outro || null };
    carregarNoPlayer(atual.id, atual.formato);
    atualizarBotaoAlternar();
    janela.showModal();
  }

  document.addEventListener("click", (e) => {
    const link = e.target.closest("a.video-curto");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (typeof HTMLDialogElement !== "function") return;

    const slot = slotsResolvidos.get(link);
    if (slot) {
      e.preventDefault();
      const atual = slot.principal;
      const outro =
        slot.completo && slot.curto
          ? atual.formato === "completo"
            ? { ...slot.curto, formato: "curto" }
            : { ...slot.completo, formato: "completo" }
          : null;
      abrir(atual, outro);
      return;
    }

    const info = idDoLink(link.href);
    if (!info) return;
    e.preventDefault();
    abrir({ id: info.id, formato: info.formato, duracao: "" }, null);
  });

  if (document.querySelector("a.video-curto[data-video]")) {
    const url = "/design-system/videos.json" + (VERSAO_VIDEOS ? "?v=" + VERSAO_VIDEOS : "");
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((cat) => {
        if (!cat) return;
        aplicarCatalogo(cat);
        if (typeof mqTelaGrande.addEventListener === "function") {
          mqTelaGrande.addEventListener("change", () => aplicarCatalogo(cat));
        }
      })
      .catch(() => {});
  }
})();
