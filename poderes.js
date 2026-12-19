
// ==========================================
// SUPER CRIA 0.6 - OS PODERES DO RJ
// ==========================================

let blocos06 = [];
let premios06 = [];
let chinelos06 = [];
let poder06 = null;
let travaF06 = false;
let ultimoTiro06 = -100;

const nomes06 = {
    globo: "BISCOITO GLOBO!",
    mate: "TÁ VOANDO, CRIA!",
    pipa: "PIPA LIBERADA!",
    chinelo: "CHINELO MÁGICO!",
    acai: "GARANTIU O AÇAÍ! +1 VIDA",
    moto: "OLHA O BIGODE AÍ!"
};

// ==========================================
// PREPARAÇÃO DOS BLOCOS
// ==========================================

const carregar06 = loadLevel;

loadLevel = function (...args) {

    carregar06(...args);

    blocos06 = [];
    premios06 = [];
    chinelos06 = [];

    // Aproveita os blocos existentes.

    const existentes = platforms.filter(p =>
        p.type === "box" ||
        p.type === "motoBox"
    );

    const recompensas = [
        "globo",
        "pipa",
        "mate",
        "chinelo",
        "acai"
    ];

    let indice = 0;

    existentes.forEach(p => {

        if (p.type === "motoBox") return;

        p.type = "powerBox06";
        p.reward06 =
            recompensas[indice % recompensas.length];

        p.used = false;
        p.bounce06 = 0;

        blocos06.push(p);

        indice++;
    });

    // Acrescenta blocos em espaços livres.

    const locais = [
        [340, "globo"],
        [820, "pipa"],
        [1450, "mate"],
        [2000, "chinelo"],
        [2700, "acai"],
        [3400, "pipa"]
    ];

    locais.forEach(([x, reward]) => {

        const ground = platforms.find(p =>
            p.type === "ground" &&
            x > p.x + 50 &&
            x + 40 < p.x + p.w - 50
        );

        if (!ground) return;

        const bloco = {
            x,
            y: ground.y - 125,
            w: 40,
            h: 34,
            type: "powerBox06",
            reward06: reward,
            used: false,
            bounce06: 0
        };

        if (platforms.some(p => overlap(p, bloco))) {
            return;
        }

        platforms.push(bloco);
        blocos06.push(bloco);
    });
};

// ==========================================
// DESENHO DOS BLOCOS
// ==========================================

const plataforma06 = drawPlatform;

drawPlatform = function (p) {

    if (p.type !== "powerBox06") {

        plataforma06(p);
        return;
    }

    const x = p.x;

    const y = p.y -
        Math.sin(p.bounce06 / 12 * Math.PI) * 6;

    rect(x - 2, y - 2,
        p.w + 4, p.h + 4, "#544638");

    rect(x, y, p.w, p.h,
        p.used ? "#9e998a" : "#ba8738");

    rect(x + 3, y + 3,
        p.w - 6, p.h - 6,
        p.used ? "#b7b1a1" : "#e7b94f");

    rect(x + 4, y + 3,
        p.w - 8, 3,
        p.used ? "#d1cbbb" : "#ffe49a");

    if (!p.used) {

        text("?", x + 12, y + 26,
            25, "#fff0b4");
    }

    rect(x + 4, y + 5, 3, 3, "#806f54");
    rect(x + p.w - 7, y + 5,
        3, 3, "#806f54");
};

// ==========================================
// CRIAÇÃO DAS RECOMPENSAS
// ==========================================

function liberarPremio06(b) {

    if (b.used) return;

    b.used = true;
    b.bounce06 = 12;

    premios06.push({
        x: b.x + b.w / 2 - 14,
        y: b.y,
        w: 28,
        h: 28,
        type: b.reward06,
        emerging: true,
        targetY: b.y - 28,
        direction: 1,
        vy: 0,
        active: true
    });

    criaSound("power");

    burst(
        b.x + b.w / 2,
        b.y,
        "#ffe49a"
    );
}

// ==========================================
// SPRITES DOS PODERES
// ==========================================

