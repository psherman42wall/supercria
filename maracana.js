
// ============================================
// SUPER CRIA 0.10 - DIA DE MARACA!
// ============================================

let faseMaracana010 = false;
let decoracoes010 = [];
let setor010 = -1;
let tacaEncontrada010 = false;

const CHAVE_TACA010 = "super_cria_taca_maraca";

// ============================================
// IDENTIFICACAO DA FASE
// ============================================

const faseAnterior010 = faseAtual083;

faseAtual083 = function () {

    if (faseMaracana010) return 5;

    return faseAnterior010();
};

// ============================================
// CONSTRUCAO DO MARACANA
// ============================================

function criarMaracana010() {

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

    faseBarbearia07 = false;
    faseAvenida08 = false;

    barbeariaConcluida07 = true;
    avenidaConcluida08 = true;

    decoracoes010 = [];
    setor010 = -1;
    tacaEncontrada010 = false;

    resetPlayer();

    player.x = 80;
    player.y = 350;

    camera = 0;

    // ========================================
    // TERRENO PRINCIPAL
    // ========================================

    addPlatform(0, 470, 1250, 100, "ground");

    addPlatform(1370, 470, 1130, 100, "ground");

    addPlatform(2620, 470, 980, 100, "ground");

    addPlatform(3720, 470, 1480, 100, "ground");

    // ========================================
    // RAMPAS DE ACESSO EM DEGRAUS
    // ========================================

    for (let i = 0; i < 6; i++) {

        addPlatform(
            650 + i * 65,
            450 - i * 25,
            65,
            20,
            "rampa010"
        );
    }

    // ========================================
    // PLATAFORMAS E ARQUIBANCADAS
    // ========================================

    [
        [300, 355, 140],
        [1030, 305, 180],
        [1190, 375, 230],
        [1510, 350, 160],
        [1770, 280, 170],
        [2040, 350, 170],
        [2420, 380, 220],
        [2800, 355, 160],
        [3100, 290, 160],
        [3480, 380, 250],
        [3900, 350, 160],
        [4250, 310, 160],
        [4620, 350, 160]

    ].forEach(([x, y, w]) => {

        addPlatform(
            x, y, w, 24,
            "arquibancada010"
        );

        for (let j = 0; j < 4; j++) {

            addItem(
                x + 12 + j * 30,
                y - 35,
                "coin"
            );
        }
    });

    // ========================================
    // BANDEIROES JOGAVEIS
    // ========================================

    [
        [1650, 220, 130, 0],
        [1960, 210, 140, 1],
        [2200, 260, 140, 2],
        [2930, 220, 140, 3]

    ].forEach(([x, y, w, clube]) => {

        addPlatform(
            x, y, w, 18,
            "bandeirao010"
        );

        platforms[platforms.length - 1].clube =
            clube;

        addItem(x + 20, y - 35, "coin");
        addItem(x + 55, y - 35, "coin");
        addItem(x + 90, y - 35, "coin");
    });

    // ========================================
    // CATRACAS E OBSTACULOS
    // ========================================

    [
        [480, 410],
        [570, 410],
        [1450, 415],
        [2330, 415],
        [3300, 415]

    ].forEach(([x, y]) => {

        addPlatform(
            x, y, 45, 470 - y,
            "catraca010"
        );
    });

    // ========================================
    // PODERES
    // ========================================

    criarBloco07(220, 330, "globo");

    criarBloco07(1400, 330, "mate");

    criarBloco07(2130, 240, "pipa");

    criarBloco07(3000, 340, "chinelo");

    criarBloco07(4080, 335, "acai");

    // ========================================
    // MOEDAS NO CHAO
    // ========================================

    [
        160, 1100, 1550,
        2150, 2700, 3200,
        3800, 4500, 4900

    ].forEach(x => {

        for (let i = 0; i < 4; i++) {

            addItem(
                x + i * 30,
                425,
                "coin"
            );
        }
    });

    // ========================================
    // BOLAS DE FUTEBOL
    // ========================================

    [
        850, 1130, 1700,
        2250, 2800, 3400,
        3900, 4300, 4750

    ].forEach(x => {

        enemies.push({

            x,
            y: 436,

            w: 34,
            h: 34,

            origin: x,
            direction: -1,

            alive: true,

            type: "futebol010"
        });
    });

    // ========================================
    // MASCOTES CARTUNESCOS
    // ========================================

    [1850, 3150, 4580].forEach(x => {

        enemies.push({

            x,
            y: 430,

            w: 36,
            h: 40,

            origin: x,
            direction: -1,

            alive: true,

            type: "mascote010"
        });
    });

    // ========================================
    // TORCEDORES E VENDEDORES
    // ========================================

    decoracoes010 = [

        { x: 150, tipo: "torcedor", clube: 0 },

        { x: 390, tipo: "torcedor", clube: 1 },

        { x: 1100, tipo: "torcedor", clube: 2 },

        { x: 1550, tipo: "torcedor", clube: 3 },

        { x: 2300, tipo: "torcedor", clube: 0 },

        { x: 2750, tipo: "torcedor", clube: 1 },

        { x: 3950, tipo: "torcedor", clube: 2 },

        { x: 4850, tipo: "torcedor", clube: 3 }
    ];

    updateHUD();

    atualizarHUD010();

    say("MUNDO 1-5 - DIA DE MARACA!", 200);
}

