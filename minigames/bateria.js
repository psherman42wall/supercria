
// ============================================
// SUPER CRIA 0.20.2
// MESTRE DA BATERIA
// ============================================

(function () {

    const ID = "bateria";

    const menu = document.getElementById("menu");

    const container = document.getElementById("game-container");

    const COLUNAS = 4;

    const AREA_X = 280;
    const AREA_Y = 75;
    const AREA_W = 400;
    const AREA_H = 400;

    const COL_W = AREA_W / COLUNAS;

    const TECLAS = ["KeyD", "KeyF", "KeyJ", "KeyK"];

    const INSTRUMENTOS = [

        {
            nome: "SURDO",
            cor: "#ce5267",
            tecla: "D"
        },

        {
            nome: "CAIXA",
            cor: "#428bc5",
            tecla: "F"
        },

        {
            nome: "TAMBORIM",
            cor: "#d3a43e",
            tecla: "J"
        },

        {
            nome: "CUICA",
            cor: "#a16ac9",
            tecla: "K"
        }
    ];

    const b = {

        ativo: false,

        estado: "inicio",

        origem: "aventura",

        teste: false,

        pontos: 0,

        moedas: 0,

        acertos: 0,

        combo: 0,

        melhorCombo: 0,

        nivel: 1,

        velocidade: 155,

        tempo: 0,

        recorde: 0,

        pecas: [],

        efeitos: [],

        creditado: false,

        ultimoTempo: 0,

        ultimaColuna: -1,

        repeticoes: 0,

        linha: 0,

        distancia: 0,

        contagem: 3,

        mensagem: "",

        erroColuna: -1,

        brilho: [0, 0, 0, 0]
    };

    let animacao = 0;

    let audioBateria = null;

    // ========================================
    // REGISTRAR ARCADE
    // ========================================

    if (!jogosArcade011.some(j => j.id === ID)) {

        jogosArcade011.push({

            id: ID,

            nome: "Mestre da Bateria",

            icone: "🥁",

            fase: 11
        });
    }

    // ========================================
    // ROUPAS EXCLUSIVAS
    // ========================================

    function registrarRoupa(nome, principal, secundaria) {

        let indice = roupas082.findIndex(

            r => r.nome === nome
        );

        if (indice < 0) {

            indice = roupas082.length;

            roupas082.push({

                nome,

                principal,

                secundaria,

                estilo: "gola",

                carnaval020: true
            });
        }

        return indice;
    }

    const roupaMestreSala = registrarRoupa(

        "Mestre-Sala",

        "#285c9d",

        "#e8c75e"
    );

    const roupaMestreBateria = registrarRoupa(

        "Mestre da Bateria",

        "#763ca1",

        "#f0c84e"
    );

    function liberarRecompensas() {

        if (b.teste) return [];

        const liberadas = [];

        [

            [5000, roupaMestreSala],

            [15000, roupaMestreBateria]

        ].forEach(([meta, indice]) => {

            if (

                b.pontos >= meta &&

                !colecao086.roupas.includes(indice)

            ) {

                colecao086.roupas.push(indice);

                liberadas.push(roupas082[indice].nome);
            }
        });

        if (liberadas.length) {

            salvarColecao086();
        }

        return liberadas;
    }

    // ========================================
    // SONS ORIGINAIS DOS INSTRUMENTOS
    // ========================================

    function iniciarAudio() {

        if (!soundEnabled) return;

        try {

            if (!audioBateria) {

                const Audio =

                    window.AudioContext ||

                    window.webkitAudioContext;

                if (!Audio) return;

                audioBateria = new Audio();
            }

            if (audioBateria.state === "suspended") {

                audioBateria.resume().catch(() => {});
            }

        } catch (erro) {

            console.warn("Audio da bateria indisponivel.");
        }
    }

    function tocarInstrumento(coluna) {

        if (!soundEnabled || !audioBateria) return;

        const a = audioBateria;

        const agora = a.currentTime;

        const ganho = a.createGain();

        ganho.connect(a.destination);

        // SURDO

        if (coluna === 0) {

            const osc = a.createOscillator();

            osc.type = "sine";

            osc.frequency.setValueAtTime(130, agora);

            osc.frequency.exponentialRampToValueAtTime(

                42, agora + .18
            );

            ganho.gain.setValueAtTime(.35, agora);

            ganho.gain.exponentialRampToValueAtTime(

                .001, agora + .35
            );

            osc.connect(ganho);

            osc.start(agora);

            osc.stop(agora + .36);

            osc.onended = () => ganho.disconnect();

            return;
        }

        // CAIXA E TAMBORIM

        if (coluna === 1 || coluna === 2) {

            const duracao = coluna === 1 ? .14 : .075;

            const buffer = a.createBuffer(

                1,

                Math.ceil(a.sampleRate * duracao),

                a.sampleRate
            );

            const dados = buffer.getChannelData(0);

            for (let i = 0; i < dados.length; i++) {

                dados[i] = Math.random() * 2 - 1;
            }

            const fonte = a.createBufferSource();

            fonte.buffer = buffer;

            const filtro = a.createBiquadFilter();

            filtro.type = "bandpass";

            filtro.frequency.value =

                coluna === 1 ? 2200 : 5200;

            filtro.Q.value =

                coluna === 1 ? .8 : 2.5;

            fonte.connect(filtro);

            filtro.connect(ganho);

            ganho.gain.setValueAtTime(

                coluna === 1 ? .23 : .19,

                agora
            );

            ganho.gain.exponentialRampToValueAtTime(

                .001, agora + duracao
            );

            fonte.start(agora);

            fonte.onended = () => {

                filtro.disconnect();

                ganho.disconnect();
            };

            return;
        }

        // CUICA

        const osc = a.createOscillator();

        osc.type = "triangle";

        osc.frequency.setValueAtTime(680, agora);

        osc.frequency.exponentialRampToValueAtTime(

            290, agora + .09
        );

        osc.frequency.exponentialRampToValueAtTime(

            470, agora + .16
        );

        ganho.gain.setValueAtTime(.13, agora);

        ganho.gain.exponentialRampToValueAtTime(

            .001, agora + .22
        );

        osc.connect(ganho);

        osc.start(agora);

        osc.stop(agora + .23);

        osc.onended = () => ganho.disconnect();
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

    function txt(t, x, y, tamanho, cor, alinhamento = "center") {

        ctx.fillStyle = cor;

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = alinhamento;

        ctx.fillText(t, x, y);
    }

    function arredondado(x, y, w, h, raio, cor) {

        raio = Math.min(raio, w / 2, h / 2);

        ctx.fillStyle = cor;

        ctx.beginPath();

        ctx.moveTo(x + raio, y);

        ctx.arcTo(x + w, y, x + w, y + h, raio);

        ctx.arcTo(x + w, y + h, x, y + h, raio);

        ctx.arcTo(x, y + h, x, y, raio);

        ctx.arcTo(x, y, x + w, y, raio);

        ctx.closePath();

        ctx.fill();
    }

    // ========================================
    // GERACAO DE PECAS
    // ========================================

    function escolherColuna() {

        let coluna = Math.floor(Math.random() * 4);

        // Evita repetir excessivamente
        // a mesma coluna.

        if (

            coluna === b.ultimaColuna &&

            b.repeticoes >= 2

        ) {

            coluna = (

                coluna + 1 +

                Math.floor(Math.random() * 3)

            ) % 4;
        }

        if (coluna === b.ultimaColuna) {

            b.repeticoes++;

        } else {

            b.repeticoes = 1;
        }

        b.ultimaColuna = coluna;

        return coluna;
    }

    function alturaLinha() {

        return Math.max(

            65,

            105 - (b.nivel - 1) * 4
        );
    }

    function criarLinha(y) {

        const altura = alturaLinha();

        const coluna = escolherColuna();

        const linha = b.linha++;

        b.pecas.push({

            coluna,

            linha,

            y,

            h: altura - 6,

            acertou: false
        });

        // Pecas duplas aparecem
        // conforme a dificuldade aumenta.

        const chanceDupla =

            b.nivel >= 4

            ? Math.min(.32, (b.nivel - 3) * .035)

            : 0;

        if (Math.random() < chanceDupla) {

            const segunda = (

                coluna + 1 +

                Math.floor(Math.random() * 3)

            ) % 4;

            b.pecas.push({

                coluna: segunda,

                linha,

                y,

                h: altura - 6,

                acertou: false
            });
        }

        return altura;
    }

    function prepararPecas() {

        b.pecas = [];

        b.linha = 0;

        b.ultimaColuna = -1;

        b.repeticoes = 0;

        // Primeira peca perto da parte inferior.

        for (let i = 0; i < 5; i++) {

            criarLinha(

                AREA_Y + AREA_H - 120 - i * 105
            );
        }

        b.distancia = 0;
    }

    // ========================================
    // ACERTAR PECAS
    // ========================================

    function primeiraLinha() {

        let linha = Infinity;

        for (const p of b.pecas) {

            if (!p.acertou) {

                linha = Math.min(linha, p.linha);
            }
        }

        return linha;
    }

    function acertarPeca(p) {

        if (

            !p ||

            p.acertou ||

            b.estado !== "jogando"

        ) return;

        p.acertou = true;

        b.acertos++;

        b.combo++;

        b.melhorCombo = Math.max(

            b.melhorCombo,

            b.combo
        );

        const multiplicador = Math.min(

            4,

            1 + Math.floor(b.combo / 25)
        );

        b.pontos += 100 * multiplicador;

        b.moedas = Math.floor(b.pontos / 250);

        b.brilho[p.coluna] = 1;

        tocarInstrumento(p.coluna);

        const cor = INSTRUMENTOS[p.coluna].cor;

        for (let i = 0; i < 9; i++) {

            b.efeitos.push({

                x: AREA_X + p.coluna * COL_W + COL_W / 2,

                y: p.y + p.h / 2,

                vx: (Math.random() - .5) * 180,

                vy: -40 - Math.random() * 100,

                vida: .5,

                cor
            });
        }

        if (b.combo % 25 === 0) {

            b.mensagem = `COMBO ${b.combo}x!`;

            criaSound("coin");
        }
    }

    function tocarColuna(coluna) {

        if (b.estado !== "jogando") return;

        const linha = primeiraLinha();

        const peca = b.pecas.find(p =>

            !p.acertou &&

            p.linha === linha &&

            p.coluna === coluna &&

            p.y + p.h > AREA_Y &&

            p.y < AREA_Y + AREA_H
        );

        if (!peca) {

            b.erroColuna = coluna;

            terminar("TECLA ERRADA!");

            return;
        }

        acertarPeca(peca);
    }

    // ========================================
    // ATUALIZAR PARTIDA
    // ========================================

    function atualizar(dt) {

        if (b.estado === "contagem") {

            b.contagem -= dt;

            if (b.contagem <= 0) {

                b.estado = "jogando";

                b.mensagem = "VAI, BATERIA!";
            }

            return;
        }

        if (b.estado !== "jogando") return;

        b.tempo += dt;

        // A cada 12 segundos sobe um nivel.

        b.nivel = 1 + Math.floor(b.tempo / 12);

        // A velocidade cresce progressivamente.

        b.velocidade = Math.min(

            650,

            155 + (b.nivel - 1) * 27
        );

        const movimento = b.velocidade * dt;

        for (const p of b.pecas) {

            p.y += movimento;

            // Deixar uma peca passar encerra o jogo.

            if (

                !p.acertou &&

                p.y >= AREA_Y + AREA_H

            ) {

                b.erroColuna = p.coluna;

                terminar("VOCE PERDEU O RITMO!");

                return;
            }
        }

        b.pecas = b.pecas.filter(p =>

            p.y < AREA_Y + AREA_H + 120
        );

        // Gerar novas linhas sem sobreposicao.

        let topo = Math.min(

            ...b.pecas.map(p => p.y)
        );

        if (!Number.isFinite(topo)) {

            topo = AREA_Y;
        }

        while (topo > AREA_Y - 120) {

            topo -= alturaLinha();

            criarLinha(topo);
        }

        for (let i = 0; i < 4; i++) {

            b.brilho[i] = Math.max(

                0,

                b.brilho[i] - dt * 5
            );
        }

        for (const p of b.efeitos) {

            p.x += p.vx * dt;

            p.y += p.vy * dt;

            p.vy += 240 * dt;

            p.vida -= dt;
        }

        b.efeitos = b.efeitos.filter(

            p => p.vida > 0
        );
    }

    // ========================================
    // CENARIO DE CARNAVAL
    // ========================================

    function desenharCenario() {

        const gradiente = ctx.createLinearGradient(

            0, 0, 0, H
        );

        gradiente.addColorStop(0, "#151329");

        gradiente.addColorStop(.6, "#3b254d");

        gradiente.addColorStop(1, "#211b34");

        r(0, 0, W, H, gradiente);

        // Refletores.

        for (let i = 0; i < 4; i++) {

            const x = i % 2 === 0 ? 80 : W - 80;

            const y = 30 + Math.floor(i / 2) * 90;

            ctx.fillStyle = "#f9d97712";

            ctx.beginPath();

            ctx.moveTo(x, y);

            ctx.lineTo(

                W / 2 - 160 +

                Math.sin(b.tempo + i) * 120,

                H
            );

            ctx.lineTo(

                W / 2 + 160 +

                Math.sin(b.tempo + i) * 120,

                H
            );

            ctx.closePath();

            ctx.fill();

            c(x, y, 9, "#ffe5a0");
        }

        // Arquibancadas nas laterais.

        for (let lado = 0; lado < 2; lado++) {

            const baseX = lado === 0 ? 10 : 710;

            for (let fila = 0; fila < 5; fila++) {

                const y = 170 + fila * 55;

                r(baseX, y + 32, 240, 9, "#625773");

                for (let i = 0; i < 9; i++) {

                    const x = baseX + 15 + i * 26;

                    const cor = INSTRUMENTOS[

                        (i + fila) % 4

                    ].cor;

                    const salto = Math.max(

                        0,

                        Math.sin(b.tempo * 5 + i + fila)

                    ) * 5;

                    c(x, y - salto, 7, "#c89570");

                    r(

                        x - 8,

                        y + 7 - salto,

                        16, 22,

                        cor
                    );
                }
            }
        }

        // Confetes.

        for (let i = 0; i < 45; i++) {

            const x = (

                i * 73 +

                Math.sin(b.tempo + i) * 20 +

                W

            ) % W;

            const y = (

                i * 47 +

                b.tempo * (25 + i % 20)

            ) % H;

            r(

                x, y, 3, 6,

                INSTRUMENTOS[i % 4].cor
            );
        }
    }

    // ========================================
    // DESENHAR TABULEIRO
    // ========================================

    function desenharTabuleiro() {

        arredondado(

            AREA_X - 8,

            AREA_Y - 8,

            AREA_W + 16,

            AREA_H + 16,

            10,

            "#d6b45b"
        );

        r(

            AREA_X,

            AREA_Y,

            AREA_W,

            AREA_H,

            "#161522"
        );

        ctx.save();

        ctx.beginPath();

        ctx.rect(

            AREA_X,

            AREA_Y,

            AREA_W,

            AREA_H
        );

        ctx.clip();

        // Colunas.

        for (let i = 0; i < 4; i++) {

            const x = AREA_X + i * COL_W;

            r(

                x,

                AREA_Y,

                COL_W - 2,

                AREA_H,

                i % 2 ? "#292538" : "#211e30"
            );

            if (b.brilho[i] > 0) {

                ctx.globalAlpha = b.brilho[i] * .25;

                r(

                    x,

                    AREA_Y,

                    COL_W,

                    AREA_H,

                    INSTRUMENTOS[i].cor
                );

                ctx.globalAlpha = 1;
            }

            r(

                x + COL_W - 2,

                AREA_Y,

                2,

                AREA_H,

                "#62536d"
            );
        }

        const linhaAtual = primeiraLinha();

        // Pecas musicais.

        for (const p of b.pecas) {

            const x = AREA_X + p.coluna * COL_W + 4;

            const cor = INSTRUMENTOS[p.coluna].cor;

            if (p.acertou) {

                arredondado(

                    x,

                    p.y,

                    COL_W - 8,

                    p.h,

                    5,

                    "#ffffff15"
                );

                txt(

                    "✓",

                    x + (COL_W - 8) / 2,

                    p.y + p.h / 2 + 7,

                    22,

                    "#81c997"
                );

                continue;
            }

            arredondado(

                x,

                p.y,

                COL_W - 8,

                p.h,

                5,

                cor
            );

            r(

                x + 6,

                p.y + 5,

                COL_W - 20,

                4,

                "#ffffff55"
            );

            // Destaca a proxima linha.

            if (p.linha === linhaAtual) {

                ctx.strokeStyle = "#fff0b2";

                ctx.lineWidth = 3;

                ctx.strokeRect(

                    x + 2,

                    p.y + 2,

                    COL_W - 12,

                    p.h - 4
                );
            }

            txt(

                INSTRUMENTOS[p.coluna].tecla,

                x + (COL_W - 8) / 2,

                p.y + p.h / 2 + 8,

                24,

                "#ffffff"
            );
        }

        // Particulas dos acertos.

        for (const p of b.efeitos) {

            ctx.globalAlpha = Math.min(1, p.vida * 2);

            r(p.x, p.y, 5, 5, p.cor);
        }

        ctx.globalAlpha = 1;

        // Limite inferior.

        r(

            AREA_X,

            AREA_Y + AREA_H - 5,

            AREA_W,

            5,

            "#efb950"
        );

        if (b.erroColuna >= 0) {

            r(

                AREA_X + b.erroColuna * COL_W,

                AREA_Y,

                COL_W,

                AREA_H,

                "#ff333355"
            );
        }

        ctx.restore();

        // Botoes dos instrumentos.

        for (let i = 0; i < 4; i++) {

            const x = AREA_X + i * COL_W + 3;

            arredondado(

                x,

                488,

                COL_W - 6,

                42,

                5,

                INSTRUMENTOS[i].cor
            );

            txt(

                INSTRUMENTOS[i].nome,

                x + (COL_W - 6) / 2,

                503,

                10,

                "#ffffff"
            );

            txt(

                INSTRUMENTOS[i].tecla,

                x + (COL_W - 6) / 2,

                523,

                18,

                "#ffffff"
            );
        }
    }

    // ========================================
    // HUD DO MINIGAME
    // ========================================

    function desenharHUD() {

        txt(

            "MESTRE DA BATERIA",

            W / 2, 30,

            25, "#f2d16c"
        );

        txt(

            "PONTOS: " + b.pontos,

            W / 2, 56,

            17, "#ffffff"
        );

        arredondado(

            20, 55, 230, 100, 8,

            "#191625dd"
        );

        txt("COMBO", 135, 78, 13, "#c4b6d4");

        txt(b.combo + "x", 135, 112, 30, "#f5d36d");

        txt(

            "ACERTOS: " + b.acertos,

            135, 139, 12, "#ffffff"
        );

        arredondado(

            710, 55, 230, 100, 8,

            "#191625dd"
        );

        txt(

            "NIVEL " + b.nivel,

            825, 82, 22, "#f2d16c"
        );

        txt(

            "RECORDE: " + b.recorde,

            825, 110, 12, "#ffffff"
        );

        txt(

            "VIDA: 1",

            825, 137, 14, "#ee8490"
        );

        txt(

            "MOEDAS: " + b.moedas,

            135, 485, 14, "#f1d06b"
        );

        txt(

            Math.floor(b.tempo) + " SEGUNDOS",

            825, 485, 14, "#ffffff"
        );

        txt(

            "ESC PARA SAIR",

            825, 510, 10, "#c6b8d0"
        );
    }

    // ========================================
    // DESENHAR JOGO COMPLETO
    // ========================================

    function desenhar() {

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        desenharCenario();

        desenharTabuleiro();

        desenharHUD();

        if (b.estado === "contagem") {

            r(

                AREA_X,

                AREA_Y,

                AREA_W,

                AREA_H,

                "#151321bb"
            );

            txt(

                Math.max(1, Math.ceil(b.contagem)),

                W / 2, 285,

                100, "#ffe28a"
            );

            txt(

                "PREPARE-SE!",

                W / 2, 330,

                20, "#ffffff"
            );
        }

        ctx.restore();
    }

    // ========================================
    // LOOP INDEPENDENTE
    // ========================================

    function loop(agora) {

        if (!b.ativo) return;

        const dt = Math.min(

            .035,

            (agora - b.ultimoTempo) / 1000
        );

        b.ultimoTempo = agora;

        atualizar(Math.max(0, dt));

        desenhar();

        if (

            b.ativo &&

            (

                b.estado === "jogando" ||

                b.estado === "contagem"

            )

        ) {

            animacao = requestAnimationFrame(loop);
        }
    }

    // ========================================
    // MENU INICIAL
    // ========================================

    function mostrarInicio() {

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083 bateriaPainel020">

                <div style="font-size:48px">🥁</div>

                <h1>MESTRE DA BATERIA</h1>

                <p>Segura o ritmo, cria!</p>

                <p>

                    Toque nas pecas coloridas

                    seguindo a ordem de baixo para cima.

                </p>

                <p>

                    D - SURDO<br>

                    F - CAIXA<br>

                    J - TAMBORIM<br>

                    K - CUICA

                </p>

                <p>

                    Pecas duplas exigem dois toques.

                    Um erro encerra a partida!

                </p>

                <p>RECORDE: ${b.recorde}</p>

                <button onclick="iniciarBateria020()">

                    PARTIU BATERIA!

                </button>

                <button onclick="sairBateria020()">

                    VOLTAR

                </button>

            </div>
        `;
    }

    // ========================================
    // ABRIR MINIGAME
    // ========================================

    function abrirBateria(manilha = null) {

        cancelAnimationFrame(animacao);

        b.ativo = true;

        b.estado = "inicio";

        b.origem = manilha ? "aventura" : "arcade";

        b.teste = modoTeste083;

        b.recorde =

            obterRanking011(ID)[0]?.pontos || 0;

        b.erroColuna = -1;

        b.pontos = 0;

        b.moedas = 0;

        b.acertos = 0;

        b.combo = 0;

        b.tempo = 0;

        b.nivel = 1;

        b.efeitos = [];

        b.brilho = [0, 0, 0, 0];

        running = false;

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        container.classList.add("bateria020");

        if (!b.teste) {

            descobrirArcade011(ID);
        }

        prepararPecas();

        mostrarInicio();

        desenhar();
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    function iniciarBateria() {

        cancelAnimationFrame(animacao);

        iniciarAudio();

        b.estado = "contagem";

        b.contagem = 3;

        b.pontos = 0;

        b.moedas = 0;

        b.acertos = 0;

        b.combo = 0;

        b.melhorCombo = 0;

        b.nivel = 1;

        b.velocidade = 155;

        b.tempo = 0;

        b.creditado = false;

        b.erroColuna = -1;

        b.mensagem = "";

        b.efeitos = [];

        b.brilho = [0, 0, 0, 0];

        prepararPecas();

        menu.innerHTML = "";

        menu.style.display = "none";

        b.ultimoTempo = performance.now();

        animacao = requestAnimationFrame(loop);
    }

    window.iniciarBateria020 = iniciarBateria;

    // ========================================
    // MEDALHAS
    // ========================================

    function medalha(pontos) {

        if (pontos >= 15000) return "🥇 OURO";

        if (pontos >= 5000) return "🥈 PRATA";

        return "🥉 BRONZE";
    }

    // ========================================
    // FIM DA PARTIDA
    // ========================================

    function terminar(motivo) {

        if (b.estado !== "jogando") return;

        b.estado = "fim";

        cancelAnimationFrame(animacao);

        criaSound("damage");

        let liberadas = [];

        const novoRecorde = b.pontos > b.recorde;

        if (!b.creditado && !b.teste) {

            b.creditado = true;

            if (b.origem === "aventura") {

                coins += b.moedas;

                updateHUD();

            } else {

                dadosArcade011.moedas += b.moedas;
            }

            registrarRanking011(ID, {

                nome: perfil082.nome || "Cria",

                pontos: b.pontos,

                moedas: b.moedas,

                obstaculos: b.acertos
            });

            liberadas = liberarRecompensas();

            salvarArcade011();

            b.recorde = Math.max(

                b.recorde,

                b.pontos
            );
        }

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083 bateriaPainel020">

                <h1>${motivo}</h1>

                <h2>${medalha(b.pontos)}</h2>

                ${novoRecorde && !b.teste

                    ? "<h3>NOVO RECORDE!</h3>"

                    : ""
                }

                <p>PONTOS: ${b.pontos}</p>

                <p>MOEDAS: ${b.moedas}</p>

                <p>ACERTOS: ${b.acertos}</p>

                <p>MELHOR COMBO: ${b.melhorCombo}x</p>

                <p>NIVEL: ${b.nivel}</p>

                <p>TEMPO: ${Math.floor(b.tempo)}s</p>

                ${liberadas.map(nome =>

                    `<p style="color:#f4d16b">

                        ROUPA DESBLOQUEADA: ${nome}

                    </p>`

                ).join("")}

                ${b.teste

                    ? "<p>MODO TESTE - SEM RECOMPENSAS</p>"

                    : ""
                }

                ${b.origem === "arcade"

                    ? `<button onclick="iniciarBateria020()">

                        TENTAR NOVAMENTE

                       </button>`

                    : ""
                }

                <button onclick="sairBateria020()">

                    ${b.origem === "arcade"

                        ? "VOLTAR AO ARCADE"

                        : "VOLTAR AO SAMBODROMO"
                    }

                </button>

            </div>
        `;
    }

    // ========================================
    // SAIR DO MINIGAME
    // ========================================

    function sairBateria() {

        if (!b.ativo) return;

        cancelAnimationFrame(animacao);

        const origem = b.origem;

        b.ativo = false;

        b.estado = "inicio";

        b.pecas = [];

        b.efeitos = [];

        if (audioBateria) {

            audioBateria.suspend().catch(() => {});
        }

        container.classList.remove("bateria020");

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        if (origem === "arcade") {

            abrirArcade011();

        } else {

            menu.innerHTML = "";

            menu.style.display = "none";

            voltarSegredo011();
        }
    }

    window.sairBateria020 = sairBateria;

    // ========================================
    // CONTROLES DO TECLADO
    // ========================================

    window.addEventListener("keydown", e => {

        if (!b.ativo) return;

        if (e.code === "Escape") {

            e.preventDefault();

            e.stopImmediatePropagation();

            sairBateria();

            return;
        }

        const coluna = TECLAS.indexOf(e.code);

        if (coluna < 0) return;

        e.preventDefault();

        e.stopImmediatePropagation();

        if (e.repeat) return;

        tocarColuna(coluna);

    }, true);

    // ========================================
    // CONTROLES POR TOQUE E MOUSE
    // ========================================

    canvas.addEventListener("pointerdown", e => {

        if (!b.ativo) return;

        if (b.estado !== "jogando") return;

        e.preventDefault();

        e.stopImmediatePropagation();

        const rect = canvas.getBoundingClientRect();

        const x =

            (e.clientX - rect.left) *

            canvas.width / rect.width;

        const y =

            (e.clientY - rect.top) *

            canvas.height / rect.height;

        if (

            x < AREA_X ||

            x >= AREA_X + AREA_W

        ) return;

        const coluna = Math.floor(

            (x - AREA_X) / COL_W
        );

        // Tocar nos botoes inferiores.

        if (y >= 488 && y <= 530) {

            tocarColuna(coluna);

            return;
        }

        if (

            y < AREA_Y ||

            y > AREA_Y + AREA_H

        ) return;

        const linha = primeiraLinha();

        const peca = b.pecas.find(p =>

            !p.acertou &&

            p.coluna === coluna &&

            p.linha === linha &&

            y >= p.y &&

            y <= p.y + p.h
        );

        if (!peca) {

            b.erroColuna = coluna;

            terminar("TOQUE ERRADO!");

            return;
        }

        acertarPeca(peca);

    }, true);

    // ========================================
    // INTEGRAR AO DESENHO PRINCIPAL
    // ========================================

    const drawAnterior = draw;

    draw = function (...args) {

        if (b.ativo) {

            desenhar();

            return;
        }

        return drawAnterior(...args);
    };

    // ========================================
    // INTEGRAR AO SISTEMA DE SEGREDOS
    // ========================================

    const festivalAnterior = abrirFestival011;

    abrirFestival011 = function (manilha, ...args) {

        if (

            faseSambodromo020 ||

            Number(manilha?.fase) === 11 ||

            manilha?.tema === "carnaval020"

        ) {

            abrirBateria(manilha || { fase: 11 });

            return;
        }

        return festivalAnterior(manilha, ...args);
    };

    // ========================================
    // INTEGRAR AOS ARCADES CARIOCAS
    // ========================================

    const jogarAnterior = jogarArcade011;

    jogarArcade011 = function (id, ...args) {

        if (id !== ID) {

            return jogarAnterior(id, ...args);
        }

        if (!arcadeLiberado011(ID)) return;

        modoTeste083 = false;

        abrirBateria();

    };

    // ========================================
    // RANKING
    // ========================================

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id, ...args) {

        rankingAnterior(id, ...args);

        if (id === ID) {

            menu.querySelectorAll("th").forEach(th => {

                if (

                    th.textContent.trim().toUpperCase()

                    === "PASSAGENS"

                ) {

                    th.textContent = "ACERTOS";
                }
            });
        }
    };

    // ========================================
    // ESTILO DO MINIGAME
    // ========================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        .bateria020 #hud,

        .bateria020 #controls,

        .bateria020 #message {

            display: none !important;
        }

        .bateria020 #game {

            touch-action: none;

            filter: none !important;
        }

        .bateria020 #menu {

            overflow-y: auto;
        }

        .bateriaPainel020 {

            max-height: 92%;

            overflow-y: auto;

            text-align: center;

            border: 2px solid #d5b35b;

            background: #21192fee;
        }

        .bateriaPainel020 h1 {

            color: #f1cf70;

            font-size: 24px;
        }

        .bateriaPainel020 p {

            margin: 7px 0;

            font-size: 13px;
        }

        .bateriaPainel020 button {

            margin-top: 8px;
        }
    `;

    document.head.appendChild(estilo);

    console.log(

        "SUPER CRIA 0.20.2 - MESTRE DA BATERIA OK!"
    );

})();
