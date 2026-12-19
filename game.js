
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;
const GROUND = 470;
const WORLD_WIDTH = 5200;

const keys = {};
let running = false;
let level = 1;
let coins = 0;
let lives = 3;
let camera = 0;
let frame = 0;
let messageTime = 0;
let jumpLock = false;
let downLock = false;

let platforms = [];
let items = [];
let enemies = [];
let pipes = [];
let particles = [];

const player = {
    x: 80,
    y: 410,
    w: 30,
    h: 46,
    vx: 0,
    vy: 0,
    direction: 1,
    grounded: false,
    powered: false,
    boost: 0,
    invincible: 0
};

window.addEventListener("keydown", e => {
    keys[e.code] = true;

    if (["Space", "ArrowUp", "ArrowDown",
         "ArrowLeft", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
    }
});

window.addEventListener("keyup", e => {
    keys[e.code] = false;
});

window.addEventListener("blur", () => {
    Object.keys(keys).forEach(k => keys[k] = false);
});

document.querySelectorAll("[data-key]").forEach(button => {
    const key = button.dataset.key;

    button.addEventListener("pointerdown", e => {
        e.preventDefault();
        button.setPointerCapture(e.pointerId);
        keys[key] = true;
    });

    ["pointerup", "pointercancel", "lostpointercapture"]
        .forEach(event => {
            button.addEventListener(event, () => {
                keys[key] = false;
            });
        });
});

function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function circle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
}

function text(value, x, y, size, color = "white") {
    ctx.font = `bold ${size}px monospace`;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
}

function overlap(a, b) {
    return a.x < b.x + b.w &&
           a.x + a.w > b.x &&
           a.y < b.y + b.h &&
           a.y + a.h > b.y;
}

function say(message, duration = 150) {
    document.getElementById("message").textContent = message;
    messageTime = duration;
}

function updateHUD() {
    document.getElementById("coins").textContent = `R$ ${coins}`;
    document.getElementById("lives").textContent = `❤️ ${lives}`;
    document.getElementById("world").textContent = `MUNDO ${level}-1`;
}

function addPlatform(x, y, w, h, type = "brick") {
    platforms.push({ x, y, w, h, type });
}

function addItem(x, y, type) {
    items.push({
        x, y, w: 24, h: 24,
        type,
        collected: false
    });
}

function addEnemy(x) {
    enemies.push({
        x,
        y: GROUND - 28,
        w: 34,
        h: 28,
        origin: x,
        direction: -1,
        alive: true
    });
}

function resetPlayer() {
    player.x = 80;
    player.y = 350;
    player.w = 30;
    player.h = 46;
    player.vx = 0;
    player.vy = 0;
    player.powered = false;
    player.boost = 0;
    player.invincible = 100;
    player.grounded = false;
    camera = 0;
}

function loadLevel() {
    platforms = [];
    items = [];
    enemies = [];
    pipes = [];
    particles = [];

    resetPlayer();

    addPlatform(0, GROUND, 1050, 100, "ground");
    addPlatform(1170, GROUND, 1050, 100, "ground");
    addPlatform(2350, GROUND, 1050, 100, "ground");
    addPlatform(3520, GROUND, 1680, 100, "ground");

    for (let x = 300; x < 4700; x += 470) {
        addPlatform(x, 350, 150, 28);

        for (let i = 0; i < 4; i++) {
            addItem(x + 12 + i * 32, 310, "coin");
        }
    }

    addPlatform(610, 260, 100, 28, "box");
    addItem(645, 224, "globo");

    addPlatform(1560, 255, 140, 28, "box");
    addItem(1610, 218, "mate");

    addPlatform(2650, 240, 130, 28, "box");
    addItem(2700, 204, "globo");

    addItem(3950, 425, "mate");
    addItem(4430, 425, "globo");

    [520, 870, 1420, 1910, 2500, 3010,
     3750, 4300, 4670].forEach(addEnemy);

    pipes.push({
        x: 950, y: 382, w: 76, h: 88,
        destination: 1200
    });

    pipes.push({
        x: 3260, y: 382, w: 76, h: 88,
        destination: 3580
    });

    pipes.forEach(p => {
        addPlatform(p.x, p.y, p.w, p.h, "pipe");
    });

    updateHUD();

    say(level === 1
        ? "MUNDO 1 — SUBINDO O MORRO"
        : "MUNDO 2 — PARTIU COPACABANA", 180);
}

function startGame() {
    level = 1;
    coins = 0;
    lives = 3;
    running = true;
    document.getElementById("menu").style.display = "none";
    loadLevel();
}

