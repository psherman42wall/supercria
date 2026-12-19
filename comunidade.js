
// ============================================
// SUPER CRIA 0.5
// SOBE AÍ, CRIA!
// ============================================

let npcs05 = [];
let motos05 = [];
let montado05 = false;
let motoAtual05 = null;
let travaE05 = false;
let protecao05 = 0;
let fala05 = null;
let tempoFala05 = 0;

let cachorro05 = {
    x: 160,
    y: 470
};

// ============================================
// CONFIGURAÇÃO DA FASE
// ============================================

const carregarOriginal05 = loadLevel;

loadLevel = function (...args) {

    carregarOriginal05(...args);

    npcs05 = [];
    motos05 = [];

    montado05 = false;
    motoAtual05 = null;
    protecao05 = 0;

    fala05 = null;
    tempoFala05 = 0;

    if (level === 1) {

        npcs05 = [
            {
                x: 210,
                name: "Dona Neide",
                skin: "#b57c56",
                shirt: "#ad6598",
                phrase: "Vai com calma, menino!"
            },
            {
                x: 920,
                name: "Seu Jorge",
                skin: "#895b42",
                shirt: "#d8b653",
                phrase: "Só progresso, cria!"
            },
            {
                x: 1900,
                name: "Barbeiro",
                skin: "#a97550",
                shirt: "#e5e4d8",
                phrase: "Tá precisando de uma régua!"
            },
            {
                x: 3100,
                name: "Tio do churrasco",
                skin: "#996c4c",
                shirt: "#73968b",
                phrase: "A carne tá ficando pronta!"
            }
        ];

        motos05 = [
            criarMoto05(550),
            criarMoto05(2300)
        ];

    } else {

        npcs05 = [
            {
                x: 250,
                name: "Vendedor de mate",
                skin: "#a6754e",
                shirt: "#e3a13c",
                phrase: "Ó o mate gelado!"
            },
            {
                x: 1700,
                name: "Surfista",
                skin: "#c58c64",
                shirt: "#5699b4",
                phrase: "Que dia lindo, cria!"
            }
        ];

        motos05 = [
            criarMoto05(700)
        ];
    }

    npcs05.forEach(n => {

        n.y = encontrarChao05(n.x);
        n.falou = false;
    });

    motos05.forEach(m => {
        m.y = encontrarChao05(m.x);
    });

    cachorro05.x = 160;
    cachorro05.y = encontrarChao05(160);
};

function criarMoto05(x) {

    return {
        x,
        y: 470,
        active: true,
        fleeing: false,
        direction: 1,
        timer: 0
    };
}

function encontrarChao05(x) {

    const chao = platforms.filter(p =>
        p.type === "ground" &&
        x >= p.x &&
        x < p.x + p.w
    );

    if (chao.length) {
        return Math.min(...chao.map(p => p.y));
    }

    return 470;
}

// ============================================
// NPCS DECORATIVOS
// ============================================

function desenharNPC05(n) {

    if (
        n.x < camera - 100 ||
        n.x > camera + W + 100
    ) return;

    ctx.save();

    ctx.translate(n.x, n.y);

    const bob = Math.sin(frame / 30) * .5;

    ctx.translate(0, bob);

    // Sombra

    ctx.fillStyle = "#00000020";

    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pernas

    rect(-10, -16, 8, 15, "#4c5051");
    rect(3, -16, 8, 15, "#4c5051");

    // Calçados

    rect(-12, -3, 11, 3, "#34383b");
    rect(3, -3, 11, 3, "#34383b");

    // Camisa

    rect(-13, -37, 27, 22, "#424849");
    rect(-11, -36, 23, 20, n.shirt);

    // Braços

    rect(-17, -34, 5, 18, n.skin);
    rect(14, -34, 5, 18, n.skin);

    // Cabeça

    rect(-11, -57, 23, 21, "#54463e");
    rect(-9, -55, 19, 19, n.skin);

    // Cabelo

    rect(-11, -59, 23, 7, "#4c4139");

    // Olhos

    rect(-5, -49, 3, 3, "#343438");
    rect(5, -49, 3, 3, "#343438");

    // Boca

    rect(-3, -41, 8, 2, "#754e3b");

    ctx.restore();
}

