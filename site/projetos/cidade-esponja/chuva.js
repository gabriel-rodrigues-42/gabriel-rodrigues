// Onde alaga? Chuva prevista para Goiânia nas próximas 24 horas (Open-Meteo, licença CC BY 4.0).
//
// Busca a previsão hora a hora direto no navegador, desenha um gráfico de barras (mm por hora) e
// compara a hora mais forte com o único limite que tem fonte: a Marginal Botafogo fecha com 25 a 35 mm
// em menos de uma hora (O Hoje, 2025). O botão leva essa chuva para o simulador da Marginal.
// Publica window.ondeAlagaChuva = { max, hora } para a ficha da região. Se a previsão falhar,
// o cartão continua escondido e o resto da página funciona igual.
(() => {
  const secao = document.getElementById("chuva-hoje");
  const caixa = document.getElementById("chuva-conteudo");
  if (!secao || !caixa) return;
  const EN = document.documentElement.lang.startsWith("en");
  const LOC = EN ? "en-US" : "pt-BR";
  const URL_PREVISAO = "https://api.open-meteo.com/v1/forecast?latitude=-16.68&longitude=-49.26"
    + "&hourly=precipitation,precipitation_probability&timezone=America%2FSao_Paulo&forecast_days=2";
  const LIMITE = 25;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const mm = (v) => v.toLocaleString(LOC, { maximumFractionDigits: 1 });
  const hora = (iso) => (EN ? `${iso.slice(11, 13)}:00` : `${iso.slice(11, 13)}h`);
  const dia = (iso, hoje) => (iso.slice(0, 10) === hoje ? (EN ? "today" : "hoje") : (EN ? "tomorrow" : "amanhã"));

  const T = EN ? {
    limiteRotulo: "25 mm: Marginal usually closes",
    chanceAria: (p) => `, ${p}% chance`,
    graficoAria: "Hourly forecast rainfall for the next 24 hours, in millimetres",
    chanceDica: (p) => `<br>rain chance: ${p}%`,
    tituloForte: (v, d, h) => `Up to ${v} mm forecast in one hour, ${d} at ${h}`,
    textoForte: "Forecast exceeds 25 mm in one hour. At 25 to 35 mm, Marginal Botafogo usually closes. Check official INMET and Civil Defense warnings first, and avoid known flood points.",
    tituloMedia: (v, d, h) => `Up to ${v} mm in one hour, ${d} at ${h}`,
    textoMedia: "Below the 25 mm per hour that usually closes Marginal Botafogo. Summer storms build fast: the forecast can rise.",
    tituloFraca: "No heavy rain forecast in the next 24 hours",
    textoFraca: "Forecast stays under 1 mm in every hour. Summer storms build fast: check again later.",
    oficial: 'Official warnings come first: <a href="https://alertas2.inmet.gov.br/">INMET alerts</a> and <a href="https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil/alertas-de-desastres-2">Civil Defense alerts</a>. This chart is only a weather-model forecast.',
    verTabela: "View as table",
    thHora: "Time",
    thChuva: "Rain (mm)",
    thChance: "Chance",
    simular: (v) => `See ${v} mm on the Marginal`,
    fontes: 'Model forecast for an area of a few kilometres around central Goiânia (Brasília time). Data: <a href="https://open-meteo.com/">Open-Meteo</a> (CC BY 4.0). The 25 to 35 mm threshold comes from the press (<a href="https://ohoje.com/2025/12/08/marginal-botafogo-problema-cronico/">O Hoje, 2025</a>).',
  } : {
    limiteRotulo: "25 mm: a Marginal costuma fechar",
    chanceAria: (p) => `, chance de ${p}%`,
    graficoAria: "Chuva prevista por hora nas próximas 24 horas, em milímetros",
    chanceDica: (p) => `<br>chance de chuva: ${p}%`,
    tituloForte: (v, d, h) => `Previsão de até ${v} mm numa hora, ${d} às ${h}`,
    textoForte: "A previsão passa dos 25 mm numa hora. Com 25 a 35 mm, a Marginal Botafogo costuma fechar. Veja antes os avisos oficiais do INMET e da Defesa Civil, e evite os pontos que alagam.",
    tituloMedia: (v, d, h) => `Até ${v} mm numa hora, ${d} às ${h}`,
    textoMedia: "Abaixo dos 25 mm por hora com que a Marginal Botafogo costuma fechar. Temporal de verão muda rápido: a previsão pode subir.",
    tituloFraca: "Sem chuva forte prevista nas próximas 24 horas",
    textoFraca: "A previsão não passa de 1 mm em nenhuma hora. Temporal de verão muda rápido: confira de novo mais tarde.",
    oficial: 'Aviso oficial vem primeiro: <a href="https://alertas2.inmet.gov.br/">avisos do INMET</a> e <a href="https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil/alertas-de-desastres-2">alertas da Defesa Civil</a>. Este gráfico é só uma previsão de modelo.',
    verTabela: "Ver em tabela",
    thHora: "Hora",
    thChuva: "Chuva (mm)",
    thChance: "Chance",
    simular: (v) => `Ver ${v} mm na Marginal`,
    fontes: 'Previsão do modelo para uma área de alguns quilômetros em volta do centro de Goiânia. Dados: <a href="https://open-meteo.com/">Open-Meteo</a> (CC BY 4.0). O limite de 25 a 35 mm é da imprensa (<a href="https://ohoje.com/2025/12/08/marginal-botafogo-problema-cronico/">O Hoje, 2025</a>).',
  };

  async function carregar() {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const r = await fetch(URL_PREVISAO, { signal: ctl.signal });
      if (!r.ok) return null;
      return await r.json();
    } catch { return null; } finally { clearTimeout(t); }
  }

  // Hora atual em Brasília, no mesmo formato da API ("2026-11-29T14:00").
  function agoraBrasilia() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}T${p.hour}:00`;
  }

  function grafico(horas) {
    const W = 360, H = 156, base = 126, topo = 22, esq = 30, dir = 6;
    const escala = Math.max(30, Math.ceil(Math.max(...horas.map((h) => h.mm)) / 10) * 10);
    const y = (v) => base - (v / escala) * (base - topo);
    const passo = (W - esq - dir) / horas.length, largura = Math.max(4, passo - 2);
    const marcas = [0, escala / 2, escala];
    const linhaLimite = LIMITE <= escala ? `<line class="limite" x1="${esq}" x2="${W - dir}" y1="${y(LIMITE)}" y2="${y(LIMITE)}"/>
      <text class="limite-rotulo" x="${W - dir}" y="${y(LIMITE) - 4}" text-anchor="end">${T.limiteRotulo}</text>` : "";
    const barras = horas.map((h, i) => {
      const x = esq + i * passo + (passo - largura) / 2;
      const alt = Math.max(0, base - y(h.mm));
      const r = Math.min(4, largura / 2, alt);
      const d = alt > 0
        ? `M${x},${base}V${base - alt + r}Q${x},${base - alt} ${x + r},${base - alt}H${x + largura - r}Q${x + largura},${base - alt} ${x + largura},${base - alt + r}V${base}Z`
        : "";
      return `<g class="hora" tabindex="0" data-i="${i}" role="listitem" aria-label="${hora(h.t)}: ${mm(h.mm)} mm${h.prob != null ? T.chanceAria(h.prob) : ""}">
        <rect class="alvo" x="${esq + i * passo}" y="${topo}" width="${passo}" height="${base - topo + 20}"/>
        ${d ? `<path class="barra${h.mm >= LIMITE ? " forte" : ""}" d="${d}"/>` : `<line class="zero" x1="${x}" x2="${x + largura}" y1="${base}" y2="${base}"/>`}
      </g>`;
    }).join("");
    const rotulos = horas.map((h, i) => (i % 3 === 0 ? `<text class="eixo" x="${esq + i * passo + passo / 2}" y="${base + 14}" text-anchor="middle">${hora(h.t)}</text>` : "")).join("");
    return `<div class="grafico-chuva">
      <svg viewBox="0 0 ${W} ${H}" role="group" aria-label="${T.graficoAria}">
        ${marcas.map((m) => `<line class="grade" x1="${esq}" x2="${W - dir}" y1="${y(m)}" y2="${y(m)}"/><text class="eixo" x="${esq - 4}" y="${y(m) + 4}" text-anchor="end">${m}</text>`).join("")}
        ${linhaLimite}
        <g role="list">${barras}</g>
        ${rotulos}
        <text class="eixo" x="${esq - 4}" y="${topo - 12}" text-anchor="end">mm</text>
      </svg>
      <div class="dica" hidden></div>
    </div>`;
  }

  function ligarDicas(horas) {
    const box = caixa.querySelector(".grafico-chuva");
    const dica = box.querySelector(".dica");
    const mostrar = (g) => {
      const h = horas[Number(g.dataset.i)];
      dica.innerHTML = `<strong>${hora(h.t)}</strong> ${mm(h.mm)} mm${h.prob != null ? T.chanceDica(h.prob) : ""}`;
      dica.hidden = false;
      const rb = box.getBoundingClientRect(), rg = g.querySelector(".alvo").getBoundingClientRect();
      const x = rg.left - rb.left + rg.width / 2;
      dica.style.left = `${Math.min(Math.max(x, 60), rb.width - 60)}px`;
      box.querySelectorAll(".hora.ativa").forEach((o) => o.classList.remove("ativa"));
      g.classList.add("ativa");
    };
    const esconder = () => { dica.hidden = true; box.querySelectorAll(".hora.ativa").forEach((o) => o.classList.remove("ativa")); };
    box.querySelectorAll(".hora").forEach((g) => {
      g.addEventListener("pointerenter", () => mostrar(g));
      g.addEventListener("focus", () => mostrar(g));
      g.addEventListener("click", () => mostrar(g));
    });
    box.addEventListener("pointerleave", esconder);
    box.addEventListener("focusout", (e) => { if (!box.contains(e.relatedTarget)) esconder(); });
  }

  function montar(dados) {
    const t = dados?.hourly?.time, p = dados?.hourly?.precipitation;
    if (!t || !p) return;
    const prob = dados.hourly.precipitation_probability || [];
    const agora = agoraBrasilia();
    let ini = t.findIndex((x) => x >= agora);
    if (ini < 0) return;
    const horas = t.slice(ini, ini + 24).map((x, i) => ({ t: x, mm: Number(p[ini + i]) || 0, prob: prob[ini + i] ?? null }));
    if (!horas.length) return;
    const forte = horas.reduce((a, b) => (b.mm > a.mm ? b : a));
    const hoje = agora.slice(0, 10);
    window.ondeAlagaChuva = { max: Math.round(forte.mm * 10) / 10, hora: forte.t };

    let titulo, texto;
    if (forte.mm >= LIMITE) {
      titulo = T.tituloForte(mm(forte.mm), dia(forte.t, hoje), hora(forte.t));
      texto = T.textoForte;
    } else if (forte.mm >= 1) {
      titulo = T.tituloMedia(mm(forte.mm), dia(forte.t, hoje), hora(forte.t));
      texto = T.textoMedia;
    } else {
      titulo = T.tituloFraca;
      texto = T.textoFraca;
    }
    caixa.innerHTML = `
      <p class="oficial">${T.oficial}</p>
      <p class="chuva-titulo${forte.mm >= LIMITE ? " forte" : ""}">${esc(titulo)}</p>
      <p>${esc(texto)}</p>
      ${grafico(horas)}
      <details class="tabela-chuva"><summary>${T.verTabela}</summary>
        <table><thead><tr><th scope="col">${T.thHora}</th><th scope="col">${T.thChuva}</th><th scope="col">${T.thChance}</th></tr></thead>
        <tbody>${horas.map((h) => `<tr><td>${dia(h.t, hoje)} ${hora(h.t)}</td><td>${mm(h.mm)}</td><td>${h.prob != null ? `${h.prob}%` : "–"}</td></tr>`).join("")}</tbody></table>
      </details>
      ${forte.mm >= 1 ? `<p><button type="button" class="botao" id="simular-previsao">${T.simular(mm(Math.round(forte.mm)))}</button></p>` : ""}
      <p class="fontes">${T.fontes}</p>`;
    secao.hidden = false;
    ligarDicas(horas);
    document.getElementById("simular-previsao")?.addEventListener("click", () => {
      const faixa = document.getElementById("chuva");
      if (!faixa) return;
      document.querySelector('[data-cenario="hoje"]')?.click();
      faixa.value = String(Math.min(Number(faixa.max), Math.round(forte.mm)));
      faixa.dispatchEvent(new Event("input"));
      document.getElementById("cenarios")?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  }

  carregar().then(montar);
})();
