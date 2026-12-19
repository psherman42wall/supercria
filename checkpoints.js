
// ============================================
// SUPER CRIA 0.8.4
// TA SALVO, CRIA!
// ============================================

let bandeiras084 = [];
let checkpoint084 = null;
let faseCheckpoint084 = null;

const CHAVE_CHECKPOINT084 =
    "super_cria_checkpoint_v1";

// ============================================
// CRIAR CHECKPOINTS
// ============================================

function criarCheckpoints084() {

    bandeiras084 = [];
    checkpoint084 = null;

    faseCheckpoint084 = faseAtual083();

    const posicoes = [
        WORLD_WIDTH * .25,
        WORLD_WIDTH * .50,
        WORLD_WIDTH * .75
    ];

    const superficies = platforms.filter(p =>

        p.w >= 100 &&
        p.y >= 280 &&
        p.type !== "box" &&
        p.type !== "pipe"
    );

    posicoes.forEach((alvo, i) => {

        let melhor = null;
        let distancia = Infinity;

        superficies.forEach(p => {

            const x = Math.max(
                p.x + 35,
                Math.min(
                    alvo,
                    p.x + p.w - 35
                )
            );

            // Evita plataformas sem espaço
            // suficiente acima da bandeira.

            const bloqueado = platforms.some(q =>

                q !== p &&
                x + 25 > q.x &&
                x - 25 < q.x + q.w &&
                p.y - 90 < q.y + q.h &&
                p.y > q.y
            );

            if (bloqueado) return;

            const d = Math.abs(x - alvo);

            if (d < distancia) {

                distancia = d;

                melhor = {
                    id: i + 1,
                    x,
                    y: p.y,
                    ativo: false,
                    animacao: 0
                };
            }
        });

        if (
            melhor &&
            !bandeiras084.some(b =>
                Math.abs(b.x - melhor.x) < 180
            )
        ) {

            bandeiras084.push(melhor);
        }
    });
}

// ============================================
// SALVAR CHECKPOINT
// ============================================

function gravarCheckpoint084() {

    if (
        modoTeste083 ||
        !partidaAtiva083 ||
        !checkpoint084
    ) return;

    try {

        const dados = {

            fase: faseAtual083(),

            id: checkpoint084.id,

            x: checkpoint084.x,

            y: checkpoint084.y,

            coletados: items.map((item, i) =>

                item.collected ? i : -1

            ).filter(i => i >= 0),

            moedas: coins,

            vidas: lives
        };

        localStorage.setItem(

            CHAVE_CHECKPOINT084,

            JSON.stringify(dados)
        );

    } catch (erro) {

        console.warn(
            "Erro ao salvar checkpoint",
            erro
        );
    }
}

function apagarCheckpoint084() {

    try {

        localStorage.removeItem(
            CHAVE_CHECKPOINT084
        );

    } catch (erro) {

        console.warn(erro);
    }
}

// ============================================
// ATIVAR CHECKPOINT
// ============================================

function ativarCheckpoint084(bandeira) {

    if (bandeira.ativo) return;

    bandeiras084.forEach(b => {

        b.ativo = b.x <= bandeira.x;
    });

    bandeira.animacao = 100;

    checkpoint084 = bandeira;

    criaSound("coin");

    say(
        "TA SALVO, CRIA!",
        150
    );

    if (typeof burst === "function") {

        burst(
            bandeira.x,
            bandeira.y - 65,
            "#f3cf65",
            12
        );
    }

    if (!modoTeste083) {

        salvarAventura083();

        gravarCheckpoint084();
    }
}

// ============================================
// DESENHAR BANDEIRA CARIOCA
// ============================================

function desenharBandeira084(b) {

    const x = b.x;
    const y = b.y;

    const vento = Math.sin(
        frame / 10 + b.id
    ) * 2;

    // Base

    rect(
        x - 9,
        y - 5,
        23,
        5,
        "#62686a"
    );

    // Mastro

    rect(
        x,
        y - 82,
        4,
        82,
        "#566268"
    );

    rect(
        x + 1,
        y - 82,
        1,
        82,
        "#c7d2d1"
    );

    circle(
        x + 2,
        y - 84,
        4,
        b.ativo
            ? "#f1cc63"
            : "#9da9a9"
    );

    // Bandeira inspirada nas cores do Rio

    ctx.save();

    ctx.translate(
        x + 4,
        y - 79
    );

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.lineTo(37, vento);

    ctx.lineTo(37, 25 + vento);

    ctx.lineTo(0, 25);

    ctx.closePath();

    ctx.fillStyle = b.ativo

        ? "#f4f0e5"

        : "#a5afaf";

    ctx.fill();

    ctx.clip();

    ctx.strokeStyle = b.ativo

        ? "#4c9aca"

        : "#758589";

    ctx.lineWidth = 6;

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.lineTo(37, 25 + vento);

    ctx.moveTo(37, vento);

    ctx.lineTo(0, 25);

    ctx.stroke();

    circle(
        18,
        12,
        5,
        b.ativo
            ? "#ba4a43"
            : "#7b8587"
    );

    ctx.restore();

    // Pequena luz indicando salvamento

    if (b.ativo) {

        circle(
            x + 2,
            y - 84,
            2,
            "#fff0a1"
        );
    }

    // Animacao de ativacao

    if (b.animacao > 0) {

        ctx.save();

        ctx.globalAlpha = Math.min(
            1,
            b.animacao / 30
        );

        for (let i = 0; i < 6; i++) {

            const angulo =
                i * Math.PI / 3 +
                frame / 25;

            const raio =
                15 + (100 - b.animacao) * .4;

            rect(

                x + 18 +
                Math.cos(angulo) * raio,

                y - 65 +
                Math.sin(angulo) * raio,

                4,
                4,
                "#f5d474"
            );
        }

        ctx.restore();
    }
}