// ============================================
// BALÕES DE FALA AUTOMÁTICOS
// ============================================

function desenharFala05() {

    if (!fala05 || tempoFala05 <= 0) return;

    const n = fala05;

    ctx.save();

    ctx.font = "bold 12px monospace";

    const largura =
        ctx.measureText(n.phrase).width + 22;

    const x = n.x - largura / 2;
    const y = n.y - 91;

    rect(x - 2, y - 2,
        largura + 4, 29, "#34464b");

    rect(x, y, largura, 25, "#fff1d3");

    artPolygon([
        [n.x - 5, y + 25],
        [n.x + 6, y + 25],
        [n.x, y + 33]
    ], "#fff1d3");

    ctx.fillStyle = "#34464b";

    ctx.fillText(
        n.phrase,
        x + 11,
        y + 16
    );

    ctx.restore();
}

// ============================================
// CACHORRO CARAMELO
// ============================================

function desenharCachorro05() {

    if (level !== 1) return;

    ctx.save();

    ctx.translate(
        cachorro05.x,
        cachorro05.y
    );

    const passo =
        Math.sin(frame / 5) * 2;

    ctx.scale(
        player.x > cachorro05.x ? 1 : -1,
        1
    );

    // Rabo

    rect(-23, -18 + passo,
        10, 4, "#b17b42");

    rect(-25, -24 + passo,
        4, 10, "#b17b42");

    // Corpo

    rect(-17, -19, 29, 14, "#a16d3d");
    rect(-15, -18, 25, 11, "#dca25b");

    rect(-13, -18, 20, 3, "#edbd79");

    // Patas

    rect(-13 + passo, -7,
        5, 7, "#b78145");

    rect(5 - passo, -7,
        5, 7, "#b78145");

    // Cabeça

    rect(8, -28, 17, 19, "#dca25b");
    rect(7, -28, 7, 12, "#996334");

    // Focinho

    rect(20, -18, 10, 7, "#eac28c");
    rect(27, -18, 4, 4, "#333333");

    // Olho

    rect(20, -24, 3, 3, "#292929");

    // Coleira

    rect(8, -12, 12, 3, "#b94d43");

    ctx.restore();
}

// ============================================
// DESENHO DO MOTOTÁXI
// ============================================

