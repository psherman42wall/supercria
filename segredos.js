
// ============================================
// SUPER CRIA 0.12.0
// ENTRADAS SECRETAS TEMATICAS
// ============================================

let manilhas011 = [];
let manilhaUsada011 = false;
let teclaManilha011 = false;

let transicaoManilha011 = null;
let entradaAtual012 = null;
let retornoSegredo012 = null;

// ============================================
// CONFIGURACOES DAS FASES
// ============================================

const configuracaoSegredos011 = {
    1: {
        nome: "Festival de Pipas",
        posicoes: [850, 2400, 4100],
        secreta: 1
    },
    2: {
        nome: "Na Regua",
        posicoes: [650, 2300, 4050],
        secreta: 2
    },
    3: {
        nome: "BRT Carioca",
        posicoes: [350, 2450, 4200],
        secreta: 0
    },
    4: {
        nome: "Rei das Ondas",
        posicoes: [350, 1800, 4100],
        secreta: 1
    },
    5: {
        nome: "Craque do Rio",
        posicoes: [650, 2400, 4200],
        secreta: 2
    }
};

const temasSegredos012 = {
    1: {
        tipo: "manilha",
        largura: 76,
        altura: 82,
        comando: "EXPLORAR MANILHA",
        vazio: "NAO TEM NADA AQUI!"
    },
    2: {
        tipo: "barbearia",
        largura: 112,
        altura: 132,
        comando: "ENTRAR NA BARBEARIA",
        vazio: "BARBEARIA FECHADA!"
    },
    3: {
        tipo: "brt",
        largura: 180,
        altura: 115,
        comando: "EMBARCAR NO BRT",
        vazio: "SEM ONIBUS NO MOMENTO!"
    },
    4: {
        tipo: "surf",
        largura: 160,
        altura: 115,
        comando: "ALUGAR PRANCHA",
        vazio: "PRANCHAS INDISPONIVEIS!"
    },
    5: {
        tipo: "estadio",
        largura: 140,
        altura: 130,
        comando: "ENTRAR EM CAMPO",
        vazio: "ACESSO FECHADO!"
    }
};

// ============================================
// CRIACAO DAS ENTRADAS
// ============================================

function criarManilhas011() {

    manilhas011 = [];
    manilhaUsada011 = false;
    teclaManilha011 = false;

    transicaoManilha011 = null;
    entradaAtual012 = null;
    retornoSegredo012 = null;

    const fase =
    typeof faseMaracana010 !== "undefined" &&
    faseMaracana010
        ? 5
        : faseAtual083();

    const config = configuracaoSegredos011[fase];

    const tema = temasSegredos012[fase];

    if (!config || !tema) return;

    // Remove as entradas fisicas antigas.

    platforms = platforms.filter(p =>
        p.type !== "pipe" &&
        p.type !== "manilha011"
    );

    pipes = [];

    const superficies = platforms.filter(p =>
        p.type === "ground" &&
        p.w >= tema.largura + 40
    );

    config.posicoes.forEach((alvo, indice) => {

        let melhor = null;
        let melhorNota = Infinity;

        for (const chao of superficies) {

            for (
                let x = chao.x + 20;
                x + tema.largura + 20 <= chao.x + chao.w;
                x += 20
            ) {

                const candidata = {
                    x: x,
                    y: chao.y - tema.altura,
                    w: tema.largura,
                    h: tema.altura,
                    chao: chao.y
                };

                // Evita entradas muito proximas.

                const pertoDeOutra = manilhas011.some(
                    m => Math.abs(m.x - x) < 450
                );

                if (pertoDeOutra) continue;

                // Area aproximada de circulacao
                // do personagem.

                const acesso = {
                    x: x - 45,
                    y: chao.y - 60,
                    w: tema.largura + 90,
                    h: 58
                };

                const bloqueios = platforms.filter(p =>
                    p !== chao &&
                    p.type !== "ground" &&
                    p.type !== "veiculo08" &&
                    overlap(acesso, p)
                ).length;

                // Prioriza locais acessiveis,
                // sem exigir espaco para pular.

                const nota =
                    Math.abs(x - alvo) +
                    bloqueios * 900;

                if (nota < melhorNota) {

                    melhorNota = nota;
                    melhor = candidata;
                }
            }
        }

        if (!melhor) return;

        manilhas011.push({
            ...melhor,
            type: "manilha011",
            tema: tema.tipo,
            comando: tema.comando,
            vazio: tema.vazio,
            secreta: indice === config.secreta,
            fase: fase
        });

        // IMPORTANTE:
        // Nao adicionamos a entrada em platforms.
        // Ela nao possui colisao fisica.
    });
}

