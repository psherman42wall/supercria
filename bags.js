// ============================================
// SUPER CRIA 0.18.0
// CRIA DELIVERY - BAG SURPRESA
// ============================================

(function () {

    const poderes = [
        "globo",
        "mate",
        "pipa",
        "chinelo",
        "acai"
    ];

    const LARGURA = 40;
    const ALTURA = 38;

    // ========================================
    // IDENTIFICAR BAGS
    // ========================================

    function ehBag(p) {

        return p.type === "powerBox06" ||
               p.type === "box" ||
               p.type === "motoBox";
    }

    // ========================================
    // SORTEAR PODERES
    // ========================================

    function embaralhar(lista) {

        const copia = [...lista];

        for (let i = copia.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [copia[i], copia[j]] =
                [copia[j], copia[i]];
        }

        return copia;
    }

    // ========================================
    // VERIFICAR ESPACO DISPONIVEL
    // ========================================

    function localLivre(bag, piso, ignorar = null) {

        if (
            bag.x < 100 ||
            bag.x + bag.w > WORLD_WIDTH - 150 ||
            bag.y < 40
        ) return false;

        const caminho = {

            x: bag.x - 8,
            y: bag.y - 32,
            w: bag.w + 16,
            h: piso.y - bag.y + 32
        };

        return !platforms.some(p => {

            if (p === piso || p === ignorar) {

                return false;
            }

            if (p.type === "movel017") {

                const amplitude =
                    p.amplitude017 || 0;

                const area = {
                    x: (p.baseX017 ?? p.x) - amplitude,
                    y: p.y,
                    w: p.w + amplitude * 2,
                    h: p.h
                };

                return overlap(caminho, area);
            }

            return overlap(caminho, p);
        });
    }

    // ========================================
    // ENCONTRAR POSICAO ACESSIVEL
    // ========================================

    function encontrarLocal(xOriginal, ignorar = null) {

        const pisos = platforms.filter(p =>

            p.type === "ground"

        );

        for (let distancia = 0;
             distancia <= 400;
             distancia += 20) {

            const posicoes = distancia === 0

                ? [xOriginal]

                : [
                    xOriginal + distancia,
                    xOriginal - distancia
                ];

            for (const x of posicoes) {

                const piso = pisos.find(p =>

                    x >= p.x + 25 &&

                    x + LARGURA <= p.x + p.w - 25
                );

                if (!piso) continue;

                const bag = {

                    x: x,

                    y: piso.y - 140,

                    w: LARGURA,

                    h: ALTURA
                };

                if (localLivre(bag, piso, ignorar)) {

                    return bag;
                }
            }
        }

        return null;
    }

    // ========================================
    // ORGANIZAR BAGS EXISTENTES
    // ========================================

    function organizarBags() {

        let sorteio = embaralhar(poderes);
        let indice = 0;

        function proximoPoder() {

            if (indice >= sorteio.length) {

                sorteio = embaralhar(poderes);
                indice = 0;
            }

            return sorteio[indice++];
        }

        const existentes = platforms.filter(p =>

            p.type === "powerBox06" ||
            p.type === "box"
        );

        existentes.forEach(b => {

            const local = encontrarLocal(b.x, b);

            if (local) {

                b.x = local.x;
                b.y = local.y;
                b.w = local.w;
                b.h = local.h;
            }

            b.type = "powerBox06";
            b.reward06 = proximoPoder();
            b.used = false;
            b.bounce06 = 0;

            if (!blocos06.includes(b)) {

                blocos06.push(b);
            }
        });

        // Quantidade desejada por fase.

        const fase = faseAtual083();

        const quantidade = fase >= 6 ? 12 : 10;

        // ====================================
        // ADICIONAR NOVAS BAGS
        // ====================================

        for (let i = 0; i < quantidade; i++) {

            const x = 200 + i * (
                (WORLD_WIDTH - 500) / quantidade
            );

            if (blocos06.length >= quantidade) {

                break;
            }

            const perto = blocos06.some(b =>

                Math.abs(b.x - x) < 180
            );

            if (perto) continue;

            const local = encontrarLocal(x);

            if (!local) continue;

            const bag = {

                ...local,

                type: "powerBox06",

                reward06: proximoPoder(),

                used: false,

                bounce06: 0
            };

            platforms.push(bag);
            blocos06.push(bag);
        }

        console.log(

            "CRIA DELIVERY:",

            "FASE", fase,

            "BAGS:", blocos06.length
        );
    }

    // ========================================
    // SPRITE DA BAG
    // ========================================

    function desenharBag(p) {

        ctx.save();

        const movimento = Math.sin(

            (p.bounce06 || 0) / 12 * Math.PI

        ) * 7;

        ctx.translate(

            p.x,

            p.y - movimento
        );

        ctx.scale(p.w / 40, p.h / 38);

        const usada = !!p.used;

        const cor = usada
            ? "#85898d"
            : "#e9b72e";

        const clara = usada
            ? "#b3b6b8"
            : "#ffdc58";

        const escura = usada
            ? "#65696d"
            : "#bd851d";

        // Alca superior.

        rect(13, 0, 14, 7, "#30343a");
        rect(16, 2, 8, 3, "#a9aeb1");

        // Alcas laterais.

        rect(0, 9, 6, 25, "#343940");
        rect(34, 9, 6, 25, "#343940");

        // Estrutura.

        rect(3, 5, 34, 33, "#292e33");

        // Corpo.

        rect(5, 7, 30, 29, cor);

        // Lateral sombreada.

        rect(30, 7, 5, 29, escura);

        // Tampa.

        rect(5, 7, 30, 9, clara);

        // Ziper.

        rect(5, 15, 30, 3, "#343940");
        rect(27, 14, 3, 6, "#e6e8e9");

        // Bolso frontal.

        rect(8, 20, 20, 12, escura);
        rect(9, 21, 18, 10, clara);

        // Faixa refletiva.

        rect(6, 33, 27, 2, "#e9e9e3");

        ctx.textAlign = "center";

        if (!usada) {

            if (p.type === "motoBox") {

                text("MOTO", 19, 28, 6, "#30343a");

            } else {

                text("CRIA", 19, 26, 7, "#30343a");

                text("DELIVERY", 19, 31, 4, "#30343a");
            }

        } else {

            text("OK", 19, 29, 9, "#45494d");
        }

        ctx.restore();
    }

    // ========================================
    // SUBSTITUIR VISUAL DOS BLOCOS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (ehBag(p)) {

            desenharBag(p);

            return;
        }

        return plataformaAnterior(p);
    };

    // ========================================
    // CORRIGIR DESENHO DOS PODERES
    // ========================================

    let premiosDesenhados = false;

    const desenharPremioAnterior =
        desenharPremio06;

    desenharPremio06 = function (p) {

        premiosDesenhados = true;

        return desenharPremioAnterior(p);
    };

    const desenharAnterior = draw;

    draw = function (...args) {

        premiosDesenhados = false;

        desenharAnterior(...args);

        if (!running) return;

        // Desenha os premios caso o fundo
        // personalizado nao tenha feito isso.

        if (!premiosDesenhados &&
            premios06.length > 0) {

            ctx.save();

            ctx.translate(-camera, 0);

            premios06.forEach(p => {

                if (p.active) {

                    desenharPremio06(p);
                }
            });

            ctx.restore();
        }
    };

    // ========================================
    // SOM DA BAG
    // ========================================

    const liberarAnterior = liberarPremio06;

    liberarPremio06 = function (b) {

        if (b.used) return;

        liberarAnterior(b);

        if (
            soundEnabled &&
            typeof audio085 !== "undefined" &&
            audio085
        ) {

            const t = audio085.currentTime;

            nota085(
                440, .08, .12,
                "triangle",
                canalEfeitos085, t
            );

            nota085(
                660, .08, .12,
                "triangle",
                canalEfeitos085, t + .07
            );

            nota085(
                880, .15, .10,
                "sine",
                canalEfeitos085, t + .14
            );
        }
    };

    // ========================================
    // INTEGRACAO COM TODAS AS FASES
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        carregarAnterior(...args);

        organizarBags();
    };

    console.log(

        "SUPER CRIA 0.18.0 - CRIA DELIVERY OK!"

    );

})();