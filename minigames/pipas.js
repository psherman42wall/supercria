// ============================================
// SUPER CRIA 0.11.2
// MINIGAME - FESTIVAL DE PIPAS
// ============================================

const CHAVE_PIPAS011 = "super_cria_pipas_v1";

let festival011 = {
    ativo: false,
    estado: "inicio",
    y: 250,
    vy: 0,
    x: 180,
    pontos: 0,
    moedas: 0,
    tempo: 0,
    velocidade: 3.5,
    obstaculos: [],
    moedasMapa: [],
    particulas: [],
    contador: 0,
    distancia: 0,
    recorde: 0,
    creditado: false,
    saldoInicial: 0,
    ultimoSalto: -100,
    manilha: null,
    novoRecorde: false
};

// ============================================
// RECORDE LOCAL
// ============================================

function carregarRecordePipas011() {

    try {

        const valor = Number(
            localStorage.getItem(CHAVE_PIPAS011)
        );

        return Number.isFinite(valor)
            ? Math.max(0, valor)
            : 0;

    } catch (erro) {

        return 0;
    }
}

function salvarRecordePipas011() {

    if (modoTeste083) return;

    try {

        localStorage.setItem(
            CHAVE_PIPAS011,
            festival011.recorde
        );

    } catch (erro) {

        console.warn("Recorde nao salvo.");
    }
}

// ============================================
// ABRIR FESTIVAL
// ============================================

