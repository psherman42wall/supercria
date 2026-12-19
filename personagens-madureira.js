
// ============================================
// SUPER CRIA 0.16.1
// OS PERSONAGENS DE MADUREIRA
// ============================================

(function () {

    const tipos = {

        caixa: {
            w: 34,
            h: 34,
            velocidade: 1.6
        },

        carrinho: {
            w: 52,
            h: 35,
            velocidade: 3.0
        },

        disco: {
            w: 32,
            h: 32,
            velocidade: 2.5
        },

        som: {
            w: 35,
            h: 48,
            velocidade: 1.5
        },

        pombo: {
            w: 32,
            h: 25,
            velocidade: 2.1
        }
    };

    const moradores = [

        {
            x: 180,
            tipo: "vendedor",
            pele: "#a87650",
            roupa: "#e3b64b",
            frase: "OLHA A PROMOCAO!"
        },

        {
            x: 580,
            tipo: "vendedor",
            pele: "#70462f",
            roupa: "#4b937a",
            frase: "PODE CHEGAR!"
        },

        {
            x: 970,
            tipo: "morador",
            pele: "#d2a078",
            roupa: "#527db1",
            frase: "SALVE, CRIA!"
        },

        {
            x: 1510,
            tipo: "vendedor",
            pele: "#9c6948",
            roupa: "#b85454",
            frase: "TEM DE TUDO!"
        },

        {
            x: 1950,
            tipo: "portela",
            pele: "#805036",
            roupa: "#397bc1",
            frase: "SALVE MADUREIRA!"
        },

        {
            x: 2180,
            tipo: "imperio",
            pele: "#bc895d",
            roupa: "#38955c",
            frase: "VIVA O SAMBA!"
        },

        {
            x: 2750,
            tipo: "reporter",
            pele: "#c39169",
            roupa: "#25252a",
            frase: "QUAL A BOA DE HOJE?"
        },

        {
            x: 2830,
            tipo: "morador",
            pele: "#865637",
            roupa: "#d5a347",
            frase: "HOJE TEM CHARME!"
        },

        {
            x: 3740,
            tipo: "dancarino",
            pele: "#9a6547",
            roupa: "#9b67c4",
            frase: "BORA PRO BAILE!"
        },

        {
            x: 3950,
            tipo: "dancarino",
            pele: "#d5a47c",
            roupa: "#d878a4",
            frase: ""
        },

        {
            x: 4200,
            tipo: "dancarino",
            pele: "#71462f",
            roupa: "#6f9dd4",
            frase: "PEGA O PASSINHO!"
        },

        {
            x: 4540,
            tipo: "dancarino",
            pele: "#a5734d",
            roupa: "#d6ac4e",
            frase: ""
        },

        {
            x: 4800,
            tipo: "dancarino",
            pele: "#bc8c68",
            roupa: "#66a68b",
            frase: "NO RITMO, CRIA!"
        }
    ];

    // ========================================
    // CRIAR INIMIGOS
    // ========================================

    function criarInimigo(x, tipo, altura = 0) {

        const config = tipos[tipo];

        enemies.push({

            x,
            y: GROUND - config.h - altura,

            w: config.w,
            h: config.h,

            origin: x,
            direction: -1,
            alive: true,

            tipoMadureira016: tipo,

            velocidadeMadureira016:
                config.velocidade,

            alturaMadureira016:
                GROUND - config.h - altura
        });
    }

    function povoarMadureira() {

        enemies = [];

        [

            [390, "caixa"],
            [710, "disco"],
            [940, "pombo", 110],

            [1080, "carrinho"],

            [1420, "caixa"],
            [1640, "carrinho"],
            [1870, "disco"],
            [2070, "pombo", 120],
            [2250, "caixa"],

            [2580, "carrinho"],
            [2780, "disco"],
            [3000, "pombo", 100],
            [3220, "som"],
            [3400, "disco"],

            [3750, "som"],
            [3980, "disco"],
            [4250, "pombo", 130],
            [4480, "som"],
            [4680, "carrinho"],
            [4860, "som"]

        ].forEach(([x, tipo, altura]) => {

            criarInimigo(x, tipo, altura || 0);
        });
    }

    // ========================================
    // FUNCOES GRAFICAS
    // ========================================

    function r(x, y, w, h, cor) {

        ctx.fillStyle = cor;

        ctx.fillRect(
            Math.round(x),
            Math.round(y),
            w,
            h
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
        ctx.textAlign = "center";
        ctx.fillStyle = cor;

        ctx.fillText(txt, x, y);
    }

    function olhos(x, y) {

        r(x - 7, y, 5, 7, "#ffffff");
        r(x + 3, y, 5, 7, "#ffffff");

        r(x - 5, y + 2, 3, 4, "#222222");
        r(x + 5, y + 2, 3, 4, "#222222");
    }

    // ========================================
    // CAIXA SALTITANTE
    // ========================================

    function desenharCaixa(e) {

        r(-17, -34, 34, 34, "#76502e");

        r(-14, -31, 28, 28, "#c99a5e");

        r(-17, -26, 34, 4, "#906438");
        r(-17, -9, 34, 4, "#906438");

        r(-3, -34, 6, 34, "#a87944");

        olhos(0, -22);

        r(-7, -8, 14, 3, "#5b3925");

        r(-14, -3, 10, 5, "#493321");
        r(4, -3, 10, 5, "#493321");
    }

    // ========================================
    // CARRINHO DESGOVERNADO
    // ========================================

    function desenharCarrinho(e) {

        r(-25, -29, 42, 21, "#77828b");

        r(-22, -26, 36, 15, "#b7c0c5");

        for (let i = -18; i <= 12; i += 8) {

            r(i, -26, 2, 15, "#64717a");
        }

        r(17, -34, 4, 27, "#59656b");
        r(17, -34, 10, 4, "#c94c4c");

        r(-22, -8, 42, 4, "#50565b");

        c(-15, -4, 6, "#24272b");
        c(14, -4, 6, "#24272b");

        c(-15, -4, 2, "#b5b9ba");
        c(14, -4, 2, "#b5b9ba");

        olhos(-5, -24);
    }

    // ========================================
    // DISCO DANCANTE
    // ========================================

    function desenharDisco(e) {

        ctx.save();

        ctx.translate(0, -16);

        ctx.rotate(
            frame * .09 * e.direction
        );

        c(0, 0, 16, "#17171e");

        [12, 9].forEach(raio => {

            ctx.strokeStyle = "#41414b";
            ctx.lineWidth = 1;

            ctx.beginPath();

            ctx.arc(
                0, 0, raio,
                0, Math.PI * 2
            );

            ctx.stroke();
        });

        c(0, 0, 6, "#d06ba2");
        c(0, 0, 2, "#f0d9e4");

        r(-10, -10, 4, 2, "#777782");

        ctx.restore();

        olhos(0, -22);
    }

    // ========================================
    // CAIXA DE SOM AMBULANTE
    // ========================================

    function desenharSom(e) {

        r(-17, -48, 34, 44, "#17171d");

        r(-14, -45, 28, 38, "#34343f");

        c(0, -35, 8, "#111116");
        c(0, -35, 3, "#777780");

        const pulsacao =
            10 + Math.sin(frame / 6) * 1.8;

        c(0, -17, pulsacao, "#15151c");
        c(0, -17, 5, "#646471");

        r(-12, -45, 3, 3, "#6ee5a5");
        r(9, -45, 3, 3, "#e98cbd");

        const passo =
            Math.sin(frame / 7) * 3;

        r(-14, -4 + passo, 10, 5, "#22222a");

        r(4, -4 - passo, 10, 5, "#22222a");

        // Notas musicais decorativas.

        if (Math.floor(frame / 25) % 2 === 0) {

            texto(
                "♪",
                22, -43,
                17,
                "#e7bded"
            );
        }
    }

    // ========================================
    // POMBO
    // ========================================

    function desenharPombo(e) {

        const asa =
            Math.sin(frame / 5) * 9;

        c(0, -12, 12, "#8b909b");

        c(10, -19, 7, "#737b87");

        r(15, -20, 7, 3, "#d4aa58");

        c(12, -21, 2, "#25252a");

        ctx.fillStyle = "#626d7c";

        ctx.beginPath();

        ctx.moveTo(-9, -13);
        ctx.lineTo(-19, -18 + asa);
        ctx.lineTo(-6, -3);

        ctx.closePath();
        ctx.fill();

        r(-14, -12, 7, 5, "#505965");

        r(1, -2, 3, 4, "#b77b78");
        r(7, -2, 3, 4, "#b77b78");
    }

    // ========================================
    // DESENHAR INIMIGOS
    // ========================================

    const inimigoAnterior = drawEnemy;

    drawEnemy = function (e) {

        if (
            !faseMadureira016 ||
            !e.tipoMadureira016
        ) {

            return inimigoAnterior(e);
        }

        if (!e.alive) return;

        ctx.save();

        ctx.translate(
            e.x + e.w / 2,
            e.y + e.h
        );

        ctx.scale(
            e.direction < 0 ? -1 : 1,
            1
        );

        switch (e.tipoMadureira016) {

            case "caixa":
                desenharCaixa(e);
                break;

            case "carrinho":
                desenharCarrinho(e);
                break;

            case "disco":
                desenharDisco(e);
                break;

            case "som":
                desenharSom(e);
                break;

            case "pombo":
                desenharPombo(e);
                break;
        }

        ctx.restore();
    };

    // ========================================
    // MOVIMENTO DOS INIMIGOS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (running && faseMadureira016) {

            enemies.forEach(e => {

                if (
                    !e.alive ||
                    !e.tipoMadureira016
                ) return;

                const velocidade =
                    e.velocidadeMadureira016;

                e.x += e.direction *
                    (velocidade - 1.3);

                switch (e.tipoMadureira016) {

                    case "caixa":

                        e.y =
                            e.alturaMadureira016 -
                            Math.max(
                                0,
                                Math.sin(
                                    frame / 22 + e.origin
                                )
                            ) * 40;

                        break;

                    case "pombo":

                        e.y =
                            e.alturaMadureira016 +
                            Math.sin(
                                frame / 24 + e.origin
                            ) * 32;

                        break;

                    case "som":

                        e.y =
                            e.alturaMadureira016 -
                            Math.abs(
                                Math.sin(frame / 12)
                            ) * 9;

                        break;
                }
            });
        }

        return atualizarAnterior(...args);
    };

    // ========================================
    // BALOES DE FALA
    // ========================================

    function balao(frase, x, y) {

        if (!frase) return;

        ctx.font = "bold 11px monospace";

        const largura =
            ctx.measureText(frase).width + 20;

        r(
            x - largura / 2,
            y - 24,
            largura,
            25,
            "#171721"
        );

        r(
            x - largura / 2 + 2,
            y - 22,
            largura - 4,
            21,
            "#fff3d9"
        );

        ctx.fillStyle = "#fff3d9";

        ctx.beginPath();

        ctx.moveTo(x - 5, y - 1);
        ctx.lineTo(x + 5, y - 1);
        ctx.lineTo(x, y + 7);

        ctx.closePath();
        ctx.fill();

        texto(
            frase,
            x, y - 7,
            11,
            "#352b2a"
        );
    }

    // ========================================
    // NPC COMUM
    // ========================================

    function desenharMorador(n, indice) {

        const dancando =
            n.tipo === "dancarino";

        const ritmo =
            Math.sin(frame / 10 + indice * .5);

        const passo =
            dancando ? ritmo * 7 : 0;

        const braco =
            dancando ? ritmo * 13 : 0;

        const altura =
            dancando
                ? Math.abs(ritmo) * 3
                : 0;

        ctx.save();

        ctx.translate(
            n.x,
            GROUND - altura
        );

        // Sombra.

        ctx.fillStyle = "#00000025";

        ctx.beginPath();

        ctx.ellipse(
            0, 1,
            21, 5,
            0, 0, Math.PI * 2
        );

        ctx.fill();

        // Pernas.

        r(-13, -23, 11, 18 + passo, "#3e4b60");
        r(2, -23, 11, 18 - passo, "#3e4b60");

        r(-16, -6 + passo, 15, 6, "#24242b");
        r(2, -6 - passo, 15, 6, "#24242b");

        // Camiseta.

        r(-17, -53, 34, 32, n.roupa);

        r(-14, -50, 5, 26, "#ffffff16");

        // Bracos.

        r(-25, -50 + braco, 9, 20, n.pele);

        r(16, -50 - braco, 9, 20, n.pele);

        // Cabeca.

        r(-12, -77, 24, 25, n.pele);

        r(-13, -80, 26, 9, "#29232a");

        r(-7, -67, 3, 4, "#252329");
        r(5, -67, 3, 4, "#252329");

        r(-4, -58, 9, 2, "#66452f");

        // Vendedor com bone.

        if (n.tipo === "vendedor") {

            r(-15, -82, 30, 9, n.roupa);
            r(-5, -75, 23, 4, n.roupa);
        }

        // Referencias ao samba.

        if (
            n.tipo === "portela" ||
            n.tipo === "imperio"
        ) {

            r(-17, -48, 34, 6, "#ffffff");

            r(-5, -39, 10, 10, "#ffffff");

            texto(
                n.tipo === "portela" ? "P" : "I",
                0, -31,
                9, n.roupa
            );
        }

        ctx.restore();

        // Fala visual quando o jogador se aproxima.

        if (
            Math.abs(player.x - n.x) < 130 &&
            Math.floor(frame / 150 + indice) % 2 === 0
        ) {

            balao(
                n.frase,
                n.x,
                GROUND - 96
            );
        }
    }

    // ========================================
    // REPORTER DOIDAO
    // ========================================

    function desenharReporter(n) {

        const movimento =
            Math.sin(frame / 18) * 3;

        ctx.save();

        ctx.translate(n.x, GROUND);

        // Tenis pretos.

        r(-19, -7, 18, 7, "#1d1d22");
        r(3, -7, 18, 7, "#1d1d22");

        r(-19, -2, 18, 2, "#dedede");
        r(3, -2, 18, 2, "#dedede");

        // Cadarcos.

        r(-14, -6, 8, 2, "#eeeeee");
        r(7, -6, 8, 2, "#eeeeee");

        // Meias.

        r(-13, -17, 10, 11, "#242429");
        r(5, -17, 10, 11, "#242429");

        r(-13, -17, 10, 3, "#b43c42");
        r(5, -17, 10, 3, "#b43c42");

        // Pernas.

        r(-13, -29, 10, 13, n.pele);
        r(5, -29, 10, 13, n.pele);

        // Bermuda jeans.

        r(-17, -47, 34, 20, "#59758b");

        r(-17, -30, 14, 4, "#a6b7bd");
        r(3, -30, 14, 4, "#a6b7bd");

        r(-2, -42, 4, 15, "#405b70");

        // Camisa branca.

        r(-19, -79, 38, 34, "#e8e5dc");

        // Colete preto.

        r(-17, -79, 12, 34, "#29292f");
        r(5, -79, 12, 34, "#29292f");

        r(-4, -74, 8, 25, "#dedbd3");

        // Braco livre.

        r(
            -28,
            -76 + movimento,
            11, 26,
            "#e8e5dc"
        );

        r(
            -27,
            -53 + movimento,
            10, 9,
            n.pele
        );

        // Braco segurando microfone.

        r(18, -76, 12, 20, "#e8e5dc");

        r(
            26,
            -68 + movimento,
            16, 10,
            "#e8e5dc"
        );

        r(
            39,
            -68 + movimento,
            9, 10,
            n.pele
        );

        // Microfone.

        ctx.save();

        ctx.translate(
            44,
            -68 + movimento
        );

        ctx.rotate(.25);

        r(-3, -17, 6, 22, "#25252a");

        c(0, -18, 7, "#505057");

        r(-4, -12, 8, 5, "#c2c2c2");

        ctx.restore();

        // Cabeca.

        r(-14, -107, 28, 30, n.pele);

        // Cabelo.

        r(-16, -112, 32, 13, "#242126");

        r(-16, -104, 5, 12, "#242126");

        r(11, -104, 5, 12, "#242126");

        // Barba.

        r(-13, -88, 26, 13, "#29252a");

        r(-13, -96, 5, 11, "#29252a");
        r(8, -96, 5, 11, "#29252a");

        // Olhos e sobrancelhas.

        r(-9, -99, 7, 2, "#30282a");
        r(3, -99, 7, 2, "#30282a");

        r(-7, -95, 3, 4, "#252126");
        r(5, -95, 3, 4, "#252126");

        // Boca.

        r(-5, -84, 10, 3, "#bc8c72");

        ctx.restore();

        texto(
            "REPORTER DOIDAO",
            n.x,
            GROUND - 122,
            10,
            "#ffdf7b"
        );

        if (Math.abs(player.x - n.x) < 180) {

            const frases = [

                "TAMO AQUI COM ELE",
                "BEIBE BEIBE DO BIRULEIBE",
                "ISSO AQUI E MADUREIRA!",
                "FALA COM SEU PAPAIZINHO"
            ];

            const indice =
                Math.floor(frame / 180) %
                frases.length;

            balao(
                frases[indice],
                n.x,
                GROUND - 145
            );
        }
    }

    // ========================================
    // BANDEIRAS DO SAMBA
    // ========================================

    function bandeira(x, y, cor, nome) {

        r(x, y, 5, 100, "#68666c");

        const onda =
            Math.sin(frame / 30 + x) * 3;

        ctx.fillStyle = cor;

        ctx.beginPath();

        ctx.moveTo(x + 5, y + 5);

        ctx.lineTo(
            x + 105,
            y + 8 + onda
        );

        ctx.lineTo(
            x + 105,
            y + 65 + onda
        );

        ctx.lineTo(x + 5, y + 62);

        ctx.closePath();
        ctx.fill();

        r(x + 5, y + 28, 100, 10, "#ffffff");

        texto(
            nome,
            x + 55,
            y + 25,
            11,
            "#ffffff"
        );

        texto(
            "MADUREIRA",
            x + 55,
            y + 54,
            10,
            "#ffffff"
        );
    }

    // ========================================
    // DECORACAO E NPCS NO CENARIO
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        fundoAnterior(...args);

        if (!faseMadureira016) return;

        ctx.save();

        ctx.translate(-camera, 0);

        // Bandeiras decorativas.

        bandeira(
            1830, 265,
            "#3479bd",
            "PORTELA"
        );

        bandeira(
            2180, 265,
            "#278c52",
            "IMPERIO"
        );

        // Placa do viaduto.

        r(2520, 235, 270, 40, "#39657b");

        r(2524, 239, 262, 32, "#487c94");

        texto(
            "VIADUTO NEGRAO DE LIMA",
            2655, 259,
            13,
            "#ffffff"
        );

        // NPCs sem colisao.

        moradores.forEach((n, i) => {

            if (
                n.x < camera - 150 ||
                n.x > camera + W + 150
            ) return;

            if (n.tipo === "reporter") {

                desenharReporter(n);

            } else {

                desenharMorador(n, i);
            }
        });

        ctx.restore();
    };

    // ========================================
    // CARREGAMENTO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        const resultado =
            carregarAnterior(...args);

        if (faseMadureira016) {

            povoarMadureira();
        }

        return resultado;
    };

    console.log(
        "SUPER CRIA 0.16.1 - PERSONAGENS DE MADUREIRA OK!"
    );

})();
