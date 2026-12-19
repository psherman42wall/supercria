
// ============================================
// SUPER CRIA 0.16.0
// MADUREIRA - O CHARME DO RIO
// ============================================

let faseMadureira016 = false;

(function () {

    const coresLojas = [
        "#c94f43",
        "#d5a33c",
        "#398c7c",
        "#4877ac",
        "#945e9c",
        "#c17c40"
    ];

    const nomesLojas = [
        "MERCADAO",
        "TEM DE TUDO",
        "CASA DO CRIA",
        "DISCOS E CDS",
        "ARTIGOS DO RIO",
        "MODA CHARME",
        "LANCHES",
        "BAZAR CARIOCA"
    ];

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {

        if (faseMadureira016) return 8;

        return faseAnterior();
    };

    // ========================================
    // ENTRADAS SECRETAS
    // ========================================

    configuracaoSegredos011[8] = {
        nome: "Charme Hero",
        posicoes: [750, 2500, 4350],
        secreta: 2
    };

    temasSegredos012[8] = {
        tipo: "charme016",
        largura: 165,
        altura: 135,
        comando: "ENTRAR NO BAILE",
        vazio: "O BAILE AINDA NAO COMECou!"
    };

    // ========================================
    // CONSTRUCAO DA FASE
    // ========================================

    function construirMadureira() {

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

        // Chao e intervalos.

        [
            [0, 1200],
            [1310, 1050],
            [2480, 1020],
            [3620, 1580]

        ].forEach(([x, w]) => {

            addPlatform(
                x, GROUND, w, 170, "ground"
            );
        });

        // Toldos, caixas e plataformas.

        const estruturas = [

            [300, 365, 150, "toldo016"],
            [560, 310, 145, "toldo016"],
            [920, 350, 150, "toldo016"],

            [1130, 390, 240, "concreto016"],

            [1490, 345, 155, "toldo016"],
            [1790, 275, 150, "concreto016"],
            [2070, 350, 150, "toldo016"],

            [2290, 385, 250, "concreto016"],

            [2690, 330, 155, "concreto016"],
            [2990, 260, 150, "concreto016"],
            [3270, 350, 145, "concreto016"],

            [3420, 385, 260, "concreto016"],

            [3840, 340, 165, "palco016"],
            [4140, 275, 150, "palco016"],
            [4450, 345, 165, "palco016"],
            [4750, 295, 150, "palco016"]
        ];

        estruturas.forEach(([x, y, w, tipo]) => {

            addPlatform(x, y, w, 22, tipo);

            for (let i = 0; i < 3; i++) {

                addItem(
                    x + 25 + i * 40,
                    y - 32,
                    "coin"
                );
            }
        });

        // Caixas de mercadorias.

        [
            480, 850, 1450,
            1950, 2180, 2800,
            3150, 3850, 4600

        ].forEach(x => {

            addPlatform(
                x, GROUND - 44,
                48, 44, "caixa016"
            );
        });

        // Inimigos iniciais.
        // Serao personalizados na versao 0.16.1.

        [
            390, 780, 1050,
            1380, 1650, 1870,
            2150, 2580, 2870,
            3200, 3750, 4020,
            4300, 4680, 4850

        ].forEach(x => addEnemy(x));

        // Moedas pelo caminho.

        [
            180, 220, 260,
            730, 770,
            1560, 1600,
            2000, 2040,
            2600, 2640,
            3050, 3090,
            3690, 3730,
            4520, 4560,
            4900, 4940

        ].forEach(x => {

            addItem(x, GROUND - 65, "coin");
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
            [1700, 325],
            [2850, 320],
            [4550, 315]

        ].forEach(([x, y], i) => {

            criarBloco07(x, y, poderes[i]);
        });

        criarCheckpoints084();
        criarManilhas011();

        faseSonora085 = 0;
        passoMusical085 = 0;

        updateHUD();

        say(
            "MUNDO 1-8 - MADUREIRA!",
            180
        );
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

    function escrever(txt, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;
        ctx.fillStyle = cor;
        ctx.textAlign = "center";

        ctx.fillText(txt, x, y);
    }

    function circulo(x, y, raio, cor) {

        ctx.fillStyle = cor;

        ctx.beginPath();
        ctx.arc(x, y, raio, 0, Math.PI * 2);
        ctx.fill();
    }

    // ========================================
    // PREDIOS DE MADUREIRA
    // ========================================

    function predio(x, y, w, h, cor) {

        r(x, y, w, h, cor);

        r(x, y, w, 8, "#b7a49a");

        r(
            x + w - 8, y,
            8, h, "#00000022"
        );

        for (let yy = y + 25; yy < y + h - 20; yy += 35) {

            for (let xx = x + 12; xx < x + w - 20; xx += 35) {

                r(xx, yy, 21, 24, "#595d68");

                r(xx + 3, yy + 3, 15, 18, "#8aa3b2");

                r(xx + 10, yy + 3, 2, 18, "#4b5964");
            }
        }
    }

    // ========================================
    // LOJAS E BARRACAS
    // ========================================

    function loja(x, y, w, cor, nome, indice) {

        r(x, y, w, 165, "#d6c8ac");

        r(x + 5, y + 8, w - 10, 30, cor);

        escrever(
            nome,
            x + w / 2,
            y + 28,
            12,
            "#fff5db"
        );

        // Toldo.

        for (let i = 0; i < w; i += 20) {

            r(
                x + i,
                y + 45,
                Math.min(20, w - i),
                22,
                i % 40 === 0 ? cor : "#f2dfbb"
            );
        }

        // Interior da loja.

        r(
            x + 10, y + 68,
            w - 20, 86,
            "#514239"
        );

        // Prateleiras.

        for (let linha = 0; linha < 3; linha++) {

            const yy = y + 85 + linha * 25;

            r(x + 15, yy, w - 30, 4, "#9a7956");

            for (let i = 0; i < 6; i++) {

                const xx = x + 20 + i * 21;

                r(
                    xx,
                    yy - 15,
                    12,
                    15,
                    coresLojas[
                        (i + linha + indice) % coresLojas.length
                    ]
                );
            }
        }

        // Balcao.

        r(x + 5, y + 140, w - 10, 25, "#a87c50");
        r(x + 5, y + 140, w - 10, 5, "#d3ae78");
    }

    // ========================================
    // MERCADAO
    // ========================================

    function mercadao(x) {

        const y = 210;

        r(x, y, 650, 260, "#d9d0b8");

        r(x, y, 650, 18, "#477b62");

        r(x + 45, y + 35, 560, 62, "#32674d");

        escrever(
            "MERCADAO DE MADUREIRA",
            x + 325,
            y + 73,
            27,
            "#fff2c9"
        );

        for (let i = 0; i < 4; i++) {

            const xx = x + 15 + i * 160;

            r(xx, y + 110, 140, 150, "#4e4b42");

            for (let j = 0; j < 5; j++) {

                r(
                    xx + 7 + j * 26,
                    y + 115,
                    18,
                    18,
                    coresLojas[(i + j) % 6]
                );
            }

            r(xx, y + 205, 140, 10, "#b69b71");
        }
    }

    // ========================================
    // VIADUTO
    // ========================================

    function viaduto(x, largura) {

        r(x, 180, largura, 40, "#8a8e92");

        r(x, 180, largura, 8, "#bfc1c2");

        r(x, 212, largura, 8, "#555a60");

        for (let i = 0; i < largura; i += 280) {

            r(x + i, 220, 44, 250, "#8b8d8d");

            r(x + i + 32, 220, 12, 250, "#626768");

            r(x + i - 10, 220, 64, 16, "#a7a9a8");
        }

        // Grades superiores.

        for (let i = 0; i < largura; i += 30) {

            r(x + i, 158, 4, 22, "#626a70");
        }

        r(x, 157, largura, 4, "#929a9d");
    }

    // ========================================
    // CAIXAS DE SOM
    // ========================================

    function caixaSom(x, y, w, h) {

        r(x, y, w, h, "#171721");

        r(x + 4, y + 4, w - 8, h - 8, "#292936");

        circulo(
            x + w / 2,
            y + h * .30,
            w * .32,
            "#111118"
        );

        circulo(
            x + w / 2,
            y + h * .30,
            w * .15,
            "#414150"
        );

        circulo(
            x + w / 2,
            y + h * .73,
            w * .35,
            "#111118"
        );

        circulo(
            x + w / 2,
            y + h * .73,
            w * .17,
            "#414150"
        );
    }

    // ========================================
    // BAILE CHARME
    // ========================================

    function baile(x, largura) {

        r(x, 220, largura, 250, "#211b32");

        const cores = [
            "#d36bba",
            "#7289df",
            "#e8bd61",
            "#7dd3b0"
        ];

        // Iluminacao animada.

        for (let i = 0; i < 8; i++) {

            const xx = x + 60 + i * 180;

            ctx.save();

            ctx.globalAlpha = .16;

            ctx.fillStyle = cores[i % 4];

            ctx.beginPath();

            ctx.moveTo(xx, 230);

            const movimento =
                Math.sin(frame / 70 + i) * 70;

            ctx.lineTo(xx - 95 + movimento, 470);
            ctx.lineTo(xx + 95 + movimento, 470);

            ctx.closePath();
            ctx.fill();

            ctx.restore();

            circulo(xx, 230, 7, cores[i % 4]);
        }

        // Placa.

        r(
            x + largura / 2 - 220,
            245, 440, 48,
            "#17131f"
        );

        escrever(
            "BAILE CHARME",
            x + largura / 2,
            278,
            32,
            "#efbce5"
        );

        // Pista.

        for (let i = 0; i < largura; i += 55) {

            r(
                x + i,
                440,
                53,
                30,
                cores[
                    (Math.floor(i / 55) +
                    Math.floor(frame / 40)) % 4
                ]
            );
        }

        caixaSom(x + 70, 345, 60, 110);

        caixaSom(
            x + largura - 130,
            345, 60, 110
        );

        // Cabine do DJ.

        const dj = x + largura / 2;

        r(dj - 70, 400, 140, 70, "#352b49");
        r(dj - 75, 392, 150, 10, "#84759e");

        circulo(dj - 42, 391, 18, "#17151f");
        circulo(dj + 42, 391, 18, "#17151f");

        circulo(dj - 42, 391, 5, "#d57ba8");
        circulo(dj + 42, 391, 5, "#79a4e5");

        // DJ decorativo.

        circulo(dj, 352, 15, "#a87551");

        r(dj - 16, 337, 32, 8, "#241d29");

        r(dj - 20, 367, 40, 28, "#8058ad");

        r(dj - 30, 375, 15, 8, "#a87551");
        r(dj + 15, 375, 15, 8, "#a87551");
    }

    // ========================================
    // FUNDO PRINCIPAL
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseMadureira016) {

            return fundoAnterior(...args);
        }

        const ceu = ctx.createLinearGradient(
            0, 0, 0, H
        );

        ceu.addColorStop(0, "#8cb6d5");
        ceu.addColorStop(.65, "#f0c9a1");
        ceu.addColorStop(1, "#c9a58e");

        ctx.fillStyle = ceu;
        ctx.fillRect(0, 0, W, H);

        // Sol.

        circulo(
            780 - camera * .025,
            85, 44,
            "#f7dda0"
        );

        // Predios distantes.

        for (let i = 0; i < 35; i++) {

            const altura =
                110 + artRandom(i + 50) * 120;

            predio(
                i * 150 - camera * .18,
                380 - altura,
                125,
                altura,
                ["#a4a2a0", "#b8a79c", "#959eaa"][i % 3]
            );
        }

        // Comercio.

        ctx.save();

        ctx.translate(-camera * .55, 0);

        mercadao(30);

        for (let i = 0; i < 12; i++) {

            loja(
                720 + i * 190,
                305,
                180,
                coresLojas[i % 6],
                nomesLojas[i % nomesLojas.length],
                i
            );
        }

        ctx.restore();

        // Viaduto e baile em coordenadas do mundo.

        ctx.save();

        ctx.translate(-camera, 0);

        viaduto(2350, 2850);

        baile(3650, 1550);

        // Placas de rua.

        [
            [1350, "MADUREIRA"],
            [2700, "VIADUTO"],
            [3650, "BAILE CHARME"]

        ].forEach(([x, nome]) => {

            r(x, 375, 7, 95, "#65686c");

            r(x - 5, 370, 145, 28, "#356e87");

            escrever(
                nome,
                x + 67,
                389,
                12,
                "#ffffff"
            );
        });

        // Poderes especiais.

        if (typeof premios06 !== "undefined") {

            premios06.forEach(p => {

                if (
                    p.ativo &&
                    typeof desenharPremio06 === "function"
                ) {

                    desenharPremio06(p);
                }
            });
        }

        if (typeof desenharChinelos06 === "function") {

            desenharChinelos06();
        }

        ctx.restore();

        // Calcada.

        r(0, GROUND - 6, W, 6, "#9b9995");
    };

    // ========================================
    // PLATAFORMAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseMadureira016) {

            return plataformaAnterior(p);
        }

        if (p.type === "toldo016") {

            r(p.x, p.y, p.w, p.h, "#e2d4b7");

            for (let i = 0; i < p.w; i += 20) {

                r(
                    p.x + i,
                    p.y,
                    Math.min(20, p.w - i),
                    p.h,
                    i % 40 === 0
                        ? "#c84f43"
                        : "#f0dfbc"
                );
            }

            r(p.x, p.y, p.w, 4, "#f5e8cf");

            return;
        }

        if (p.type === "concreto016") {

            r(p.x, p.y, p.w, p.h, "#858b8d");

            r(p.x, p.y, p.w, 5, "#b8bdbe");

            r(
                p.x, p.y + p.h - 5,
                p.w, 5, "#555d60"
            );

            return;
        }

        if (p.type === "palco016") {

            r(p.x, p.y, p.w, p.h, "#4b355e");

            const cores = [
                "#db7ab8",
                "#7ca5e6",
                "#e6c367"
            ];

            for (let i = 0; i < p.w; i += 20) {

                r(
                    p.x + i,
                    p.y,
                    Math.min(18, p.w - i),
                    5,
                    cores[Math.floor(i / 20) % 3]
                );
            }

            return;
        }

        if (p.type === "caixa016") {

            r(p.x, p.y, p.w, p.h, "#a87943");

            r(
                p.x + 4, p.y + 4,
                p.w - 8, p.h - 8,
                "#c59a5d"
            );

            r(p.x, p.y + 8, p.w, 4, "#79522d");

            r(
                p.x,
                p.y + p.h - 12,
                p.w, 4,
                "#79522d"
            );

            r(
                p.x + p.w / 2 - 3,
                p.y, 6, p.h,
                "#896137"
            );

            return;
        }

        if (p.type === "ground") {

            r(p.x, p.y, p.w, p.h, "#777b80");

            r(p.x, p.y, p.w, 12, "#b4b3ad");

            r(p.x, p.y + 12, p.w, 5, "#54575b");

            for (let i = 0; i < p.w; i += 45) {

                r(
                    p.x + i,
                    p.y + 2,
                    2, 9,
                    "#858782"
                );
            }

            return;
        }

        return plataformaAnterior(p);
    };

    // ========================================
    // ENTRADAS DO BAILE
    // ========================================

    const manilhaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "charme016") {

            return manilhaAnterior(p);
        }

        r(p.x, p.y, p.w, p.h, "#292236");

        r(
            p.x + 5, p.y + 5,
            p.w - 10, 30,
            "#65457c"
        );

        escrever(
            "BAILE CHARME",
            p.x + p.w / 2,
            p.y + 25,
            14,
            "#f7d4f0"
        );

        // Porta.

        r(
            p.x + p.w / 2 - 30,
            p.y + 45,
            60,
            p.h - 45,
            "#15121c"
        );

        // Luzes laterais.

        for (let i = 0; i < 4; i++) {

            const cor =
                Math.floor(frame / 20 + i) % 2
                    ? "#ed84bc"
                    : "#7b9ce5";

            circulo(
                p.x + 15,
                p.y + 50 + i * 20,
                4,
                cor
            );

            circulo(
                p.x + p.w - 15,
                p.y + 50 + i * 20,
                4,
                cor
            );
        }

        escrever(
            "↓",
            p.x + p.w / 2,
            p.y + 75,
            26,
            "#ffdb69"
        );
    };

    // ========================================
    // FINAL DA FASE
    // ========================================

    const finalVisualAnterior = drawFinish;

    drawFinish = function (...args) {

        if (!faseMadureira016) {

            return finalVisualAnterior(...args);
        }

        r(5010, 320, 8, 150, "#b5a5c6");

        r(5010, 320, 140, 60, "#563b76");

        escrever(
            "VALEU, CRIA!",
            5080, 343,
            13, "#ffda72"
        );

        escrever(
            "ATE O PROXIMO BAILE",
            5080, 364,
            9, "#ffffff"
        );
    };

    // ========================================
    // CARREGAR MADUREIRA
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (faseMadureira016) {

            construirMadureira();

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

        if (faseMadureira016) {

            document.getElementById(
                "world"
            ).textContent = "MUNDO 1-8";
        }
    };

    // ========================================
    // TRANSICAO FEIRA -> MADUREIRA
    // ========================================

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (
            venceu &&
            faseFeira015 &&
            !faseMadureira016
        ) {

            if (!modoTeste083) {

                conquistarFase086(7);

                if (!dados083.fasesConcluidas.includes(7)) {

                    dados083.fasesConcluidas.push(7);
                }

                dados083.maiorFase = Math.max(
                    dados083.maiorFase,
                    8
                );

                apagarCheckpoint084();
            }

            faseFeira015 = false;
            faseMadureira016 = true;

            level = 2;
            running = true;

            loadLevel();

            faseObservada083 = 8;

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

        faseMadureira016 = false;

        return iniciarAnterior(...args);
    };

    // ========================================
    // SELECAO DE FASE
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (fase, ...args) {

        if (Number(fase) !== 8) {

            faseMadureira016 = false;

            return selecionarAnterior(fase, ...args);
        }

        if (partidaAtiva083 && !modoTeste083) {

            salvarAventura083();
        }

        modoTeste083 = true;

        partidaAtiva083 = false;
        pausado083 = false;

        faseMadureira016 = true;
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

        say("TESTE - MADUREIRA", 150);
    };

    // ========================================
    // ATALHO F9
    // ========================================

    window.addEventListener("keydown", e => {

        if (e.code === "F9" && !e.repeat) {

            e.preventDefault();

            selecionarFase08(8);
        }
    });

    console.log(
        "SUPER CRIA 0.16.0 - MADUREIRA OK!"
    );

})();
