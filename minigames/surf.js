
// ============================================
// SUPER CRIA 0.11.7
// REI DAS ONDAS
// ============================================

const CHAVE_SURF011 = "super_cria_surf_v1";

const praiasSurf011 = [
    {
        nome: "COPACABANA",
        ceu: "#91cde6",
        mar: "#2588b3",
        montanha: "#71968a"
    },
    {
        nome: "IPANEMA",
        ceu: "#a4d9e9",
        mar: "#299fae",
        montanha: "#527f69"
    },
    {
        nome: "BARRA DA TIJUCA",
        ceu: "#99cbe4",
        mar: "#247eac",
        montanha: "#829b83"
    },
    {
        nome: "PRAINHA",
        ceu: "#a8d6dc",
        mar: "#278d98",
        montanha: "#426f50"
    }
];

let surf011 = {
    ativo: false,
    estado: "inicio",
    origem: "aventura",
    frame: 0,
    distancia: 0,
    velocidade: 4,
    pontos: 0,
    moedas: 0,
    equilibrio: 100,
    equilibrando: false,
    altura: 0,
    vy: 0,
    pulando: false,
    rotacao: 0,
    manobras: 0,
    combo: 0,
    praia: 0,
    objetos: [],
    particulas: [],
    recorde: 0,
    novoRecorde: false,
    creditado: false,
    saldoInicial: 0,
    aviso: 150,
    feedback: "",
    feedbackTempo: 0,
    ultimoSpawn: 0,
    manilha: null,
    motivo: ""
};

// ============================================
// RECORDE
// ============================================

function carregarRecordeSurf011() {
    try {
        const n = Number(
            localStorage.getItem(CHAVE_SURF011)
        );

        return Number.isFinite(n)
            ? Math.max(0, n)
            : 0;

    } catch (erro) {
        return 0;
    }
}

function salvarRecordeSurf011() {
    if (modoTeste083) return;

    try {
        localStorage.setItem(
            CHAVE_SURF011,
            surf011.recorde
        );
    } catch (erro) {
        console.warn("Recorde surf nao salvo.");
    }
}

// ============================================
// ABERTURA
// ============================================