function desenharPremio06(p) {

    ctx.save();

    if (p.emerging) {

        ctx.beginPath();

        ctx.rect(
            p.x - 5,
            p.targetY - 10,
            40,
            38
        );

        ctx.clip();
    }

    ctx.translate(p.x, p.y);

    switch (p.type) {

        case "globo":

            // Pacote de biscoito

            rect(1, 0, 26, 28, "#e8e1c7");
            rect(1, 0, 26, 5, "#c94939");
            rect(1, 23, 26, 5, "#c94939");
            rect(4, 7, 20, 13, "#f2d65e");

            text("GLOBO", 3, 15, 7, "#397a50");

            circle(14, 21, 4, "#c99d51");
            circle(14, 21, 2, "#f5df9a");

            break;

        case "mate":

            // Copo de mate gelado

            artPolygon([
                [2, 5],
                [26, 5],
                [22, 28],
                [6, 28]
            ], "#e6dfc7");

            artPolygon([
                [4, 8],
                [24, 8],
                [20, 26],
                [8, 26]
            ], "#a86c32");

            rect(1, 3, 26, 5, "#f4f0de");
            rect(16, -4, 3, 13, "#e3e8dd");
            rect(8, 11, 3, 10, "#f2cf91");

            break;

        case "pipa":

            artPolygon([
                [14, 0],
                [27, 12],
                [14, 26],
                [1, 12]
            ], "#e35b52");

            artPolygon([
                [14, 0],
                [14, 26],
                [1, 12]
            ], "#f0c448");

            rect(13, 1, 2, 24, "#fff0c5");

            ctx.strokeStyle = "#eee7d4";
            ctx.beginPath();
            ctx.moveTo(14, 26);
            ctx.lineTo(8, 32);
            ctx.lineTo(15, 37);
            ctx.stroke();

            break;

        case "chinelo":

            ctx.save();
            ctx.translate(14, 14);
            ctx.rotate(-.5);

            rect(-8, -13, 16, 27, "#344e69");
            rect(-6, -12, 12, 24, "#f0edda");

            artPolygon([
                [-6, -5],
                [0, 2],
                [6, -5],
                [6, -1],
                [0, 6],
                [-6, -1]
            ], "#4a94c9");

            ctx.restore();

            break;

        case "acai":

            artPolygon([
                [0, 10],
                [28, 10],
                [23, 27],
                [5, 27]
            ], "#e8d8ba");

            circle(14, 10, 12, "#57356e");
            circle(10, 7, 4, "#805298");

            rect(4, 6, 8, 4, "#eac65f");
            rect(16, 9, 7, 4, "#eac65f");

            break;
    }

    ctx.restore();
}

// ==========================================
// MOVIMENTO DAS RECOMPENSAS
// ==========================================

function moverPremio06(p) {

    if (!p.active) return;

    if (p.emerging) {

        p.y -= 1.5;

        if (p.y <= p.targetY) {

            p.y = p.targetY;
            p.emerging = false;
        }

        return;
    }

    const oldBottom = p.y + p.h;
    const oldX = p.x;

    p.x += p.direction * 1.3;

    p.vy = Math.min(p.vy + .4, 10);
    p.y += p.vy;

    for (const b of platforms) {

        if (
            p.x + p.w <= b.x ||
            p.x >= b.x + b.w
        ) continue;

        if (
            p.vy >= 0 &&
            oldBottom <= b.y &&
            p.y + p.h >= b.y
        ) {

            p.y = b.y - p.h;
            p.vy = 0;

        } else if (overlap(p, b)) {

            p.x = oldX;
            p.direction *= -1;
        }
    }

    if (p.x < 0 ||
        p.x + p.w > WORLD_WIDTH) {

        p.x = oldX;
        p.direction *= -1;
    }

    if (p.y > H + 100) {

        p.active = false;
    }
}

// ==========================================
// APLICAÇÃO DOS PODERES
// ==========================================

function coletarPremio06(p) {

    p.active = false;

    switch (p.type) {

        case "globo":

            if (!player.powered) {

                const bottom =
                    player.y + player.h;

                player.powered = true;
                player.h = Math.max(player.h, 62);
                player.y = bottom - player.h;
            }

            break;

        case "mate":

            player.boost = 600;

            player.invincible = Math.max(
                player.invincible || 0,
                600
            );

            break;

        case "pipa":

            poder06 = "pipa";

            break;

        case "chinelo":

            poder06 = "chinelo";

            break;

        case "acai":

            lives++;

            break;
    }

    updateHUD();

    criaSound("power");

    say(nomes06[p.type], 130);
}

// ==========================================
// CHINELO MÁGICO
// ==========================================

function lancarChinelo06() {

    if (frame - ultimoTiro06 < 24) return;

    ultimoTiro06 = frame;

    chinelos06.push({
        x: player.x + player.w / 2,
        y: player.y + player.h / 2,
        w: 18,
        h: 12,
        vx: (player.direction || 1) * 7,
        vy: -2,
        life: 100
    });

    criaSound("jump");
}

function moverChinelos06() {

    for (const c of chinelos06) {

        const oldBottom = c.y + c.h;

        c.x += c.vx;

        c.vy = Math.min(c.vy + .3, 8);
        c.y += c.vy;

        c.life--;

        for (const p of platforms) {

            if (
                c.x + c.w > p.x &&
                c.x < p.x + p.w &&
                oldBottom <= p.y &&
                c.y + c.h >= p.y &&
                c.vy >= 0
            ) {

                c.y = p.y - c.h;
                c.vy = -5;
            }
        }

        for (const e of enemies) {

            if (e.alive && overlap(c, e)) {

                e.alive = false;
                c.life = 0;

                coins++;

                updateHUD();

                burst(e.x, e.y, "#f5df8d");

                criaSound("coin");

                break;
            }
        }
    }

    chinelos06 = chinelos06.filter(c =>
        c.life > 0 &&
        c.y < H + 100
    );
}

