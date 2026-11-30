// Teste um buraco: diz se o buraco entra na fila, qual o prazo, em que horário e desde quando.
// As regras são as da proposta (4 cm na pista, 2 cm na calçada e na ciclovia; prazo por tipo de rua;
// madrugada só em via principal com risco de vida; prazo das avenidas no ano 1, das outras no ano 2).
// PT e EN usam este arquivo: os textos saem pelo lang da página.
(() => {
  const form = document.getElementById("teste-buraco");
  if (!form) return;
  const en = document.documentElement.lang.startsWith("en");
  const T = en ? {
    cm: (n) => `${n} cm`,
    entra: "Goes into the queue",
    fica: "Stays on the map, under watch",
    ficaTexto: (lim) => `Below ${lim} cm it is not urgent. The camera keeps passing by: if it grows, it joins the queue.`,
    prazo: "Deadline", horario: "When", desde: "Deadline starts",
    h24: "24 hours", dias: (d) => `${d} days`,
    sinaliza: (d) => `signs up within 24 hours, fixed within ${d} days`,
    madrugada: "At night, with the night-shift bonus",
    diaPico: "In the day, outside rush hour (traffic data)",
    dia: "In the day, from 9 am to 4 pm",
    ano1: "Year 1, after 6 months of measuring",
    ano2: "Year 2",
    jaDia1: "From day one",
  } : {
    cm: (n) => `${n} cm`,
    entra: "Entra na fila",
    fica: "Fica no mapa, vigiado",
    ficaTexto: (lim) => `Abaixo de ${lim} cm não é urgente. A câmera continua passando: se crescer, entra na fila.`,
    prazo: "Prazo", horario: "Horário", desde: "Prazo vale",
    h24: "24 horas", dias: (d) => `${d} dias`,
    sinaliza: (d) => `sinaliza em 24 horas e conserta em ${d} dias`,
    madrugada: "De madrugada, com adicional noturno",
    diaPico: "De dia, fora do pico (dados de trânsito)",
    dia: "De dia, das 9h às 16h",
    ano1: "No ano 1, depois de 6 meses de medição",
    ano2: "No ano 2",
    jaDia1: "Desde o primeiro dia",
  };
  const DIAS = { principal: 7, corredor: 7, coletora: 14, bairro: 30 };
  const saida = form.querySelector(".veredito");
  const cmSaida = form.querySelector("output[name=cm-valor]");

  function linha(dt, dd) { return `<dt>${dt}</dt><dd>${dd}</dd>`; }

  function atualizar() {
    const local = form.elements.local.value;
    const rua = form.elements.rua.value;
    const cm = Number(form.elements.cm.value);
    const risco = form.elements.risco.checked;
    cmSaida.value = T.cm(cm);
    const limite = local === "pista" ? 4 : 2;
    const principal = rua === "principal" || rua === "corredor";
    if (cm < limite && !risco) {
      saida.dataset.fila = "nao";
      saida.innerHTML = `<span class="titulo">${T.fica}</span><p style="margin: var(--espaco-2) 0 0">${T.ficaTexto(limite)}</p>`;
      return;
    }
    let prazo, horario, desde;
    if (risco && principal) {
      prazo = T.h24; horario = T.madrugada; desde = T.jaDia1;
    } else if (risco) {
      prazo = T.sinaliza(DIAS[rua]); horario = T.dia; desde = T.jaDia1;
    } else {
      prazo = T.dias(DIAS[rua]); horario = principal ? T.diaPico : T.dia; desde = principal ? T.ano1 : T.ano2;
    }
    saida.dataset.fila = "sim";
    saida.innerHTML = `<span class="titulo">${T.entra}</span><dl>${linha(T.prazo, prazo)}${linha(T.horario, horario)}${linha(T.desde, desde)}</dl>`;
  }

  form.addEventListener("input", atualizar);
  form.addEventListener("change", atualizar);
  form.addEventListener("submit", (e) => { e.preventDefault(); atualizar(); });
  atualizar();
})();
