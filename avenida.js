
// ============================================
// SUPER CRIA 0.8
// AVENIDA BRASIL - TUDO PARADO!
// ============================================

let faseAvenida08 = false;
let avenidaConcluida08 = false;

let veiculos08 = [];
let semaforos08 = [];

let faseInicio08 = 0;

// ============================================
// CONSTRUÇÃO DA FASE
// ============================================

function criarAvenida08() {

    faseAvenida08 = true;
    faseBarbearia07 = false;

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

    faseInicio08 = frame;

    resetPlayer();

    player.x = 80;
    player.y = 350;

    camera = 0;

    // Pista fantasiosa

    addPlatform(
        0, 470, 1200, 100, "ground"
    );

    addPlatform(
        1340, 470, 1060, 100, "ground"
    );

    addPlatform(
        2550, 470, 1050, 100, "ground"
    );

    addPlatform(
        3750, 470, 1450, 100, "ground"
    );

    // Ônibus e caminhões

    criarVeiculo08(
        340, 370, 190, "onibus", 45
    );

    criarVeiculo08(
        690, 335, 210, "caminhao", 65
    );

    criarVeiculo08(
        1160, 385, 220, "onibus", 35
    );

    criarVeiculo08(
        1510, 365, 185, "onibus", 45
    );

    criarVeiculo08(
        1900, 310, 220, "caminhao", 65
    );

    criarVeiculo08(
        2370, 380, 210, "onibus", 35
    );

    criarVeiculo08(
        2750, 350, 210, "caminhao", 55
    );

    criarVeiculo08(
        3190, 365, 180, "onibus", 50
    );

    criarVeiculo08(
        3560, 380, 230, "caminhao", 35
    );

    criarVeiculo08(
        3970, 355, 190, "onibus", 60
    );

    criarVeiculo08(
        4440, 325, 210, "caminhao", 45
    );

    // Caminhos superiores

    [
        [900, 245, 180],
        [1700, 240, 180],
        [2900, 245, 200],
        [4200, 230, 190]

    ].forEach(([x, y, w]) => {

        addPlatform(
            x, y, w, 22, "viaduto08"
        );

        for (let i = 0; i < 5; i++) {

            addItem(
                x + 12 + i * 30,
                y - 35,
                "coin"
            );
        }
    });

    // Blocos misteriosos

    criarBloco07(220, 335, "globo");
    criarBloco07(1000, 340, "mate");
    criarBloco07(1750, 340, "pipa");
    criarBloco07(3050, 340, "chinelo");
    criarBloco07(4600, 350, "acai");

    criarBlocoMoto08(570, 335);
    criarBlocoMoto08(2670, 335);
    criarBlocoMoto08(3850, 335);

    // Inimigos

    [
        260, 850, 1080,
        1450, 1810, 2220,
        2680, 3120, 3480,
        3950, 4350, 4780

    ].forEach(x => {

        criarCone08(x);
    });

    // Semáforos

    semaforos08 = [
        { x: 600, offset: 0 },
        { x: 1700, offset: 90 },
        { x: 2800, offset: 180 },
        { x: 4200, offset: 270 }
    ];

    // NPCs decorativos

    npcs05 = [
        {
            x: 130,
            y: 470,
            name: "Motorista",
            skin: "#a97550",
            shirt: "#65899d",
            phrase: "Tá tudo parado, cria!",
            falou: false
        },
        {
            x: 4860,
            y: 470,
            name: "Tio do mate",
            skin: "#a77a53",
            shirt: "#d3ad55",
            phrase: "A praia é logo ali!",
            falou: false
        }
    ];

    atualizarMundo08();

    say(
        "MUNDO 1-3 - AVENIDA BRASIL!",
        180
    );
}

// ============================================
// BLOCOS DO MOTOTÁXI
// ============================================

function criarBlocoMoto08(x, y) {

    const b = {
        x,
        y,
        w: 48,
        h: 36,
        type: "motoBox",
        used: false,
        bounce: 0
    };

    if (platforms.some(p => overlap(p, b))) {

        return;
    }

    platforms.push(b);
    blocosMoto051.push(b);
}

// ============================================
// VEÍCULOS - PLATAFORMAS MÓVEIS
// ============================================

