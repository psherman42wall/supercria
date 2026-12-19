
// ============================================
// SUPER CRIA 0.17.0
// TRILHOS CARIOCAS
// ============================================

let faseTrilhos017 = false;

(function () {

    const estacoes = [

        "MADUREIRA",
        "CASCADURA",
        "MEIER",
        "MARACANA",
        "CENTRAL",
        "CIDADE NOVA",
        "PRESIDENTE VARGAS",
        "URUGUAIANA"
    ];

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {

        if (faseTrilhos017) return 9;

        return faseAnterior();
    };

    // ========================================
    // ENTRADAS SECRETAS
    // ========================================

    configuracaoSegredos011[9] = {

        nome: "Expresso Carioca",

        posicoes: [650, 2450, 4350],

        secreta: 1
    };

    temasSegredos012[9] = {

        tipo: "terminal017",

        largura: 170,

        altura: 135,

        comando: "ENTRAR NO ARCADE",

        vazio: "ARCADE FECHADO!"
    };

    // ========================================
    // CONSTRUIR FASE
    // ========================================

    function construirTrilhos() {

        platforms = [];
        items = [];
        enemies = [];
        pipes = [];
        particles = [];

        npcs05 = [];
        motos05 = [];
        blocosMoto051 = [];
        blocos06 = [];
        premios06 = [];
        chinelos06 = [];
        veiculos08 = [];
        semaforos08 = [];

        montado05 = false;
        motoAtual05 = null;
        fala05 = null;
        tempoFala05 = 0;

        faseMadureira016 = false;
        faseFeira015 = false;
        faseCristo014 = false;
        faseMaracana010 = false;
        faseAvenida08 = false;
        faseBarbearia07 = false;

        avenidaConcluida08 = true;
        barbeariaConcluida07 = true;

        checkpoint084 = null;

        resetPlayer();

        player.x = 80;
        player.y = 350;

        camera = 0;

        // Piso principal.

        [

            [0, 1200],
            [1320, 1100],
            [2540, 1100],
            [3770, 1430]

        ].forEach(([x, w]) => {

            addPlatform(

                x, GROUND,

                w, 170,

                "ground"
            );
        });

        // Plataformas tematicas.

        [

            [300, 350, 150, "estacao017"],
            [580, 280, 150, "estacao017"],
            [900, 350, 170, "estacao017"],

            [1130, 385, 270, "passarela017"],

            [1510, 345, 160, "vagao017"],
            [1810, 265, 150, "vagao017"],
            [2120, 350, 160, "vagao017"],

            [2340, 385, 280, "passarela017"],

            [2730, 340, 160, "metro017"],
            [3020, 265, 150, "metro017"],
            [3300, 340, 160, "metro017"],

            [3560, 385, 290, "passarela017"],

            [3940, 345, 160, "metro017"],
            [4230, 270, 150, "metro017"],
            [4510, 345, 160, "estacao017"],
            [4800, 285, 150, "estacao017"]

        ].forEach(([x, y, w, tipo]) => {

            addPlatform(x, y, w, 24, tipo);

            for (let i = 0; i < 3; i++) {

                addItem(

                    x + 30 + i * 42,

                    y - 35,

                    "coin"
                );
            }
        });

        // Plataformas moveis de fantasia.

        [

            [1430, 390, 100, 55],
            [1950, 380, 100, 65],
            [2870, 390, 100, 50],
            [4070, 390, 100, 55]

        ].forEach(([x, y, w, amplitude]) => {

            addPlatform(

                x, y, w, 30,

                "movel017"
            );

            const p = platforms[platforms.length - 1];

            p.baseX017 = x;
            p.amplitude017 = amplitude;
        });

        // Obstaculos tematicos.

        [

            480, 850, 1700,

            2250, 2650, 3200,

            3890, 4650

        ].forEach(x => {

            addPlatform(

                x, GROUND - 42,

                44, 42,

                "bilhete017"
            );
        });

        // Inimigos provisórios.

        [

            390, 760, 1050,

            1450, 1760, 2090,

            2320, 2640, 2890,

            3210, 3490, 3880,

            4200, 4490, 4830

        ].forEach(x => addEnemy(x));

        // Moedas no caminho.

        [

            180, 220, 260,

            730, 770,

            1400, 1440,

            1900, 1940,

            2600, 2640,

            3150, 3190,

            3800, 3840,

            4400, 4440,

            4900, 4940

        ].forEach(x => {

            addItem(

                x, GROUND - 65,

                "coin"
            );
        });

        // Poderes aleatorios.

        const poderes = [

            "globo",
            "mate",
            "pipa",
            "chinelo",
            "acai"
        ];

        for (let i = poderes.length - 1; i > 0; i--) {

            const j = Math.floor(

                Math.random() * (i + 1)
            );

            [poderes[i], poderes[j]] =

                [poderes[j], poderes[i]];
        }

        [

            [650, 345],
            [1650, 320],
            [2900, 320],
            [4550, 310]

        ].forEach(([x, y], i) => {

            criarBloco07(x, y, poderes[i]);
        });

        criarCheckpoints084();

        criarManilhas011();

        faseSonora085 = 0;
        passoMusical085 = 0;

        updateHUD();

        say("MUNDO 1-9 - TRILHOS CARIOCAS!", 180);
    }

    // ========================================
    // FUNCOES VISUAIS
    // ========================================

    function r(x, y, w, h, cor) {

        ctx.fillStyle = cor;

        ctx.fillRect(

            Math.round(x),

            Math.round(y),

            w, h
        );
    }

    function c(x, y, raio, cor) {

        ctx.fillStyle = cor;

        ctx.beginPath();

        ctx.arc(x, y, raio, 0, Math.PI * 2);

        ctx.fill();
    }

    function texto(txt, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.fillStyle = cor;

        ctx.textAlign = "center";

        ctx.fillText(txt, x, y);
    }

    // ========================================
    // PLACAS DAS ESTACOES
    // ========================================

    function placa(x, y, nome, metro = false) {

        r(x, y, 230, 44, "#d5d9dc");

        r(

            x + 4, y + 4,

            222, 36,

            metro ? "#225d91" : "#36768b"
        );

        texto(

            nome,

            x + 115,

            y + 28,

            16,

            "#ffffff"
        );

        r(x + 20, y + 44, 5, 70, "#777f84");

        r(x + 205, y + 44, 5, 70, "#777f84");
    }

    // ========================================
    // VAGOES DECORATIVOS
    // ========================================

    function trem(x, y, metro = false) {

        const cor = metro ? "#2464a4" : "#32899d";

        const largura = 260;

        for (let v = 0; v < 3; v++) {

            const xx = x + v * 270;

            r(xx, y, largura, 106, "#b9c5cb");

            r(xx + 5, y - 5, largura - 10, 8, "#d7dfe3");

            r(xx, y + 58, largura, 22, cor);

            r(xx, y + 97, largura, 9, "#626b72");

            // Janelas.

            for (let j = 0; j < 4; j++) {

                const janela = xx + 12 + j * 61;

                r(janela, y + 15, 46, 35, "#435a6d");

                r(

                    janela + 4,

                    y + 19,

                    38, 27,

                    "#7898aa"
                );

                r(

                    janela + 5,

                    y + 20,

                    36, 4,

                    "#b7d4de"
                );
            }

            // Portas.

            r(xx + 105, y + 8, 48, 89, "#8c9ca5");

            r(xx + 109, y + 14, 18, 36, "#405768");

            r(xx + 131, y + 14, 18, 36, "#405768");

            r(xx + 128, y + 8, 2, 89, "#4d5a64");

            // Rodas decorativas.

            c(xx + 42, y + 110, 10, "#353c42");

            c(xx + 215, y + 110, 10, "#353c42");

            r(xx + 260, y + 65, 10, 25, "#3b4249");

            texto(

                metro ? "METRO RIO" : "TREM RJ",

                xx + 130,

                y + 75,

                11,

                "#ffffff"
            );
        }
    }

    // ========================================
    // BANCO DE ESTACAO
    // ========================================

    function banco(x, y) {

        r(x, y, 90, 9, "#678c9f");

        r(x, y - 25, 90, 18, "#789bad");

        r(x + 10, y + 9, 7, 20, "#626a70");

        r(x + 73, y + 9, 7, 20, "#626a70");
    }

    // ========================================
    // ESTACAO FERROVIARIA
    // ========================================

    function estacao(x, largura) {

        r(x, 200, largura, 270, "#b7c0c5");

        r(x, 190, largura, 15, "#637a86");

        r(x, 205, largura, 8, "#e0e5e6");

        for (let i = 0; i < largura; i += 200) {

            r(x + i, 205, 18, 265, "#85939b");

            r(x + i + 14, 205, 4, 265, "#626f77");
        }

        trem(x + 120, 300);

        placa(x + 80, 225, "MADUREIRA");

        placa(x + 800, 225, "CENTRAL");

        banco(x + 420, 440);

        banco(x + 980, 440);

        // Separacao visual do fundo ferroviario.

        r(x, 418, largura, 8, "#b2bac1");

        for (let i = 0; i < largura; i += 35) {

            r(x + i, 418, 4, 52, "#9aa6ad");
        }
    }

    // ========================================
    // PAISAGEM URBANA
    // ========================================

    function cidade(x, largura) {

        for (let i = 0; i < largura; i += 120) {

            const h = 110 +

                artRandom(i + 170) * 130;

            const cor = [

                "#c2a895",

                "#a4b2b8",

                "#c4b8a5"

            ][Math.floor(i / 120) % 3];

            r(x + i, 380 - h, 105, h, cor);

            for (

                let yy = 395 - h;

                yy < 360;

                yy += 32
            ) {

                for (let j = 0; j < 3; j++) {

                    r(

                        x + i + 10 + j * 30,

                        yy,

                        18, 22,

                        "#667e8b"
                    );
                }
            }
        }

        r(x, 400, largura, 70, "#a7b1b6");

        // Trem distante, apenas decorativo.

        ctx.save();

        ctx.beginPath();

        ctx.rect(x, 260, largura, 145);

        ctx.clip();

        const movimento =

            (frame * 1.4) % (largura + 850);

        trem(x + movimento - 810, 275);

        ctx.restore();

        r(x, 400, largura, 10, "#d4dbde");
    }

    // ========================================
    // ESTACAO SUBTERRANEA
    // ========================================

    function subterraneo(x, largura) {

        r(x, 0, largura, H, "#414a57");

        r(x, 100, largura, 370, "#c1c8cc");

        r(x, 100, largura, 30, "#85939f");

        // Azulejos.

        for (let xx = x; xx < x + largura; xx += 48) {

            r(xx, 130, 2, 340, "#a5afb5");
        }

        for (let y = 130; y < 470; y += 36) {

            r(x, y, largura, 2, "#a5afb5");
        }

        // Faixa azul.

        r(x, 180, largura, 38, "#286aa4");

        r(x, 215, largura, 4, "#1b4c7b");

        // Iluminacao.

        for (let i = 0; i < largura; i += 220) {

            r(x + i + 30, 108, 130, 10, "#ecf6f8");

            ctx.save();

            ctx.globalAlpha = .09;

            ctx.fillStyle = "#e7f8ff";

            ctx.beginPath();

            ctx.moveTo(x + i + 30, 118);

            ctx.lineTo(x + i - 30, 470);

            ctx.lineTo(x + i + 220, 470);

            ctx.lineTo(x + i + 160, 118);

            ctx.closePath();

            ctx.fill();

            ctx.restore();
        }

        trem(x + 150, 310, true);

        placa(x + 90, 240, "CIDADE NOVA", true);

        placa(x + 780, 240, "URUGUAIANA", true);

        banco(x + 450, 440);

        r(x, 425, largura, 8, "#d0d9dd");

        for (let i = 0; i < largura; i += 40) {

            r(x + i, 425, 4, 45, "#8c9ca5");
        }
    }

    // ========================================
    // TERMINAL DE INTEGRACAO
    // ========================================

    function terminal(x, largura) {

        r(x, 160, largura, 310, "#d4dadd");

        r(x, 160, largura, 20, "#667d8c");

        r(x, 180, largura, 8, "#a7b9c3");

        // Janelas grandes.

        for (let i = 0; i < largura; i += 170) {

            r(x + i + 10, 205, 150, 115, "#698fa7");

            r(x + i + 15, 210, 140, 105, "#a8c9d8");

            r(x + i + 80, 205, 5, 115, "#6d8795");

            r(x + i + 10, 260, 150, 5, "#6d8795");
        }

        // Catracas decorativas.

        for (let i = 0; i < 5; i++) {

            const xx = x + 220 + i * 100;

            r(xx, 405, 32, 65, "#87949c");

            r(xx, 405, 32, 9, "#c8d1d6");

            r(xx + 8, 408, 15, 5, "#4bc78b");

            r(xx + 20, 430, 45, 5, "#66747d");
        }

        r(x + 100, 330, 380, 45, "#2e5977");

        texto(

            "TERMINAL DE INTEGRACAO",

            x + 290,

            358,

            20,

            "#ffffff"
        );

        placa(x + 950, 345, "CENTRO", true);

        banco(x + 850, 440);
    }

    // ========================================
    // FUNDO PRINCIPAL
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseTrilhos017) {

            return fundoAnterior(...args);
        }

        const ceu = ctx.createLinearGradient(

            0, 0, 0, H
        );

        ceu.addColorStop(0, "#8db8d5");

        ceu.addColorStop(1, "#e6d4ba");

        ctx.fillStyle = ceu;

        ctx.fillRect(0, 0, W, H);

        ctx.save();

        ctx.translate(-camera, 0);

        estacao(0, 1300);

        cidade(1300, 1200);

        subterraneo(2500, 1200);

        terminal(3700, 1500);

        // Placas de transicao.

        [

            [1250, "TREM RJ"],

            [2500, "METRO RIO"],

            [3750, "INTEGRACAO"]

        ].forEach(([x, nome]) => {

            r(x, 135, 170, 40, "#263f56");

            texto(

                nome,

                x + 85,

                160,

                15,

                "#ffffff"
            );
        });

        ctx.restore();
    };

    // ========================================
    // PLATAFORMAS PERSONALIZADAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseTrilhos017) {

            return plataformaAnterior(p);
        }

        if (p.type === "ground") {

            r(p.x, p.y, p.w, p.h, "#818c95");

            r(p.x, p.y, p.w, 12, "#c3ccd1");

            r(p.x, p.y + 12, p.w, 4, "#606c75");

            for (let i = 0; i < p.w; i += 45) {

                r(

                    p.x + i,

                    p.y + 2,

                    2, 9,

                    "#929fa7"
                );
            }

            return;
        }

        if (

            p.type === "estacao017" ||

            p.type === "passarela017"

        ) {

            r(p.x, p.y, p.w, p.h, "#87969f");

            r(p.x, p.y, p.w, 6, "#d7e0e4");

            r(

                p.x,

                p.y + p.h - 5,

                p.w, 5,

                "#566873"
            );

            return;
        }

        if (

            p.type === "vagao017" ||

            p.type === "metro017" ||

            p.type === "movel017"

        ) {

            const cor =

                p.type === "metro017"

                    ? "#2765a2"

                    : "#348a9e";

            r(p.x, p.y, p.w, p.h, "#aebdc5");

            r(p.x, p.y, p.w, 5, "#e0e8eb");

            r(

                p.x,

                p.y + p.h - 8,

                p.w, 8,

                cor
            );

            for (let i = 10; i < p.w - 20; i += 32) {

                r(

                    p.x + i,

                    p.y + 7,

                    22, 9,

                    "#506b7c"
                );
            }

            return;
        }

        if (p.type === "bilhete017") {

            r(p.x, p.y, p.w, p.h, "#426e8b");

            r(

                p.x + 4,

                p.y + 4,

                p.w - 8,

                p.h - 8,

                "#7898ad"
            );

            r(p.x + 8, p.y + 7, 28, 12, "#233d4f");

            r(p.x + 12, p.y + 10, 20, 5, "#81d8b1");

            r(p.x + 12, p.y + 26, 20, 4, "#344d5e");

            return;
        }

        return plataformaAnterior(p);
    };

    // ========================================
    // MOVIMENTO DAS PLATAFORMAS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (running && faseTrilhos017) {

            platforms.forEach(p => {

                if (p.type !== "movel017") return;

                const xAnterior = p.x;

                const sobrePlataforma =

                    player.grounded &&

                    player.x + player.w > p.x &&

                    player.x < p.x + p.w &&

                    Math.abs(

                        player.y + player.h - p.y

                    ) < 5;

                p.x = p.baseX017 +

                    Math.sin(

                        frame / 75 + p.baseX017

                    ) * p.amplitude017;

                if (sobrePlataforma) {

                    player.x += p.x - xAnterior;
                }
            });
        }

        return atualizarAnterior(...args);
    };

    // ========================================
    // ENTRADAS DO EXPRESSO CARIOCA
    // ========================================

    const manilhaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "terminal017") {

            return manilhaAnterior(p);
        }

        r(p.x, p.y, p.w, p.h, "#354e64");

        r(

            p.x + 5,

            p.y + 5,

            p.w - 10, 35,

            "#277a9f"
        );

        texto(

            "EXPRESSO CARIOCA",

            p.x + p.w / 2,

            p.y + 20,

            12,

            "#ffffff"
        );

        texto(

            "ARCADE",

            p.x + p.w / 2,

            p.y + 34,

            10,

            "#c3f1ff"
        );

        r(

            p.x + 40,

            p.y + 50,

            p.w - 80,

            p.h - 50,

            "#172b3b"
        );

        // Luzes da entrada.

        c(

            p.x + 20,

            p.y + 60,

            5,

            "#7ee3ac"
        );

        c(

            p.x + p.w - 20,

            p.y + 60,

            5,

            "#7ee3ac"
        );

        texto(

            "↓",

            p.x + p.w / 2,

            p.y + 90,

            30,

            "#f4d56c"
        );
    };

    // ========================================
    // FINAL DA FASE
    // ========================================

    const finalVisualAnterior = drawFinish;

    drawFinish = function (...args) {

        if (!faseTrilhos017) {

            return finalVisualAnterior(...args);
        }

        r(5010, 310, 8, 160, "#81949f");

        r(5010, 310, 145, 65, "#27679a");

        texto(

            "PROXIMA PARADA",

            5082, 333,

            12,

            "#ffffff"
        );

        texto(

            "CENTRO DO RIO",

            5082, 354,

            13,

            "#f5d36b"
        );
    };

    // ========================================
    // CARREGAMENTO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (faseTrilhos017) {

            construirTrilhos();

            return;
        }

        return carregarAnterior(...args);
    };

    // ========================================
    // HUD
    // ========================================

    const hudAnterior = updateHUD;

    updateHUD = function (...args) {

        hudAnterior(...args);

        if (faseTrilhos017) {

            document.getElementById(

                "world"

            ).textContent = "MUNDO 1-9";
        }
    };

    // ========================================
    // MADUREIRA -> TRILHOS
    // ========================================

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (

            venceu &&

            faseMadureira016 &&

            !faseTrilhos017

        ) {

            if (!modoTeste083) {

                conquistarFase086(8);

                if (!dados083.fasesConcluidas.includes(8)) {

                    dados083.fasesConcluidas.push(8);
                }

                dados083.maiorFase = Math.max(

                    dados083.maiorFase,

                    9
                );

                apagarCheckpoint084();
            }

            faseMadureira016 = false;

            faseTrilhos017 = true;

            level = 2;

            running = true;

            loadLevel();

            faseObservada083 = 9;

            if (!modoTeste083) {

                salvarAventura083();
            }

            criaSound("win");

            return;
        }

        return finalizarAnterior(venceu, ...args);
    };

    // ========================================
    // NOVA AVENTURA
    // ========================================

    const iniciarAnterior = startGame;

    startGame = function (...args) {

        faseTrilhos017 = false;

        return iniciarAnterior(...args);
    };

    // ========================================
    // SELECIONAR FASE
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (fase, ...args) {

        if (Number(fase) !== 9) {

            faseTrilhos017 = false;

            return selecionarAnterior(fase, ...args);
        }

        if (partidaAtiva083 && !modoTeste083) {

            salvarAventura083();
        }

        modoTeste083 = true;

        partidaAtiva083 = false;

        pausado083 = false;

        faseTrilhos017 = true;

        faseMadureira016 = false;

        faseFeira015 = false;

        faseCristo014 = false;

        faseMaracana010 = false;

        level = 2;

        coins = 0;

        lives = 3;

        nextExtraLife = 100;

        running = true;

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        loadLevel();

        const menu = document.getElementById("menu");

        menu.innerHTML = "";

        menu.style.display = "none";

        say("TESTE - TRILHOS CARIOCAS", 150);
    };

    // ========================================
    // ATALHO DE TESTE
    // TECLA 9
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "Digit9" &&

            !e.repeat &&

            running &&

            modoTeste083

        ) {

            e.preventDefault();

            selecionarFase08(9);
        }
    });

    console.log(

        "SUPER CRIA 0.17.0 - TRILHOS CARIOCAS OK!"
    );

})();
