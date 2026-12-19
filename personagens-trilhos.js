
// ============================================
// SUPER CRIA 0.17.1
// VIDA NOS TRILHOS
// ============================================

(function () {

    const tipos = {

        bilhete: {
            w: 32,
            h: 28,
            velocidade: 1.8
        },

        mala: {
            w: 38,
            h: 38,
            velocidade: 3.1
        },

        catraca: {
            w: 42,
            h: 48,
            velocidade: 1.4
        },

        relogio: {
            w: 36,
            h: 36,
            velocidade: 2.0
        },

        pombo: {
            w: 32,
            h: 25,
            velocidade: 2.2
        }
    };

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

            tipoTrilhos017: tipo,

            velocidadeTrilhos017:
                config.velocidade,

            alturaTrilhos017:
                GROUND - config.h - altura
        });
    }

    function povoarTrilhos() {

        enemies = [];

        [

            [350, "bilhete"],
            [680, "mala"],
            [950, "pombo", 100],
            [1100, "catraca"],

            [1450, "mala"],
            [1660, "bilhete"],
            [1880, "relogio"],
            [2100, "pombo", 120],
            [2300, "mala"],

            [2650, "catraca"],
            [2820, "bilhete"],
            [3020, "relogio"],
            [3250, "mala"],
            [3480, "catraca"],

            [3850, "bilhete"],
            [4050, "mala"],
            [4300, "relogio"],
            [4500, "catraca"],
            [4700, "pombo", 110],
            [4860, "mala"]

        ].forEach(([x, tipo, altura]) => {

            criarInimigo(
                x, tipo, altura || 0
            );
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

    function olhos(x, y) {

        r(x - 8, y, 6, 8, "#ffffff");
        r(x + 3, y, 6, 8, "#ffffff");

        r(x - 5, y + 2, 3, 5, "#25252b");
        r(x + 6, y + 2, 3, 5, "#25252b");
    }

    // ========================================
    // BILHETE REBELDE
    // ========================================

    function desenharBilhete() {

        r(-16, -28, 32, 25, "#e9ce78");

        r(-13, -25, 26, 19, "#f5e4aa");

        r(-16, -24, 32, 5, "#367e9b");

        r(-11, -9, 22, 3, "#9c885d");

        olhos(0, -17);

        r(-12, -4, 9, 5, "#364450");
        r(4, -4, 9, 5, "#364450");
    }

    // ========================================
    // MALA AMBULANTE
    // ========================================

    function desenharMala() {

        r(-7, -42, 14, 8, "#343b45");

        r(-4, -39, 8, 5, "#9ca6ac");

        r(-19, -35, 38, 31, "#384d72");

        r(-15, -31, 30, 23, "#5877a3");

        r(-12, -33, 4, 27, "#c0c8d0");

        r(8, -33, 4, 27, "#c0c8d0");

        olhos(0, -25);

        c(-12, -3, 5, "#20252c");

        c(12, -3, 5, "#20252c");

        c(-12, -3, 2, "#b9c2c8");

        c(12, -3, 2, "#b9c2c8");
    }

    // ========================================
    // CATRACA ROBOTICA
    // ========================================

    function desenharCatraca() {

        r(-18, -48, 36, 43, "#647782");

        r(-15, -45, 30, 35, "#a7b6bd");

        r(-18, -48, 36, 9, "#d4dce0");

        r(-10, -45, 20, 4, "#75dca5");

        olhos(0, -32);

        ctx.save();

        ctx.translate(0, -17);

        ctx.rotate(frame / 16);

        for (let i = 0; i < 3; i++) {

            ctx.rotate(Math.PI * 2 / 3);

            r(0, -3, 24, 6, "#4e5c65");

            r(0, -3, 24, 2, "#d0d9df");
        }

        ctx.restore();

        c(0, -17, 6, "#52636e");

        r(-16, -6, 12, 6, "#303a42");

        r(4, -6, 12, 6, "#303a42");
    }

    // ========================================
    // RELOGIO MALUCO
    // ========================================

    function desenharRelogio() {

        c(0, -18, 18, "#3b4c5b");

        c(0, -18, 14, "#e5e8df");

        for (let i = 0; i < 12; i++) {

            const angulo =
                i * Math.PI / 6;

            c(

                Math.cos(angulo) * 11,

                -18 + Math.sin(angulo) * 11,

                1.2,

                "#45515a"
            );
        }

        ctx.save();

        ctx.translate(0, -18);

        ctx.rotate(frame / 12);

        r(-1, -11, 2, 11, "#c84d4d");

        ctx.restore();

        ctx.save();

        ctx.translate(0, -18);

        ctx.rotate(frame / 70);

        r(-2, -7, 4, 7, "#35424c");

        ctx.restore();

        c(0, -18, 2, "#35424c");

        r(-13, -3, 9, 5, "#303941");

        r(4, -3, 9, 5, "#303941");
    }

    // ========================================
    // POMBO DA ESTACAO
    // ========================================

    function desenharPombo() {

        const asa =
            Math.sin(frame / 5) * 9;

        c(0, -12, 12, "#9299a4");

        c(10, -19, 7, "#737f8c");

        r(15, -20, 7, 3, "#d4ac58");

        c(12, -21, 2, "#24252b");

        ctx.fillStyle = "#626e7d";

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

            !faseTrilhos017 ||

            !e.tipoTrilhos017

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

        switch (e.tipoTrilhos017) {

            case "bilhete":
                desenharBilhete();
                break;

            case "mala":
                desenharMala();
                break;

            case "catraca":
                desenharCatraca();
                break;

            case "relogio":
                desenharRelogio();
                break;

            case "pombo":
                desenharPombo();
                break;
        }

        ctx.restore();
    };

    // ========================================
    // MOVIMENTACAO
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (running && faseTrilhos017) {

            enemies.forEach(e => {

                if (

                    !e.alive ||

                    !e.tipoTrilhos017

                ) return;

                e.x += e.direction *

                    (e.velocidadeTrilhos017 - 1.3);

                switch (e.tipoTrilhos017) {

                    case "bilhete":

                        e.y =

                            e.alturaTrilhos017 -

                            Math.abs(

                                Math.sin(
                                    frame / 19 + e.origin
                                )

                            ) * 20;

                        break;

                    case "relogio":

                        e.y =

                            e.alturaTrilhos017 -

                            Math.max(

                                0,

                                Math.sin(
                                    frame / 28 + e.origin
                                )

                            ) * 45;

                        break;

                    case "pombo":

                        e.y =

                            e.alturaTrilhos017 +

                            Math.sin(
                                frame / 25 + e.origin
                            ) * 35;

                        break;
                }
            });
        }

        return atualizarAnterior(...args);
    };

    // ========================================
    // PASSAGEIROS E FUNCIONARIOS
    // ========================================

    const passageiros = [

        [180, "funcionario", "#a97855", "#35688d",
         "BEM-VINDO, CRIA!"],

        [550, "estudante", "#86563b", "#bd6d55",
         "PARTIU ESCOLA!"],

        [850, "passageiro", "#d1a17c", "#639b80",
         "BOM DIA!"],

        [1080, "passageiro", "#805338", "#b89a54",
         "BOA VIAGEM!"],

        [1500, "funcionario", "#b78260", "#35688d",
         "RESPEITE A SINALIZACAO!"],

        [1950, "passageiro", "#744a34", "#9b6db4",
         "SALVE, CRIA!"],

        [2200, "estudante", "#bc8a63", "#517ca5",
         "BORA PRO CENTRO!"],

        [2670, "funcionario", "#946447", "#285d8b",
         "AGUARDE NA PLATAFORMA!"],

        [3000, "passageiro", "#c99670", "#c19d54",
         "HOJE O DIA TA CORRIDO!"],

        [3350, "passageiro", "#815439", "#589d91",
         "PROXIMA PARADA, CENTRO!"],

        [3850, "funcionario", "#d0a17b", "#285d8b",
         "TERMINAL DE INTEGRACAO!"],

        [4180, "estudante", "#946344", "#9b75b6",
         "PARTIU!"],

        [4480, "maquinista", "#ad7954", "#354e6c",
         "BOA VIAGEM, CRIA!"],

        [4830, "passageiro", "#76513c", "#c07855",
         "ATE A PROXIMA!"]
    ];

    // ========================================
    // BALOES
    // ========================================

    function balao(frase, x, y) {

        ctx.font = "bold 11px monospace";

        const w =
            ctx.measureText(frase).width + 20;

        r(

            x - w / 2,

            y - 24,

            w, 25,

            "#34434e"
        );

        r(

            x - w / 2 + 2,

            y - 22,

            w - 4, 21,

            "#f1f3ee"
        );

        ctx.fillStyle = "#f1f3ee";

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
            "#30414c"
        );
    }

    // ========================================
    // DESENHAR NPC
    // ========================================

    function desenharPassageiro(n, indice) {

        const [

            baseX,
            tipo,
            pele,
            roupa,
            frase

        ] = n;

        const funcionario =

            tipo === "funcionario" ||

            tipo === "maquinista";

        const movimento = funcionario

            ? 0

            : Math.sin(
                frame / 90 + indice
            ) * 35;

        const x = baseX + movimento;

        const passo = funcionario

            ? 0

            : Math.sin(
                frame / 9 + indice
            ) * 4;

        ctx.save();

        ctx.translate(x, GROUND);

        // Sombra.

        ctx.fillStyle = "#00000022";

        ctx.beginPath();

        ctx.ellipse(

            0, 1, 20, 5,

            0, 0, Math.PI * 2
        );

        ctx.fill();

        // Mochila.

        if (tipo === "estudante") {

            r(-24, -53, 15, 30, "#414b60");

            r(-22, -42, 11, 15, "#68778d");
        }

        // Calca.

        r(-13, -25, 11, 19 + passo, "#46536a");

        r(2, -25, 11, 19 - passo, "#46536a");

        // Sapatos.

        r(-16, -6 + passo, 15, 6, "#252b33");

        r(2, -6 - passo, 15, 6, "#252b33");

        // Camisa.

        r(-17, -55, 34, 31, roupa);

        r(-14, -52, 5, 25, "#ffffff18");

        // Bracos.

        r(-25, -51 + passo, 9, 21, pele);

        r(16, -51 - passo, 9, 21, pele);

        // Cabeca.

        r(-12, -79, 24, 25, pele);

        r(-13, -82, 26, 9, "#30282a");

        r(-7, -69, 3, 4, "#29252b");

        r(5, -69, 3, 4, "#29252b");

        r(-4, -60, 9, 2, "#77503b");

        // Uniformes.

        if (funcionario) {

            r(-15, -84, 30, 10, roupa);

            r(-5, -76, 23, 4, "#263b50");

            r(-5, -82, 10, 3, "#e3c36b");

            r(6, -49, 8, 10, "#e4e8eb");

            r(7, -48, 6, 3, "#79a4bb");

            r(-17, -33, 34, 4, "#263b50");
        }

        // Maquinista.

        if (tipo === "maquinista") {

            r(-2, -53, 4, 20, "#d4b85e");

            r(-9, -54, 18, 4, "#e1e7ea");
        }

        // Mala decorativa.

        if (tipo === "passageiro" && indice % 2 === 0) {

            r(24, -25, 19, 23, "#52657c");

            r(29, -36, 3, 12, "#9da9b0");

            r(29, -36, 10, 3, "#59636c");

            c(28, -2, 3, "#30343b");

            c(40, -2, 3, "#30343b");
        }

        ctx.restore();

        if (

            Math.abs(player.x - x) < 125 &&

            Math.floor(frame / 150 + indice) % 2 === 0

        ) {

            balao(frase, x, GROUND - 99);
        }
    }

    // ========================================
    // PAINEIS ELETRONICOS
    // ========================================

    function painel(x, y, nome) {

        r(x, y, 280, 65, "#39434b");

        r(x + 5, y + 5, 270, 55, "#111d25");

        texto(

            "PROXIMA PARADA",

            x + 140,

            y + 21,

            12,

            "#83c8e8"
        );

        texto(

            nome,

            x + 140,

            y + 44,

            19,

            "#f4c963"
        );

        const luz =

            Math.floor(frame / 30) % 2

                ? "#69e3ac"

                : "#365b50";

        c(x + 15, y + 15, 4, luz);
    }

    // ========================================
    // MAPA DECORATIVO
    // ========================================

    function mapaEstacoes(x, y) {

        r(x, y, 310, 95, "#eef1ed");

        r(x, y, 310, 22, "#34688c");

        texto(

            "TRILHOS CARIOCAS",

            x + 155,

            y + 15,

            13,

            "#ffffff"
        );

        const nomes = [

            "MADUREIRA",

            "MEIER",

            "MARACANA",

            "CENTRAL"
        ];

        r(x + 35, y + 47, 240, 5, "#348da7");

        nomes.forEach((nome, i) => {

            const xx = x + 35 + i * 80;

            c(xx, y + 49, 7, "#348da7");

            c(xx, y + 49, 4, "#ffffff");

            texto(

                nome,

                xx,

                y + 73 + (i % 2) * 12,

                9,

                "#3e5665"
            );
        });
    }

    // ========================================
    // RELOGIO DA ESTACAO
    // ========================================

    function relogioEstacao(x, y) {

        c(x, y, 28, "#586b78");

        c(x, y, 23, "#f0f0e8");

        for (let i = 0; i < 12; i++) {

            const a = i * Math.PI / 6;

            c(

                x + Math.cos(a) * 19,

                y + Math.sin(a) * 19,

                1.5,

                "#4e5d67"
            );
        }

        ctx.save();

        ctx.translate(x, y);

        ctx.rotate(frame / 300);

        r(-1, -18, 2, 18, "#b74c4c");

        ctx.restore();

        ctx.save();

        ctx.translate(x, y);

        ctx.rotate(-Math.PI / 3);

        r(-2, -12, 4, 12, "#35434d");

        ctx.restore();

        c(x, y, 3, "#35434d");
    }

    // ========================================
    // AVISOS DECORATIVOS
    // ========================================

    function aviso(x, y, frase) {

        r(x, y, 190, 32, "#e7d38a");

        r(x + 3, y + 3, 184, 26, "#f2e4af");

        texto(

            frase,

            x + 95,

            y + 21,

            10,

            "#5e5033"
        );
    }

    // ========================================
    // INTEGRAR AO CENARIO
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        fundoAnterior(...args);

        if (!faseTrilhos017) return;

        ctx.save();

        ctx.translate(-camera, 0);

        painel(380, 210, "CENTRAL");

        painel(2700, 135, "URUGUAIANA");

        painel(4070, 170, "CENTRO DO RIO");

        mapaEstacoes(1550, 190);

        mapaEstacoes(4500, 210);

        relogioEstacao(750, 220);

        relogioEstacao(3200, 145);

        relogioEstacao(4700, 180);

        aviso(

            930, 395,

            "RESPEITE A FAIXA"
        );

        aviso(

            2900, 395,

            "AGUARDE NA PLATAFORMA"
        );

        aviso(

            4600, 395,

            "BOA VIAGEM!"
        );

        // Passageiros sem colisao.

        passageiros.forEach((n, i) => {

            if (

                n[0] < camera - 150 ||

                n[0] > camera + W + 150

            ) return;

            desenharPassageiro(n, i);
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

        if (faseTrilhos017) {

            povoarTrilhos();
        }

        return resultado;
    };

    console.log(

        "SUPER CRIA 0.17.1 - VIDA NOS TRILHOS OK!"
    );

})();