// ============================================
// HUD
// ============================================

function atualizarHUD010() {

    if (!faseMaracana010) return;

    const mundo = document.getElementById("world");

    if (mundo) {

        mundo.textContent = "MUNDO 1-5";
    }
}

const hudAnterior010 = updateHUD;

updateHUD = function (...args) {

    hudAnterior010(...args);

    atualizarHUD010();
};

// ============================================
// PALETAS DOS CLUBES
// ============================================

const clubes010 = [

    ["#c9343b", "#25262a"],

    ["#25262a", "#f0eee3"],

    ["#84344f", "#347452"],

    ["#f0eee3", "#25262a"]
];

// ============================================
// FUNDO EXTERNO DO ESTADIO
// ============================================

function exterior010() {

    rect(0, 0, W, H, "#91c4dc");

    circle(780, 80, 42, "#fff0b2");

    for (let i = -1; i < 6; i++) {

        artCloud(
            i * 230 - camera * .08,
            65 + (i % 3) * 20,
            .8
        );
    }

    const x = -camera * .3;

    // Corpo oval do estadio

    ctx.fillStyle = "#c5ceca";

    ctx.beginPath();

    ctx.ellipse(
        500 + x, 230,
        570, 155,
        0, 0, Math.PI * 2
    );

    ctx.fill();

    rect(x - 50, 230, 1150, 170, "#c3c9c5");

    // Cobertura

    ctx.fillStyle = "#e8e9df";

    ctx.beginPath();

    ctx.ellipse(
        500 + x, 145,
        575, 65,
        0, 0, Math.PI * 2
    );

    ctx.fill();

    // Colunas externas

    for (let i = 0; i < 20; i++) {

        const px = x + i * 65;

        rect(px, 180, 45, 200, "#71858d");

        rect(px, 180, 12, 210, "#e0e0d6");

        rect(px + 42, 180, 10, 210, "#aab6b4");

        rect(px, 285, 52, 8, "#d7dcd4");
    }

    // Entrada principal

    rect(x + 280, 265, 300, 50, "#344b56");

    text(
        "MARACANA",
        x + 335, 300,
        32, "#eee9d8"
    );

    rect(0, 400, W, 140, "#a2a9a6");

    // Rampas decorativas

    artPolygon([

        [x + 50, 420],
        [x + 410, 300],
        [x + 450, 320],
        [x + 90, 440]

    ], "#d7d9d0");

    // Estatua do Bellini

    desenharBellini010(190 - camera * .65);
}

// ============================================
// ESTATUA DO BELLINI
// ============================================