// ============================================
// INTEGRACAO COM AS FASES
// ============================================

const carregarAnterior084 = loadLevel;

loadLevel = function (...args) {

    checkpoint084 = null;

    carregarAnterior084(...args);

    criarCheckpoints084();
};

// ============================================
// RETORNAR AO CHECKPOINT
// ============================================

const resetAnterior084 = resetPlayer;

resetPlayer = function (...args) {

    resetAnterior084(...args);

    if (
        !checkpoint084 ||
        faseCheckpoint084 !== faseAtual083()
    ) return;

    player.x = checkpoint084.x + 8;

    player.y =
        checkpoint084.y - player.h - 2;

    player.vx = 0;

    player.vy = 0;

    player.invincible = 120;

    camera = Math.max(

        0,

        Math.min(
            WORLD_WIDTH - W,
            player.x - W * .35
        )
    );
};

// ============================================
// DETECTAR PASSAGEM PELA BANDEIRA
// ============================================

const atualizarAnterior084 = update;

update = function (...args) {

    if (!running) return;

    atualizarAnterior084(...args);

    if (!running) return;

    const fase = faseAtual083();

    if (fase !== faseCheckpoint084) {

        criarCheckpoints084();

        if (!modoTeste083) {

            apagarCheckpoint084();
        }
    }

    bandeiras084.forEach(b => {

        if (b.animacao > 0) {

            b.animacao--;
        }

        const pertoX = Math.abs(

            player.x + player.w / 2 - b.x

        ) < 32;

        const pertoY = Math.abs(

            player.y + player.h - b.y

        ) < 65;

        if (
            pertoX &&
            pertoY &&
            !b.ativo
        ) {

            ativarCheckpoint084(b);
        }
    });
};

// ============================================
// INTEGRACAO COM O DESENHO
// ============================================

const desenharAnterior084 = draw;

draw = function (...args) {

    desenharAnterior084(...args);

    if (!running) return;

    ctx.save();

    ctx.translate(-camera, 0);

    bandeiras084.forEach(b => {

        desenharBandeira084(b);
    });

    ctx.restore();
};

// ============================================
// ATUALIZAR SALVAMENTO AUTOMATICO
// ============================================

const salvarAnterior084 =
    salvarAventura083;

salvarAventura083 = function (...args) {

    const resultado =
        salvarAnterior084(...args);

    if (
        resultado &&
        !modoTeste083
    ) {

        if (checkpoint084) {

            gravarCheckpoint084();

        } else {

            apagarCheckpoint084();
        }
    }

    return resultado;
};

// ============================================
// CONTINUAR PARTIDA SALVA
// ============================================

const continuarAnterior084 =
    continuarAventura083;

continuarAventura083 = function (...args) {

    let salvo = null;

    try {

        salvo = JSON.parse(

            localStorage.getItem(
                CHAVE_CHECKPOINT084
            )
        );

    } catch (erro) {

        console.warn(erro);
    }

    continuarAnterior084(...args);

    if (
        !running ||
        !salvo ||
        salvo.fase !== faseAtual083()
    ) return;

    const b = bandeiras084.find(b =>

        b.id === salvo.id &&
        Math.abs(b.x - salvo.x) < 5 &&
        Math.abs(b.y - salvo.y) < 5
    );

    if (!b) return;

    checkpoint084 = b;

    bandeiras084.forEach(bandeira => {

        bandeira.ativo =
            bandeira.x <= b.x;
    });

    // Restaura os itens coletados

    if (Array.isArray(salvo.coletados)) {

        salvo.coletados.forEach(i => {

            if (items[i]) {

                items[i].collected = true;
            }
        });
    }

    resetPlayer();

    updateHUD();

    say(
        "BORA CONTINUAR, CRIA!",
        180
    );
};

// ============================================
// NOVA PARTIDA
// ============================================

const iniciarAnterior084 = startGame;

startGame = function (...args) {

    checkpoint084 = null;

    if (
        !restaurando083 &&
        !modoTeste083
    ) {

        apagarCheckpoint084();
    }

    iniciarAnterior084(...args);
};

// ============================================
// FINAL DA AVENTURA
// ============================================

const finalizarAnterior084 = finishGame;

finishGame = function (...args) {

    if (!modoTeste083) {

        apagarCheckpoint084();
    }

    checkpoint084 = null;

    finalizarAnterior084(...args);
};

// ============================================
// INICIALIZACAO
// ============================================

criarCheckpoints084();

console.log(
    "SUPER CRIA 0.8.4 - CHECKPOINTS!"
);
