
// ============================================
// SUPER CRIA 0.11.6
// BRT CARIOCA - VOLTA PELO RIO
// ============================================

const CHAVE_BRT011 = "super_cria_brt_v1";

const cenariosBRT011 = [
    {
        nome: "AVENIDA BRASIL",
        ceu: "#91c9e2",
        montanha: "#759681",
        chao: "#8b9868"
    },
    {
        nome: "LINHA AMARELA",
        ceu: "#a6d5e6",
        montanha: "#527c63",
        chao: "#72905e"
    },
    {
        nome: "CENTRO DO RIO",
        ceu: "#b8d3df",
        montanha: "#8a9ba0",
        chao: "#aaa8a0"
    },
    {
        nome: "ATERRO DO FLAMENGO",
        ceu: "#8ed2e8",
        montanha: "#628b75",
        chao: "#83aa68"
    },
    {
        nome: "COPACABANA",
        ceu: "#9cd7ee",
        montanha: "#719c86",
        chao: "#e6cb92"
    },
    {
        nome: "BARRA DA TIJUCA",
        ceu: "#f0b894",
        montanha: "#998795",
        chao: "#a5aa79"
    }
];

let brt011 = {
    ativo: false,
    estado: "inicio",
    origem: "aventura",
    faixa: 1,
    faixaVisual: 1,
    distancia: 0,
    velocidade: 0.004,
    pontos: 0,
    moedas: 0,
    passagens: 0,
    frame: 0,
    cenario: 0,
    objetos: [],
    particulas: [],
    curva: 0,
    recorde: 0,
    novoRecorde: false,
    creditado: false,
    saldoInicial: 0,
    aviso: 0,
    ultimoSpawn: 0,
    manilha: null
};

// ============================================
// RECORDE
// ============================================

function carregarRecordeBRT011() {
    try {
        const valor = Number(
            localStorage.getItem(CHAVE_BRT011)
        );

        return Number.isFinite(valor)
            ? Math.max(0, valor)
            : 0;

    } catch (erro) {
        return 0;
    }
}

function salvarRecordeBRT011() {
    if (modoTeste083) return;

    try {
        localStorage.setItem(
            CHAVE_BRT011,
            brt011.recorde
        );
    } catch (erro) {
        console.warn("Recorde BRT nao salvo.");
    }
}

// ============================================
// ABERTURA
// ============================================