function criarVeiculo08(
    x, y, w, modelo, amplitude
) {

    const v = {
        x,
        y,
        w,
        h: 22,
        type: "veiculo08",
        modelo,
        baseX: x,
        amplitude,
        phase: x / 200,
        movimento: 0
    };

    veiculos08.push(v);
    platforms.push(v);

    for (let i = 0; i < 4; i++) {

        const moeda = {
            x: x + 30 + i * 35,
            y: y - 35,
            w: 24,
            h: 24,
            type: "coin",
            collected: false
        };

        items.push(moeda);

        if (!v.moedas) {

            v.moedas = [];
        }

        v.moedas.push({
            item: moeda,
            offset: 30 + i * 35
        });
    }
}

function moverVeiculos08() {

    for (const v of veiculos08) {

        const oldX = v.x;

        const emCima =
            Math.abs(
                player.y + player.h - v.y
            ) < 5 &&
            player.x + player.w > v.x &&
            player.x < v.x + v.w;

        // Alterna movimento e parada

        const ciclo =
            (frame + v.baseX) % 300;

        if (ciclo < 190) {

            v.movimento += .014;
        }

        v.x = v.baseX +
            Math.sin(
                v.movimento + v.phase
            ) * v.amplitude;

        if (emCima) {

            player.x += v.x - oldX;
        }

        if (v.moedas) {

            v.moedas.forEach(m => {

                m.item.x =
                    v.x + m.offset;
            });
        }
    }
}

// ============================================
// INIMIGOS - CONES REVOLTADOS
// ============================================

function criarCone08(x) {

    enemies.push({
        x,
        y: 438,
        w: 30,
        h: 32,
        origin: x,
        direction: -1,
        alive: true,
        type: "cone08"
    });
}

function desenharCone08(e) {

    if (!e.alive) return;

    ctx.save();

    ctx.translate(
        e.x + e.w / 2,
        e.y + e.h
    );

    const passo =
        Math.sin(frame / 5) * 2;

    // Pés

    rect(-13 + passo, -5,
        10, 5, "#343c40");

    rect(3 - passo, -5,
        10, 5, "#343c40");

    // Corpo

    artPolygon([
        [-14, -6],
        [-5, -32],
        [5, -32],
        [14, -6]
    ], "#a75c35");

    artPolygon([
        [-11, -8],
        [-3, -30],
        [3, -30],
        [11, -8]
    ], "#e89245");

    // Faixa branca

    rect(-8, -17,
        16, 5, "#f5e7cf");

    // Base

    rect(-16, -7,
        32, 5, "#535c5f");

    // Olhos

    rect(-7, -23,
        5, 5, "#fff1d8");

    rect(2, -23,
        5, 5, "#fff1d8");

    rect(-5, -22,
        2, 3, "#30363b");

    rect(3, -22,
        2, 3, "#30363b");

    // Sobrancelhas

    rect(-8, -26,
        6, 2, "#75482f");

    rect(2, -26,
        6, 2, "#75482f");

    ctx.restore();
}

// ============================================
// FUNDO DA AVENIDA BRASIL
// ============================================

function fundoAvenida08() {

    const ceu = ctx.createLinearGradient(
        0, 0, 0, H
    );

    ceu.addColorStop(0, "#91b9ce");
    ceu.addColorStop(1, "#e0d8bd");

    ctx.fillStyle = ceu;
    ctx.fillRect(0, 0, W, H);

    // Sol

    circle(
        780 - camera * .025,
        85, 42, "#f7e4b1"
    );

    // Montanhas distantes

    for (let i = -1; i < 8; i++) {

        const x =
            i * 300 -
            (camera * .08) % 300;

        artPolygon([
            [x - 100, 350],
            [x + 60, 130],
            [x + 130, 200],
            [x + 200, 110],
            [x + 380, 350]
        ], "#8da79e");
    }

    // Prédios distantes

    for (let i = -1; i < 30; i++) {

        const x =
            i * 52 -
            (camera * .22) % 52;

        const altura =
            70 + artRandom(i + 30) * 125;

        const y = 405 - altura;

        const cores = [
            "#b4b5aa",
            "#c5b6a3",
            "#a8b8b8",
            "#b7a79a"
        ];

        rect(
            x, y,
            47, altura,
            cores[(i + 40) % 4]
        );

        for (
            let janela = y + 12;
            janela < 390;
            janela += 18
        ) {

            rect(
                x + 8, janela,
                8, 10, "#819397"
            );

            rect(
                x + 29, janela,
                8, 10, "#819397"
            );
        }
    }

    // Viaduto ao fundo

    rect(0, 345, W, 19, "#929c9d");
    rect(0, 345, W, 5, "#c1c7c1");

    for (let i = -1; i < 8; i++) {

        const x =
            i * 220 -
            (camera * .45) % 220;

        rect(
            x, 364,
            24, 100, "#a3aaa6"
        );
    }

    // Mureta

    rect(0, 425, W, 45, "#aeb3ac");
    rect(0, 425, W, 5, "#d8d9ca");

    for (let i = -1; i < 20; i++) {

        const x =
            i * 70 -
            (camera * .65) % 70;

        rect(x, 432, 3, 38, "#8d9694");
    }
}