function abrirFestival011(manilha) {

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    festival011.ativo = true;
    festival011.estado = "inicio";

    festival011.y = H / 2;
    festival011.vy = 0;

    festival011.pontos = 0;
    festival011.moedas = 0;
    festival011.tempo = 0;
    festival011.velocidade = 3.5;

    festival011.obstaculos = [];
    festival011.moedasMapa = [];
    festival011.particulas = [];

    festival011.contador = 0;
    festival011.distancia = 0;
    festival011.creditado = false;

    festival011.saldoInicial = coins;
    festival011.recorde = carregarRecordePipas011();
    festival011.ultimoSalto = -100;
    festival011.novoRecorde = false;

    festival011.manilha = manilha;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="subtitle">
            ★ MUNDO SECRETO 01 ★
        </div>

        <div style="font-size:65px">🪁</div>

        <h1 style="font-size:36px">
            FESTIVAL DE PIPAS
        </h1>

        <p>
            Bem-vindo ao Festival de Pipas, cria!
        </p>

        <p>
            Desvie dos obstaculos e acumule moedas.
        </p>

        <p>
            ❤️ Uma vida<br>
            ♾️ Percurso infinito<br>
            🏆 Recorde: ${festival011.recorde} pontos
        </p>

        <p>
            ESPACO OU TOQUE PARA SUBIR
        </p>

        <button onclick="iniciarFestival011()">
            PARTIU, CRIA!
        </button>
    `;
}

// ============================================
// INICIAR PARTIDA
// ============================================

function iniciarFestival011() {

    if (!festival011.ativo) return;

    festival011.estado = "jogando";

    document.getElementById("menu")
        .style.display = "none";

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    criarObstaculoPipas011(W + 160);

    festival011.vy = -4;

    criaSound("select");
}

// ============================================
// CONTROLE DA PIPA
// ============================================

function subirPipa011() {

    const f = festival011;

    if (!f.ativo || f.estado !== "jogando") {
        return;
    }

    if (f.tempo - f.ultimoSalto < 5) return;

    f.ultimoSalto = f.tempo;

    f.vy = -7.5;

    criaSound("jump");

    for (let i = 0; i < 4; i++) {

        f.particulas.push({
            x: f.x - 20,
            y: f.y + 10,
            vx: -Math.random() * 3,
            vy: Math.random() * 2,
            vida: 20,
            cor: "#ffffff"
        });
    }
}

// ============================================
// OBSTACULOS E MOEDAS
// ============================================

function criarObstaculoPipas011(x) {

    const f = festival011;

    const abertura = Math.max(
        145,
        225 - Math.floor(f.tempo / 600) * 8
    );

    const margem = 65;

    const minimo = margem + abertura / 2;
    const maximo = H - margem - abertura / 2;

    const centro = minimo +
        Math.random() * (maximo - minimo);

    const obstaculo = {
        x: x,
        w: 70,
        cima: centro - abertura / 2,
        baixo: centro + abertura / 2,
        passou: false
    };

    f.obstaculos.push(obstaculo);

    // Moedas dentro da passagem

    for (let i = 0; i < 3; i++) {

        const especial = Math.random() < .12;

        f.moedasMapa.push({
            x: x + 12 + i * 28,
            y: centro,
            r: especial ? 12 : 9,
            valor: especial ? 5 : 1,
            especial: especial,
            coletada: false
        });
    }
}

// ============================================
// COLISAO
// ============================================

function colidiuPipa011(o) {

    const f = festival011;

    const esquerda = f.x - 15;
    const direita = f.x + 15;

    const topo = f.y - 19;
    const fundo = f.y + 19;

    const horizontal =
        direita > o.x &&
        esquerda < o.x + o.w;

    if (!horizontal) return false;

    return topo < o.cima ||
           fundo > o.baixo;
}

// ============================================
// ATUALIZACAO DO MINIGAME
// ============================================

function atualizarFestival011() {

    const f = festival011;

    if (f.estado !== "jogando") return;

    f.tempo++;

    // Dificuldade progressiva

    f.velocidade = Math.min(
        9,
        3.5 + f.tempo / 2200
    );

    f.distancia += f.velocidade;

    // Gravidade da pipa

    f.vy = Math.min(f.vy + .36, 11);
    f.y += f.vy;

    // Limites da tela

    if (f.y < 25 || f.y > H - 25) {

        terminarFestival011();
        return;
    }

    // Geracao infinita

    const ultimo =
        f.obstaculos[f.obstaculos.length - 1];

    const espacamento = Math.max(
        240,
        340 - f.tempo / 150
    );

    if (
        !ultimo ||
        ultimo.x < W - espacamento
    ) {

        criarObstaculoPipas011(W + 50);
    }

    // Movimento dos obstaculos

    for (const o of f.obstaculos) {

        o.x -= f.velocidade;

        if (colidiuPipa011(o)) {

            terminarFestival011();
            return;
        }

        if (!o.passou && o.x + o.w < f.x) {

            o.passou = true;

            f.pontos += 10;
            f.contador++;

            // Bonus a cada dez passagens

            if (f.contador % 10 === 0) {

                f.pontos += 100;
                f.moedas += 10;

                criaSound("power");
            }
        }
    }

    f.obstaculos = f.obstaculos.filter(
        o => o.x + o.w > -100
    );

    // Coleta das moedas

    for (const m of f.moedasMapa) {

        m.x -= f.velocidade;

        if (m.coletada) continue;

        const distancia = Math.hypot(
            f.x - m.x,
            f.y - m.y
        );

        if (distancia < m.r + 18) {

            m.coletada = true;

            f.moedas += m.valor;
            f.pontos += m.especial ? 25 : 5;

            criaSound("coin");

            for (let i = 0; i < 8; i++) {

                f.particulas.push({
                    x: m.x,
                    y: m.y,
                    vx: (Math.random() - .5) * 5,
                    vy: -Math.random() * 4,
                    vida: 25,
                    cor: "#ffdf45"
                });
            }
        }
    }

    f.moedasMapa = f.moedasMapa.filter(
        m => !m.coletada && m.x > -30
    );

    // Particulas

    for (const p of f.particulas) {

        p.x += p.vx;
        p.y += p.vy;
        p.vida--;
    }

    f.particulas = f.particulas.filter(
        p => p.vida > 0
    );
}

// ============================================
// CENARIO DO FESTIVAL
// ============================================

function fundoFestival011() {

    const f = festival011;

    const ceu = ctx.createLinearGradient(
        0, 0, 0, H
    );

    ceu.addColorStop(0, "#60b4de");
    ceu.addColorStop(.6, "#b6dce2");
    ceu.addColorStop(1, "#f3e4b8");

    ctx.fillStyle = ceu;
    ctx.fillRect(0, 0, W, H);

    // Sol

    circle(W - 150, 105, 55, "#ffe5a055");
    circle(W - 150, 105, 42, "#fff0b0");

    // Nuvens

    for (let i = 0; i < 7; i++) {

        const x = (
            (i * 230 - f.distancia * .10)
            % 1610 + 1610
        ) % 1610 - 160;

        artCloud(
            x,
            80 + i % 3 * 50,
            .8 + i % 3 * .2
        );
    }

    // Montanhas distantes

    for (let i = -1; i < 5; i++) {

        const x = i * 330 -
            f.distancia * .12 % 330;

        artMountain(
            x, H - 70,
            460, 220,
            "#94b0ae"
        );
    }

    // Morros proximos

    for (let i = -1; i < 5; i++) {

        const x = i * 380 -
            f.distancia * .25 % 380;

        artMountain(
            x, H - 15,
            480, 175,
            "#72988a"
        );
    }

    // Cristo ao fundo

    const cx = W * .28;

    rect(cx - 6, H - 220, 12, 42, "#e0e4da");
    rect(cx - 26, H - 217, 52, 7, "#e0e4da");
    rect(cx - 5, H - 230, 10, 12, "#e0e4da");
    rect(cx - 12, H - 178, 24, 9, "#9faea4");

    // Comunidade em movimento

    const deslocamento = f.distancia * .4;
    const inicio = Math.floor(deslocamento / 70);

    for (let i = inicio - 2; i < inicio + 18; i++) {

        const x = i * 70 - deslocamento;

        const altura =
            55 + artRandom(i + 200) * 65;

        artHouse(
            x,
            H - altura,
            65,
            altura,
            i + 200,
            false
        );
    }

    rect(0, H - 12, W, 12, "#526d68");
}

// ============================================
// DESENHO DOS OBSTACULOS
// ============================================

function desenharObstaculosPipas011() {

    for (const o of festival011.obstaculos) {

        // Colunas de nuvens magicas

        rect(o.x, 0, o.w, o.cima, "#829eac");

        rect(
            o.x + 7, 0,
            o.w - 14, o.cima,
            "#b7cdd3"
        );

        rect(
            o.x - 5, o.cima - 16,
            o.w + 10, 16,
            "#d5e3e3"
        );

        rect(
            o.x, o.baixo,
            o.w, H - o.baixo,
            "#829eac"
        );

        rect(
            o.x + 7, o.baixo,
            o.w - 14, H - o.baixo,
            "#b7cdd3"
        );

        rect(
            o.x - 5, o.baixo,
            o.w + 10, 16,
            "#d5e3e3"
        );

        // Detalhes pixelados

        for (let i = 0; i < 4; i++) {

            rect(
                o.x + 12 + i * 12,
                o.cima - 9,
                6, 4,
                "#93aeb8"
            );

            rect(
                o.x + 12 + i * 12,
                o.baixo + 5,
                6, 4,
                "#93aeb8"
            );
        }
    }
}

// ============================================
// DESENHO DAS MOEDAS
// ============================================

function desenharMoedasPipas011() {

    for (const m of festival011.moedasMapa) {

        if (m.coletada) continue;

        const y = m.y +
            Math.sin(festival011.tempo / 12) * 3;

        if (m.especial) {

            circle(m.x, y, 17, "#ffe04d44");
        }

        circle(m.x, y, m.r, "#bc831c");

        circle(
            m.x, y, m.r - 3,
            m.especial ? "#fff2a1" : "#ffdc42"
        );

        text(
            m.especial ? "5" : "1",
            m.x - 4,
            y + 5,
            13,
            "#946519"
        );
    }
}

// ============================================
// DESENHO DA PIPA
// ============================================

function desenharPipaFestival011() {

    const f = festival011;

    ctx.save();

    ctx.translate(f.x, f.y);

    ctx.rotate(
        Math.max(-.35, Math.min(.6, f.vy * .045))
    );

    // Rabiola animada

    ctx.strokeStyle = "#f8edcc";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, 28);

    for (let i = 1; i <= 7; i++) {

        ctx.lineTo(
            -i * 7 +
                Math.sin(f.tempo / 8 + i) * 5,
            28 + i * 5
        );
    }

    ctx.stroke();

    for (let i = 1; i <= 5; i++) {

        const x = -i * 9 +
            Math.sin(f.tempo / 8 + i) * 5;

        const y = 28 + i * 7;

        artPolygon([
            [x - 5, y - 3],
            [x + 5, y + 3],
            [x + 5, y - 3],
            [x - 5, y + 3]
        ], i % 2 ? "#e94f50" : "#f6d34b");
    }

    // Contorno

    artPolygon([
        [0, -32],
        [28, 0],
        [0, 34],
        [-28, 0]
    ], "#364852");

    // Quatro partes coloridas

    artPolygon([
        [0, -28],
        [-24, 0],
        [0, 0]
    ], "#ffcf45");

    artPolygon([
        [0, -28],
        [24, 0],
        [0, 0]
    ], "#e44c4c");

    artPolygon([
        [-24, 0],
        [0, 30],
        [0, 0]
    ], "#e44c4c");

    artPolygon([
        [24, 0],
        [0, 30],
        [0, 0]
    ], "#4d9ed0");

    // Varetas

    rect(-1, -28, 2, 58, "#fff2ce");
    rect(-24, -1, 48, 2, "#fff2ce");

    ctx.restore();
}

// ============================================
// HUD EXCLUSIVO
// ============================================

function hudFestival011() {

    const f = festival011;

    rect(0, 0, W, 48, "#172e3a");

    text(
        `PONTOS: ${f.pontos}`,
        20, 31, 19, "#ffe05b"
    );

    text(
        `R$ ${f.moedas}`,
        W * .36, 31, 19, "#ffe05b"
    );

    text(
        "♥ 1",
        W * .56, 31, 20, "#f27070"
    );

    text(
        `REC: ${Math.max(f.recorde, f.pontos)}`,
        W * .73, 31, 18, "#ffffff"
    );

    rect(W / 2 - 170, H - 36, 340, 27, "#172e3add");

    text(
        "ESPACO OU TOQUE PARA SUBIR",
        W / 2 - 153,
        H - 17,
        14,
        "#ffffff"
    );
}

// ============================================
// DESENHO COMPLETO
// ============================================

function desenharFestival011() {

    ctx.save();

    fundoFestival011();

    desenharObstaculosPipas011();
    desenharMoedasPipas011();
    desenharPipaFestival011();

    for (const p of festival011.particulas) {

        rect(p.x, p.y, 4, 4, p.cor);
    }

    hudFestival011();

    ctx.restore();
}

// ============================================
// GAME OVER
// ============================================

function terminarFestival011() {

    const f = festival011;

    if (f.estado !== "jogando") return;

    f.estado = "resultado";

    criaSound("damage");

    // Verifica novo recorde

    if (f.pontos > f.recorde) {

        f.recorde = f.pontos;
        f.novoRecorde = true;

        salvarRecordePipas011();
    }

    // Credita moedas apenas uma vez

    if (!f.creditado) {

        coins += f.moedas;
        f.creditado = true;

        // Uma tentativa por passagem na fase
        manilhaUsada011 = true;

        // Bonus de vida por moedas

        while (coins >= nextExtraLife) {

            lives++;
            nextExtraLife += 100;
        }

        updateHUD();

        if (!modoTeste083) {

            salvarAventura083();
        }
    }

    mostrarResultadoPipas011();
}

// ============================================
// TELA DE RESULTADOS
// ============================================

function mostrarResultadoPipas011() {

    const f = festival011;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            FESTIVAL DE PIPAS
        </div>

        <h1 style="font-size:34px">
            FIM DE JOGO!
        </h1>

        <div style="
            font-size:40px;
            color:#ffda42;
            font-weight:bold;
        ">
            ${f.pontos} PTS
        </div>

        <p style="color:#ffda42">
            ${f.novoRecorde
                ? "🏆 NOVO RECORDE!"
                : "Recorde: " + f.recorde}
        </p>

        <div style="
            background:#142c38;
            padding:15px;
            border:2px solid #557381;
            border-radius:8px;
        ">

            <p>
                Obstaculos superados: ${f.contador}
            </p>

            <p>
                Saldo anterior: R$ ${f.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas conquistadas: + R$ ${f.moedas}
            </p>

            <h2 style="color:#ffda42">
                TOTAL: R$ ${coins}
            </h2>

            <p>
                Vidas da aventura: ❤️ ${lives}
            </p>

            ${modoTeste083
                ? "<small>MODO TESTE - SEM SALVAMENTO</small>"
                : ""}

        </div>

        <button onclick="sairFestival011()">
            VOLTAR A AVENTURA
        </button>
    `;
}