// ============================================
// TEXTO CENTRALIZADO
// ============================================

function textoEntrada012(
    valor, x, y, tamanho, cor
) {

    ctx.save();

    ctx.textAlign = "center";

    ctx.font =
        "bold " + tamanho + "px monospace";

    ctx.fillStyle = cor;

    ctx.fillText(valor, x, y);

    ctx.restore();
}

// ============================================
// COMUNIDADE - MANILHA
// ============================================

function desenharManilha012(p) {

    const { x, y, w, h } = p;

    rect(x + 5, y + 10, w - 10, h - 10, "#626d70");

    rect(x + 10, y + 12, 12, h - 12, "#b6bdb8");

    rect(x + 22, y + 12, 30, h - 12, "#959e99");

    rect(x + 52, y + 12, 10, h - 12, "#727c79");

    for (let i = 0; i < 35; i++) {

        rect(
            x + 10 + artRandom(i + x) * 55,
            y + 20 + artRandom(i + 80) * 55,
            2, 2,
            "#ffffff22"
        );
    }

    rect(x - 4, y, w + 8, 18, "#c2c9c3");

    rect(x - 4, y + 14, w + 8, 4, "#687370");

    rect(x + 6, y + 4, w - 12, 9, "#293638");

    rect(x + 5, y + 48, w - 10, 5, "#646e6b");
}

// ============================================
// BARBEARIA - PORTA TEMATICA
// ============================================

function desenharBarbearia012(p) {

    const { x, y, w, h } = p;

    // Fachada.

    rect(x, y, w, h, "#d5b88d");

    rect(x, y, 7, h, "#a98b65");

    rect(x + w - 7, y, 7, h, "#a98b65");

    // Letreiro.

    rect(x - 5, y, w + 10, 27, "#263c49");

    textoEntrada012(
        "BARBEARIA",
        x + w / 2,
        y + 18,
        13,
        "#ffffff"
    );

    // Porta.

    rect(x + 27, y + 40, 61, h - 40, "#6f513b");

    rect(x + 33, y + 46, 49, 47, "#456575");

    rect(x + 38, y + 51, 10, 32, "#88a7b0");

    rect(x + 75, y + 100, 6, 6, "#e8c453");

    // Poste tradicional da barbearia.

    rect(x + 8, y + 39, 14, 58, "#dce3e2");

    for (let i = 0; i < 6; i++) {

        rect(
            x + 8,
            y + 40 + i * 9,
            14, 6,
            i % 2 ? "#3678b0" : "#c84945"
        );
    }

    rect(x + 6, y + 35, 18, 6, "#73858b");

    rect(x + 6, y + 97, 18, 6, "#73858b");

    rect(x, y + h - 5, w, 5, "#8a8174");
}

// ============================================
// AVENIDA BRASIL - ESTACAO BRT
// ============================================

function desenharEstacaoBRT012(p) {

    const { x, y, w, h } = p;

    // Estrutura da estacao.

    rect(x, y + 15, w, h - 15, "#a9b8bc");

    rect(x + 5, y + 35, w - 10, 55, "#4e768b");

    // Vidros.

    for (let i = 0; i < 4; i++) {

        rect(
            x + 12 + i * 40,
            y + 40,
            32, 45,
            "#80a9bc"
        );

        rect(
            x + 16 + i * 40,
            y + 44,
            5, 28,
            "#b5d2dc"
        );
    }

    // Cobertura.

    rect(x - 8, y, w + 16, 16, "#d9e1e2");

    rect(x - 8, y + 16, w + 16, 6, "#2879ad");

    // Letreiro.

    rect(x + 45, y + 5, 90, 25, "#246c9a");

    textoEntrada012(
        "BRT",
        x + w / 2,
        y + 24,
        19,
        "#ffffff"
    );

    // Portas.

    rect(x + 65, y + 36, 50, h - 36, "#334e60");

    rect(x + 69, y + 40, 19, h - 44, "#7397aa");

    rect(x + 92, y + 40, 19, h - 44, "#7397aa");

    // Base.

    rect(x - 5, y + h - 8, w + 10, 8, "#68787e");
}

