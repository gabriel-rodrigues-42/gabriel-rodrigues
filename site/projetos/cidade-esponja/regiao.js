// Onde alaga? A ficha da região: busca de endereço, "usar minha localização" e toque no mapa.
//
// Para um ponto, mostra (tudo calculado no navegador, sem servidor):
// - se a região cai no fundo ou na beira de vale da triagem de terreno (dados/analise.geojson);
// - o córrego com nome mais perto (dados/osm.geojson) e a distância até ele;
// - os pontos de alagamento conhecidos até 2 km (areas.js), que abrem a ficha de cada um;
// - escolas e unidades de saúde em área baixa até 1 km (dados/exposicao.geojson);
// - a chuva prevista para hoje, quando chuva.js já carregou a previsão;
// - como receber os alertas da Defesa Civil.
//
// A busca usa o Nominatim (OpenStreetMap) só quando a pessoa aperta Buscar (a política do Nominatim
// proíbe autocompletar), no máximo um pedido por segundo e com cache na sessão. O endereço não vai
// para a URL nem fica guardado. O resultado fala da região (raio de algumas centenas de metros),
// nunca de um imóvel.
(() => {
  const EN = document.documentElement.lang.startsWith("en");
  const LOC = EN ? "en-US" : "pt-BR";
  const PASTA = "/projetos/cidade-esponja/dados/";
  const CAIXA = { oeste: -49.75, sul: -16.95, leste: -48.85, norte: -16.35 };
  const NOMINATIM = "https://nominatim.openstreetmap.org/search";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const L = (o) => (o && typeof o === "object" ? (EN ? o.en || o.pt : o.pt) : o || "");
  const fmtM = (d) => (d < 100
    ? (EN ? "under 100 m" : "menos de 100 m")
    : d < 1000
      ? `${Math.round(d / 10) * 10} m`
      : `${(d / 1000).toLocaleString(LOC, { maximumFractionDigits: 1 })} km`);

  const T = EN ? {
    escolherCritico: "Pick one of Goiânia's most critical flood points to see how it works:",
    foraTitulo: "Outside the map area",
    foraTexto: "For now, the map covers Goiânia and neighbouring cities. The code is open source so any city can adapt it.",
    escola: "School",
    saude: "Health unit",
    semNome: " unnamed on the map",
    regiaoPonto: "Area around this point",
    alagouA: (d) => `Flooded ${d} away`,
    semRegistro500: "No record within 500 m",
    pontosPertoTitulo: "Nearby points that have flooded",
    nenhumPonto: (n) => `None of the ${n} known points are within 2 km. The official list has 134 points, without public coordinates. No record here does not mean it never floods.`,
    moradoresPerto: (n, raio) => `About <strong>${n} people</strong> live within ${raio} metres of this point (IBGE, 2022 Census).`,
    lugaresTitulo: "Schools and health units within 1 km",
    escolaSing: "school",
    escolaPlur: "schools",
    saudeSing: "health unit",
    saudePlur: "health units",
    e: " and ",
    lugaresTexto: (resumo) => `${resumo} near a point that has flooded. Health data from CNES, schools from OpenStreetMap.`,
    chuvaFicha: (max) => `Forecast rain over the next 24 hours: up to <strong>${max} mm</strong> in one hour. <a href="#chuva-hoje">See forecast ↓</a>`,
    alertaTitulo: "Get Civil Defense alerts",
    alertaCep: (cepFmt, cep) => `<p>One tap opens an SMS to 40199 pre-filled with postcode ${cepFmt}. It is free (Brazil only).</p><p><a class="botao sms" href="sms:40199?&body=${cep}">Get alerts for this postcode</a></p>`,
    alertaSemCep: "<p>Text your postcode (CEP) by SMS to <strong>40199</strong> (free in Brazil). Search by CEP above to pre-fill the SMS.</p>",
    alertaLink: "How Civil Defense alerts work (in Portuguese)",
    depoisTitulo: "After the water goes down",
    depoisP1: "Avoid walking in flood water and mud. They can carry rat urine, which transmits leptospirosis.",
    depoisP2: "Fever, headache or calf pain up to 30 days after contact: visit a health clinic and mention flood exposure.",
    depoisFonte: "Ministry of Health: leptospirosis (in Portuguese)",
    terrenoTitulo: "Terrain",
    corregoPerto: (nome, d) => ` The nearest named stream is <strong>${nome}</strong>, about ${d} away.`,
    avisoTriagem: (acerto) => `We tested this model against the 21 known flood points: it caught only ${acerto}. Most flooding in Goiânia is street runoff, and 30 m satellites cannot see storm drains. Use as context, not a forecast. In an emergency in Brazil, call 193. <a href="#como-funciona">How it works ↓</a>`,
    voltarMapa: "Back to the map ↑",
    procurando: "Searching…",
    cepNaoAchado: "Postcode (CEP) not found. Check the digits or search by street name.",
    cepForaGo: (cidade, uf) => `That postcode is in ${cidade} (${uf}). For now, the map covers Goiânia and its metro area.`,
    carregandoMapa: "The map is still loading. Try again in a few seconds.",
    cepSemPonto: (end) => `Found the postcode (${end}), but not its exact point on the map. Tap the map near that area.`,
    endNaoAchado: "Could not find that address in Goiânia and its metro area. Try the street name with the neighbourhood, or tap the map.",
    qualDestes: "Which of these?",
    buscaFalhou: "Address search did not respond right now. Try again, or tap the map.",
    semGeo: "This browser does not provide location.",
    pegandoLocal: "Getting your location…",
    foraAreaGeo: "You are outside Goiânia and its metro area, so there is nothing to show near you.",
    ondeEsta: "Where you are",
    falhouGeo: "Could not get your location.",
    expoTitulo: "Who lives and who cares for people near flood points",
    expoMoradores: (raio, pts) => `people live within ${raio} metres of one of the ${pts} known points.`,
    expoMoradoresLeg: (p, total) => `${p} of Goiânia's ${total} residents`,
    expoFonteIbge: "IBGE, 2022 Census",
    expoContaNossa: "our calculation",
    expoSaude: (raio) => `public (SUS) and private health units sit within ${raio} metres of a flood point: clinics, primary-care units, emergency rooms and hospitals.`,
    expoSaudeLeg: (n, total, p) => `${n} of ${total} units in Goiânia (${p})`,
    expoFonteCnes: "CNES, Ministry of Health",
    expoNotaSgb: "The Geological Survey of Brazil counted 6,464 people in risk sectors mapped in the field. Our count measures something else: people living around the points that have flooded, where streets close and water blocks the way home.",
    expoVerSaude: (n) => `See the ${n} health units`,
    expoVerEscolas: (n) => `See the ${n} schools and nurseries`,
    expoDe: (m) => `${m} m from`,
    expoPertoDe: "near",
    expoUmPonto: "a flood point",
    expoRodape: (data) => `Our calculation${data ? `, ${data}` : ""}. Population: 2022 Census tracts, weighted by area inside the radius assuming even distribution. Health: official CNES registry. Schools: OpenStreetMap (incomplete, so this is a floor). Point positions are approximate, hence the 500 m radius.`,
    verNoMapa: "Show on map",
    dtMoradores: "Residents",
    dtSetores: "Census tracts",
    dtSaude: "Health units",
    gynResumo: (pts, mor, saude, raio) => `With the ${pts} points: ${mor} residents and ${saude} health units within ${raio} m.`,
    faltaLista: (cidade) => `Missing: the municipal Civil Defense list of flood points for ${cidade}.`,
    cidadesRodape: (data) => `Run by the data pipeline on ${data}, using the exact same code as Goiânia. Residents and tracts: IBGE, 2022 Census. Health units: CNES (clinics, UBS, hospitals and emergency units).`,
    terrenoClasses: {
      fundo: "According to the 30-metre terrain model, this area lies up to 2 metres above the nearest stream (valley bottom).",
      beira: "According to the 30-metre terrain model, this area lies 2 to 5 metres above the nearest stream (valley edge).",
      fora: "The 30-metre terrain model did not flag this area as low ground.",
    },
    atalhos: {
      "marginal-jamel": "Marginal Botafogo",
      "vila-redencao": "Vila Redenção",
      "av-90-areiao": "Avenida 90",
      "setor-sul": "Setor Sul",
      "jardim-america": "Jardim América",
      "marginal-anhanguera": "Marginal at Anhanguera",
    },
  } : {
    escolherCritico: "Escolha um dos pontos mais críticos de Goiânia para ver como funciona:",
    foraTitulo: "Fora da área do mapa",
    foraTexto: "Por enquanto, o mapa cobre Goiânia e as cidades em volta. O código é aberto para levar a outras cidades.",
    escola: "Escola",
    saude: "Unidade de saúde",
    semNome: " sem nome no mapa",
    regiaoPonto: "Região deste ponto",
    alagouA: (d) => `Alagou a ${d}`,
    semRegistro500: "Sem registro a menos de 500 m",
    pontosPertoTitulo: "Pontos que já alagaram perto daqui",
    nenhumPonto: (n) => `Nenhum dos ${n} pontos conhecidos fica a menos de 2 km. A lista oficial tem 134 pontos, mas sem coordenadas públicas. Não ter registro aqui não quer dizer que não alaga.`,
    moradoresPerto: (n, raio) => `Cerca de <strong>${n} pessoas</strong> moram a até ${raio} metros desse ponto (IBGE, Censo 2022).`,
    lugaresTitulo: "Escolas e saúde a menos de 1 km",
    escolaSing: "escola",
    escolaPlur: "escolas",
    saudeSing: "unidade de saúde",
    saudePlur: "unidades de saúde",
    e: " e ",
    lugaresTexto: (resumo) => `${resumo} que ficam perto de um ponto que alagou. Saúde pelo CNES, escolas pelo OpenStreetMap.`,
    chuvaFicha: (max) => `Chuva prevista para as próximas 24 horas: até <strong>${max} mm</strong> numa hora. <a href="#chuva-hoje">Ver previsão ↓</a>`,
    alertaTitulo: "Receba os alertas da Defesa Civil",
    alertaCep: (cepFmt, cep) => `<p>Um toque abre o SMS para o 40199 já com o CEP ${cepFmt}. É grátis.</p><p><a class="botao sms" href="sms:40199?&body=${cep}">Receber alertas deste CEP</a></p>`,
    alertaSemCep: "<p>Mande o CEP por SMS para o <strong>40199</strong>. É grátis. Busque pelo CEP aqui em cima e o SMS sai pronto.</p>",
    alertaLink: "Como funciona o alerta da Defesa Civil",
    depoisTitulo: "Depois que a água baixar",
    depoisP1: "Evite andar na água e na lama da enchente. Elas podem ter urina de rato, que transmite a leptospirose.",
    depoisP2: "Febre, dor de cabeça e dor na batata da perna até 30 dias depois do contato: procure a unidade de saúde e conte que teve contato com enchente.",
    depoisFonte: "Ministério da Saúde: leptospirose",
    terrenoTitulo: "Terreno",
    corregoPerto: (nome, d) => ` O córrego com nome mais perto é o <strong>${nome}</strong>, a cerca de ${d}.`,
    avisoTriagem: (acerto) => `Testamos esse modelo contra os 21 pontos que já alagaram: ele acertou só ${acerto}. Quase todo alagamento em Goiânia é enxurrada de rua, e o satélite não vê bueiro nem galeria. Use como contexto, não como previsão. Em emergência, ligue 193. <a href="#como-funciona">Como funciona ↓</a>`,
    voltarMapa: "Voltar ao mapa ↑",
    procurando: "Procurando…",
    cepNaoAchado: "Não achei esse CEP. Confira os números ou busque pelo nome da rua.",
    cepForaGo: (cidade, uf) => `Esse CEP é de ${cidade} (${uf}). Por enquanto, o mapa cobre Goiânia e região.`,
    carregandoMapa: "O mapa ainda está carregando. Tente de novo em alguns segundos.",
    cepSemPonto: (end) => `Achei o CEP (${end}), mas não o ponto no mapa. Toque no mapa perto de onde fica.`,
    endNaoAchado: "Não achei esse endereço em Goiânia e região. Tente o nome da rua com o bairro, ou toque no mapa.",
    qualDestes: "Qual destes?",
    buscaFalhou: "A busca de endereço não respondeu agora. Tente de novo, ou toque no mapa.",
    semGeo: "Este navegador não informa a localização.",
    pegandoLocal: "Pegando a localização…",
    foraAreaGeo: "Você não está em Goiânia nem na região, então não há o que mostrar perto de você.",
    ondeEsta: "Onde você está",
    falhouGeo: "Não deu para saber onde você está.",
    expoTitulo: "Quem mora e quem atende perto dos pontos que alagam",
    expoMoradores: (raio, pts) => `pessoas moram a até ${raio} metros de um dos ${pts} pontos conhecidos.`,
    expoMoradoresLeg: (p, total) => `${p} dos ${total} moradores de Goiânia`,
    expoFonteIbge: "IBGE, Censo 2022",
    expoContaNossa: "conta nossa",
    expoSaude: (raio) => `unidades de saúde do SUS e particulares ficam a até ${raio} metros de um ponto que alagou: postos, UBS, policlínicas, UPAs e hospitais.`,
    expoSaudeLeg: (n, total, p) => `${n} de ${total} unidades de Goiânia (${p})`,
    expoFonteCnes: "CNES, Ministério da Saúde",
    expoNotaSgb: "O Serviço Geológico do Brasil contou 6.464 pessoas nos setores de risco mapeados em campo. A nossa conta é outra: mede quem mora em volta dos pontos que já alagaram, onde a rua fecha e a água entra no caminho de casa.",
    expoVerSaude: (n) => `Ver as ${n} unidades de saúde`,
    expoVerEscolas: (n) => `Ver as ${n} escolas e creches`,
    expoDe: (m) => `${m} m de`,
    expoPertoDe: "perto de",
    expoUmPonto: "um ponto que alagou",
    expoRodape: (data) => `Conta nossa${data ? `, de ${data}` : ""}. População: setores do Censo 2022, na proporção da área de cada setor dentro do raio, supondo moradores espalhados por igual. Saúde: cadastro oficial CNES. Escolas: OpenStreetMap, que não tem todas, então é um piso. As posições dos pontos são aproximadas, por isso o raio é de 500 metros.`,
    verNoMapa: "Ver no mapa",
    dtMoradores: "Moradores",
    dtSetores: "Setores do Censo",
    dtSaude: "Unidades de saúde",
    gynResumo: (pts, mor, saude, raio) => `Com os ${pts} pontos: ${mor} moradores e ${saude} unidades de saúde a até ${raio} m.`,
    faltaLista: (cidade) => `Falta: a lista de pontos da Defesa Civil de ${cidade}.`,
    cidadesRodape: (data) => `Rodado pelo robô de dados em ${data}, com o mesmo código de Goiânia. Moradores e setores: IBGE, Censo 2022. Unidades de saúde: CNES, dos mesmos tipos: postos, UBS, policlínicas, hospitais, prontos-socorros e UPAs.`,
    terrenoClasses: {
      fundo: "Pelo modelo de terreno de 30 metros, esta região fica até 2 metros acima do córrego mais próximo (fundo de vale).",
      beira: "Pelo modelo de terreno de 30 metros, esta região fica de 2 a 5 metros acima do córrego mais próximo (beira de vale).",
      fora: "O modelo de terreno de 30 metros não marcou esta região como baixa.",
    },
    atalhos: {
      "marginal-jamel": "Marginal Botafogo",
      "vila-redencao": "Vila Redenção",
      "av-90-areiao": "Avenida 90",
      "setor-sul": "Setor Sul",
      "jardim-america": "Jardim América",
      "marginal-anhanguera": "Marginal na Anhanguera",
    },
  };

  const form = document.getElementById("form-busca");
  const campo = document.getElementById("campo-busca");
  const saida = document.getElementById("resultados-busca");
  const botaoLocal = document.getElementById("usar-local");
  if (!form) return;

  // Abre <details> quando um link interno aponta para dentro dele (ex.: #como-funciona).
  function abrirDetailsAlvo(hash) {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    const el = document.getElementById(id);
    const det = el?.closest("details");
    if (det) det.open = true;
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) abrirDetailsAlvo(a.getAttribute("href"));
  });
  if (location.hash) abrirDetailsAlvo(location.hash);

  // ---------- Geometria (graus -> metros perto de Goiânia) ----------
  const KY = 110574;
  const kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
  function distM(a, b) {
    const k = kx((a[1] + b[1]) / 2);
    return Math.hypot((a[0] - b[0]) * k, (a[1] - b[1]) * KY);
  }
  function distSegM(p, a, b) {
    const k = kx(p[1]);
    const ax = (a[0] - p[0]) * k, ay = (a[1] - p[1]) * KY, bx = (b[0] - p[0]) * k, by = (b[1] - p[1]) * KY;
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l2)) : 0;
    return Math.hypot(ax + t * dx, ay + t * dy);
  }
  function dentroAnel(p, anel) {
    let dentro = false;
    for (let i = 0, j = anel.length - 1; i < anel.length; j = i++) {
      const [xi, yi] = anel[i], [xj, yj] = anel[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) dentro = !dentro;
    }
    return dentro;
  }
  const dentroPoligono = (p, aneis) => dentroAnel(p, aneis[0]) && !aneis.slice(1).some((b) => dentroAnel(p, b));
  const caixaDe = (aneis) => aneis[0].reduce((b, [x, y]) => [Math.min(b[0], x), Math.min(b[1], y), Math.max(b[2], x), Math.max(b[3], y)], [180, 90, -180, -90]);

  // ---------- Índices, montados uma vez quando o mapa fica pronto ----------
  let OA = null, manchas = [], corregos = [], marcador = null;
  function preparar() {
    OA = window.ondeAlaga;
    manchas = (OA.analise?.features || []).flatMap((f) => {
      const polis = f.geometry.type === "MultiPolygon" ? f.geometry.coordinates : [f.geometry.coordinates];
      return polis.map((aneis) => ({ classe: f.properties.classe, aneis, caixa: caixaDe(aneis) }));
    });
    corregos = (OA.osm?.features || []).filter((f) => f.properties.camada === "corrego" && f.properties.nome)
      .map((f) => ({ nome: f.properties.nome, pts: f.geometry.coordinates, caixa: caixaDe([f.geometry.coordinates]) }));
    montarAtalhos();
  }

  // Botões dos atalhos: os mesmos na caixa de baixo da busca e no aviso de localização fora da área.
  function botoesAtalho() {
    return Object.keys(T.atalhos).map((id) => OA.D.areas.find((a) => a.id === id)).filter(Boolean)
      .map((a) => `<li><button type="button" class="chip" data-atalho="${esc(a.id)}"><span class="bola" style="background:${OA.CORES[a.grau]}"></span>${esc(T.atalhos[a.id])}</button></li>`).join("");
  }
  // Abre o ponto e leva a pessoa até o mapa, já centrado nele.
  function abrirAtalho(id) {
    OA.abrir(id);
    const suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    requestAnimationFrame(() => document.getElementById("mapa").scrollIntoView({ behavior: suave, block: "start" }));
  }
  function montarAtalhos() {
    const caixa = document.getElementById("atalhos");
    if (!caixa) return;
    const html = botoesAtalho();
    if (!html) return;
    caixa.querySelector("ul").innerHTML = html;
    caixa.hidden = false;
    window.ondeAlagaFaixas?.();
  }
  document.querySelector(".busca")?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-atalho]");
    if (b && OA) abrirAtalho(b.dataset.atalho);
  });
  function semLocal(msg) {
    saida.innerHTML = `<div class="sem-local" role="status"><p><strong>${msg}</strong></p>${OA ? `<p>${T.escolherCritico}</p><div class="faixa-chips"><ul class="chips">${botoesAtalho()}</ul></div>` : ""}</div>`;
    window.ondeAlagaFaixas?.();
  }

  function classeEm(p) {
    let achou = null;
    for (const m of manchas) {
      const [x0, y0, x1, y1] = m.caixa;
      if (p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1) continue;
      if (dentroPoligono(p, m.aneis)) { if (m.classe === "fundo") return "fundo"; achou = "beira"; }
    }
    return achou;
  }

  function corregoPerto(p) {
    const folga = 0.03; // ~3 km: córrego mais longe que isso não entra na ficha
    let melhor = null;
    for (const c of corregos) {
      const [x0, y0, x1, y1] = c.caixa;
      if (p[0] < x0 - folga || p[0] > x1 + folga || p[1] < y0 - folga || p[1] > y1 + folga) continue;
      for (let i = 1; i < c.pts.length; i++) {
        const d = distSegM(p, c.pts[i - 1], c.pts[i]);
        if (!melhor || d < melhor.d) melhor = { nome: c.nome, d };
      }
    }
    return melhor;
  }

  function pontosPerto(p, raio = 2000) {
    return OA.D.areas.map((a) => ({ a, d: distM(p, OA.posicao(a.id) || a.pos) }))
      .filter((x) => x.d <= raio).sort((x, y) => x.d - y.d).slice(0, 4);
  }

  function lugaresPerto(p, raio = 1000) {
    return (OA.exposicao?.features || []).map((f) => ({ f, d: distM(p, f.geometry.coordinates) }))
      .filter((x) => x.d <= raio).sort((x, y) => x.d - y.d);
  }

  // ---------- Ficha da região ----------
  const ACERTO = "1";

  function fichaRegiao(lng, lat, { titulo, lugar, cep } = {}) {
    if (!OA) return;
    const p = [lng, lat];
    const fora = lng < CAIXA.oeste || lng > CAIXA.leste || lat < CAIXA.sul || lat > CAIXA.norte;
    if (fora) {
      OA.ficha.innerHTML = `<h2 class="ficha-titulo" tabindex="-1">${T.foraTitulo}</h2>
        <p>${T.foraTexto}</p>`;
      focar();
      return;
    }
    const classe = classeEm(p) || "fora";
    const textoClasse = T.terrenoClasses[classe];
    const corrego = corregoPerto(p);
    const pontos = pontosPerto(p);
    const lugares = lugaresPerto(p);
    const chuva = window.ondeAlagaChuva;
    const perto = pontos[0] && pontos[0].d <= 500;
    const nomeLugar = lugar ? `${lugar.detalhe || (lugar.tipo === "escola" ? T.escola : T.saude)}${lugar.nome ? `: ${lugar.nome}` : T.semNome}` : "";
    const moradores = perto && POP?.por_ponto?.[pontos[0].a.id];
    const resumoLugares = `${contar(lugares, "escola", T.escolaSing, T.escolaPlur)}${lugares.some((x) => x.f.properties.tipo === "escola") && lugares.some((x) => x.f.properties.tipo === "saude") ? T.e : ""}${contar(lugares, "saude", T.saudeSing, T.saudePlur)}`;

    OA.ficha.innerHTML = `
      <p class="selos">${perto
        ? `<span class="selo-grau regiao-fundo">${T.alagouA(fmtM(pontos[0].d))}</span>`
        : `<span class="selo-grau regiao-fora">${T.semRegistro500}</span>`}</p>
      <h2 class="ficha-titulo" tabindex="-1">${esc(titulo || nomeLugar || T.regiaoPonto)}</h2>
      ${lugar && titulo ? `<p class="bairro">${esc(nomeLugar)}</p>` : ""}
      <h3>${T.pontosPertoTitulo}</h3>
      ${pontos.length
        ? `<ul class="perto">${pontos.map(({ a, d }) => `<li><button type="button" data-abrir="${esc(a.id)}"><span class="bola" style="background:${OA.CORES[a.grau]}"></span><span>${esc(L(a.nome))}<small>${OA.T[a.grau]} · ${fmtM(d)}</small></span></button></li>`).join("")}</ul>`
        : `<p>${T.nenhumPonto(OA.D.areas.length)}</p>`}
      ${moradores ? `<p>${T.moradoresPerto(moradores.toLocaleString(LOC), POP.raio)}</p>` : ""}
      ${lugares.length ? `<h3>${T.lugaresTitulo}</h3>
        <p>${T.lugaresTexto(resumoLugares)}</p>` : ""}
      ${chuva ? `<p class="chuva-ficha">${T.chuvaFicha(chuva.max.toLocaleString(LOC))}</p>` : ""}
      <div class="alerta-sms">
        <strong class="alerta-titulo">${T.alertaTitulo}</strong>
        ${cep ? T.alertaCep(fmtCep(cep), cep) : T.alertaSemCep}
        <p class="fontes"><a href="https://www.gov.br/mdr/pt-br/assuntos/protecao-e-defesa-civil/alertas-de-desastres-2" rel="noopener" target="_blank">${T.alertaLink}</a></p>
      </div>
      <details class="depois-chuva"><summary>${T.depoisTitulo}</summary>
        <p>${T.depoisP1}</p>
        <p>${T.depoisP2}</p>
        <p class="fontes"><a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/l/leptospirose" rel="noopener" target="_blank">${T.depoisFonte}</a></p>
      </details>
      <h3>${T.terrenoTitulo}</h3>
      <p>${textoClasse}${corrego ? T.corregoPerto(esc(corrego.nome), fmtM(corrego.d)) : ""}</p>
      <p class="aviso">${T.avisoTriagem(ACERTO)}</p>
      <p class="acoes-ficha"><a href="#mapa" class="voltar">${T.voltarMapa}</a></p>`;
    OA.ficha.querySelectorAll("[data-abrir]").forEach((b) => b.addEventListener("click", () => OA.abrir(b.dataset.abrir)));
    pinar(p);
    focar();
  }

  function contar(lista, tipo, um, varios) {
    const n = lista.filter((x) => x.f.properties.tipo === tipo).length;
    return n ? `${n} ${n === 1 ? um : varios}` : "";
  }

  function focar() {
    if (matchMedia("(max-width: 899px)").matches) OA.ficha.scrollIntoView({ behavior: "smooth", block: "start" });
    OA.ficha.querySelector(".ficha-titulo")?.focus({ preventScroll: true });
  }

  function pinar(p, voar = false) {
    if (!marcador) {
      const el = document.createElement("div");
      el.className = "pino";
      el.setAttribute("aria-hidden", "true");
      marcador = new maplibregl.Marker({ element: el, anchor: "bottom" });
    }
    marcador.setLngLat(p).addTo(OA.map);
    if (voar) OA.map.easeTo({ center: p, zoom: Math.max(OA.map.getZoom(), 14), duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 900 });
  }

  // ---------- Busca de endereço (Nominatim) ----------
  let ultimoPedido = 0;
  async function buscar(q) {
    const chave = `onde-alaga:busca:${q.toLowerCase()}`;
    try { const salvo = sessionStorage.getItem(chave); if (salvo) return JSON.parse(salvo); } catch {}
    const espera = 1100 - (Date.now() - ultimoPedido);
    if (espera > 0) await new Promise((r) => setTimeout(r, espera));
    ultimoPedido = Date.now();
    const params = new URLSearchParams({
      q, format: "jsonv2", limit: "5", countrycodes: "br", bounded: "1", "accept-language": "pt-BR",
      viewbox: `${CAIXA.oeste},${CAIXA.norte},${CAIXA.leste},${CAIXA.sul}`,
    });
    const r = await fetch(`${NOMINATIM}?${params}`, { headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error(r.status);
    const lista = (await r.json()).map((x) => ({ nome: x.display_name, lng: Number(x.lon), lat: Number(x.lat) }));
    try { sessionStorage.setItem(chave, JSON.stringify(lista)); } catch {}
    return lista;
  }

  const nomeCurto = (nome) => nome.split(",").slice(0, 3).join(",").trim();
  const fmtCep = (c) => `${c.slice(0, 5)}-${c.slice(5)}`;

  // CEP: o ViaCEP devolve rua, bairro e cidade; o Nominatim acha o ponto dessa rua.
  async function enderecoDoCep(cep) {
    const r = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    if (!r.ok) throw new Error(r.status);
    const x = await r.json();
    if (x.erro) return null;
    return { rua: x.logradouro || "", bairro: x.bairro || "", cidade: x.localidade || "", uf: x.uf || "" };
  }

  function irPara(r, cep) {
    saida.innerHTML = "";
    pinar([r.lng, r.lat], true);
    OA.marcar(null);
    fichaRegiao(r.lng, r.lat, { titulo: cep ? `CEP ${fmtCep(cep)}${r.rotulo ? ` · ${r.rotulo}` : ""}` : nomeCurto(r.nome), cep });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = campo.value.trim();
    if (q.length < 3) return;
    const botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    saida.innerHTML = `<p>${T.procurando}</p>`;
    try {
      const soDigitos = q.replace(/\D/g, "");
      if (/^\d{5}-?\d{3}$/.test(q.replace(/\s/g, "")) && soDigitos.length === 8) {
        const end = await enderecoDoCep(soDigitos);
        if (!end) { saida.innerHTML = `<p>${T.cepNaoAchado}</p>`; return; }
        if (end.uf !== "GO") { saida.innerHTML = `<p>${T.cepForaGo(esc(end.cidade), esc(end.uf))}</p>`; return; }
        let lista = end.rua ? await buscar(`${end.rua}, ${end.bairro}, ${end.cidade}`) : [];
        if (!lista.length && end.rua) lista = await buscar(`${end.rua}, ${end.cidade}`);
        if (!lista.length) lista = await buscar(`${end.bairro || end.cidade}, ${end.cidade}`);
        if (!window.ondeAlaga) { saida.innerHTML = `<p>${T.carregandoMapa}</p>`; return; }
        if (!lista.length) { saida.innerHTML = `<p>${T.cepSemPonto(esc([end.rua, end.bairro].filter(Boolean).join(", ")))}</p>`; return; }
        irPara({ ...lista[0], rotulo: [end.rua, end.bairro].filter(Boolean).join(", ") }, soDigitos);
        return;
      }
      const temCidade = /goi[aâ]nia|aparecida|senador canedo|trindade|goianira|nerópolis|neropolis|hidrolândia|hidrolandia|abadia|bela vista|guapó|guapo|caldazinha|terezópolis|terezopolis|bonfinópolis|bonfinopolis|inhumas|brazabrantes|nova veneza|santo antônio de goiás|santo antonio de goias|goianápolis|goianapolis/i.test(q);
      let lista = await buscar(temCidade ? q : `${q}, Goiânia`);
      if (!lista.length && !temCidade) lista = await buscar(q);
      if (!window.ondeAlaga) { saida.innerHTML = `<p>${T.carregandoMapa}</p>`; return; }
      if (!lista.length) {
        saida.innerHTML = `<p>${T.endNaoAchado}</p>`;
      } else if (lista.length === 1) {
        irPara(lista[0]);
      } else {
        saida.innerHTML = `<p>${T.qualDestes}</p><ul class="opcoes-busca">${lista.map((r, i) => `<li><button type="button" class="opcao" data-i="${i}">${esc(nomeCurto(r.nome))}</button></li>`).join("")}</ul>`;
        saida.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => irPara(lista[Number(b.dataset.i)])));
      }
    } catch {
      saida.innerHTML = `<p>${T.buscaFalhou}</p>`;
    } finally {
      botao.disabled = false;
    }
  });

  botaoLocal?.addEventListener("click", () => {
    if (!navigator.geolocation) { semLocal(T.semGeo); return; }
    saida.innerHTML = `<p>${T.pegandoLocal}</p>`;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { longitude: lng, latitude: lat } = pos.coords;
        const dentro = lng >= CAIXA.oeste && lng <= CAIXA.leste && lat >= CAIXA.sul && lat <= CAIXA.norte;
        if (!dentro) { semLocal(T.foraAreaGeo); return; }
        if (!OA) { saida.innerHTML = `<p>${T.carregandoMapa}</p>`; return; }
        irPara({ nome: T.ondeEsta, lng, lat });
      },
      () => semLocal(T.falhouGeo),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  });

  // ---------- Eventos do mapa ----------
  window.addEventListener("onde-alaga:ponto", (e) => {
    const { lng, lat, lugar, local } = e.detail;
    fichaRegiao(lng, lat, { titulo: local ? T.ondeEsta : "", lugar });
  });
  if (window.ondeAlaga) preparar();
  else window.addEventListener("onde-alaga:pronto", preparar, { once: true });

  // ---------- Quem mora e quem atende perto dos pontos (dados do robô) ----------
  let POP = null;
  const blocoExposicao = document.getElementById("exposicao");
  {
    const pegar = (u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    Promise.all([pegar(`${PASTA}exposicao.json`), pegar(`${PASTA}exposicao.geojson`), pegar(`${PASTA}populacao.json`)]).then(([resumo, pontos, pop]) => {
      POP = pop;
      if (!blocoExposicao) return;
      const lista = (pontos?.features || []).filter((f) => f.properties.nome);
      const saude = lista.filter((f) => f.properties.tipo === "saude");
      const escolas = lista.filter((f) => f.properties.tipo === "escola");
      if (!pop && !lista.length) return;
      const n = (v) => v.toLocaleString(LOC);
      const pct = (v) => `${v.toLocaleString(LOC, { maximumFractionDigits: 1 })}%`;
      const medidor = (p, leg) => `<div class="medidor" role="img" aria-label="${esc(leg)}"><span style="--p:${Math.max(p, 1.5).toFixed(1)}%"></span></div><p class="medidor-legenda" aria-hidden="true">${esc(leg)}</p>`;
      const item = (f) => {
        const area = (window.CIDADE_ESPONJA?.areas || []).find((a) => a.id === f.properties.ponto);
        const nomePonto = area ? L(area.nome) : T.expoUmPonto;
        const dist = f.properties.distancia != null ? T.expoDe(n(f.properties.distancia)) : T.expoPertoDe;
        return `<li><span class="bola ${f.properties.tipo === "escola" ? "escola" : "saude"}"></span><span>${esc(f.properties.nome)}<small>${esc(f.properties.detalhe || "")} · ${dist} ${esc(nomePonto)}</small></span></li>`;
      };
      const data = resumo ? new Date(`${resumo.data}T12:00:00`).toLocaleDateString(LOC) : "";
      blocoExposicao.innerHTML = `
        <h3>${T.expoTitulo}</h3>
        ${pop ? `<div class="numeros"><div class="cartao numero"><strong>${n(pop.perto_de_algum_ponto)}</strong><p class="numero-texto">${T.expoMoradores(pop.raio, pop.pontos)}</p>${medidor(pop.perto_de_algum_ponto / pop.moradores_municipio * 100, T.expoMoradoresLeg(pct(pop.perto_de_algum_ponto / pop.moradores_municipio * 100), n(pop.moradores_municipio)))}<p class="fontes"><a href="https://www.ibge.gov.br/estatisticas/sociais/populacao/22827-censo-demografico-2022.html">${T.expoFonteIbge}</a>, ${T.expoContaNossa}</p></div>
          ${resumo ? `<div class="cartao numero"><strong>${saude.length}</strong><p class="numero-texto">${T.expoSaude(resumo.raio)}</p>${resumo.goiania?.total?.saude ? medidor(saude.length / resumo.goiania.total.saude * 100, T.expoSaudeLeg(saude.length, n(resumo.goiania.total.saude), pct(saude.length / resumo.goiania.total.saude * 100))) : ""}<p class="fontes"><a href="https://cnes.datasus.gov.br/">${T.expoFonteCnes}</a></p></div>` : ""}</div>
          <p>${T.expoNotaSgb}</p>` : ""}
        ${saude.length ? `<details class="lista"><summary>${T.expoVerSaude(saude.length)}</summary><ul class="lista-exposicao">${saude.map(item).join("")}</ul></details>` : ""}
        ${escolas.length ? `<details class="lista"><summary>${T.expoVerEscolas(escolas.length)}</summary><ul class="lista-exposicao">${escolas.map(item).join("")}</ul></details>` : ""}
        <p class="fontes">${T.expoRodape(data)} ${lista.length ? `<button type="button" class="link-ficha" id="ver-exposicao">${T.verNoMapa}</button>` : ""}</p>`;
      blocoExposicao.hidden = false;
      document.getElementById("ver-exposicao")?.addEventListener("click", () => {
        const chip = document.querySelector('[data-camada="exposicao"]');
        if (chip && chip.getAttribute("aria-pressed") !== "true") chip.click();
        document.getElementById("mapa").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
  }

  // ---------- Outras cidades: o que os dados nacionais já dizem (robô de dados) ----------
  const blocoCidades = document.getElementById("outras-cidades");
  if (blocoCidades) {
    const pegar = (u) => fetch(u).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    Promise.all([pegar(`${PASTA}populacao.json`), pegar(`${PASTA}exposicao.json`), pegar(`${PASTA}cidades/anapolis.json`), pegar(`${PASTA}cidades/porto-alegre.json`)]).then(([pop, expo, ...outras]) => {
      const cidades = outras.filter(Boolean);
      if (!cidades.length) return;
      const n = (v) => v.toLocaleString(LOC);
      const cartao = (c, extra) => `<li class="cartao"><h4>${esc(c.cidade)} (${esc(c.uf)})</h4>
        <dl><dt>${T.dtMoradores}</dt><dd>${n(c.moradores)}</dd><dt>${T.dtSetores}</dt><dd>${n(c.setores)}</dd><dt>${T.dtSaude}</dt><dd>${n(c.saude)}</dd></dl>
        ${extra}</li>`;
      const goiania = pop && expo ? cartao({ cidade: "Goiânia", uf: "GO", moradores: pop.moradores_municipio, setores: pop.setores || 0, saude: expo.goiania.total.saude },
        `<p class="falta">${T.gynResumo(pop.pontos, n(pop.perto_de_algum_ponto), expo.goiania.perto.saude, pop.raio)}</p>`) : "";
      const dataStr = new Date(`${cidades[0].data}T12:00:00`).toLocaleDateString(LOC);
      blocoCidades.innerHTML = `<ul class="lista-cidades">${goiania}${cidades.map((c) => cartao(c, `<p class="falta">${T.faltaLista(esc(c.cidade))}</p>`)).join("")}</ul>
        <p class="fontes">${T.cidadesRodape(dataStr)}</p>`;
    });
  }

  window.ondeAlagaRegiao = { fichaRegiao, classeEm: (p) => classeEm(p), corregoPerto: (p) => corregoPerto(p) };
})();
