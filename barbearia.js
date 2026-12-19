
// ============================================
// SUPER CRIA 0.7
// NA RÉGUA - A BARBEARIA MALUCA
// ============================================

let faseBarbearia07 = false;
let barbeariaConcluida07 = false;

let cadeiras07 = [];
let secadores07 = [];
let maquinas07 = [];
let boss07 = null;

let cabeloNevado07 = false;

// ============================================
// CONSTRUÇÃO DA FASE
// ============================================

function criarBarbearia07() {

    faseBarbearia07 = true;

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

    montado05 = false;
    motoAtual05 = null;

    cadeiras07 = [];
    secadores07 = [];
    maquinas07 = [];

    fala05 = null;
    tempoFala05 = 0;

    resetPlayer();

    player.x = 80;
    player.y = 350;

    camera = 0;

    // Piso da barbearia

    addPlatform(0, 470, 1100, 100, "ground");

    addPlatform(1230, 470, 920, 100, "ground");

    addPlatform(2300, 470, 1100, 100, "ground");

    addPlatform(3550, 470, 1650, 100, "ground");

    // Bancadas e pentes

    [
        [300, 355, 170],
        [580, 310, 180],
        [900, 365, 130],
        [1350, 345, 180],
        [1650, 270, 180],
        [1960, 350, 130],
        [2450, 350, 180],
        [2750, 280, 170],
        [3100, 350, 180],
        [3650, 345, 160],
        [3950, 270, 150]

    ].forEach(([x, y, w]) => {

        addPlatform(x, y, w, 22, "pente07");

        for (let i = 0; i < 4; i++) {

            addItem(
                x + 15 + i * 30,
                y - 35,
                "coin"
            );
        }
    });

    // Cadeiras hidráulicas

    criarCadeira07(1120, 390);
    criarCadeira07(2170, 380);
    criarCadeira07(3420, 390);

    // Secadores

    secadores07 = [
        { x: 760, y: 470, w: 95 },
        { x: 1510, y: 470, w: 95 },
        { x: 2880, y: 470, w: 95 }
    ];

    // Inimigos exclusivos

    criarMaquina07(490);
    criarMaquina07(980);
    criarMaquina07(1440);
    criarMaquina07(1850);
    criarMaquina07(2600);
    criarMaquina07(3200);
    criarMaquina07(3800);

    // Blocos de poderes

    criarBloco07(220, 340, "globo");
    criarBloco07(690, 365, "pipa");
    criarBloco07(1880, 340, "mate");
    criarBloco07(2670, 350, "chinelo");
    criarBloco07(3860, 350, "acai");

    // Chefão

    boss07 = {
        x: 4500,
        y: 380,
        w: 78,
        h: 90,
        direction: -1,
        hp: 3,
        maxHp: 3,
        active: true,
        awake: false,
        invincible: 0,
        vy: 0,
        timer: 0
    };

    atualizarMundo07();

    say("MUNDO 1-2 - NA RÉGUA!", 180);
}

// ============================================
// BLOCOS DE PODER
// ============================================

function criarBloco07(x, y, reward) {

    const b = {
        x,
        y,
        w: 40,
        h: 34,
        type: "powerBox06",
        reward06: reward,
        used: false,
        bounce06: 0
    };

    if (platforms.some(p => overlap(p, b))) {

        return;
    }

    platforms.push(b);
    blocos06.push(b);
}

// ============================================
// CADEIRAS HIDRÁULICAS
// ============================================

function criarCadeira07(x, y) {

    const cadeira = {
        x,
        y,
        w: 95,
        h: 22,
        type: "cadeira07",
        baseY: y,
        phase: x / 100
    };

    cadeiras07.push(cadeira);
    platforms.push(cadeira);
}

function moverCadeiras07() {

    for (const c of cadeiras07) {

        const oldY = c.y;

        const estavaEmCima =
            Math.abs(
                player.y + player.h - oldY
            ) < 5 &&
            player.x + player.w > c.x &&
            player.x < c.x + c.w;

        c.y = c.baseY +
            Math.sin(frame / 65 + c.phase) * 65;

        if (estavaEmCima) {

            player.y += c.y - oldY;
        }
    }
}