// ============================================
// COPACABANA - BARRACA DE SURF
// ============================================

function desenharBarracaSurf012(p) {

    const { x, y, w, h } = p;

    // Estrutura de madeira.

    rect(x + 7, y + 20, w - 14, h - 20, "#bd905b");

    for (let i = 0; i < 8; i++) {

        rect(
            x + 9 + i * 18,
            y + 22,
            2, h - 22,
            "#987044"
        );
    }

    // Telhado.

    rect(x - 7, y, w + 14, 20, "#e6c58c");

    rect(x - 7, y + 15, w + 14, 7, "#9d764a");

    // Balcao.

    rect(x + 12, y + 35, 92, 48, "#594b39");

    rect(x + 7, y + 80, 105, 10, "#e3b77c");

    // Letreiro.

    rect(x + 5, y + 3, w - 10, 23, "#24576d");

    textoEntrada012(
        "SURF SHOP",
        x + w / 2,
        y + 19,
        15,
        "#ffffff"
    );

    // Pranchas coloridas.

    const cores = [
        "#efcc4d",
        "#dc6850",
        "#e9eee6"
    ];

    for (let i = 0; i < 3; i++) {

        ctx.save();

        ctx.translate(
            x + 115 + i * 16,
            y + h - 37
        );

        ctx.rotate(0.10 + i * 0.09);

        ctx.fillStyle = cores[i];

        ctx.beginPath();

        ctx.ellipse(
            0, 0,
            9, 36,
            0, 0, Math.PI * 2
        );

        ctx.fill();

        rect(-2, -29, 4, 58, "#427d91");

        ctx.restore();
    }
}

// ============================================
// MARACANA - TUNEL DO ESTADIO
// ============================================

function desenharTunel012(p) {

    const { x, y, w, h } = p;

    rect(x, y, w, h, "#b6bcb8");

    rect(x + 8, y + 28, w - 16, h - 28, "#858f8e");

    // Interior do tunel.

    rect(x + 20, y + 42, w - 40, h - 42, "#25343d");

    rect(x + 29, y + 50, w - 58, h - 50, "#394c55");

    // Gramado ao fundo.

    rect(
        x + 43,
        y + h - 28,
        w - 86,
        28,
        "#5e9c55"
    );

    // Placa superior.

    rect(x - 4, y, w + 8, 29, "#263c49");

    textoEntrada012(
        "GRAMADO",
        x + w / 2,
        y + 20,
        16,
        "#ffffff"
    );

    // Luzes.

    rect(x + 26, y + 34, 20, 5, "#f5e4a5");

    rect(x + w - 46, y + 34, 20, 5, "#f5e4a5");

    rect(x, y + h - 6, w, 6, "#747d7b");
}

// ============================================
// DESENHAR ENTRADA TEMATICA
// ============================================

function desenharManilha011(p) {

    switch (p.tema) {

        case "barbearia":
            desenharBarbearia012(p);
            break;

        case "brt":
            desenharEstacaoBRT012(p);
            break;

        case "surf":
            desenharBarracaSurf012(p);
            break;

        case "estadio":
            desenharTunel012(p);
            break;

        default:
            desenharManilha012(p);
            break;
    }

    // Indicacao identica em todas as entradas.

    const movimento =
        Math.sin(performance.now() / 220) * 4;

    textoEntrada012(
        "↓",
        p.x + p.w / 2,
        p.y - 12 + movimento,
        25,
        "#ffffff"
    );
}

// ============================================
// DETECCAO POR PROXIMIDADE
// ============================================

