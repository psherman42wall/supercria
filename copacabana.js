
// ============================================
// SUPER CRIA 0.9 - PARTIU COPA!
// ============================================

let decoracoes09 = [];

// ============================================
// IDENTIFICACAO DA FASE
// ============================================

function emCopacabana09() {

    return level === 2 &&
        avenidaConcluida08 &&
        !faseAvenida08 &&
        !faseBarbearia07;
}

// ============================================
// CONSTRUCAO DA FASE
// ============================================

function criarCopacabana09() {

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

    decoracoes09 = [];

    resetPlayer();

    player.x = 80;
    player.y = 350;

    camera = 0;

    // ========================================
    // TERRENO
    // ========================================

    addPlatform(0, 470, 1150, 100, "ground");

    addPlatform(1270, 470, 1180, 100, "ground");

    addPlatform(2570, 470, 1030, 100, "ground");

    addPlatform(3720, 470, 1480, 100, "ground");

    // ========================================
    // GUARDA-SOIS
    // ========================================

    [
        [330, 365, 130],
        [670, 330, 145],
        [1090, 385, 180],
        [1500, 360, 140],
        [1880, 340, 140],
        [2390, 380, 180],
        [2780, 355, 145],
        [3280, 330, 150],
        [3540, 385, 180],
        [4020, 350, 145],
        [4630, 345, 150]

    ].forEach(([x, y, w], i) => {

        addPlatform(
            x, y, w, 20, "guardaSol09"
        );

        platforms[platforms.length - 1].cor = i % 4;

        for (let j = 0; j < 4; j++) {

            addItem(
                x + 14 + j * 28,
                y - 36,
                "coin"
            );
        }
    });

    // ========================================
    // POSTOS DE SALVAMENTO
    // ========================================

    [
        [850, 255, 180, 4],
        [2050, 250, 180, 5],
        [4250, 255, 190, 6]

    ].forEach(([x, y, w, numero]) => {

        addPlatform(
            x, y, w, 24, "posto09"
        );

        platforms[platforms.length - 1].numero =
            numero;

        for (let i = 0; i < 5; i++) {

            addItem(
                x + 15 + i * 30,
                y - 35,
                "coin"
            );
        }
    });

    // ========================================
    // CASTELOS DE AREIA
    // ========================================

    [
        [540, 410, 100],
        [1730, 400, 110],
        [3050, 405, 110],
        [4500, 400, 110]

    ].forEach(([x, y, w]) => {

        addPlatform(
            x, y, w, 470 - y,
            "castelo09"
        );
    });

    // ========================================
    // BLOCOS DE PODERES
    // ========================================

    criarBloco07(220, 335, "globo");

    criarBloco07(1380, 335, "mate");

    criarBloco07(2250, 330, "pipa");

    criarBloco07(2900, 300, "chinelo");

    criarBloco07(4800, 335, "acai");

    // ========================================
    // MOEDAS PELO CALCADAO
    // ========================================

    [
        180, 950, 1420, 2150,
        2650, 3200, 3900, 4900

    ].forEach(x => {

        for (let i = 0; i < 4; i++) {

            addItem(
                x + i * 30,
                420,
                "coin"
            );
        }
    });

    // ========================================
    // CARANGUEJOS
    // ========================================

    [
        450, 790, 1000,
        1630, 2010, 2300,
        2730, 3400,
        3850, 4380, 4850

    ].forEach(x => {

        enemies.push({

            x,
            y: 440,

            w: 36,
            h: 30,

            origin: x,
            direction: -1,

            alive: true,

            type: "caranguejo09"
        });
    });

    // ========================================
    // GAIVOTAS
    // ========================================

    [
        [600, 280],
        [1650, 270],
        [2350, 245],
        [3200, 260],
        [4100, 245],
        [4700, 270]

    ].forEach(([x, y]) => {

        enemies.push({

            x,
            y,

            baseY: y,

            w: 42,
            h: 25,

            origin: x,
            direction: -1,

            alive: true,

            type: "gaivota09"
        });
    });

    // ========================================
    // BOLAS DE PRAIA
    // ========================================

    [920, 2180, 3150, 4650].forEach(x => {

        enemies.push({

            x,
            y: 430,

            w: 34,
            h: 34,

            origin: x,
            direction: 1,

            alive: true,

            type: "bola09"
        });
    });

    // ========================================
    // VENDEDORES
    // ========================================

    decoracoes09 = [

        {
            x: 140,
            tipo: "mate"
        },

        {
            x: 980,
            tipo: "globo"
        },

        {
            x: 1800,
            tipo: "rede"
        },

        {
            x: 2700,
            tipo: "mate"
        },

        {
            x: 3350,
            tipo: "rede"
        },

        {
            x: 3950,
            tipo: "globo"
        },

        {
            x: 4900,
            tipo: "mate"
        }
    ];

    updateHUD();

    say(
        "MUNDO 1-4 - PARTIU COPA!",
        180
    );
}