// ============================================
// SECADORES
// ============================================

function atualizarSecadores07() {

    for (const s of secadores07) {

        const dentro =
            player.x + player.w > s.x &&
            player.x < s.x + s.w &&
            player.y + player.h > s.y - 180 &&
            player.y < s.y;

        if (dentro) {

            player.vy = Math.max(
                -10,
                player.vy - .85
            );

            player.grounded = false;
        }
    }
}

// ============================================
// MÁQUINAS INIMIGAS
// ============================================

function criarMaquina07(x) {

    const e = {
        x,
        y: 432,
        w: 30,
        h: 38,
        origin: x,
        direction: -1,
        alive: true,
        type: "maquina07"
    };

    enemies.push(e);
    maquinas07.push(e);
}

// ============================================
// FUNDO DA BARBEARIA
// ============================================

function fundoBarbearia07() {

    const parede = ctx.createLinearGradient(
        0, 0, 0, H
    );

    parede.addColorStop(0, "#c4b9a7");
    parede.addColorStop(1, "#e3d5bb");

    ctx.fillStyle = parede;
    ctx.fillRect(0, 0, W, H);

    // Listras discretas na parede

    for (let i = -1; i < 20; i++) {

        const x =
            i * 90 - (camera * .15) % 90;

        rect(x, 0, 35, 470, "#b6ac9c40");
    }

    // Rodapé

    rect(0, 410, W, 60, "#897d70");
    rect(0, 410, W, 6, "#c1b29a");

    // Espelhos e bancadas ao fundo

    for (let i = 0; i < 9; i++) {

        const x =
            i * 330 - camera * .35;

        if (x < -300 || x > W + 300) {

            continue;
        }

        // Moldura

        rect(x + 20, 65, 220, 235, "#8d7961");

        rect(x + 28, 73, 204, 219, "#a8bec1");

        // Reflexo do espelho

        artPolygon([
            [x + 28, 100],
            [x + 90, 73],
            [x + 130, 73],
            [x + 28, 145]
        ], "#dce8e550");

        artPolygon([
            [x + 100, 292],
            [x + 232, 140],
            [x + 232, 180],
            [x + 140, 292]
        ], "#e3eeea45");

        // Bancada

        rect(x + 5, 307, 250, 14, "#8e7965");
        rect(x + 15, 321, 230, 75, "#ac9780");

        for (let j = 0; j < 3; j++) {

            rect(
                x + 23 + j * 72,
                331, 62, 52,
                "#c2ad93"
            );

            rect(
                x + 44 + j * 72,
                339, 20, 4,
                "#887664"
            );
        }

        // Produtos de cabelo decorativos

        for (let j = 0; j < 4; j++) {

            const cor = [
                "#9dbaad",
                "#b3a0b2",
                "#d0bd92",
                "#9daeb7"
            ][j];

            rect(
                x + 40 + j * 28,
                280 - j * 3,
                18,
                27 + j * 3,
                cor
            );

            rect(
                x + 44 + j * 28,
                275 - j * 3,
                10, 5,
                "#847f76"
            );
        }
    }

    // Luminárias

    for (let i = 0; i < 6; i++) {

        const x =
            i * 230 - (camera * .25) % 230;

        rect(x + 80, 0, 5, 27, "#726b61");

        rect(x + 35, 27, 95, 9, "#77736b");

        rect(x + 40, 36, 85, 5, "#fff4d7");
    }

    // Letreiro discreto

    text(
        "BARBEARIA DO CRIA",
        35, 48, 22, "#786b5c"
    );
}

// ============================================
// DESENHO DAS PLATAFORMAS
// ============================================

function desenharPente07(p) {

    rect(
        p.x, p.y,
        p.w, 9,
        "#3d4548"
    );

    rect(
        p.x + 3, p.y + 2,
        p.w - 6, 3,
        "#778184"
    );

    for (let i = 5; i < p.w - 3; i += 12) {

        rect(
            p.x + i,
            p.y + 8,
            6, 14,
            "#4a5356"
        );
    }
}