function entradaProxima012() {

    const centroX = player.x + player.w / 2;

    const pes = player.y + player.h;

    let melhor = null;
    let distancia = Infinity;

    for (const p of manilhas011) {

        const centroEntrada = p.x + p.w / 2;

        const dx = Math.abs(
            centroX - centroEntrada
        );

        const dentroHorizontal =
            centroX >= p.x - 90 &&
            centroX <= p.x + p.w + 90;

        // Aceita entrada pelo chao ou
        // por plataformas proximas.

        const dentroVertical =
            pes >= p.y - 100 &&
            pes <= p.chao + 40;

        if (
            dentroHorizontal &&
            dentroVertical &&
            dx < distancia
        ) {

            melhor = p;
            distancia = dx;
        }
    }

    return melhor;
}

// ============================================
// INTERACAO
// ============================================

function verificarManilhas011() {

    if (!running) return false;

    entradaAtual012 = entradaProxima012();

    if (!keys.ArrowDown) {

        teclaManilha011 = false;

        return false;
    }

    if (teclaManilha011) return false;

    teclaManilha011 = true;

    const entrada = entradaAtual012;

    if (!entrada) return false;

    if (!entrada.secreta) {

        say(entrada.vazio, 120);

        return false;
    }

    if (manilhaUsada011) {

        say(
            "VOCE JA EXPLOROU ESSE SEGREDO!",
            150
        );

        return false;
    }

    abrirSegredo011(entrada);

    return true;
}

// ============================================
// MENSAGEM DE INTERACAO
// ============================================

function desenharAvisoEntrada012() {

    if (!running) return;

    if (transicaoManilha011) return;

    const p = entradaProxima012();

    if (!p) return;

    const largura = 310;

    const x = Math.max(
        10,
        Math.min(
            W - largura - 10,
            p.x + p.w / 2 - camera - largura / 2
        )
    );

    const y = Math.max(
        65,
        p.y - 55
    );

    ctx.save();

    ctx.globalAlpha = 0.94;

    rect(x, y, largura, 36, "#172e3a");

    ctx.globalAlpha = 1;

    rect(x, y, largura, 3, "#ffda42");

    textoEntrada012(
        "↓ " + p.comando,
        x + largura / 2,
        y + 24,
        16,
        "#ffffff"
    );

    ctx.restore();
}

// ============================================
// INICIAR TRANSICAO
// ============================================

function abrirSegredo011(manilha) {

    if (transicaoManilha011) return;

    // Guarda a posicao real do personagem.
    // Ele voltara exatamente para esse local.

    retornoSegredo012 = {
        x: player.x,
        y: player.y,
        camera: camera,
        vx: player.vx,
        vy: player.vy
    };

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    criaSound("pipe");

    transicaoManilha011 = {
        tipo: "entrada",
        inicio: performance.now(),
        duracao: 1250,
        manilha: manilha,
        xOriginal: player.x,
        yOriginal: player.y,
        cameraOriginal: camera
    };
}

// ============================================
// APRESENTACAO PROVISORIA
// ============================================

