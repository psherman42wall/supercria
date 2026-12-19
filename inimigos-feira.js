// ============================================
// SUPER CRIA 0.15.2 - CONFUSAO NA FEIRA
// ============================================

(function () {

    const tipos = {
        galo: {
            w: 32,
            h: 34,
            velocidade: 1.7
        },

        bode: {
            w: 49,
            h: 39,
            velocidade: 2.2
        },

        papagaio: {
            w: 36,
            h: 27,
            velocidade: 1.9
        },

        melancia: {
            w: 30,
            h: 30,
            velocidade: 2.8
        }
    };

    function criarInimigoFeira(x, tipo, altura = 0) {

        const config = tipos[tipo];

        enemies.push({
            x: x,
            y: GROUND - config.h - altura,
            w: config.w,
            h: config.h,
            origin: x,
            direction: -1,
            alive: true,

            tipoFeira015: tipo,
            velocidadeFeira015: config.velocidade,
            alturaBase015: GROUND - config.h - altura
        });
    }

    // ========================================
    // DISTRIBUICAO DOS INIMIGOS
    // ========================================

    function povoarFeira015() {

        enemies = [];

        const distribuicao = [

            // Inicio - dificuldade leve

            [380, "galo"],
            [710, "galo"],
            [940, "papagaio", 100],

            // Segundo setor

            [1350, "galo"],
            [1560, "bode"],
            [1760, "melancia"],
            [1930, "papagaio", 120],
            [2080, "galo"],

            // Terceiro setor

            [2490, "bode"],
            [2660, "galo"],
            [2830, "papagaio", 100],
            [3020, "melancia"],
            [3200, "bode"],
            [3320, "galo"],

            // Reta final

            [3690, "melancia"],
            [3880, "bode"],
            [4080, "papagaio", 110],
            [4250, "galo"],
            [4480, "melancia"],
            [4650, "bode"],
            [4800, "galo"]

        ];

        distribuicao.forEach(
            ([x, tipo, altura]) => {

                criarInimigoFeira(
                    x,
                    tipo,
                    altura || 0
                );
            }
        );
    }

    // ========================================
    // GALO INVOCADO
    // ========================================

    function desenharGalo015(e) {

        const passo =
            Math.sin(frame / 4) * 3;

        // Patas

        rect(-9 + passo, -9, 4, 9, "#ad722b");
        rect(5 - passo, -9, 4, 9, "#ad722b");

        rect(-11 + passo, -3, 9, 3, "#e3ad42");
        rect(3 - passo, -3, 9, 3, "#e3ad42");

        // Rabo

        artPolygon([
            [-9, -12],
            [-23, -23],
            [-21, -36],
            [-13, -28],
            [-5, -17]
        ], "#263c3e");

        // Corpo

        rect(-15, -27, 29, 19, "#78462b");
        rect(-13, -25, 25, 15, "#d29a51");
        rect(-11, -24, 18, 5, "#edc078");

        // Asa

        rect(-12, -20, 19, 10, "#9c5c32");
        rect(-10, -18, 14, 5, "#bb7840");

        // Pescoco e cabeca

        rect(5, -35, 13, 24, "#e3c28b");
        rect(7, -37, 15, 15, "#f2d49b");

        // Crista

        rect(8, -43, 4, 8, "#bf3338");
        rect(13, -46, 4, 11, "#df4143");
        rect(18, -42, 4, 7, "#bf3338");

        // Bico

        artPolygon([
            [22, -32],
            [31, -28],
            [22, -25]
        ], "#e7a537");

        rect(19, -23, 5, 7, "#be343b");

        // Olho

        rect(16, -34, 5, 5, "#302720");
        rect(17, -34, 2, 2, "#ffffff");
    }

    // ========================================
    // BODE ARRETADO
    // ========================================

    function desenharBode015(e) {

        const passo =
            Math.sin(frame / 4) * 4;

        // Patas

        rect(-19 + passo, -18, 7, 18, "#594536");
        rect(12 - passo, -18, 7, 18, "#594536");

        rect(-17 - passo, -15, 7, 15, "#806b51");
        rect(14 + passo, -15, 7, 15, "#806b51");

        // Cascos

        rect(-18 - passo, -5, 9, 5, "#332e2a");
        rect(13 + passo, -5, 9, 5, "#332e2a");

        // Rabo

        rect(-29, -34, 9, 6, "#d6c6a4");
        rect(-31, -39, 6, 10, "#b6a382");

        // Corpo

        rect(-24, -39, 46, 25, "#6b5947");
        rect(-22, -37, 42, 21, "#c8b89b");
        rect(-20, -36, 35, 7, "#e5d7bb");

        // Pelo

        for (let i = 0; i < 7; i++) {

            rect(
                -19 + i * 5,
                -20,
                3,
                5,
                "#9f8d72"
            );
        }

        // Cabeca

        rect(12, -47, 23, 27, "#79664e");
        rect(14, -45, 19, 23, "#b9a688");

        // Chifres

        artPolygon([
            [15, -45],
            [9, -57],
            [13, -64],
            [18, -55],
            [21, -46]
        ], "#ddd0ad");

        artPolygon([
            [27, -45],
            [24, -58],
            [29, -61],
            [33, -48]
        ], "#a99b80");

        // Orelha

        rect(7, -43, 10, 7, "#a18c6c");

        // Focinho

        rect(26, -32, 13, 11, "#ddd0b7");
        rect(35, -31, 5, 5, "#493c31");

        // Olho

        rect(26, -41, 6, 5, "#332b24");
        rect(28, -41, 2, 2, "#ffffff");

        // Barba

        artPolygon([
            [23, -23],
            [32, -23],
            [26, -10]
        ], "#88765c");
    }

    // ========================================
    // PAPAGAIO FOLGADO
    // ========================================

    function desenharPapagaio015(e) {

        const asa =
            Math.sin(frame / 3) * 14;

        // Cauda

        artPolygon([
            [-8, -14],
            [-29, 4],
            [-19, -17]
        ], "#236c65");

        // Corpo

        rect(-15, -26, 29, 21, "#245d40");
        rect(-13, -24, 25, 17, "#55a64d");
        rect(-8, -22, 17, 7, "#8bc75c");

        // Asa animada

        artPolygon([
            [-11, -20],
            [-24, -25 - asa],
            [-8, -31 - asa],
            [7, -19],
            [-1, -10]
        ], "#28794e");

        // Cabeca

        rect(5, -35, 21, 22, "#429b49");
        rect(8, -33, 15, 9, "#b4d55d");

        // Rosto

        rect(16, -30, 9, 10, "#e8e6c5");

        // Olho

        rect(19, -29, 4, 5, "#26342c");

        // Bico

        artPolygon([
            [25, -29],
            [34, -26],
            [29, -18],
            [24, -23]
        ], "#d6a23c");
    }

    // ========================================
    // MELANCIA DESGOVERNADA
    // ========================================

    function desenharMelancia015(e) {

        ctx.save();

        ctx.translate(0, -15);
        ctx.rotate(e.x / 13);

        circle(0, 0, 17, "#254a35");
        circle(0, 0, 15, "#639747");

        ctx.save();

        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.clip();

        for (let i = -2; i <= 2; i++) {

            artPolygon([
                [i * 8 - 3, -17],
                [i * 8 + 2, -7],
                [i * 8 - 2, 5],
                [i * 8 + 3, 17],
                [i * 8 - 2, 17],
                [i * 8 - 7, 5],
                [i * 8 - 3, -7]
            ], "#326a3c");
        }

        ctx.restore();

        rect(-7, -10, 8, 3, "#b1cb78");

        ctx.restore();
    }

    // ========================================
    // INTEGRACAO GRAFICA
    // ========================================

    const desenharAnterior = drawEnemy;

    drawEnemy = function (e, ...args) {

        if (!faseFeira015 || !e.tipoFeira015) {

            return desenharAnterior(e, ...args);
        }

        if (!e.alive) return;

        ctx.save();

        ctx.translate(
            e.x + e.w / 2,
            e.y + e.h
        );

        ctx.scale(e.direction || 1, 1);

        switch (e.tipoFeira015) {

            case "galo":
                desenharGalo015(e);
                break;

            case "bode":
                desenharBode015(e);
                break;

            case "papagaio":
                desenharPapagaio015(e);
                break;

            case "melancia":
                desenharMelancia015(e);
                break;
        }

        ctx.restore();
    };

    // ========================================
    // MOVIMENTACAO DOS INIMIGOS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (running && faseFeira015) {

            enemies.forEach(e => {

                if (!e.alive || !e.tipoFeira015) {
                    return;
                }

                const distancia =
                    Math.abs(player.x - e.x);

                let velocidade =
                    e.velocidadeFeira015;

                // Galo acelera perto do jogador

                if (
                    e.tipoFeira015 === "galo" &&
                    distancia < 130
                ) {
                    velocidade += 1.2;
                }

                // Bode alterna o ritmo

                if (e.tipoFeira015 === "bode") {

                    velocidade +=
                        Math.sin(frame / 30) * .8;
                }

                // Papagaio voa em ondas

                if (e.tipoFeira015 === "papagaio") {

                    e.y = e.alturaBase015 +
                        Math.sin(
                            frame / 25 + e.origin
                        ) * 35;
                }

                // Complementa a velocidade
                // original do game.js.

                e.x += e.direction *
                    (velocidade - 1.3);
            });
        }

        return atualizarAnterior(...args);
    };

    // ========================================
    // CARREGAMENTO DA FEIRA
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        const resultado =
            carregarAnterior(...args);

        if (faseFeira015) {
            povoarFeira015();
        }

        return resultado;
    };

    console.log(
        "SUPER CRIA 0.15.2 - INIMIGOS DA FEIRA OK!"
    );

})();