function desenharBellini010(x) {

    const y = 455;

    rect(x - 35, y - 55, 70, 55, "#858f8c");

    rect(x - 40, y - 60, 80, 8, "#b9c0b7");

    text("BELLINI", x - 25, y - 25, 12, "#e5e5d8");

    const bronze = "#817a52";

    // Pernas e corpo

    rect(x - 14, y - 100, 12, 40, bronze);

    rect(x + 2, y - 100, 12, 40, bronze);

    rect(x - 20, y - 150, 40, 55, bronze);

    circle(x, y - 167, 16, bronze);

    // Bracos erguidos

    rect(x - 27, y - 185, 10, 45, bronze);

    rect(x + 17, y - 185, 10, 45, bronze);

    // Taca

    rect(x - 12, y - 205, 24, 20, "#a69a60");

    rect(x - 4, y - 215, 8, 15, "#a69a60");

    rect(x - 15, y - 218, 30, 5, "#a69a60");
}

// ============================================
// ARQUIBANCADAS E TORCIDA
// ============================================

function interior010() {

    rect(0, 0, W, H, "#9cc9d8");

    // Cobertura curva

    ctx.fillStyle = "#e0e4dc";

    ctx.beginPath();

    ctx.ellipse(
        W / 2, -10,
        650, 100,
        0, 0, Math.PI * 2
    );

    ctx.fill();

    // Estrutura do teto

    for (let i = 0; i < 18; i++) {

        const x = i * 65 -
            (camera * .15) % 65;

        rect(x, 0, 8, 105, "#a5b3b3");
    }

    // Arquibancadas

    for (let linha = 0; linha < 10; linha++) {

        const y = 110 + linha * 29;

        rect(
            0, y, W, 28,
            linha % 2 === 0
                ? "#a1b1b1"
                : "#82989d"
        );

        for (let i = -1; i < 65; i++) {

            const x = i * 16 -
                (camera * .25) % 16;

            const clube =
                Math.floor(
                    artRandom(i + linha * 100) * 4
                );

            const p = clubes010[
                Math.max(0, Math.min(3, clube))
            ];

            const pulo = Math.sin(
                frame / 12 + i + linha
            ) > .85 ? 3 : 0;

            const pele = [

                "#b77a50",
                "#e1b28a",
                "#8d5b40"

            ][Math.abs(i + linha) % 3];

            rect(
                x + 4, y + 3 - pulo,
                7, 7, pele
            );

            rect(
                x + 2, y + 10 - pulo,
                11, 11, p[0]
            );

            rect(
                x + 2, y + 14 - pulo,
                11, 3, p[1]
            );
        }
    }

    // Corredores

    rect(0, 220, W, 10, "#c3ccc7");

    rect(0, 350, W, 12, "#c3ccc7");

    // Bandeiroes decorativos

    for (let i = 0; i < 4; i++) {

        desenharBandeirao010({

            x: 50 + i * 270 -
                (camera * .18) % 270,

            y: 170 + (i % 2) * 120,

            w: 170,
            h: 18,
            clube: i

        }, true);
    }

    // Placar

    rect(365, 30, 230, 72, "#23343c");

    rect(370, 35, 220, 62, "#15252c");

    text(
        "SUPER CRIA",
        405, 55, 17, "#e8c65d"
    );

    const minutos = String(
        Math.floor(frame / 3600) % 90
    ).padStart(2, "0");

    const segundos = String(
        Math.floor(frame / 60) % 60
    ).padStart(2, "0");

    text(
        minutos + ":" + segundos,
        435, 85, 26, "#eee9d8"
    );

    rect(0, 420, W, 120, "#778a87");
}

// ============================================
// TUNEL DOS JOGADORES
// ============================================

function tunel010() {

    rect(0, 0, W, H, "#263740");

    for (let i = -1; i < 8; i++) {

        const x = i * 180 -
            (camera * .5) % 180;

        rect(x, 0, 20, 470, "#3d515a");

        rect(x + 20, 0, 5, 470, "#52656b");

        rect(x + 45, 45, 90, 10, "#f3e9bc");

        const luz = ctx.createLinearGradient(
            0, 55, 0, 400
        );

        luz.addColorStop(0, "#fff1ba33");
        luz.addColorStop(1, "#fff1ba00");

        ctx.fillStyle = luz;

        ctx.beginPath();

        ctx.moveTo(x + 45, 55);
        ctx.lineTo(x + 135, 55);
        ctx.lineTo(x + 170, 400);
        ctx.lineTo(x + 10, 400);

        ctx.closePath();
        ctx.fill();
    }

    rect(0, 245, W, 8, "#c8c6b7");

    rect(0, 260, W, 5, "#829398");

    rect(0, 420, W, 120, "#52666c");

    text(
        "ACESSO AO GRAMADO >>>",
        300, 160, 22, "#dce1d6"
    );
}

