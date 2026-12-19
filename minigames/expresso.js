
// ============================================
// SUPER CRIA 0.17.2
// EXPRESSO CARIOCA
// ============================================

(function () {

    const menu = document.getElementById("menu");

    const container =
        document.getElementById("game-container");

    const META_PRATA = 5000;
    const META_OURO = 15000;

    const DISTANCIA = 1400;

    const cenarios = [

        {
            nome: "ESTACAO MADUREIRA",
            ceu: "#a9c9df",
            parede: "#a8b8c3",
            piso: "#687f8e",
            detalhe: "#348a9e"
        },

        {
            nome: "CIDADE CARIOCA",
            ceu: "#e6c3a1",
            parede: "#a99c91",
            piso: "#777e89",
            detalhe: "#e0a45c"
        },

        {
            nome: "TUNEL NEON",
            ceu: "#171c35",
            parede: "#30374f",
            piso: "#454d65",
            detalhe: "#7bb7ff"
        },

        {
            nome: "TERMINAL CENTRAL",
            ceu: "#c8dce5",
            parede: "#b1c2cb",
            piso: "#7c8e99",
            detalhe: "#4286b8"
        }
    ];

    const ex = {

        ativo: false,
        estado: "inicio",
        origem: "aventura",
        teste: false,

        pontos: 0,
        moedas: 0,
        distancia: 0,
        velocidade: 260,
        nivel: 1,

        pista: 1,
        pistaVisual: 1,

        pulo: 0,
        deslize: 0,

        ima: 0,
        dobro: 0,
        escudo: false,

        objetos: [],
        particulas: [],

        tempo: 0,
        proximo: 0,

        recorde: 0,
        desviados: 0,

        aviso: "",
        tempoAviso: 0,

        ultimoTempo: 0,
        creditado: false
    };

    let animacao = 0;
    let controles = null;
    let toque = null;

    let audio = null;
    let ganho = null;
    let ruidoBuffer = null;

    let passoMusical = 0;
    let proximaNota = 0;

    // ========================================
    // ARCADE E RECOMPENSAS
    // ========================================

    if (!jogosArcade011.some(j => j.id === "expresso")) {

        jogosArcade011.push({

            id: "expresso",
            nome: "Expresso Carioca",
            icone: "🚆",
            fase: 9
        });
    }

    function cadastrarRoupa(nome, principal, secundaria, extra) {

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
                ...extra
            });
        }

        return indice;
    }

    const roupaMetro = cadastrarRoupa(

        "Metroviario",
        "#397ca8",
        "#d8e5ec",
        { metro017: true }
    );

    const roupaMaquinista = cadastrarRoupa(

        "Maquinista Carioca",
        "#29465e",
        "#e1b64c",
        { maquinista017: true }
    );

    function liberarRecompensas() {

        const novas = [];

        if (ex.teste) return novas;

        [

            [META_PRATA, roupaMetro, "METROVIARIO"],

            [META_OURO, roupaMaquinista, "MAQUINISTA CARIOCA"]

        ].forEach(([meta, indice, nome]) => {

            if (

                ex.pontos >= meta &&

                !colecao086.roupas.includes(indice)

            ) {

                colecao086.roupas.push(indice);

                novas.push(nome);
            }
        });

        if (novas.length) {

            salvarColecao086();
        }

        return novas;
    }

    // ========================================
    // MOTOR DE AUDIO ORIGINAL
    // ========================================

    function iniciarAudio() {

        pararAudio();

        try {

            const AC = window.AudioContext ||
                window.webkitAudioContext;

            if (!AC) return;

            audio = new AC();

            ganho = audio.createGain();

            ganho.gain.value =
                soundEnabled ? volumes085.musica : 0;

            ganho.connect(audio.destination);

            ruidoBuffer = audio.createBuffer(

                1,

                audio.sampleRate,

                audio.sampleRate
            );

            const dados =
                ruidoBuffer.getChannelData(0);

            for (let i = 0; i < dados.length; i++) {

                dados[i] = Math.random() * 2 - 1;
            }

            audio.resume().catch(() => {});

            passoMusical = 0;

            proximaNota = audio.currentTime + .05;

        } catch (erro) {

            pararAudio();
        }
    }

    function pararAudio() {

        if (audio) {

            audio.close().catch(() => {});
        }

        audio = null;
        ganho = null;
    }

    function hz(n) {

        return 440 * Math.pow(2, (n - 69) / 12);
    }

    function tom(f, t, d, v, tipo = "triangle", final = null) {

        if (!audio || !ganho) return;

        t = Math.max(t, audio.currentTime);

        const o = audio.createOscillator();

        const g = audio.createGain();

        o.type = tipo;

        o.frequency.setValueAtTime(f, t);

        if (final !== null) {

            o.frequency.exponentialRampToValueAtTime(

                Math.max(20, final),

                t + d
            );
        }

        g.gain.setValueAtTime(.0001, t);

        g.gain.exponentialRampToValueAtTime(

            Math.max(.0001, v),

            t + .008
        );

        g.gain.exponentialRampToValueAtTime(

            .0001,

            t + d
        );

        o.connect(g);

        g.connect(ganho);

        o.start(t);

        o.stop(t + d + .02);
    }

    function ruido(t, d, v, f) {

        if (!audio || !ruidoBuffer) return;

        t = Math.max(t, audio.currentTime);

        const s = audio.createBufferSource();

        const filtro = audio.createBiquadFilter();

        const g = audio.createGain();

        s.buffer = ruidoBuffer;

        filtro.type = "bandpass";

        filtro.frequency.value = f;

        g.gain.setValueAtTime(v, t);

        g.gain.exponentialRampToValueAtTime(

            .0001,

            t + d
        );

        s.connect(filtro);

        filtro.connect(g);

        g.connect(ganho);

        s.start(t);

        s.stop(t + d + .02);
    }

    function tocarMusica() {

        if (!audio || !ganho) return;

        ganho.gain.setTargetAtTime(

            soundEnabled ? volumes085.musica : 0,

            audio.currentTime,

            .08
        );

        const bpm = Math.min(

            148,

            112 + ex.nivel * 3
        );

        const intervalo = 60 / bpm / 4;

        if (proximaNota < audio.currentTime - .2) {

            proximaNota = audio.currentTime + .02;
        }

        let limite = 0;

        while (

            proximaNota < audio.currentTime + .12 &&

            limite < 12
        ) {

            const p = passoMusical % 16;

            const t = proximaNota;

            const compasso =

                Math.floor(passoMusical / 16) % 4;

            const acordes = [

                [57, 60, 64, 67],

                [53, 57, 60, 64],

                [60, 64, 67, 71],

                [55, 59, 62, 65]
            ];

            const acorde = acordes[compasso];

            // Bateria eletronica.

            if ([0, 6, 8, 10].includes(p)) {

                tom(120, t, .18, .35, "sine", 42);
            }

            if ([4, 12].includes(p)) {

                ruido(t, .12, .20, 1900);
            }

            if (p % 2 === 0) {

                ruido(t, .045, .045, 7500);
            }

            // Percussao sincopada.

            if ([3, 7, 11, 14].includes(p)) {

                tom(290, t, .08, .055, "sine", 170);

                ruido(t, .04, .05, 3100);
            }

            // Baixo.

            if (p % 2 === 0) {

                const n =

                    acorde[p % 4 === 0 ? 0 : 2] - 24;

                tom(hz(n), t, .18, .22);
            }

            // Acordes.

            if ([0, 6, 12].includes(p)) {

                acorde.forEach((n, i) => {

                    tom(

                        hz(n),

                        t + i * .008,

                        .28,

                        .045,

                        "sine"
                    );
                });
            }

            const melodia = [

                76, null, 79, 81,

                null, 79, 76, null,

                72, null, 74, 76,

                null, 79, 74, null
            ];

            if (melodia[p] !== null) {

                tom(hz(melodia[p]), t, .17, .065);
            }

            passoMusical++;

            proximaNota += intervalo;

            limite++;
        }
    }

    // ========================================
    // ABRIR MINIGAME
    // ========================================

    function abrirExpresso(manilha) {

        cancelAnimationFrame(animacao);

        pararAudio();

        ex.ativo = true;

        ex.estado = "inicio";

        ex.origem =
            manilha ? "aventura" : "arcade";

        ex.teste = !!modoTeste083;

        ex.recorde =

            obterRanking011("expresso")[0]?.pontos || 0;

        running = false;

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        container.classList.add("expresso017");

        if (manilha && !ex.teste) {

            descobrirArcade011("expresso");
        }

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083">

                <h1 style="color:#82c8ed">
                    EXPRESSO CARIOCA
                </h1>

                <h3>
                    CIRCUITO DE ARCADE
                </h3>

                <p>
                    CORRA, PULE E DESVIE!
                </p>

                <p>
                    ← → MUDAR DE PISTA
                </p>

                <p>
                    ↑ OU ESPACO: PULAR
                </p>

                <p>
                    ↓ DESLIZAR
                </p>

                <p>
                    CELULAR: GESTOS OU BOTOES
                </p>

                <p>
                    RECORDE: ${ex.recorde} PTS
                </p>

                <p>
                    PRATA: ${META_PRATA} PTS
                </p>

                <p>
                    OURO: ${META_OURO} PTS
                </p>

                <button id="partiuExpresso017">
                    PARTIU EXPRESSO!
                </button>

                <button id="sairExpresso017">
                    VOLTAR
                </button>

            </div>
        `;

        document.getElementById(

            "partiuExpresso017"

        ).onclick = iniciarExpresso;

        document.getElementById(

            "sairExpresso017"

        ).onclick = sairExpresso;
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    function iniciarExpresso() {

        cancelAnimationFrame(animacao);

        Object.assign(ex, {

            estado: "jogando",

            pontos: 0,
            moedas: 0,
            distancia: 0,
            velocidade: 260,
            nivel: 1,

            pista: 1,
            pistaVisual: 1,

            pulo: 0,
            deslize: 0,

            ima: 0,
            dobro: 0,
            escudo: false,

            objetos: [],
            particulas: [],

            tempo: 0,
            proximo: 1.2,

            desviados: 0,

            aviso: "PARTIU!",
            tempoAviso: 1.5,

            ultimoTempo: performance.now(),

            creditado: false
        });

        menu.innerHTML = "";

        menu.style.display = "none";

        criarControles();

        iniciarAudio();

        animacao = requestAnimationFrame(loop);
    }

    // ========================================
    // CONTROLES
    // ========================================

    function comando(tipo) {

        if (

            !ex.ativo ||

            ex.estado !== "jogando"

        ) return;

        if (tipo === "esquerda") {

            ex.pista = Math.max(0, ex.pista - 1);
        }

        if (tipo === "direita") {

            ex.pista = Math.min(2, ex.pista + 1);
        }

        if (

            tipo === "pulo" &&

            ex.pulo <= 0 &&

            ex.deslize <= 0

        ) {

            ex.pulo = .85;

            if (audio) {

                tom(

                    220,

                    audio.currentTime,

                    .14, .07,

                    "sine", 440
                );
            }
        }

        if (

            tipo === "deslize" &&

            ex.pulo <= 0 &&

            ex.deslize <= 0

        ) {

            ex.deslize = .8;
        }
    }

    window.addEventListener("keydown", e => {

        if (

            !ex.ativo ||

            ex.estado !== "jogando"

        ) return;

        const mapa = {

            ArrowLeft: "esquerda",

            ArrowRight: "direita",

            ArrowUp: "pulo",

            Space: "pulo",

            ArrowDown: "deslize"
        };

        if (mapa[e.code]) {

            e.preventDefault();

            e.stopImmediatePropagation();

            if (!e.repeat) {

                comando(mapa[e.code]);
            }
        }

        if (e.code === "Escape") {

            e.preventDefault();

            e.stopImmediatePropagation();

            terminarExpresso("CORRIDA ENCERRADA");
        }

    }, true);

    function criarControles() {

        removerControles();

        controles = document.createElement("div");

        controles.className = "controlesExpresso017";

        [

            ["←", "esquerda"],

            ["↑", "pulo"],

            ["↓", "deslize"],

            ["→", "direita"]

        ].forEach(([seta, tipo]) => {

            const b = document.createElement("button");

            b.textContent = seta;

            b.setAttribute("aria-label", tipo);

            b.addEventListener("pointerdown", e => {

                e.preventDefault();

                e.stopPropagation();

                comando(tipo);
            });

            controles.appendChild(b);
        });

        container.appendChild(controles);
    }

    function removerControles() {

        if (controles) {

            controles.remove();

            controles = null;
        }
    }

    canvas.addEventListener("pointerdown", e => {

        if (

            !ex.ativo ||

            ex.estado !== "jogando"

        ) return;

        toque = {

            x: e.clientX,

            y: e.clientY,

            id: e.pointerId
        };

        try {

            canvas.setPointerCapture(e.pointerId);

        } catch (erro) {}
    });

    canvas.addEventListener("pointerup", e => {

        if (!toque || toque.id !== e.pointerId) return;

        const dx = e.clientX - toque.x;

        const dy = e.clientY - toque.y;

        toque = null;

        if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) {

            return;
        }

        if (Math.abs(dx) > Math.abs(dy)) {

            comando(dx < 0 ? "esquerda" : "direita");

        } else {

            comando(dy < 0 ? "pulo" : "deslize");
        }
    });

    canvas.addEventListener("pointercancel", () => {

        toque = null;
    });

    // ========================================
    // GERADOR DE OBSTACULOS
    // ========================================

    function aleatorio(a, b) {

        return a + Math.random() * (b - a);
    }

    function escolher(lista) {

        return lista[

            Math.floor(Math.random() * lista.length)
        ];
    }

    function criarObjeto(tipo, pista, z) {

        ex.objetos.push({

            tipo,
            pista,
            z,

            resolvido: false
        });
    }

    function criarGrupo() {

        const pistas = [0, 1, 2];

        const segura = escolher(pistas);

        const ocupadas = pistas.filter(

            p => p !== segura
        );

        const tipos = [

            "caixa",

            "mala",

            "robo",

            "arco"
        ];

        const quantidade =

            ex.nivel >= 3 && Math.random() < .55

                ? 2 : 1;

        for (let i = 0; i < quantidade; i++) {

            criarObjeto(

                escolher(tipos),

                ocupadas[i],

                DISTANCIA
            );
        }

        // Sempre existe uma pista livre.

        for (let i = 0; i < 4; i++) {

            criarObjeto(

                "moeda",

                segura,

                DISTANCIA - 100 + i * 55
            );
        }

        // Poderes ocasionais.

        if (ex.nivel >= 2 && Math.random() < .14) {

            criarObjeto(

                escolher(["ima", "escudo", "dobro"]),

                segura,

                DISTANCIA + 120
            );
        }
    }

    // ========================================
    // PONTUACAO E PODERES
    // ========================================

    function aviso(txt) {

        ex.aviso = txt;

        ex.tempoAviso = 1.6;
    }

    function adicionarPontos(valor) {

        ex.pontos += valor * (ex.dobro > 0 ? 2 : 1);
    }

    function coletar(o) {

        o.resolvido = true;

        switch (o.tipo) {

            case "moeda":

                ex.moedas++;

                adicionarPontos(25);

                if (audio) {

                    tom(

                        880,

                        audio.currentTime,

                        .09, .06,

                        "sine", 1320
                    );
                }

                break;

            case "ima":

                ex.ima = 10;

                aviso("IMA DE MOEDAS!");

                break;

            case "dobro":

                ex.dobro = 10;

                aviso("PONTOS EM DOBRO!");

                break;

            case "escudo":

                ex.escudo = true;

                aviso("ESCUDO ATIVADO!");

                break;
        }
    }

    function alturaPulo() {

        if (ex.pulo <= 0) return 0;

        const progresso = 1 - ex.pulo / .85;

        return Math.sin(progresso * Math.PI) * 105;
    }

    function colisao(o) {

        const mesmaPista =

            Math.abs(ex.pistaVisual - o.pista) < .46;

        const item = [

            "moeda", "ima", "dobro", "escudo"

        ].includes(o.tipo);

        if (item) {

            if (

                mesmaPista ||

                (o.tipo === "moeda" && ex.ima > 0)

            ) {

                coletar(o);

            } else {

                o.resolvido = true;
            }

            return;
        }

        if (!mesmaPista) {

            o.resolvido = true;

            ex.desviados++;

            adicionarPontos(30);

            return;
        }

        let evitou = false;

        if (

            o.tipo === "caixa" ||

            o.tipo === "mala"

        ) {

            evitou = alturaPulo() > 48;
        }

        if (o.tipo === "arco") {

            evitou = ex.deslize > 0;
        }

        if (evitou) {

            o.resolvido = true;

            ex.desviados++;

            adicionarPontos(60);

            aviso("BOA, CRIA!");

            return;
        }

        if (ex.escudo) {

            ex.escudo = false;

            o.resolvido = true;

            aviso("ESCUDO UTILIZADO!");

            return;
        }

        terminarExpresso("FIM DA CORRIDA!");
    }

    // ========================================
    // ATUALIZACAO
    // ========================================

    function atualizar(dt) {

        ex.tempo += dt;

        ex.distancia += ex.velocidade * dt;

        ex.nivel = 1 + Math.floor(ex.tempo / 18);

        ex.velocidade = Math.min(

            650,

            260 + (ex.nivel - 1) * 35
        );

        ex.pontos += dt *

            (ex.velocidade / 9) *

            (ex.dobro > 0 ? 2 : 1);

        ex.pistaVisual +=

            (ex.pista - ex.pistaVisual) *

            Math.min(1, dt * 14);

        ex.pulo = Math.max(0, ex.pulo - dt);

        ex.deslize = Math.max(0, ex.deslize - dt);

        ex.ima = Math.max(0, ex.ima - dt);

        ex.dobro = Math.max(0, ex.dobro - dt);

        ex.tempoAviso = Math.max(

            0, ex.tempoAviso - dt
        );

        ex.proximo -= dt;

        if (ex.proximo <= 0) {

            criarGrupo();

            ex.proximo = Math.max(

                .9,

                1.9 - ex.nivel * .065
            );
        }

        for (const o of ex.objetos) {

            if (o.resolvido) continue;

            const anterior = o.z;

            o.z -= ex.velocidade * dt;

            if (anterior > 0 && o.z <= 0) {

                colisao(o);

                if (ex.estado !== "jogando") return;
            }
        }

        ex.objetos = ex.objetos.filter(

            o => !o.resolvido && o.z > -100
        );
    }

    // ========================================
    // PERSPECTIVA
    // ========================================

    const horizonte = H * .24;

    const base = H * .84;

    function projetar(pista, z) {

        const progresso = Math.max(

            0,

            Math.min(1.1, 1 - z / DISTANCIA)
        );

        const escala = .12 + progresso * .88;

        return {

            x: W / 2 +

                (pista - 1) * W * .24 * escala,

            y: horizonte +

                (base - horizonte) *

                Math.pow(progresso, 1.65),

            escala
        };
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

    function texto(txt, x, y, tamanho, cor, alinhamento = "center") {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = alinhamento;

        ctx.fillStyle = cor;

        ctx.fillText(txt, x, y);
    }

    function poligono(pontos, cor) {

        ctx.fillStyle = cor;

        ctx.beginPath();

        pontos.forEach(([x, y], i) => {

            if (i === 0) ctx.moveTo(x, y);

            else ctx.lineTo(x, y);
        });

        ctx.closePath();

        ctx.fill();
    }

    // ========================================
    // CENARIOS ALTERNADOS
    // ========================================

    function desenharCenario() {

        const indice =

            Math.floor(ex.tempo / 25) % cenarios.length;

        const cena = cenarios[indice];

        r(0, 0, W, H, cena.ceu);

        // Edificacoes distantes.

        for (let i = 0; i < 18; i++) {

            const h = 35 + (i * 37 % 85);

            r(

                i * W / 17,

                horizonte - h,

                W / 19,

                h + 35,

                cena.parede
            );
        }

        // Paredes laterais.

        poligono([

            [0, 0],

            [W * .43, horizonte],

            [W * .43, horizonte + 50],

            [0, H]

        ], cena.parede);

        poligono([

            [W, 0],

            [W * .57, horizonte],

            [W * .57, horizonte + 50],

            [W, H]

        ], cena.parede);

        // Piso do circuito.

        poligono([

            [W * .43, horizonte],

            [W * .57, horizonte],

            [W, H],

            [0, H]

        ], cena.piso);

        // Divisorias das tres pistas.

        [-1, 1].forEach(lado => {

            poligono([

                [W / 2 + lado * 15, horizonte],

                [W / 2 + lado * 18, horizonte],

                [W / 2 + lado * W * .15 + 3, H],

                [W / 2 + lado * W * .15 - 3, H]

            ], "#d5e2e6");
        });

        // Movimento do piso.

        const deslocamento = ex.distancia % 140;

        for (let i = 0; i < 11; i++) {

            const z = i * 140 - deslocamento;

            if (z < 0 || z > DISTANCIA) continue;

            const p = projetar(1, z);

            r(

                W / 2 - W * .37 * p.escala,

                p.y,

                W * .74 * p.escala,

                2 + p.escala * 3,

                "#ffffff16"
            );
        }

        // Estruturas laterais animadas.

        const estruturas = [];

        for (let i = 0; i < 9; i++) {

            const z =

                i * 180 - ex.distancia % 180;

            if (z >= 0 && z <= DISTANCIA) {

                estruturas.push(z);
            }
        }

        estruturas.sort((a, b) => b - a);

        estruturas.forEach(z => {

            const p = projetar(1, z);

            const s = p.escala;

            [-1, 1].forEach(lado => {

                const x =

                    W / 2 + lado * W * .43 * s;

                r(

                    x - 10 * s,

                    p.y - 240 * s,

                    20 * s,

                    240 * s,

                    cena.detalhe
                );

                r(

                    x - 20 * s,

                    p.y - 240 * s,

                    40 * s,

                    10 * s,

                    "#e0edf1"
                );

                if (indice === 2) {

                    c(

                        x,

                        p.y - 180 * s,

                        5 * s,

                        "#9be8ff"
                    );

                } else {

                    r(

                        x - 30 * s,

                        p.y - 100 * s,

                        60 * s,

                        40 * s,

                        "#506d80"
                    );

                    r(

                        x - 25 * s,

                        p.y - 95 * s,

                        50 * s,

                        30 * s,

                        "#b4d3df"
                    );
                }
            });
        });

        // Placa da estacao.

        r(W * .31, 78, W * .38, 34, "#20384e");

        texto(

            cena.nome,

            W / 2, 100,

            17, "#ffffff"
        );

        // Aviso de mudanca de ambiente.

        if (ex.tempo % 25 < 2.5) {

            texto(

                "PROXIMA PARADA",

                W / 2, 135,

                16, "#f6d46e"
            );
        }
    }

    // ========================================
    // OBJETOS E OBSTACULOS
    // ========================================

    function desenharObjeto(o) {

        const p = projetar(o.pista, o.z);

        ctx.save();

        ctx.translate(p.x, p.y);

        ctx.scale(p.escala, p.escala);

        switch (o.tipo) {

            case "caixa":

                r(-42, -64, 84, 64, "#805c35");

                r(-37, -59, 74, 54, "#c89a5d");

                r(-42, -50, 84, 7, "#8b643b");

                r(-42, -17, 84, 7, "#8b643b");

                poligono([

                    [-37, -59],

                    [-27, -59],

                    [37, -5],

                    [27, -5]

                ], "#956b3c");

                break;

            case "mala":

                r(-34, -58, 68, 58, "#b75e4e");

                r(-12, -69, 24, 12, "#45454d");

                r(-8, -65, 16, 8, "#77818b");

                r(-22, -58, 7, 58, "#d9bca0");

                r(15, -58, 7, 58, "#d9bca0");

                c(-22, 0, 5, "#292b33");

                c(22, 0, 5, "#292b33");

                break;

            case "robo":

                r(-37, -125, 74, 125, "#3f586d");

                r(-31, -119, 62, 40, "#7799af");

                r(-22, -106, 15, 10, "#a5f3df");

                r(7, -106, 15, 10, "#a5f3df");

                r(-28, -70, 56, 55, "#5c778d");

                c(0, -42, 14, "#273f54");

                c(0, -42, 7, "#edc765");

                r(-47, -73, 10, 45, "#738b9b");

                r(37, -73, 10, 45, "#738b9b");

                break;

            case "arco":

                r(-48, -140, 12, 140, "#758b9c");

                r(36, -140, 12, 140, "#758b9c");

                r(-48, -140, 96, 55, "#d5a448");

                r(-44, -136, 88, 47, "#30495c");

                texto("↓", 0, -99, 40, "#ffdc71");

                break;

            case "moeda":

                const giro =

                    .35 + Math.abs(

                        Math.sin(ex.tempo * 7 + o.z * .01)

                    ) * .65;

                ctx.save();

                ctx.translate(0, -30);

                ctx.scale(giro, 1);

                c(0, 0, 19, "#c18e25");

                c(0, 0, 15, "#ffdb61");

                texto("R$", 0, 5, 12, "#986b20");

                ctx.restore();

                break;

            case "ima":

            case "dobro":

            case "escudo":

                const cor =

                    o.tipo === "ima" ? "#ed7d9a" :

                    o.tipo === "dobro" ? "#ffdb61" :

                    "#78d7f2";

                ctx.globalAlpha = .25;

                c(0, -38, 37, cor);

                ctx.globalAlpha = 1;

                c(0, -38, 25, cor);

                texto(

                    o.tipo === "ima" ? "U" :

                    o.tipo === "dobro" ? "2X" :

                    "S",

                    0, -30, 25, "#203346"
                );

                break;
        }

        ctx.restore();
    }

    // ========================================
    // PERSONAGEM PRINCIPAL
    // ========================================

    function desenharJogador() {

        const p = projetar(ex.pistaVisual, 0);

        const altura = alturaPulo();

        const deslizando = ex.deslize > 0;

        const passo = Math.sin(

            ex.tempo * (10 + ex.nivel)

        ) * 9;

        ctx.save();

        ctx.translate(p.x, p.y);

        // Sombra.

        ctx.fillStyle = "#17232b55";

        ctx.beginPath();

        ctx.ellipse(

            0, 4, 32, 8,

            0, 0, Math.PI * 2
        );

        ctx.fill();

        ctx.translate(0, -altura);

        if (deslizando) {

            ctx.scale(1.15, .52);
        }

        // Efeito de escudo.

        if (ex.escudo) {

            ctx.strokeStyle = "#78dfff";

            ctx.lineWidth = 3;

            ctx.beginPath();

            ctx.ellipse(

                0, -65, 45, 75,

                0, 0, Math.PI * 2
            );

            ctx.stroke();
        }

        const modelo =

            modelos082[perfil082.modelo] ||

            modelos082[0];

        const roupa =

            roupas082[perfil082.roupa] ||

            roupas082[0];

        const pele = modelo.pele || "#b9825b";

        const camisa = roupa.principal || "#397ca8";

        // Pernas animadas.

        r(-18, -42, 15, 32 + passo, "#33445c");

        r(3, -42, 15, 32 - passo, "#33445c");

        r(-22, -10 + passo, 20, 10, "#22252d");

        r(3, -10 - passo, 20, 10, "#22252d");

        r(-22, -2 + passo, 20, 2, "#e0e0e0");

        r(3, -2 - passo, 20, 2, "#e0e0e0");

        // Camiseta.

        r(-25, -89, 50, 48, camisa);

        r(-21, -85, 42, 6, roupa.secundaria || "#eee");

        // Bracos.

        r(-36, -82 + passo, 11, 30, pele);

        r(25, -82 - passo, 11, 30, pele);

        // Cabeca vista de costas.

        r(-18, -122, 36, 34, pele);

        const cabelo =

            perfil082.cabelo === "platinado"

                ? "#e2e1db"

                : "#29262b";

        r(-20, -127, 40, 20, cabelo);

        r(-18, -111, 36, 12, cabelo);

        // Bone dos uniformes.

        if (

            perfil082.roupa === roupaMetro ||

            perfil082.roupa === roupaMaquinista

        ) {

            r(-22, -132, 44, 12, camisa);

            r(-22, -123, 44, 4, "#e2bb54");
        }

        // Efeito do ima.

        if (ex.ima > 0) {

            ctx.strokeStyle = "#ef83a8";

            ctx.lineWidth = 2;

            ctx.globalAlpha = .6;

            ctx.beginPath();

            ctx.arc(

                0, -65,

                55 + Math.sin(ex.tempo * 5) * 7,

                0, Math.PI * 2
            );

            ctx.stroke();

            ctx.globalAlpha = 1;
        }

        ctx.restore();
    }

    // ========================================
    // HUD
    // ========================================

    function desenharHUD() {

        r(0, 0, W, 66, "#142738ee");

        texto(

            "EXPRESSO CARIOCA",

            18, 26, 21,

            "#d7ecfa", "left"
        );

        texto(

            Math.floor(ex.pontos) + " PTS",

            W - 18, 26, 22,

            "#ffffff", "right"
        );

        texto(

            "R$ " + ex.moedas,

            18, 51, 16,

            "#ffdc71", "left"
        );

        texto(

            "NIVEL " + ex.nivel,

            W / 2, 26, 17,

            "#9de5c2"
        );

        texto(

            "VIDA: 1",

            W - 18, 51, 15,

            "#ff9eae", "right"
        );

        texto(

            Math.floor(ex.distancia / 20) + " M",

            W / 2, 51, 15,

            "#d1e0eb"
        );

        let x = 15;

        [

            [ex.ima > 0, "IMA " + Math.ceil(ex.ima) + "s"],

            [ex.dobro > 0, "2X " + Math.ceil(ex.dobro) + "s"],

            [ex.escudo, "ESCUDO"]

        ].forEach(([ativo, nome]) => {

            if (!ativo) return;

            r(x, 77, 120, 25, "#203d54");

            texto(nome, x + 60, 94, 13, "#b4f3ff");

            x += 128;
        });

        if (ex.tempoAviso > 0) {

            texto(

                ex.aviso,

                W / 2,

                H * .32,

                26,

                "#ffdc71"
            );
        }
    }

    // ========================================
    // DESENHAR E LOOP
    // ========================================

    function desenhar() {

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        desenharCenario();

        const objetos = ex.objetos.slice().sort(

            (a, b) => b.z - a.z
        );

        objetos.forEach(o => {

            if (!o.resolvido) {

                desenharObjeto(o);
            }
        });

        desenharJogador();

        desenharHUD();

        ctx.restore();
    }

    function loop(agora) {

        if (

            !ex.ativo ||

            ex.estado !== "jogando"

        ) return;

        const dt = Math.max(

            0,

            Math.min(.05, (agora - ex.ultimoTempo) / 1000)
        );

        ex.ultimoTempo = agora;

        if (!document.hidden) {

            atualizar(dt);

            if (ex.estado !== "jogando") return;

            tocarMusica();

            desenhar();
        }

        animacao = requestAnimationFrame(loop);
    }

    const drawAnterior = draw;

    draw = function (...args) {

        if (ex.ativo) {

            if (ex.estado === "jogando") {

                desenhar();
            }

            return;
        }

        return drawAnterior(...args);
    };

    // ========================================
    // RESULTADO
    // ========================================

    function terminarExpresso(motivo) {

        if (ex.estado !== "jogando") return;

        ex.estado = "resultado";

        cancelAnimationFrame(animacao);

        pararAudio();

        removerControles();

        ex.pontos = Math.floor(ex.pontos);

        const novoRecorde =

            ex.pontos > ex.recorde;

        let novas = [];

        if (!ex.creditado && !ex.teste) {

            ex.creditado = true;

            if (ex.origem === "aventura") {

                coins += ex.moedas;

                updateHUD();

            } else {

                dadosArcade011.moedas += ex.moedas;
            }

            registrarRanking011("expresso", {

                nome: perfil082.nome || "Cria",

                pontos: ex.pontos,

                moedas: ex.moedas,

                obstaculos: ex.desviados
            });

            novas = liberarRecompensas();

            salvarArcade011();
        }

        ex.recorde = Math.max(

            ex.recorde, ex.pontos
        );

        const medalha =

            ex.pontos >= META_OURO ? "🥇 OURO" :

            ex.pontos >= META_PRATA ? "🥈 PRATA" :

            "🥉 BRONZE";

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="painel083">

                <h1 style="color:#82c8ed">
                    FIM DO EXPRESSO!
                </h1>

                <p>${motivo}</p>

                <h2>${medalha}</h2>

                <h1>${ex.pontos} PTS</h1>

                <p>
                    DISTANCIA:
                    ${Math.floor(ex.distancia / 20)} M
                </p>

                <p>
                    OBSTACULOS: ${ex.desviados}
                </p>

                <p>
                    NIVEL: ${ex.nivel}
                </p>

                <p>
                    MOEDAS: R$ ${ex.moedas}
                </p>

                ${novoRecorde && !ex.teste ? `

                    <h3 style="color:#91e6b7">
                        NOVO RECORDE!
                    </h3>

                ` : ""}

                ${novas.map(nome => `

                    <h3 style="color:#ffdb72">
                        DESBLOQUEADO: ${nome}
                    </h3>

                `).join("")}

                ${ex.teste ? `

                    <p>MODO TESTE - SEM RECOMPENSAS</p>

                ` : ""}

                ${ex.origem === "arcade" ? `

                    <button id="repetirExpresso017">
                        JOGAR NOVAMENTE
                    </button>

                ` : ""}

                <button id="voltarExpresso017">

                    ${ex.origem === "arcade"

                        ? "VOLTAR AO ARCADE"

                        : "VOLTAR A AVENTURA"}

                </button>

            </div>
        `;

        const repetir = document.getElementById(

            "repetirExpresso017"
        );

        if (repetir) {

            repetir.onclick = iniciarExpresso;
        }

        document.getElementById(

            "voltarExpresso017"

        ).onclick = sairExpresso;
    }

    // ========================================
    // SAIR
    // ========================================

    function sairExpresso() {

        cancelAnimationFrame(animacao);

        pararAudio();

        removerControles();

        ex.ativo = false;

        ex.estado = "inicio";

        toque = null;

        container.classList.remove("expresso017");

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        if (ex.origem === "arcade") {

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

            (manilha.fase === 9 || faseTrilhos017)

        ) {

            abrirExpresso(manilha);

            return;
        }

        return abrirAnterior(manilha);
    };

    // ========================================
    // INTEGRACAO COM ARCADE
    // ========================================

    const jogarAnterior = jogarArcade011;

    jogarArcade011 = function (id) {

        if (id !== "expresso") {

            return jogarAnterior(id);
        }

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirExpresso(null);
    };

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id) {

        rankingAnterior(id);

        if (id !== "expresso") return;

        menu.querySelectorAll("th").forEach(th => {

            if (th.textContent.trim() === "PASSAGENS") {

                th.textContent = "OBSTACULOS";
            }
        });
    };

    const arcadeAnterior = abrirArcade011;

    abrirArcade011 = function (...args) {

        arcadeAnterior(...args);

        menu.querySelectorAll(

            ".cartaoArcade011"

        ).forEach(cartao => {

            const titulo = cartao.querySelector("h3");

            if (

                !titulo ||

                titulo.textContent.trim() !== "Expresso Carioca"

            ) return;

            const recorde =

                obterRanking011("expresso")[0]?.pontos || 0;

            const medalha =

                recorde >= META_OURO ? "🥇 OURO" :

                recorde >= META_PRATA ? "🥈 PRATA" :

                "🥉 BRONZE";

            const p = document.createElement("p");

            p.style.color = "#ffdb72";

            p.textContent = medalha;

            titulo.after(p);
        });
    };

    // ========================================
    // UNIFORMES NA AVENTURA
    // ========================================

    const criaAnterior = desenharCria082;

    desenharCria082 = function (g, ...args) {

        criaAnterior(g, ...args);

        if (

            perfil082.roupa !== roupaMetro &&

            perfil082.roupa !== roupaMaquinista

        ) return;

        g.save();

        g.fillStyle =

            perfil082.roupa === roupaMetro

                ? "#397ca8"

                : "#29465e";

        g.fillRect(-15, -79, 30, 10);

        g.fillRect(-3, -71, 21, 4);

        g.fillStyle = "#e1b64c";

        g.fillRect(-15, -72, 30, 3);

        g.fillRect(6, -37, 6, 5);

        g.restore();
    };

    // ========================================
    // PAUSA AO TROCAR DE ABA
    // ========================================

    document.addEventListener("visibilitychange", () => {

        if (!ex.ativo || ex.estado !== "jogando") return;

        ex.ultimoTempo = performance.now();

        if (!audio) return;

        if (document.hidden) {

            audio.suspend().catch(() => {});

        } else {

            audio.resume().catch(() => {});
        }
    });

    // ========================================
    // ATALHO DE TESTE
    // F10 DENTRO DOS TRILHOS
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "F10" &&

            !e.repeat &&

            running &&

            modoTeste083 &&

            faseTrilhos017 &&

            !ex.ativo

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

        #game-container.expresso017 #hud,

        #game-container.expresso017 #controls,

        #game-container.expresso017 #message,

        #game-container.expresso017 #botaoPausa083 {

            visibility: hidden !important;
        }

        #game-container.expresso017 canvas {

            touch-action: none;

            filter: none !important;
        }

        .controlesExpresso017 {

            position: absolute;

            bottom: 2%;

            left: 24%;

            right: 24%;

            display: grid;

            grid-template-columns: repeat(4, 1fr);

            gap: 8px;

            z-index: 30;

            touch-action: none;
        }

        .controlesExpresso017 button {

            background: #203d54dd;

            color: #ffffff;

            border: 2px solid #a2cde5;

            border-radius: 8px;

            font-size: clamp(18px, 3vw, 30px);

            font-weight: bold;

            min-height: 38px;

            padding: 4px;

            cursor: pointer;

            touch-action: none;

            user-select: none;
        }

        .controlesExpresso017 button:active {

            background: #5999bc;

            transform: scale(.94);
        }

        #game-container.expresso017 #menu {

            overflow-y: auto;
        }

        #game-container.expresso017 .painel083 {

            max-height: 95%;

            overflow-y: auto;
        }
    `;

    document.head.appendChild(estilo);

    console.log(

        "SUPER CRIA 0.17.2 - EXPRESSO CARIOCA OK!"
    );

})();