function abrirSurf011(manilha = null) {

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    Object.assign(surf011, {
        ativo: true,
        estado: "inicio",
        origem: manilha ? "aventura" : "arcade",
        frame: 0,
        distancia: 0,
        velocidade: 4,
        pontos: 0,
        moedas: 0,
        equilibrio: 100,
        equilibrando: false,
        altura: 0,
        vy: 0,
        pulando: false,
        rotacao: 0,
        manobras: 0,
        combo: 0,
        praia: 0,
        objetos: [],
        particulas: [],
        recorde: carregarRecordeSurf011(),
        novoRecorde: false,
        creditado: false,
        saldoInicial: manilha
            ? coins
            : dadosArcade011.moedas,
        aviso: 150,
        feedback: "",
        feedbackTempo: 0,
        ultimoSpawn: 0,
        manilha: manilha,
        motivo: ""
    });

    const descoberta = manilha
        ? descobrirArcade011("surf")
        : false;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="subtitle">
            MUNDO SECRETO 04
        </div>

        <div style="font-size:60px">🏄</div>

        <h1>REI DAS ONDAS</h1>

        <p>Domine as ondas do Rio!</p>

        <p>
            Segure A ou seta esquerda
            para recuperar o equilibrio.
        </p>

        <p>
            Aperte ESPACO para pular.
        </p>

        <p>
            No celular, use os botoes da tela.
        </p>

        <p>
            Colete moedas e complete manobras.
        </p>

        <p style="color:#ffda42">
            RECORDE: ${surf011.recorde} PTS
        </p>

        ${descoberta ? `
            <p style="color:#8ce3a3">
                NOVO MINIGAME LIBERADO!
            </p>
        ` : ""}

        <button onclick="iniciarSurf011()">
            PARTIU SURF!
        </button>
    `;
}

function iniciarSurf011() {

    if (!surf011.ativo) return;
    if (surf011.estado !== "inicio") return;

    surf011.estado = "jogando";

    document.getElementById("menu")
        .style.display = "none";

    criaSound("select");
}

// ============================================
// MOTOR DAS ONDAS
// ============================================

function ondaSurf011(x) {

    const s = surf011;

    const amplitude = Math.min(
        65,
        36 + s.distancia / 1400
    );

    return 365 +

        Math.sin(
            (x + s.distancia) / 115
        ) * amplitude +

        Math.sin(
            (x + s.distancia) / 57
        ) * 9;
}

function inclinacaoSurf011(x) {

    return Math.atan2(
        ondaSurf011(x + 8) -
        ondaSurf011(x - 8),
        16
    );
}

// ============================================
// SALTO E MANOBRA
// ============================================

function pularSurf011() {

    const s = surf011;

    if (!s.ativo) return;
    if (s.estado !== "jogando") return;
    if (s.pulando) return;

    s.pulando = true;

    s.vy = 12.5;

    s.altura = 0;

    s.rotacao = 0;

    criaSound("jump");

    criarEspumaSurf011(
        230,
        ondaSurf011(230)
    );
}

function feedbackSurf011(msg) {

    surf011.feedback = msg;

    surf011.feedbackTempo = 65;
}

function completarManobraSurf011() {

    const s = surf011;

    s.manobras++;

    s.combo++;

    s.pontos += 25;

    s.equilibrio = Math.min(
        100,
        s.equilibrio + 12
    );

    feedbackSurf011("BOA MANOBRA!");

    criaSound("coin");

    if (s.combo % 5 === 0) {

        s.pontos += 100;

        s.moedas += 5;

        feedbackSurf011(
            "COMBO x" + s.combo
        );

        criaSound("power");
    }
}

// ============================================
// GERAR OBSTACULOS E MOEDAS
// ============================================

function gerarObjetosSurf011() {

    const s = surf011;

    const tipos = [
        "boia",
        "bola",
        "prancha"
    ];

    const tipo = tipos[
        Math.floor(
            Math.random() * tipos.length
        )
    ];

    s.objetos.push({
        tipo: tipo,
        x: W + 100,
        altura: 0,
        passou: false
    });

    // Moedas acima do obstaculo.

    for (let i = 0; i < 3; i++) {

        s.objetos.push({
            tipo: "moeda",
            x: W + 60 + i * 42,
            altura: 65 + Math.sin(
                i * Math.PI / 2
            ) * 35,
            especial: Math.random() < 0.12,
            passou: false
        });
    }
}

// ============================================
// PARTICULAS DE AGUA
// ============================================

function criarEspumaSurf011(x, y) {

    for (let i = 0; i < 9; i++) {

        surf011.particulas.push({
            x: x,
            y: y,
            vx: -Math.random() * 5,
            vy: -Math.random() * 4,
            vida: 20 + Math.random() * 15
        });
    }
}

// ============================================
// ATUALIZACAO PRINCIPAL
// ============================================

function atualizarSurf011() {

    const s = surf011;

    if (s.estado !== "jogando") return;

    s.frame++;

    s.velocidade = Math.min(
        9,
        4 + s.distancia / 3500
    );

    // Equilibrar reduz a velocidade.
    // Assim, nao compensa segurar para sempre.

    const velocidadeReal = s.equilibrando
        && !s.pulando
        ? s.velocidade * 0.68
        : s.velocidade;

    s.distancia += velocidadeReal;

    if (s.feedbackTempo > 0) {
        s.feedbackTempo--;
    }

    if (s.aviso > 0) {
        s.aviso--;
    }

    // Troca de praia.

    const novaPraia = Math.floor(
        s.distancia / 6000
    ) % praiasSurf011.length;

    if (novaPraia !== s.praia) {

        s.praia = novaPraia;

        s.aviso = 150;

        s.pontos += 100;

        s.moedas += 5;

        s.equilibrio = Math.min(
            100,
            s.equilibrio + 20
        );

        criaSound("power");
    }

    // Equilibrio.

    if (!s.pulando) {

        if (s.equilibrando) {

            s.equilibrio += 0.32;

        } else {

            const inclinacao = Math.abs(
                inclinacaoSurf011(230)
            );

            s.equilibrio -=

                0.055 +

                inclinacao * 0.18 +

                s.velocidade * 0.008;
        }
    }

    s.equilibrio = Math.max(
        0,
        Math.min(100, s.equilibrio)
    );

    if (s.equilibrio <= 0) {

        terminarSurf011(
            "PERDEU O EQUILIBRIO!"
        );

        return;
    }

    // Fisica arcade do salto.

    if (s.pulando) {

        s.altura += s.vy;

        s.vy -= 0.45;

        s.rotacao += 0.025;

        if (s.altura <= 0) {

            s.altura = 0;

            s.vy = 0;

            s.rotacao = 0;

            s.pulando = false;

            completarManobraSurf011();

            criarEspumaSurf011(
                230,
                ondaSurf011(230)
            );
        }
    }

    // Pontos por progresso.

    if (s.frame % 15 === 0) {

        s.pontos += s.equilibrando ? 1 : 2;
    }

    // Geracao progressiva.

    const intervalo = Math.max(
        85,
        180 - s.distancia / 250
    );

    if (
        s.frame - s.ultimoSpawn >= intervalo
    ) {

        gerarObjetosSurf011();

        s.ultimoSpawn = s.frame;
    }

    // Colisoes.

    for (const o of s.objetos) {

        o.x -= velocidadeReal;

        if (o.passou) continue;

        if (Math.abs(o.x - 230) < 34) {

            if (o.tipo === "moeda") {

                if (
                    Math.abs(
                        s.altura - o.altura
                    ) < 45
                ) {

                    o.passou = true;

                    s.moedas += o.especial ? 5 : 1;

                    s.pontos += o.especial ? 25 : 5;

                    criaSound("coin");
                }

            } else if (s.altura < 42) {

                terminarSurf011(
                    "FIM DA ONDA!"
                );

                return;
            }
        }

        if (o.x < 180 && !o.passou) {

            o.passou = true;

            if (o.tipo !== "moeda") {

                s.pontos += 15;

                s.moedas++;

                feedbackSurf011(
                    "OBSTACULO SUPERADO!"
                );
            }
        }
    }

    s.objetos = s.objetos.filter(
        o => o.x > -100 &&
            !(o.tipo === "moeda" && o.passou)
    );

    // Espuma continua.

    if (!s.pulando && s.frame % 5 === 0) {

        criarEspumaSurf011(
            205,
            ondaSurf011(230)
        );
    }

    for (const p of s.particulas) {

        p.x += p.vx - velocidadeReal * 0.4;

        p.y += p.vy;

        p.vy += 0.18;

        p.vida--;
    }

    s.particulas = s.particulas.filter(
        p => p.vida > 0
    );
}

// ============================================
// TEXTO CENTRALIZADO
// ============================================

function textoCentroSurf011(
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
// CENARIOS
// ============================================

function fundoSurf011() {

    const s = surf011;

    const praia = praiasSurf011[s.praia];

    const ciclo = Math.floor(
        s.distancia / 24000
    ) % 3;

    const ceu = ciclo === 1
        ? "#e9ad91"
        : ciclo === 2
            ? "#243958"
            : praia.ceu;

    rect(0, 0, W, H, ceu);

    circle(
        790, 105, 43,
        ciclo === 2
            ? "#e0e7e9"
            : "#ffe5a0"
    );

    // Nuvens.

    for (let i = 0; i < 5; i++) {

        const x = (
            (i * 250 -
            s.distancia * 0.025) % 1250
            + 1250
        ) % 1250 - 100;

        ctx.save();

        ctx.globalAlpha = 0.65;

        circle(x, 100, 22, "#ffffff");

        circle(x + 25, 87, 28, "#ffffff");

        circle(x + 53, 100, 21, "#ffffff");

        ctx.restore();
    }

    // Montanhas.

    artPolygon([
        [0, 250],
        [0, 185],
        [95, 145],
        [165, 95],
        [220, 135],
        [285, 200],
        [375, 155],
        [465, 205],
        [580, 120],
        [675, 190],
        [790, 125],
        [890, 185],
        [960, 145],
        [960, 250]
    ], praia.montanha);

    // Ipanema - Dois Irmaos.

    if (s.praia === 1) {

        artPolygon([
            [0, 250],
            [40, 190],
            [115, 85],
            [175, 100],
            [220, 175],
            [270, 130],
            [320, 145],
            [390, 250]
        ], "#456f60");
    }

    // Predios da orla.

    if (s.praia !== 3) {

        const cores = [
            "#e1d8c8",
            "#b8c9cb",
            "#d2b69b",
            "#d8ddd9"
        ];

        for (let i = 0; i < 18; i++) {

            const x = i * 56;

            const h = 45 +
                artRandom(i + s.praia * 40) *
                (s.praia === 2 ? 100 : 75);

            rect(
                x,
                250 - h,
                50, h,
                cores[i % 4]
            );

            for (
                let yy = 260 - h;
                yy < 240;
                yy += 16
            ) {

                for (let j = 0; j < 3; j++) {

                    rect(
                        x + 6 + j * 14,
                        yy,
                        8, 9,
                        ciclo === 2 && j % 2
                            ? "#e5bd65"
                            : "#64808d"
                    );
                }
            }
        }

    } else {

        // Prainha - vegetacao.

        for (let i = 0; i < 25; i++) {

            const x = i * 42;

            const y = 220 +
                artRandom(i + 60) * 20;

            rect(x - 3, y, 6, 30, "#745b42");

            circle(
                x, y, 22,
                i % 2
                    ? "#4b8252"
                    : "#60945b"
            );
        }
    }

    // Faixa de areia.

    rect(0, 250, W, 18, "#e4ce9e");

    // Mar distante.

    rect(0, 268, W, H - 268, praia.mar);

    for (let i = 0; i < 7; i++) {

        const y = 280 + i * 26;

        ctx.beginPath();

        ctx.strokeStyle = i % 2
            ? "#65bbc9"
            : "#4ba8be";

        ctx.lineWidth = 2;

        for (let x = 0; x <= W; x += 8) {

            const yy = y +

                Math.sin(
                    x / 80 +
                    s.distancia / 100 +
                    i
                ) * 4;

            if (x === 0) {
                ctx.moveTo(x, yy);
            } else {
                ctx.lineTo(x, yy);
            }
        }

        ctx.stroke();
    }
}

// ============================================
// DESENHAR ONDA PRINCIPAL
// ============================================

function desenharOndaSurf011() {

    const gradiente = ctx.createLinearGradient(
        0, 300, 0, H
    );

    gradiente.addColorStop(0, "#49b7c5");

    gradiente.addColorStop(0.5, "#237fa8");

    gradiente.addColorStop(1, "#164f78");

    ctx.beginPath();

    ctx.moveTo(0, H);

    for (let x = 0; x <= W; x += 4) {

        ctx.lineTo(
            x,
            ondaSurf011(x)
        );
    }

    ctx.lineTo(W, H);

    ctx.closePath();

    ctx.fillStyle = gradiente;

    ctx.fill();

    // Espuma da crista.

    ctx.beginPath();

    for (let x = 0; x <= W; x += 4) {

        const y = ondaSurf011(x);

        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.strokeStyle = "#d7f3ed";

    ctx.lineWidth = 7;

    ctx.stroke();

    // Linhas de agua.

    for (let i = 1; i <= 4; i++) {

        ctx.beginPath();

        for (let x = 0; x <= W; x += 8) {

            const y = ondaSurf011(x) +

                i * 24 +

                Math.sin(x / 45 + i) * 6;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.strokeStyle = i % 2
            ? "#4aa9c1"
            : "#2d91b4";

        ctx.lineWidth = 3;

        ctx.stroke();
    }
}

// ============================================
// OBJETOS
// ============================================

function desenharObjetosSurf011() {

    const s = surf011;

    for (const o of s.objetos) {

        if (o.tipo === "moeda" && o.passou) {
            continue;
        }

        const y = ondaSurf011(o.x) - o.altura;

        ctx.save();

        ctx.translate(o.x, y);

        switch (o.tipo) {

            case "moeda":

                circle(0, -12, 13, "#b88a24");

                circle(
                    0, -12, 10,
                    o.especial
                        ? "#fff0a0"
                        : "#ffda42"
                );

                textoCentroSurf011(
                    o.especial ? "5" : "$",
                    0, -8, 12, "#99721e"
                );

                break;

            case "boia":

                circle(0, -12, 21, "#d95149");

                circle(0, -12, 11, "#65b8c6");

                rect(-20, -17, 10, 9, "#ffffff");

                rect(10, -17, 10, 9, "#ffffff");

                break;

            case "bola":

                circle(0, -18, 19, "#e4b747");

                ctx.beginPath();

                ctx.arc(
                    0, -18, 19,
                    0, Math.PI
                );

                ctx.fillStyle = "#e36b55";

                ctx.fill();

                rect(-3, -36, 6, 36, "#f4e8d0");

                break;

            case "prancha":

                ctx.fillStyle = "#ed9b4c";

                ctx.beginPath();

                ctx.ellipse(
                    0, -5,
                    36, 9,
                    -0.1,
                    0, Math.PI * 2
                );

                ctx.fill();

                rect(-3, -12, 6, 14, "#fff0d5");

                break;
        }

        ctx.restore();
    }
}

// ============================================
// SURFISTA
// ============================================

function desenharSurfista011() {

    const s = surf011;

    const x = 230;

    const y = ondaSurf011(x) - s.altura;

    ctx.save();

    ctx.translate(x, y);

    const angulo = s.pulando

        ? Math.sin(s.rotacao * 3) * 0.35

        : inclinacaoSurf011(x);

    ctx.rotate(angulo);

    // Prancha.

    ctx.fillStyle = "#f5ce4d";

    ctx.beginPath();

    ctx.ellipse(
        0, 0,
        53, 9,
        0,
        0, Math.PI * 2
    );

    ctx.fill();

    rect(-33, -3, 66, 5, "#fff0c0");

    // Pernas.

    artPolygon([
        [-20, -4],
        [-11, -30],
        [0, -28],
        [-7, -4]
    ], "#b77d52");

    artPolygon([
        [8, -29],
        [22, -20],
        [32, -4],
        [18, -4],
        [3, -20]
    ], "#b77d52");

    // Bermuda.

    rect(-13, -43, 29, 22, "#2c6e9a");

    rect(-13, -27, 29, 5, "#e3bc45");

    // Tronco.

    rect(-12, -72, 26, 31, "#253b49");

    rect(-12, -50, 26, 7, "#3e9bb4");

    // Bracos.

    const movimento = s.equilibrando
        ? 0
        : Math.sin(s.frame / 10) * 7;

    artPolygon([
        [-12, -69],
        [-36, -55 + movimento],
        [-40, -63 + movimento],
        [-12, -78]
    ], "#c58c61");

    artPolygon([
        [13, -70],
        [36, -81 - movimento],
        [40, -73 - movimento],
        [14, -61]
    ], "#c58c61");

    // Pescoco e cabeca.

    rect(-5, -81, 12, 12, "#b77d52");

    rect(-13, -103, 27, 25, "#c58c61");

    rect(-15, -108, 30, 10, "#302923");

    rect(-15, -101, 6, 12, "#302923");

    // Olho.

    rect(6, -96, 5, 5, "#252a2e");

    ctx.restore();
}

// ============================================
// HUD
// ============================================

function hudSurf011() {

    const s = surf011;

    rect(0, 0, W, 50, "#172e3a");

    text(
        "PTS: " + s.pontos,
        18, 31, 20, "#ffda42"
    );

    text(
        "R$ " + s.moedas,
        220, 31, 20, "#ffda42"
    );

    text(
        "MANOBRAS: " + s.manobras,
        380, 31, 18, "#ffffff"
    );

    text(
        "COMBO x" + s.combo,
        660, 31, 18, "#ffffff"
    );

    text(
        "♥ 1",
        875, 31, 20, "#ff7474"
    );

    // Barra de equilibrio.

    rect(20, 65, 310, 44, "#172e3a");

    text(
        "EQUILIBRIO",
        29, 82, 13, "#ffffff"
    );

    rect(29, 89, 292, 12, "#405663");

    const cor = s.equilibrio > 50
        ? "#65c98b"
        : s.equilibrio > 25
            ? "#efc34c"
            : "#ed6262";

    rect(
        29, 89,
        292 * s.equilibrio / 100,
        12, cor
    );

    rect(600, 65, 340, 44, "#172e3a");

    textoCentroSurf011(
        praiasSurf011[s.praia].nome,
        770, 93, 19, "#ffffff"
    );

    if (s.aviso > 0) {

        ctx.save();

        ctx.globalAlpha = Math.min(
            1, s.aviso / 30
        );

        rect(245, 125, 470, 65, "#172e3a");

        textoCentroSurf011(
            "NOVA PRAIA",
            W / 2, 147, 15, "#ffda42"
        );

        textoCentroSurf011(
            praiasSurf011[s.praia].nome,
            W / 2, 176, 26, "#ffffff"
        );

        ctx.restore();
    }

    if (s.feedbackTempo > 0) {

        textoCentroSurf011(
            s.feedback,
            W / 2, 225,
            24, "#ffda42"
        );
    }
}

// ============================================
// BOTOES MOBILE
// ============================================

function botoesSurf011() {

    const s = surf011;

    ctx.save();

    ctx.globalAlpha = 0.88;

    rect(
        20, H - 100,
        185, 80,
        s.equilibrando
            ? "#39865e"
            : "#172e3a"
    );

    rect(
        W - 205, H - 100,
        185, 80,
        "#172e3a"
    );

    ctx.restore();

    textoCentroSurf011(
        "EQUILIBRIO",
        112, H - 58,
        19, "#ffffff"
    );

    textoCentroSurf011(
        "SEGURE",
        112, H - 35,
        13, "#c5d7df"
    );

    textoCentroSurf011(
        "PULAR",
        W - 112, H - 48,
        25, "#ffffff"
    );
}

// ============================================
// DESENHO COMPLETO
// ============================================

function desenharSurf011() {

    ctx.save();

    fundoSurf011();

    desenharOndaSurf011();

    desenharObjetosSurf011();

    for (const p of surf011.particulas) {

        ctx.globalAlpha = Math.min(
            1, p.vida / 25
        );

        rect(p.x, p.y, 4, 4, "#d7f3ed");
    }

    ctx.globalAlpha = 1;

    desenharSurfista011();

    hudSurf011();

    botoesSurf011();

    ctx.restore();
}

// ============================================
// TECLADO
// ============================================

let equilibrioTecladoSurf011 = false;

let equilibrioToqueSurf011 = null;

function sincronizarEquilibrioSurf011() {

    surf011.equilibrando =
        equilibrioTecladoSurf011 ||
        equilibrioToqueSurf011 !== null;
}

window.addEventListener("keydown", e => {

    if (!surf011.ativo) return;

    if (
        ["KeyA", "ArrowLeft", "Space", "ArrowUp"]
            .includes(e.code)
    ) {

        e.preventDefault();

        e.stopImmediatePropagation();

        if (
            e.code === "KeyA" ||
            e.code === "ArrowLeft"
        ) {

            equilibrioTecladoSurf011 = true;

            sincronizarEquilibrioSurf011();

        } else if (!e.repeat) {

            pularSurf011();
        }
    }

}, true);

window.addEventListener("keyup", e => {

    if (
        e.code === "KeyA" ||
        e.code === "ArrowLeft"
    ) {

        equilibrioTecladoSurf011 = false;

        sincronizarEquilibrioSurf011();
    }

}, true);

// ============================================
// TOQUE E MOUSE
// ============================================

canvas.addEventListener("pointerdown", e => {

    if (!surf011.ativo) return;
    if (surf011.estado !== "jogando") return;

    e.preventDefault();

    e.stopImmediatePropagation();

    const r = canvas.getBoundingClientRect();

    const x = (e.clientX - r.left)
        * W / r.width;

    const y = (e.clientY - r.top)
        * H / r.height;

    if (y >= H - 115) {

        if (x < 230) {

            equilibrioToqueSurf011 =
                e.pointerId;

            sincronizarEquilibrioSurf011();

            try {
                canvas.setPointerCapture(
                    e.pointerId
                );
            } catch (erro) {}

        } else if (x > W - 230) {

            pularSurf011();
        }
    }

}, true);

function soltarEquilibrioSurf011(e) {

    if (
        e.pointerId === equilibrioToqueSurf011
    ) {

        equilibrioToqueSurf011 = null;

        sincronizarEquilibrioSurf011();
    }
}

window.addEventListener(
    "pointerup",
    soltarEquilibrioSurf011,
    true
);

window.addEventListener(
    "pointercancel",
    soltarEquilibrioSurf011,
    true
);

window.addEventListener("blur", () => {

    equilibrioTecladoSurf011 = false;

    equilibrioToqueSurf011 = null;

    sincronizarEquilibrioSurf011();
});

// ============================================
// FIM DA PARTIDA
// ============================================

function terminarSurf011(motivo) {

    const s = surf011;

    if (s.estado !== "jogando") return;

    s.estado = "resultado";

    s.motivo = motivo;

    equilibrioTecladoSurf011 = false;

    equilibrioToqueSurf011 = null;

    sincronizarEquilibrioSurf011();

    criaSound("damage");

    if (s.pontos > s.recorde) {

        s.recorde = s.pontos;

        s.novoRecorde = true;

        salvarRecordeSurf011();
    }

    if (!s.creditado) {

        s.creditado = true;

        if (s.origem === "aventura") {

            coins += s.moedas;

            manilhaUsada011 = true;

            while (coins >= nextExtraLife) {

                lives++;

                nextExtraLife += 100;
            }

            updateHUD();

            if (!modoTeste083) {

                salvarAventura083();
            }

        } else if (!modoTeste083) {

            dadosArcade011.moedas += s.moedas;

            salvarArcade011();
        }
    }

    if (!modoTeste083) {

        registrarRanking011("surf", {
            nome: perfil082.nome || "Cria",
            pontos: s.pontos,
            moedas: s.moedas,
            obstaculos: s.manobras
        });
    }

    mostrarResultadoSurf011();
}

// ============================================
// RESULTADOS
// ============================================

function mostrarResultadoSurf011() {

    const s = surf011;

    const arcade = s.origem === "arcade";

    const saldo = arcade
        ? dadosArcade011.moedas
        : coins;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            REI DAS ONDAS
        </div>

        <h1>FIM DA SESSAO!</h1>

        <p style="color:#ff7474">
            ${s.motivo}
        </p>

        <h2 style="font-size:38px;color:#ffda42">
            ${s.pontos} PTS
        </h2>

        <p style="color:#ffda42">
            ${s.novoRecorde
                ? "🏆 NOVO RECORDE!"
                : "RECORDE: " + s.recorde}
        </p>

        <p>
            Manobras realizadas: ${s.manobras}
        </p>

        <p>
            Ultima praia:
            ${praiasSurf011[s.praia].nome}
        </p>

        <div style="
            background:#172e3a;
            border:2px solid #527482;
            padding:12px;
            border-radius:8px;
        ">

            <p>
                Saldo anterior: R$ ${s.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas conquistadas: + R$ ${s.moedas}
            </p>

            <h2 style="color:#ffda42">
                TOTAL: R$ ${saldo}
            </h2>

        </div>

        <small>
            ${modoTeste083
                ? "MODO TESTE - SEM SALVAMENTO"
                : "RESULTADO REGISTRADO NO RANKING"}
        </small>

        ${arcade ? `
            <button onclick="repetirSurf011()">
                JOGAR NOVAMENTE
            </button>
        ` : ""}

        <button onclick="sairSurf011()">
            ${arcade
                ? "VOLTAR AO ARCADE"
                : "VOLTAR A AVENTURA"}
        </button>
    `;
}