// ============================================
// GRAMADO
// ============================================

function gramado010() {

    interior010();

    rect(0, 410, W, 130, "#4c8e50");

    for (let i = -1; i < 12; i++) {

        const x = i * 110 -
            (camera * .5) % 110;

        rect(x, 410, 55, 130, "#589c57");
    }

    rect(0, 435, W, 4, "#e8ebd8");

    // Gol decorativo

    const x = 4900 - camera;

    rect(x, 315, 7, 155, "#f2f1e6");

    rect(x + 160, 315, 7, 155, "#f2f1e6");

    rect(x, 315, 167, 7, "#f2f1e6");

    ctx.save();

    ctx.globalAlpha = .5;

    for (let i = 0; i < 160; i += 13) {

        rect(x + i, 322, 1, 148, "#eeeede");
    }

    for (let i = 322; i < 470; i += 13) {

        rect(x, i, 160, 1, "#eeeede");
    }

    ctx.restore();
}

// ============================================
// IDENTIFICAR SETOR DO ESTADIO
// ============================================

function setorMaracana010() {

    const x = camera + W / 2;

    if (x < 1350) return 0;

    if (x < 2850) return 1;

    if (x < 3650) return 2;

    return 3;
}

// ============================================
// FUNDO PRINCIPAL
// ============================================

function fundoMaracana010() {

    const setor = setorMaracana010();

    if (setor === 0) exterior010();

    else if (setor === 1) interior010();

    else if (setor === 2) tunel010();

    else gramado010();

    ctx.save();

    ctx.translate(-camera, 0);

    decoracoes010.forEach(d => {

        if (
            d.x < camera - 100 ||
            d.x > camera + W + 100
        ) return;

        desenharTorcedor010(d);
    });

    premios06.forEach(desenharPremio06);

    desenharChinelos06();

    desenharTaca010();

    ctx.restore();
}

// ============================================
// TORCEDORES PASSIVOS
// ============================================

function desenharTorcedor010(d) {

    const x = d.x;
    const y = 470;

    const p = clubes010[d.clube];

    const movimento = Math.sin(
        frame / 15 + x
    ) * 2;

    // Pernas

    rect(x - 12, y - 20, 10, 15, "#b77a50");

    rect(x + 2, y - 20, 10, 15, "#b77a50");

    rect(x - 14, y - 5, 14, 5, "#e5e2d7");

    rect(x + 1, y - 5, 14, 5, "#e5e2d7");

    // Bermuda

    rect(x - 15, y - 32, 30, 15, "#344452");

    // Camiseta

    rect(x - 16, y - 58, 32, 26, p[0]);

    if (d.clube === 0) {

        rect(x - 16, y - 52, 32, 6, p[1]);

        rect(x - 16, y - 40, 32, 6, p[1]);

    } else if (d.clube === 1) {

        artPolygon([

            [x - 16, y - 58],
            [x - 6, y - 58],
            [x + 16, y - 38],
            [x + 16, y - 32],
            [x + 6, y - 32],
            [x - 16, y - 51]

        ], p[1]);

    } else {

        for (let i = 0; i < 3; i++) {

            rect(
                x - 12 + i * 10,
                y - 58, 5, 26, p[1]
            );
        }
    }

    // Cabeca

    rect(x - 12, y - 80, 24, 22, "#b77a50");

    rect(x - 14, y - 84, 28, 9, "#29282c");

    rect(x - 7, y - 72, 3, 4, "#29282c");

    rect(x + 5, y - 72, 3, 4, "#29282c");

    // Bracos animados

    rect(
        x - 24, y - 56 + movimento,
        8, 24, "#b77a50"
    );

    rect(
        x + 16, y - 56 - movimento,
        8, 24, "#b77a50"
    );
}

// ============================================
// BANDEIROES
// ============================================