function finishGame(win) {
    running = false;

    const menu = document.getElementById("menu");
    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="subtitle">
            ${win ? "MISSÃO CUMPRIDA" : "GAME OVER"}
        </div>
        <h1>${win ? "É O<br>CRIA!" : "DEU<br>RUIM!"}</h1>
        <p>${win
            ? "Chegou a tempo do churrasco!"
            : "O churrasco vai ter que esperar!"}</p>
        <p>Você juntou R$ ${coins}</p>
        <button onclick="startGame()">JOGAR DE NOVO</button>
    `;
}

function damage(fall = false) {
    if (player.invincible > 0 && !fall) return;

    if (player.powered && !fall) {
        player.powered = false;
        player.y += player.h - 46;
        player.h = 46;
        player.invincible = 120;
        say("Ih, perdeu o Globo!");
        return;
    }

    lives--;
    updateHUD();

    if (lives <= 0) {
        finishGame(false);
    } else {
        resetPlayer();
        say("Coé! Tenta de novo!");
    }
}

function burst(x, y, color) {
    for (let i = 0; i < 12; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 7,
            vy: -Math.random() * 6,
            life: 30,
            color
        });
    }
}

function update() {
    if (!running) return;

    frame++;

    if (player.invincible > 0) player.invincible--;
    if (player.boost > 0) player.boost--;

    const speed = player.boost > 0
        ? 8
        : keys.Shift ? 6.5 : 4.2;

    player.vx = 0;

    if (keys.ArrowLeft || keys.KeyA) {
        player.vx = -speed;
        player.direction = -1;
    }

    if (keys.ArrowRight || keys.KeyD) {
        player.vx = speed;
        player.direction = 1;
    }

    const jump = keys.Space || keys.ArrowUp || keys.KeyW;

    if (jump && player.grounded && !jumpLock) {
        player.vy = -13.5;
        player.grounded = false;
        jumpLock = true;
    }

    if (!jump) jumpLock = false;

    player.x += player.vx;

    for (const p of platforms) {
        if (!overlap(player, p)) continue;

        if (player.vx > 0) player.x = p.x - player.w;
        if (player.vx < 0) player.x = p.x + p.w;
    }

    const previousBottom = player.y + player.h;

    player.vy = Math.min(player.vy + 0.55, 17);
    player.y += player.vy;
    player.grounded = false;

    for (const p of platforms) {
        if (!overlap(player, p)) continue;

        if (player.vy > 0) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.grounded = true;
        } else if (player.vy < 0) {
            player.y = p.y + p.h;
            player.vy = 0;
        }
    }

    player.x = Math.max(0,
        Math.min(WORLD_WIDTH - player.w, player.x));

    if (player.y > H + 100) {
        damage(true);
        return;
    }

    if (keys.ArrowDown && !downLock) {
        downLock = true;

        for (const p of pipes) {
            const onTop =
                Math.abs(player.y + player.h - p.y) < 8;

            if (onTop &&
                player.x + player.w > p.x &&
                player.x < p.x + p.w) {

                player.x = p.destination;
                player.y = 340;
                player.vy = 0;
                coins += 5;
                updateHUD();
                say("ATALHO DO CRIA! + R$ 5");
                break;
            }
        }
    }

    if (!keys.ArrowDown) downLock = false;

    for (const item of items) {
        if (item.collected || !overlap(player, item)) continue;

        item.collected = true;

        if (item.type === "coin") {
            coins++;
            burst(item.x, item.y, "#ffdc35");

        } else if (item.type === "globo") {
            if (!player.powered) {
                player.powered = true;
                player.y -= 16;
                player.h = 62;
            }

            say("BISCOITO GLOBO! Cria fortalecido!");
            burst(item.x, item.y, "#f8e2a2");

        } else if (item.type === "mate") {
            player.boost = 600;
            player.invincible = 600;
            say("MATE GELADO! Tá voando!");
            burst(item.x, item.y, "#eab45c");
        }

        updateHUD();
    }

    for (const enemy of enemies) {
        if (!enemy.alive) continue;

        enemy.x += enemy.direction * 1.3;

        if (Math.abs(enemy.x - enemy.origin) > 70) {
            enemy.direction *= -1;
        }

        if (overlap(player, enemy)) {
            if (player.vy > 0 &&
                previousBottom <= enemy.y + 12) {

                enemy.alive = false;
                player.vy = -9;
                coins += 2;
                burst(enemy.x, enemy.y, "#ccc");
                updateHUD();

            } else if (player.boost > 0) {
                enemy.alive = false;
                burst(enemy.x, enemy.y, "#ffd448");

            } else {
                damage();
                if (!running) return;
            }
        }
    }

    particles = particles.filter(p => p.life > 0);

    for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.life--;
    }

    camera = Math.max(0,
        Math.min(WORLD_WIDTH - W, player.x - W * 0.35));

    if (messageTime > 0) {
        messageTime--;
        if (messageTime === 0) {
            document.getElementById("message").textContent = "";
        }
    }

    if (player.x > 5030) {
        if (level === 1) {
            level = 2;
            loadLevel();
        } else {
            finishGame(true);
        }
    }
}

function drawCloud(x, y) {
    circle(x, y, 25, "#ffffffdd");
    circle(x + 30, y - 12, 32, "#ffffffdd");
    circle(x + 65, y, 24, "#ffffffdd");
    rect(x, y, 65, 22, "#ffffffdd");
}

function drawHouse(x, y, w, h, color) {
    rect(x + 5, y + 5, w, h, "#34464d");
    rect(x, y, w, h, color);
    rect(x - 4, y - 5, w + 8, 9, "#8c4732");

    rect(x + 10, y + 17, 22, 24, "#364b60");
    rect(x + 19, y + 17, 3, 24, "#c8d8d7");
    rect(x + 10, y + 27, 22, 3, "#c8d8d7");

    rect(x + w - 30, y + h - 42, 22, 42, "#654a39");

    rect(x + w - 38, y - 25, 29, 20, "#2873ad");
    rect(x + w - 40, y - 27, 33, 5, "#174b77");
}

function drawBackground() {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#54b8ed");
    sky.addColorStop(1, "#c9efff");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    circle(800, 100, 45, "#ffe58b");

    for (let i = 0; i < 8; i++) {
        let x = i * 230 - (camera * 0.12) % 230;
        drawCloud(x, 85 + (i % 3) * 30);
    }

    // Montanhas cariocas
    for (let i = 0; i < 6; i++) {
        const x = i * 330 - (camera * 0.2) % 330;

        ctx.fillStyle = "#518b79";
        ctx.beginPath();
        ctx.moveTo(x - 200, 470);
        ctx.quadraticCurveTo(x + 30, -10, x + 280, 470);
        ctx.fill();
    }

    if (level === 1) {
        const colors = [
            "#e2aa72", "#e17d64", "#e6d68c",
            "#82b6b3", "#bd9ecb", "#df9660"
        ];

        for (let row = 0; row < 3; row++) {
            for (let i = 0; i < 15; i++) {
                const x = i * 82 -
                    (camera * (0.35 + row * 0.1)) % 82;

                const y = 240 + row * 80 +
                    Math.sin(i * 2.3 + row) * 22;

                drawHouse(x, y, 76, 94,
                    colors[(i + row * 2) % colors.length]);
            }
        }

        // Cristo ao fundo
        const cx = 230 - camera * 0.04;
        rect(cx, 155, 16, 55, "#deded3");
        rect(cx - 30, 161, 76, 9, "#deded3");
        circle(cx + 8, 145, 8, "#deded3");
        rect(cx - 7, 208, 30, 12, "#969b92");

    } else {
        // Mar de Copacabana
        rect(0, 285, W, 190, "#32a9c5");

        for (let i = 0; i < 20; i++) {
            const x = (i * 67 + frame * 0.5) % W;
            rect(x, 310 + (i % 5) * 25, 35, 3, "#a7e8e8");
        }

        rect(0, 395, W, 85, "#eed39c");

        for (let i = 0; i < 8; i++) {
            const x = i * 160 - (camera * 0.5) % 160;

            rect(x, 330, 5, 80, "#8d6644");

            ctx.fillStyle = i % 2 ? "#ed6550" : "#ffe54c";
            ctx.beginPath();
            ctx.moveTo(x - 48, 345);
            ctx.lineTo(x + 2, 310);
            ctx.lineTo(x + 52, 345);
            ctx.closePath();
            ctx.fill();
        }
    }
}

function drawPlatform(p) {
    if (p.type === "ground") {
        rect(p.x, p.y, p.w, p.h,
            level === 1 ? "#82756b" : "#e4c58b");

        rect(p.x, p.y, p.w, 9,
            level === 1 ? "#c5c3b9" : "#fff0c7");

        if (level === 2) {
            // Calçadão de Copacabana
            for (let x = p.x; x < p.x + p.w; x += 8) {
                const y = p.y + 20 + Math.sin(x / 23) * 10;
                rect(x, y, 8, 12, "#383b40");
            }
        } else {
            for (let x = p.x; x < p.x + p.w; x += 50) {
                rect(x, p.y + 25, 2, 24, "#635b55");
                rect(x, p.y + 48, 50, 2, "#635b55");
            }
        }

    } else if (p.type === "pipe") {
        // Manilha de concreto
        rect(p.x + 7, p.y + 8, p.w - 14, p.h - 8, "#929a9d");
        rect(p.x + 12, p.y + 12, 9, p.h - 12, "#b9c0c0");
        rect(p.x + p.w - 19, p.y + 12, 10, p.h - 12, "#646c70");

        rect(p.x - 3, p.y, p.w + 6, 17, "#b8bfc0");
        rect(p.x + 7, p.y + 3, p.w - 14, 9, "#41494c");

        rect(p.x + 7, p.y + 48, p.w - 14, 4, "#70787c");

        text("↓", p.x + 27, p.y - 10, 23, "#fff");

    } else {
        const color = p.type === "box" ? "#cf9a4d" : "#b36b4c";

        rect(p.x, p.y, p.w, p.h, color);
        rect(p.x, p.y, p.w, 5, "#e5b98a");
        rect(p.x, p.y + p.h - 4, p.w, 4, "#754b35");

        for (let x = p.x; x < p.x + p.w; x += 25) {
            rect(x, p.y + 5, 2, p.h - 9, "#87563e");
        }

        if (p.type === "box") {
            text("?", p.x + p.w / 2 - 7, p.y + 22, 22, "#fff0ad");
        }
    }
}

function drawItem(item) {
    if (item.collected) return;

    const y = item.y + Math.sin(frame / 10 + item.x) * 3;

    if (item.type === "coin") {
        circle(item.x + 12, y + 12, 11, "#c78b16");
        circle(item.x + 12, y + 12, 8, "#ffe45b");
        text("1", item.x + 8, y + 17, 13, "#97630a");

    } else if (item.type === "globo") {
        rect(item.x, y, 26, 26, "#f8e8bd");
        rect(item.x, y, 26, 6, "#e14c3d");
        rect(item.x, y + 20, 26, 6, "#26844c");
        text("GLOBO", item.x + 1, y + 15, 7, "#8e2e24");

    } else {
        rect(item.x + 5, y + 5, 18, 22, "#bd752e");
        rect(item.x + 3, y + 3, 22, 5, "#fff4ce");
        rect(item.x + 15, y - 5, 3, 11, "#f4f4f4");
        text("MATE", item.x + 5, y + 18, 7, "#fff");
    }
}

function drawEnemy(e) {
    if (!e.alive) return;

    if (level === 1) {
        // Pombo folgado
        circle(e.x + 16, e.y + 17, 13, "#89939e");
        circle(e.x + 26, e.y + 8, 8, "#657584");
        circle(e.x + 28, e.y + 6, 2, "#fff");
        rect(e.x + 32, e.y + 8, 6, 4, "#d5a444");
        rect(e.x + 9, e.y + 25, 3, 5, "#c16e49");
        rect(e.x + 22, e.y + 25, 3, 5, "#c16e49");
        rect(e.x + 6, e.y + 13, 17, 7, "#596674");

    } else {
        // Caranguejo invocado
        circle(e.x + 17, e.y + 18, 13, "#e45c3e");
        rect(e.x + 7, e.y + 3, 4, 12, "#e45c3e");
        rect(e.x + 23, e.y + 3, 4, 12, "#e45c3e");
        circle(e.x + 9, e.y + 3, 4, "#fff");
        circle(e.x + 25, e.y + 3, 4, "#fff");
        circle(e.x + 9, e.y + 3, 2, "#222");
        circle(e.x + 25, e.y + 3, 2, "#222");
        circle(e.x, e.y + 12, 7, "#d74430");
        circle(e.x + 34, e.y + 12, 7, "#d74430");
    }
}

function drawPlayer() {
    if (player.invincible > 0 &&
        player.boost === 0 &&
        Math.floor(frame / 5) % 2) return;

    ctx.save();

    ctx.translate(player.x + player.w / 2,
                  player.y + player.h);

    ctx.scale(player.direction, player.h / 46);

    if (player.boost > 0) {
        circle(0, -23, 31, "#ffda4255");
    }

    const walking = player.vx !== 0 && player.grounded;
    const leg = walking ? Math.sin(frame / 3) * 5 : 0;

    // Pernas
    rect(-10 + leg, -13, 7, 11, "#b77a50");
    rect(3 - leg, -13, 7, 11, "#b77a50");

    // Chinelos
    rect(-11 + leg, -4, 11, 4, "#2678c7");
    rect(2 - leg, -4, 11, 4, "#2678c7");

    // Bermuda
    rect(-12, -21, 24, 11, "#252e3c");

    // Camisa de futebol
    rect(-12, -34, 24, 15, "#d72f35");
    rect(-12, -30, 24, 4, "#222");
    rect(-12, -22, 24, 3, "#222");

    // Braços
    rect(-16, -31, 5, 13, "#b77a50");
    rect(12, -31, 5, 13, "#b77a50");

    // Cabeça
    rect(-9, -45, 19, 14, "#b77a50");

    // Cabelo descolorido
    rect(-10, -48, 21, 6, "#f5df9b");
    rect(-10, -44, 4, 5, "#f5df9b");

    // Olho e sobrancelha
    rect(4, -40, 3, 3, "#222");
    rect(3, -43, 6, 2, "#654b36");

    // Corrente
    rect(-4, -32, 8, 2, "#ffd54a");
    rect(-1, -30, 3, 3, "#ffd54a");

    ctx.restore();
}

function drawFinish() {
    const x = 5000;

    rect(x, 200, 6, 270, "#78543b");

    // Pipa
    ctx.fillStyle = "#ed4343";
    ctx.beginPath();
    ctx.moveTo(x + 3, 175);
    ctx.lineTo(x + 40, 215);
    ctx.lineTo(x + 3, 255);
    ctx.lineTo(x - 34, 215);
    ctx.closePath();
    ctx.fill();

    rect(x, 180, 5, 70, "#ffe34e");

    rect(x - 80, 315, 165, 40, "#60452c");
    text(level === 1 ? "PARTIU PRAIA" : "CHURRASCO!",
        x - 70, 341, 17, "#ffe3a0");
}

function draw() {
    drawBackground();

    ctx.save();
    ctx.translate(-camera, 0);

    platforms.forEach(drawPlatform);
    items.forEach(drawItem);
    enemies.forEach(drawEnemy);

    drawFinish();
    drawPlayer();

    for (const p of particles) {
        rect(p.x, p.y, 5, 5, p.color);
    }

    ctx.restore();
}

// Física com frequência fixa de 60 atualizações por segundo
let lastTime = 0;
let accumulator = 0;
const STEP = 1000 / 60;

function loop(now) {
    if (!lastTime) lastTime = now;

    accumulator += Math.min(now - lastTime, 100);
    lastTime = now;

    while (accumulator >= STEP) {
        update();
        accumulator -= STEP;
    }

    draw();
    requestAnimationFrame(loop);
}

loadLevel();
document.getElementById("message").textContent = "";
requestAnimationFrame(loop);

// ==========================================
// SUPER CRIA 0.2 - ATUALIZAÇÃO GRÁFICA
// ==========================================

function artRandom(n) {
    const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return v - Math.floor(v);
}

function artPolygon(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x, y], i) => {
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
}

function artMountain(x, y, w, h, color) {
    artPolygon([
        [x, y],
        [x + w * .12, y - h * .35],
        [x + w * .25, y - h * .72],
        [x + w * .38, y - h],
        [x + w * .50, y - h * .92],
        [x + w * .68, y - h * .58],
        [x + w * .85, y - h * .40],
        [x + w, y]
    ], color);
}

function artCloud(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    artPolygon([
        [0, 20], [0, 8], [14, 8],
        [14, 0], [35, 0], [35, -12],
        [65, -12], [65, -3], [85, -3],
        [85, 8], [105, 8], [105, 24],
        [0, 24]
    ], "#f5f9ed");

    rect(0, 20, 105, 7, "#d8e8e5");
    ctx.restore();
}

function artHouse(x, y, w, h, seed, distant) {

    const palette = distant
        ? ["#b5b5a1", "#c5b7a1", "#a5b6b0",
           "#c2a79b", "#a8b3bb"]
        : ["#d9a273", "#c87b61", "#dfc486",
           "#88aaa3", "#b6a0b4", "#c2b7a2"];

    const color = palette[
        Math.floor(artRandom(seed) * palette.length)
    ];

    // Parede lateral e sombra
    rect(x + 5, y + 3, w, h, "#637e7b");
    rect(x, y, w, h, color);

    // Luz lateral
    rect(x, y, 5, h, "#ffffff22");
    rect(x + w - 9, y, 9, h, "#00000020");

    // Textura de tijolos
    if (!distant) {
        for (let r = 0; r < h / 9; r++) {
            for (let c = 0; c < w / 17; c++) {
                const bx = c * 17 + (r % 2) * 8;

                if (bx + 15 < w &&
                    artRandom(seed + r * 20 + c) > .65) {
                    rect(x + bx, y + r * 9,
                        15, 7, "#ffffff13");
                }
            }
        }
    }

    // Laje
    rect(x - 3, y - 6, w + 7, 7, "#777c76");
    rect(x - 3, y - 6, w + 7, 2, "#d6c6ac");
    rect(x, y + 1, w, 4, "#00000022");

    // Janela
    const wx = x + 10;
    const wy = y + 15;

    rect(wx - 3, wy - 3, 26, 29, "#e1d8bd");
    rect(wx, wy, 20, 23, "#395d6a");
    rect(wx + 2, wy + 2, 8, 10, "#83a9b4");
    rect(wx + 9, wy, 2, 23, "#d1d9cd");
    rect(wx, wy + 10, 20, 2, "#d1d9cd");
    rect(wx - 5, wy + 24, 30, 4, "#817b70");

    // Porta
    if (w > 50) {
        rect(x + w - 27, y + h - 34,
            19, 34, "#67594e");
        rect(x + w - 25, y + h - 32,
            3, 30, "#91775d");
        rect(x + w - 13, y + h - 16,
            3, 3, "#e1c38d");
    }

    // Caixa d'água
    if (artRandom(seed + 10) > .35) {
        const tx = x + w - 30;

        rect(tx, y - 25, 23, 19, "#467e9c");
        rect(tx + 3, y - 23, 4, 16, "#76a6bb");
        rect(tx + 19, y - 23, 4, 16, "#315b7b");
        rect(tx - 2, y - 28, 27, 5, "#315b7b");
    }

    // Antena de televisão
    if (artRandom(seed + 21) > .65) {
        rect(x + 15, y - 29, 2, 24, "#69706c");
        rect(x + 4, y - 25, 24, 2, "#69706c");
        rect(x + 8, y - 19, 16, 2, "#69706c");
    }
}

function artNeighborhood() {

    // Comunidade distante
    ctx.save();
    ctx.globalAlpha = .65;

    const farScroll = camera * .18;
    const farStart = Math.floor(farScroll / 53);

    for (let i = farStart - 2; i < farStart + 23; i++) {

        const hill = Math.sin(i * .22) * 48;
        const h = 48 + artRandom(i + 4) * 30;

        artHouse(
            i * 53 - farScroll,
            278 + hill - h,
            49, h, i + 100, true
        );
    }

    ctx.restore();

    // Morro intermediário
    const midScroll = camera * .34;

    artMountain(-250 - midScroll % 400,
        455, 850, 210, "#8da39a");

    artMountain(380 - midScroll % 400,
        455, 850, 230, "#91a79b");

    // Casas mais próximas
    const scroll = camera * .48;
    const start = Math.floor(scroll / 84);

    for (let i = start - 2; i < start + 16; i++) {

        const x = i * 84 - scroll;
        const base = 410 + Math.sin(i * .7) * 24;
        const h = 72 + artRandom(i + 60) * 35;

        artHouse(x, base - h, 76, h, i + 30, false);

        // Segundo andar em algumas casas
        if (artRandom(i + 80) > .50) {
            artHouse(
                x + 7,
                base - h - 56,
                60, 56,
                i + 200, false
            );
        }
    }

    // Muro ao fundo da rua
    rect(0, 416, W, 54, "#b9b3a3");
    rect(0, 416, W, 6, "#d7cbb6");
    rect(0, 422, W, 4, "#9c9e90");

    for (let i = 0; i < 24; i++) {
        const x = i * 48 - scroll % 48;
        rect(x, 428, 2, 42, "#a6a294");
    }

    // Postes e fios
    const poleScroll = camera * .65;

    for (let i = 0; i < 5; i++) {

        const x = i * 280 - poleScroll % 280;

        rect(x, 242, 5, 228, "#85867e");
        rect(x, 242, 2, 228, "#b5b2a2");
        rect(x - 13, 250, 32, 4, "#797b73");

        ctx.strokeStyle = "#737b77";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, 251);
        ctx.quadraticCurveTo(
            x + 140, 282, x + 280, 251
        );
        ctx.stroke();
    }
}

function artKite(x, y, color) {

    const sway = Math.sin(frame * .025 + x) * 5;
    y += sway;

    artPolygon([
        [x, y - 13],
        [x + 11, y],
        [x, y + 16],
        [x - 11, y]
    ], color);

    artPolygon([
        [x, y - 13],
        [x + 11, y],
        [x, y + 16]
    ], "#ffffff55");

    ctx.strokeStyle = "#7c9996";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y + 16);
    ctx.quadraticCurveTo(
        x - 12, y + 30,
        x + 6, y + 45
    );
    ctx.stroke();
}

function artPalm(x, y, scale) {

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    artPolygon([
        [-5, 0], [7, 0],
        [12, -55], [5, -115],
        [-1, -115], [3, -55]
    ], "#947957");

    for (let i = 0; i < 7; i++) {
        rect(0, -i * 15, 7, 2, "#6e634c");
    }

    for (let i = 0; i < 7; i++) {
        ctx.save();
        ctx.translate(5, -115);
        ctx.rotate(-1.3 + i * .44);

        artPolygon([
            [0, 0], [-10, -14],
            [-8, -38], [0, -60],
            [8, -38], [7, -15]
        ], i % 2 ? "#538f62" : "#387b56");

        ctx.restore();
    }

    ctx.restore();
}

function artBeach() {

    // Mar
    rect(0, 292, W, 178, "#5aaebd");
    rect(0, 292, W, 4, "#b5e1dd");

    for (let i = 0; i < 40; i++) {
        const x = (i * 91 + frame * .3) % W;
        const y = 306 + (i % 8) * 10;

        rect(x, y, 15 + i % 30, 2, "#a9d9d6");
    }

    // Espuma e areia
    for (let x = 0; x < W; x += 4) {
        const y = 375 + Math.sin(x / 40 + frame / 70) * 4;

        rect(x, y, 4, 8, "#e5eee0");
        rect(x, y + 8, 4, 100, "#e6cc96");
    }

    // Textura da areia
    for (let i = 0; i < 140; i++) {
        const x = (artRandom(i) * W + W -
            camera * .4 % W) % W;

        const y = 398 + artRandom(i + 500) * 65;

        rect(x, y, 3, 2, "#cfb681");
    }

    // Guarda-sóis
    for (let i = 0; i < 7; i++) {

        const x = i * 185 - camera * .42 % 185;
        const y = 410 + (i % 2) * 20;

        rect(x, y - 65, 3, 65, "#a59a81");

        const color = i % 2
            ? "#d99c47" : "#cc6d5d";

        artPolygon([
            [x - 37, y - 45],
            [x - 24, y - 64],
            [x, y - 73],
            [x + 24, y - 64],
            [x + 37, y - 45]
        ], color);

        artPolygon([
            [x - 12, y - 45],
            [x, y - 73],
            [x + 12, y - 45]
        ], "#f2dfb7");

        rect(x - 37, y - 45, 74, 4, "#a58e70");
    }

    for (let i = 0; i < 4; i++) {
        artPalm(
            i * 340 - camera * .55 % 340,
            470, .95
        );
    }
}

// NOVO CENÁRIO PRINCIPAL

drawBackground = function () {

    const sky = ctx.createLinearGradient(0, 0, 0, H);

    sky.addColorStop(0, "#5ba9d2");
    sky.addColorStop(.55, "#b0d8df");
    sky.addColorStop(1, "#e8e6cc");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    circle(785, 100, 49, "#f5e2a455");
    circle(785, 100, 38, "#fff0b5");

    // Nuvens em movimento
    for (let i = 0; i < 7; i++) {

        const x = ((i * 225 -
            camera * .06 - frame * .12)
            % 1500 + 1500) % 1500 - 160;

        artCloud(x, 80 + i % 3 * 35, .8 + i % 3 * .2);
    }

    // Camada distante de montanhas
    const far = camera * .08 % 480;

    for (let i = -1; i < 4; i++) {
        artMountain(
            i * 480 - far,
            360, 620, 195,
            "#9bb7bb"
        );
    }

    // Segunda camada
    const mid = camera * .15 % 440;

    for (let i = -1; i < 4; i++) {
        artMountain(
            i * 440 - mid,
            410, 560, 235,
            "#759e96"
        );
    }

    if (level === 1) {

        // Cristo Redentor ao longe
        const cx = 260 - camera * .025;

        rect(cx - 8, 154, 16, 48, "#d8dfd5");
        rect(cx - 32, 158, 64, 8, "#d8dfd5");
        rect(cx - 5, 142, 10, 13, "#d8dfd5");
        rect(cx - 14, 202, 28, 7, "#9daea3");

        artNeighborhood();

        artKite(180 - camera * .04, 115, "#df7359");
        artKite(640 - camera * .06, 165, "#e2b84e");
        artKite(860 - camera * .03, 80, "#538fbb");

    } else {

        artBeach();
    }

    // Faixa de névoa atmosférica
    const haze = ctx.createLinearGradient(0, 250, 0, 470);

    haze.addColorStop(0, "#f4e9d000");
    haze.addColorStop(1, "#f4e9d025");

    ctx.fillStyle = haze;
    ctx.fillRect(0, 250, W, 220);
};

// NOVAS PLATAFORMAS

drawPlatform = function (p) {

    // Desenha apenas elementos visíveis
    if (p.x + p.w < camera - 50 ||
        p.x > camera + W + 50) return;

    if (p.type === "ground") {

        if (level === 1) {

            rect(p.x, p.y, p.w, p.h, "#605b54");
            rect(p.x, p.y, p.w, 13, "#d5c6ae");
            rect(p.x, p.y + 13, p.w, 5, "#8d8170");

            for (let r = 0; r < 4; r++) {

                for (let x = p.x; x < p.x + p.w; x += 34) {

                    const offset = r % 2 * 17;
                    const bx = x + offset;
                    const by = p.y + 20 + r * 19;

                    const bw = Math.min(31, p.x + p.w - bx);

                    if (bw <= 0) continue;

                    const shade = artRandom(x + r * 70);

                    rect(bx, by, bw, 16,
                        shade > .5 ? "#918476" : "#82776b");

                    rect(bx, by, bw, 2, "#ab9b86");
                }
            }

        } else {

            rect(p.x, p.y, p.w, p.h, "#bca578");
            rect(p.x, p.y, p.w, 40, "#f2e5cc");
            rect(p.x, p.y, p.w, 4, "#fff5dc");

            // Ondas do calçadão
            for (let x = p.x; x < p.x + p.w; x += 4) {

                const y = p.y + 17 + Math.sin(x / 24) * 9;

                rect(x, y, 4, 9, "#41464b");
            }

            rect(p.x, p.y + 40, p.w, 5, "#8e816b");
        }

    } else if (p.type === "pipe") {

        // Manilha com volume e textura
        const gradient = ctx.createLinearGradient(
            p.x, 0, p.x + p.w, 0
        );

        gradient.addColorStop(0, "#555d60");
        gradient.addColorStop(.25, "#b5b7ad");
        gradient.addColorStop(.55, "#999e98");
        gradient.addColorStop(1, "#4e575b");

        ctx.fillStyle = gradient;
        ctx.fillRect(p.x + 5, p.y + 10,
            p.w - 10, p.h - 10);

        for (let i = 0; i < 45; i++) {

            const x = p.x + 9 +
                artRandom(i + p.x) * (p.w - 18);

            const y = p.y + 20 +
                artRandom(i + p.x + 80) * (p.h - 25);

            rect(x, y, 2, 2, "#ffffff20");
        }

        rect(p.x + 5, p.y + 45, p.w - 10, 4, "#606967");
        rect(p.x + 5, p.y + 49, p.w - 10, 2, "#c4c6bb");

        rect(p.x - 3, p.y, p.w + 6, 17, "#c4c7bf");
        rect(p.x - 3, p.y + 13, p.w + 6, 4, "#747d7c");
        rect(p.x + 5, p.y + 3, p.w - 10, 9, "#333d40");

        text("↓", p.x + 27, p.y - 12, 23, "#fff");

    } else {

        // Contorno escuro para separar do cenário
        rect(p.x - 2, p.y - 2,
            p.w + 4, p.h + 4, "#51453c");

        if (p.type === "box") {

            rect(p.x, p.y, p.w, p.h, "#b67c37");
            rect(p.x + 3, p.y + 3,
                p.w - 6, p.h - 6, "#e4b65d");

            rect(p.x + 6, p.y + 5,
                p.w - 12, 3, "#f4d58b");

            text("?", p.x + p.w / 2 - 7,
                p.y + 22, 22, "#6e4826");

            rect(p.x + 5, p.y + 5, 3, 3, "#825c34");
            rect(p.x + p.w - 8, p.y + 5, 3, 3, "#825c34");

        } else {

            rect(p.x, p.y, p.w, p.h, "#774936");

            for (let r = 0; r < 2; r++) {

                for (let x = 0; x < p.w; x += 26) {

                    const bx = x + r * 13;

                    if (bx >= p.w) continue;

                    const bw = Math.min(24, p.w - bx);

                    rect(p.x + bx, p.y + r * 13,
                        bw, 11, "#b97653");

                    rect(p.x + bx, p.y + r * 13,
                        bw, 2, "#d99c71");
                }
            }
        }

        rect(p.x, p.y, p.w, 3, "#eed1a0");
        rect(p.x, p.y + p.h - 3, p.w, 3, "#503d33");
    }
};

// DESTAQUE VISUAL DO PERSONAGEM

const originalDrawPlayer = drawPlayer;

drawPlayer = function () {

    // Sombra no chão
    if (player.grounded) {

        ctx.fillStyle = "#00000035";
        ctx.beginPath();

        ctx.ellipse(
            player.x + player.w / 2,
            player.y + player.h + 1,
            18, 4, 0, 0, Math.PI * 2
        );

        ctx.fill();
    }

    ctx.save();

    // Contorno para destacar o personagem
    ctx.shadowColor = "#253035";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 1;

    originalDrawPlayer();

    ctx.restore();
};

console.log("SUPER CRIA 0.2 - Gráficos atualizados!");

// ==========================================
// SUPER CRIA 0.3
// A ESCOLHA DOS CRIAS
// ==========================================

const crias = [
    {
        name: "Juninho",
        nickname: "O cria original",
        description: "Equilibrado em tudo!",
        skin: "#b77a50",
        shirt: "#df353d",
        stripe: "#22252b",
        shorts: "#344452",
        shoes: "#438dcf",
        hair: "#eee0ad",
        cap: false,
        speed: 1,
        jump: 1,
        doubleJump: false,
        phrase: "Esquece, pai!"
    },
    {
        name: "Marquinhos",
        nickname: "O ligeirinho",
        description: "Corre mais rápido!",
        skin: "#85543c",
        shirt: "#f2f1df",
        stripe: "#262a30",
        shorts: "#282c32",
        shoes: "#f0f0e3",
        hair: "#ffffff",
        cap: true,
        speed: 1.28,
        jump: 0.95,
        doubleJump: false,
        phrase: "Ninguém me pega!"
    },
    {
        name: "Jéssica",
        nickname: "A rainha da altinha",
        description: "Pula mais alto!",
        skin: "#c58b63",
        shirt: "#edb83c",
        stripe: "#32856b",
        shorts: "#467aab",
        shoes: "#f1eee3",
        hair: "#30232c",
        cap: false,
        speed: 1.05,
        jump: 1.2,
        doubleJump: false,
        phrase: "Respeita a cria!"
    },
    {
        name: "Pedrinho",
        nickname: "O rei do pulinho",
        description: "Possui pulo duplo!",
        skin: "#a66c49",
        shirt: "#4389bf",
        stripe: "#f5efdf",
        shorts: "#c6b28d",
        shoes: "#292d35",
        hair: "#4d9cda",
        cap: true,
        speed: 0.96,
        jump: 1,
        doubleJump: true,
        phrase: "Tá tranquilo!"
    }
];

let selectedCria = 0;
let extraJumpUsed = false;
let characterJumpLock = false;
let nextExtraLife = 100;
let soundEnabled = true;
let audioEngine = null;

function currentCria() {
    return crias[selectedCria];
}

// ==========================================
// EFEITOS SONOROS ORIGINAIS
// ==========================================

function criaSound(type) {

    if (!soundEnabled) return;

    try {

        const AudioClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioClass) return;

        if (!audioEngine) {
            audioEngine = new AudioClass();
        }

        if (audioEngine.state === "suspended") {
            audioEngine.resume();
        }

        const sounds = {
            jump: [260, 580, .13],
            coin: [850, 1300, .09],
            power: [400, 1100, .28],
            damage: [230, 70, .35],
            select: [440, 660, .10],
            win: [500, 1400, .5],
            pipe: [600, 150, .25]
        };

        const config = sounds[type];

        if (!config) return;

        const osc = audioEngine.createOscillator();
        const gain = audioEngine.createGain();

        const now = audioEngine.currentTime;

        osc.type = "square";

        osc.frequency.setValueAtTime(config[0], now);

        osc.frequency.exponentialRampToValueAtTime(
            config[1], now + config[2]
        );

        gain.gain.setValueAtTime(.035, now);

        gain.gain.exponentialRampToValueAtTime(
            .001, now + config[2]
        );

        osc.connect(gain);
        gain.connect(audioEngine.destination);

        osc.start(now);
        osc.stop(now + config[2]);

    } catch (error) {
        // O jogo continua mesmo sem áudio.
    }
}

// ==========================================
// DESENHO DOS NOVOS PERSONAGENS
// ==========================================

function renderCria(c, walking, jumping, crouching, tick) {

    const skinShadow = "#654536";
    const outline = "#28262b";

    const legSwing = walking
        ? Math.round(Math.sin(tick / 3) * 5)
        : 0;

    const armSwing = walking
        ? Math.round(Math.sin(tick / 3) * 3)
        : 0;

    const bob = walking
        ? Math.abs(Math.sin(tick / 3)) * 2
        : Math.sin(tick / 25) * .6;

    ctx.save();

    ctx.translate(0, -bob);

    if (crouching) {
        ctx.scale(1.05, .76);
    }

    // Pernas

    rect(-11 + legSwing, -16, 9, 15, outline);
    rect(3 - legSwing, -16, 9, 15, outline);

    rect(-10 + legSwing, -15, 7, 11, c.skin);
    rect(4 - legSwing, -15, 7, 11, c.skin);

    // Chinelos e tênis

    rect(-13 + legSwing, -5, 13, 5, outline);
    rect(1 - legSwing, -5, 13, 5, outline);

    rect(-12 + legSwing, -5, 11, 3, c.shoes);
    rect(2 - legSwing, -5, 11, 3, c.shoes);

    // Bermuda

    rect(-14, -25, 28, 13, outline);
    rect(-12, -24, 24, 10, c.shorts);
    rect(-12, -24, 24, 2, "#ffffff25");
    rect(-1, -19, 2, 5, outline);

    // Braços

    const armY = jumping ? -41 : -34;

    rect(-19, armY + armSwing, 8, 15, outline);
    rect(11, armY - armSwing, 8, 15, outline);

    rect(-18, armY + armSwing + 2, 6, 12, c.skin);
    rect(12, armY - armSwing + 2, 6, 12, c.skin);

    // Camisa

    rect(-15, -42, 30, 19, outline);
    rect(-13, -40, 26, 16, c.shirt);

    if (c.name === "Marquinhos") {

        for (let i = 0; i < 20; i++) {
            rect(-13 + i, -40 + i * .7,
                6, 4, c.stripe);
        }

    } else if (c.name === "Pedrinho") {

        rect(-3, -37, 6, 10, c.stripe);

    } else {

        rect(-13, -35, 26, 4, c.stripe);
        rect(-13, -27, 26, 3, c.stripe);
    }

    rect(-13, -40, 3, 15, "#ffffff22");
    rect(10, -40, 3, 15, "#00000025");

    // Pescoço

    rect(-5, -46, 10, 7, c.skin);

    // Cabelo comprido da Jéssica

    if (c.name === "Jéssica") {
        rect(-15, -65, 10, 30, outline);
        rect(-14, -64, 8, 27, c.hair);
    }

    // Cabeça

    rect(-12, -67, 25, 24, outline);
    rect(-10, -65, 21, 20, c.skin);

    // Sombra do rosto

    rect(-10, -61, 3, 16, skinShadow);
    rect(-8, -47, 19, 2, skinShadow);

    // Orelha

    rect(-13, -57, 5, 7, c.skin);

    // Cabelo ou boné

    if (c.cap) {

        rect(-13, -70, 27, 9, outline);
        rect(-12, -69, 25, 7, c.hair);
        rect(8, -64, 12, 4, c.hair);
        rect(-10, -68, 15, 2, "#ffffff35");

    } else {

        rect(-13, -70, 27, 9, outline);
        rect(-12, -69, 25, 7, c.hair);
        rect(-12, -63, 5, 6, c.hair);

        for (let i = 0; i < 4; i++) {
            rect(-9 + i * 5, -69,
                3, 3, "#ffffff30");
        }
    }

    // Olho e sobrancelha

    rect(3, -59, 7, 2, outline);
    rect(4, -55, 5, 5, "#f8f3e8");
    rect(7, -55, 2, 5, outline);

    // Nariz e boca

    rect(10, -52, 3, 3, c.skin);
    rect(3, -47, 6, 2, outline);

    // Corrente dourada

    if (c.name === "Juninho") {
        rect(-5, -40, 2, 4, "#ffd650");
        rect(4, -40, 2, 4, "#ffd650");
        rect(-4, -36, 9, 2, "#ffd650");
        rect(-1, -34, 3, 3, "#ffe38a");
    }

    ctx.restore();
}

// Substitui o personagem antigo

drawPlayer = function () {

    if (
        player.invincible > 0 &&
        player.boost === 0 &&
        Math.floor(frame / 5) % 2
    ) return;

    const c = currentCria();

    ctx.save();

    ctx.translate(
        player.x + player.w / 2,
        player.y + player.h
    );

    // Sombra

    if (player.grounded) {

        ctx.fillStyle = "#00000035";
        ctx.beginPath();
        ctx.ellipse(0, 0, 19, 4,
            0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Aura do mate

    if (player.boost > 0) {

        circle(0, -player.h / 2,
            player.h * .65, "#ffe34b40");

        for (let i = 0; i < 5; i++) {

            const angle = frame / 10 + i * 1.25;

            rect(
                Math.cos(angle) * 25,
                -player.h / 2 +
                Math.sin(angle) * 25,
                4, 4, "#ffe77c"
            );
        }
    }

    ctx.scale(
        player.direction * .86,
        player.h / 70
    );

    renderCria(
        c,
        player.vx !== 0 && player.grounded,
        !player.grounded,
        keys.ArrowDown && player.grounded,
        frame
    );

    ctx.restore();
};

// ==========================================
// HABILIDADES INDIVIDUAIS
// ==========================================

// A função antiga continua cuidando
// das colisões e da física principal.

const updateBeforeCria03 = update;

update = function () {

    if (!running) return;

    const c = currentCria();

    const oldCoins = coins;
    const oldLives = lives;
    const oldPower = player.powered;
    const oldBoost = player.boost;
    const oldLevel = level;
    const oldX = player.x;
    const wasGrounded = player.grounded;

    const jumpPressed =
        keys.Space || keys.ArrowUp || keys.KeyW;

    const newJump =
        jumpPressed && !characterJumpLock;

    if (wasGrounded) {
        extraJumpUsed = false;
    }

    // Executa a física original

    updateBeforeCria03();

    if (!running) return;

    const sameLevel = oldLevel === level;
    const sameLife = oldLives === lives;

    if (sameLevel && sameLife) {

        // Velocidade exclusiva de cada cria

        if (
            player.vx !== 0 &&
            Math.abs(player.x - oldX) < 20
        ) {

            const normalX = player.x;

            player.x += player.vx * (c.speed - 1);

            for (const p of platforms) {

                if (overlap(player, p)) {
                    player.x = normalX;
                    break;
                }
            }

            player.x = Math.max(
                0,
                Math.min(
                    WORLD_WIDTH - player.w,
                    player.x
                )
            );
        }

        // Pulo personalizado

        if (
            newJump &&
            wasGrounded &&
            player.vy < 0
        ) {

            player.vy *= c.jump;

            criaSound("jump");
        }

        // Pulo duplo do Pedrinho

        else if (
            newJump &&
            !wasGrounded &&
            !player.grounded &&
            c.doubleJump &&
            !extraJumpUsed
        ) {

            player.vy = -11.5;
            extraJumpUsed = true;

            burst(
                player.x + player.w / 2,
                player.y + player.h,
                "#ffffff"
            );

            criaSound("jump");
        }
    }

    characterJumpLock = !!jumpPressed;

    // Efeitos de áudio

    if (coins > oldCoins) {

        if (coins - oldCoins === 5) {
            criaSound("pipe");
        } else {
            criaSound("coin");
        }
    }

    if (
        (!oldPower && player.powered) ||
        (oldBoost === 0 && player.boost > 0)
    ) {
        criaSound("power");
    }

    if (lives < oldLives) {

        criaSound("damage");
        extraJumpUsed = false;

        say("Ih, deu ruim, menor!");
    }

    // Vida extra a cada 100 moedas

    if (coins >= nextExtraLife) {

        lives++;
        nextExtraLife += 100;

        updateHUD();

        say("GARANTIU O AÇAÍ! +1 VIDA");

        criaSound("power");
    }

    // Atualiza câmera após movimento extra

    camera = Math.max(
        0,
        Math.min(
            WORLD_WIDTH - W,
            player.x - W * .35
        )
    );
};

// ==========================================
// TELA DE SELEÇÃO DE PERSONAGENS
// ==========================================

const originalStart03 = startGame;

startGame = function () {

    nextExtraLife = 100;
    extraJumpUsed = false;
    characterJumpLock = false;

    originalStart03();

    document.querySelector(
        "#hud span:first-child"
    ).textContent = currentCria().name.toUpperCase();

    say(currentCria().phrase, 150);

    criaSound("select");
};

function drawCharacterPreviews() {

    document.querySelectorAll(
        ".cria-preview"
    ).forEach((preview, index) => {

        const previewContext =
            preview.getContext("2d");

        previewContext.clearRect(
            0, 0, preview.width, preview.height
        );

        // Reutiliza o desenhista original
        // em um canvas temporário.

        previewContext.save();

        previewContext.translate(60, 95);
        previewContext.scale(1.2, 1.2);

        const originalFill = ctx.fillRect;
        const originalStyle = ctx.fillStyle;

        try {

            ctx.fillRect = function (x, y, w, h) {

                previewContext.fillStyle =
                    ctx.fillStyle;

                previewContext.fillRect(x, y, w, h);
            };

            renderCria(
                crias[index],
                false, false, false, 0
            );

        } finally {

            ctx.fillRect = originalFill;
            ctx.fillStyle = originalStyle;

            previewContext.restore();
        }
    });
}

function chooseCria(index) {

    selectedCria = index;

    document.querySelectorAll(
        ".cria-card"
    ).forEach((card, i) => {

        card.classList.toggle(
            "selected", i === index
        );
    });

    document.getElementById(
        "selected-cria-info"
    ).textContent =
        currentCria().description;

    criaSound("select");
}

function toggleCriaSound() {

    soundEnabled = !soundEnabled;

    const button =
        document.getElementById("sound-toggle");

    if (button) {

        button.textContent = soundEnabled
            ? "SOM: LIGADO"
            : "SOM: DESLIGADO";
    }

    if (soundEnabled) criaSound("select");
}

function showCriaSelection() {

    running = false;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";
    menu.classList.add("selection-menu");

    menu.innerHTML = `
        <div class="subtitle">
            AS AVENTURAS DO RJ
        </div>

        <h1 class="selection-title">
            SUPER CRIA
        </h1>

        <h2>ESCOLHE TEU CRIA!</h2>

        <div class="cria-grid">

            ${crias.map((c, i) => `

                <button
                    class="cria-card ${
                        i === selectedCria
                        ? "selected" : ""
                    }"
                    onclick="chooseCria(${i})"
                >

                    <canvas
                        class="cria-preview"
                        width="120"
                        height="105"
                    ></canvas>

                    <strong>${c.name}</strong>

                    <small>${c.nickname}</small>

                    <div class="stat-label">
                        VELOCIDADE
                    </div>

                    <div class="stat-track">
                        <div style="width:${
                            Math.min(100, c.speed * 78)
                        }%"></div>
                    </div>

                    <div class="stat-label">
                        PULO
                    </div>

                    <div class="stat-track">
                        <div style="width:${
                            Math.min(
                                100,
                                c.doubleJump
                                ? 90 : c.jump * 80
                            )
                        }%"></div>
                    </div>

                </button>

            `).join("")}

        </div>

        <p id="selected-cria-info">
            ${currentCria().description}
        </p>

        <button
            class="play-button"
            onclick="startGame()"
        >
            PARTIU!
        </button>

        <button
            id="sound-toggle"
            onclick="toggleCriaSound()"
        >
            SOM: ${soundEnabled
                ? "LIGADO" : "DESLIGADO"}
        </button>

        <small>
            ← → Andar | Espaço Pular |
            Shift Correr | ↓ Manilha
        </small>
    `;

    drawCharacterPreviews();
}

// ==========================================
// NOVA TELA DE FIM DE JOGO
// ==========================================

finishGame = function (win) {

    running = false;

    if (win) criaSound("win");

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            ${win ? "MISSÃO CUMPRIDA" : "GAME OVER"}
        </div>

        <h1>
            ${win ? "É O CRIA!" : "DEU RUIM!"}
        </h1>

        <p>
            ${win
                ? "Chegou a tempo do churrasco!"
                : "O churrasco vai ter que esperar!"}
        </p>

        <p>Personagem: ${currentCria().name}</p>

        <p>Você juntou R$ ${coins}</p>

        <button onclick="startGame()">
            JOGAR DE NOVO
        </button>

        <button onclick="showCriaSelection()">
            TROCAR DE CRIA
        </button>
    `;
};

// Tecla M liga ou desliga o áudio

window.addEventListener("keydown", e => {

    if (e.code === "KeyM" && !e.repeat) {
        toggleCriaSound();
    }
});

// Inicia na nova tela de seleção

showCriaSelection();

console.log("SUPER CRIA 0.3 CARREGADO!");