// ============================================
// DESENHO DOS VEÍCULOS
// ============================================

function desenharVeiculo08(v) {

    const x = v.x;
    const y = v.y;
    const w = v.w;

    const altura = 470 - y;

    if (v.modelo === "onibus") {

        // Carroceria

        rect(
            x, y,
            w, altura - 9,
            "#385e71"
        );

        rect(
            x + 3, y + 3,
            w - 6, 7,
            "#80a8b8"
        );

        // Janelas

        const janelaW = 25;

        for (
            let j = 10;
            j < w - 25;
            j += 31
        ) {

            rect(
                x + j,
                y + 17,
                janelaW, 26,
                "#273e49"
            );

            rect(
                x + j + 3,
                y + 20,
                janelaW - 6, 20,
                "#a6c8d2"
            );

            rect(
                x + j + 4,
                y + 21,
                3, 17,
                "#d0e1e1"
            );
        }

        // Faixa lateral

        rect(
            x + 3, y + 49,
            w - 6, 13,
            "#e5ddc5"
        );

        text(
            "RIO DE JANEIRO",
            x + 14,
            y + 59,
            10,
            "#3b5967"
        );

        // Número decorativo

        rect(
            x + w - 38,
            y + 5,
            30, 11,
            "#293d47"
        );

        text(
            "474",
            x + w - 32,
            y + 14,
            10,
            "#f4d16c"
        );

    } else {

        // Caminhão de carga

        rect(
            x, y,
            w - 48,
            altura - 12,
            "#a58d6c"
        );

        rect(
            x + 4, y + 4,
            w - 56,
            altura - 20,
            "#d2b995"
        );

        // Textura da carga

        for (
            let j = 8;
            j < w - 55;
            j += 18
        ) {

            rect(
                x + j,
                y + 8,
                2,
                altura - 30,
                "#bba17d"
            );
        }

        // Cabine

        rect(
            x + w - 48,
            y + 20,
            48,
            altura - 32,
            "#a94e43"
        );

        rect(
            x + w - 44,
            y + 23,
            40, 6,
            "#d17a64"
        );

        rect(
            x + w - 40,
            y + 32,
            33, 24,
            "#a4c5cf"
        );

        rect(
            x + w - 8,
            438, 8, 9,
            "#f4dda2"
        );

        text(
            "CARGA",
            x + 18,
            y + 40,
            14,
            "#8d755a"
        );
    }

    // Teto: superfície jogável

    rect(
        x, y,
        w, 5,
        "#e4dfce"
    );

    // Rodas

    [
        x + 30,
        x + w - 30

    ].forEach(wx => {

        circle(
            wx, 454,
            15, "#30373c"
        );

        circle(
            wx, 454,
            9, "#929fa3"
        );

        circle(
            wx, 454,
            4, "#4f5d64"
        );
    });
}

// ============================================
// VIADUTOS
// ============================================

function desenharViaduto08(p) {

    rect(
        p.x, p.y,
        p.w, p.h,
        "#7d898c"
    );

    rect(
        p.x, p.y,
        p.w, 5,
        "#c8cfca"
    );

    rect(
        p.x + 10,
        p.y + 22,
        13,
        470 - p.y - 22,
        "#9ba5a4"
    );

    rect(
        p.x + p.w - 23,
        p.y + 22,
        13,
        470 - p.y - 22,
        "#9ba5a4"
    );

    for (let i = 0; i < p.w; i += 35) {

        rect(
            p.x + i,
            p.y + 10,
            20, 3,
            "#d8d1b7"
        );
    }
}