function desenharMoto05(x, y, direction, rider) {

    ctx.save();

    ctx.translate(x, y);
    ctx.scale(direction || 1, 1);

    const moving =
        rider && Math.abs(player.vx) > .1;

    const bob = moving
        ? Math.sin(frame / 3) * .7
        : 0;

    ctx.translate(0, bob);

    // Sombra

    ctx.fillStyle = "#00000025";

    ctx.beginPath();
    ctx.ellipse(0, 0, 37, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rodas

    [-25, 26].forEach(wx => {

        circle(wx, -11, 11, "#252a2e");
        circle(wx, -11, 7, "#727e84");
        circle(wx, -11, 4, "#b4bec0");

        ctx.save();

        ctx.translate(wx, -11);
        ctx.rotate(frame * (moving ? .25 : .02));

        rect(-1, -7, 2, 14, "#424c52");
        rect(-7, -1, 14, 2, "#424c52");

        ctx.restore();
    });

    // Quadro

    artPolygon([
        [-27, -15],
        [-12, -32],
        [12, -32],
        [23, -15]
    ], "#424b50");

    // Carenagem amarela

    artPolygon([
        [-27, -24],
        [-14, -35],
        [15, -35],
        [21, -25],
        [-6, -20]
    ], "#e5b93d");

    rect(-16, -34, 27, 3, "#ffe382");

    // Motor

    rect(-10, -23, 23, 13, "#333d42");
    rect(-8, -21, 19, 9, "#879297");

    for (let i = 0; i < 4; i++) {

        rect(-7, -21 + i * 2,
            17, 1, "#4e5c61");
    }

    // Escapamento

    rect(-26, -9, 31, 5, "#aeb8bb");
    rect(-28, -10, 5, 6, "#424c51");

    // Banco

    rect(-28, -37, 34, 7, "#252a2e");
    rect(-27, -37, 30, 2, "#535b5f");

    // Garfo dianteiro

    ctx.strokeStyle = "#b9c2c4";
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.moveTo(17, -36);
    ctx.lineTo(26, -11);
    ctx.stroke();

    // Farol

    rect(19, -35, 11, 9, "#3a4246");
    rect(26, -34, 5, 7, "#fff0a4");

    // Guidão

    rect(13, -43, 4, 13, "#343d42");
    rect(8, -45, 15, 4, "#343d42");

    // Lanterna traseira

    rect(-30, -33, 5, 7, "#d45a45");

    // MOTORISTA: BIGODE

    // Pernas

    rect(1, -36, 15, 9, "#3d5264");
    rect(10, -30, 8, 15, "#3d5264");
    rect(10, -17, 12, 5, "#292e32");

    // Colete amarelo

    rect(-1, -58, 19, 24, "#343b3e");
    rect(1, -56, 15, 20, "#e6bf3c");
    rect(2, -54, 3, 16, "#ffe797");

    // Braço

    rect(13, -53, 6, 15, "#ac764e");
    rect(16, -44, 8, 5, "#ac764e");

    // Cabeça

    rect(0, -77, 19, 20, "#a9754d");

    // Capacete

    rect(-3, -82, 24, 15, "#30383c");
    rect(-1, -80, 20, 11, "#e5bd37");
    rect(11, -70, 11, 7, "#536b75");

    // Bigode

    rect(11, -62, 7, 3, "#49362b");

    // Passageiro

    if (rider) {

        ctx.save();

        ctx.translate(-18, -31);
        ctx.scale(.68, .68);

        renderCria(
            currentCria(),
            false,
            !player.grounded,
            true,
            frame
        );

        // Capacete do passageiro

        rect(-15, -56, 29, 13, "#30383c");
        rect(-13, -55, 25, 10, "#eee9d7");
        rect(4, -47, 13, 6, "#536b75");

        ctx.restore();
    }

    ctx.restore();
}

// ============================================
// MONTAR E DESMONTAR
// ============================================

function montarMoto05(m) {

    montado05 = true;
    motoAtual05 = m;

    m.active = false;
    m.fleeing = false;

    protecao05 = 45;

    criaSound("power");

    say("SOBE AÍ, CRIA!", 120);
}

function desmontarMoto05(fugindo = false) {

    if (!montado05 || !motoAtual05) return;

    motoAtual05.x =
        player.x + player.w / 2 + 35;

    motoAtual05.y =
        encontrarChao05(motoAtual05.x);

    motoAtual05.direction =
        player.direction || 1;

    motoAtual05.active = true;
    motoAtual05.fleeing = fugindo;
    motoAtual05.timer = fugindo ? 100 : 0;

    montado05 = false;
    motoAtual05 = null;

    protecao05 = 45;

    if (fugindo) {

        say("IH! O BIGODE VAZOU!", 120);

    } else {

        say("Valeu pela carona!", 100);
    }
}

// ============================================
// PROTEÇÃO CONTRA INIMIGOS
// ============================================

function protegerMoto05() {

    if (!montado05) return;

    for (const e of enemies) {

        if (!e.alive) continue;

        if (!overlap(player, e)) continue;

        // Pular sobre o inimigo continua normal

        const pisando =
            player.vy > 0 &&
            player.y + player.h < e.y + 18;

        if (pisando) continue;

        if (protecao05 > 0) {

            player.invincible = Math.max(
                player.invincible || 0,
                10
            );

            continue;
        }

        player.invincible = Math.max(
            player.invincible || 0,
            90
        );

        player.vy = -7;

        desmontarMoto05(true);

        criaSound("damage");

        break;
    }
}

// ============================================
// ATUALIZAÇÃO DO JOGO
// ============================================

const atualizarOriginal05 = update;

update = function (...args) {

    if (!running) return;

    const faseAnterior = level;
    const vidasAnteriores = lives;
    const xAnterior = player.x;
    const yAnterior = player.y;

    const estavaNoChao = player.grounded;

    if (protecao05 > 0) protecao05--;

    protegerMoto05();

    // Executa o motor original

    atualizarOriginal05(...args);

    if (!running) return;

    if (faseAnterior !== level) return;

    // Perde a montaria ao perder uma vida

    if (lives < vidasAnteriores) {

        desmontarMoto05();

        return;
    }

    // Velocidade especial da montaria

    if (montado05) {

        if (Math.abs(player.vx) > .1) {

            const xNormal = player.x;

            player.x += player.vx * .30;

            // Preserva colisões com plataformas

            for (const p of platforms) {

                if (overlap(player, p)) {

                    player.x = xNormal;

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

        // Pulo especial cartunesco

        if (
            estavaNoChao &&
            !player.grounded &&
            player.vy < 0
        ) {

            player.vy *= 1.12;
        }
    }

    protegerMoto05();

    // Interação com a moto

    const apertouE = !!keys.KeyE;

    if (apertouE && !travaE05) {

        if (montado05) {

            desmontarMoto05();

        } else {

            const perto = motos05.find(m =>

                m.active &&
                Math.abs(
                    player.x + player.w / 2 - m.x
                ) < 60 &&
                Math.abs(
                    player.y + player.h - m.y
                ) < 45
            );

            if (perto) {

                montarMoto05(perto);
            }
        }
    }

    travaE05 = apertouE;

    // Moto fugindo após receber dano

    motos05.forEach(m => {

        if (!m.active || !m.fleeing) return;

        const novoX =
            m.x + m.direction * 4;

        const temChao = platforms.some(p =>

            p.type === "ground" &&
            novoX >= p.x &&
            novoX < p.x + p.w
        );

        if (temChao) {

            m.x = novoX;

        } else {

            m.direction *= -1;
        }

        m.y = encontrarChao05(m.x);

        m.timer--;

        if (m.timer <= 0) {

            m.fleeing = false;
        }
    });

    // Falas automáticas dos moradores

    if (tempoFala05 > 0) {

        tempoFala05--;
    }

    for (const n of npcs05) {

        const distancia =
            Math.abs(player.x - n.x);

        if (
            distancia < 85 &&
            !n.falou &&
            Math.abs(
                player.y + player.h - n.y
            ) < 80
        ) {

            n.falou = true;

            fala05 = n;
            tempoFala05 = 160;
        }

        if (distancia > 350) {

            n.falou = false;
        }
    }

    // Cachorro decorativo

    if (level === 1) {

        cachorro05.x =
            170 + Math.sin(frame / 110) * 65;

        cachorro05.y =
            encontrarChao05(cachorro05.x);
    }

    // Atualiza câmera

    camera = Math.max(
        0,
        Math.min(
            WORLD_WIDTH - W,
            player.x - W * .35
        )
    );
};

// ============================================
// SUBSTITUI O DESENHO DO JOGADOR
// QUANDO ESTÁ MONTADO
// ============================================

const jogadorOriginal05 = drawPlayer;

drawPlayer = function (...args) {

    if (!montado05) {

        jogadorOriginal05(...args);

        return;
    }

    desenharMoto05(
        player.x + player.w / 2,
        player.y + player.h,
        player.direction || 1,
        true
    );
};

// ============================================
// ELEMENTOS DECORATIVOS DO MUNDO
// ============================================

const fundoOriginal05 = drawBackground;

drawBackground = function (...args) {

    fundoOriginal05(...args);

    ctx.save();

    ctx.translate(-camera, 0);

    npcs05.forEach(desenharNPC05);

    desenharCachorro05();

    motos05.forEach(m => {

        if (!m.active) return;

        if (
            m.x < camera - 100 ||
            m.x > camera + W + 100
        ) return;

        desenharMoto05(
            m.x,
            m.y,
            m.direction,
            false
        );

        const perto =
            Math.abs(player.x - m.x) < 70 &&
            Math.abs(
                player.y + player.h - m.y
            ) < 45;

        if (perto && !montado05 && running) {

            rect(
                m.x - 52,
                m.y - 110,
                104, 21,
                "#263b45"
            );

            text(
                "E - MONTAR",
                m.x - 40,
                m.y - 96,
                12,
                "#ffe17a"
            );
        }
    });

    desenharFala05();

    ctx.restore();
};

// ============================================
// REINICIAR PARTIDA
// ============================================

const iniciarOriginal05 = startGame;

startGame = function (...args) {

    montado05 = false;
    motoAtual05 = null;

    travaE05 = false;
    protecao05 = 0;

    iniciarOriginal05(...args);
};

// ============================================
// CONTROLE DE INTERAÇÃO
// ============================================

window.addEventListener("keydown", e => {

    if (e.code === "KeyE") {

        keys.KeyE = true;
    }
});

window.addEventListener("keyup", e => {

    if (e.code === "KeyE") {

        keys.KeyE = false;
    }
});

// Botão para dispositivos móveis

const controles05 =
    document.getElementById("controls");

if (controles05) {

    const botao05 =
        document.createElement("button");

    botao05.textContent = "MOTO / E";

    botao05.addEventListener(
        "pointerdown", e => {

            e.preventDefault();

            keys.KeyE = true;

            botao05.setPointerCapture(e.pointerId);
        }
    );

    [
        "pointerup",
        "pointercancel",
        "lostpointercapture"
    ].forEach(event => {

        botao05.addEventListener(event, () => {

            keys.KeyE = false;
        });
    });

    controles05.appendChild(botao05);
}

console.log("SUPER CRIA 0.5 — SOBE AÍ, CRIA!");

// ============================================
// SUPER CRIA 0.5.1
// BIGODE SURPRESA
// ============================================

let blocosMoto051 = [];
let ultimaMontaria051 = -1000;

// ============================================
// CRIAÇÃO DOS BLOCOS ESPECIAIS
// ============================================

const carregar051 = loadLevel;

loadLevel = function (...args) {

    carregar051(...args);

    // Remove as motos que ficavam esperando na rua

    motos05 = [];
    blocosMoto051 = [];
    ultimaMontaria051 = -1000;

    const locais = level === 1
        ? [550, 2300]
        : [700, 1900];

    locais.forEach(x => {

        const chao = platforms.find(p =>
            p.type === "ground" &&
            x > p.x + 60 &&
            x < p.x + p.w - 60
        );

        if (!chao) return;

        const bloco = {
            x: x,
            y: chao.y - 135,
            w: 48,
            h: 36,
            type: "motoBox",
            used: false,
            bounce: 0
        };

        // Evita sobrepor plataformas existentes

        if (platforms.some(p => overlap(bloco, p))) {
            return;
        }

        platforms.push(bloco);
        blocosMoto051.push(bloco);
    });
};

// ============================================
// DESENHO DO BLOCO MISTERIOSO
// ============================================

const desenharPlataforma051 = drawPlatform;

drawPlatform = function (p) {

    if (p.type !== "motoBox") {

        desenharPlataforma051(p);
        return;
    }

    const x = p.x;

    const y = p.y -
        Math.sin(p.bounce / 12 * Math.PI) * 7;

    // Contorno

    rect(x - 2, y - 2,
        p.w + 4, p.h + 4, "#504638");

    if (p.used) {

        // Bloco vazio

        rect(x, y, p.w, p.h, "#918b7d");

        rect(x + 3, y + 3,
            p.w - 6, p.h - 6, "#b3ab98");

        rect(x, y, p.w, 3, "#d4cbb5");

        rect(x, y + p.h - 4,
            p.w, 4, "#726c61");

        return;
    }

    // Bloco misterioso dourado

    rect(x, y, p.w, p.h, "#b57e32");

    rect(x + 3, y + 3,
        p.w - 6, p.h - 6, "#e6b94f");

    rect(x + 5, y + 4,
        p.w - 10, 3, "#ffe59a");

    rect(x + 4, y + 5, 3, 3, "#88622e");

    rect(x + p.w - 7, y + 5,
        3, 3, "#88622e");

    // Interrogação animada

    const brilho = Math.sin(frame / 12);

    text(
        "?",
        x + 16,
        y + 27,
        25,
        brilho > 0 ? "#fff2b5" : "#815527"
    );
};

// ============================================
// LIBERA O MOTOTÁXI
// ============================================

function liberarMoto051(bloco) {

    if (bloco.used) return;

    bloco.used = true;
    bloco.bounce = 12;

    const moto = criarMoto05(
        bloco.x + bloco.w / 2
    );

    moto.y = bloco.y + 82;
    moto.active = true;
    moto.fleeing = false;

    moto.emergindo = true;
    moto.alvoY = bloco.y;

    moto.caindo = false;
    moto.andando = false;
    moto.vy = 0;

    moto.direction = 1;

    motos05.push(moto);

    burst(
        bloco.x + bloco.w / 2,
        bloco.y,
        "#ffe27a"
    );

    criaSound("power");

    say("OLHA O BIGODE AÍ!", 100);
}

// ============================================
// MOVIMENTO DA MOTO
// ============================================

function atualizarMoto051(m) {

    if (!m.active) return;

    // Surge lentamente do bloco

    if (m.emergindo) {

        m.y -= 2.2;

        if (m.y <= m.alvoY) {

            m.y = m.alvoY;
            m.emergindo = false;
            m.andando = true;
        }

        return;
    }

    if (!m.andando) return;

    const oldY = m.y;
    const oldX = m.x;

    // Movimento horizontal

    m.x += m.direction * 1.7;

    // Gravidade

    m.vy = Math.min(m.vy + .45, 12);
    m.y += m.vy;

    // Colisão com plataformas

    for (const p of platforms) {

        const dentro =
            m.x + 12 > p.x &&
            m.x - 12 < p.x + p.w;

        if (!dentro) continue;

        if (
            oldY <= p.y &&
            m.y >= p.y &&
            m.vy >= 0
        ) {

            m.y = p.y;
            m.vy = 0;
        }

        // Vira ao encontrar uma parede

        else if (
            m.y > p.y + 5 &&
            m.y - 24 < p.y + p.h &&
            oldY > p.y + 5
        ) {

            m.x = oldX;
            m.direction *= -1;
        }
    }

    // Limites do mapa

    if (m.x < 35) {

        m.x = 35;
        m.direction = 1;
    }

    if (m.x > WORLD_WIDTH - 35) {

        m.x = WORLD_WIDTH - 35;
        m.direction = -1;
    }

    // Recupera a moto se cair em um buraco

    if (m.y > H + 100) {

        const terreno = platforms
            .filter(p => p.type === "ground")
            .sort((a, b) =>
                Math.abs(a.x + a.w / 2 - m.x) -
                Math.abs(b.x + b.w / 2 - m.x)
            )[0];

        if (terreno) {

            m.x = terreno.x + terreno.w / 2;
            m.y = terreno.y;
            m.vy = 0;
        }
    }
}

// ============================================
// ATUALIZAÇÃO DA JOGABILIDADE
// ============================================

const atualizar051 = update;

update = function (...args) {

    if (!running) return;

    const oldY = player.y;
    const oldVY = player.vy;

    const oldBottom = player.y + player.h;
    const oldLevel = level;
    const oldLives = lives;

    const estavaMontado = montado05;

    // E não monta mais.
    // Serve apenas para desmontar.

    const teclaE = keys.KeyE;

    if (!montado05) {

        keys.KeyE = false;
    }

    atualizar051(...args);

    keys.KeyE = teclaE;

    if (
        !running ||
        oldLevel !== level ||
        oldLives !== lives
    ) return;

    // Pequeno intervalo para não remontar
    // imediatamente após desmontar

    if (estavaMontado && !montado05) {

        ultimaMontaria051 = frame;
    }

    // Detecta pancada por baixo do bloco

    for (const bloco of blocosMoto051) {

        if (bloco.bounce > 0) {

            bloco.bounce--;
        }

        if (bloco.used) continue;

        const base = bloco.y + bloco.h;

        const alinhado =
            player.x + player.w > bloco.x &&
            player.x < bloco.x + bloco.w;

        const bateu =
            oldVY < 0 &&
            oldY >= base - 4 &&
            player.y <= base + 5 &&
            alinhado;

        if (bateu) {

            player.y = base;
            player.vy = 0;

            liberarMoto051(bloco);
        }
    }

    // Atualiza as motos liberadas

    motos05.forEach(atualizarMoto051);

    // Monta automaticamente ao cair sobre a moto

    if (
        !montado05 &&
        frame - ultimaMontaria051 > 45
    ) {

        for (const m of motos05) {

            if (!m.active || m.emergindo) continue;

            const banco = m.y - 37;

            const centro =
                player.x + player.w / 2;

            const perto =
                Math.abs(centro - m.x) < 30;

            const descendo =
                oldVY > 0 || player.vy > 0;

            const cruzouBanco =
                oldBottom <= banco + 10 &&
                player.y + player.h >= banco;

            if (
                perto &&
                descendo &&
                cruzouBanco
            ) {

                player.y = m.y - player.h;
                player.vy = 0;

                montarMoto05(m);

                m.andando = false;

                ultimaMontaria051 = frame;

                break;
            }
        }
    }
};

// ============================================
// DESMONTAGEM E RECUPERAÇÃO
// ============================================

const desmontar051 = desmontarMoto05;

desmontarMoto05 = function (fugindo = false) {

    const moto = motoAtual05;

    desmontar051(fugindo);

    ultimaMontaria051 = frame;

    if (moto) {

        moto.emergindo = false;
        moto.andando = !fugindo;
        moto.vy = 0;
    }
};

// ============================================
// DESENHO LIMPO DO CENÁRIO
// ============================================

drawBackground = function (...args) {

    fundoOriginal05(...args);

    ctx.save();
    ctx.translate(-camera, 0);

    npcs05.forEach(desenharNPC05);

    desenharCachorro05();

    for (const m of motos05) {

        if (!m.active) continue;

        if (
            m.x < camera - 100 ||
            m.x > camera + W + 100
        ) continue;

        ctx.save();

        // Faz a moto surgir de dentro do bloco

        if (m.emergindo) {

            ctx.beginPath();

            ctx.rect(
                m.x - 50,
                m.alvoY - 100,
                100,
                100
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
    }

    desenharFala05();

    ctx.restore();
};

// Atualiza o texto do botão de celular

if (typeof controles05 !== "undefined" &&
    controles05) {

    controles05.querySelectorAll("button")
        .forEach(botao => {

            if (botao.textContent === "MOTO / E") {

                botao.textContent = "DESMONTAR";
            }
        });
}

console.log(
    "SUPER CRIA 0.5.1 — BIGODE SURPRESA!"
);