// ============================================
// FUNDO - COPACABANA
// ============================================

function fundoCopacabana09() {

    const ceu = ctx.createLinearGradient(
        0, 0, 0, H
    );

    ceu.addColorStop(0, "#70b9dd");
    ceu.addColorStop(1, "#dcebdc");

    ctx.fillStyle = ceu;

    ctx.fillRect(0, 0, W, H);

    // Sol

    circle(
        800 - camera * .015,
        75,
        43,
        "#fff0b2"
    );

    // Nuvens

    for (let i = -1; i < 7; i++) {

        const x = i * 240 -
            (camera * .08) % 240;

        artCloud(
            x,
            65 + (i % 3) * 25,
            .8
        );
    }

    // Montanhas ao fundo

    for (let i = -1; i < 6; i++) {

        const x = i * 330 -
            (camera * .10) % 330;

        artMountain(
            x,
            320,
            390,
            180 + artRandom(i + 90) * 65,
            "#86a99e"
        );
    }

    // ========================================
    // PREDIOS DA ORLA
    // ========================================

    const cores = [

        "#e1d7c0",
        "#c6d1cf",
        "#d4c1a7",
        "#e8e3d2",
        "#b8c7ca"
    ];

    for (let i = -1; i < 22; i++) {

        const x = i * 64 -
            (camera * .22) % 64;

        const altura = 95 +
            artRandom(i + 70) * 125;

        const y = 320 - altura;

        rect(
            x, y,
            59, altura,
            cores[(i + 25) % cores.length]
        );

        rect(
            x, y,
            59, 5,
            "#eee8d7"
        );

        for (
            let andar = y + 15;
            andar < 310;
            andar += 21
        ) {

            rect(
                x + 7, andar,
                17, 12, "#7c9da9"
            );

            rect(
                x + 33, andar,
                17, 12, "#7c9da9"
            );

            rect(
                x + 7, andar + 12,
                43, 3, "#e9e4d5"
            );
        }
    }

    // ========================================
    // MAR
    // ========================================

    const mar = ctx.createLinearGradient(
        0, 320, 0, 420
    );

    mar.addColorStop(0, "#388ea9");
    mar.addColorStop(1, "#6cc4cb");

    ctx.fillStyle = mar;

    ctx.fillRect(0, 320, W, 110);

    // Ondas distantes

    for (let i = 0; i < 30; i++) {

        const x = (
            i * 83 +
            frame * .35 -
            camera * .15
        ) % (W + 100);

        rect(
            x,
            330 + (i % 5) * 14,
            22 + (i % 4) * 9,
            2,
            "#c1e5df"
        );
    }

    // ========================================
    // AREIA
    // ========================================

    rect(
        0, 415,
        W, 125,
        "#ead09a"
    );

    // Espuma animada

    for (let i = 0; i < W; i += 5) {

        const y = 414 +

            Math.sin(
                i / 35 + frame / 45
            ) * 5 +

            Math.sin(frame / 60) * 4;

        rect(
            i, y,
            5, 5,
            "#f6f3df"
        );
    }

    // Textura da areia

    for (let i = 0; i < 100; i++) {

        const x = (
            artRandom(i + 500) * W -
            camera * .35
        ) % W;

        rect(
            (x + W) % W,
            430 + artRandom(i + 600) * 35,
            3, 2,
            "#d9bb83"
        );
    }

    // ========================================
    // GUARDA-SOIS DECORATIVOS
    // ========================================

    for (let i = -1; i < 9; i++) {

        const x = i * 155 -
            (camera * .55) % 155;

        const y = 386 + (i % 2) * 12;

        desenharGuardaSol09(
            x, y, 85, (i + 12) % 4, true
        );
    }

    // Gaivotas decorativas distantes

    for (let i = 0; i < 5; i++) {

        const x = (
            i * 220 +
            frame * .45
        ) % (W + 100);

        const y = 110 +
            Math.sin(frame / 50 + i) * 12;

        artPolygon([

            [x - 12, y - 4],
            [x, y + 2],
            [x + 12, y - 4],
            [x, y + 6]

        ], "#f8f5e8");
    }

    // Decoracoes do mundo

    ctx.save();

    ctx.translate(-camera, 0);

    decoracoes09.forEach(d => {

        if (
            d.x < camera - 150 ||
            d.x > camera + W + 150
        ) return;

        if (d.tipo === "rede") {

            desenharRede09(d.x);

        } else {

            desenharVendedor09(
                d.x,
                d.tipo
            );
        }
    });

    premios06.forEach(desenharPremio06);

    desenharChinelos06();

    ctx.restore();
}

