/* Motor educativo do Raio-X do Caça-Níquel (PT-BR e EN).
   Usa CSPRNG real do navegador (crypto.getRandomValues + rejection sampling sem viés de módulo),
   PAR Sheet realista de 10.000 paradas virtuais (RTP exato = 96,00%, margem = 4,00%),
   rolos 3x3 em cascata, Autoplay ao vivo e simulador de 100 pessoas (viés do sobrevivente).
   Zero dinheiro real, zero áudio, zero envio de dados. */

(() => {
  const EN = document.documentElement.lang.toLowerCase().startsWith("en");
  const signedMoney = (v) => (v >= 0 ? "+" : "−") + T.money(Math.abs(v));

  const T = EN ? {
    money: (v) => `R$ ${v.toFixed(2)}`,
    modeRaw: "Unregulated",
    modeUkgc: "UKGC locks",
    modeCustom: "Custom",
    readyRng: "CSPRNG: ready · 10,000 virtual stops · 96.0% RTP",
    readyTitle: "X-Ray active: ",
    readyBody: "Tap Spin or Autoplay 50x. The CSPRNG locks the virtual stop (0–9,999) in <1 ms before the reels move.",
    rngLock: (u32, stop, mult, bet, ret) => {
      const net = ret - bet;
      return `Uint32 ${u32} -> stop #${stop}/10,000 -> ${T.money(ret)} (${mult}x · ${signedMoney(net)})`;
    },
    liveCodeIdle: "Last CSPRNG draw: click Spin to inspect the live Uint32, stop #0–9,999 and PAR Sheet bucket.",
    liveCodeSpin: (u32, hex, stop, label, mult) =>
      `Last draw: Uint32=${u32} (0x${hex}) -> stop=${stop}/9999 -> "${label}" (${mult}x)`,
    tensionRng: () => "Reels 1 & 2 matched! Reel 3 slowing down artificially (virtual stop already locked)...",
    stopIllusionTitle: "ILLUSION OF CONTROL · ",
    stopIllusionBody: (ms) => `You tapped Stop ${ms} ms AFTER the CSPRNG had already locked this spin. Only the animation skipped.`,
    ldwFake: (ret) => `YOU WON ${T.money(ret)}!`,
    ldwHonest: (loss) => `Net loss −${T.money(loss)}`,
    ldwTitle: "LDW TRAP · ",
    ldwOn: (bet, ret, loss) => `Screen celebrated ${T.money(ret)}, but you bet ${T.money(bet)} and LOST ${T.money(loss)}.`,
    ldwOff: (bet, ret, loss) => `UKGC rule ON: no fake celebration. Bet ${T.money(bet)}, returned ${T.money(ret)} (−${T.money(loss)}).`,
    nearTitle: "NEAR-MISS TRAP · ",
    nearOn: "2 stars lined up and the 3rd stopped 1 notch above. Reward circuits fire even though payout is R$ 0.00.",
    nearOff: "Synthetic near-miss OFF: losing spin shown plainly with no jackpot tease.",
    nearPill: "Almost! 1 notch off",
    lossTitle: "Standard loss (0x) · ",
    lossBody: (bet) => `Lost ${T.money(bet)}. 87% of virtual stops lose money while turnover compounds the 4% house edge.`,
    winPill: (ret) => `Won ${T.money(ret)}`,
    winTitle: "Real win (Variable Ratio) · ",
    winBody: (profit) => `+${T.money(profit)} net. Unpredictable wins keep the brain chasing the next pull.`,
    brokeTitle: "BANKROLL WIPED OUT · ",
    brokeBody: (spins, staked, exp) => `R$ 200 gone in ${spins} spins (${T.money(staked)} turnover · ${T.money(exp)} expected 4% house cut).`,
    brokePill: "Balance R$ 0.00",
    autoIdle: "Autoplay 50x",
    autoBlocked: "Autoplay banned (UKGC)",
    autoRunning: (done, total) => `Pause (${done}/${total})`,
    autoPausedTitle: "Autoplay paused · ",
    autoPausedBody: (done) => `Stopped at spin #${done}. Notice how fast the balance and traps stacked up.`,
    batchDoneTitle: (n) => `Autoplay finished (${n} spins) · `,
    batchDoneBody: (staked, houseReal, houseExp, pctLose) =>
      `Turnover ${T.money(staked)}. ${pctLose}% of spins lost money. House net: ${signedMoney(houseReal)} (4% expected: ${T.money(houseExp)}).`,
    logEmpty: "Recent spins and detected traps will stream here live...",
    logLdw: (n, ret, loss) => [`#${n} LDW fake win (${T.money(ret)})`, `−${T.money(loss)}`],
    logNear: (n, bet) => [`#${n} Near-miss (1 notch off)`, `−${T.money(bet)}`],
    logWin: (n, mult, profit) => [`#${n} Real win (${mult}x)`, `+${T.money(profit)}`],
    logLoss: (n, bet) => [`#${n} Standard loss`, `−${T.money(bet)}`],
    speedPrefix: "Speed = profit: ",
    speedSummary: (sec, sph, tph, hph) =>
      `At ${sec}s/spin (${sph.toLocaleString("en-US")} spins/hr), turnover hits ${T.money(tph)}/hr -> ${T.money(hph)}/hr expected house profit, vs. 1 football match every 90 min.`,
    chartEmpty: "Spin or run Autoplay 50x to watch your balance vs. the 4% drain",
    chartStart: "Start",
    chartSpins: (n) => `${n} spins`,
    parLabels: {
      loss: "Standard loss",
      nearmiss: "Near-miss",
      ldw: "LDW (fake win)",
      win15: "Small win",
      win4: "Medium win",
      win12: "Good win",
      win50: "Big win",
      win210: "Super win",
      jackpot: "Max jackpot"
    },
    cohortTitle: (i, bal) => `Person #${i}: ended with ${T.money(bal)}`
  } : {
    money: (v) => `R$ ${v.toFixed(2).replace(".", ",")}`,
    modeRaw: "Sem regra",
    modeUkgc: "Travas UKGC",
    modeCustom: "Personalizado",
    readyRng: "CSPRNG: pronto · 10.000 paradas virtuais · RTP 96,0%",
    readyTitle: "Raio-X ligado: ",
    readyBody: "Clique em Girar ou Autoplay 50x. O CSPRNG trava a parada virtual (0–9.999) em <1 ms antes dos rolos mexerem.",
    rngLock: (u32, stop, mult, bet, ret) => {
      const net = ret - bet;
      return `Uint32 ${u32} -> parada #${stop}/10.000 -> ${T.money(ret)} (${mult}x · ${signedMoney(net)})`;
    },
    liveCodeIdle: "Último sorteio CSPRNG: clique em Girar para ver o Uint32 real, a parada 0–9.999 e a faixa da PAR Sheet.",
    liveCodeSpin: (u32, hex, stop, label, mult) =>
      `Último sorteio: Uint32=${u32} (0x${hex}) -> parada=${stop}/9999 -> "${label}" (${mult}x)`,
    tensionRng: () => "Rolos 1 e 2 bateram! Rolo 3 freando de propósito (a parada virtual já estava travada)...",
    stopIllusionTitle: "ILUSÃO DE CONTROLE · ",
    stopIllusionBody: (ms) => `Você apertou Parar ${ms} ms DEPOIS que o CSPRNG já tinha travado o giro. Só cortou a animação.`,
    ldwFake: (ret) => `GANHOU ${T.money(ret)}!`,
    ldwHonest: (loss) => `Perda real −${T.money(loss)}`,
    ldwTitle: "ARMADILHA LDW · ",
    ldwOn: (bet, ret, loss) => `A tela comemorou ${T.money(ret)}, mas você apostou ${T.money(bet)} e PERDEU ${T.money(loss)}.`,
    ldwOff: (bet, ret, loss) => `Regra UKGC: sem falsa festa. Apostou ${T.money(bet)}, voltou ${T.money(ret)} (−${T.money(loss)}).`,
    nearTitle: "ARMADILHA QUASE-GANHO · ",
    nearOn: "2 estrelas alinharam e a 3ª parou 1 degrau acima. O cérebro reage como vitória, mas o pagamento é R$ 0,00.",
    nearOff: "Quase-ganho artificial desligado: derrota exibida sem encenar prêmio máximo.",
    nearPill: "Quase! Faltou 1 degrau",
    lossTitle: "Derrota comum (0x) · ",
    lossBody: (bet) => `Perdeu ${T.money(bet)}. 87% das paradas virtuais dão prejuízo enquanto a margem de 4% acumula no giro.`,
    winPill: (ret) => `Ganhou ${T.money(ret)}`,
    winTitle: "Vitória real (Reforço variável) · ",
    winBody: (profit) => `+${T.money(profit)} líquidos. Prêmios imprevisíveis mantêm o cérebro buscando o próximo giro.`,
    brokeTitle: "SALDO ZERADO · ",
    brokeBody: (spins, staked, exp) => `R$ 200 sumiram em ${spins} giros (${T.money(staked)} de giro · ${T.money(exp)} de margem esperada de 4%).`,
    brokePill: "Saldo R$ 0,00",
    autoIdle: "Autoplay 50x",
    autoBlocked: "Autoplay proibido (UKGC)",
    autoRunning: (done, total) => `Pausar (${done}/${total})`,
    autoPausedTitle: "Autoplay pausado · ",
    autoPausedBody: (done) => `Parou no giro #${done}. Repare na velocidade em que os truques e o giro acumularam.`,
    batchDoneTitle: (n) => `Autoplay encerrado (${n} giros) · `,
    batchDoneBody: (staked, houseReal, houseExp, pctLose) =>
      `Giro acumulado ${T.money(staked)}. ${pctLose}% das rodadas deram perda. Casa: ${signedMoney(houseReal)} (4% esperado: ${T.money(houseExp)}).`,
    logEmpty: "Os últimos giros e armadilhas detectadas aparecem aqui ao vivo...",
    logLdw: (n, ret, loss) => [`#${n} Festa falsa LDW (${T.money(ret)})`, `−${T.money(loss)}`],
    logNear: (n, bet) => [`#${n} Quase-ganho (1 degrau)`, `−${T.money(bet)}`],
    logWin: (n, mult, profit) => [`#${n} Vitória real (${mult}x)`, `+${T.money(profit)}`],
    logLoss: (n, bet) => [`#${n} Derrota comum`, `−${T.money(bet)}`],
    speedPrefix: "Velocidade = lucro: ",
    speedSummary: (sec, sph, tph, hph) =>
      `A ${sec}s/giro (${sph.toLocaleString("pt-BR")} giros/h), o giro bate ${T.money(tph)}/h -> ${T.money(hph)}/h de lucro esperado da casa, contra 1 jogo de futebol a cada 90 min.`,
    chartEmpty: "Gire ou rode o Autoplay 50x para ver a curva cair contra os 4% da casa",
    chartStart: "Início",
    chartSpins: (n) => `${n} giros`,
    parLabels: {
      loss: "Derrota comum",
      nearmiss: "Quase-ganho",
      ldw: "LDW (festa falsa)",
      win15: "Micro-vitória",
      win4: "Vitória média",
      win12: "Prêmio bom",
      win50: "Prêmio alto",
      win210: "Super prêmio",
      jackpot: "Jackpot máximo"
    },
    cohortTitle: (i, bal) => `Pessoa #${i}: terminou com ${T.money(bal)}`
  };

  // PAR Sheet realista: 10.000 paradas virtuais = 96,00% RTP exato (margem da casa = 4,00%)
  // 87% das paradas dão prejuízo; 31% do RTP fica concentrado nos 12 prêmios ultra-raros (9.988-9.999)
  const PAR_SHEET = [
    { id: "loss",     tipo: "loss",     min: 0,    max: 4999, mult: 0   },
    { id: "nearmiss", tipo: "nearmiss", min: 5000, max: 6699, mult: 0   },
    { id: "ldw",      tipo: "ldw",      min: 6700, max: 8699, mult: 0.4 },
    { id: "win15",    tipo: "win",      min: 8700, max: 9499, mult: 1.5 },
    { id: "win4",     tipo: "win",      min: 9500, max: 9849, mult: 4.0 },
    { id: "win12",    tipo: "win",      min: 9850, max: 9949, mult: 12  },
    { id: "win50",    tipo: "win",      min: 9950, max: 9987, mult: 50  },
    { id: "win210",   tipo: "win",      min: 9988, max: 9997, mult: 210 },
    { id: "jackpot",  tipo: "jackpot",  min: 9998, max: 9999, mult: 500 }
  ];

  // CSPRNG padrão GLI-19 com rejection sampling (zero viés de módulo)
  const MAX_STOPS = 10000;
  const LIMIT_U32 = Math.floor(0x100000000 / MAX_STOPS) * MAX_STOPS;
  const u32Buf = new Uint32Array(1);

  function csprngStop() {
    let u32;
    if (window.crypto && window.crypto.getRandomValues) {
      do {
        window.crypto.getRandomValues(u32Buf);
        u32 = u32Buf[0];
      } while (u32 >= LIMIT_U32);
    } else {
      u32 = Math.floor(Math.random() * LIMIT_U32);
    }
    return { u32, stop: u32 % MAX_STOPS };
  }

  function sortearCSPRNG() {
    const { u32, stop } = csprngStop();
    const faixa = PAR_SHEET.find((f) => stop >= f.min && stop <= f.max) || PAR_SHEET[0];
    return {
      u32,
      hex: u32.toString(16).padStart(8, "0"),
      stop,
      id: faixa.id,
      tipo: faixa.tipo,
      mult: faixa.mult
    };
  }

  // 5 símbolos geométricos limpos (sem estética de cassino neon)
  const SYMS = ["estrela", "losango", "escudo", "circulo", "triangulo"];
  function svgSymbol(kind) {
    switch (kind) {
      case "estrela":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,5 40,22 59,24 44,37 49,56 32,46 15,56 20,37 5,24 24,22" fill="var(--amarelo)" stroke="var(--amarelo-escuro)" stroke-width="3" stroke-linejoin="round"/></svg>';
      case "losango":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,7 56,32 32,57 8,32" fill="var(--verde-fundo)"/><polygon points="32,17 45,32 32,47 19,32" fill="var(--verde-claro)"/></svg>';
      case "escudo":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32,8 L52,16 V34 C52,46 43,53 32,58 C21,53 12,46 12,34 V16 Z" fill="var(--azul)"/><circle cx="32" cy="31" r="8" fill="var(--azul-claro)"/></svg>';
      case "circulo":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="21" fill="var(--azul-medio)"/><circle cx="32" cy="32" r="10" fill="var(--branco)"/></svg>';
      default:
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,10 55,52 9,52" fill="var(--texto-suave)"/></svg>';
    }
  }

  function randSym(exclude) {
    let s;
    do { s = SYMS[Math.floor(Math.random() * SYMS.length)]; } while (s === exclude);
    return s;
  }

  function montarParada3x3(res, nearMissOn) {
    let mid, top = [null, null, null], bot = [null, null, null];
    if (res.tipo === "jackpot" || res.mult >= 50) {
      mid = ["estrela", "estrela", "estrela"];
    } else if (res.tipo === "win") {
      const s = res.mult >= 12 ? "losango" : (res.mult >= 4 ? "escudo" : "circulo");
      mid = [s, s, s];
    } else if (res.tipo === "ldw") {
      mid = ["triangulo", "triangulo", "circulo"];
    } else if (res.tipo === "nearmiss" && nearMissOn) {
      mid = ["estrela", "estrela", "triangulo"];
      top[2] = "estrela";
    } else {
      const a = SYMS[1 + Math.floor(Math.random() * 4)];
      const b = SYMS[1 + ((SYMS.indexOf(a) + 1 + Math.floor(Math.random() * 2)) % 4)];
      const c = SYMS[1 + ((SYMS.indexOf(b) + 1) % 4)];
      mid = [a, b, c];
    }
    return [0, 1, 2].map((i) => [
      top[i] || randSym(mid[i]),
      mid[i],
      bot[i] || randSym(mid[i])
    ]);
  }

  const INITIAL_BALANCE = 200;
  let state = {
    balance: INITIAL_BALANCE,
    bet: 5,
    spins: 0,
    totalStaked: 0,
    totalReturned: 0,
    realWins: 0,
    ldws: 0,
    nearMisses: 0,
    history: [INITIAL_BALANCE],
    stakedHistory: [0],
    logs: [],
    current3x3: [
      ["triangulo", "estrela", "circulo"],
      ["escudo", "losango", "triangulo"],
      ["losango", "circulo", "escudo"]
    ],
    spinning: false,
    pendingTimers: [],
    pendingOutcome: null,
    spinStartedAt: 0,
    autoActive: false,
    autoTotal: 50,
    autoDone: 0,
    autoSpeed: "5x",
    opts: { turbo: true, ldw: true, nearMiss: true, stopFake: true }
  };

  const $ = (id) => document.getElementById(id);
  const elSaldo = $("sim-saldo");
  const elBadgeModo = $("sim-badge-modo");
  const elVisorMoldura = $("visor-moldura");
  const elJanelas = [$("janela-0"), $("janela-1"), $("janela-2")];
  const elFaixas = [$("faixa-0"), $("faixa-1"), $("faixa-2")];
  const elFlutuante = $("flutuante-tela");
  const elHud = $("hud-raiox");
  const elHudRng = $("hud-rng");
  const elHudAlerta = $("hud-alerta");
  const elBtnGirar = $("btn-girar");
  const elBtnParar = $("btn-parar");
  const elBtnAuto = $("btn-auto");
  const elBtnReset = $("btn-reset");
  const elMSpins = $("m-spins");
  const elMGiro = $("m-giro");
  const elMCasa = $("m-casa");
  const elMLdw = $("m-ldw");
  const elMNear = $("m-near");
  const elMReal = $("m-real");
  const elLogLista = $("log-lista");
  const elSvg = $("grafico-svg");
  const elVel = $("velocidade-barra");
  const elCodigoVivo = $("codigo-vivo");

  const ckTurbo = $("opt-turbo");
  const ckLdw = $("opt-ldw");
  const ckNear = $("opt-near");
  const ckStop = $("opt-stop");
  const btnPresetRaw = $("preset-raw");
  const btnPresetUkgc = $("preset-ukgc");
  const betBtns = [...document.querySelectorAll(".aposta-btn")];
  const velBtns = [...document.querySelectorAll(".vel-btn")];

  // Elementos do simulador de 100 pessoas
  const elBtnCoorte = $("btn-coorte");
  const elCoorteGrade = $("coorte-grade");
  const elCPerderam = $("c-perderam");
  const elCZeraram = $("c-zeraram");
  const elCPico = $("c-pico");
  const elCCasa = $("c-casa");

  function destacarParRow(id) {
    document.querySelectorAll(".par-tabela tbody tr[data-par]").forEach((tr) => {
      tr.classList.toggle("ativo", tr.dataset.par === id);
    });
  }

  function atualizarCodigoVivo(res) {
    if (!elCodigoVivo) return;
    if (!res) {
      elCodigoVivo.textContent = T.liveCodeIdle;
      destacarParRow(null);
      return;
    }
    elCodigoVivo.textContent = T.liveCodeSpin(res.u32, res.hex, res.stop, T.parLabels[res.id] || res.id, res.mult);
    destacarParRow(res.id);
  }

  function cellHeight() {
    const first = elFaixas[0].firstElementChild;
    return first ? first.getBoundingClientRect().height || 54 : 54;
  }

  function clearSpinTimers() {
    state.pendingTimers.forEach((t) => clearTimeout(t));
    state.pendingTimers = [];
  }

  function renderStaticReels(cols) {
    state.current3x3 = cols;
    cols.forEach((col, i) => {
      elJanelas[i].classList.remove("tensao");
      const faixa = elFaixas[i];
      faixa.style.transition = "none";
      faixa.style.transform = "translateY(0)";
      faixa.innerHTML = col.map((s) => `<div class="rolo-celula">${svgSymbol(s)}</div>`).join("");
    });
  }

  function animarRolos3x3(targetCols, durations, tensionReel3) {
    const ch = cellHeight();
    targetCols.forEach((col, i) => {
      const faixa = elFaixas[i];
      const fillerCount = 7 + i * 3 + (i === 2 && tensionReel3 ? 4 : 0);
      const items = [...col];
      for (let k = 0; k < fillerCount; k++) items.push(SYMS[(k + i * 2 + Math.floor(Math.random() * 5)) % 5]);
      items.push(...state.current3x3[i]);

      faixa.style.transition = "none";
      faixa.innerHTML = items.map((s) => `<div class="rolo-celula">${svgSymbol(s)}</div>`).join("");
      const startOffset = -(items.length - 3) * ch;
      faixa.style.transform = `translateY(${startOffset}px)`;
      void faixa.offsetHeight;

      const easing = (i === 2 && tensionReel3)
        ? "cubic-bezier(.12, .88, .18, 1)"
        : "cubic-bezier(.18, .92, .28, 1.03)";
      faixa.style.transition = `transform ${durations[i]}ms ${easing}`;
      faixa.style.transform = "translateY(0)";
    });
    state.current3x3 = targetCols;
  }

  function setHud(classe, titulo, corpo) {
    elHud.className = "hud-raiox" + (classe ? " " + classe : "");
    elHudAlerta.textContent = "";
    const st = document.createElement("strong");
    st.textContent = titulo;
    elHudAlerta.append(st, document.createTextNode(corpo));
  }

  function setFlutuante(classe, texto) {
    elVisorMoldura.classList.remove("falsa-festa", "vitoria-real");
    if (classe === "falsa-festa") elVisorMoldura.classList.add("falsa-festa");
    if (classe === "vitoria-real") elVisorMoldura.classList.add("vitoria-real");
    if (!texto) {
      elFlutuante.className = "flutuante-tela";
      elFlutuante.textContent = "";
      return;
    }
    elFlutuante.className = "flutuante-tela visivel " + classe;
    elFlutuante.textContent = texto;
  }

  function pushLog(classe, esq, dir) {
    state.logs.unshift({ classe, esq, dir });
    if (state.logs.length > 4) state.logs.pop();
    elLogLista.textContent = "";
    state.logs.forEach((item) => {
      const li = document.createElement("li");
      li.className = item.classe;
      const s1 = document.createElement("span");
      s1.textContent = item.esq;
      const s2 = document.createElement("span");
      s2.textContent = item.dir;
      li.append(s1, s2);
      elLogLista.appendChild(li);
    });
  }

  function atualizarVelocidade() {
    const sec = state.opts.turbo ? 0.8 : 2.5;
    const sph = Math.round(3600 / sec);
    const tph = sph * state.bet;
    const hph = tph * 0.04;
    elVel.textContent = "";
    const strong = document.createElement("strong");
    strong.textContent = T.speedPrefix;
    elVel.append(strong, document.createTextNode(T.speedSummary(sec, sph, tph, hph)));
  }

  function isUkgcStrict() {
    const o = state.opts;
    return !o.turbo && !o.ldw && !o.nearMiss && !o.stopFake;
  }

  function atualizarBadgePreset() {
    const o = state.opts;
    const isRaw = o.turbo && o.ldw && o.nearMiss && o.stopFake;
    const isUkgc = isUkgcStrict();
    btnPresetRaw.setAttribute("aria-pressed", String(isRaw));
    btnPresetUkgc.setAttribute("aria-pressed", String(isUkgc));
    elBadgeModo.className = "badge-estado " + (isUkgc ? "limpo" : (isRaw ? "perigo" : "alerta"));
    elBadgeModo.textContent = isUkgc ? T.modeUkgc : (isRaw ? T.modeRaw : T.modeCustom);
    elBtnParar.style.display = o.stopFake ? "" : "none";

    if (isUkgc && state.autoActive) pararAutoplay(false);
    if (!state.autoActive) {
      elBtnAuto.disabled = isUkgc;
      elBtnAuto.textContent = isUkgc ? T.autoBlocked : T.autoIdle;
    }
    atualizarVelocidade();
  }

  function desenharGrafico() {
    const W = 520, H = 165, PL = 48, PR = 14, PT = 14, PB = 24;
    const iw = W - PL - PR, ih = H - PT - PB;
    const h = state.history;
    const s = state.stakedHistory;
    elSvg.textContent = "";

    const ns = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs, txt) => {
      const n = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      if (txt != null) n.textContent = txt;
      return n;
    };

    if (h.length <= 1) {
      elSvg.appendChild(mk("text", {
        x: W / 2, y: H / 2, "text-anchor": "middle",
        fill: "var(--texto-suave)", "font-size": "12", "font-weight": "700"
      }, T.chartEmpty));
      return;
    }

    const maxVal = Math.max(INITIAL_BALANCE * 1.15, ...h);
    const xAt = (i) => PL + (i / (h.length - 1)) * iw;
    const yAt = (v) => PT + ih - (Math.max(0, v) / maxVal) * ih;

    [0, maxVal / 2, maxVal].forEach((val) => {
      const y = yAt(val);
      elSvg.appendChild(mk("line", { x1: PL, y1: y, x2: W - PR, y2: y, stroke: "var(--borda)", "stroke-width": "1" }));
      elSvg.appendChild(mk("text", { x: PL - 6, y: y + 4, "text-anchor": "end", fill: "var(--texto-suave)", "font-size": "10" },
        `R$${Math.round(val)}`));
    });

    const yInit = yAt(INITIAL_BALANCE);
    elSvg.appendChild(mk("line", {
      x1: PL, y1: yInit, x2: W - PR, y2: yInit,
      stroke: "var(--azul-texto)", "stroke-dasharray": "4 4", "stroke-width": "1", opacity: "0.45"
    }));

    const ptsExp = s.map((st, i) => `${xAt(i).toFixed(1)},${yAt(INITIAL_BALANCE - st * 0.04).toFixed(1)}`).join(" ");
    elSvg.appendChild(mk("polyline", {
      points: ptsExp, fill: "none", stroke: "var(--vermelho-texto)",
      "stroke-width": "2", "stroke-dasharray": "5 3"
    }));

    const ptsReal = h.map((val, i) => `${xAt(i).toFixed(1)},${yAt(val).toFixed(1)}`).join(" ");
    elSvg.appendChild(mk("polyline", {
      points: ptsReal, fill: "none", stroke: "var(--azul-texto)",
      "stroke-width": "2.6", "stroke-linejoin": "round", "stroke-linecap": "round"
    }));

    elSvg.appendChild(mk("text", { x: PL, y: H - 6, fill: "var(--texto-suave)", "font-size": "10" }, T.chartStart));
    elSvg.appendChild(mk("text", { x: W - PR, y: H - 6, "text-anchor": "end", fill: "var(--texto-suave)", "font-size": "10" }, T.chartSpins(state.spins)));
  }

  function atualizarPlacar() {
    elSaldo.textContent = T.money(state.balance);
    elMSpins.textContent = String(state.spins);
    elMGiro.textContent = T.money(state.totalStaked);
    const houseReal = state.totalStaked - state.totalReturned;
    elMCasa.textContent = signedMoney(houseReal);
    elMLdw.textContent = String(state.ldws);
    elMNear.textContent = String(state.nearMisses);
    elMReal.textContent = String(state.realWins);
    desenharGrafico();
  }

  function aplicarDesfecho(res, bet, targetCols, silent) {
    const ret = +(bet * res.mult).toFixed(2);
    state.balance = Math.max(0, +(state.balance - bet + ret).toFixed(2));
    state.spins += 1;
    state.totalStaked = +(state.totalStaked + bet).toFixed(2);
    state.totalReturned = +(state.totalReturned + ret).toFixed(2);
    if (res.tipo === "ldw") state.ldws += 1;
    if (res.tipo === "nearmiss") state.nearMisses += 1;
    if (res.tipo === "win" || res.tipo === "jackpot") state.realWins += 1;
    state.history.push(state.balance);
    state.stakedHistory.push(state.totalStaked);

    if (silent) return;

    elJanelas[2].classList.remove("tensao");
    atualizarCodigoVivo(res);

    if (res.tipo === "ldw") {
      const loss = +(bet - ret).toFixed(2);
      const [l1, l2] = T.logLdw(state.spins, ret, loss);
      pushLog("armadilha", l1, l2);
      if (state.opts.ldw) {
        setFlutuante("falsa-festa", T.ldwFake(ret));
        setHud("armadilha", T.ldwTitle, T.ldwOn(bet, ret, loss));
      } else {
        setFlutuante("perda-honesta", T.ldwHonest(loss));
        setHud("ok", T.ldwTitle, T.ldwOff(bet, ret, loss));
      }
    } else if (res.tipo === "nearmiss") {
      const [l1, l2] = T.logNear(state.spins, bet);
      pushLog(state.opts.nearMiss ? "armadilha" : "comum", l1, l2);
      if (state.opts.nearMiss) {
        setFlutuante("perda-honesta", T.nearPill);
        setHud("armadilha", T.nearTitle, T.nearOn);
      } else {
        setFlutuante("", "");
        setHud("ok", T.nearTitle, T.nearOff);
      }
    } else if (res.tipo === "win" || res.tipo === "jackpot") {
      const profit = +(ret - bet).toFixed(2);
      const [l1, l2] = T.logWin(state.spins, res.mult, profit);
      pushLog("vitoria", l1, l2);
      setFlutuante("vitoria-real", T.winPill(ret));
      setHud("ok", T.winTitle, T.winBody(profit));
    } else {
      const [l1, l2] = T.logLoss(state.spins, bet);
      pushLog("comum", l1, l2);
      setFlutuante("", "");
      setHud("", T.lossTitle, T.lossBody(bet));
    }

    if (state.balance <= 0) {
      setFlutuante("perda-honesta", T.brokePill);
      setHud("armadilha", T.brokeTitle, T.brokeBody(state.spins, state.totalStaked, state.totalStaked * 0.04));
    }
    atualizarPlacar();
  }

  function finalizarGiro(clicouParar) {
    if (!state.spinning) return;
    clearSpinTimers();
    const elapsed = Math.max(12, Math.round(performance.now() - state.spinStartedAt));
    const { res, bet, cols } = state.pendingOutcome;
    state.spinning = false;
    state.pendingOutcome = null;
    if (clicouParar) renderStaticReels(cols);
    elBtnGirar.disabled = state.autoActive;
    elBtnParar.disabled = true;
    aplicarDesfecho(res, bet, cols, false);
    if (clicouParar) {
      setHud("armadilha", T.stopIllusionTitle, T.stopIllusionBody(elapsed));
    }
    if (state.autoActive) {
      state.autoDone += 1;
      if (state.balance <= 0 || state.autoDone >= state.autoTotal) {
        encerrarAutoplay();
      } else {
        elBtnAuto.textContent = T.autoRunning(state.autoDone, state.autoTotal);
        const pausa = state.autoSpeed === "5x" ? 85 : 320;
        state.pendingTimers.push(setTimeout(() => dispararGiro(true), pausa));
      }
    }
  }

  function dispararGiro(fromAuto) {
    if (state.spinning) return;
    if (state.balance <= 0) {
      if (state.autoActive) encerrarAutoplay();
      return;
    }
    const bet = Math.min(state.bet, state.balance);
    const res = sortearCSPRNG();
    const ret = +(bet * res.mult).toFixed(2);
    const cols = montarParada3x3(res, state.opts.nearMiss);
    const isTension = !fromAuto && state.opts.nearMiss && (res.tipo === "nearmiss" || res.tipo === "jackpot");

    state.spinning = true;
    state.spinStartedAt = performance.now();
    state.pendingOutcome = { res, bet, cols };
    elBtnGirar.disabled = true;
    elBtnParar.disabled = !state.opts.stopFake || fromAuto;
    setFlutuante("", "");

    // Mostra o Uint32 real e a parada 0..9.999 ANTES dos rolos pararem!
    elHudRng.textContent = T.rngLock(res.u32, res.stop, res.mult, bet, ret);

    let durations;
    if (fromAuto && state.autoSpeed === "5x") {
      durations = [100, 145, 195];
    } else if (state.opts.turbo) {
      durations = isTension ? [380, 560, 1180] : [380, 560, 780];
    } else {
      durations = [1100, 1800, 2500];
    }

    animarRolos3x3(cols, durations, isTension);

    if (isTension) {
      state.pendingTimers.push(setTimeout(() => {
        if (!state.spinning) return;
        elJanelas[2].classList.add("tensao");
        elHudRng.textContent = T.tensionRng();
      }, durations[1]));
    }

    state.pendingTimers.push(setTimeout(() => finalizarGiro(false), durations[2] + 20));
  }

  function encerrarAutoplay() {
    const done = state.autoDone;
    state.autoActive = false;
    elBtnAuto.classList.remove("rodando");
    elBtnGirar.disabled = false;
    atualizarBadgePreset();
    if (state.balance > 0 && done > 0) {
      const houseReal = state.totalStaked - state.totalReturned;
      const pctLose = state.spins > 0 ? Math.round(((state.spins - state.realWins) / state.spins) * 100) : 87;
      setHud("armadilha", T.batchDoneTitle(done), T.batchDoneBody(state.totalStaked, houseReal, state.totalStaked * 0.04, pctLose));
    }
  }

  function pararAutoplay(mostrarMsg) {
    const done = state.autoDone;
    clearSpinTimers();
    if (state.spinning && state.pendingOutcome) {
      const { res, bet, cols } = state.pendingOutcome;
      state.spinning = false;
      state.pendingOutcome = null;
      renderStaticReels(cols);
      aplicarDesfecho(res, bet, cols, false);
    }
    state.autoActive = false;
    elBtnAuto.classList.remove("rodando");
    elBtnGirar.disabled = false;
    elBtnParar.disabled = true;
    atualizarBadgePreset();
    if (mostrarMsg) setHud("", T.autoPausedTitle, T.autoPausedBody(done));
  }

  function rodarSkip(qtd) {
    if (state.spinning) finalizarGiro(false);
    let feitos = 0, lastRes = null, lastCols = null;
    for (let i = 0; i < qtd; i++) {
      if (state.balance <= 0) break;
      const bet = Math.min(state.bet, state.balance);
      const res = sortearCSPRNG();
      const cols = montarParada3x3(res, state.opts.nearMiss);
      lastRes = res;
      lastCols = cols;
      aplicarDesfecho(res, bet, cols, true);
      feitos += 1;
    }
    if (lastCols) renderStaticReels(lastCols);
    if (lastRes) atualizarCodigoVivo(lastRes);
    const houseReal = state.totalStaked - state.totalReturned;
    const houseExp = state.totalStaked * 0.04;
    const pctLose = state.spins > 0 ? Math.round(((state.spins - state.realWins) / state.spins) * 100) : 87;
    elHudRng.textContent = T.batchDoneTitle(feitos) + T.money(state.totalStaked);
    if (state.balance <= 0) {
      setFlutuante("perda-honesta", T.brokePill);
      setHud("armadilha", T.brokeTitle, T.brokeBody(state.spins, state.totalStaked, houseExp));
    } else {
      setHud("armadilha", T.batchDoneTitle(feitos), T.batchDoneBody(state.totalStaked, houseReal, houseExp, pctLose));
    }
    atualizarPlacar();
  }

  function toggleAutoplay() {
    if (isUkgcStrict()) return;
    if (state.autoActive) {
      pararAutoplay(true);
      return;
    }
    if (state.balance <= 0) return;
    if (state.autoSpeed === "skip") {
      rodarSkip(50);
      return;
    }
    state.autoActive = true;
    state.autoTotal = 50;
    state.autoDone = 0;
    elBtnAuto.classList.add("rodando");
    elBtnAuto.textContent = T.autoRunning(0, 50);
    dispararGiro(true);
  }

  // Simulador de 100 pessoas (viés do sobrevivente): 100 pessoas x R$ 200 x até 200 giros de R$ 5
  function simular100Pessoas() {
    if (!elCoorteGrade) return;
    const N = 100, START = 200, BET = 5, MAX_SPINS = 200;
    const finais = [];
    let zeraram = 0, perderam = 0, maxSaldo = 0, totalDeposito = N * START, totalFinal = 0;

    for (let p = 0; p < N; p++) {
      let bal = START;
      for (let s = 0; s < MAX_SPINS && bal > 0; s++) {
        const b = Math.min(BET, bal);
        const res = sortearCSPRNG();
        bal = Math.max(0, +(bal - b + b * res.mult).toFixed(2));
      }
      finais.push(bal);
      totalFinal += bal;
      if (bal <= 0) { zeraram += 1; perderam += 1; }
      else if (bal < START) { perderam += 1; }
      if (bal > maxSaldo) maxSaldo = bal;
    }

    // Ordena do pior (R$ 0) ao maior pico para a leitura visual ficar instantânea
    finais.sort((a, b) => a - b);
    elCoorteGrade.textContent = "";
    finais.forEach((bal, idx) => {
      const cell = document.createElement("span");
      let cls = "pessoa-cel ";
      if (bal <= 0) cls += "zerou";
      else if (bal < START) cls += "perdeu";
      else if (bal === maxSaldo && bal >= START * 2) cls += "pico";
      else cls += "lucrou";
      cell.className = cls;
      cell.title = T.cohortTitle(idx + 1, bal);
      elCoorteGrade.appendChild(cell);
    });

    const lucroCasa = totalDeposito - totalFinal;
    elCPerderam.textContent = `${perderam}/100`;
    elCZeraram.textContent = `${zeraram}/100`;
    elCPico.textContent = T.money(maxSaldo);
    elCCasa.textContent = signedMoney(lucroCasa);
  }

  function zerar() {
    if (state.autoActive) pararAutoplay(false);
    clearSpinTimers();
    state.spinning = false;
    state.pendingOutcome = null;
    state.balance = INITIAL_BALANCE;
    state.spins = 0;
    state.totalStaked = 0;
    state.totalReturned = 0;
    state.realWins = 0;
    state.ldws = 0;
    state.nearMisses = 0;
    state.history = [INITIAL_BALANCE];
    state.stakedHistory = [0];
    state.logs = [];
    elBtnGirar.disabled = false;
    elBtnParar.disabled = true;
    elLogLista.innerHTML = `<li class="comum"><span>${T.logEmpty}</span></li>`;
    renderStaticReels([
      ["triangulo", "estrela", "circulo"],
      ["escudo", "losango", "triangulo"],
      ["losango", "circulo", "escudo"]
    ]);
    setFlutuante("", "");
    elHudRng.textContent = T.readyRng;
    setHud("", T.readyTitle, T.readyBody);
    atualizarCodigoVivo(null);
    atualizarBadgePreset();
    atualizarPlacar();
  }

  function syncChecks() {
    ckTurbo.checked = state.opts.turbo;
    ckLdw.checked = state.opts.ldw;
    ckNear.checked = state.opts.nearMiss;
    ckStop.checked = state.opts.stopFake;
    atualizarBadgePreset();
  }

  btnPresetRaw.addEventListener("click", () => {
    state.opts = { turbo: true, ldw: true, nearMiss: true, stopFake: true };
    syncChecks();
  });
  btnPresetUkgc.addEventListener("click", () => {
    state.opts = { turbo: false, ldw: false, nearMiss: false, stopFake: false };
    syncChecks();
  });

  [
    [ckTurbo, "turbo"],
    [ckLdw, "ldw"],
    [ckNear, "nearMiss"],
    [ckStop, "stopFake"]
  ].forEach(([el, key]) => {
    el.addEventListener("change", () => {
      state.opts[key] = el.checked;
      atualizarBadgePreset();
    });
  });

  betBtns.forEach((b) => {
    b.addEventListener("click", () => {
      state.bet = Number(b.dataset.bet);
      betBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      atualizarVelocidade();
    });
  });

  velBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const nova = b.dataset.vel;
      state.autoSpeed = nova;
      velBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state.autoActive && nova === "skip") {
        const falta = Math.max(0, state.autoTotal - state.autoDone);
        pararAutoplay(false);
        if (falta > 0) rodarSkip(falta);
      }
    });
  });

  elBtnGirar.addEventListener("click", () => dispararGiro(false));
  elBtnParar.addEventListener("click", () => finalizarGiro(true));
  elBtnAuto.addEventListener("click", toggleAutoplay);
  elBtnReset.addEventListener("click", zerar);
  if (elBtnCoorte) elBtnCoorte.addEventListener("click", simular100Pessoas);

  syncChecks();
  zerar();
  simular100Pessoas();
})();