function desenharCadeira07(c) {

    // Base metálica

    rect(
        c.x + 30,
        455,
        38, 15,
        "#515b61"
    );

    // Pistão hidráulico

    rect(
        c.x + 41,
        c.y + 20,
        15,
        Math.max(0, 455 - c.y - 20),
        "#a7b0b3"
    );

    rect(
        c.x + 44,
        c.y + 20,
        4,
        Math.max(0, 455 - c.y - 20),
        "#e4e8e4"
    );

    // Assento

    rect(c.x, c.y, c.w, 22, "#513b37");

    rect(
        c.x + 3,
        c.y + 2,
        c.w - 6, 13,
        "#a65449"
    );

    rect(
        c.x + 5,
        c.y + 3,
        c.w - 10, 3,
        "#d0846b"
    );

    // Encosto

    rect(
        c.x + 5,
        c.y - 55,
        19, 55,
        "#513b37"
    );

    rect(
        c.x + 8,
        c.y - 52,
        13, 49,
        "#a65449"
    );

    // Apoio de cabeça

    rect(
        c.x + 3,
        c.y - 65,
        23, 12,
        "#513b37"
    );
}

function desenharPiso07(p) {

    rect(
        p.x, p.y,
        p.w, p.h,
        "#77766f"
    );

    rect(
        p.x, p.y,
        p.w, 5,
        "#e0d7c3"
    );

    for (let x = 0; x < p.w; x += 42) {

        rect(
            p.x + x,
            p.y + 5,
            Math.min(40, p.w - x),
            30,
            x % 84 === 0
                ? "#b9b7ad"
                : "#8e908b"
        );
    }
}

// ============================================
// DESENHO DOS SECADORES
// ============================================

function desenharSecador07(s) {

    const x = s.x;
    const y = s.y;

    // Corpo do secador

    rect(x + 20, y - 25, 55, 25, "#36454c");

    rect(x + 25, y - 28, 45, 20, "#5c8598");

    rect(x + 34, y - 40, 28, 16, "#36454c");

    rect(x + 38, y - 40, 20, 6, "#9ab9c3");

    // Correntes de ar

    ctx.save();

    ctx.strokeStyle = "#eef7f4a0";
    ctx.lineWidth = 2;

    for (let i = 0; i < 8; i++) {

        const altura =
            (frame * 2 + i * 22) % 150;

        const px =
            x + 20 + (i % 4) * 17;

        const py =
            y - 42 - altura;

        ctx.beginPath();

        ctx.moveTo(px, py);

        ctx.quadraticCurveTo(
            px + 9, py - 8,
            px, py - 16
        );

        ctx.stroke();
    }

    ctx.restore();
}

// ============================================
// DESENHO DA MAQUININHA
// ============================================

function desenharMaquina07(e) {

    if (!e.alive) return;

    ctx.save();

    ctx.translate(
        e.x + e.w / 2,
        e.y + e.h
    );

    const passo =
        Math.sin(frame / 5) * 3;

    // Pés

    rect(-12 + passo, -5, 10, 5, "#31383c");
    rect(2 - passo, -5, 10, 5, "#31383c");

    // Corpo

    rect(-14, -32, 28, 28, "#303a40");

    rect(-11, -30, 22, 24, "#637c8a");

    rect(-9, -29, 4, 18, "#9eb2b9");

    // Lâmina cartunesca

    rect(-15, -38, 30, 9, "#b8c1c1");

    for (let i = -13; i < 14; i += 5) {

        rect(i, -42, 3, 5, "#e4e8e1");
    }

    // Olhos

    rect(-8, -25, 6, 7, "#f6e9cc");
    rect(3, -25, 6, 7, "#f6e9cc");

    rect(-5, -23, 3, 4, "#303438");
    rect(5, -23, 3, 4, "#303438");

    // Botão

    rect(-3, -13, 7, 5, "#d18b46");

    ctx.restore();
}

// ============================================
// CHEFÃO - MÁQUINA ZERO
// ============================================