// ============================================
// CALCADAO
// ============================================

function desenharCalcadao09(p) {

    rect(
        p.x, p.y,
        p.w, p.h,
        "#e8e5d8"
    );

    rect(
        p.x, p.y,
        p.w, 5,
        "#faf5e5"
    );

    ctx.save();

    ctx.beginPath();

    ctx.rect(p.x, p.y, p.w, p.h);

    ctx.clip();

    const inicio = Math.max(
        p.x,
        Math.floor(camera / 5) * 5
    );

    const fim = Math.min(
        p.x + p.w,
        camera + W + 10
    );

    // Mosaico portugues

    for (let x = inicio; x < fim; x += 5) {

        for (let linha = 0; linha < 3; linha++) {

            const y = p.y + 17 +

                linha * 24 +

                Math.sin(x / 24) * 10;

            rect(
                x, y,
                5, 11,
                "#363e40"
            );
        }

        if (Math.floor(x / 5) % 3 === 0) {

            rect(
                x,
                p.y + 4,
                2, 3,
                "#c8c5b9"
            );
        }
    }

    ctx.restore();
}

// ============================================
// GUARDA-SOL JOGAVEL
// ============================================

function desenharGuardaSol09(
    x, y, w, cor, decorativo = false
) {

    const paletas = [

        ["#c94b43", "#ed8170"],
        ["#d7ad3d", "#f1d674"],
        ["#478eae", "#8bc2d2"],
        ["#579575", "#91c0a0"]
    ];

    const cores = paletas[cor % 4];

    const centro = x + w / 2;

    const altura = decorativo ? 25 : 32;

    const base = decorativo ? 435 : 470;

    // Haste

    rect(
        centro - 3,
        y + 5,
        6,
        Math.max(0, base - y - 5),
        "#9b8d74"
    );

    // Cobertura

    artPolygon([

        [x, y + 20],
        [x + 12, y + 4],
        [centro - 15, y - altura],
        [centro + 15, y - altura],
        [x + w - 12, y + 4],
        [x + w, y + 20]

    ], cores[0]);

    artPolygon([

        [centro - 15, y - altura],
        [centro + 15, y - altura],
        [centro + w * .19, y + 20],
        [centro - w * .19, y + 20]

    ], "#f2e9d1");

    // Acabamento

    rect(
        x, y + 16,
        w, 4,
        cores[1]
    );

    // Linha indica superficie de colisao

    if (!decorativo) {

        rect(
            x, y,
            w, 4,
            "#fff1cb"
        );
    }
}

// ============================================
// POSTOS DE SALVAMENTO
// ============================================

