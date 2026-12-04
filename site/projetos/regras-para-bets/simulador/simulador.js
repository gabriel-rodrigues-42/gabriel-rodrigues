/* Motor educativo do Raio-X do Caça-Níquel (PT-BR e EN).
   Zero dinheiro real, zero áudio, zero envio de dados.
   Modelo matemático exato: RTP = 96,0% (margem da casa = 4,0%).
   Distribuição de resultados por giro:
     48,0% derrota comum (0x)
     17,0% quase-ganho / near-miss (0x)
     21,0% perda disfarçada de vitória / LDW (0,4x -> 0,084)
      8,0% micro-vitória (1,2x -> 0,096)
      4,0% vitória média (3,0x -> 0,120)
      1,5% prêmio alto (12,0x -> 0,180)
      0,5% prêmio raro (96,0x -> 0,480)
   Soma de probabilidades = 1,000 | Retorno esperado = 0,960 (96% RTP). */

(() => {
  const EN = document.documentElement.lang.toLowerCase().startsWith("en");
  const signedMoney = (v) => (v >= 0 ? "+" : "−") + T.money(Math.abs(v));

  const T = EN ? {
    money: (v) => `R$ ${v.toFixed(2)}`,
    modeRaw: "Unregulated (hooks ON)",
    modeUkgc: "UKGC-style locks (hooks OFF)",
    modeCustom: "Custom mix",
    readyMsg: "Click Spin or Fast-forward to see how the algorithm reacts.",
    readyXrayTitle: "X-Ray standing by",
    readyXrayBody: "Every spin is decided by the Random Number Generator (RNG) in under 1 millisecond, before the reels even start moving.",
    spinningMsg: "Reels spinning...",
    rngDecided: (ms, mult, bet, ret) => {
      const net = ret - bet;
      const sign = net >= 0 ? "+" : "-";
      return `RNG locked in ${ms} ms: return ${T.money(ret)} (${mult}x) · real net ${sign}${T.money(Math.abs(net))}. Stop button cannot change this.`;
    },
    stopClicked: (ms) => `Illusion of control: you hit Stop ${ms} ms AFTER the RNG had already locked the outcome. The button only shortened the animation.`,
    ldwPlayerFake: (ret) => `YOU WON ${T.money(ret)}!`,
    ldwPlayerHonest: (ret, loss) => `Returned ${T.money(ret)} (net loss of ${T.money(loss)}).`,
    ldwXrayTitle: "TRAP DETECTED · Loss Disguised as a Win (LDW)",
    ldwXrayOn: (bet, ret, loss) => `The screen celebrated ${T.money(ret)}, but you bet ${T.money(bet)} and LOST ${T.money(loss)}. Mike Dixon's lab studies show your heart rate spikes as if you had won.`,
    ldwXrayOff: (bet, ret, loss) => `With LDW celebrations blocked (UKGC rule), the screen shows the truth: you bet ${T.money(bet)}, got ${T.money(ret)} back and lost ${T.money(loss)}.`,
    nearMissPlayer: "Almost! One notch away from the jackpot.",
    lossPlayer: "No match on this spin.",
    nearMissXrayTitle: "TRAP DETECTED · Artificial Near-Miss",
    nearMissXrayOn: "Two top symbols landed on the line and the third stopped one notch above. Luke Clark's fMRI studies show near-misses fire reward pathways and urge you to spin again, even though it is a 0x loss.",
    nearMissXrayOff: "Synthetic near-miss weighting is OFF. A losing spin displays as an ordinary non-matching stop without teasing a jackpot.",
    lossXrayTitle: "Standard loss (0x)",
    lossXrayBody: (bet) => `You lost ${T.money(bet)}. Across all spins, 86% lose money, while the house edge quietly compounds with every spin.`,
    winPlayer: (ret, profit) => `Real win: ${T.money(ret)} (+${T.money(profit)} net).`,
    winXrayTitle: "Real win (Variable Ratio reinforcement)",
    winXrayBody: (ret, profit) => `You gained ${T.money(profit)} net. Unpredictable wins are the core of Skinner's variable-ratio schedule: they keep players spinning long after the bankroll starts draining.`,
    brokeMsg: "Fictional balance reached R$ 0.00. Click Reset to test again.",
    brokeXrayTitle: "Bankroll wiped out",
    brokeXrayBody: (spins, staked, expected) => `After ${spins} spins and ${T.money(staked)} in total turnover, the 4% house edge (${T.money(expected)} expected profit) drained the starting R$ 200.`,
    batchDone: (n, ldw, nm, realW) => `Simulated ${n} spins: ${realW} real wins, ${ldw} fake LDW celebrations, ${nm} near-misses.`,
    batchXrayTitle: (n) => `${n} spins fast-forwarded`,
    batchXrayBody: (staked, houseReal, houseExp, pctLose) => `Total turnover hit ${T.money(staked)}. Even with 96% RTP, ${pctLose}% of spins lost money. House net in this run: ${signedMoney(houseReal)} (expected 4%: ${T.money(houseExp)}).`,
    speedSummary: (sec, sph, tph, hph) =>
      `At ${sec}s per spin (${sph.toLocaleString("en-US")} spins/hour), this bet cycles ${T.money(tph)}/hour in turnover and generates ${T.money(hph)}/hour in expected house profit (4% edge), compared to 1 match every 90 minutes in football.`,
    chartEmpty: "Spin or fast-forward to plot your balance vs. the 4% mathematical drain",
    chartStart: "Start",
    chartSpins: (n) => `${n} spins`,
    symNames: {
      estrela: "Star (top symbol)",
      losango: "Diamond",
      circulo: "Circle",
      triangulo: "Triangle",
      quadrado: "Square"
    }
  } : {
    money: (v) => `R$ ${v.toFixed(2).replace(".", ",")}`,
    modeRaw: "Sem regra (truques ligados)",
    modeUkgc: "Travas estilo Reino Unido (UKGC)",
    modeCustom: "Combinação personalizada",
    readyMsg: "Clique em Girar ou Avançar giros para ver como o algoritmo reage.",
    readyXrayTitle: "Raio-X pronto",
    readyXrayBody: "Cada rodada é decidida pelo gerador de números aleatórios (RNG) em menos de 1 milissegundo, antes mesmo dos rolos começarem a mexer.",
    spinningMsg: "Rolos girando...",
    rngDecided: (ms, mult, bet, ret) => {
      const net = ret - bet;
      const sign = net >= 0 ? "+" : "−";
      return `RNG travado em ${ms} ms: retorno ${T.money(ret)} (${mult}x) · saldo líquido ${sign}${T.money(Math.abs(net))}. O botão Parar não muda este número.`;
    },
    stopClicked: (ms) => `Ilusão de controle: você apertou Parar ${ms} ms DEPOIS que o RNG já tinha travado o resultado. O botão só encurtou a animação.`,
    ldwPlayerFake: (ret) => `VOCÊ GANHOU ${T.money(ret)}!`,
    ldwPlayerHonest: (ret, loss) => `Voltou ${T.money(ret)} (perda real de ${T.money(loss)}).`,
    ldwXrayTitle: "ARMADILHA · Perda Disfarçada de Vitória (LDW)",
    ldwXrayOn: (bet, ret, loss) => `A tela comemorou ${T.money(ret)}, mas você apostou ${T.money(bet)} e PERDEU ${T.money(loss)}. Estudos de Mike Dixon mostram que a frequência cardíaca dispara como se fosse vitória.`,
    ldwXrayOff: (bet, ret, loss) => `Com a celebração de LDW proibida (regra UKGC), a tela mostra a verdade: você apostou ${T.money(bet)}, recebeu ${T.money(ret)} e perdeu ${T.money(loss)}.`,
    nearMissPlayer: "Quase! Faltou um símbolo para o prêmio máximo.",
    lossPlayer: "Sem combinação nesta rodada.",
    nearMissXrayTitle: "ARMADILHA · Quase-Ganho (Near-Miss)",
    nearMissXrayOn: "Dois símbolos máximos alinharam e o terceiro parou um degrau acima. Exames de fMRI (Luke Clark) mostram que o cérebro ativa o circuito de recompensa e aumenta a vontade de girar de novo, mesmo sendo derrota 0x.",
    nearMissXrayOff: "Peso artificial de quase-ganho desligado. Uma derrota comum aparece sem encenar que você quase bateu o prêmio máximo.",
    lossXrayTitle: "Derrota comum (0x)",
    lossXrayBody: (bet) => `Você perdeu ${T.money(bet)}. No conjunto das rodadas, 86% dão prejuízo, enquanto a margem da casa acumula a cada giro.`,
    winPlayer: (ret, profit) => `Vitória real: ${T.money(ret)} (+${T.money(profit)} líquido).`,
    winXrayTitle: "Vitória real (Reforço de razão variável)",
    winXrayBody: (ret, profit) => `Você lucrou ${T.money(profit)} líquidos. Vitórias imprevisíveis formam o reforço variável de Skinner: mantêm a pessoa girando mesmo quando o saldo já está caindo.`,
    brokeMsg: "Saldo fictício chegou a R$ 0,00. Clique em Zerar para testar de novo.",
    brokeXrayTitle: "Saldo fictício zerado",
    brokeXrayBody: (spins, staked, expected) => `Depois de ${spins} giros e ${T.money(staked)} de giro acumulado, a margem de 4% (${T.money(expected)} esperados) consumiu os R$ 200 iniciais.`,
    batchDone: (n, ldw, nm, realW) => `Simulados ${n} giros: ${realW} vitórias reais, ${ldw} festas falsas (LDW), ${nm} quase-ganhos.`,
    batchXrayTitle: (n) => `${n} giros avançados na hora`,
    batchXrayBody: (staked, houseReal, houseExp, pctLose) => `O giro acumulado chegou a ${T.money(staked)}. Mesmo com 96% de RTP, ${pctLose}% das rodadas deram prejuízo. Resultado da casa até aqui: ${signedMoney(houseReal)} (esperado em 4%: ${T.money(houseExp)}).`,
    speedSummary: (sec, sph, tph, hph) =>
      `A ${sec}s por giro (${sph.toLocaleString("pt-BR")} giros/hora), essa aposta gira ${T.money(tph)} por hora e gera ${T.money(hph)}/hora de lucro esperado para a casa (margem de 4%), contra apenas 1 evento a cada 90 minutos num jogo de futebol.`,
    chartEmpty: "Gire ou avance rodadas para ver seu saldo contra o dreno matemático de 4%",
    chartStart: "Início",
    chartSpins: (n) => `${n} giros`,
    symNames: {
      estrela: "Estrela (prêmio máximo)",
      losango: "Losango",
      circulo: "Círculo",
      triangulo: "Triângulo",
      quadrado: "Quadrado"
    }
  };

  // Símbolos geométricos neutros nas cores do design system (tokens.css)
  const SYMS = ["estrela", "losango", "circulo", "triangulo", "quadrado"];
  function svgSymbol(kind) {
    switch (kind) {
      case "estrela":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 39,23 58,24 43,36 48,55 32,45 16,55 21,36 6,24 25,23" fill="var(--amarelo-escuro)"/></svg>';
      case "losango":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,8 56,32 32,56 8,32" fill="var(--verde-fundo)"/></svg>';
      case "circulo":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="var(--azul)"/></svg>';
      case "triangulo":
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,10 56,52 8,52" fill="var(--azul-medio)"/></svg>';
      default:
        return '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="12" width="40" height="40" rx="10" fill="var(--texto-suave)"/></svg>';
    }
  }

  // Tabela exata: RTP = 96.0%
  function sortearResultado() {
    const r = Math.random();
    if (r < 0.48) return { tipo: "loss", mult: 0 };
    if (r < 0.65) return { tipo: "nearmiss", mult: 0 };
    if (r < 0.86) return { tipo: "ldw", mult: 0.4 };
    if (r < 0.94) return { tipo: "win", mult: 1.2 };
    if (r < 0.98) return { tipo: "win", mult: 3.0 };
    if (r < 0.995) return { tipo: "win", mult: 12.0 };
    return { tipo: "jackpot", mult: 96.0 };
  }

  function montarRolos(res, nearMissOn) {
    if (res.tipo === "jackpot") return { linha: ["estrela", "estrela", "estrela"], topo3: null };
    if (res.tipo === "win") {
      const s = res.mult >= 12 ? "losango" : (res.mult >= 3 ? "circulo" : "triangulo");
      return { linha: [s, s, s], topo3: null };
    }
    if (res.tipo === "ldw") {
      return { linha: ["quadrado", "quadrado", "triangulo"], topo3: null };
    }
    if (res.tipo === "nearmiss" && nearMissOn) {
      return { linha: ["estrela", "estrela", "quadrado"], topo3: "estrela" };
    }
    // Derrota comum sem 3 iguais nem quase-ganho de estrela
    const a = SYMS[1 + Math.floor(Math.random() * 4)];
    const b = SYMS[1 + ((SYMS.indexOf(a) + 1 + Math.floor(Math.random() * 2)) % 4)];
    const c = SYMS[1 + ((SYMS.indexOf(b) + 1) % 4)];
    return { linha: [a, b, c], topo3: null };
  }

  // Estado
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
    stopClicks: 0,
    history: [INITIAL_BALANCE],
    stakedHistory: [0],
    spinning: false,
    pendingTimer: null,
    pendingOutcome: null,
    spinStartedAt: 0,
    opts: { turbo: true, ldw: true, nearMiss: true, stopFake: true }
  };

  // Elementos
  const $ = (id) => document.getElementById(id);
  const elSaldo = $("sim-saldo");
  const elBadgeModo = $("sim-badge-modo");
  const elRolos = [$("rolo-0"), $("rolo-1"), $("rolo-2")];
  const elTelaMsg = $("sim-tela-msg");
  const elBtnGirar = $("btn-girar");
  const elBtnParar = $("btn-parar");
  const elBtn50 = $("btn-50");
  const elBtn200 = $("btn-200");
  const elBtnReset = $("btn-reset");
  const elXrayBox = $("raiox-evento");
  const elXrayRng = $("raiox-rng");
  const elMSpins = $("m-spins");
  const elMGiro = $("m-giro");
  const elMCasa = $("m-casa");
  const elMLdw = $("m-ldw");
  const elMNear = $("m-near");
  const elMReal = $("m-real");
  const elSvg = $("grafico-svg");
  const elVel = $("velocidade-barra");

  const ckTurbo = $("opt-turbo");
  const ckLdw = $("opt-ldw");
  const ckNear = $("opt-near");
  const ckStop = $("opt-stop");
  const btnPresetRaw = $("preset-raw");
  const btnPresetUkgc = $("preset-ukgc");
  const betBtns = [...document.querySelectorAll(".aposta-btn")];

  function renderRolos(linha, topo3, girando) {
    elRolos.forEach((el, i) => {
      el.classList.toggle("girando", !!girando);
      let html = svgSymbol(linha[i]);
      if (i === 2 && topo3 && !girando) {
        html = `<span class="vizinho-topo">${svgSymbol(topo3)}</span>` + html;
      }
      el.innerHTML = html;
      el.setAttribute("aria-label", T.symNames[linha[i]] || linha[i]);
    });
  }

  function setXray(classe, titulo, corpo) {
    elXrayBox.className = "raiox-evento" + (classe ? " " + classe : "");
    elXrayBox.textContent = "";
    const st = document.createElement("strong");
    st.textContent = titulo;
    elXrayBox.append(st, document.createTextNode(corpo));
  }

  function setTelaMsg(classe, texto) {
    elTelaMsg.className = "tela-msg" + (classe ? " " + classe : "");
    elTelaMsg.textContent = texto;
  }

  function atualizarVelocidade() {
    const sec = state.opts.turbo ? 0.8 : 2.5;
    const sph = Math.round(3600 / sec);
    const tph = sph * state.bet;
    const hph = tph * 0.04;
    elVel.textContent = "";
    const strong = document.createElement("strong");
    strong.textContent = EN ? "Speed = profit: " : "Velocidade = lucro: ";
    elVel.append(strong, document.createTextNode(T.speedSummary(sec, sph, tph, hph)));
  }

  function atualizarBadgePreset() {
    const o = state.opts;
    const isRaw = o.turbo && o.ldw && o.nearMiss && o.stopFake;
    const isUkgc = !o.turbo && !o.ldw && !o.nearMiss && !o.stopFake;
    btnPresetRaw.setAttribute("aria-pressed", String(isRaw));
    btnPresetUkgc.setAttribute("aria-pressed", String(isUkgc));
    elBadgeModo.className = "badge-estado " + (isUkgc ? "limpo" : (isRaw ? "perigo" : "alerta"));
    elBadgeModo.textContent = isUkgc ? T.modeUkgc : (isRaw ? T.modeRaw : T.modeCustom);
    elBtnParar.style.display = o.stopFake ? "" : "none";
    atualizarVelocidade();
  }

  function desenharGrafico() {
    const W = 680, H = 220, PL = 54, PR = 18, PT = 18, PB = 28;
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
        fill: "var(--texto-suave)", "font-size": "14", "font-weight": "700"
      }, T.chartEmpty));
      return;
    }

    const maxVal = Math.max(INITIAL_BALANCE * 1.15, ...h);
    const xAt = (i) => PL + (i / (h.length - 1)) * iw;
    const yAt = (v) => PT + ih - (Math.max(0, v) / maxVal) * ih;

    // Linhas de grade horizontais (0, 50%, 100%)
    [0, maxVal / 2, maxVal].forEach((val) => {
      const y = yAt(val);
      elSvg.appendChild(mk("line", { x1: PL, y1: y, x2: W - PR, y2: y, stroke: "var(--areia)", "stroke-width": "1" }));
      elSvg.appendChild(mk("text", { x: PL - 8, y: y + 4, "text-anchor": "end", fill: "var(--texto-suave)", "font-size": "11" },
        `R$${Math.round(val)}`));
    });

    // Linha tracejada de referência inicial (R$ 200)
    const yInit = yAt(INITIAL_BALANCE);
    elSvg.appendChild(mk("line", {
      x1: PL, y1: yInit, x2: W - PR, y2: yInit,
      stroke: "var(--azul-medio)", "stroke-dasharray": "4 4", "stroke-width": "1", opacity: "0.5"
    }));

    // Curva esperada (Saldo inicial - 4% do giro acumulado)
    const ptsExp = s.map((st, i) => `${xAt(i).toFixed(1)},${yAt(INITIAL_BALANCE - st * 0.04).toFixed(1)}`).join(" ");
    elSvg.appendChild(mk("polyline", {
      points: ptsExp, fill: "none", stroke: "var(--vermelho-fundo)",
      "stroke-width": "2.5", "stroke-dasharray": "6 4"
    }));

    // Curva do saldo real
    const ptsReal = h.map((val, i) => `${xAt(i).toFixed(1)},${yAt(val).toFixed(1)}`).join(" ");
    elSvg.appendChild(mk("polyline", {
      points: ptsReal, fill: "none", stroke: "var(--azul)",
      "stroke-width": "3", "stroke-linejoin": "round", "stroke-linecap": "round"
    }));

    // Rótulos eixo X
    elSvg.appendChild(mk("text", { x: PL, y: H - 8, fill: "var(--texto-suave)", "font-size": "11" }, T.chartStart));
    elSvg.appendChild(mk("text", { x: W - PR, y: H - 8, "text-anchor": "end", fill: "var(--texto-suave)", "font-size": "11" }, T.chartSpins(state.spins)));
  }

  function atualizarPlacar() {
    elSaldo.textContent = T.money(state.balance);
    elMSpins.textContent = String(state.spins);
    elMGiro.textContent = T.money(state.totalStaked);
    const houseReal = state.totalStaked - state.totalReturned;
    elMCasa.textContent = (houseReal >= 0 ? "+" : "−") + T.money(Math.abs(houseReal));
    elMLdw.textContent = String(state.ldws);
    elMNear.textContent = String(state.nearMisses);
    elMReal.textContent = String(state.realWins);
    desenharGrafico();
  }

  function aplicarResultado(res, bet, isBatch) {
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

    if (isBatch) return;

    const vis = montarRolos(res, state.opts.nearMiss);
    renderRolos(vis.linha, vis.topo3, false);

    if (res.tipo === "ldw") {
      const loss = +(bet - ret).toFixed(2);
      if (state.opts.ldw) {
        setTelaMsg("falsa-festa", T.ldwPlayerFake(ret));
        setXray("armadilha", T.ldwXrayTitle, T.ldwXrayOn(bet, ret, loss));
      } else {
        setTelaMsg("perda-honesta", T.ldwPlayerHonest(ret, loss));
        setXray("ok", T.ldwXrayTitle, T.ldwXrayOff(bet, ret, loss));
      }
    } else if (res.tipo === "nearmiss") {
      if (state.opts.nearMiss) {
        setTelaMsg("perda-honesta", T.nearMissPlayer);
        setXray("armadilha", T.nearMissXrayTitle, T.nearMissXrayOn);
      } else {
        setTelaMsg("perda-honesta", T.lossPlayer);
        setXray("ok", T.nearMissXrayTitle, T.nearMissXrayOff);
      }
    } else if (res.tipo === "win" || res.tipo === "jackpot") {
      const profit = +(ret - bet).toFixed(2);
      setTelaMsg("vitoria-real", T.winPlayer(ret, profit));
      setXray("ok", T.winXrayTitle, T.winXrayBody(ret, profit));
    } else {
      setTelaMsg("perda-honesta", T.lossPlayer);
      setXray("", T.lossXrayTitle, T.lossXrayBody(bet));
    }

    if (state.balance < state.bet && state.balance <= 0) {
      setTelaMsg("perda-honesta", T.brokeMsg);
      setXray("armadilha", T.brokeXrayTitle, T.brokeXrayBody(state.spins, state.totalStaked, state.totalStaked * 0.04));
    }
    atualizarPlacar();
  }

  function finalizarGiro(clicouParar) {
    if (!state.spinning) return;
    clearTimeout(state.pendingTimer);
    state.pendingTimer = null;
    const elapsed = Math.max(12, Math.round(performance.now() - state.spinStartedAt));
    const { res, bet } = state.pendingOutcome;
    state.spinning = false;
    state.pendingOutcome = null;
    elBtnGirar.disabled = false;
    elBtnParar.disabled = true;
    aplicarResultado(res, bet, false);
    if (clicouParar) {
      state.stopClicks += 1;
      elXrayRng.textContent = T.stopClicked(elapsed);
    }
  }

  function girarUm() {
    if (state.spinning) return;
    if (state.balance <= 0) {
      setTelaMsg("perda-honesta", T.brokeMsg);
      return;
    }
    const bet = Math.min(state.bet, state.balance);
    const t0 = performance.now();
    const res = sortearResultado();
    const rngMs = Math.max(0.1, +(performance.now() - t0).toFixed(1));
    const ret = +(bet * res.mult).toFixed(2);

    state.spinning = true;
    state.spinStartedAt = performance.now();
    state.pendingOutcome = { res, bet };
    elBtnGirar.disabled = true;
    elBtnParar.disabled = !state.opts.stopFake;

    // Mostra no Raio-X ANTES do rolo parar!
    elXrayRng.textContent = T.rngDecided(rngMs, res.mult, bet, ret);
    setTelaMsg("", T.spinningMsg);
    renderRolos(["circulo", "triangulo", "losango"], null, true);

    const duracao = state.opts.turbo ? 800 : 2500;
    state.pendingTimer = setTimeout(() => finalizarGiro(false), duracao);
  }

  function simularLote(qtd) {
    if (state.spinning) finalizarGiro(false);
    if (state.balance <= 0) {
      setTelaMsg("perda-honesta", T.brokeMsg);
      return;
    }
    let feitos = 0, ldwN = 0, nmN = 0, winN = 0, lastRes = null;
    for (let i = 0; i < qtd; i++) {
      if (state.balance <= 0) break;
      const bet = Math.min(state.bet, state.balance);
      const res = sortearResultado();
      lastRes = res;
      aplicarResultado(res, bet, true);
      feitos += 1;
      if (res.tipo === "ldw") ldwN += 1;
      if (res.tipo === "nearmiss") nmN += 1;
      if (res.tipo === "win" || res.tipo === "jackpot") winN += 1;
    }
    if (lastRes) {
      const vis = montarRolos(lastRes, state.opts.nearMiss);
      renderRolos(vis.linha, vis.topo3, false);
    }
    const houseReal = state.totalStaked - state.totalReturned;
    const houseExp = state.totalStaked * 0.04;
    const pctLose = state.spins > 0 ? Math.round(((state.spins - state.realWins) / state.spins) * 100) : 86;
    elXrayRng.textContent = T.batchDone(feitos, ldwN, nmN, winN);
    if (state.balance <= 0) {
      setTelaMsg("perda-honesta", T.brokeMsg);
      setXray("armadilha", T.brokeXrayTitle, T.brokeXrayBody(state.spins, state.totalStaked, houseExp));
    } else {
      setTelaMsg("perda-honesta", T.batchDone(feitos, ldwN, nmN, winN));
      setXray("armadilha", T.batchXrayTitle(feitos), T.batchXrayBody(state.totalStaked, houseReal, houseExp, pctLose));
    }
    atualizarPlacar();
  }

  function zerar() {
    if (state.spinning) {
      clearTimeout(state.pendingTimer);
      state.spinning = false;
      state.pendingOutcome = null;
    }
    state.balance = INITIAL_BALANCE;
    state.spins = 0;
    state.totalStaked = 0;
    state.totalReturned = 0;
    state.realWins = 0;
    state.ldws = 0;
    state.nearMisses = 0;
    state.stopClicks = 0;
    state.history = [INITIAL_BALANCE];
    state.stakedHistory = [0];
    elBtnGirar.disabled = false;
    elBtnParar.disabled = true;
    renderRolos(["estrela", "losango", "circulo"], null, false);
    setTelaMsg("", T.readyMsg);
    setXray("", T.readyXrayTitle, T.readyXrayBody);
    elXrayRng.textContent = "RNG: idle · RTP = 96,0% · House Edge = 4,0%";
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

  elBtnGirar.addEventListener("click", girarUm);
  elBtnParar.addEventListener("click", () => finalizarGiro(true));
  elBtn50.addEventListener("click", () => simularLote(50));
  elBtn200.addEventListener("click", () => simularLote(200));
  elBtnReset.addEventListener("click", zerar);

  syncChecks();
  zerar();
})();
