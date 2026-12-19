
// ============================================
// SUPER CRIA 0.20.0
// O GRANDE CARNAVAL
// ============================================

let faseSambodromo020 = false;

(function () {

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {

        if (faseSambodromo020) return 11;

        return faseAnterior();
    };

    // ========================================
    // ENTRADAS SECRETAS
    // ========================================

    configuracaoSegredos011[11] = {

        nome: "Mestre da Bateria",

        posicoes: [650, 2150, 3450],

        secreta: 1
    };

    temasSegredos012[11] = {

        tipo: "carnaval020",

        largura: 150,

        altura: 125,

        comando: "ENTRAR NA BATERIA",

        vazio: "ENSAIO ENCERRADO!"
    };

    // ========================================
    // PALETA DE CORES
    // ========================================

    const cores = [

        "#b64455",
        "#385fa5",
        "#d5ae45",
        "#5b9b75",
        "#9357b0"
    ];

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

    function txt(t, x, y, tamanho, cor) {

        ctx.fillStyle = cor;

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = "center";

        ctx.fillText(t, x, y);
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

    function aleatorio(n) {

        const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;

        return v - Math.floor(v);
    }

    // ========================================
    // CONSTRUIR SAMBODROMO
    // ========================================

    function construirSambodromo() {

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

        faseCentro019 = false;
        faseTrilhos017 = false;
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

        // ====================================
        // PISO PRINCIPAL
        // ====================================

        [

            [0, 950],

            [1080, 790],

            [2010, 850],

            [3010, 790],

            [3930, 1270]

        ].forEach(([x, w]) => {

            addPlatform(

                x, GROUND,

                w, 170,

                "ground"
            );
        });

        // ====================================
        // PLATAFORMAS FIXAS
        // ====================================

        [

            // CONCENTRACAO

            [250, 365, 120, "palco020"],

            [470, 295, 130, "palco020"],

            [740, 350, 130, "palco020"],

            [900, 390, 230, "ponte020"],

            // AVENIDA DO DESFILE

            [1210, 350, 150, "carro020"],

            [1490, 275, 140, "carro020"],

            [1710, 350, 125, "carro020"],

            [1810, 390, 260, "ponte020"],

            // CARROS ALEGORICOS

            [2150, 350, 130, "carro020"],

            [2430, 275, 140, "carro020"],

            [2700, 350, 120, "carro020"],

            [2800, 390, 270, "ponte020"],

            [3150, 350, 130, "carro020"],

            [3430, 275, 130, "carro020"],

            [3630, 350, 130, "carro020"],

            [3740, 390, 250, "ponte020"],

            // ENTRADA DA APOTEOSE

            [4000, 350, 120, "palco020"]

        ].forEach(([x, y, w, tipo]) => {

            addPlatform(x, y, w, 24, tipo);

            for (let i = 0; i < 3; i++) {

                addItem(

                    x + 25 + i * 35,

                    y - 32,

                    "coin"
                );
            }
        });

        // ====================================
        // PLATAFORMAS MOVEIS
        // ====================================

        [

            [620, 390, 95, 45],

            [1360, 390, 90, 55],

            [2280, 390, 90, 50],

            [2570, 350, 90, 45],

            [3280, 390, 90, 55]

        ].forEach(([x, y, w, amplitude]) => {

            addPlatform(

                x, y, w, 25,

                "movel020"
            );

            const p = platforms[platforms.length - 1];

            p.baseX020 = x;

            p.amplitude020 = amplitude;
        });

        // ====================================
        // OBSTACULOS CARNAVALESCOS
        // ====================================

        [

            410, 830,

            1160, 1590,

            2110, 2500,

            2770, 3120,

            3510, 3700

        ].forEach(x => {

            addPlatform(

                x,

                GROUND - 42,

                42, 42,

                "surdo020"
            );
        });

        // ====================================
        // MOEDAS NO CHAO
        // ====================================

        [

            160, 200,

            540, 580,

            1130, 1170,

            1430, 1470,

            1660, 1700,

            2060, 2100,

            2330, 2370,

            2640, 2680,

            3060, 3100,

            3370, 3410,

            3580, 3620,

            3990, 4030,

            4200, 4240

        ].forEach(x => {

            addItem(

                x,

                GROUND - 65,

                "coin"
            );
        });

        // ====================================
        // INIMIGOS PROVISORIOS
        // ====================================

        [

            330, 560, 810,

            1160, 1390, 1600, 1770,

            2110, 2290, 2480, 2700,

            3070, 3240, 3410, 3620,

            4000

        ].forEach(x => {

            addEnemy(x);
        });

        // ====================================
        // BAGS DE PODERES
        // ====================================

        const poderes = [

            "globo",

            "mate",

            "pipa",

            "chinelo",

            "acai"
        ];

        [

            190, 580, 870,

            1180, 1450, 1780,

            2080, 2350, 2750,

            3100, 3400, 3670

        ].forEach((x, i) => {

            criarBloco07(

                x,

                GROUND - 140,

                poderes[i % poderes.length]
            );
        });

        // ====================================
        // CHECKPOINTS E SEGREDOS
        // ====================================

        criarCheckpoints084();

        criarManilhas011();

        if (typeof faseSonora085 !== "undefined") {

            faseSonora085 = 0;

            passoMusical085 = 0;
        }

        updateHUD();
    }

    // ========================================
    // CEU NOTURNO
    // ========================================

    function desenharCeu() {

        const ceu = ctx.createLinearGradient(

            0, 0, 0, GROUND
        );

        ceu.addColorStop(0, "#10132c");

        ceu.addColorStop(.6, "#35304f");

        ceu.addColorStop(1, "#806078");

        r(0, 0, W, H, ceu);

        // Lua.

        c(800, 70, 35, "#f6e5c1");

        c(814, 59, 32, "#151830");

        // Estrelas.

        for (let i = 0; i < 75; i++) {

            const x = aleatorio(i + 10) * W;

            const y = aleatorio(i + 80) * 190;

            const brilho =

                .45 + Math.sin(frame / 45 + i) * .25;

            ctx.globalAlpha = brilho;

            r(x, y, 2, 2, "#ffffff");
        }

        ctx.globalAlpha = 1;

        // Predios distantes.

        for (let i = 0; i < 36; i++) {

            const x = i * 65 -

                (camera * .18) % 65;

            const altura =

                45 + aleatorio(i + 400) * 105;

            r(

                x, 305 - altura,

                55, altura,

                "#24283d"
            );

            for (let j = 0; j < 5; j++) {

                for (let k = 0; k < 3; k++) {

                    if (aleatorio(i * 20 + j * 3 + k) > .45) {

                        r(

                            x + 7 + k * 15,

                            315 - altura + j * 17,

                            6, 8,

                            "#d3a95d"
                        );
                    }
                }
            }
        }
    }

    // ========================================
    // REFLETORES
    // ========================================

    function refletor(x, y, indice) {

        r(x, y, 7, 250, "#606176");

        r(x - 15, y, 37, 15, "#333647");

        r(x - 12, y + 3, 30, 8, "#fff0b5");

        const movimento =

            Math.sin(frame / 85 + indice) * 140;

        poligono([

            [x - 12, y + 10],

            [x + 18, y + 10],

            [x + 140 + movimento, 440],

            [x - 100 + movimento, 440]

        ], "#fff0bd12");
    }

    // ========================================
    // ARQUIBANCADAS
    // ========================================

    function arquibancada(x, largura, indice) {

        r(x, 220, largura, 225, "#57596b");

        r(x, 220, largura, 12, "#858695");

        for (let fila = 0; fila < 5; fila++) {

            const y = 240 + fila * 34;

            r(x, y + 21, largura, 10, "#77798a");

            for (let j = 0; j < largura / 19; j++) {

                const px = x + j * 19 + 8;

                const id = indice * 1000 + fila * 100 + j;

                const cor = cores[

                    Math.floor(aleatorio(id) * cores.length)

                ];

                const salto =

                    Math.sin(frame / 14 + id) > .85

                    ? 3 : 0;

                c(

                    px, y - salto,

                    5,

                    "#c99772"
                );

                r(

                    px - 6,

                    y + 5 - salto,

                    12, 15,

                    cor
                );

                if (aleatorio(id + 8) > .7) {

                    r(

                        px + 7,

                        y - 10,

                        3, 17,

                        cor
                    );
                }
            }
        }

        r(x, 416, largura, 29, "#444859");

        for (let i = 0; i < largura; i += 35) {

            r(x + i, 414, 4, 32, "#b1afba");
        }

        r(x, 414, largura, 4, "#b1afba");
    }

    // ========================================
    // BARRACOES E CONCENTRACAO
    // ========================================

    function barracao(x, cor, nome) {

        r(x, 250, 230, 195, "#5a566b");

        poligono([

            [x - 10, 250],

            [x + 115, 190],

            [x + 240, 250]

        ], cor);

        r(x + 15, 275, 200, 32, "#292c40");

        txt(nome, x + 115, 297, 15, "#ffe7a4");

        r(x + 40, 320, 150, 125, "#343344");

        for (let i = 0; i < 5; i++) {

            r(

                x + 43 + i * 29,

                325,

                25, 110,

                i % 2 ? cor : "#c3b7a5"
            );
        }
    }

    // ========================================
    // CARROS ALEGORICOS DECORATIVOS
    // ========================================

    function alegoria(x, y, cor, tipo) {

        r(x, y + 75, 220, 45, cor);

        r(x, y + 78, 220, 6, "#f1cc64");

        r(x + 12, y + 112, 196, 9, "#9a783a");

        c(x + 35, y + 123, 13, "#333442");

        c(x + 185, y + 123, 13, "#333442");

        for (let i = 0; i < 7; i++) {

            c(

                x + 20 + i * 30,

                y + 98,

                5,

                "#f7da7b"
            );
        }

        if (tipo === 0) {

            // Sol dourado.

            for (let i = 0; i < 12; i++) {

                const a = i * Math.PI / 6;

                poligono([

                    [x + 110 + Math.cos(a - .12) * 32,
                     y + 25 + Math.sin(a - .12) * 32],

                    [x + 110 + Math.cos(a) * 65,
                     y + 25 + Math.sin(a) * 65],

                    [x + 110 + Math.cos(a + .12) * 32,
                     y + 25 + Math.sin(a + .12) * 32]

                ], "#e6b843");
            }

            c(x + 110, y + 25, 38, "#f0c34f");

            c(x + 110, y + 25, 26, "#ffe59a");

        } else {

            // Plumas gigantes.

            for (let i = -3; i <= 3; i++) {

                poligono([

                    [x + 110, y + 80],

                    [x + 110 + i * 30, y - 15 + Math.abs(i) * 9],

                    [x + 110 + i * 15, y + 25]

                ], i % 2 ? cor : "#e6c45e");
            }
        }
    }

    // ========================================
    // PORTAL DA APOTEOSE
    // ========================================

    function apoteose(x) {

        r(x, 170, 38, 275, "#8b8299");

        r(x + 380, 170, 38, 275, "#8b8299");

        poligono([

            [x, 170],

            [x + 100, 65],

            [x + 210, 30],

            [x + 320, 65],

            [x + 418, 170],

            [x + 380, 170],

            [x + 290, 105],

            [x + 210, 80],

            [x + 125, 105],

            [x + 38, 170]

        ], "#c4b7cc");

        r(x + 70, 180, 278, 50, "#343047");

        r(x + 70, 180, 278, 5, "#e6c15c");

        txt(

            "APOTEOSE",

            x + 209, 213,

            25, "#f6d16d"
        );
    }

    // ========================================
    // CONFETES
    // ========================================

    function desenharConfetes() {

        for (let i = 0; i < 65; i++) {

            const x = (

                aleatorio(i + 700) * W +

                Math.sin(frame / 45 + i) * 45

            );

            const y = (

                aleatorio(i + 900) * H +

                frame * (.5 + aleatorio(i))

            ) % H;

            ctx.save();

            ctx.translate(x, y);

            ctx.rotate(frame / 40 + i);

            r(

                -2, -3,

                4, 7,

                cores[i % cores.length]
            );

            ctx.restore();
        }
    }

    // ========================================
    // BACKGROUND PRINCIPAL
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseSambodromo020) {

            return fundoAnterior(...args);
        }

        ctx.save();

        desenharCeu();

        ctx.translate(-camera, 0);

        // Concentração.

        barracao(30, "#8b4d98", "CONCENTRACAO");

        barracao(300, "#a54455", "ESCOLAS DE SAMBA");

        barracao(590, "#416d9b", "CARNAVAL DO RIO");

        // Arquibancadas.

        for (let i = 0; i < 8; i++) {

            const x = 1000 + i * 390;

            if (

                x + 390 < camera - 100 ||

                x > camera + W + 100

            ) continue;

            arquibancada(x, 365, i);

            refletor(x + 180, 100, i);
        }

        // Carros alegóricos.

        alegoria(2060, 280, "#a7467c", 0);

        alegoria(2490, 280, "#3e75b1", 1);

        alegoria(3100, 280, "#8550ac", 0);

        alegoria(3510, 280, "#b44e52", 1);

        // Praça da Apoteose.

        apoteose(4110);

        arquibancada(4550, 650, 15);

        refletor(4600, 80, 10);

        refletor(5060, 80, 11);

        // Avenida.

        r(0, 445, WORLD_WIDTH, 25, "#696773");

        r(0, 445, WORLD_WIDTH, 4, "#c4b7b1");

        for (let x = 0; x < WORLD_WIDTH; x += 100) {

            r(x, 459, 55, 3, "#e5d9b8");
        }

        // Placas de localização.

        [

            [130, "CONCENTRACAO"],

            [1250, "SETOR 1"],

            [2200, "DESFILE"],

            [3250, "ALEGORIAS"],

            [4140, "APOTEOSE"]

        ].forEach(([x, nome]) => {

            r(x, 170, 6, 90, "#77798a");

            r(x - 65, 155, 136, 30, "#343047");

            txt(nome, x + 3, 175, 12, "#ffe19a");
        });

        ctx.restore();

        desenharConfetes();
    };

    // ========================================
    // DESENHO DAS PLATAFORMAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseSambodromo020) {

            return plataformaAnterior(p);
        }

        const { x, y, w, h } = p;

        switch (p.type) {

            case "ground":

                r(x, y, w, h, "#555361");

                r(x, y, w, 5, "#c5bcae");

                r(x, y + 8, w, 3, "#777582");

                break;

            case "palco020":

            case "ponte020":

                r(x, y, w, h, "#77718b");

                r(x, y, w, 5, "#e2c36b");

                for (let i = 5; i < w - 5; i += 24) {

                    r(x + i, y + 10, 12, 8, "#4c485e");
                }

                break;

            case "carro020":

                const cor = cores[

                    Math.floor(x / 100) % cores.length
                ];

                r(x, y, w, h, cor);

                r(x, y, w, 5, "#f4cf68");

                for (let i = 10; i < w; i += 20) {

                    c(x + i, y + 13, 4, "#ffe5a0");
                }

                r(x, y + h - 4, w, 4, "#393344");

                break;

            case "movel020":

                r(x, y, w, h, "#b58c42");

                r(x, y, w, 5, "#ffe18a");

                r(x + 5, y + 10, w - 10, 10, "#554359");

                for (let i = 10; i < w - 5; i += 18) {

                    c(x + i, y + 15, 3, "#f4d06b");
                }

                break;

            case "surdo020":

                r(x + 3, y + 4, w - 6, h - 5, "#a74d69");

                r(x, y, w, 7, "#eee0b9");

                r(x, y + h - 5, w, 5, "#e1b955");

                for (let i = 7; i < w - 3; i += 10) {

                    r(x + i, y + 8, 2, h - 15, "#e7c670");
                }

                break;

            default:

                return plataformaAnterior(p);
        }
    };

    // ========================================
    // MOVIMENTO DAS PLATAFORMAS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (faseSambodromo020 && running) {

            for (const p of platforms) {

                if (p.type !== "movel020") continue;

                const anterior = p.x;

                const sobrePlataforma =

                    player.grounded &&

                    Math.abs(player.y + player.h - p.y) < 5 &&

                    player.x + player.w > p.x &&

                    player.x < p.x + p.w;

                p.x = p.baseX020 +

                    Math.sin(

                        frame / 48 + p.baseX020

                    ) * p.amplitude020;

                if (sobrePlataforma) {

                    player.x += p.x - anterior;
                }
            }
        }

        return atualizarAnterior(...args);
    };

    // ========================================
    // ENTRADA DO MINIGAME
    // ========================================

    const manilhaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "carnaval020") {

            return manilhaAnterior(p);
        }

        const { x, y, w, h } = p;

        r(x, y, w, h, "#703c93");

        r(x, y, w, 5, "#e7bf54");

        r(x + 5, y + 12, w - 10, 28, "#30283d");

        txt(

            "BATERIA",

            x + w / 2, y + 32,

            18, "#ffe49b"
        );

        r(x + 45, y + 48, w - 90, h - 48, "#292536");

        for (let i = 0; i < 3; i++) {

            const px = x + 9 + i * 48;

            r(px, y + 42, 36, 8, "#d6ae49");
        }

        txt(

            "↓",

            x + w / 2,

            y + 92,

            28, "#ffe49b"
        );
    };

   

    // ========================================
    // FINAL PROVISORIO
    // ========================================

    const finalVisualAnterior = drawFinish;

    drawFinish = function (...args) {

        if (!faseSambodromo020) {

            return finalVisualAnterior(...args);
        }

        r(4980, 300, 8, 170, "#a7a2b3");

        r(4980, 300, 175, 70, "#63388a");

        r(4980, 300, 175, 5, "#e7bf54");

        txt(

            "ARENA FINAL",

            5067, 327,

            15, "#ffffff"
        );

        txt(

            "REI DA SAPUCAI",

            5067, 350,

            13, "#ffe18a"
        );
    };

    // ========================================
    // CARREGAR SAMBODROMO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (faseSambodromo020) {

            construirSambodromo();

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

        if (faseSambodromo020) {

            document.getElementById("world")

                .textContent = "MUNDO 1-11";
        }
    };

    // ========================================
    // CENTRO -> SAMBODROMO
    // ========================================

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (

            venceu &&

            faseCentro019 &&

            !faseSambodromo020

        ) {

            if (!modoTeste083) {

                conquistarFase086(10);

                if (!dados083.fasesConcluidas.includes(10)) {

                    dados083.fasesConcluidas.push(10);
                }

                dados083.maiorFase = Math.max(

                    dados083.maiorFase, 11
                );

                apagarCheckpoint084();
            }

            faseCentro019 = false;

            faseSambodromo020 = true;

            level = 2;

            running = true;

            loadLevel();

            faseObservada083 = 11;

            if (!modoTeste083) {

                salvarAventura083(true);
            }

            criaSound("win");

            say("BEM-VINDO AO SAMBODROMO!", 180);

            return;
        }

        // Impede encerrar a campanha antes
        // de implementarmos o chefao.

        if (venceu && faseSambodromo020) {

            player.x = Math.min(player.x, 4900);

            player.vx = 0;

            say("REI DA SAPUCAI - EM BREVE!", 150);

            return;
        }

        return finalizarAnterior(venceu, ...args);
    };

    // ========================================
    // NOVA AVENTURA
    // ========================================

    const iniciarAnterior = startGame;

    startGame = function (...args) {

        faseSambodromo020 = false;

        return iniciarAnterior(...args);
    };

    // ========================================
    // SELECIONAR FASE 11
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (fase, ...args) {

        if (Number(fase) !== 11) {

            faseSambodromo020 = false;

            return selecionarAnterior(fase, ...args);
        }

        if (partidaAtiva083 && !modoTeste083) {

            salvarAventura083();
        }

        modoTeste083 = true;

        partidaAtiva083 = false;

        pausado083 = false;

        faseSambodromo020 = true;

        faseCentro019 = false;
        faseTrilhos017 = false;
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

        say("TESTE - SAMBODROMO", 150);
    };

    // ========================================
    // ATALHO DE TESTE
    // TECLA M
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "KeyM" &&

            !e.repeat &&

            running &&

            modoTeste083

        ) {

            e.preventDefault();

            selecionarFase08(11);
        }
    });

    console.log(

        "SUPER CRIA 0.20.0 - SAMBODROMO OK!"
    );

})();
