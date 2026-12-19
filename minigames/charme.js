
// ============================================
// SUPER CRIA 0.16.2 - CHARME HERO
// O BAILE DE MADUREIRA
// ============================================

(function () {

    const menu = document.getElementById("menu");

    const container =
        document.getElementById("game-container");

    const cores = [
        "#5cdb91",
        "#f27b98",
        "#f4cf58",
        "#79a6ff"
    ];

    const setas = ["←", "↓", "↑", "→"];

    const teclas = [
        "ArrowLeft",
        "ArrowDown",
        "ArrowUp",
        "ArrowRight"
    ];

    const BPM = 96;
    const BATIDA = 60 / BPM;
    const PASSO = BATIDA / 4;

    const TEMPO_NOTA = BATIDA * 4;

    const META_PRATA = 5000;
    const META_OURO = 15000;

    const ch = {

        ativo: false,
        estado: "inicio",
        origem: "aventura",
        teste: false,

        pontos: 0,
        combo: 0,
        maiorCombo: 0,
        acertos: 0,
        perfeitos: 0,
        erros: 0,

        energia: 100,
        nivel: 1,
        moedas: 0,

        notas: [],
        particulas: [],

        inicio: 0,
        tempo: 0,

        passoMusical: 0,
        passoNotas: 0,

        feedback: "",
        corFeedback: "#ffffff",
        tempoFeedback: 0,

        ultimaSeta: -1,
        tempoDanca: -10,

        recorde: 0,
        creditado: false
    };

    let animacao = 0;

    let audioCharme = null;
    let canalCharme = null;

    let bufferRuido = null;

    let botoes = null;

    let pressionadas = [
        false, false, false, false
    ];

    let geracao = 0;

    // ========================================
    // CADASTRO NO ARCADE
    // ========================================

    if (!jogosArcade011.some(j => j.id === "charme")) {

        jogosArcade011.push({

            id: "charme",
            nome: "Charme Hero",
            icone: "🎵",
            fase: 8
        });
    }

    // ========================================
    // RECOMPENSAS
    // ========================================

    let roupaCharmoso = roupas082.findIndex(
        r => r.nome === "Charmoso de Madureira"
    );

    if (roupaCharmoso < 0) {

        roupaCharmoso = roupas082.length;

        roupas082.push({

            nome: "Charmoso de Madureira",

            principal: "#7950a5",
            secundaria: "#e9c45f",

            estilo: "gola",

            charmoso016: true
        });
    }

    let roupaReporter = roupas082.findIndex(
        r => r.nome === "Reporter Doidao"
    );

    if (roupaReporter < 0) {

        roupaReporter = roupas082.length;

        roupas082.push({

            nome: "Reporter Doidao",

            principal: "#eeeeee",
            secundaria: "#26262c",

            estilo: "gola",

            reporter016: true
        });
    }

    function liberarRecompensas() {

        const novas = [];

        if (ch.teste) return novas;

        if (
            ch.pontos >= META_PRATA &&
            !colecao086.roupas.includes(roupaCharmoso)
        ) {

            colecao086.roupas.push(roupaCharmoso);

            novas.push("CHARMOSO DE MADUREIRA");
        }

        if (
            ch.pontos >= META_OURO &&
            !colecao086.roupas.includes(roupaReporter)
        ) {

            colecao086.roupas.push(roupaReporter);

            novas.push("REPORTER DOIDAO");
        }

        if (novas.length) {

            salvarColecao086();
        }

        return novas;
    }

    // ========================================
    // MOTOR DE AUDIO DO CHARME
    // ========================================

    async function iniciarAudioCharme() {

        pararAudioCharme();

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContext) {

            throw new Error("Audio indisponivel");
        }

        audioCharme = new AudioContext();

        const contexto = audioCharme;

        canalCharme = contexto.createGain();

        const compressor =
            contexto.createDynamicsCompressor();

        canalCharme.connect(compressor);

        compressor.connect(contexto.destination);

        canalCharme.gain.value =
            soundEnabled ? volumes085.musica : 0;

        bufferRuido = contexto.createBuffer(

            1,
            contexto.sampleRate,
            contexto.sampleRate
        );

        const dados =
            bufferRuido.getChannelData(0);

        for (let i = 0; i < dados.length; i++) {

            dados[i] = Math.random() * 2 - 1;
        }

        await contexto.resume();
    }

    function pararAudioCharme() {

        if (audioCharme) {

            const anterior = audioCharme;

            audioCharme = null;

            anterior.close().catch(() => {});
        }

        canalCharme = null;
    }

    function hz(n) {

        return 440 * Math.pow(2, (n - 69) / 12);
    }

    function tom(
        freq,
        t,
        duracao,
        volume,
        tipo = "sine",
        freqFinal = null
    ) {

        if (!audioCharme || !canalCharme) return;

        t = Math.max(t, audioCharme.currentTime);

        const osc =
            audioCharme.createOscillator();

        const ganho =
            audioCharme.createGain();

        osc.type = tipo;

        osc.frequency.setValueAtTime(freq, t);

        if (freqFinal !== null) {

            osc.frequency.exponentialRampToValueAtTime(

                Math.max(20, freqFinal),

                t + duracao
            );
        }

        ganho.gain.setValueAtTime(.0001, t);

        ganho.gain.exponentialRampToValueAtTime(

            Math.max(.0001, volume),

            t + .008
        );

        ganho.gain.exponentialRampToValueAtTime(

            .0001,

            t + duracao
        );

        osc.connect(ganho);

        ganho.connect(canalCharme);

        osc.start(t);

        osc.stop(t + duracao + .02);
    }

    function ruido(t, duracao, volume, freq) {

        if (!audioCharme || !bufferRuido) return;

        t = Math.max(t, audioCharme.currentTime);

        const fonte =
            audioCharme.createBufferSource();

        const filtro =
            audioCharme.createBiquadFilter();

        const ganho =
            audioCharme.createGain();

        fonte.buffer = bufferRuido;

        filtro.type = "bandpass";

        filtro.frequency.value = freq;

        filtro.Q.value = .7;

        ganho.gain.setValueAtTime(volume, t);

        ganho.gain.exponentialRampToValueAtTime(

            .0001,

            t + duracao
        );

        fonte.connect(filtro);

        filtro.connect(ganho);

        ganho.connect(canalCharme);

        fonte.start(t);

        fonte.stop(t + duracao + .02);
    }

    // ========================================
    // PIANO ELETRICO
    // ========================================

    function piano(n, t, volume = .065) {

        const f = hz(n);

        tom(f, t, .55, volume);

        tom(f * 2, t, .22, volume * .24, "triangle");

        tom(f * 3, t, .12, volume * .08);
    }

    // ========================================
    // TRILHA ORIGINAL - MADUREIRA GROOVE
    // ========================================

    function tocarMusica(passo, t) {

        const p = passo % 16;

        const compasso =
            Math.floor(passo / 16) % 8;

        const acordes = [

            [57, 60, 64, 67, 71],
            [53, 57, 60, 64, 67],
            [60, 64, 67, 71, 74],
            [55, 59, 62, 65, 69],

            [57, 60, 64, 67, 71],
            [62, 65, 69, 72, 76],
            [53, 57, 60, 64, 67],
            [55, 59, 62, 65, 69]
        ];

        const acorde = acordes[compasso];

        // Bumbo encorpado.

        if ([0, 6, 8, 11].includes(p)) {

            tom(115, t, .20, .40, "sine", 42);

            tom(62, t, .15, .12);
        }

        // Caixa e palmas.

        if ([4, 12].includes(p)) {

            ruido(t, .15, .24, 1800);

            ruido(t + .015, .10, .13, 3200);

            tom(175, t, .10, .07, "triangle");
        }

        // Chimbal com variacoes.

        if (p % 2 === 0) {

            ruido(

                t,

                p % 4 === 0 ? .075 : .04,

                p % 4 === 0 ? .065 : .035,

                7200
            );
        }

        if (p === 15) {

            ruido(t, .05, .035, 8500);
        }

        // Contrabaixo.

        const baixo = [

            acorde[0] - 24,
            null,
            null,
            acorde[0] - 12,

            null,
            acorde[2] - 24,
            acorde[0] - 24,
            null,

            acorde[0] - 24,
            null,
            acorde[2] - 24,
            null,

            null,
            acorde[1] - 24,
            null,
            acorde[0] - 24
        ];

        if (baixo[p] !== null) {

            tom(

                hz(baixo[p]),

                t, .27, .26,

                "triangle"
            );
        }

        // Acordes de piano eletrico.

        if ([0, 3, 7, 10, 14].includes(p)) {

            acorde.forEach((n, i) => {

                piano(n, t + i * .009);
            });
        }

        // Melodia original.

        const melodias = [

            [76, null, 79, null,
             81, null, 79, 76,
             null, 72, null, 76,
             74, null, 72, null],

            [72, null, 76, null,
             77, null, 76, 72,
             null, 69, null, 72,
             76, null, 72, null],

            [79, null, 76, null,
             74, null, 76, 79,
             null, 83, null, 79,
             76, null, 74, null],

            [74, null, 77, null,
             79, null, 77, 74,
             null, 71, null, 74,
             72, null, 71, null]
        ];

        const n = melodias[compasso % 4][p];

        if (n !== null) {

            tom(hz(n), t, .26, .08, "triangle");

            tom(hz(n) * 2, t, .13, .012);
        }
    }

    // ========================================
    // GERADOR DE NOTAS
    // ========================================

    const sequencias = [

        [0, 1, 2, 3, 1, 0, 3, 2],

        [0, 2, 1, 3, 2, 0, 1, 3],

        [3, 2, 0, 1, 3, 1, 2, 0],

        [1, 3, 2, 0, 2, 3, 0, 1]
    ];

    function criarNota(linha, tempo) {

        ch.notas.push({

            linha,
            tempo,

            acertada: false,
            perdida: false
        });
    }

    function gerarNotas(passo) {

        const p = passo % 16;

        const compasso =
            Math.floor(passo / 16);

        const tempo = passo * PASSO;

        // Dificuldade sobe a cada 8 compassos.

        const nivel =
            1 + Math.floor(compasso / 8);

        let criar = false;

        if (nivel === 1) {

            criar = [0, 4, 8, 12].includes(p);

        } else if (nivel === 2) {

            criar = [0, 4, 6, 8, 12, 14].includes(p);

        } else if (nivel === 3) {

            criar = p % 2 === 0;

        } else {

            criar = p % 2 === 0 ||
                [3, 11].includes(p);
        }

        if (!criar) return;

        const seq =
            sequencias[compasso % sequencias.length];

        const linha = seq[

            Math.floor(passo / 2) % seq.length
        ];

        criarNota(linha, tempo);

        // Notas duplas a partir do nivel 4.

        if (
            nivel >= 4 &&
            [4, 12].includes(p) &&
            compasso % 2 === 0
        ) {

            criarNota((linha + 2) % 4, tempo);
        }
    }

    // ========================================
    // ABRIR MINIGAME
    // ========================================

    function abrirCharme(manilha) {

        cancelAnimationFrame(animacao);

        pararAudioCharme();

        ch.ativo = true;

        ch.estado = "inicio";

        ch.origem =
            manilha ? "aventura" : "arcade";

        ch.teste = !!modoTeste083;

        ch.recorde =
            obterRanking011("charme")[0]?.pontos || 0;

        running = false;

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        container.classList.add("charmeHero016");

        if (manilha && !ch.teste) {

            descobrirArcade011("charme");
        }

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083">

                <h1 style="color:#e7b7e7">
                    CHARME HERO
                </h1>

                <h3>
                    BAILE DE MADUREIRA
                </h3>

                <div class="setasCharme016">

                    ${setas.map((s, i) => `

                        <span style="
                            background:${cores[i]};
                            color:#171023;
                        ">
                            ${s}
                        </span>

                    `).join("")}

                </div>

                <p>
                    ACERTE AS SETAS NO RITMO!
                </p>

                <p>
                    Teclado: setas direcionais
                </p>

                <p>
                    Celular: toque nas cores
                </p>

                <p>
                    RECORDE: ${ch.recorde} PTS
                </p>

                <p>
                    PRATA: ${META_PRATA} PTS
                </p>

                <p>
                    OURO: ${META_OURO} PTS
                </p>

                <button id="partiuCharme016">
                    PARTIU BAILE!
                </button>

                <button id="sairCharme016">
                    VOLTAR
                </button>

            </div>
        `;

        document.getElementById(
            "partiuCharme016"
        ).onclick = iniciarCharme;

        document.getElementById(
            "sairCharme016"
        ).onclick = sairCharme;
    }

    // ========================================
    // CONTROLES POR TOQUE
    // ========================================

    function criarBotoes() {

        removerBotoes();

        botoes = document.createElement("div");

        botoes.className = "botoesCharme016";

        setas.forEach((seta, i) => {

            const botao =
                document.createElement("button");

            botao.textContent = seta;

            botao.style.background = cores[i];

            botao.setAttribute(
                "aria-label",
                teclas[i]
            );

            botao.addEventListener(
                "pointerdown",
                e => {

                    e.preventDefault();

                    e.stopPropagation();

                    pressionadas[i] = true;

                    acertar(i);

                    try {

                        botao.setPointerCapture(
                            e.pointerId
                        );

                    } catch (erro) {}
                }
            );

            [
                "pointerup",
                "pointercancel",
                "lostpointercapture"

            ].forEach(evento => {

                botao.addEventListener(evento, () => {

                    pressionadas[i] = false;
                });
            });

            botoes.appendChild(botao);
        });

        container.appendChild(botoes);
    }

    function removerBotoes() {

        if (botoes) {

            botoes.remove();

            botoes = null;
        }
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    async function iniciarCharme() {

        const tentativa = ++geracao;

        ch.estado = "carregando";

        cancelAnimationFrame(animacao);

        try {

            await iniciarAudioCharme();

        } catch (erro) {

            if (tentativa !== geracao) return;

            abrirCharme(
                ch.origem === "aventura" ? {} : null
            );

            say("NAO FOI POSSIVEL INICIAR O AUDIO", 150);

            return;
        }

        if (
            tentativa !== geracao ||
            !ch.ativo ||
            !audioCharme
        ) return;

        Object.assign(ch, {

            estado: "jogando",

            pontos: 0,
            combo: 0,
            maiorCombo: 0,
            acertos: 0,
            perfeitos: 0,
            erros: 0,

            energia: 100,
            nivel: 1,
            moedas: 0,

            notas: [],
            particulas: [],

            tempo: -TEMPO_NOTA,

            inicio:
                audioCharme.currentTime +
                TEMPO_NOTA,

            passoMusical: 0,
            passoNotas: 0,

            feedback: "",
            tempoFeedback: -10,

            ultimaSeta: -1,
            tempoDanca: -10,

            creditado: false
        });

        pressionadas.fill(false);

        menu.innerHTML = "";

        menu.style.display = "none";

        criarBotoes();

        animacao = requestAnimationFrame(loopCharme);
    }

    // ========================================
    // TECLADO
    // ========================================

    window.addEventListener("keydown", e => {

        if (!ch.ativo || ch.estado !== "jogando") return;

        const i = teclas.indexOf(e.code);

        if (i >= 0) {

            e.preventDefault();

            e.stopImmediatePropagation();

            if (!e.repeat && !pressionadas[i]) {

                pressionadas[i] = true;

                acertar(i);
            }
        }

        if (e.code === "Escape") {

            e.preventDefault();

            e.stopImmediatePropagation();

            terminarCharme("BAILE ENCERRADO");
        }

    }, true);

    window.addEventListener("keyup", e => {

        if (!ch.ativo) return;

        const i = teclas.indexOf(e.code);

        if (i >= 0) {

            pressionadas[i] = false;

            keys[e.code] = false;
        }
    });

    // ========================================
    // PONTUACAO E ACERTOS
    // ========================================

    function multiplicador() {

        return Math.min(

            4,

            1 + Math.floor(ch.combo / 8)
        );
    }

    function feedback(texto, cor) {

        ch.feedback = texto;

        ch.corFeedback = cor;

        ch.tempoFeedback = ch.tempo;
    }

    function acertar(linha) {

        if (
            !audioCharme ||
            ch.estado !== "jogando"
        ) return;

        const agora =
            audioCharme.currentTime - ch.inicio;

        if (agora < -.22) return;

        const candidatas = ch.notas.filter(n =>

            !n.acertada &&
            !n.perdida &&
            n.linha === linha &&
            Math.abs(n.tempo - agora) <= .22
        );

        candidatas.sort((a, b) =>

            Math.abs(a.tempo - agora) -
            Math.abs(b.tempo - agora)
        );

        const nota = candidatas[0];

        if (!nota) {

            errar("FORA DO RITMO!");

            return;
        }

        nota.acertada = true;

        ch.acertos++;

        ch.combo++;

        ch.maiorCombo = Math.max(

            ch.maiorCombo,

            ch.combo
        );

        const perfeito =
            Math.abs(nota.tempo - agora) <= .09;

        if (perfeito) {

            ch.perfeitos++;
        }

        const pontos =
            (perfeito ? 100 : 50) *
            multiplicador();

        ch.pontos += pontos;

        ch.moedas = Math.floor(ch.pontos / 250);

        ch.energia = Math.min(

            100,

            ch.energia + (perfeito ? 3 : 1)
        );

        ch.ultimaSeta = linha;

        ch.tempoDanca = agora;

        feedback(

            perfeito ? "PERFEITO!" : "NO RITMO!",

            perfeito ? "#ffdc73" : "#83e6b1"
        );

        criarParticulas(linha);

        // Pequeno efeito musical de acerto.

        tom(

            hz([72, 76, 79, 84][linha]),

            audioCharme.currentTime,

            .12,

            .035,

            "sine"
        );
    }

    function errar(motivo) {

        ch.erros++;

        ch.combo = 0;

        ch.energia = Math.max(

            0,

            ch.energia - 8
        );

        feedback(motivo, "#ff8a9b");

        if (ch.energia <= 0) {

            terminarCharme("ACABOU A ENERGIA!");
        }
    }

    // ========================================
    // FUNCOES GRAFICAS
    // ========================================

    function r(x, y, w, h, cor) {

        ctx.fillStyle = cor;

        ctx.fillRect(x, y, w, h);
    }

    function c(x, y, raio, cor) {

        ctx.fillStyle = cor;

        ctx.beginPath();

        ctx.arc(x, y, raio, 0, Math.PI * 2);

        ctx.fill();
    }

    function texto(
        txt, x, y, tamanho, cor,
        alinhamento = "center"
    ) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = alinhamento;

        ctx.fillStyle = cor;

        ctx.fillText(txt, x, y);
    }

    const inicioPistas = W * .48;

    const larguraPista = W * .12;

    const linhaAcerto = H - 100;

    const topoPistas = 85;

    function centroPista(i) {

        return inicioPistas +
            larguraPista * i +
            larguraPista / 2;
    }

    // ========================================
    // PARTICULAS DE ACERTO
    // ========================================

    function criarParticulas(linha) {

        for (let i = 0; i < 15; i++) {

            ch.particulas.push({

                x: centroPista(linha),
                y: linhaAcerto,

                vx: (Math.random() - .5) * 7,

                vy: -Math.random() * 5,

                vida: 25 + Math.random() * 15,

                cor: cores[linha]
            });
        }
    }

    function desenharParticulas() {

        ch.particulas.forEach(p => {

            ctx.globalAlpha =
                Math.min(1, p.vida / 20);

            r(p.x, p.y, 5, 5, p.cor);
        });

        ctx.globalAlpha = 1;
    }

    // ========================================
    // DANCARINOS
    // ========================================

    function dancarino(
        x, y, escala,
        pele, roupa, indice,
        principal = false
    ) {

        const batida =
            ch.tempo / BATIDA;

        const intensidade =
            principal || ch.combo >= 8 ? 1 : .4;

        const passo =
            Math.sin(batida * Math.PI + indice) *
            8 * intensidade;

        let braco =
            Math.sin(batida * Math.PI + indice) *
            .45 * intensidade;

        const acertoRecente =

            principal &&
            ch.tempo - ch.tempoDanca < .45;

        if (acertoRecente) {

            braco += ch.ultimaSeta === 0 ? -.7 :

                ch.ultimaSeta === 3 ? .7 :

                ch.ultimaSeta === 2 ? 1 : -.3;
        }

        ctx.save();

        ctx.translate(x, y);

        ctx.scale(escala, escala);

        ctx.translate(

            principal ? passo * .5 : 0,

            -Math.abs(passo) * .3
        );

        // Pernas.

        r(-16, -33, 13, 25 + passo, "#4e647f");

        r(3, -33, 13, 25 - passo, "#4e647f");

        r(-20, -9 + passo, 19, 9, "#20202b");

        r(2, -9 - passo, 19, 9, "#20202b");

        r(-20, -2 + passo, 19, 2, "#dddddd");

        r(2, -2 - passo, 19, 2, "#dddddd");

        // Corpo.

        r(-21, -75, 42, 43, roupa);

        if (principal) {

            r(-17, -75, 12, 43, "#25252d");

            r(5, -75, 12, 43, "#25252d");
        }

        // Braco esquerdo.

        ctx.save();

        ctx.translate(-21, -69);

        ctx.rotate(braco);

        r(-11, 0, 11, 27, roupa);

        r(-11, 25, 11, 10, pele);

        ctx.restore();

        // Braco direito.

        ctx.save();

        ctx.translate(21, -69);

        ctx.rotate(-braco);

        r(0, 0, 11, 27, roupa);

        r(0, 25, 11, 10, pele);

        if (principal) {

            r(3, 19, 6, 20, "#22222a");

            c(6, 17, 7, "#696972");
        }

        ctx.restore();

        // Cabeca.

        r(-15, -107, 30, 31, pele);

        r(-17, -112, 34, 13, "#27232a");

        r(-9, -97, 4, 5, "#242129");

        r(5, -97, 4, 5, "#242129");

        if (principal) {

            r(-14, -88, 28, 13, "#29252b");

            r(-14, -96, 5, 12, "#29252b");

            r(9, -96, 5, 12, "#29252b");

            r(-5, -84, 10, 3, pele);

        } else {

            r(-5, -83, 10, 3, "#744c39");
        }

        ctx.restore();
    }

    // ========================================
    // CENARIO DO BAILE
    // ========================================

    function fundo() {

        const gradiente =
            ctx.createLinearGradient(0, 0, 0, H);

        gradiente.addColorStop(0, "#302041");

        gradiente.addColorStop(1, "#110e1c");

        ctx.fillStyle = gradiente;

        ctx.fillRect(0, 0, W, H);

        const pulso = Math.max(

            0,

            Math.cos(ch.tempo / BATIDA * Math.PI * 2)
        );

        // Estrutura do viaduto.

        r(0, 65, W, 26, "#6e687b");

        r(0, 65, W, 6, "#9b93a6");

        for (let i = 0; i < 4; i++) {

            r(35 + i * 280, 91, 35, H, "#494455");
        }

        // Refletores sincronizados.

        for (let i = 0; i < 7; i++) {

            const x = 60 + i * W / 7;

            ctx.save();

            ctx.globalAlpha = .08 + pulso * .12 +

                Math.min(.12, ch.combo * .003);

            ctx.fillStyle = cores[i % 4];

            ctx.beginPath();

            ctx.moveTo(x, 85);

            const movimento =
                Math.sin(ch.tempo + i) * 100;

            ctx.lineTo(x - 120 + movimento, H);

            ctx.lineTo(x + 120 + movimento, H);

            ctx.closePath();

            ctx.fill();

            ctx.restore();

            c(x, 85, 7 + pulso * 2, cores[i % 4]);
        }

        // Piso do baile.

        r(0, H - 135, W, 135, "#201a2d");

        for (let i = 0; i < 12; i++) {

            const cor =

                cores[

                    (i + Math.floor(
                        ch.tempo / BATIDA
                    ) % 4 + 4) % 4
                ];

            ctx.globalAlpha = .14 + pulso * .12;

            r(i * W / 12, H - 90, W / 12 - 3, 90, cor);
        }

        ctx.globalAlpha = 1;

        // Placa.

        texto(

            "BAILE CHARME",

            W * .23, 130,

            24, "#f2bde5"
        );

        texto(

            "MADUREIRA - RJ",

            W * .23, 153,

            13, "#c6aed7"
        );

        // DJ.

        r(W * .23 - 45, 235, 90, 35, "#493653");

        c(W * .23 - 25, 235, 14, "#19151f");

        c(W * .23 + 25, 235, 14, "#19151f");

        c(W * .23, 202, 13, "#a87753");

        r(W * .23 - 17, 215, 34, 20, "#8e66bb");

        // Dancarinos de fundo.

        dancarino(

            W * .08, H - 110, .75,

            "#986446", "#a768bf", 1
        );

        dancarino(

            W * .37, H - 110, .75,

            "#c79470", "#548fbc", 2
        );

        dancarino(

            W * .16, H - 155, .65,

            "#704b37", "#d4ad51", 3
        );

        dancarino(

            W * .31, H - 155, .65,

            "#d3a17b", "#b95b89", 4
        );

        // Reporter Doidao.

        dancarino(

            W * .23, H - 65, 1.35,

            "#c39169", "#eeeeee", 0, true
        );
    }

    // ========================================
    // PISTAS E SETAS
    // ========================================

    function desenharPistas() {

        for (let i = 0; i < 4; i++) {

            const x = inicioPistas +
                i * larguraPista;

            r(

                x + 3,

                topoPistas,

                larguraPista - 6,

                linhaAcerto - topoPistas + 36,

                "#0b0918dd"
            );

            ctx.strokeStyle = cores[i];

            ctx.globalAlpha = .35;

            ctx.lineWidth = 2;

            ctx.strokeRect(

                x + 3,

                topoPistas,

                larguraPista - 6,

                linhaAcerto - topoPistas + 36
            );

            ctx.globalAlpha = 1;

            // Zona de acerto.

            r(

                x + 8,

                linhaAcerto - 25,

                larguraPista - 16,

                50,

                pressionadas[i]
                    ? cores[i]
                    : "#393047"
            );

            ctx.strokeStyle = cores[i];

            ctx.strokeRect(

                x + 8,

                linhaAcerto - 25,

                larguraPista - 16,

                50
            );

            texto(

                setas[i],

                centroPista(i),

                linhaAcerto + 12,

                36,

                pressionadas[i]
                    ? "#15101d"
                    : cores[i]
            );
        }

        // Linha de referencia.

        r(

            inicioPistas,

            linhaAcerto - 1,

            larguraPista * 4,

            2,

            "#ffffff88"
        );

        // Notas em movimento.

        ch.notas.forEach(n => {

            if (n.acertada || n.perdida) return;

            const distancia =
                (n.tempo - ch.tempo) / TEMPO_NOTA;

            const y = linhaAcerto -

                distancia *
                (linhaAcerto - topoPistas);

            if (
                y < topoPistas ||
                y > linhaAcerto + 45
            ) return;

            const x = centroPista(n.linha);

            const largura = larguraPista - 25;

            r(

                x - largura / 2,

                y - 19,

                largura,

                38,

                cores[n.linha]
            );

            r(

                x - largura / 2 + 4,

                y - 15,

                largura - 8,

                4,

                "#ffffff66"
            );

            texto(

                setas[n.linha],

                x, y + 11,

                31, "#171023"
            );
        });
    }

    // ========================================
    // HUD DO MINIGAME
    // ========================================

    function desenharHUD() {

        r(0, 0, W, 65, "#15101fee");

        texto(

            "CHARME HERO",

            20, 27, 22,

            "#f5ca6a", "left"
        );

        texto(

            ch.pontos + " PTS",

            W - 20, 27, 22,

            "#ffffff", "right"
        );

        texto(

            "NIVEL " + ch.nivel,

            W / 2, 25, 16,

            "#d8b9e7"
        );

        texto(

            "R$ " + ch.moedas,

            W - 20, 50, 14,

            "#f5ca6a", "right"
        );

        texto(

            "COMBO X" + ch.combo,

            W / 2, 49, 17,

            "#83e6b1"
        );

        // Energia.

        r(20, 42, W * .30, 12, "#40334c");

        r(

            20, 42,

            W * .30 * ch.energia / 100,

            12,

            ch.energia > 30
                ? "#63d99b"
                : "#ef738b"
        );

        texto(

            "ENERGIA DO BAILE",

            20, 76, 12,

            "#ffffff", "left"
        );

        // Multiplicador.

        texto(

            "MULTIPLICADOR X" + multiplicador(),

            W * .23, H - 20,

            16, "#f6ce69"
        );

        // Feedback.

        if (
            ch.tempo - ch.tempoFeedback < .75
        ) {

            texto(

                ch.feedback,

                W * .23, 180,

                24, ch.corFeedback
            );
        }

        // Contagem regressiva.

        if (ch.tempo < 0) {

            const numero =
                Math.ceil(-ch.tempo);

            texto(

                numero > 0 ? numero : "VAI!",

                W * .23,

                H / 2,

                70,

                "#ffdb72"
            );
        }
    }

    // ========================================
    // DESENHAR CHARME
    // ========================================

    function desenharCharme() {

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        fundo();

        desenharPistas();

        desenharParticulas();

        desenharHUD();

        ctx.restore();
    }

    // ========================================
    // LOOP SINCRONIZADO COM AUDIO
    // ========================================

    function loopCharme() {

        if (
            !ch.ativo ||
            ch.estado !== "jogando" ||
            !audioCharme
        ) return;

        const anterior = ch.tempo;

        ch.tempo =
            audioCharme.currentTime - ch.inicio;

        const dt = Math.max(

            0,

            Math.min(.05, ch.tempo - anterior)
        );

        // Volume atualizado durante a partida.

        canalCharme.gain.setTargetAtTime(

            soundEnabled ? volumes085.musica : 0,

            audioCharme.currentTime,

            .08
        );

        // Agenda musica com antecedencia.

        let limite = 0;

        while (

            ch.passoMusical * PASSO <
                ch.tempo + .12 &&

            limite < 16
        ) {

            tocarMusica(

                ch.passoMusical,

                ch.inicio + ch.passoMusical * PASSO
            );

            ch.passoMusical++;

            limite++;
        }

        // Cria notas antes de chegarem a tela.

        limite = 0;

        while (

            ch.passoNotas * PASSO <
                ch.tempo + TEMPO_NOTA + .1 &&

            limite < 64
        ) {

            gerarNotas(ch.passoNotas);

            ch.passoNotas++;

            limite++;
        }

        ch.nivel = 1 + Math.floor(

            Math.max(0, ch.tempo) /
            (BATIDA * 4 * 8)
        );

        // Notas perdidas.

        for (const n of ch.notas) {

            if (
                !n.acertada &&
                !n.perdida &&
                ch.tempo - n.tempo > .22
            ) {

                n.perdida = true;

                errar("PERDEU A NOTA!");

                if (ch.estado !== "jogando") return;
            }
        }

        ch.notas = ch.notas.filter(n =>

            ch.tempo - n.tempo < 1
        );

        // Atualiza particulas.

        ch.particulas.forEach(p => {

            p.x += p.vx * dt * 60;

            p.y += p.vy * dt * 60;

            p.vy += .15 * dt * 60;

            p.vida -= dt * 60;
        });

        ch.particulas = ch.particulas.filter(

            p => p.vida > 0
        );

        desenharCharme();

        animacao = requestAnimationFrame(loopCharme);
    }

    // ========================================
    // IMPEDIR OUTROS DESENHOS
    // ========================================

    const drawAnterior = draw;

    draw = function (...args) {

        if (ch.ativo) {

            if (ch.estado === "jogando") {

                desenharCharme();
            }

            return;
        }

        return drawAnterior(...args);
    };

    // ========================================
    // RESULTADO E RANKING
    // ========================================

    function terminarCharme(motivo) {

        if (ch.estado !== "jogando") return;

        ch.estado = "resultado";

        cancelAnimationFrame(animacao);

        pararAudioCharme();

        removerBotoes();

        pressionadas.fill(false);

        const novoRecorde =
            ch.pontos > ch.recorde;

        let novas = [];

        if (!ch.creditado && !ch.teste) {

            ch.creditado = true;

            if (ch.origem === "aventura") {

                coins += ch.moedas;

                updateHUD();

            } else {

                dadosArcade011.moedas += ch.moedas;
            }

            registrarRanking011("charme", {

                nome: perfil082.nome || "Cria",

                pontos: ch.pontos,

                moedas: ch.moedas,

                obstaculos: ch.acertos
            });

            novas = liberarRecompensas();

            salvarArcade011();
        }

        ch.recorde = Math.max(

            ch.recorde,

            ch.pontos
        );

        const medalha =

            ch.pontos >= META_OURO ? "🥇 OURO" :

            ch.pontos >= META_PRATA ? "🥈 PRATA" :

            "🥉 BRONZE";

        const total = ch.acertos + ch.erros;

        const precisao = total > 0 ?

            Math.round(ch.acertos / total * 100) : 0;

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083">

                <h1 style="color:#f5ce69">
                    FIM DO BAILE!
                </h1>

                <p>${motivo}</p>

                <h2>${medalha}</h2>

                <h1>${ch.pontos} PTS</h1>

                <p>ACERTOS: ${ch.acertos}</p>

                <p>PERFEITOS: ${ch.perfeitos}</p>

                <p>PRECISAO: ${precisao}%</p>

                <p>MAIOR COMBO: ${ch.maiorCombo}</p>

                <p>NIVEL: ${ch.nivel}</p>

                <p>MOEDAS: R$ ${ch.moedas}</p>

                ${novoRecorde && !ch.teste ? `

                    <h3 style="color:#83e6b1">
                        NOVO RECORDE!
                    </h3>

                ` : ""}

                ${novas.map(nome => `

                    <h3 style="color:#ffdb72">

                        DESBLOQUEADO: ${nome}

                    </h3>

                `).join("")}

                ${ch.teste ? `

                    <p>
                        MODO TESTE - SEM RECOMPENSAS
                    </p>

                ` : ""}

                ${ch.origem === "arcade" ? `

                    <button id="repetirCharme016">
                        JOGAR NOVAMENTE
                    </button>

                ` : ""}

                <button id="voltarCharme016">

                    ${ch.origem === "arcade"

                        ? "VOLTAR AO ARCADE"

                        : "VOLTAR A MADUREIRA"}

                </button>

            </div>
        `;

        const repetir = document.getElementById(

            "repetirCharme016"
        );

        if (repetir) {

            repetir.onclick = iniciarCharme;
        }

        document.getElementById(

            "voltarCharme016"

        ).onclick = sairCharme;
    }

    // ========================================
    // SAIR DO MINIGAME
    // ========================================

    function sairCharme() {

        geracao++;

        cancelAnimationFrame(animacao);

        pararAudioCharme();

        removerBotoes();

        ch.ativo = false;

        ch.estado = "inicio";

        pressionadas.fill(false);

        container.classList.remove("charmeHero016");

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        if (ch.origem === "arcade") {

            running = false;

            abrirArcade011();

        } else {

            menu.innerHTML = "";

            menu.style.display = "none";

            voltarSegredo011();
        }
    }

    // ========================================
    // ENTRADA SECRETA
    // ========================================

    const abrirAnterior = abrirFestival011;

    abrirFestival011 = function (manilha) {

        if (

            manilha &&

            (manilha.fase === 8 || faseMadureira016)
        ) {

            abrirCharme(manilha);

            return;
        }

        return abrirAnterior(manilha);
    };

    // ========================================
    // INTEGRACAO COM ARCADE
    // ========================================

    const jogarAnterior = jogarArcade011;

    jogarArcade011 = function (id) {

        if (id !== "charme") {

            return jogarAnterior(id);
        }

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirCharme(null);
    };

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id) {

        rankingAnterior(id);

        if (id !== "charme") return;

        menu.querySelectorAll("th").forEach(th => {

            if (th.textContent.trim() === "PASSAGENS") {

                th.textContent = "ACERTOS";
            }
        });
    };

    // ========================================
    // MEDALHAS NO ARCADE
    // ========================================

    const arcadeAnterior = abrirArcade011;

    abrirArcade011 = function (...args) {

        arcadeAnterior(...args);

        menu.querySelectorAll(

            ".cartaoArcade011"

        ).forEach(cartao => {

            const titulo = cartao.querySelector("h3");

            if (

                !titulo ||

                titulo.textContent.trim() !== "Charme Hero"

            ) return;

            const recorde =
                obterRanking011("charme")[0]?.pontos || 0;

            const medalha =

                recorde >= META_OURO ? "🥇 OURO" :

                recorde >= META_PRATA ? "🥈 PRATA" :

                "🥉 BRONZE";

            const p = document.createElement("p");

            p.style.color = "#f5ce69";

            p.textContent = medalha;

            titulo.after(p);
        });
    };

    // ========================================
    // VISUAL DA ROUPA REPORTER
    // ========================================

    const criaAnterior = desenharCria082;

    desenharCria082 = function (g, ...args) {

        criaAnterior(g, ...args);

        if (perfil082.roupa !== roupaReporter) return;

        g.save();

        // Colete.

        g.fillStyle = "#25252b";

        g.fillRect(-12, -43, 8, 25);

        g.fillRect(4, -43, 8, 25);

        // Bermuda jeans.

        g.fillStyle = "#58748b";

        g.fillRect(-12, -18, 24, 12);

        // Barba estilizada.

        g.fillStyle = "#29252a";

        g.fillRect(-10, -58, 20, 6);

        // Microfone.

        g.fillStyle = "#303039";

        g.fillRect(17, -37, 5, 17);

        g.fillStyle = "#666670";

        g.beginPath();

        g.arc(19, -39, 5, 0, Math.PI * 2);

        g.fill();

        g.restore();
    };

    // ========================================
    // PAUSAR AO TROCAR DE ABA
    // ========================================

    document.addEventListener(

        "visibilitychange",

        () => {

            if (

                !ch.ativo ||

                ch.estado !== "jogando" ||

                !audioCharme

            ) return;

            pressionadas.fill(false);

            if (document.hidden) {

                audioCharme.suspend().catch(() => {});

            } else {

                audioCharme.resume().catch(() => {});
            }
        }
    );

    // ========================================
    // ATALHO DE TESTE
    // F10 - CHARME HERO
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "F10" &&

            !e.repeat &&

            running &&

            modoTeste083 &&

            faseMadureira016 &&

            !ch.ativo
        ) {

            e.preventDefault();

            const secreta = manilhas011.find(

                m => m.secreta
            );

            if (secreta) {

                abrirSegredo011(secreta);

            } else {

                say("ENTRADA SECRETA NAO ENCONTRADA", 100);
            }
        }
    });

    // ========================================
    // ESTILOS
    // ========================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        #game-container.charmeHero016 #hud,

        #game-container.charmeHero016 #controls,

        #game-container.charmeHero016 #message,

        #game-container.charmeHero016 #botaoPausa083 {

            visibility: hidden !important;
        }

        #game-container.charmeHero016 canvas {

            filter: none !important;
        }

        .setasCharme016 {

            display: flex;

            justify-content: center;

            gap: 10px;

            margin: 15px 0;
        }

        .setasCharme016 span {

            display: flex;

            justify-content: center;

            align-items: center;

            width: 48px;

            height: 48px;

            font-size: 32px;

            font-weight: bold;

            border-radius: 8px;
        }

        .botoesCharme016 {

            position: absolute;

            left: 48%;

            right: 4%;

            bottom: 2%;

            display: grid;

            grid-template-columns: repeat(4, 1fr);

            gap: 5px;

            z-index: 30;

            touch-action: none;
        }

        .botoesCharme016 button {

            color: #171023 !important;

            border: 2px solid #ffffff55;

            border-radius: 8px;

            font-size: clamp(18px, 3vw, 34px);

            font-weight: bold;

            min-height: 38px;

            padding: 5px;

            cursor: pointer;

            touch-action: none;

            user-select: none;
        }

        .botoesCharme016 button:active {

            filter: brightness(1.3);

            transform: scale(.95);
        }

        #game-container.charmeHero016 #menu {

            overflow-y: auto;
        }

        #game-container.charmeHero016 .painel083 {

            max-height: 95%;

            overflow-y: auto;
        }
    `;

    document.head.appendChild(estilo);

    console.log(

        "SUPER CRIA 0.16.2 - CHARME HERO OK!"
    );

})();
