
// ============================================
// SUPER CRIA - ABERTURA OFICIAL
// ============================================

(function () {

    const tela = document.getElementById(
        "aberturaSC"
    );

    const cv = document.getElementById(
        "canvasAberturaSC"
    );

    const g = cv.getContext("2d");

    const largura = 960;
    const altura = 540;

    const titulo = document.getElementById(
        "tituloAberturaSC"
    );

    const apresentacao = document.getElementById(
        "apresentacaoSC"
    );

    const local = document.getElementById(
        "localAberturaSC"
    );

    const jogar = document.getElementById(
        "jogarAberturaSC"
    );

    const pular = document.getElementById(
        "pularAberturaSC"
    );

    const botaoSom = document.getElementById(
        "somAberturaSC"
    );

    const progresso = document.querySelector(
        "#progressoAberturaSC div"
    );

    let ativa = true;
    let finalizada = false;
    let inicio = performance.now();
    let animacao = 0;

    let audioIntro = null;
    let musicaAtiva = false;
    let intervaloMusica = null;
    let passoMusica = 0;

    // ========================================
    // FUNCOES DE DESENHO
    // ========================================

    function ret(x, y, w, h, cor) {

        g.fillStyle = cor;

        g.fillRect(
            Math.round(x),
            Math.round(y),
            Math.round(w),
            Math.round(h)
        );
    }

    function circulo(x, y, r, cor) {

        g.fillStyle = cor;

        g.beginPath();

        g.arc(
            x, y, r,
            0, Math.PI * 2
        );

        g.fill();
    }

    function poligono(pontos, cor) {

        g.fillStyle = cor;

        g.beginPath();

        pontos.forEach((p, i) => {

            if (i === 0) {

                g.moveTo(p[0], p[1]);

            } else {

                g.lineTo(p[0], p[1]);
            }
        });

        g.closePath();

        g.fill();
    }

    function aleatorio(n) {

        const v =
            Math.sin(n * 127.1 + 311.7) *
            43758.5453;

        return v - Math.floor(v);
    }

    function ceu(cor1, cor2) {

        const gradiente =
            g.createLinearGradient(
                0, 0, 0, altura
            );

        gradiente.addColorStop(0, cor1);

        gradiente.addColorStop(1, cor2);

        g.fillStyle = gradiente;

        g.fillRect(
            0, 0,
            largura, altura
        );
    }

    function nuvem(x, y, escala = 1) {

        g.save();

        g.translate(x, y);

        g.scale(escala, escala);

        ret(0, 20, 125, 22, "#fff5dc");
        ret(15, 7, 45, 30, "#fff5dc");
        ret(48, 0, 45, 40, "#fff5dc");
        ret(85, 12, 27, 25, "#fff5dc");

        g.restore();
    }

    function montanhas(t, cor1, cor2) {

        const d = Math.sin(t / 8) * 25;

        poligono([
            [0, 350],
            [0, 220],
            [100, 140],
            [210, 235],
            [350, 95],
            [480, 245],
            [610, 165],
            [720, 240],
            [850, 120],
            [960, 220],
            [960, 540],
            [0, 540]
        ], cor1);

        poligono([
            [0, 350],
            [0, 300],
            [140 + d, 240],
            [260, 330],
            [410, 235],
            [580, 330],
            [730, 245],
            [960, 310],
            [960, 540],
            [0, 540]
        ], cor2);
    }

    function cristo(x, y, escala) {

        g.save();

        g.translate(x, y);

        g.scale(escala, escala);

        ret(-13, 0, 26, 12, "#8b9994");
        ret(-7, -47, 14, 48, "#e3e3d6");
        ret(-36, -42, 72, 9, "#e3e3d6");
        ret(-5, -60, 10, 14, "#e3e3d6");

        g.restore();
    }

    function casa(x, y, w, h, n) {

        const cores = [
            "#ca9674",
            "#c2b58e",
            "#b96e55",
            "#8ca9ae",
            "#d3b17c",
            "#a5ae91"
        ];

        ret(
            x, y, w, h,
            cores[n % cores.length]
        );

        ret(
            x - 3, y - 7,
            w + 6, 9,
            "#80503f"
        );

        ret(
            x + 8, y + 14,
            16, 20,
            "#3d5962"
        );

        ret(
            x + w - 25,
            y + 14,
            16, 20,
            "#3d5962"
        );

        ret(
            x + w / 2 - 10,
            y + h - 30,
            20, 30,
            "#685347"
        );
    }

    function predio(x, y, w, h, cor) {

        ret(x, y, w, h, cor);

        for (
            let yy = y + 12;
            yy < y + h - 15;
            yy += 25
        ) {

            for (
                let xx = x + 9;
                xx < x + w - 12;
                xx += 22
            ) {

                ret(
                    xx, yy,
                    12, 14,
                    "#456573"
                );
            }
        }
    }

    function pipa(x, y, t, cor) {

        g.save();

        g.translate(x, y);

        g.rotate(
            Math.sin(t * 2) * 0.2
        );

        poligono([
            [0, -20],
            [17, 0],
            [0, 22],
            [-17, 0]
        ], cor);

        poligono([
            [0, -20],
            [0, 22],
            [-17, 0]
        ], "#ffdb52");

        g.strokeStyle = "#f5ecd4";

        g.lineWidth = 2;

        g.beginPath();

        g.moveTo(0, 22);

        for (let i = 0; i < 8; i++) {

            g.lineTo(
                Math.sin(i + t * 3) * 12,
                22 + i * 8
            );
        }

        g.stroke();

        g.restore();
    }

    function palmeira(x, y, escala) {

        g.save();

        g.translate(x, y);

        g.scale(escala, escala);

        ret(-7, -120, 14, 120, "#96704b");

        for (let i = 0; i < 5; i++) {

            ret(
                -7,
                -i * 23,
                14, 4,
                "#76563c"
            );
        }

        poligono([
            [0, -125],
            [-65, -135],
            [-45, -105],
            [0, -115]
        ], "#347854");

        poligono([
            [0, -125],
            [65, -135],
            [45, -105],
            [0, -115]
        ], "#438a58");

        poligono([
            [0, -125],
            [-45, -165],
            [-15, -155],
            [0, -115]
        ], "#4c9660");

        poligono([
            [0, -125],
            [45, -165],
            [15, -155],
            [0, -115]
        ], "#3c8251");

        g.restore();
    }

    // ========================================
    // PERSONAGEM DA INTRODUCAO
    // ========================================

    function cria(x, y, t, pulando = false) {

        const passada = pulando
            ? 8
            : Math.sin(t * 19) * 10;

        g.save();

        g.translate(x, y);

        g.scale(1.65, 1.65);

        // Sombra

        g.fillStyle = "#00000033";

        g.beginPath();

        g.ellipse(
            0, 4,
            23, 6,
            0, 0, Math.PI * 2
        );

        g.fill();

        // Cabeca

        ret(-11, -66, 22, 21, "#b98158");
        ret(-13, -70, 26, 9, "#302922");
        ret(-13, -64, 5, 10, "#302922");

        ret(5, -57, 4, 4, "#20282c");

        // Camisa

        ret(-13, -45, 26, 26, "#e9b839");
        ret(-13, -35, 26, 7, "#225d80");

        // Bracos

        ret(
            -20,
            -42 + passada / 2,
            7, 22,
            "#b98158"
        );

        ret(
            13,
            -42 - passada / 2,
            7, 22,
            "#b98158"
        );

        // Bermuda

        ret(-12, -19, 24, 11, "#334c62");

        // Pernas

        ret(
            -11,
            -8,
            9,
            10 + passada / 3,
            "#b98158"
        );

        ret(
            3,
            -8,
            9,
            10 - passada / 3,
            "#b98158"
        );

        // Chinelos

        ret(
            -13 + passada,
            0,
            15, 5,
            "#26333c"
        );

        ret(
            1 - passada,
            0,
            15, 5,
            "#26333c"
        );

        g.restore();
    }

    function moeda(x, y, t) {

        g.save();

        g.translate(x, y);

        g.scale(
            0.35 +
            Math.abs(Math.sin(t * 5)) * 0.65,
            1
        );

        circulo(0, 0, 13, "#c38c25");

        circulo(0, 0, 10, "#ffda50");

        g.fillStyle = "#b17a19";

        g.font = "bold 15px monospace";

        g.textAlign = "center";

        g.fillText("$", 0, 5);

        g.restore();
    }

    // ========================================
    // CENA 1 - COMUNIDADE
    // ========================================

    function comunidade(t) {

        ceu("#519dca", "#f4cf8d");

        circulo(
            740,
            160 - t * 12,
            75,
            "#ffe8a3"
        );

        nuvem(100 + t * 8, 70, 1.1);

        nuvem(570 + t * 5, 55, 0.8);

        montanhas(
            t,
            "#71968b",
            "#4c7e6e"
        );

        cristo(350, 112, 0.75);

        for (let i = 0; i < 18; i++) {

            const x = i * 58;

            const y =
                280 +
                aleatorio(i + 12) * 100;

            casa(
                x, y,
                55, 110,
                i
            );
        }

        pipa(
            150 + Math.sin(t) * 35,
            110,
            t,
            "#dc5650"
        );

        pipa(
            810,
            70 + Math.sin(t * 2) * 18,
            t + 2,
            "#3e8dbb"
        );

        ret(0, 455, 960, 85, "#9e7651");

        ret(0, 455, 960, 8, "#d2ac7c");

        for (let i = 0; i < 4; i++) {

            moeda(
                450 + i * 80,
                395,
                t + i
            );
        }

        const x = 100 + t * 125;

        const salto =
            Math.abs(Math.sin(t * 2.8)) * 65;

        cria(
            x,
            450 - salto,
            t,
            salto > 25
        );
    }

    // ========================================
    // CENA 2 - BARBEARIA
    // ========================================

    function barbearia(t) {

        ret(0, 0, 960, 540, "#d8c7a6");

        ret(0, 0, 960, 65, "#2d4555");

        for (let i = 0; i < 5; i++) {

            const x = 30 + i * 195;

            ret(
                x, 105,
                155, 200,
                "#655043"
            );

            ret(
                x + 9, 114,
                137, 182,
                "#a9c9d3"
            );

            poligono([
                [x + 15, 115],
                [x + 45, 115],
                [x + 140, 235],
                [x + 140, 270]
            ], "#cde0e5");

            ret(
                x - 8, 315,
                170, 20,
                "#74543f"
            );

            ret(
                x + 40, 360,
                75, 80,
                "#8d3e3d"
            );

            ret(
                x + 30, 425,
                95, 15,
                "#453d39"
            );
        }

        ret(0, 465, 960, 75, "#9a8d79");

        for (let i = 0; i < 12; i++) {

            ret(
                i * 80,
                465,
                40, 75,
                "#b7aa94"
            );
        }

        g.fillStyle = "#fff1d2";

        g.font = "bold 34px monospace";

        g.textAlign = "center";

        g.fillText(
            "NA REGUA BARBEARIA",
            480, 44
        );

        cria(
            120 + t * 250,
            460,
            t
        );
    }

    // ========================================
    // CENA 3 - AVENIDA BRASIL
    // ========================================

    function avenida(t) {

        ceu("#7ab5d3", "#d9e4d5");

        montanhas(
            t,
            "#7b9c8b",
            "#60866d"
        );

        for (let i = 0; i < 12; i++) {

            const h =
                65 + aleatorio(i + 55) * 120;

            predio(
                i * 85,
                340 - h,
                75, h,
                "#b8b9ae"
            );
        }

        ret(0, 340, 960, 200, "#525a5d");

        ret(0, 340, 960, 10, "#d6d4c4");

        for (let i = -1; i < 10; i++) {

            ret(
                i * 130 - (t * 190) % 130,
                440,
                70, 7,
                "#eee7d6"
            );
        }

        // BRT

        const bx = 580 - t * 130;

        ret(bx, 330, 330, 105, "#e3e4df");

        ret(bx, 330, 330, 18, "#2677a5");

        ret(bx, 405, 330, 30, "#287cae");

        for (let i = 0; i < 5; i++) {

            ret(
                bx + 15 + i * 62,
                350,
                50, 43,
                "#35586c"
            );
        }

        circulo(
            bx + 60, 437,
            24, "#252d32"
        );

        circulo(
            bx + 270, 437,
            24, "#252d32"
        );

        circulo(
            bx + 60, 437,
            10, "#929d9f"
        );

        circulo(
            bx + 270, 437,
            10, "#929d9f"
        );

        g.fillStyle = "#ffffff";

        g.font = "bold 20px monospace";

        g.fillText(
            "BRT RIO",
            bx + 120, 427
        );

        cria(
            100 + t * 170,
            320 - Math.abs(
                Math.sin(t * 2.5)
            ) * 50,
            t,
            true
        );
    }

    // ========================================
    // CENA 4 - COPACABANA
    // ========================================

    function copacabana(t) {

        ceu("#6bb8de", "#d3e8e6");

        circulo(760, 105, 52, "#fff1ba");

        nuvem(90, 70, 1.1);

        montanhas(
            t,
            "#719c93",
            "#4d857b"
        );

        ret(0, 275, 960, 150, "#319eb8");

        for (let i = 0; i < 10; i++) {

            const y = 285 + i * 14;

            for (let j = 0; j < 8; j++) {

                ret(
                    j * 140 +
                    Math.sin(t + i) * 30,
                    y,
                    65, 3,
                    "#8ed6d9"
                );
            }
        }

        ret(0, 420, 960, 120, "#e7cc94");

        ret(0, 415, 960, 7, "#f5ead0");

        palmeira(80, 440, 1.1);

        palmeira(875, 440, 0.95);

        // Guarda-sol

        for (let i = 0; i < 3; i++) {

            const x = 260 + i * 200;

            ret(x, 365, 5, 75, "#a58c69");

            poligono([
                [x - 65, 365],
                [x, 320],
                [x + 65, 365]
            ], i % 2
                ? "#3d8dbb"
                : "#d85a4e"
            );

            poligono([
                [x - 25, 365],
                [x, 320],
                [x + 25, 365]
            ], "#fff0cf");
        }

        cria(
            130 + t * 270,
            485 -
            Math.abs(
                Math.sin(t * 3)
            ) * 40,
            t,
            true
        );
    }

    // ========================================
    // CENA 5 - MARACANA
    // ========================================

    function maracana(t) {

        ceu("#75a6c5", "#d6d9cb");

        poligono([
            [0, 80],
            [170, 20],
            [790, 20],
            [960, 80],
            [960, 125],
            [0, 125]
        ], "#e1e2da");

        ret(0, 125, 960, 200, "#48535a");

        const cores = [
            "#e5ded0",
            "#bd4943",
            "#c5b153",
            "#477d9d",
            "#303c44"
        ];

        for (let linha = 0; linha < 9; linha++) {

            for (let i = 0; i < 80; i++) {

                const n = linha * 80 + i;

                const x = i * 12;

                const y =
                    130 + linha * 21 -
                    Math.abs(
                        Math.sin(t * 5 + n)
                    ) * 4;

                ret(
                    x + 3, y,
                    6, 6,
                    "#b99172"
                );

                ret(
                    x + 1, y + 6,
                    10, 10,
                    cores[n % cores.length]
                );
            }
        }

        ret(0, 325, 960, 215, "#4b914e");

        for (let i = 0; i < 5; i++) {

            ret(
                0, 325 + i * 45,
                960, 22,
                "#60a55b"
            );
        }

        // Gol

        ret(630, 295, 240, 140, "#2b6345");

        g.strokeStyle = "#d8e5d9";

        g.lineWidth = 1;

        for (let x = 630; x <= 870; x += 20) {

            g.beginPath();

            g.moveTo(x, 295);

            g.lineTo(x, 435);

            g.stroke();
        }

        for (let y = 295; y <= 435; y += 20) {

            g.beginPath();

            g.moveTo(630, y);

            g.lineTo(870, y);

            g.stroke();
        }

        ret(625, 290, 250, 8, "#fff");
        ret(625, 290, 8, 150, "#fff");
        ret(867, 290, 8, 150, "#fff");

        cria(
            160 + t * 180,
            465,
            t
        );

        const bolaX = 430 + t * 150;

        const bolaY =
            440 - Math.sin(
                Math.min(1, t / 1.5) *
                Math.PI
            ) * 100;

        circulo(
            bolaX, bolaY,
            13, "#f4f3e9"
        );

        circulo(
            bolaX, bolaY,
            5, "#303a40"
        );
    }

    // ========================================
    // CENA FINAL - RIO DE JANEIRO
    // ========================================

    function cenaFinal(t) {

        ceu("#367eae", "#f4bd76");

        circulo(
            770, 190,
            105, "#ffe2a0"
        );

        nuvem(
            120 + Math.sin(t / 5) * 30,
            75, 1
        );

        montanhas(
            t,
            "#688f88",
            "#3d7468"
        );

        cristo(350, 110, 1.1);

        ret(0, 355, 960, 185, "#388fa9");

        for (let i = 0; i < 12; i++) {

            ret(
                i * 90 +
                Math.sin(t + i) * 15,
                385 + (i % 3) * 30,
                55, 3,
                "#a1d4d6"
            );
        }

        for (let i = 0; i < 7; i++) {

            const h =
                60 + aleatorio(i + 20) * 70;

            casa(
                i * 58,
                540 - h,
                55, h,
                i
            );
        }

        palmeira(910, 540, 1.4);

        pipa(
            130 + Math.sin(t) * 20,
            145,
            t,
            "#e35e4c"
        );

        pipa(
            830,
            80 + Math.sin(t) * 15,
            t + 1,
            "#4dba86"
        );
    }

    // ========================================
    // TRILHA SONORA ORIGINAL
    // ========================================

    const melodia = [
        72, 76, 79, 76,
        74, 77, 81, 77,
        76, 79, 84, 79,
        74, 77, 79, 71
    ];

    const baixo = [
        48, 48, 48, 48,
        50, 50, 50, 50,
        52, 52, 52, 52,
        55, 55, 55, 55
    ];

    function nota(
        midi,
        duracao,
        volume,
        tipo = "triangle"
    ) {

        if (!audioIntro) return;

        const agora =
            audioIntro.currentTime;

        const osc =
            audioIntro.createOscillator();

        const gain =
            audioIntro.createGain();

        osc.type = tipo;

        osc.frequency.value =
            440 * Math.pow(
                2,
                (midi - 69) / 12
            );

        gain.gain.setValueAtTime(
            0.001,
            agora
        );

        gain.gain.exponentialRampToValueAtTime(
            volume,
            agora + 0.015
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            agora + duracao
        );

        osc.connect(gain);

        gain.connect(
            audioIntro.destination
        );

        osc.start(agora);

        osc.stop(
            agora + duracao + 0.03
        );
    }

    async function ativarMusica() {

        if (!ativa || musicaAtiva) return;

        try {

            const AudioContextSC =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContextSC) return;

            if (!audioIntro) {

                audioIntro =
                    new AudioContextSC();
            }

            await audioIntro.resume();

            if (!ativa || musicaAtiva) return;

            musicaAtiva = true;

            botaoSom.textContent =
                "♫ DESATIVAR SOM";

            intervaloMusica = setInterval(() => {

                if (
                    !ativa ||
                    !musicaAtiva ||
                    document.hidden
                ) return;

                const i =
                    passoMusica % melodia.length;

                nota(
                    melodia[i],
                    0.17,
                    0.055
                );

                if (i % 2 === 0) {

                    nota(
                        baixo[i],
                        0.24,
                        0.045,
                        "sine"
                    );
                }

                if (i % 4 === 0) {

                    nota(
                        30,
                        0.12,
                        0.08,
                        "sine"
                    );
                }

                passoMusica++;

            }, 185);

        } catch (erro) {

            console.warn(
                "Audio da abertura indisponivel.",
                erro
            );
        }
    }

    function pararMusica() {

        musicaAtiva = false;

        clearInterval(intervaloMusica);

        intervaloMusica = null;

        botaoSom.textContent =
            "♫ ATIVAR SOM";

        if (audioIntro) {

            audioIntro.suspend().catch(
                () => {}
            );
        }
    }

    botaoSom.addEventListener(
        "click",
        () => {

            if (musicaAtiva) {

                pararMusica();

            } else {

                ativarMusica();
            }
        }
    );

    // ========================================
    // REVELAR TITULO
    // ========================================

    function revelarTitulo() {

        if (finalizada) return;

        finalizada = true;

        apresentacao.classList.add(
            "ocultarSC"
        );

        titulo.classList.add(
            "revelarSC"
        );

        jogar.classList.add(
            "visivelSC"
        );

        document.getElementById(
            "rodapeAberturaSC"
        ).classList.add(
            "visivelSC"
        );

        local.textContent = "";

        pular.style.display = "none";

        progresso.style.width = "100%";

        if (musicaAtiva) {

            nota(72, 0.6, 0.07);
            nota(76, 0.6, 0.06);
            nota(79, 0.6, 0.06);
            nota(84, 0.8, 0.06);
        }
    }

    // ========================================
    // CRONOLOGIA DA ABERTURA
    // ========================================

    const cenas = [
        {
            inicio: 0,
            fim: 3,
            nome: "COMUNIDADE",
            desenho: comunidade
        },
        {
            inicio: 3,
            fim: 4.8,
            nome: "BARBEARIA",
            desenho: barbearia
        },
        {
            inicio: 4.8,
            fim: 6.6,
            nome: "AVENIDA BRASIL",
            desenho: avenida
        },
        {
            inicio: 6.6,
            fim: 8.4,
            nome: "COPACABANA",
            desenho: copacabana
        },
        {
            inicio: 8.4,
            fim: 10.2,
            nome: "MARACANA",
            desenho: maracana
        }
    ];

    function loopIntro(agora) {

        if (!ativa) return;

        const tempo =
            (agora - inicio) / 1000;

        g.clearRect(
            0, 0,
            largura, altura
        );

        if (tempo >= 1.1) {

            apresentacao.classList.add(
                "ocultarSC"
            );
        }

        if (
            tempo >= 10.2 ||
            finalizada
        ) {

            cenaFinal(tempo);

            if (
                tempo >= 12 ||
                finalizada
            ) {

                revelarTitulo();
            }

        } else {

            const cena = cenas.find(c =>
                tempo >= c.inicio &&
                tempo < c.fim
            );

            if (cena) {

                const t =
                    tempo - cena.inicio;

                cena.desenho(t);

                local.textContent =
                    cena.nome;

                // Transicao suave entre cenas.

                const entrada =
                    Math.max(
                        0,
                        1 - t / 0.22
                    );

                const saida =
                    Math.max(
                        0,
                        1 -
                        (cena.fim - tempo) /
                        0.22
                    );

                const escuro =
                    Math.max(
                        entrada,
                        saida
                    );

                if (escuro > 0) {

                    ret(
                        0, 0,
                        largura, altura,
                        `rgba(0,0,0,${escuro})`
                    );
                }
            }
        }

        if (!finalizada) {

            progresso.style.width =
                Math.min(
                    100,
                    tempo / 12 * 100
                ) + "%";
        }

        animacao =
            requestAnimationFrame(loopIntro);
    }

    // ========================================
    // ENCERRAR ABERTURA
    // ========================================

    function encerrarAbertura() {

        if (!ativa) return;

        ativa = false;

        cancelAnimationFrame(animacao);

        pararMusica();

        if (audioIntro) {

            audioIntro.close().catch(
                () => {}
            );

            audioIntro = null;
        }

        tela.classList.add(
            "encerrarSC"
        );

        window.removeEventListener(
            "keydown",
            tecladoIntro,
            true
        );

        setTimeout(() => {

            tela.style.display = "none";

            if (
                typeof keys !== "undefined"
            ) {

                Object.keys(keys).forEach(k => {
                    keys[k] = false;
                });
            }

            if (
                typeof abrirMenu083 ===
                "function"
            ) {

                abrirMenu083();

            } else {

                document.getElementById(
                    "menu"
                ).style.display = "flex";
            }

        }, 650);
    }

    // ========================================
    // CONTROLES
    // ========================================

    function tecladoIntro(e) {

        if (!ativa) return;

        const comandos = [
            "Space",
            "Enter",
            "Escape",
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "ShiftLeft",
            "ShiftRight",
            "KeyA",
            "KeyD",
            "KeyW",
            "KeyS"
        ];

        if (!comandos.includes(e.code)) return;

        e.preventDefault();

        e.stopImmediatePropagation();

        if (e.repeat) return;

        if (
            e.code === "Enter" ||
            e.code === "Space"
        ) {

            if (finalizada) {

                encerrarAbertura();

            } else {

                revelarTitulo();
            }

        } else if (e.code === "Escape") {

            encerrarAbertura();
        }
    }

    window.addEventListener(
        "keydown",
        tecladoIntro,
        true
    );

    pular.addEventListener(
        "click",
        revelarTitulo
    );

    jogar.addEventListener(
        "click",
        encerrarAbertura
    );

    // ========================================
    // INICIALIZACAO
    // ========================================

    if (typeof running !== "undefined") {

        running = false;
    }

    if (typeof keys !== "undefined") {

        Object.keys(keys).forEach(k => {
            keys[k] = false;
        });
    }

    inicio = performance.now();

    animacao =
        requestAnimationFrame(loopIntro);

    console.log(
        "SUPER CRIA - ABERTURA CARREGADA"
    );

})();