function desenharChinelos06() {

    for (const c of chinelos06) {

        ctx.save();

        ctx.translate(c.x, c.y);
        ctx.rotate(frame / 5);

        rect(-4, -10, 9, 20, "#eae6d5");
        rect(-4, -10, 9, 3, "#4a90c0");
        rect(-3, -3, 7, 4, "#4a90c0");

        ctx.restore();
    }
}

// ==========================================
// ATUALIZAÇÃO DOS PODERES
// ==========================================

const atualizar06 = update;

update = function (...args) {

    if (!running) return;

    const oldY = player.y;
    const oldVY = player.vy;
    const oldLives = lives;
    const oldLevel = level;
    const oldPowered = player.powered;
    const oldInvincible = player.invincible;

    // Pipa: segurar espaço durante a queda.

    const segurandoPulo =
        keys.Space ||
        keys.ArrowUp ||
        keys.KeyW;

    if (
        poder06 === "pipa" &&
        segurandoPulo &&
        player.vy > 1.8 &&
        !montado05
    ) {

        player.vy = 1.8;
    }

    atualizar06(...args);

    if (!running || oldLevel !== level) return;

    if (
        lives < oldLives ||
        (oldPowered && !player.powered) ||
        (oldInvincible <= 0 &&
         player.invincible > 0 &&
         !player.boost)
    ) {

        poder06 = null;
        chinelos06 = [];
    }

    // Detecta pancadas nos blocos.

    for (const b of blocos06) {

        if (b.bounce06 > 0) b.bounce06--;

        if (b.used) continue;

        const base = b.y + b.h;

        if (
            oldVY < 0 &&
            oldY >= base - 4 &&
            player.y <= base + 5 &&
            player.x + player.w > b.x &&
            player.x < b.x + b.w
        ) {

            player.y = base;
            player.vy = 0;

            liberarPremio06(b);
        }
    }

    // Atualiza e coleta recompensas.

    for (const p of premios06) {

        moverPremio06(p);

        if (
            p.active &&
            !p.emerging &&
            overlap(player, p)
        ) {

            coletarPremio06(p);
        }
    }

    premios06 = premios06.filter(p => p.active);

    // Tecla F lança o chinelo mágico.

    const apertouF = !!keys.KeyF;

    if (
        poder06 === "chinelo" &&
        apertouF &&
        !travaF06
    ) {

        lancarChinelo06();
    }

    travaF06 = apertouF;

    moverChinelos06();
};

// ==========================================
// DESENHO DOS PODERES NO PERSONAGEM
// ==========================================

const jogador06 = drawPlayer;

drawPlayer = function (...args) {

    jogador06(...args);

    if (
        poder06 === "pipa" &&
        !montado05
    ) {

        const x = player.x + player.w / 2;
        const y = player.y - 22;

        const aberta =
            player.vy > 0 &&
            !player.grounded &&
            (keys.Space ||
             keys.ArrowUp ||
             keys.KeyW);

        if (aberta) {

            ctx.strokeStyle = "#eee7d4";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(x, player.y + 12);
            ctx.lineTo(x, y);
            ctx.stroke();

            artPolygon([
                [x, y - 20],
                [x + 22, y],
                [x, y + 16],
                [x - 22, y]
            ], "#e36151");

            artPolygon([
                [x, y - 20],
                [x, y + 16],
                [x - 22, y]
            ], "#e9c247");

        } else {

            rect(x - 16, player.y + 15,
                7, 18, "#e36151");
        }
    }

    if (poder06 === "chinelo") {

        rect(
            player.x + player.w - 5,
            player.y + player.h / 2,
            8, 13, "#f0e9d6"
        );
    }
};

// ==========================================
// DESENHO DAS RECOMPENSAS
// ==========================================

const fundo06 = drawBackground;

drawBackground = function (...args) {

    fundo06(...args);

    ctx.save();
    ctx.translate(-camera, 0);

    premios06.forEach(desenharPremio06);

    desenharChinelos06();

    ctx.restore();
};

// ==========================================
// INDICADOR DO PODER ATUAL
// ==========================================

const draw06 = draw;

draw = function (...args) {

    draw06(...args);

    if (!running) return;

    let label = "";

    if (poder06 === "pipa") {

        label = "PIPA | SEGURE ESPAÇO";

    } else if (poder06 === "chinelo") {

        label = "CHINELO | F PARA LANÇAR";
    }

    if (label) {

        rect(16, 65, 235, 27, "#20363de8");

        text(label, 25, 83, 12, "#ffe49a");
    }
};

// ==========================================
// REINICIAR
// ==========================================

const iniciar06 = startGame;

startGame = function (...args) {

    poder06 = null;
    travaF06 = false;
    ultimoTiro06 = -100;

    iniciar06(...args);
};

// ==========================================
// CONTROLES
// ==========================================

window.addEventListener("keydown", e => {

    if (e.code === "KeyF") {

        keys.KeyF = true;
    }
});

window.addEventListener("keyup", e => {

    if (e.code === "KeyF") {

        keys.KeyF = false;
    }
});

console.log("SUPER CRIA 0.6 CARREGADO!");