// ============================================
// RETORNO ANIMADO
// ============================================

function sairFestival011() {

    if (!festival011.ativo) return;

    festival011.ativo = false;
    festival011.estado = "inicio";

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    // Reutiliza a animacao de saida
    voltarSegredo011();
}

// ============================================
// CONTROLES DE TECLADO
// ============================================

window.addEventListener("keydown", e => {

    if (!festival011.ativo) return;

    const controles = [
        "Space",
        "ArrowUp",
        "KeyW"
    ];

    if (
        controles.includes(e.code) &&
        festival011.estado === "jogando"
    ) {

        e.preventDefault();
        e.stopImmediatePropagation();

        if (!e.repeat) {

            subirPipa011();
        }
    }

}, true);

// ============================================
// CONTROLE POR TOQUE
// ============================================

canvas.addEventListener("pointerdown", e => {

    if (
        festival011.ativo &&
        festival011.estado === "jogando"
    ) {

        e.preventDefault();

        subirPipa011();
    }
});

// Botao de pulo do celular

document.querySelectorAll(
    '[data-key="Space"]'
).forEach(botao => {

    botao.addEventListener("pointerdown", () => {

        if (festival011.ativo) {

            subirPipa011();
        }
    });
});

// ============================================
// INTEGRACAO COM A MANILHA
// ============================================

// Mantem a animacao de entrada.
// Quando ela terminar, abre o minigame.

const desenharAntesFestival011 = draw;

draw = function (...args) {

    if (festival011.ativo) {

        desenharFestival011();

        return;
    }

    const transicaoAnterior =
        transicaoManilha011;

    desenharAntesFestival011(...args);

    if (
        transicaoAnterior &&
        transicaoAnterior.tipo === "entrada" &&
        !transicaoManilha011
    ) {

        abrirFestival011(
            transicaoAnterior.manilha
        );
    }
};

// Fisica independente da aventura

const atualizarAntesFestival011 = update;

update = function (...args) {

    if (festival011.ativo) {

        atualizarFestival011();

        return;
    }

    atualizarAntesFestival011(...args);
};

console.log(
    "SUPER CRIA 0.11.2 - FESTIVAL DE PIPAS"
);