function atualizarBoss07() {

    const b = boss07;

    if (!b || !b.active) return;

    if (player.x > 4250) {

        if (!b.awake) {

            b.awake = true;

            say("MÁQUINA ZERO!", 150);
        }
    }

    if (!b.awake) return;

    if (b.invincible > 0) {

        b.invincible--;
    }

    b.timer++;

    // Movimentação da máquina

    const velocidade =
        b.hp === 1 ? 3.8 : 2.3;

    b.x += b.direction * velocidade;

    if (b.x < 4320) {

        b.x = 4320;
        b.direction = 1;
    }

    if (b.x > 4820) {

        b.x = 4820;
        b.direction = -1;
    }

    // Pequenos pulos

    if (
        b.timer % 145 === 0 &&
        b.y + b.h >= 470
    ) {

        b.vy = -9;
    }

    b.vy += .45;
    b.y += b.vy;

    if (b.y + b.h > 470) {

        b.y = 470 - b.h;
        b.vy = 0;
    }

    // Colisão com o jogador

    if (overlap(player, b)) {

        const pisou =
            player.vy > 0 &&
            player.y + player.h <
                b.y + 26;

        if (pisou && b.invincible === 0) {

            b.hp--;

            b.invincible = 70;

            player.vy = -12;

            burst(
                b.x + b.w / 2,
                b.y,
                "#ffe8a4"
            );

            criaSound("power");

            if (b.hp <= 0) {

                derrotarBoss07();
            }

        } else if (!pisou) {

            damage();
        }
    }

    // Chinelo mágico também funciona

    for (const c of chinelos06) {

        if (
            c.life > 0 &&
            b.invincible === 0 &&
            overlap(c, b)
        ) {

            c.life = 0;

            b.hp--;

            b.invincible = 70;

            if (b.hp <= 0) {

                derrotarBoss07();
            }
        }
    }
}

function derrotarBoss07() {

    boss07.active = false;

    cabeloNevado07 = true;

    coins += 30;

    updateHUD();

    criaSound("win");

    burst(
        boss07.x + boss07.w / 2,
        boss07.y,
        "#ffe4a0"
    );

    say(
        "RÉGUA GARANTIDA! +30 MOEDAS",
        180
    );
}

function desenharBoss07() {

    const b = boss07;

    if (!b || !b.active) return;

    if (
        b.invincible > 0 &&
        Math.floor(frame / 5) % 2 === 0
    ) return;

    ctx.save();

    ctx.translate(
        b.x + b.w / 2,
        b.y + b.h
    );

    ctx.scale(2.5, 2.15);

    desenharMaquina07({
        x: -15,
        y: -38,
        w: 30,
        h: 38,
        alive: true
    });

    ctx.restore();
}

function desenharVidaBoss07() {

    if (
        !boss07 ||
        !boss07.active ||
        !boss07.awake
    ) return;

    rect(320, 75, 320, 40, "#29363be8");

    text(
        "MÁQUINA ZERO",
        330, 89, 12, "#ffe2a0"
    );

    rect(330, 96, 300, 10, "#59656a");

    rect(
        330, 96,
        300 * boss07.hp / boss07.maxHp,
        10,
        "#d26b53"
    );
}

// ============================================
// HUD
// ============================================

function atualizarMundo07() {

    const elemento =
        document.getElementById("world");

    if (!elemento) return;

    if (faseBarbearia07) {

        elemento.textContent =
            "MUNDO 1-2";

    } else if (barbeariaConcluida07) {

        elemento.textContent =
            "MUNDO 1-3";

    } else {

        elemento.textContent =
            "MUNDO 1-1";
    }
}

const hud07 = updateHUD;

updateHUD = function (...args) {

    hud07(...args);

    atualizarMundo07();
};

// ============================================
// INTEGRAÇÃO COM O JOGO ORIGINAL
// ============================================

const carregar07 = loadLevel;

loadLevel = function (...args) {

    // O motor original passa da fase 1 para 2.
    // Interceptamos essa transição para inserir
    // a barbearia antes da praia.

    if (
        level === 2 &&
        !barbeariaConcluida07
    ) {

        criarBarbearia07();

        return;
    }

    faseBarbearia07 = false;

    carregar07(...args);

    atualizarMundo07();
};

// ============================================
// DESENHO DO FUNDO
// ============================================

const fundo07 = drawBackground;