// ============================================
// PISTA
// ============================================

function desenharPista08(p) {

    rect(
        p.x, p.y,
        p.w, p.h,
        "#535e63"
    );

    rect(
        p.x, p.y,
        p.w, 5,
        "#c6c9bf"
    );

    for (let i = 0; i < p.w; i += 75) {

        rect(
            p.x + i,
            p.y + 29,
            Math.min(45, p.w - i),
            4,
            "#e2d4a4"
        );
    }
}

// ============================================
// SEMÁFOROS DECORATIVOS
// ============================================

function desenharSemaforo08(s) {

    const x = s.x;

    rect(
        x, 215,
        7, 255,
        "#69777c"
    );

    rect(
        x - 12, 205,
        31, 74,
        "#303c42"
    );

    const ciclo =
        (frame + s.offset) % 300;

    const verde = ciclo < 170;

    const amarelo =
        ciclo >= 170 && ciclo < 190;

    const vermelho = ciclo >= 190;

    circle(
        x + 3, 219, 8,
        vermelho
            ? "#e36b58"
            : "#654744"
    );

    circle(
        x + 3, 242, 8,
        amarelo
            ? "#f0d269"
            : "#686044"
    );

    circle(
        x + 3, 265, 8,
        verde
            ? "#70c78b"
            : "#3d594a"
    );
}

// ============================================
// PLACAS DA AVENIDA
// ============================================

function desenharPlacas08() {

    const placas = [
        { x: 280, nome: "AV. BRASIL" },
        { x: 1500, nome: "ZONA NORTE" },
        { x: 2850, nome: "CENTRO" },
        { x: 4300, nome: "COPACABANA" }
    ];

    placas.forEach(p => {

        if (
            p.x < camera - 200 ||
            p.x > camera + W + 200
        ) return;

        rect(
            p.x + 60, 100,
            7, 370,
            "#899798"
        );

        rect(
            p.x - 5, 90,
            140, 42,
            "#426f60"
        );

        rect(
            p.x - 2, 93,
            134, 36,
            "#4e826e"
        );

        text(
            p.nome,
            p.x + 6, 108,
            12, "#edf1dd"
        );

        text(
            "SIGA  >",
            p.x + 6, 122,
            10, "#edf1dd"
        );
    });
}

// ============================================
// SAÍDA DA AVENIDA
// ============================================

function desenharSaida08() {

    const x = 4970;

    rect(
        x, 280,
        10, 190,
        "#78898d"
    );

    rect(
        x + 105, 280,
        10, 190,
        "#78898d"
    );

    rect(
        x - 8, 260,
        132, 42,
        "#416f60"
    );

    text(
        "PARTIU COPA!",
        x + 3, 286,
        14, "#fff0ce"
    );
}

// ============================================
// HUD
// ============================================

function atualizarMundo08() {

    const el =
        document.getElementById("world");

    if (!el) return;

    if (faseAvenida08) {

        el.textContent = "MUNDO 1-3";

    } else if (avenidaConcluida08) {

        el.textContent = "MUNDO 1-4";
    }
}

const hud08 = updateHUD;

updateHUD = function (...args) {

    hud08(...args);

    atualizarMundo08();
};

// ============================================
// INTEGRAÇÃO DAS FASES
// ============================================

const carregar08 = loadLevel;

loadLevel = function (...args) {

    // Insere a Avenida Brasil entre
    // a barbearia e Copacabana.

    if (
        level === 2 &&
        barbeariaConcluida07 &&
        !avenidaConcluida08
    ) {

        criarAvenida08();

        return;
    }

    faseAvenida08 = false;

    carregar08(...args);

    atualizarMundo08();
};

// ============================================
// ATUALIZAÇÃO DA AVENIDA
// ============================================

const atualizar08 = update;