function desenharBandeirao010(p, decorativo = false) {

    const cores = clubes010[p.clube || 0];

    const altura = decorativo ? 75 : 55;

    for (let i = 0; i < p.w; i += 5) {

        const vento = Math.sin(
            i / 20 + frame / 14
        ) * 5;

        rect(
            p.x + i,
            p.y + vento,
            5, altura,
            cores[0]
        );

        if (p.clube === 0) {

            rect(
                p.x + i,
                p.y + 12 + vento,
                5, 13, cores[1]
            );

            rect(
                p.x + i,
                p.y + 38 + vento,
                5, 13, cores[1]
            );

        } else if (p.clube === 1) {

            rect(
                p.x + i,
                p.y + i / p.w * 35 + vento,
                5, 15, cores[1]
            );

        } else if (Math.floor(i / 20) % 2 === 0) {

            rect(
                p.x + i,
                p.y + vento,
                5, altura, cores[1]
            );
        }
    }

    if (!decorativo) {

        // Superficie fixa de colisao

        rect(
            p.x, p.y,
            p.w, 5, "#eee9d8"
        );
    }
}

// ============================================
// PLATAFORMAS
// ============================================

function plataformaMaracana010(p) {

    if (p.type === "ground") {

        const gramado = p.x >= 3720;

        rect(
            p.x, p.y,
            p.w, p.h,
            gramado ? "#4c8e50" : "#a2aaa8"
        );

        rect(
            p.x, p.y,
            p.w, 6,
            gramado ? "#82b66b" : "#dce0d6"
        );

        const inicio = Math.max(
            p.x,
            Math.floor(camera / 40) * 40
        );

        const fim = Math.min(
            p.x + p.w,
            camera + W + 40
        );

        for (let x = inicio; x < fim; x += 40) {

            if (gramado) {

                rect(
                    x, p.y + 6,
                    20, p.h - 6, "#589c57"
                );

            } else {

                rect(
                    x, p.y + 15,
                    2, p.h - 15, "#879593"
                );
            }
        }

        return true;
    }

    if (
        p.type === "rampa010" ||
        p.type === "arquibancada010"
    ) {

        rect(p.x, p.y, p.w, p.h, "#aab7b4");

        rect(p.x, p.y, p.w, 5, "#e6e7dc");

        rect(
            p.x, p.y + p.h - 5,
            p.w, 5, "#748a90"
        );

        return true;
    }

    if (p.type === "bandeirao010") {

        desenharBandeirao010(p);

        return true;
    }

    if (p.type === "catraca010") {

        rect(p.x, p.y, p.w, p.h, "#72858a");

        rect(
            p.x + 5, p.y + 5,
            p.w - 10, p.h - 5, "#a9b6b5"
        );

        rect(p.x - 6, p.y + 15, p.w + 12, 5, "#d7ded7");

        rect(
            p.x + p.w / 2 - 3,
            p.y + 5, 6, p.h - 5, "#536b75"
        );

        return true;
    }

    return false;
}

// ============================================
// BOLA DE FUTEBOL ANIMADA
// ============================================

function desenharFutebol010(e) {

    if (!e.alive) return;

    ctx.save();

    ctx.translate(
        e.x + e.w / 2,
        e.y + e.h / 2
    );

    ctx.rotate(e.x / 17);

    circle(0, 0, 17, "#f3f0e5");

    circle(0, 0, 6, "#30363b");

    for (let i = 0; i < 5; i++) {

        const angulo = i * Math.PI * 2 / 5;

        circle(

            Math.cos(angulo) * 12,

            Math.sin(angulo) * 12,

            4,

            "#30363b"
        );
    }

    ctx.restore();
}

// ============================================
// MASCOTE CARTUNESCO
// ============================================

function desenharMascote010(e) {

    if (!e.alive) return;

    const x = e.x;
    const y = e.y;

    const passo = Math.sin(frame / 5) * 3;

    rect(x + 4, y + 30, 10, 10 + passo, "#c9a346");

    rect(x + 22, y + 30, 10, 10 - passo, "#c9a346");

    rect(x + 2, y + 15, 32, 20, "#e3bd54");

    rect(x + 5, y + 2, 26, 22, "#e3bd54");

    rect(x + 2, y, 8, 10, "#a98437");

    rect(x + 26, y, 8, 10, "#a98437");

    rect(x + 9, y + 9, 5, 6, "#30363b");

    rect(x + 22, y + 9, 5, 6, "#30363b");

    rect(x + 13, y + 18, 10, 4, "#a98437");
}