function abrirSegredoOriginal011(manilha) {

    const config =
        configuracaoSegredos011[manilha.fase];

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="subtitle">
            SEGREDO DESCOBERTO!
        </div>

        <h1>${config.nome}</h1>

        <p>Minigame em desenvolvimento.</p>

        <button onclick="voltarSegredo011()">
            VOLTAR A AVENTURA
        </button>
    `;
}

// ============================================
// RETORNO ANIMADO
// ============================================

function voltarSegredo011() {

    if (transicaoManilha011) return;

    document.getElementById("menu")
        .style.display = "none";

    const entrada = manilhas011.find(
        m => m.secreta
    );

    if (!entrada) {

        voltarSegredoOriginal011();

        return;
    }

    running = false;

    criaSound("pipe");

    const retorno = retornoSegredo012 || {
        x: player.x,
        y: player.y,
        camera: camera
    };

    transicaoManilha011 = {
        tipo: "saida",
        inicio: performance.now(),
        duracao: 1250,
        manilha: entrada,
        xOriginal: retorno.x,
        yOriginal: retorno.y,
        cameraOriginal: retorno.camera
    };
}

// ============================================
// RESTAURAR A AVENTURA
// ============================================

function voltarSegredoOriginal011() {

    if (retornoSegredo012) {

        player.x = retornoSegredo012.x;

        player.y = retornoSegredo012.y;

        camera = retornoSegredo012.camera;
    }

    player.vx = 0;
    player.vy = 0;

    player.invincible = Math.max(
        player.invincible || 0,
        90
    );

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    teclaManilha011 = true;
    downLock = true;

    retornoSegredo012 = null;

    document.getElementById("menu")
        .style.display = "none";

    running = true;

    say("BORA CONTINUAR, CRIA!", 150);
}

// ============================================
// ANIMACAO DO PERSONAGEM
// ============================================

const desenharCriaAnterior011 = drawPlayer;

drawPlayer = function (...args) {

    const t = transicaoManilha011;

    if (!t) {

        desenharCriaAnterior011(...args);

        return;
    }

    const progresso = Math.min(
        1,
        (performance.now() - t.inicio) /
        t.duracao
    );

    const m = t.manilha;

    const movimento = t.tipo === "entrada"

        ? Math.min(1, progresso / 0.7)

        : 1 - Math.max(
            0,
            Math.min(
                1,
                (progresso - 0.25) / 0.75
            )
        );

    const antigoX = player.x;
    const antigoY = player.y;
    const antigaInv = player.invincible;

    const destinoX =
        m.x + (m.w - player.w) / 2;

    player.x = t.xOriginal +
        (destinoX - t.xOriginal) * movimento;

    // Entrada da comunidade:
    // personagem desaparece na manilha.

    if (m.tema === "manilha") {

        player.y =
            t.yOriginal +
            30 * movimento;

    } else {

        // Demais entradas:
        // personagem aproxima-se da porta.

        const destinoY =
            m.chao - player.h;

        player.y = t.yOriginal +
            (destinoY - t.yOriginal) * movimento;
    }

    player.invincible = 0;

    ctx.save();

    ctx.globalAlpha = Math.max(
        0,
        1 - movimento
    );

    desenharCriaAnterior011(...args);

    ctx.restore();

    player.x = antigoX;
    player.y = antigoY;
    player.invincible = antigaInv;
};

// ============================================
// DESENHAR ENTRADAS ATRAS DO PERSONAGEM
// ============================================

// Aproveita o desenho do jogador para inserir
// as entradas no cenario, sem colisao fisica.

const desenharJogadorComAnimacao012 = drawPlayer;

drawPlayer = function (...args) {

    for (const p of manilhas011) {

        if (
            p.x + p.w < camera - 100 ||
            p.x > camera + W + 100
        ) continue;

        desenharManilha011(p);
    }

    desenharJogadorComAnimacao012(...args);
};

// ============================================
// TRANSICAO CINEMATOGRAFICA
// ============================================

const desenharJogoAnterior011 = draw;

draw = function (...args) {

    desenharJogoAnterior011(...args);

    desenharAvisoEntrada012();

    const t = transicaoManilha011;

    if (!t) return;

    const progresso = Math.min(
        1,
        (performance.now() - t.inicio) /
        t.duracao
    );

    const escurecimento =
        t.tipo === "entrada"

            ? Math.max(
                0,
                (progresso - 0.25) / 0.75
            )

            : Math.max(
                0,
                1 - progresso / 0.75
            );

    ctx.save();

    ctx.globalAlpha = escurecimento;

    ctx.fillStyle = "#000000";

    ctx.fillRect(0, 0, W, H);

    ctx.restore();

    if (progresso >= 1) {

        player.x = t.xOriginal;
        player.y = t.yOriginal;
        camera = t.cameraOriginal;

        transicaoManilha011 = null;

        // Os minigames existentes detectam
        // o encerramento desta transicao.

        if (t.tipo === "entrada") {

            abrirSegredoOriginal011(t.manilha);

        } else {

            voltarSegredoOriginal011();
        }
    }
};

// ============================================
// INTEGRACAO COM AS FASES
// ============================================

const carregarAnterior011 = loadLevel;

loadLevel = function (...args) {

    carregarAnterior011(...args);

    criarManilhas011();
};

// ============================================
// INTEGRACAO COM A ATUALIZACAO
// ============================================

const atualizarAnterior011 = update;

update = function (...args) {

    if (!running) return;

    if (verificarManilhas011()) return;

    atualizarAnterior011(...args);
};

// ============================================
// FINALIZACAO
// ============================================

console.log(
    "SUPER CRIA 0.12.0 - ENTRADAS TEMATICAS"
);
