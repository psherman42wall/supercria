
// ============================================
// SUPER CRIA 0.19.0
// CENTRO DO RIO
// ============================================

let faseCentro019 = false;

(function () {

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {

        if (faseCentro019) return 10;

        return faseAnterior();
    };

    // ========================================
    // CONFIGURACAO DOS SEGREDOS
    // ========================================

    configuracaoSegredos011[10] = {

        nome: "Perdido no Saara",

        posicoes: [850, 2650, 4400],

        secreta: 2
    };

    temasSegredos012[10] = {

        tipo: "saara019",

        largura: 150,

        altura: 125,

        comando: "EXPLORAR LOJA",

        vazio: "LOJA FECHADA!"
    };

    // ========================================
    // CONSTRUIR O CENTRO
    // ========================================

    function construirCentro() {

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

            [0, 1180],

            [1300, 1150],

            [2570, 1090],

            [3780, 1420]

        ].forEach(([x, w]) => {

            addPlatform(
                x, GROUND,
                w, 170,
                "ground"
            );
        });

        // ====================================
        // PLATAFORMAS
        // ====================================

        [

            // CANDELARIA

            [310, 355, 145, "pedra019"],

            [610, 285, 135, "pedra019"],

            [940, 350, 150, "pedra019"],

            [1120, 390, 250, "ponte019"],

            // CENTRAL DO BRASIL

            [1480, 350, 150, "banca019"],

            [1770, 275, 150, "banca019"],

            [2100, 350, 160, "banca019"],

            [2390, 390, 250, "ponte019"],

            // URUGUAIANA

            [2720, 350, 145, "toldo019"],

            [3010, 275, 150, "toldo019"],

            [3320, 350, 150, "toldo019"],

            [3600, 390, 250, "ponte019"],

            // SAARA

            [3920, 350, 140, "toldo019"],

            [4210, 275, 150, "toldo019"],

            [4530, 350, 150, "toldo019"],

            [4830, 280, 145, "toldo019"]

        ].forEach(([x, y, w, tipo]) => {

            addPlatform(x, y, w, 24, tipo);

            for (let i = 0; i < 3; i++) {

                addItem(

                    x + 30 + i * 40,

                    y - 35,

                    "coin"
                );
            }
        });

        // ====================================
        // CAIXAS DE MERCADORIAS
        // ====================================

        [

            510, 1080,

            1580, 2200,

            2650, 3150, 3500,

            3850, 4700

        ].forEach(x => {

            addPlatform(

                x,

                GROUND - 42,

                44, 42,

                "caixa019"
            );
        });

        // ====================================
        // MOEDAS
        // ====================================

        [

            160, 200, 240,

            780, 820,

            1380, 1420,

            1950, 1990,

            2600, 2640,

            2900, 2940,

            3400, 3440,

            3800, 3840,

            4380, 4420,

            4900, 4940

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

            380, 760, 1030,

            1450, 1690, 2040, 2320,

            2690, 2890, 3200, 3470,

            3890, 4160, 4490, 4800

        ].forEach(x => {

            addEnemy(x);
        });

        // ====================================
        // BAGS SURPRESA
        // ====================================

        const poderes = [

            "globo",
            "mate",
            "pipa",
            "chinelo",
            "acai"
        ];

        [

            190, 470, 810,

            1400, 1660, 1980,

            2600, 2920, 3250,

            3860, 4450, 4730

        ].forEach((x, i) => {

            criarBloco07(

                x,

                GROUND - 140,

                poderes[i % poderes.length]
            );
        });

        // O bags.js organiza as posicoes
        // e sorteia os poderes posteriormente.

        criarCheckpoints084();

        criarManilhas011();

        faseSonora085 = 0;
        passoMusical085 = 0;

        updateHUD();

        say(

            "MUNDO 1-10 - CENTRO DO RIO!",

            180
        );
    }

    // ========================================
    // FUNCOES GRAFICAS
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

        ctx.arc(

            x, y, raio,

            0, Math.PI * 2
        );

        ctx.fill();
    }

    function texto(txt, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.fillStyle = cor;

        ctx.textAlign = "center";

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
    // PREDIOS DO CENTRO
    // ========================================

    function predio(x, y, w, h, cor) {

        r(x, y, w, h, cor);

        r(x, y, w, 8, "#d0c8b8");

        r(x + w - 8, y, 8, h, "#00000018");

        for (let yy = y + 25;
             yy < y + h - 35;
             yy += 38) {

            for (let xx = x + 14;
                 xx < x + w - 20;
                 xx += 30) {

                r(xx, yy, 19, 26, "#687f8e");

                r(xx + 3, yy + 3, 13, 20, "#a8c4cf");

                r(xx + 9, yy, 2, 26, "#ddd7c9");
            }
        }

        r(x + 10, y + h - 42, w - 20, 42, "#797c7c");
    }

    // ========================================
    // CANDELARIA
    // ========================================

    function candelaria(x) {

        predio(x, 160, 180, 310, "#b4b6b5");

        predio(x + 180, 110, 160, 360, "#a7b4bc");

        predio(x + 930, 135, 250, 335, "#c2b8a5");

        const xx = x + 400;

        // Corpo da igreja.

        r(xx, 245, 450, 225, "#d4c6a8");

        r(xx + 15, 255, 420, 215, "#e3d6bb");

        // Cupula.

        r(xx + 165, 175, 120, 85, "#c7b99e");

        ctx.fillStyle = "#687d78";

        ctx.beginPath();

        ctx.ellipse(

            xx + 225, 175,

            78, 65,

            0, Math.PI, Math.PI * 2
        );

        ctx.fill();

        r(xx + 217, 92, 16, 30, "#c6b99e");

        r(xx + 222, 75, 6, 25, "#736f60");

        r(xx + 211, 82, 28, 6, "#736f60");

        // Torres laterais.

        [xx + 15, xx + 365].forEach(tx => {

            r(tx, 155, 70, 315, "#d8c9ac");

            r(tx - 5, 155, 80, 12, "#b2a58e");

            poligono([

                [tx - 5, 155],

                [tx + 35, 105],

                [tx + 75, 155]

            ], "#788580");

            r(tx + 32, 85, 6, 25, "#746e60");

            r(tx + 20, 94, 30, 5, "#746e60");

            r(tx + 20, 185, 30, 55, "#66716e");

            r(tx + 15, 285, 40, 65, "#b3a58d");
        });

        // Frontao.

        poligono([

            [xx + 90, 260],

            [xx + 225, 205],

            [xx + 360, 260]

        ], "#eee2c9");

        r(xx + 90, 260, 270, 10, "#b8ab91");

        // Colunas.

        [110, 165, 285, 340].forEach(dx => {

            r(xx + dx, 270, 14, 180, "#f0e5ce");

            r(xx + dx - 5, 265, 24, 10, "#b8ab91");

            r(xx + dx - 5, 440, 24, 10, "#b8ab91");
        });

        // Porta principal.

        r(xx + 185, 345, 80, 125, "#665e50");

        c(xx + 225, 345, 40, "#665e50");

        c(xx + 225, 295, 24, "#78949b");

        c(xx + 225, 295, 17, "#b4c5c5");

        // Escadaria decorativa.

        for (let i = 0; i < 4; i++) {

            r(

                xx + 125 - i * 10,

                450 + i * 5,

                200 + i * 20,

                5,

                "#b3a78e"
            );
        }

        texto(

            "CANDELARIA",

            xx + 225,

            395,

            16,

            "#e9d9b9"
        );
    }

    // ========================================
    // CENTRAL DO BRASIL
    // ========================================

    function central(x) {

        predio(x, 200, 170, 270, "#a7b3bb");

        predio(x + 1010, 150, 200, 320, "#b8b6aa");

        const xx = x + 230;

        // Edificio principal.

        r(xx, 280, 700, 190, "#c5b9a1");

        r(xx, 275, 700, 12, "#ded2b8");

        // Torre do relogio.

        r(xx + 240, 45, 200, 425, "#c9bca2");

        r(xx + 250, 55, 180, 415, "#d7cbb2");

        r(xx + 230, 45, 220, 12, "#a99c85");

        r(xx + 275, 20, 130, 25, "#b6aa94");

        // Relogio.

        const cx = xx + 340;
        const cy = 115;

        c(cx, cy, 43, "#625e55");

        c(cx, cy, 37, "#f4ecd9");

        for (let i = 0; i < 12; i++) {

            const a = i * Math.PI / 6;

            c(

                cx + Math.sin(a) * 30,

                cy - Math.cos(a) * 30,

                2,

                "#57544e"
            );
        }

        ctx.save();

        ctx.translate(cx, cy);

        ctx.rotate(frame / 900);

        r(-2, -28, 4, 30, "#4a4945");

        ctx.restore();

        ctx.save();

        ctx.translate(cx, cy);

        ctx.rotate(2.1 + frame / 10800);

        r(-3, -19, 6, 21, "#4a4945");

        ctx.restore();

        c(cx, cy, 4, "#4a4945");

        // Janelas da torre.

        for (let yy = 180; yy < 340; yy += 38) {

            for (let i = 0; i < 4; i++) {

                r(

                    xx + 265 + i * 39,

                    yy,

                    23, 26,

                    "#74848a"
                );
            }
        }

        // Entrada da estacao.

        r(xx + 190, 370, 320, 100, "#716f64");

        for (let i = 0; i < 5; i++) {

            r(

                xx + 205 + i * 60,

                375,

                40, 95,

                "#4c626d"
            );
        }

        r(xx + 140, 340, 420, 35, "#535e62");

        texto(

            "CENTRAL DO BRASIL",

            xx + 350,

            364,

            20,

            "#f5edda"
        );

        // Janelas laterais.

        for (let i = 0; i < 4; i++) {

            r(xx + 25 + i * 45, 310, 30, 55, "#77898e");

            r(xx + 480 + i * 45, 310, 30, 55, "#77898e");
        }
    }

    // ========================================
    // LOJAS E CAMELÔS
    // ========================================

    const coresLojas = [

        "#bc7560",

        "#6d9293",

        "#c4a25e",

        "#8e82a4",

        "#82a078",

        "#b98b69"
    ];

    function loja(x, y, w, h, nome, indice) {

        const cor = coresLojas[

            indice % coresLojas.length
        ];

        r(x, y, w, h, cor);

        r(x, y, w, 8, "#e2d6bf");

        // Janelas superiores.

        for (let i = 0; i < 3; i++) {

            const xx = x + 14 + i * (w - 20) / 3;

            r(xx, y + 24, 28, 40, "#ddd2bc");

            r(xx + 4, y + 28, 20, 32, "#71868e");

            r(xx + 13, y + 28, 2, 32, "#ddd2bc");
        }

        const placaY = y + h - 145;

        r(x + 5, placaY, w - 10, 28, "#384650");

        texto(

            nome,

            x + w / 2,

            placaY + 19,

            12,

            "#fff1d8"
        );

        // Toldo listrado.

        const toldoY = placaY + 28;

        for (let i = 0; i < 8; i++) {

            poligono([

                [x + i * w / 8, toldoY],

                [x + (i + 1) * w / 8, toldoY],

                [x + (i + 1) * w / 8, toldoY + 23],

                [x + i * w / 8, toldoY + 23]

            ], i % 2 === 0 ? cor : "#f1e5ce");
        }

        // Interior.

        r(x + 8, toldoY + 23, w - 16, 94, "#4e565b");

        // Prateleiras.

        for (let i = 0; i < 3; i++) {

            r(

                x + 15,

                toldoY + 38 + i * 23,

                w - 45,

                4,

                "#bca68a"
            );

            for (let j = 0; j < 5; j++) {

                r(

                    x + 18 + j * 19,

                    toldoY + 24 + i * 23,

                    13, 14,

                    coresLojas[(i + j + indice) % 6]
                );
            }
        }

        r(x + w - 26, toldoY + 23, 18, 94, "#c4b9a4");
    }

    // ========================================
    // URUGUAIANA
    // ========================================

    function uruguaiana(x) {

        const nomes = [

            "ELETRONICOS",

            "CAPINHAS",

            "MODA CARIOCA",

            "ACESSORIOS",

            "BAZAR DO RIO",

            "IMPORTADOS"
        ];

        for (let i = 0; i < 6; i++) {

            loja(

                x + i * 200,

                210 - (i % 3) * 20,

                195,

                260 + (i % 3) * 20,

                nomes[i],

                i
            );
        }

        r(x + 420, 150, 360, 38, "#3d5e68");

        texto(

            "MERCADO DA URUGUAIANA",

            x + 600,

            176,

            19,

            "#ffffff"
        );
    }

    // ========================================
    // SAARA
    // ========================================

    function saara(x) {

        const nomes = [

            "CASA DAS FESTAS",

            "TECIDOS",

            "BAZAR SAARA",

            "FANTASIAS",

            "PRESENTES",

            "LOJA DO CRIA",

            "LEMBRANCAS"
        ];

        for (let i = 0; i < 7; i++) {

            loja(

                x + i * 210,

                170 + (i % 3) * 15,

                205,

                300 - (i % 3) * 15,

                nomes[i],

                i + 2
            );
        }

        // Bandeirinhas decorativas.

        for (let i = 0; i < 28; i++) {

            const xx = x + i * 52;

            const yy = 155 +

                Math.sin(i * .7 + frame / 90) * 6;

            poligono([

                [xx, yy],

                [xx + 38, yy],

                [xx + 19, yy + 26]

            ], coresLojas[i % 6]);
        }

        r(x + 430, 105, 420, 40, "#a34e40");

        texto(

            "BEM-VINDO AO SAARA",

            x + 640,

            132,

            22,

            "#fff1d8"
        );
    }

    // ========================================
    // FUNDO PRINCIPAL
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseCentro019) {

            return fundoAnterior(...args);
        }

        const ceu = ctx.createLinearGradient(

            0, 0, 0, H
        );

        ceu.addColorStop(0, "#9fc8df");

        ceu.addColorStop(1, "#f1d6ac");

        ctx.fillStyle = ceu;

        ctx.fillRect(0, 0, W, H);

        // Predios distantes com parallax.

        for (let i = 0; i < 45; i++) {

            const x = i * 140 - camera * .3;

            const h = 90 + artRandom(i + 90) * 190;

            r(x, 470 - h, 125, h, "#8ca5b455");
        }

        ctx.save();

        ctx.translate(-camera, 0);

        // Calçada ao fundo.

        r(0, 450, WORLD_WIDTH, 20, "#b6b3a9");

        // Renderizar apenas regioes proximas.

        if (camera < 1300) {

            candelaria(0);
        }

        if (camera + W > 1150 && camera < 2500) {

            central(1250);
        }

        if (camera + W > 2400 && camera < 3750) {

            uruguaiana(2500);
        }

        if (camera + W > 3650) {

            saara(3750);
        }

        // Placas de transicao.

        [

            [60, "CANDELARIA"],

            [1330, "CENTRAL"],

            [2600, "URUGUAIANA"],

            [3820, "SAARA"]

        ].forEach(([x, nome]) => {

            r(x, 100, 170, 35, "#3c6477");

            texto(

                nome,

                x + 85,

                123,

                15,

                "#ffffff"
            );
        });

        ctx.restore();
    };

    // ========================================
    // VISUAL DAS PLATAFORMAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseCentro019) {

            return plataformaAnterior(p);
        }

        const { x, y, w, h } = p;

        if (

            x + w < camera - 100 ||

            x > camera + W + 100

        ) return;

        switch (p.type) {

            case "ground":

                r(x, y, w, h, "#777a7b");

                r(x, y, w, 10, "#d0cbc0");

                r(x, y + 10, w, 8, "#a5a29a");

                for (let i = 0; i < w; i += 45) {

                    r(x + i, y, 2, 10, "#96958e");
                }

                break;

            case "pedra019":

                r(x, y, w, h, "#a49e91");

                r(x, y, w, 5, "#e2d9c5");

                r(x, y + h - 5, w, 5, "#77776f");

                for (let i = 0; i < w; i += 35) {

                    r(x + i, y + 5, 2, h - 10, "#88877d");
                }

                break;

            case "banca019":

                r(x, y, w, h, "#466c77");

                r(x, y, w, 6, "#94b6bf");

                r(x + 5, y + 10, w - 10, 8, "#d8e3e1");

                break;

            case "toldo019":

                const cor = coresLojas[

                    Math.floor(x / 150) % 6
                ];

                for (let i = 0; i < w; i += 18) {

                    r(

                        x + i,

                        y,

                        Math.min(18, w - i),

                        h,

                        Math.floor(i / 18) % 2 === 0

                            ? cor

                            : "#f1e6ce"
                    );
                }

                r(x, y, w, 4, "#ffffff55");

                r(x, y + h - 4, w, 4, "#00000033");

                break;

            case "ponte019":

                r(x, y, w, h, "#71838b");

                r(x, y, w, 5, "#d7dfe1");

                for (let i = 0; i < w; i += 40) {

                    r(x + i, y + 7, 4, 14, "#b3bfc3");
                }

                break;

            case "caixa019":

                r(x, y, w, h, "#9c7546");

                r(x + 3, y + 3, w - 6, h - 6, "#d0a76c");

                r(x + w / 2 - 4, y, 8, h, "#e6d0a0");

                r(x, y + 8, w, 3, "#a58251");

                r(x + 5, y + h - 12, 12, 7, "#eee3c7");

                break;

            default:

                return plataformaAnterior(p);
        }
    };

    // ========================================
    // ENTRADAS SECRETAS DO SAARA
    // ========================================

    const entradaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "saara019") {

            return entradaAnterior(p);
        }

        const { x, y, w, h } = p;

        r(x, y, w, h, "#a5674d");

        r(x + 5, y + 5, w - 10, 28, "#453b35");

        texto(

            "SAARA ARCADE",

            x + w / 2,

            y + 24,

            14,

            "#ffe2a4"
        );

        for (let i = 0; i < 8; i++) {

            r(

                x + i * w / 8,

                y + 35,

                w / 8,

                20,

                i % 2 === 0

                    ? "#b85d4d"

                    : "#f2e0b8"
            );
        }

        r(

            x + 45,

            y + 55,

            w - 90,

            h - 55,

            "#31383d"
        );

        r(x + 10, y + 65, 25, 40, "#9fb9bf");

        r(x + w - 35, y + 65, 25, 40, "#9fb9bf");

        texto(

            "↓",

            x + w / 2,

            y + 95,

            27,

            "#f6d66b"
        );
    };

    // ========================================
    // FINAL DA FASE
    // ========================================

    const finalVisualAnterior = drawFinish;

    drawFinish = function (...args) {

        if (!faseCentro019) {

            return finalVisualAnterior(...args);
        }

        r(5010, 310, 8, 160, "#8c8e88");

        r(5010, 310, 145, 65, "#a34f40");

        texto(

            "PROXIMA PARADA",

            5082, 333,

            12,

            "#ffffff"
        );

        texto(

            "SAMBODROMO",

            5082, 354,

            14,

            "#ffdf77"
        );
    };

    // ========================================
    // CARREGAMENTO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (faseCentro019) {

            construirCentro();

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

        if (faseCentro019) {

            document.getElementById("world")

                .textContent = "MUNDO 1-10";
        }
    };

    // ========================================
    // TRILHOS -> CENTRO
    // ========================================

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (

            venceu &&

            faseTrilhos017 &&

            !faseCentro019

        ) {

            if (!modoTeste083) {

                conquistarFase086(9);

                if (!dados083.fasesConcluidas.includes(9)) {

                    dados083.fasesConcluidas.push(9);
                }

                dados083.maiorFase = Math.max(

                    dados083.maiorFase,

                    10
                );

                apagarCheckpoint084();
            }

            faseTrilhos017 = false;

            faseCentro019 = true;

            level = 2;

            running = true;

            loadLevel();

            faseObservada083 = 10;

            if (!modoTeste083) {

                salvarAventura083(true);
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

        faseCentro019 = false;

        return iniciarAnterior(...args);
    };

    // ========================================
    // SELECIONAR FASE
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (fase, ...args) {

        if (Number(fase) !== 10) {

            faseCentro019 = false;

            return selecionarAnterior(fase, ...args);
        }

        if (partidaAtiva083 && !modoTeste083) {

            salvarAventura083();
        }

        modoTeste083 = true;

        partidaAtiva083 = false;

        pausado083 = false;

        faseCentro019 = true;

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

        say("TESTE - CENTRO DO RIO", 150);
    };

    // ========================================
    // ATALHO DE TESTE: TECLA 0
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "Digit0" &&

            !e.repeat &&

            running &&

            modoTeste083

        ) {

            e.preventDefault();

            selecionarFase08(10);
        }
    });

    console.log(

        "SUPER CRIA 0.19.0 - CENTRO DO RIO OK!"
    );

})();
