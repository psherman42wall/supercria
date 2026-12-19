
// ============================================
// SUPER CRIA 0.20.1 - CARNAVAL VIVO
// ============================================

(function () {

    const tipos = {

        mestreSala: {
            w: 34, h: 46,
            velocidade: 3.2,
            cor: "#4279bc"
        },

        portaBandeira: {
            w: 44, h: 48,
            velocidade: 2.2,
            cor: "#c64c80"
        },

        baiana: {
            w: 52, h: 43,
            velocidade: 1.8,
            cor: "#f1e5cc"
        },

        ritmista: {
            w: 38, h: 44,
            velocidade: 1.5,
            cor: "#53966d"
        },

        passista: {
            w: 32, h: 44,
            velocidade: 3.4,
            cor: "#a86ac8"
        },

        surdo: {
            w: 34, h: 34,
            velocidade: 2.7,
            cor: "#bd8b42"
        }
    };

    let pessoas = [];
    let ondas = [];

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

    function texto(t, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = "center";

        ctx.fillStyle = cor;

        ctx.fillText(t, x, y);
    }

    // ========================================
    // CRIAR INIMIGOS
    // ========================================

    function criarInimigo(x, tipo, altura = 0) {

        const t = tipos[tipo];

        if (!t) return null;

        const e = {

            x,

            y: GROUND - t.h - altura,

            w: t.w,

            h: t.h,

            origin: x,

            direction: -1,

            alive: true,

            tipoCarnaval020: tipo,

            velocidadeCarnaval020: t.velocidade,

            alturaCarnaval020: altura,

            ataque020: 120 + Math.random() * 120,

            faseAnimacao020: Math.random() * 100
        };

        enemies.push(e);

        return e;
    }

    // Permite reutilizar os inimigos
    // durante a futura batalha do chefao.

    window.criarInimigoCarnaval020 = criarInimigo;

    // ========================================
    // DISTRIBUICAO DOS INIMIGOS
    // ========================================

    function povoarSambodromo() {

        enemies = [];

        ondas = [];

        pessoas = [];

        [

            [350, "mestreSala"],

            [550, "surdo"],

            [790, "portaBandeira"],

            [1190, "baiana"],

            [1400, "mestreSala"],

            [1640, "ritmista"],

            [1780, "passista"],

            [2130, "surdo"],

            [2330, "portaBandeira"],

            [2480, "ritmista"],

            [2730, "passista"],

            [3090, "baiana"],

            [3260, "mestreSala"],

            [3450, "ritmista"],

            [3600, "portaBandeira"],

            [3720, "passista"],

            [3980, "surdo"],

            [4180, "mestreSala"]

        ].forEach(([x, tipo]) => {

            criarInimigo(x, tipo);
        });

        // NPCs decorativos.

        pessoas = [

            {
                x: 160,
                tipo: "mate",
                cor: "#d4a33f",
                fala: "MATE GELADO!"
            },

            {
                x: 440,
                tipo: "foliao",
                cor: "#b7559a",
                fala: "PARTIU DESFILE!"
            },

            {
                x: 690,
                tipo: "fotografo",
                cor: "#526d88",
                fala: "OLHA A FOTO!"
            },

            {
                x: 1300,
                tipo: "foliao",
                cor: "#c45b63",
                fala: "E CARNAVAL!"
            },

            {
                x: 1550,
                tipo: "ritmista",
                cor: "#659d6e",
                fala: "SEGURA A BATERIA!"
            },

            {
                x: 2180,
                tipo: "foliao",
                cor: "#a16fc6",
                fala: "QUE DESFILE LINDO!"
            },

            {
                x: 2600,
                tipo: "mate",
                cor: "#d7b449",
                fala: "OLHA O MATE!"
            },

            {
                x: 3170,
                tipo: "fotografo",
                cor: "#59778d",
                fala: "SORRI, CRIA!"
            },

            {
                x: 3500,
                tipo: "ritmista",
                cor: "#58956e",
                fala: "VAI, BATERIA!"
            },

            {
                x: 4090,
                tipo: "foliao",
                cor: "#b85d9d",
                fala: "CUIDADO COM O REI!"
            },

            {
                x: 4350,
                tipo: "ritmista",
                cor: "#d2a94c",
                fala: "O REI ESTA LOGO ALI!"
            }
        ];
    }

    // ========================================
    // PLUMAS CARNAVALESCAS
    // ========================================

    function plumas(x, y, cor) {

        for (let i = -2; i <= 2; i++) {

            poligono([

                [x, y + 20],

                [x + i * 10, y - 12 + Math.abs(i) * 4],

                [x + i * 5 + 4, y + 3]

            ], i % 2 ? "#e7c65b" : cor);
        }
    }

    // ========================================
    // ROSTO
    // ========================================

    function rosto(x, y, pele = "#c59168") {

        r(x, y, 14, 13, pele);

        r(x + 2, y + 4, 3, 3, "#25252d");

        r(x + 9, y + 4, 3, 3, "#25252d");

        r(x + 5, y + 10, 5, 2, "#81523e");
    }

    // ========================================
    // MESTRE-SALA
    // ========================================

    function desenharMestreSala(e) {

        const passo = Math.sin(frame / 4) * 3;

        plumas(17, 0, "#4279bc");

        r(5, 32, 9, 11 + passo, "#e8e0d1");

        r(20, 32, 9, 11 - passo, "#e8e0d1");

        r(3, 41, 12, 5, "#35354c");

        r(19, 41, 12, 5, "#35354c");

        r(5, 14, 24, 20, "#4279bc");

        r(5, 14, 24, 4, "#e7c45d");

        poligono([

            [8, 15],

            [25, 15],

            [17, 29]

        ], "#f0e6cf");

        rosto(10, 1);

        r(8, 0, 18, 5, "#e7c45d");

        // Bracos giratorios.

        const giro = Math.sin(frame / 5) * 6;

        r(0, 17 + giro, 6, 15, "#4279bc");

        r(28, 17 - giro, 6, 15, "#4279bc");
    }

    // ========================================
    // PORTA-BANDEIRA
    // ========================================

    function desenharPortaBandeira(e) {

        const giro = Math.sin(frame / 6) * 4;

        plumas(19, 2, "#c64c80");

        rosto(12, 2);

        r(10, 15, 20, 14, "#c64c80");

        poligono([

            [10, 25],

            [30, 25],

            [43 + giro, 44],

            [22, 48],

            [0 - giro, 44]

        ], "#c64c80");

        poligono([

            [14, 27],

            [26, 27],

            [35, 42],

            [8, 42]

        ], "#efcc71");

        r(6, 42, 30, 4, "#f4e4bd");

        // Bandeira.

        r(35, -10, 3, 45, "#c3a25e");

        poligono([

            [38, -10],

            [62 + giro, -4],

            [59 + giro, 15],

            [38, 9]

        ], "#b74b78");

        c(47 + giro / 2, 2, 5, "#f1d66f");
    }

    // ========================================
    // BAIANA
    // ========================================

    function desenharBaiana(e) {

        const giro = Math.sin(frame / 5) * 4;

        rosto(19, 1);

        c(26, 2, 10, "#eee6d6");

        r(17, 13, 18, 12, "#eee6d6");

        poligono([

            [17, 20],

            [35, 20],

            [52 + giro, 39],

            [26, 43],

            [0 - giro, 39]

        ], "#f1e5cc");

        r(6, 32, 40, 3, "#d7b65e");

        r(2, 38, 48, 3, "#d7b65e");

        c(26, 17, 4, "#d9b654");

        for (let i = 0; i < 4; i++) {

            r(

                8 + i * 10 + giro,

                27, 2, 10,

                "#c7bba5"
            );
        }
    }

    // ========================================
    // RITMISTA
    // ========================================

    function desenharRitmista(e) {

        const passo = Math.sin(frame / 7) * 2;

        r(7, 31, 9, 13 + passo, "#384959");

        r(23, 31, 9, 13 - passo, "#384959");

        r(5, 14, 28, 22, "#53966d");

        rosto(12, 1);

        r(10, 0, 18, 5, "#e4c65e");

        // Instrumento.

        r(3, 23, 32, 15, "#ba8843");

        r(3, 23, 32, 5, "#f0dfb4");

        r(3, 36, 32, 3, "#e4bd57");

        for (let i = 0; i < 4; i++) {

            r(7 + i * 8, 28, 2, 8, "#f1d994");
        }

        // Aviso antes do ataque.

        if (e.ataque020 < 35) {

            ctx.globalAlpha = .4 +
                Math.sin(frame / 2) * .3;

            c(19, 26, 18, "#ffe17b");

            ctx.globalAlpha = 1;

            texto("!", 19, -9, 15, "#ffe17b");
        }
    }

    // ========================================
    // PASSISTA
    // ========================================

    function desenharPassista(e) {

        plumas(16, 3, "#a86ac8");

        rosto(9, 2);

        r(7, 15, 18, 17, "#a86ac8");

        r(5, 18, 22, 4, "#e7c35e");

        r(4, 29, 24, 6, "#e7c35e");

        r(6, 35, 7, 9, "#b98561");

        r(19, 35, 7, 9, "#b98561");

        r(4, 41, 10, 3, "#a86ac8");

        r(18, 41, 10, 3, "#a86ac8");

        r(0, 12, 6, 16, "#d3a17b");

        r(26, 12, 6, 16, "#d3a17b");
    }

    // ========================================
    // SURDO ENCANTADO
    // ========================================

    function desenharSurdo(e) {

        r(2, 5, 30, 25, "#a74765");

        r(0, 0, 34, 7, "#f1e1b7");

        r(0, 27, 34, 7, "#d9b052");

        for (let i = 0; i < 4; i++) {

            r(5 + i * 8, 8, 2, 18, "#e7c76e");
        }

        r(7, 13, 7, 6, "#ffffff");

        r(20, 13, 7, 6, "#ffffff");

        r(10, 14, 4, 5, "#29252e");

        r(20, 14, 4, 5, "#29252e");

        r(13, 23, 9, 3, "#4e263d");
    }

    // ========================================
    // DESENHAR INIMIGOS
    // ========================================

    const desenharAnterior = drawEnemy;

    drawEnemy = function (e) {

        if (

            !faseSambodromo020 ||

            !e.tipoCarnaval020

        ) {

            return desenharAnterior(e);
        }

        if (!e.alive) return;

        ctx.save();

        ctx.translate(e.x, e.y);

        if (e.direction < 0) {

            ctx.translate(e.w, 0);

            ctx.scale(-1, 1);
        }

        switch (e.tipoCarnaval020) {

            case "mestreSala":

                desenharMestreSala(e);
                break;

            case "portaBandeira":

                desenharPortaBandeira(e);
                break;

            case "baiana":

                desenharBaiana(e);
                break;

            case "ritmista":

                desenharRitmista(e);
                break;

            case "passista":

                desenharPassista(e);
                break;

            case "surdo":

                desenharSurdo(e);
                break;
        }

        ctx.restore();
    };

    // ========================================
    // NPCS DECORATIVOS
    // ========================================

    function desenharNPC(p) {

        const x = p.x;

        const y = GROUND - 48;

        const movimento =

            Math.sin(frame / 12 + x) * 2;

        ctx.save();

        ctx.translate(x, y + movimento);

        // Sombra.

        c(0, 45, 15, "#292b3944");

        // Pernas.

        r(-10, 29, 8, 16, "#3b485b");

        r(3, 29, 8, 16, "#3b485b");

        // Camisa.

        r(-14, 12, 28, 20, p.cor);

        rosto(-7, -2);

        if (p.tipo === "foliao") {

            plumas(0, -4, p.cor);

            r(-20, 10, 7, 16, p.cor);

            r(13, 4, 7, 16, p.cor);
        }

        if (p.tipo === "mate") {

            r(-10, -5, 20, 5, "#d4a33f");

            r(12, 20, 18, 22, "#bdb9a9");

            r(12, 20, 18, 5, "#e3dfce");

            texto("MATE", 21, 35, 7, "#5a4935");
        }

        if (p.tipo === "fotografo") {

            r(-12, 18, 24, 13, "#292c36");

            c(0, 24, 6, "#8596a5");

            c(0, 24, 3, "#263746");

            if ((frame + x) % 180 < 3) {

                c(0, 16, 10, "#ffffff");
            }
        }

        if (p.tipo === "ritmista") {

            r(-17, 23, 34, 19, "#b98a47");

            r(-17, 23, 34, 5, "#eee1b7");

            r(-17, 39, 34, 3, "#e7c35d");
        }

        // Balao de fala.

        if (Math.abs(player.x - p.x) < 110) {

            ctx.font = "bold 10px monospace";

            const largura =

                ctx.measureText(p.fala).width + 18;

            r(

                -largura / 2,

                -44,

                largura, 22,

                "#fff0d3"
            );

            poligono([

                [-5, -22],

                [5, -22],

                [0, -15]

            ], "#fff0d3");

            texto(

                p.fala,

                0, -29,

                10, "#393343"
            );
        }

        ctx.restore();
    }

    // ========================================
    // ONDAS SONORAS DOS RITMISTAS
    // ========================================

    function dispararOnda(e) {

        if (ondas.length >= 12) return;

        const direcao =

            player.x < e.x ? -1 : 1;

        ondas.push({

            x: e.x + e.w / 2,

            y: GROUND - 20,

            w: 20,

            h: 16,

            vx: direcao * 4.8,

            vida: 100
        });

        if (soundEnabled) {

            criaSound("jump");
        }
    }

    function atualizarOndas() {

        for (const o of ondas) {

            o.x += o.vx;

            o.vida--;

            const acertou =

                o.x < player.x + player.w &&

                o.x + o.w > player.x &&

                o.y < player.y + player.h &&

                o.y + o.h > player.y;

            if (

                acertou &&

                player.invincible <= 0

            ) {

                o.vida = 0;

                damage();

                if (!running) break;
            }
        }

        ondas = ondas.filter(o =>

            o.vida > 0 &&

            o.x > 0 &&

            o.x < WORLD_WIDTH
        );
    }

    function desenharOndas() {

        for (const o of ondas) {

            ctx.save();

            ctx.translate(

                o.x + o.w / 2,

                o.y + o.h / 2
            );

            ctx.strokeStyle = "#f2c85f";

            ctx.lineWidth = 3;

            for (let i = 0; i < 3; i++) {

                ctx.beginPath();

                ctx.arc(

                    0, 0,

                    5 + i * 5,

                    -.8, .8
                );

                ctx.stroke();
            }

            c(0, 0, 4, "#fff0ac");

            ctx.restore();
        }
    }

    // ========================================
    // MOVIMENTACAO DOS INIMIGOS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        const ativo =

            faseSambodromo020 && running;

        const posicoes = new Map();

        if (ativo) {

            for (const e of enemies) {

                if (

                    e.alive &&

                    e.tipoCarnaval020

                ) {

                    posicoes.set(e, e.x);

                    // Saltos dos inimigos.

                    const base =

                        GROUND - e.h -

                        e.alturaCarnaval020;

                    if (e.tipoCarnaval020 === "passista") {

                        e.y = base -

                            Math.max(

                                0,

                                Math.sin(

                                    frame / 22 +

                                    e.faseAnimacao020

                                )

                            ) * 78;
                    }

                    if (e.tipoCarnaval020 === "surdo") {

                        e.y = base -

                            Math.abs(

                                Math.sin(

                                    frame / 16 +

                                    e.faseAnimacao020

                                )

                            ) * 45;
                    }
                }
            }
        }

        atualizarAnterior(...args);

        if (

            !ativo ||

            !faseSambodromo020 ||

            !running

        ) return;

        for (const e of enemies) {

            if (

                !e.alive ||

                !e.tipoCarnaval020

            ) continue;

            const anterior = posicoes.get(e);

            if (anterior !== undefined) {

                let velocidade =

                    e.velocidadeCarnaval020;

                // Mestre-sala acelera em rajadas.

                if (

                    e.tipoCarnaval020 === "mestreSala" &&

                    Math.sin(frame / 35 + e.origin) > .65

                ) {

                    velocidade *= 1.45;
                }

                // Baiana acelera durante o giro.

                if (

                    e.tipoCarnaval020 === "baiana" &&

                    Math.sin(frame / 20 + e.origin) > .5

                ) {

                    velocidade *= 1.5;
                }

                const deslocamento = e.x - anterior;

                const novoX = anterior +

                    deslocamento * velocidade / 2;

                // Evita cair nos buracos.

                const temPiso = platforms.some(p =>

                    p.type === "ground" &&

                    novoX + e.w / 2 >= p.x &&

                    novoX + e.w / 2 <= p.x + p.w
                );

                if (temPiso) {

                    e.x = novoX;

                } else {

                    e.x = anterior;

                    e.direction *= -1;
                }
            }

            // Ritmistas so atacam quando
            // o jogador esta por perto.

            if (

                e.tipoCarnaval020 === "ritmista" &&

                Math.abs(player.x - e.x) < 420

            ) {

                e.ataque020--;

                if (e.ataque020 <= 0) {

                    dispararOnda(e);

                    e.ataque020 =

                        125 + Math.random() * 65;
                }
            }
        }

        atualizarOndas();
    };

    // ========================================
    // DESENHAR NPCS NO CENARIO
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        fundoAnterior(...args);

        if (!faseSambodromo020) return;

        ctx.save();

        ctx.translate(-camera, 0);

        for (const p of pessoas) {

            if (

                p.x < camera - 80 ||

                p.x > camera + W + 80

            ) continue;

            desenharNPC(p);
        }

        ctx.restore();
    };

    // ========================================
    // DESENHAR PROJETEIS
    // ========================================

    const drawAnterior = draw;

    draw = function (...args) {

        drawAnterior(...args);

        if (

            !faseSambodromo020 ||

            !running

        ) return;

        ctx.save();

        ctx.translate(-camera, 0);

        desenharOndas();

        ctx.restore();
    };

    // ========================================
    // CARREGAR PERSONAGENS
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        carregarAnterior(...args);

        if (faseSambodromo020) {

            povoarSambodromo();

        } else {

            ondas = [];

            pessoas = [];
        }
    };

    console.log(

        "SUPER CRIA 0.20.1 - CARNAVAL VIVO OK!"
    );

})();
