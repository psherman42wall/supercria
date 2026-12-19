
// ============================================
// SUPER CRIA 0.19.1
// VIDA NO CENTRO DO RIO
// ============================================

(function () {

    const tipos = {

        caixa: {
            w: 34, h: 34,
            velocidade: 1.6
        },

        carrinho: {
            w: 48, h: 32,
            velocidade: 2.8
        },

        pombo: {
            w: 32, h: 24,
            velocidade: 2.1
        },

        robo: {
            w: 34, h: 42,
            velocidade: 2.4
        },

        urso: {
            w: 36, h: 38,
            velocidade: 1.9
        }
    };

    let pessoas = [];

    // ========================================
    // CRIAR INIMIGOS
    // ========================================

    function criarInimigo(x, tipo, altura = 0) {

        const t = tipos[tipo];

        enemies.push({

            x: x,
            y: GROUND - t.h - altura,

            w: t.w,
            h: t.h,

            origin: x,
            direction: -1,
            alive: true,

            tipoCentro019: tipo,
            velocidadeCentro019: t.velocidade,
            alturaCentro019: altura
        });
    }

    // ========================================
    // CRIAR NPCS
    // ========================================

    function criarPessoa(x, tipo, roupa, fala) {

        pessoas.push({

            x,
            tipo,
            roupa,
            fala,

            pele: [
                "#e3b48b",
                "#b67d53",
                "#865737",
                "#d09a70"
            ][pessoas.length % 4]
        });
    }

    function povoarCentro() {

        enemies = [];
        pessoas = [];

        // CANDELARIA

        criarInimigo(380, "caixa");
        criarInimigo(730, "pombo", 110);
        criarInimigo(990, "carrinho");

        criarPessoa(
            250, "mate", "#e5c448",
            "OLHA O MATE!"
        );

        criarPessoa(
            580, "cliente", "#6b9ac1",
            "BOM DIA, CRIA!"
        );

        // CENTRAL DO BRASIL

        criarInimigo(1430, "carrinho");
        criarInimigo(1690, "caixa");
        criarInimigo(1930, "pombo", 100);
        criarInimigo(2220, "carrinho");

        criarPessoa(
            1350, "trabalhador", "#b8c9d4",
            "PARTIU TRABALHAR!"
        );

        criarPessoa(
            1830, "vendedor", "#c67c45",
            "BISCOITO GLOBO!"
        );

        criarPessoa(
            2300, "cliente", "#bc7495",
            "QUE CORRERIA!"
        );

        // URUGUAIANA

        criarInimigo(2630, "robo");
        criarInimigo(2830, "caixa");
        criarInimigo(3060, "carrinho");
        criarInimigo(3280, "robo");
        criarInimigo(3470, "urso");

        criarPessoa(
            2750, "camelô", "#56a07c",
            "OLHA A PROMOCAO!"
        );

        criarPessoa(
            3120, "camelô", "#e4b74b",
            "TEM DE TUDO!"
        );

        criarPessoa(
            3500, "cliente", "#8c76af",
            "ACHEI O QUE QUERIA!"
        );

        // SAARA

        criarInimigo(3860, "urso");
        criarInimigo(4050, "robo");
        criarInimigo(4250, "pombo", 115);
        criarInimigo(4440, "carrinho");
        criarInimigo(4650, "urso");
        criarInimigo(4860, "robo");

        criarPessoa(
            3950, "camelô", "#d96c55",
            "CHEGA MAIS!"
        );

        criarPessoa(
            4320, "cliente", "#72a5b8",
            "OLHA QUANTA LOJA!"
        );

        criarPessoa(
            4780, "camelô", "#d7ad50",
            "BEM-VINDO AO SAARA!"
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

    function txt(t, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = "center";
        ctx.fillStyle = cor;

        ctx.fillText(t, x, y);
    }

    // ========================================
    // CAIXA AMBULANTE
    // ========================================

    function desenharCaixa(e) {

        const passo = Math.sin(frame / 5) * 3;

        r(5, 27, 8, 7 + passo, "#393b40");
        r(21, 27, 8, 7 - passo, "#393b40");

        r(0, 0, 34, 29, "#8d6238");

        r(3, 3, 28, 23, "#d5aa70");

        r(13, 0, 8, 29, "#eddbac");

        r(5, 9, 7, 7, "#fff4dc");
        r(22, 9, 7, 7, "#fff4dc");

        r(8, 11, 4, 5, "#292e34");
        r(22, 11, 4, 5, "#292e34");

        r(12, 20, 10, 3, "#65472f");
    }

    // ========================================
    // CARRINHO DE CARGA
    // ========================================

    function desenharCarrinho(e) {

        r(3, 4, 5, 24, "#45515b");
        r(0, 2, 14, 5, "#71818b");

        r(8, 22, 40, 5, "#49545c");

        r(12, 6, 16, 16, "#c39b65");
        r(29, 0, 17, 22, "#ad8250");

        r(17, 6, 5, 16, "#e5cfa4");
        r(35, 0, 5, 22, "#e5cfa4");

        c(12, 27, 5, "#272c30");
        c(39, 27, 5, "#272c30");

        c(12, 27, 2, "#aeb5b8");
        c(39, 27, 2, "#aeb5b8");

        r(32, 7, 4, 5, "#ffffff");
        r(40, 7, 4, 5, "#ffffff");

        r(34, 8, 2, 3, "#242424");
        r(40, 8, 2, 3, "#242424");
    }

    // ========================================
    // POMBO CARIOCA
    // ========================================

    function desenharPombo(e) {

        const asa = Math.sin(frame / 4) * 7;

        r(0, 12, 10, 6, "#59636c");

        c(15, 13, 10, "#8c969e");

        c(24, 7, 7, "#697780");

        r(20, 11, 8, 5, "#62978c");

        ctx.save();

        ctx.translate(13, 12);
        ctx.rotate(asa / 10);

        r(-12, -4, 22, 9, "#66737e");

        r(-10, 2, 18, 3, "#a7afb5");

        ctx.restore();

        c(26, 5, 2, "#e5aa55");
        c(27, 5, 1, "#25282b");

        r(29, 7, 4, 3, "#d4ae70");
    }

    // ========================================
    // ROBO DE BRINQUEDO
    // ========================================

    function desenharRobo(e) {

        const passo = Math.sin(frame / 5) * 3;

        r(16, 0, 3, 6, "#606e79");
        c(17, 2, 3, "#e55e54");

        r(5, 6, 24, 15, "#627986");
        r(8, 9, 18, 9, "#263e48");

        r(11, 11, 4, 5, "#65efb2");
        r(20, 11, 4, 5, "#65efb2");

        r(7, 22, 20, 12, "#9caeb6");

        r(0, 23, 6, 12, "#71838d");
        r(28, 23, 6, 12, "#71838d");

        r(13, 25, 8, 5, "#edc25c");

        r(8, 34, 7, 8 + passo, "#485b65");
        r(20, 34, 7, 8 - passo, "#485b65");
    }

    // ========================================
    // URSO DE PELUCIA
    // ========================================

    function desenharUrso(e) {

        c(7, 7, 6, "#95683e");
        c(29, 7, 6, "#95683e");

        c(7, 7, 3, "#d6ab79");
        c(29, 7, 3, "#d6ab79");

        c(18, 14, 14, "#b58250");

        c(18, 28, 11, "#b58250");

        c(18, 28, 6, "#e2c097");

        c(5, 25, 5, "#95683e");
        c(31, 25, 5, "#95683e");

        c(10, 34, 5, "#95683e");
        c(26, 34, 5, "#95683e");

        c(12, 12, 2, "#303033");
        c(24, 12, 2, "#303033");

        c(18, 19, 6, "#e2c097");
        c(18, 17, 3, "#49382e");

        r(10, 23, 16, 4, "#bf4e4d");
    }

    // ========================================
    // RENDERIZAR INIMIGOS
    // ========================================

    const inimigoAnterior = drawEnemy;

    drawEnemy = function (e) {

        if (
            !faseCentro019 ||
            !e.tipoCentro019
        ) {

            return inimigoAnterior(e);
        }

        if (!e.alive) return;

        ctx.save();

        ctx.translate(e.x, e.y);

        if (e.direction < 0) {

            ctx.translate(e.w, 0);
            ctx.scale(-1, 1);
        }

        switch (e.tipoCentro019) {

            case "caixa":
                desenharCaixa(e);
                break;

            case "carrinho":
                desenharCarrinho(e);
                break;

            case "pombo":
                desenharPombo(e);
                break;

            case "robo":
                desenharRobo(e);
                break;

            case "urso":
                desenharUrso(e);
                break;
        }

        ctx.restore();
    };

    // ========================================
    // DESENHAR NPC
    // ========================================

    function desenharPessoa(p, indice) {

        const x = p.x;

        const y = GROUND;

        const movimento =
            Math.sin(frame / 25 + indice) * 1.5;

        ctx.save();

        ctx.translate(x, y + movimento);

        // Sombra

        ctx.globalAlpha = .18;

        c(0, -2, 14, "#000000");

        ctx.globalAlpha = 1;

        // Pernas

        r(-10, -23, 8, 20, "#414f60");
        r(2, -23, 8, 20, "#414f60");

        // Tenis

        r(-12, -5, 12, 5, "#35383d");
        r(1, -5, 12, 5, "#35383d");

        // Camisa

        r(-13, -46, 26, 25, p.roupa);

        r(-18, -44, 6, 20, p.pele);
        r(12, -44, 6, 20, p.pele);

        // Cabeca

        r(-10, -65, 20, 20, p.pele);

        r(-11, -68, 22, 8, "#343036");

        r(-6, -57, 3, 3, "#2e2927");
        r(4, -57, 3, 3, "#2e2927");

        r(-3, -50, 7, 2, "#774d3d");

        // Acessorios

        if (p.tipo === "cliente") {

            r(15, -23, 19, 23, "#e4b36c");

            r(19, -28, 3, 8, "#b8874e");
            r(28, -28, 3, 8, "#b8874e");

        } else if (p.tipo === "trabalhador") {

            r(15, -24, 20, 17, "#65533e");

            r(20, -29, 10, 5, "#44392e");

        } else if (p.tipo === "mate") {

            r(-13, -72, 26, 6, "#e7cb53");

            r(18, -34, 21, 32, "#d5b450");

            r(16, -36, 25, 6, "#fff0b8");

            txt(
                "MATE",
                28, -16, 7, "#634c27"
            );

        } else if (p.tipo === "vendedor") {

            r(15, -40, 25, 30, "#e7c34c");

            r(17, -36, 21, 9, "#4e9a61");

            txt(
                "GLOBO",
                27, -29, 6, "#ffffff"
            );

        } else {

            r(-13, -71, 26, 7, p.roupa);

            r(-12, -65, 30, 4, p.roupa);

            r(16, -30, 20, 19, "#c8a577");
        }

        // Balao de fala visual

        const perto =
            Math.abs(player.x - p.x) < 125;

        if (perto) {

            const largura =
                Math.max(100, p.fala.length * 7 + 18);

            r(
                -largura / 2,
                -104,
                largura,
                23,
                "#30373b"
            );

            r(-4, -81, 8, 5, "#30373b");

            txt(
                p.fala,
                0, -89,
                11,
                "#fff0cc"
            );
        }

        ctx.restore();
    }

    // ========================================
    // NPCS NO FUNDO DO CENARIO
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        fundoAnterior(...args);

        if (!faseCentro019) return;

        ctx.save();

        ctx.translate(-camera, 0);

        pessoas.forEach((p, i) => {

            if (
                p.x > camera - 100 &&
                p.x < camera + W + 100
            ) {

                desenharPessoa(p, i);
            }
        });

        ctx.restore();
    };

    // ========================================
    // MOVIMENTACAO DOS INIMIGOS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (!faseCentro019 || !running) {

            return atualizarAnterior(...args);
        }

        const posicoes = new Map();

        enemies.forEach(e => {

            if (e.tipoCentro019 && e.alive) {

                posicoes.set(e, e.x);
            }
        });

        atualizarAnterior(...args);

        if (!faseCentro019 || !running) return;

        enemies.forEach(e => {

            if (
                !e.alive ||
                !e.tipoCentro019 ||
                !posicoes.has(e)
            ) return;

            const anterior = posicoes.get(e);

            const deslocamento = e.x - anterior;

            // Ajusta a velocidade sem substituir
            // o sistema original de colisao.

            const fator =
                e.velocidadeCentro019 / 2;

            e.x = anterior + deslocamento * fator;

            // Movimento aereo do pombo.

            if (e.tipoCentro019 === "pombo") {

                e.y =
                    GROUND -
                    e.h -
                    e.alturaCentro019 +

                    Math.sin(
                        frame / 20 + e.origin
                    ) * 14;
            }

            // Pequenos saltos do urso.

            if (e.tipoCentro019 === "urso") {

                const salto = Math.max(
                    0,
                    Math.sin(frame / 17 + e.origin)
                ) * 25;

                e.y = GROUND - e.h - salto;
            }
        });
    };

    // ========================================
    // INTEGRACAO COM O CENTRO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        carregarAnterior(...args);

        if (faseCentro019) {

            povoarCentro();
        }
    };

    console.log(
        "SUPER CRIA 0.19.1 - VIDA NO CENTRO OK!"
    );

})();