function abrirBRT011(manilha = null) {

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    Object.assign(brt011, {
        ativo: true,
        estado: "inicio",
        origem: manilha ? "aventura" : "arcade",
        faixa: 1,
        faixaVisual: 1,
        distancia: 0,
        velocidade: 0.004,
        pontos: 0,
        moedas: 0,
        passagens: 0,
        frame: 0,
        cenario: 0,
        objetos: [],
        particulas: [],
        curva: 0,
        recorde: carregarRecordeBRT011(),
        novoRecorde: false,
        creditado: false,
        saldoInicial: manilha
            ? coins
            : dadosArcade011.moedas,
        aviso: 180,
        ultimoSpawn: 0,
        manilha: manilha
    });

    const descoberta = manilha
        ? descobrirArcade011("brt")
        : false;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="subtitle">
            MUNDO SECRETO 03
        </div>

        <div style="font-size:60px">🚌</div>

        <h1>BRT CARIOCA</h1>

        <h2>VOLTA PELO RIO</h2>

        <p>Percorra os circuitos do Rio!</p>

        <p>
            Use as setas ou toque nos botoes
            para mudar de faixa.
        </p>

        <p>
            Colete moedas e desvie dos obstaculos.
        </p>

        <p>Uma chance. Percurso infinito.</p>

        <p style="color:#ffda42">
            RECORDE: ${brt011.recorde} PTS
        </p>

        ${descoberta ? `
            <p style="color:#8ce3a3">
                NOVO MINIGAME LIBERADO NO ARCADE!
            </p>
        ` : ""}

        <button onclick="iniciarBRT011()">
            PARTIU RIO!
        </button>
    `;
}

function iniciarBRT011() {

    if (!brt011.ativo) return;
    if (brt011.estado !== "inicio") return;

    brt011.estado = "jogando";

    document.getElementById("menu")
        .style.display = "none";

    criaSound("select");
}

// ============================================
// CONTROLES
// ============================================

function moverBRT011(direcao) {

    const b = brt011;

    if (!b.ativo || b.estado !== "jogando") {
        return;
    }

    b.faixa = Math.max(
        0,
        Math.min(2, b.faixa + direcao)
    );
}

window.addEventListener("keydown", e => {

    if (!brt011.ativo) return;

    if (
        ["ArrowLeft", "ArrowRight", "KeyA", "KeyD"]
            .includes(e.code)
    ) {
        e.preventDefault();
        e.stopImmediatePropagation();

        if (e.repeat) return;

        moverBRT011(
            e.code === "ArrowLeft" ||
            e.code === "KeyA" ? -1 : 1
        );
    }

}, true);

canvas.addEventListener("pointerdown", e => {

    if (!brt011.ativo) return;
    if (brt011.estado !== "jogando") return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const limites = canvas.getBoundingClientRect();

    const x = (e.clientX - limites.left)
        * W / limites.width;

    const y = (e.clientY - limites.top)
        * H / limites.height;

    if (y >= H * 0.68) {

        if (x < W * 0.30) {
            moverBRT011(-1);
        }

        if (x > W * 0.70) {
            moverBRT011(1);
        }
    }

}, true);

// ============================================
// MOTOR DE PERSPECTIVA PSEUDO-3D
// ============================================

function projetarBRT011(faixa, profundidade) {

    const p = Math.max(
        0,
        Math.min(1.15, profundidade)
    );

    const horizonte = 210;

    const escala = 0.06 + p * p * 0.94;

    const largura = 38 + 385 * p;

    const centro = W / 2 +
        brt011.curva * Math.pow(1 - p, 2);

    return {
        x: centro + (faixa - 1) * largura * 2 / 3,
        y: horizonte + (H - horizonte - 25) * p,
        escala: escala,
        largura: largura,
        centro: centro
    };
}

// ============================================
// GERAR OBJETOS
// ============================================

function gerarObjetosBRT011() {

    const b = brt011;

    const faixa = Math.floor(Math.random() * 3);

    const tipos = [
        "carro",
        "van",
        "caminhao",
        "barreira"
    ];

    const cores = [
        "#cc5149",
        "#e1b64c",
        "#4b88b3",
        "#d8dedc",
        "#62956e"
    ];

    b.objetos.push({
        tipo: tipos[Math.floor(
            Math.random() * tipos.length
        )],
        faixa: faixa,
        p: 0.02,
        cor: cores[Math.floor(
            Math.random() * cores.length
        )],
        passou: false
    });

    // Moedas em uma faixa livre.

    const livres = [0, 1, 2].filter(
        f => f !== faixa
    );

    const faixaMoeda = livres[
        Math.floor(Math.random() * livres.length)
    ];

    for (let i = 0; i < 3; i++) {

        b.objetos.push({
            tipo: "moeda",
            faixa: faixaMoeda,
            p: 0.02 - i * 0.09,
            especial: Math.random() < 0.12,
            passou: false
        });
    }
}

// ============================================
// ATUALIZACAO
// ============================================

function atualizarBRT011() {

    const b = brt011;

    if (b.estado !== "jogando") return;

    b.frame++;

    b.velocidade = Math.min(
        0.011,
        0.004 + b.distancia / 2500000
    );

    b.distancia += b.velocidade * 250;

    b.curva =
        Math.sin(b.distancia / 170) * 100 +
        Math.sin(b.distancia / 410) * 45;

    // Movimento suave entre as faixas.

    b.faixaVisual +=
        (b.faixa - b.faixaVisual) * 0.19;

    // Troca de cenario a cada quilometro virtual.

    const novoCenario =
        Math.floor(b.distancia / 1000)
        % cenariosBRT011.length;

    if (novoCenario !== b.cenario) {

        b.cenario = novoCenario;
        b.aviso = 180;
        b.pontos += 100;
        b.moedas += 5;

        criaSound("power");
    }

    if (b.aviso > 0) b.aviso--;

    // Pontos pela distancia percorrida.

    if (b.frame % 15 === 0) {
        b.pontos++;
    }

    const intervalo = Math.max(
        48,
        105 - b.distancia / 120
    );

    if (b.frame - b.ultimoSpawn >= intervalo) {

        gerarObjetosBRT011();
        b.ultimoSpawn = b.frame;
    }

    for (const o of b.objetos) {

        o.p += b.velocidade;

        if (
            !o.passou &&
            o.p >= 0.88 &&
            o.p <= 1.02
        ) {

            const mesmaFaixa =
                Math.abs(
                    o.faixa - b.faixaVisual
                ) < 0.38;

            if (mesmaFaixa) {

                if (o.tipo === "moeda") {

                    b.moedas += o.especial ? 5 : 1;
                    b.pontos += o.especial ? 25 : 5;
                    o.passou = true;

                    criaSound("coin");

                    const pos = projetarBRT011(
                        o.faixa, o.p
                    );

                    criarParticulasBRT011(
                        pos.x,
                        pos.y - 35
                    );

                } else {

                    terminarBRT011();
                    return;
                }
            }
        }

        if (!o.passou && o.p > 1.02) {

            o.passou = true;

            if (o.tipo !== "moeda") {

                b.passagens++;
                b.pontos += 10;

                if (b.passagens % 10 === 0) {

                    b.pontos += 100;
                    b.moedas += 10;

                    criaSound("power");
                }
            }
        }
    }

    b.objetos = b.objetos.filter(o => {

        if (o.tipo === "moeda" && o.passou) {
            return false;
        }

        return o.p < 1.14;
    });

    for (const p of b.particulas) {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.vida--;
    }

    b.particulas = b.particulas.filter(
        p => p.vida > 0
    );
}

// ============================================
// PARTICULAS
// ============================================

function criarParticulasBRT011(x, y) {

    for (let i = 0; i < 12; i++) {

        brt011.particulas.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 6,
            vy: -Math.random() * 5,
            vida: 25
        });
    }
}

// ============================================
// TEXTO CENTRALIZADO
// ============================================

function textoCentroBRT011(
    valor, x, y, tamanho, cor
) {
    ctx.save();

    ctx.textAlign = "center";
    ctx.font = "bold " + tamanho + "px monospace";
    ctx.fillStyle = cor;
    ctx.fillText(valor, x, y);

    ctx.restore();
}

// ============================================
// PREDIOS RETRO
// ============================================

function predioBRT011(x, y, w, h, cor, moderno) {

    rect(x, y, w, h, cor);

    rect(x + w - 7, y, 7, h, "#7b8587");

    const janelaW = moderno ? 12 : 9;

    for (let yy = y + 12; yy < y + h - 10; yy += 19) {

        for (
            let xx = x + 8;
            xx < x + w - 12;
            xx += 19
        ) {

            rect(
                xx, yy,
                janelaW, 11,
                moderno ? "#60899b" : "#52656e"
            );
        }
    }
}

// ============================================
// PALMEIRAS
// ============================================

function palmeiraBRT011(x, y, escala) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(escala, escala);

    rect(-5, -85, 10, 85, "#94704c");

    rect(1, -85, 4, 85, "#705638");

    for (let i = 0; i < 7; i++) {

        const a = Math.PI + i * Math.PI / 6;

        artPolygon([
            [0, -85],
            [
                Math.cos(a) * 46,
                -85 + Math.sin(a) * 40
            ],
            [
                Math.cos(a) * 36,
                -75 + Math.sin(a) * 28
            ]
        ], i % 2 ? "#397b4d" : "#55985b");
    }

    ctx.restore();
}

// ============================================
// CRISTO REDENTOR
// ============================================

function cristoBRT011(x, y) {

    rect(x - 12, y - 45, 24, 45, "#d9dcd7");
    rect(x - 45, y - 45, 90, 10, "#d9dcd7");
    rect(x - 8, y - 61, 16, 16, "#e3e5df");
    rect(x - 20, y, 40, 8, "#8d9691");
}

// ============================================
// CENARIOS DO RIO
// ============================================

function fundoBRT011() {

    const b = brt011;
    const c = cenariosBRT011[b.cenario];

    const ciclo = Math.floor(b.distancia / 6000) % 3;

    const ceu = ciclo === 1
        ? "#d59b82"
        : ciclo === 2
            ? "#263b61"
            : c.ceu;

    rect(0, 0, W, H, ceu);

    // Sol ou lua.

    circle(
        790, 100, 40,
        ciclo === 2 ? "#dce4e9" : "#ffe3a0"
    );

    if (ciclo === 2) {

        for (let i = 0; i < 25; i++) {

            rect(
                artRandom(i + 50) * W,
                50 + artRandom(i + 80) * 100,
                2, 2, "#ffffff"
            );
        }
    }

    // Nuvens.

    for (let i = 0; i < 5; i++) {

        const x = (
            i * 230 -
            b.distancia * 0.025 +
            2000
        ) % 1150;

        ctx.save();
        ctx.globalAlpha = 0.65;

        circle(x, 85 + i % 2 * 25, 22, "#ffffff");
        circle(x + 28, 75 + i % 2 * 25, 30, "#ffffff");
        circle(x + 58, 90 + i % 2 * 25, 20, "#ffffff");

        ctx.restore();
    }

    // Montanhas ao fundo.

    artPolygon([
        [0, 215],
        [0, 165],
        [100, 115],
        [175, 155],
        [275, 85],
        [375, 160],
        [485, 105],
        [610, 170],
        [760, 80],
        [880, 145],
        [960, 115],
        [960, 230]
    ], c.montanha);

    switch (b.cenario) {

        // AVENIDA BRASIL

        case 0:

            for (let i = 0; i < 18; i++) {

                const x = i * 57;

                const h = 35 +
                    artRandom(i + 4) * 65;

                artHouse(
                    x, 215 - h,
                    52, h,
                    i + 80,
                    false
                );
            }

            // Passarela.

            rect(70, 165, 820, 12, "#9aa4a6");
            rect(70, 153, 820, 5, "#66767d");

            for (let i = 0; i < 14; i++) {
                rect(75 + i * 60, 153, 4, 22, "#66767d");
            }

            rect(120, 175, 12, 50, "#777f82");
            rect(830, 175, 12, 50, "#777f82");

            break;

        // LINHA AMARELA

        case 1:

            artPolygon([
                [0, 220],
                [0, 135],
                [95, 95],
                [180, 150],
                [260, 220]
            ], "#426b4e");

            artPolygon([
                [700, 220],
                [790, 110],
                [900, 90],
                [960, 140],
                [960, 220]
            ], "#426b4e");

            for (let i = 0; i < 12; i++) {

                const x = i * 90;

                circle(x, 195, 24, "#47784c");
                rect(x - 3, 195, 6, 28, "#795c40");
            }

            break;

        // CENTRO DO RIO

        case 2:

            for (let i = 0; i < 15; i++) {

                const h = 65 +
                    artRandom(i + 20) * 110;

                predioBRT011(
                    i * 67,
                    220 - h,
                    62, h,
                    ["#d3c7af", "#a7b4b8", "#b6b3ab"][i % 3],
                    i % 2 === 0
                );
            }

            // Igreja estilizada.

            rect(400, 145, 160, 75, "#e1d5b9");
            rect(410, 105, 30, 115, "#e1d5b9");
            rect(520, 105, 30, 115, "#e1d5b9");

            artPolygon([
                [405, 105], [425, 75], [445, 105]
            ], "#78918d");

            artPolygon([
                [515, 105], [535, 75], [555, 105]
            ], "#78918d");

            circle(480, 170, 15, "#8b9696");

            break;

        // ATERRO DO FLAMENGO

        case 3:

            rect(0, 170, W, 60, "#65acc7");

            // Pao de Acucar.

            ctx.save();

            ctx.fillStyle = "#648477";
            ctx.beginPath();
            ctx.ellipse(730, 160, 62, 88, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();

            cristoBRT011(275, 90);

            for (let i = 0; i < 8; i++) {

                palmeiraBRT011(
                    i * 140,
                    225,
                    0.65 + i % 2 * 0.25
                );
            }

            break;

        // COPACABANA

        case 4:

            rect(0, 170, W, 50, "#4eabc8");

            rect(0, 200, W, 25, "#e7d09a");

            for (let i = 0; i < 6; i++) {

                predioBRT011(
                    i * 70,
                    95 + i % 3 * 20,
                    65, 125 - i % 3 * 20,
                    "#d6d7cf",
                    true
                );
            }

            for (let i = 0; i < 4; i++) {

                palmeiraBRT011(
                    550 + i * 120,
                    225,
                    0.9
                );
            }

            break;

        // BARRA DA TIJUCA

        case 5:

            for (let i = 0; i < 12; i++) {

                const h = 70 +
                    artRandom(i + 70) * 110;

                predioBRT011(
                    i * 85,
                    220 - h,
                    70, h,
                    "#a9c2cd",
                    true
                );
            }

            for (let i = 0; i < 6; i++) {

                palmeiraBRT011(
                    i * 175,
                    230,
                    0.8
                );
            }

            break;
    }

    rect(0, 220, W, H - 220, c.chao);
}

// ============================================
// PISTA EM PERSPECTIVA
// ============================================

function desenharPistaBRT011() {

    const b = brt011;

    const segmentos = 70;

    for (let i = 0; i < segmentos; i++) {

        const p1 = i / segmentos;
        const p2 = (i + 1) / segmentos;

        const a = projetarBRT011(1, p1);
        const z = projetarBRT011(1, p2);

        const faixaAnimada =
            Math.floor(i / 4 - b.distancia / 12) % 2;

        const asfalto = faixaAnimada
            ? "#4d5156"
            : "#484c51";

        const acostamento = faixaAnimada
            ? "#d9d9d2"
            : "#a1a6a6";

        // Acostamento.

        artPolygon([
            [a.centro - a.largura - 8 * p1, a.y],
            [a.centro + a.largura + 8 * p1, a.y],
            [z.centro + z.largura + 8 * p2, z.y],
            [z.centro - z.largura - 8 * p2, z.y]
        ], acostamento);

        // Asfalto.

        artPolygon([
            [a.centro - a.largura, a.y],
            [a.centro + a.largura, a.y],
            [z.centro + z.largura, z.y],
            [z.centro - z.largura, z.y]
        ], asfalto);

        // Faixas tracejadas.

        if (faixaAnimada) {

            for (const lado of [-1, 1]) {

                const x1 =
                    a.centro + lado * a.largura / 3;

                const x2 =
                    z.centro + lado * z.largura / 3;

                const w1 = 1 + p1 * 4;
                const w2 = 1 + p2 * 4;

                artPolygon([
                    [x1 - w1, a.y],
                    [x1 + w1, a.y],
                    [x2 + w2, z.y],
                    [x2 - w2, z.y]
                ], "#f2ecdc");
            }
        }
    }

    // Calçada inspirada em Copacabana.

    if (b.cenario === 4) {

        for (let i = 0; i < 8; i++) {

            const p = i / 8;
            const pos = projetarBRT011(1, p);

            rect(
                pos.centro + pos.largura + 12,
                pos.y,
                15 + p * 25,
                4 + p * 8,
                i % 2 ? "#f0eadc" : "#33383a"
            );
        }
    }
}

// ============================================
// VEICULOS EM PIXEL ART
// ============================================

function desenharVeiculoBRT011(o) {

    if (o.p < 0) return;

    const pos = projetarBRT011(o.faixa, o.p);

    ctx.save();

    ctx.translate(pos.x, pos.y);
    ctx.scale(pos.escala, pos.escala);

    let largura = 110;
    let altura = 85;

    if (o.tipo === "van") {
        largura = 120;
        altura = 125;
    }

    if (o.tipo === "caminhao") {
        largura = 145;
        altura = 155;
    }

    if (o.tipo === "barreira") {

        rect(-65, -55, 130, 45, "#dc8e3b");

        for (let i = 0; i < 4; i++) {

            artPolygon([
                [-60 + i * 32, -55],
                [-43 + i * 32, -55],
                [-60 + i * 32, -10],
                [-77 + i * 32, -10]
            ], "#f4e6d0");
        }

        rect(-50, -10, 10, 10, "#333333");
        rect(40, -10, 10, 10, "#333333");

        ctx.restore();
        return;
    }

    // Sombra.

    rect(
        -largura / 2 - 6,
        -8,
        largura + 12, 10,
        "#303438"
    );

    // Pneus.

    rect(-largura / 2, -24, 18, 24, "#202529");

    rect(
        largura / 2 - 18,
        -24, 18, 24,
        "#202529"
    );

    // Carroceria.

    rect(
        -largura / 2,
        -altura,
        largura, altura - 12,
        o.cor
    );

    rect(
        -largura / 2 + 7,
        -altura + 7,
        largura - 14,
        altura * 0.38,
        "#344e60"
    );

    // Reflexo do vidro.

    rect(
        -largura / 2 + 12,
        -altura + 12,
        largura * 0.25,
        5,
        "#8aaab7"
    );

    // Lanternas.

    rect(
        -largura / 2 + 5,
        -30, 19, 12,
        "#f35e4e"
    );

    rect(
        largura / 2 - 24,
        -30, 19, 12,
        "#f35e4e"
    );

    rect(
        -20, -26, 40, 12,
        "#dfe2dc"
    );

    rect(
        -largura / 2,
        -14,
        largura, 9,
        "#657078"
    );

    ctx.restore();
}

// ============================================
// MOEDAS
// ============================================

function desenharMoedaBRT011(o) {

    if (o.p < 0 || o.passou) return;

    const pos = projetarBRT011(o.faixa, o.p);

    const r = 18 * pos.escala;

    const y = pos.y - 42 * pos.escala;

    ctx.save();

    ctx.translate(pos.x, y);

    ctx.scale(
        0.45 + Math.abs(
            Math.sin(brt011.frame / 9)
        ) * 0.55,
        1
    );

    circle(0, 0, r, "#b88923");

    circle(
        0, 0, r * 0.8,
        o.especial ? "#fff1a0" : "#ffda42"
    );

    if (r > 6) {

        textoCentroBRT011(
            o.especial ? "5" : "$",
            0, r * 0.4,
            Math.max(8, r),
            "#99701e"
        );
    }

    ctx.restore();
}

// ============================================
// BRT DO JOGADOR
// ============================================

function desenharJogadorBRT011() {

    const b = brt011;

    const pos = projetarBRT011(
        b.faixaVisual, 0.95
    );

    ctx.save();

    ctx.translate(pos.x, pos.y);

    // Sombra.

    ctx.fillStyle = "rgba(0,0,0,.30)";

    ctx.beginPath();
    ctx.ellipse(0, -3, 77, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pneus.

    rect(-62, -36, 22, 36, "#20262b");
    rect(40, -36, 22, 36, "#20262b");

    // Carroceria.

    rect(-72, -150, 144, 138, "#e0e5e4");
    rect(-72, -140, 9, 115, "#b4c1c7");
    rect(63, -140, 9, 115, "#a6b4bb");

    // Vidro traseiro.

    rect(-61, -137, 122, 60, "#294d63");

    rect(-55, -131, 36, 7, "#83b2c5");

    // Letreiro.

    rect(-46, -128, 92, 20, "#182c35");

    textoCentroBRT011(
        "RIO",
        0, -113, 16, "#ffda42"
    );

    // Faixa azul.

    rect(-72, -70, 144, 38, "#287cad");

    textoCentroBRT011(
        "BRT",
        0, -43, 31, "#ffffff"
    );

    // Lanternas traseiras.

    rect(-63, -29, 21, 13, "#f45f52");
    rect(42, -29, 21, 13, "#f45f52");

    rect(-23, -28, 46, 11, "#d3d8d6");

    rect(-72, -12, 144, 8, "#68767d");

    ctx.restore();
}

// ============================================
// HUD
// ============================================

function hudBRT011() {

    const b = brt011;

    rect(0, 0, W, 48, "#172e3a");

    text(
        "PTS: " + b.pontos,
        18, 31, 20, "#ffda42"
    );

    text(
        "R$ " + b.moedas,
        205, 31, 20, "#ffda42"
    );

    text(
        (b.distancia / 1000).toFixed(2) + " KM",
        365, 31, 18, "#ffffff"
    );

    text(
        "REC: " + b.recorde,
        560, 31, 18, "#ffffff"
    );

    text(
        "♥ 1",
        875, 31, 20, "#ff7474"
    );

    rect(260, 58, 440, 34, "#172e3a");

    textoCentroBRT011(
        cenariosBRT011[b.cenario].nome,
        W / 2, 81, 20, "#ffffff"
    );

    if (b.aviso > 0) {

        ctx.save();

        ctx.globalAlpha = Math.min(
            1, b.aviso / 30
        );

        rect(210, 115, 540, 75, "#172e3a");

        textoCentroBRT011(
            "BEM-VINDO!",
            W / 2, 141, 18, "#ffda42"
        );

        textoCentroBRT011(
            cenariosBRT011[b.cenario].nome,
            W / 2, 172, 27, "#ffffff"
        );

        ctx.restore();
    }
}

// ============================================
// BOTOES MOBILE
// ============================================

function botoesBRT011() {

    ctx.save();

    ctx.globalAlpha = 0.85;

    rect(20, H - 115, 130, 90, "#172e3a");

    rect(
        W - 150, H - 115,
        130, 90, "#172e3a"
    );

    ctx.restore();

    textoCentroBRT011(
        "←",
        85, H - 53, 55, "#ffffff"
    );

    textoCentroBRT011(
        "→",
        W - 85, H - 53, 55, "#ffffff"
    );
}

// ============================================
// DESENHO COMPLETO
// ============================================

function desenharBRT011() {

    ctx.save();

    fundoBRT011();

    desenharPistaBRT011();

    const objetos = [...brt011.objetos].sort(
        (a, b) => a.p - b.p
    );

    for (const o of objetos) {

        if (o.tipo === "moeda") {
            desenharMoedaBRT011(o);
        } else {
            desenharVeiculoBRT011(o);
        }
    }

    desenharJogadorBRT011();

    for (const p of brt011.particulas) {

        ctx.globalAlpha = p.vida / 25;

        rect(p.x, p.y, 5, 5, "#ffda42");
    }

    ctx.globalAlpha = 1;

    hudBRT011();
    botoesBRT011();

    ctx.restore();
}

// ============================================
// FIM DA PARTIDA
// ============================================

function terminarBRT011() {

    const b = brt011;

    if (b.estado !== "jogando") return;

    b.estado = "resultado";

    criaSound("damage");

    if (b.pontos > b.recorde) {

        b.recorde = b.pontos;
        b.novoRecorde = true;

        salvarRecordeBRT011();
    }

    if (!b.creditado) {

        b.creditado = true;

        if (b.origem === "aventura") {

            coins += b.moedas;

            manilhaUsada011 = true;

            while (coins >= nextExtraLife) {

                lives++;
                nextExtraLife += 100;
            }

            updateHUD();

            if (!modoTeste083) {
                salvarAventura083();
            }

        } else if (!modoTeste083) {

            dadosArcade011.moedas += b.moedas;

            salvarArcade011();
        }
    }

    if (!modoTeste083) {

        registrarRanking011("brt", {
            nome: perfil082.nome || "Cria",
            pontos: b.pontos,
            moedas: b.moedas,
            obstaculos: b.passagens
        });
    }

    mostrarResultadoBRT011();
}

// ============================================
// RESULTADOS
// ============================================

function mostrarResultadoBRT011() {

    const b = brt011;

    const arcade = b.origem === "arcade";

    const saldo = arcade
        ? dadosArcade011.moedas
        : coins;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            BRT CARIOCA
        </div>

        <h1>FIM DO PERCURSO!</h1>

        <h2 style="font-size:38px;color:#ffda42">
            ${b.pontos} PTS
        </h2>

        <p style="color:#ffda42">
            ${b.novoRecorde
                ? "🏆 NOVO RECORDE!"
                : "RECORDE: " + b.recorde}
        </p>

        <p>
            Distancia:
            ${(b.distancia / 1000).toFixed(2)} KM
        </p>

        <p>
            Obstaculos superados: ${b.passagens}
        </p>

        <p>
            Ultimo cenario:
            ${cenariosBRT011[b.cenario].nome}
        </p>

        <div style="
            background:#172e3a;
            border:2px solid #527482;
            padding:12px;
            border-radius:8px;
        ">

            <p>
                Saldo anterior: R$ ${b.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas conquistadas: + R$ ${b.moedas}
            </p>

            <h2 style="color:#ffda42">
                TOTAL: R$ ${saldo}
            </h2>

        </div>

        <small>
            ${modoTeste083
                ? "MODO TESTE - SEM SALVAMENTO"
                : "RESULTADO REGISTRADO NO RANKING"}
        </small>

        ${arcade ? `
            <button onclick="repetirBRT011()">
                JOGAR NOVAMENTE
            </button>
        ` : ""}

        <button onclick="sairBRT011()">
            ${arcade
                ? "VOLTAR AO ARCADE"
                : "VOLTAR A AVENTURA"}
        </button>
    `;
}