update = function (...args) {

    if (!running) return;

    if (!faseAvenida08) {

        atualizar08(...args);

        return;
    }

    moverVeiculos08();

    // Impede que o motor original
    // encerre o jogo antes da praia.

    if (player.x >= 4970) {

        avenidaConcluida08 = true;

        faseAvenida08 = false;

        level = 2;

        loadLevel();

        say(
            "MUNDO 1-4 - PARTIU COPA!",
            180
        );

        return;
    }

    atualizar08(...args);

    // Limita os cones à pista.

    for (const e of enemies) {

        if (
            !e.alive ||
            e.type !== "cone08"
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

// ============================================
// INTEGRAÇÃO DOS GRÁFICOS
// ============================================

const fundo08 = drawBackground;

drawBackground = function (...args) {

    if (!faseAvenida08) {

        fundo08(...args);

        return;
    }

    fundoAvenida08();

    ctx.save();

    ctx.translate(-camera, 0);

    desenharPlacas08();

    semaforos08.forEach(
        desenharSemaforo08
    );

    npcs05.forEach(
        desenharNPC05
    );

    motos05.forEach(m => {

        if (!m.active) return;

        ctx.save();

        if (m.emergindo) {

            ctx.beginPath();

            ctx.rect(
                m.x - 50,
                m.alvoY - 100,
                100, 100
            );

            ctx.clip();
        }

        desenharMoto05(
            m.x,
            m.y,
            m.direction,
            false
        );

        ctx.restore();
    });

    premios06.forEach(
        desenharPremio06
    );

    desenharChinelos06();

    desenharFala05();

    ctx.restore();
};

const plataforma08 = drawPlatform;

drawPlatform = function (p) {

    if (!faseAvenida08) {

        plataforma08(p);

        return;
    }

    if (
        p.x + p.w < camera - 100 ||
        p.x > camera + W + 100
    ) return;

    switch (p.type) {

        case "ground":

            desenharPista08(p);

            break;

        case "veiculo08":

            desenharVeiculo08(p);

            break;

        case "viaduto08":

            desenharViaduto08(p);

            break;

        default:

            plataforma08(p);
    }
};

const inimigo08 = drawEnemy;

drawEnemy = function (e) {

    if (e.type === "cone08") {

        desenharCone08(e);

    } else {

        inimigo08(e);
    }
};

const final08 = drawFinish;

drawFinish = function (...args) {

    if (faseAvenida08) {

        desenharSaida08();

    } else {

        final08(...args);
    }
};

// ============================================
// REINICIAR PARTIDA
// ============================================

const iniciar08 = startGame;

startGame = function (...args) {

    faseAvenida08 = false;
    avenidaConcluida08 = false;

    iniciar08(...args);
};

// ============================================
// SELETOR DE FASES - DESENVOLVEDOR
// ============================================

function selecionarFase08(numero) {

    // Inicia uma partida de teste.

    startGame();

    if (numero === 1) {

        say("TESTE - COMUNIDADE", 120);

        return;
    }

    level = 2;

    faseBarbearia07 = false;
    faseAvenida08 = false;

    barbeariaConcluida07 =
        numero >= 3;

    avenidaConcluida08 =
        numero >= 4;

    loadLevel();

    updateHUD();

    const nomes = {
        2: "TESTE - BARBEARIA",
        3: "TESTE - AVENIDA BRASIL",
        4: "TESTE - COPACABANA"
    };

    say(nomes[numero], 150);
}

// ============================================
// MENU DE TESTES
// ============================================

const seletor08 =
    document.createElement("div");

seletor08.id = "seletor08";

seletor08.innerHTML = `
    <div class="dev-titulo08">
        SUPER CRIA - TESTE DE FASES
    </div>

    <button onclick="selecionarFase08(1)">
        1-1 | Comunidade
    </button>

    <button onclick="selecionarFase08(2)">
        1-2 | Barbearia
    </button>

    <button onclick="selecionarFase08(3)">
        1-3 | Avenida Brasil
    </button>

    <button onclick="selecionarFase08(4)">
        1-4 | Copacabana
    </button>
`;

const container08 =
    document.getElementById(
        "game-container"
    );

if (container08) {

    container08.insertAdjacentElement(
        "afterend",
        seletor08
    );
}

// Atalhos para testes rápidos

window.addEventListener("keydown", e => {

    const atalhos = {
        F1: 1,
        F2: 2,
        F3: 3,
        F4: 4
    };

    if (
        atalhos[e.code] &&
        !e.repeat
    ) {

        e.preventDefault();

        selecionarFase08(
            atalhos[e.code]
        );
    }
});

console.log(
    "SUPER CRIA 0.8 - AVENIDA BRASIL!"
);