// ============================================
// TACA SECRETA
// ============================================

const taca010 = {

    x: 2030,
    y: 165,
    w: 28,
    h: 36
};

function desenharTaca010() {

    if (tacaEncontrada010) return;

    const x = taca010.x;
    const y = taca010.y;

    rect(x + 4, y, 20, 17, "#e8bf4e");

    rect(x, y + 3, 4, 10, "#c99d38");

    rect(x + 24, y + 3, 4, 10, "#c99d38");

    rect(x + 11, y + 17, 6, 12, "#c99d38");

    rect(x + 5, y + 29, 18, 7, "#e8bf4e");

    if (Math.floor(frame / 15) % 2 === 0) {

        rect(x - 5, y - 5, 4, 4, "#fff4bb");

        rect(x + 30, y + 10, 4, 4, "#fff4bb");
    }
}

function coletarTaca010() {

    if (tacaEncontrada010) return;

    if (!overlap(player, taca010)) return;

    tacaEncontrada010 = true;

    coins += 25;

    updateHUD();

    criaSound("secret");

    burst(
        taca010.x,
        taca010.y,
        "#efcb69",
        18
    );

    say("TACA SECRETA DO MARACA! +25", 220);

    if (!modoTeste083) {

        try {

            localStorage.setItem(
                CHAVE_TACA010,
                "true"
            );

        } catch (erro) {

            console.warn(erro);
        }

        salvarAventura083();
    }
}

// ============================================
// FINAL DA FASE
// ============================================

function desenharFinal010() {

    const x = 4980;

    rect(x, 260, 8, 210, "#d6dcd5");

    rect(x + 135, 260, 8, 210, "#d6dcd5");

    rect(x - 15, 245, 175, 55, "#263b44");

    rect(x - 10, 250, 165, 45, "#3d5963");

    text(
        "FIM DE JOGO!",
        x + 3, 271, 17, "#efcb69"
    );

    text(
        "O MARACA E NOSSO!",
        x - 1, 290, 12, "#f1eee0"
    );

    // Bandeiras dos quatro clubes

    for (let i = 0; i < 4; i++) {

        rect(
            x + i * 35, 310,
            30, 20, clubes010[i][0]
        );

        rect(
            x + i * 35, 318,
            30, 5, clubes010[i][1]
        );
    }
}

// ============================================
// INTEGRACAO COM O CARREGAMENTO
// ============================================


// ============================================
// INTEGRACAO COM O CARREGAMENTO
// ============================================

const carregarAnterior010 = loadLevel;

loadLevel = function (...args) {

    if (faseMaracana010) {

        checkpoint084 = null;

        criarMaracana010();

        criarCheckpoints084();

        faseSonora085 = 0;
        passoMusical085 = 0;

        return;
    }

    carregarAnterior010(...args);
};

// ============================================
// NOVA PARTIDA
// ============================================

const iniciarAnterior010 = startGame;

startGame = function (...args) {

    faseMaracana010 = false;

    iniciarAnterior010(...args);
};

// ============================================
// GRAFICOS
// ============================================

const fundoAnterior010 = drawBackground;

drawBackground = function (...args) {

    if (faseMaracana010) {

        fundoMaracana010();

    } else {

        fundoAnterior010(...args);
    }
};

const plataformaAnterior010 = drawPlatform;

drawPlatform = function (p) {

    if (faseMaracana010) {

        if (
            p.x + p.w < camera - 100 ||
            p.x > camera + W + 100
        ) return;

        if (plataformaMaracana010(p)) return;
    }

    plataformaAnterior010(p);
};

const inimigoAnterior010 = drawEnemy;

drawEnemy = function (e) {

    if (e.type === "futebol010") {

        desenharFutebol010(e);

        return;
    }

    if (e.type === "mascote010") {

        desenharMascote010(e);

        return;
    }

    inimigoAnterior010(e);
};