function desenharPosto09(p) {

    const x = p.x;
    const y = p.y;
    const w = p.w;

    // Pilares decorativos

    rect(
        x + 25, y + 20,
        12, 470 - y - 20,
        "#aeb6b1"
    );

    rect(
        x + w - 37, y + 20,
        12, 470 - y - 20,
        "#aeb6b1"
    );

    // Cabine abaixo da superficie jogavel

    rect(
        x + 8, y + 15,
        w - 16, 67,
        "#e9e8d9"
    );

    rect(
        x + 18, y + 26,
        w - 36, 25,
        "#6c9fae"
    );

    rect(
        x + 23, y + 30,
        w - 46, 4,
        "#a9d0d5"
    );

    rect(
        x + w / 2 - 2,
        y + 26,
        4, 25,
        "#dbe4df"
    );

    // Identificacao

    text(
        "POSTO " + p.numero,
        x + w / 2 - 38,
        y + 72,
        14,
        "#537480"
    );

    // Teto jogavel

    rect(
        x, y,
        w, 24,
        "#c2ccc7"
    );

    rect(
        x, y,
        w, 5,
        "#faf4df"
    );

    rect(
        x, y + 20,
        w, 4,
        "#899e9f"
    );
}

// ============================================
// CASTELOS DE AREIA
// ============================================

function desenharCastelo09(p) {

    const x = p.x;
    const y = p.y;
    const w = p.w;

    rect(
        x, y,
        w, p.h,
        "#c6a16c"
    );

    rect(
        x + 5, y + 5,
        w - 10, p.h - 5,
        "#ddbd85"
    );

    // Torres

    for (let i = 0; i < 3; i++) {

        rect(
            x + i * (w / 3),
            y,
            w / 3 - 5,
            14,
            "#ead09a"
        );
    }

    // Entrada decorativa

    rect(
        x + w / 2 - 11,
        440,
        22, 30,
        "#a78455"
    );

    circle(
        x + w / 2,
        440,
        11,
        "#a78455"
    );

    // Bandeirinha

    rect(
        x + w / 2,
        y - 27,
        3, 27,
        "#8d7655"
    );

    artPolygon([

        [x + w / 2 + 3, y - 27],
        [x + w / 2 + 25, y - 20],
        [x + w / 2 + 3, y - 13]

    ], "#cf6451");
}

// ============================================
// VENDEDORES DECORATIVOS
// ============================================

function desenharVendedor09(x, tipo) {

    const y = 470;

    ctx.save();

    ctx.translate(x, y);

    const camisa = tipo === "mate"
        ? "#d9b253"
        : "#e9e3cf";

    // Sombra

    ctx.fillStyle = "#7d725b33";

    ctx.beginPath();

    ctx.ellipse(
        0, 0,
        24, 5,
        0, 0, Math.PI * 2
    );

    ctx.fill();

    // Pernas

    rect(-12, -20, 9, 16, "#a77a53");
    rect(3, -20, 9, 16, "#a77a53");

    rect(-14, -5, 13, 5, "#3e626f");
    rect(2, -5, 13, 5, "#3e626f");

    // Bermuda

    rect(-14, -32, 28, 15, "#527687");

    // Camisa

    rect(-16, -56, 32, 25, camisa);

    // Bracos

    rect(-23, -53, 7, 23, "#a77a53");
    rect(16, -53, 7, 23, "#a77a53");

    // Cabeca

    rect(-11, -76, 22, 21, "#a77a53");

    rect(-13, -80, 26, 8, "#e9e6d5");

    rect(-15, -74, 32, 4, "#e9e6d5");

    rect(-6, -66, 3, 4, "#303b40");
    rect(5, -66, 3, 4, "#303b40");

    // Mercadoria

    if (tipo === "mate") {

        [-31, 20].forEach(px => {

            rect(
                px, -35,
                19, 28,
                "#bdc7c5"
            );

            rect(
                px - 2, -38,
                23, 5,
                "#e7e8dc"
            );

            rect(
                px, -22,
                19, 9,
                "#bd863e"
            );

            text(
                "MATE",
                px + 1, -15,
                7, "#fff0ce"
            );
        });

    } else {

        for (let i = 0; i < 4; i++) {

            const px = 16 + (i % 2) * 15;

            const py = -46 + Math.floor(i / 2) * 18;

            rect(
                px, py,
                17, 20,
                "#f2e4bd"
            );

            rect(
                px, py,
                17, 4,
                "#ce5042"
            );

            rect(
                px, py + 16,
                17, 4,
                "#488b5c"
            );

            text(
                "GLOBO",
                px, py + 12,
                5, "#9b4d39"
            );
        }
    }

    ctx.restore();
}