function repetirBRT011() {

    if (brt011.origem !== "arcade") return;
    if (brt011.estado !== "resultado") return;

    abrirBRT011(null);
    iniciarBRT011();
}

function sairBRT011() {

    const origem = brt011.origem;

    brt011.ativo = false;
    brt011.estado = "inicio";

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    if (origem === "arcade") {
        abrirArcade011();
    } else {
        voltarSegredo011();
    }
}

// ============================================
// MANILHAS DA AVENIDA BRASIL
// ============================================

configuracaoSegredos011[3] = {
    nome: "BRT Carioca",
    posicoes: [350, 2450, 4200],
    secreta: 0
};

const abrirFestivalAntesBRT011 = abrirFestival011;

abrirFestival011 = function (manilha) {

    if (manilha && faseAtual083() === 3) {

        abrirBRT011(manilha);
        return;
    }

    abrirFestivalAntesBRT011(manilha);
};

// ============================================
// INTEGRACAO COM ARCADE
// ============================================

const jogarArcadeAntesBRT011 = jogarArcade011;

jogarArcade011 = function (id) {

    if (id === "brt") {

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirBRT011(null);
        return;
    }

    jogarArcadeAntesBRT011(id);
};

// ============================================
// INTEGRACAO COM LOOP PRINCIPAL
// ============================================

const atualizarAntesBRT011 = update;

update = function (...args) {

    if (brt011.ativo) {

        atualizarBRT011();
        return;
    }

    atualizarAntesBRT011(...args);
};

const desenharAntesBRT011 = draw;

draw = function (...args) {

    if (brt011.ativo) {

        desenharBRT011();
        return;
    }

    desenharAntesBRT011(...args);
};

canvas.style.touchAction = "none";

console.log(
    "SUPER CRIA 0.11.6 - BRT CARIOCA"
);