drawBackground = function (...args) {

    if (!faseBarbearia07) {

        fundo07(...args);
        return;
    }

    fundoBarbearia07();

    ctx.save();

    ctx.translate(-camera, 0);

    secadores07.forEach(desenharSecador07);

    premios06.forEach(desenharPremio06);

    desenharChinelos06();

    ctx.restore();
};

// ============================================
// PLATAFORMAS EXCLUSIVAS
// ============================================

const plataforma07 = drawPlatform;

drawPlatform = function (p) {

    if (!faseBarbearia07) {

        plataforma07(p);
        return;
    }

    if (
        p.x + p.w < camera - 100 ||
        p.x > camera + W + 100
    ) return;

    if (p.type === "pente07") {

        desenharPente07(p);

    } else if (p.type === "cadeira07") {

        desenharCadeira07(p);

    } else if (p.type === "ground") {

        desenharPiso07(p);

    } else {

        plataforma07(p);
    }
};

// ============================================
// INIMIGOS EXCLUSIVOS
// ============================================

const inimigo07 = drawEnemy;

drawEnemy = function (e) {

    if (e.type === "maquina07") {

        desenharMaquina07(e);

    } else {

        inimigo07(e);
    }
};

// ============================================
// SAÍDA DA FASE
// ============================================

const final07 = drawFinish;

drawFinish = function (...args) {

    if (!faseBarbearia07) {

        final07(...args);
        return;
    }

    const x = 4990;

    rect(x, 300, 95, 170, "#64594f");

    rect(x + 7, 307, 81, 163, "#9eb6bb");

    rect(x + 43, 307, 5, 163, "#64594f");

    rect(x - 8, 268, 111, 30, "#394c50");

    text(
        "SAÍDA",
        x + 22, 289,
        17, "#f5e6bd"
    );

    if (boss07 && boss07.active) {

        rect(
            x + 10, 360,
            75, 30,
            "#4a4140"
        );

        text(
            "FECHADO",
            x + 16, 380,
            12, "#e9c0a1"
        );
    }
};

// ============================================
// CABELO NEVADO APÓS A VITÓRIA
// ============================================

const cria07 = renderCria;

renderCria = function (c, ...args) {

    if (cabeloNevado07) {

        cria07({
            ...c,
            hair: "#f4f2e9"
        }, ...args);

    } else {

        cria07(c, ...args);
    }
};

// ============================================
// ATUALIZAÇÃO DA FASE
// ============================================

const atualizar07 = update;

update = function (...args) {

    if (!running) return;

    if (!faseBarbearia07) {

        atualizar07(...args);

        return;
    }

    moverCadeiras07();

    atualizarSecadores07();

    // Impede o motor original de finalizar
    // o jogo enquanto estamos na barbearia.

    if (player.x > 4980) {

        player.x = 4980;
    }

    atualizar07(...args);

    if (!running) return;

    atualizarBoss07();

    // Bloqueia a saída até vencer o chefão.

    if (
        boss07 &&
        boss07.active &&
        player.x > 4890
    ) {

        player.x = 4890;
        player.vx = 0;
    }

    // Próxima fase: Copacabana

    if (
        boss07 &&
        !boss07.active &&
        player.x >= 4970
    ) {

        barbeariaConcluida07 = true;

        faseBarbearia07 = false;

        level = 2;

        loadLevel();

        say("MUNDO 1-3 - PARTIU COPA!", 180);
    }
};

// ============================================
// DESENHO DO CHEFÃO E HUD
// ============================================

const desenhar07 = draw;

draw = function (...args) {

    desenhar07(...args);

    if (!faseBarbearia07) return;

    ctx.save();

    ctx.translate(-camera, 0);

    desenharBoss07();

    ctx.restore();

    desenharVidaBoss07();
};

// ============================================
// NOVA PARTIDA
// ============================================

const iniciar07 = startGame;

startGame = function (...args) {

    faseBarbearia07 = false;

    barbeariaConcluida07 = false;

    cabeloNevado07 = false;

    boss07 = null;

    iniciar07(...args);
};

console.log(
    "SUPER CRIA 0.7 - NA RÉGUA!"
);