// ============================================
// REDE DE FUTEVOLEI
// ============================================

function desenharRede09(x) {

    const y = 375;

    const w = 175;

    rect(
        x, y,
        5, 95,
        "#8b9b9a"
    );

    rect(
        x + w, y,
        5, 95,
        "#8b9b9a"
    );

    ctx.save();

    ctx.globalAlpha = .65;

    for (let i = 0; i < w; i += 12) {

        rect(
            x + i, y + 5,
            1, 38,
            "#fff8df"
        );
    }

    for (let i = 5; i < 44; i += 9) {

        rect(
            x, y + i,
            w, 1,
            "#fff8df"
        );
    }

    ctx.restore();

    rect(
        x, y,
        w, 4,
        "#f6f2e0"
    );
}

// ============================================
// CARANGUEJO ANIMADO
// ============================================

function desenharCaranguejo09(e) {

    if (!e.alive) return;

    const x = e.x;
    const y = e.y;

    const passo = Math.sin(frame / 4) * 3;

    // Patas

    for (let i = 0; i < 3; i++) {

        rect(
            x + 2 + i * 5,
            y + 22 + passo,
            4, 7,
            "#b84d3b"
        );

        rect(
            x + 22 + i * 5,
            y + 22 - passo,
            4, 7,
            "#b84d3b"
        );
    }

    // Casco

    circle(
        x + 18, y + 18,
        14, "#c94e3b"
    );

    rect(
        x + 8, y + 10,
        20, 7,
        "#ed8664"
    );

    // Olhos

    rect(x + 8, y + 2, 4, 12, "#b84d3b");

    rect(x + 24, y + 2, 4, 12, "#b84d3b");

    circle(x + 10, y + 3, 5, "#fff1d8");

    circle(x + 26, y + 3, 5, "#fff1d8");

    circle(x + 11, y + 3, 2, "#30383b");

    circle(x + 27, y + 3, 2, "#30383b");

    // Garras cartunescas

    circle(
        x + 2,
        y + 12 + passo,
        8, "#df634a"
    );

    circle(
        x + 34,
        y + 12 - passo,
        8, "#df634a"
    );
}

// ============================================
// GAIVOTA ANIMADA
// ============================================

function desenharGaivota09(e) {

    if (!e.alive) return;

    ctx.save();

    ctx.translate(
        e.x + e.w / 2,
        e.y + e.h / 2
    );

    ctx.scale(e.direction, 1);

    const asa =
        Math.sin(frame / 5) * 12;

    // Asas

    artPolygon([

        [-5, 0],
        [-22, -8 - asa],
        [-16, 7],
        [5, 8]

    ], "#d6dfdc");

    artPolygon([

        [-5, 0],
        [18, -8 - asa],
        [15, 8],
        [5, 8]

    ], "#f5f3e8");

    // Corpo

    rect(
        -13, -3,
        26, 12,
        "#f6f2e5"
    );

    circle(
        12, -6,
        8, "#f6f2e5"
    );

    rect(
        18, -6,
        8, 4,
        "#d8aa43"
    );

    rect(
        13, -9,
        3, 3,
        "#30383b"
    );

    ctx.restore();
}

// ============================================
// BOLA DE PRAIA
// ============================================

function desenharBola09(e) {

    if (!e.alive) return;

    ctx.save();

    ctx.translate(
        e.x + 17,
        e.y + 17
    );

    ctx.rotate(e.x / 17);

    circle(0, 0, 17, "#f4ead5");

    const cores = [

        "#d85e4c",
        "#e6bd49",
        "#579dbb"
    ];

    for (let i = 0; i < 3; i++) {

        ctx.fillStyle = cores[i];

        ctx.beginPath();

        ctx.moveTo(0, 0);

        ctx.arc(
            0, 0, 16,
            i * Math.PI * 2 / 3,
            i * Math.PI * 2 / 3 + .85
        );

        ctx.closePath();

        ctx.fill();
    }

    circle(0, 0, 4, "#f8f1de");

    ctx.restore();
}

// ============================================
// FINAL DA FASE - POSTO 6
// ============================================