const finalAnterior010 = drawFinish;

drawFinish = function (...args) {

    if (faseMaracana010) {

        desenharFinal010();

    } else {

        finalAnterior010(...args);
    }
};

// ============================================
// TRANSICAO COPACABANA -> MARACANA
// ============================================

const finalizarAnterior010 = finishGame;

finishGame = function (venceu, ...args) {

    if (
        venceu === true &&
        !faseMaracana010 &&
        faseAtual083() === 4
    ) {

        if (!modoTeste083) {

            conquistarFase086(4);

            if (!dados083.fasesConcluidas.includes(4)) {

                dados083.fasesConcluidas.push(4);
            }

            apagarCheckpoint084();
        }

        faseMaracana010 = true;

        level = 2;

        running = true;

        loadLevel();

        faseObservada083 = 5;

        if (!modoTeste083) {

            salvarAventura083(true);
        }

        criaSound("win");

        say("PARTIU MARACANA!", 200);

        return;
    }

    finalizarAnterior010(venceu, ...args);
};

// ============================================
// MOVIMENTOS EXCLUSIVOS
// ============================================

const atualizarAnterior010 = update;

update = function (...args) {

    if (!running) return;

    if (faseMaracana010) {

        enemies.forEach(e => {

            if (!e.alive) return;

            if (e.type === "futebol010") {

                e.y = 436 -

                    Math.abs(
                        Math.sin(
                            frame / 19 + e.origin
                        )
                    ) * 70;
            }
        });
    }

    atualizarAnterior010(...args);

    if (!running || !faseMaracana010) return;

    atualizarHUD010();

    coletarTaca010();

    // Mensagens dos setores

    const setor = setorMaracana010();

    if (setor !== setor010) {

        setor010 = setor;

        const nomes = [

            "CHEGAMOS AO MARACA!",

            "A TORCIDA TA EM FESTA!",

            "TUNEL DOS JOGADORES",

            "PARTIU GRAMADO!"
        ];

        say(nomes[setor], 150);
    }

    // Mantem os mascotes no terreno

    enemies.forEach(e => {

        if (
            !e.alive ||
            e.type !== "mascote010"
        ) return;

        const temChao = platforms.some(p =>

            p.type === "ground" &&

            e.x + e.w / 2 >= p.x &&

            e.x + e.w / 2 < p.x + p.w
        );

        if (!temChao) {

            e.x = e.origin;

            e.direction *= -1;
        }
    });
};

// ============================================
// MODO DE TESTES - F5
// ============================================

const selecionarAnterior010 = selecionarFase08;

selecionarFase08 = function (numero) {

    if (Number(numero) !== 5) {

        if (partidaAtiva083) {

            salvarAventura083();
        }

        faseMaracana010 = false;

        selecionarAnterior010(numero);

        return;
    }

    if (partidaAtiva083) {

        salvarAventura083();
    }

    partidaAtiva083 = false;

    modoTeste083 = true;

    pausado083 = false;

    faseMaracana010 = true;

    level = 2;

    coins = 0;

    lives = 3;

    running = true;

    nextExtraLife = 100;

    limparTeclas083();

    loadLevel();

    document.getElementById(
        "menu"
    ).style.display = "none";

    mostrarAvisoSave083(
        "MODO TESTE - SEM SAVE"
    );
};

// ============================================
// BOTAO DO MARACANA
// ============================================

const seletor010 = document.getElementById(
    "seletor08"
);

if (seletor010) {

    const botao010 = document.createElement(
        "button"
    );

    botao010.textContent = "F5 - MARACANA";

    botao010.onclick = () => {

        selecionarFase08(5);
    };

    seletor010.appendChild(botao010);
}

// ============================================
// ATALHO DE TECLADO
// ============================================

window.addEventListener("keydown", e => {

    if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
    ) return;

    if (e.code === "F5" && !e.ctrlKey && !e.repeat) {

        e.preventDefault();

        selecionarFase08(5);
    }
});

// ============================================
// INICIALIZACAO
// ============================================

console.log(
    "SUPER CRIA 0.10 - DIA DE MARACA!"
);