function repetirSurf011() {

    if (surf011.origem !== "arcade") return;
    if (surf011.estado !== "resultado") return;

    abrirSurf011(null);

    iniciarSurf011();
}

function sairSurf011() {

    const origem = surf011.origem;

    surf011.ativo = false;

    surf011.estado = "inicio";

    equilibrioTecladoSurf011 = false;

    equilibrioToqueSurf011 = null;

    sincronizarEquilibrioSurf011();

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    if (origem === "arcade") {

        abrirArcade011();

    } else {

        voltarSegredo011();
    }
}

// ============================================
// MANILHAS DE COPACABANA
// ============================================

configuracaoSegredos011[4] = {
    nome: "Rei das Ondas",
    posicoes: [350, 1800, 4100],
    secreta: 0
};

const abrirFestivalAntesSurf011 =
    abrirFestival011;

abrirFestival011 = function (manilha) {

    if (manilha && faseAtual083() === 4) {

        abrirSurf011(manilha);

        return;
    }

    abrirFestivalAntesSurf011(manilha);
};

// ============================================
// ARCADE
// ============================================

const jogarArcadeAntesSurf011 =
    jogarArcade011;

jogarArcade011 = function (id) {

    if (id === "surf") {

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirSurf011(null);

        return;
    }

    jogarArcadeAntesSurf011(id);
};

// Corrige a coluna do ranking.

const rankingAntesSurf011 =
    abrirRanking011;

abrirRanking011 = function (id) {

    rankingAntesSurf011(id);

    if (id !== "surf") return;

    document.querySelectorAll(
        ".tabelaArcade011 th"
    ).forEach(coluna => {

        if (
            coluna.textContent.includes("PASSAGENS")
        ) {

            coluna.textContent = "MANOBRAS";
        }
    });
};

// ============================================
// LOOP PRINCIPAL
// ============================================

const atualizarAntesSurf011 = update;

update = function (...args) {

    if (surf011.ativo) {

        atualizarSurf011();

        return;
    }

    atualizarAntesSurf011(...args);
};

const desenharAntesSurf011 = draw;

draw = function (...args) {

    if (surf011.ativo) {

        desenharSurf011();

        return;
    }

    desenharAntesSurf011(...args);
};

canvas.style.touchAction = "none";

console.log(
    "SUPER CRIA 0.11.7 - REI DAS ONDAS"
);