function desenharFinal09() {

    const x = 4980;

    rect(
        x, 275,
        8, 195,
        "#819899"
    );

    rect(
        x + 125, 275,
        8, 195,
        "#819899"
    );

    rect(
        x - 15, 255,
        163, 55,
        "#3c798b"
    );

    rect(
        x - 11, 259,
        155, 47,
        "#518fa0"
    );

    text(
        "POSTO 6",
        x + 20, 278,
        17, "#fff0ce"
    );

    text(
        "MISSAO CUMPRIDA",
        x - 2, 297,
        12, "#fff0ce"
    );

    // Bandeirolas

    for (let i = 0; i < 5; i++) {

        artPolygon([

            [x + i * 26, 310],
            [x + i * 26 + 22, 310],
            [x + i * 26 + 11, 328]

        ], [
            "#df6950",
            "#e6c65b",
            "#77b4bd"
        ][i % 3]);
    }
}

// ============================================
// INTEGRACAO COM O CARREGAMENTO
// ============================================

const carregarAnterior09 = loadLevel;

loadLevel = function (...args) {

    if (
        level === 2 &&
        barbeariaConcluida07 &&
        avenidaConcluida08
    ) {

        faseAvenida08 = false;
        faseBarbearia07 = false;

        criarCopacabana09();

        return;
    }

    carregarAnterior09(...args);
};

// ============================================
// INTEGRACAO COM OS GRAFICOS
// ============================================

const fundoAnterior09 = drawBackground;

drawBackground = function (...args) {

    if (emCopacabana09()) {

        fundoCopacabana09();

    } else {

        fundoAnterior09(...args);
    }
};

const plataformaAnterior09 = drawPlatform;

drawPlatform = function (p) {

    if (!emCopacabana09()) {

        plataformaAnterior09(p);

        return;
    }

    if (
        p.x + p.w < camera - 100 ||
        p.x > camera + W + 100
    ) return;

    switch (p.type) {

        case "ground":

            desenharCalcadao09(p);

            break;

        case "guardaSol09":

            desenharGuardaSol09(
                p.x,
                p.y,
                p.w,
                p.cor
            );

            break;

        case "posto09":

            desenharPosto09(p);

            break;

        case "castelo09":

            desenharCastelo09(p);

            break;

        default:

            plataformaAnterior09(p);
    }
};

const inimigoAnterior09 = drawEnemy;

drawEnemy = function (e) {

    switch (e.type) {

        case "caranguejo09":

            desenharCaranguejo09(e);

            break;

        case "gaivota09":

            desenharGaivota09(e);

            break;

        case "bola09":

            desenharBola09(e);

            break;

        default:

            inimigoAnterior09(e);
    }
};

const finalAnterior09 = drawFinish;

drawFinish = function (...args) {

    if (emCopacabana09()) {

        desenharFinal09();

    } else {

        finalAnterior09(...args);
    }
};

// ============================================
// MOVIMENTOS EXCLUSIVOS DA PRAIA
// ============================================

const atualizarAnterior09 = update;

update = function (...args) {

    if (!running) return;

    if (emCopacabana09()) {

        for (const e of enemies) {

            if (!e.alive) continue;

            // Voo suave das gaivotas

            if (e.type === "gaivota09") {

                e.y = e.baseY +

                    Math.sin(
                        frame / 23 + e.origin
                    ) * 22;
            }

            // Bolas quicando

            if (e.type === "bola09") {

                e.y = 436 -

                    Math.abs(
                        Math.sin(
                            frame / 20 + e.origin
                        )
                    ) * 65;
            }
        }
    }

    atualizarAnterior09(...args);

    if (!running || !emCopacabana09()) return;

    // Impede caranguejos de sair do terreno

    for (const e of enemies) {

        if (
            !e.alive ||
            e.type !== "caranguejo09"
        ) continue;

        const temChao = platforms.some(p =>

            p.type === "ground" &&

            e.x + e.w / 2 >= p.x &&

            e.x + e.w / 2 < p.x + p.w
        );

        if (!temChao) {

            e.x = e.origin;

            e.direction *= -1;
        }
    }
};

console.log(
    "SUPER CRIA 0.9 - PARTIU COPA!"
);
