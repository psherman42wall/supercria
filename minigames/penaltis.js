
// ============================================
// SUPER CRIA 0.12.1
// CRAQUE DO RIO
// ============================================

const CHAVE_PENALTIS012 =
    "super_cria_penaltis_v1";

const alvosPenaltis012 = [
    { x: 260, y: 165 },
    { x: 260, y: 290 },
    { x: 480, y: 225 },
    { x: 700, y: 290 },
    { x: 700, y: 165 }
];

const goleirosPenaltis012 = [
    {
        nome: "INICIANTE",
        cor: "#e8c84d",
        defesa: 0.20,
        velocidade: 2.0
    },
    {
        nome: "PROFISSIONAL",
        cor: "#3188b7",
        defesa: 0.30,
        velocidade: 2.4
    },
    {
        nome: "ESPECIALISTA",
        cor: "#55a86b",
        defesa: 0.40,
        velocidade: 2.8
    },
    {
        nome: "SELECAO",
        cor: "#e4773f",
        defesa: 0.50,
        velocidade: 3.2
    },
    {
        nome: "LENDARIO",
        cor: "#9565bd",
        defesa: 0.60,
        velocidade: 3.6
    }
];

let penaltis012 = {
    ativo: false,
    estado: "inicio",
    origem: "aventura",
    frame: 0,
    gols: 0,
    chutes: 0,
    erros: 0,
    chances: 1,
    pontos: 0,
    moedas: 0,
    combo: 0,
    maiorCombo: 0,
    nivel: 0,
    mira: 2,
    forca: 0,
    sentidoForca: 1,
    forcaChute: 0,
    miraChute: 2,
    bolaX: 480,
    bolaY: 450,
    bolaEscala: 1,
    goleiroX: 480,
    goleiroY: 280,
    goleiroDestinoX: 480,
    goleiroDestinoY: 280,
    goleiroAngulo: 0,
    animacao: 0,
    resultado: "",
    resultadoTempo: 0,
    particulas: [],
    recorde: 0,
    novoRecorde: false,
    creditado: false,
    saldoInicial: 0,
    manilha: null
};

// ============================================
// RECORDE
// ============================================

function carregarRecordePenaltis012() {

    try {

        const n = Number(
            localStorage.getItem(
                CHAVE_PENALTIS012
            )
        );

        return Number.isFinite(n)
            ? Math.max(0, n)
            : 0;

    } catch (erro) {

        return 0;
    }
}

function salvarRecordePenaltis012() {

    if (modoTeste083) return;

    try {

        localStorage.setItem(
            CHAVE_PENALTIS012,
            penaltis012.recorde
        );

    } catch (erro) {

        console.warn(
            "Recorde nao salvo."
        );
    }
}

// ============================================
// ABERTURA DO MINIGAME
// ============================================

function abrirPenaltis012(manilha = null) {

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    Object.assign(penaltis012, {
        ativo: true,
        estado: "inicio",
        origem: manilha
            ? "aventura"
            : "arcade",
        frame: 0,
        gols: 0,
        chutes: 0,
        erros: 0,
        chances: 1,
        pontos: 0,
        moedas: 0,
        combo: 0,
        maiorCombo: 0,
        nivel: 0,
        mira: 2,
        forca: 0,
        sentidoForca: 1,
        forcaChute: 0,
        miraChute: 2,
        bolaX: 480,
        bolaY: 450,
        bolaEscala: 1,
        goleiroX: 480,
        goleiroY: 280,
        goleiroDestinoX: 480,
        goleiroDestinoY: 280,
        goleiroAngulo: 0,
        animacao: 0,
        resultado: "",
        resultadoTempo: 0,
        particulas: [],
        recorde: carregarRecordePenaltis012(),
        novoRecorde: false,
        creditado: false,
        saldoInicial: manilha
            ? coins
            : dadosArcade011.moedas,
        manilha: manilha
    });

    penaltis012.historicoMiras = [];
    const descoberta = manilha
        ? descobrirArcade011("penaltis")
        : false;

    const menu =
        document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            MUNDO SECRETO 05
        </div>

        <div style="font-size:65px">
            ⚽
        </div>

        <h1>CRAQUE DO RIO</h1>

        <p>
            O Maracana esta lotado!
        </p>

        <p>
            Escolha a direcao da cobranca.
        </p>

        <p>
            Acerte a faixa verde
            da barra de forca.
        </p>

        <p>
            Setas: escolher mira<br>
            Espaco: confirmar e chutar
        </p>

        <p>
            No celular, toque nos alvos
            e nos botoes da tela.
        </p>

        <p>
            ❤️ <p>Uma vida. Errou o pênalti, acabou a partida!</p>
        </p>

        <p style="color:#ffda42">
            RECORDE:
            ${penaltis012.recorde} PTS
        </p>

        ${descoberta ? `
            <p style="color:#8ce3a3">
                NOVO MINIGAME LIBERADO!
            </p>
        ` : ""}

        <button onclick="iniciarPenaltis012()">
            PARTIU MARACA!
        </button>
    `;
}

// ============================================
// INICIAR PARTIDA
// ============================================

function iniciarPenaltis012() {

    if (!penaltis012.ativo) return;

    if (
        penaltis012.estado !== "inicio"
    ) return;

    document.getElementById("menu")
        .style.display = "none";

    novaCobranca012();

    criaSound("select");
}

// ============================================
// DIFICULDADE
// ============================================

function nivelPenaltis012() {

    const gols = penaltis012.gols;

    if (gols >= 30) return 4;
    if (gols >= 20) return 3;
    if (gols >= 10) return 2;
    if (gols >= 5) return 1;

    return 0;
}

function faixaForca012() {

    const faixas = [
        { minimo: 65, maximo: 85 },
        { minimo: 68, maximo: 84 },
        { minimo: 70, maximo: 82 },
        { minimo: 72, maximo: 80 },
        { minimo: 74, maximo: 79 }
    ];

    return faixas[penaltis012.nivel];
}

// ============================================
// NOVA COBRANCA
// ============================================

function novaCobranca012() {

    const p = penaltis012;

    p.estado = "mira";

    p.nivel = nivelPenaltis012();

    p.mira = 2;

    p.forca = 0;

    p.sentidoForca = 1;

    p.bolaX = 480;
    p.bolaY = 450;
    p.bolaEscala = 1;

    p.goleiroX = 480;
    p.goleiroY = 280;

    p.goleiroAngulo = 0;

    p.animacao = 0;

    p.resultado = "";

    p.resultadoTempo = 0;

    criaSound("select");
}

// ============================================
// CONTROLE DA MIRA
// ============================================

function moverMira012(direcao) {

    const p = penaltis012;

    if (p.estado !== "mira") return;

    p.mira = (
        p.mira + direcao +
        alvosPenaltis012.length
    ) % alvosPenaltis012.length;

    criaSound("select");
}

function confirmarMira012() {

    const p = penaltis012;

    if (p.estado !== "mira") return;

    p.estado = "forca";

    p.forca = 0;

    p.sentidoForca = 1;

    criaSound("select");
}

// ============================================
// SONS ESPECIFICOS
// ============================================

function somPenalti012(tipo) {

    if (
        typeof audio085 === "undefined" ||
        !audio085 ||
        !soundEnabled
    ) {

        criaSound(
            tipo === "gol"
                ? "win"
                : "select"
        );

        return;
    }

    const t = audio085.currentTime;

    if (tipo === "chute") {

        ruido085(
            0.12,
            0.22,
            450,
            "lowpass",
            canalEfeitos085,
            t
        );

    } else if (tipo === "trave") {

        nota085(
            650,
            0.35,
            0.12,
            "triangle",
            canalEfeitos085,
            t
        );

    } else if (tipo === "gol") {

        ruido085(
            1.4,
            0.15,
            1100,
            "bandpass",
            canalEfeitos085,
            t
        );

        criaSound("win");

    } else if (tipo === "defesa") {

        ruido085(
            0.15,
            0.15,
            700,
            "lowpass",
            canalEfeitos085,
            t
        );

    } else if (tipo === "apito") {

        nota085(
            2100,
            0.2,
            0.07,
            "sine",
            canalEfeitos085,
            t
        );
    }
}

// ============================================
// REALIZAR COBRANCA
// ============================================

function chutarPenalti012() {

    const p = penaltis012;

    if (p.estado !== "forca") return;

    p.estado = "chute";

    p.chutes++;

    p.animacao = 0;

    p.forcaChute = p.forca;

    p.miraChute = p.mira;

    const alvo =
        alvosPenaltis012[p.miraChute];

    const goleiro =
        goleirosPenaltis012[p.nivel];

    const faixa = faixaForca012();

    const forcaBoa =
        p.forcaChute >= faixa.minimo &&
        p.forcaChute <= faixa.maximo;

    const perfeita =
    Math.abs(
        p.forcaChute -
        (faixa.minimo + faixa.maximo) / 2
    ) <= 1.5;

    // Probabilidade de o goleiro
    // escolher o alvo correto.

    let chanceDefesa = goleiro.defesa;

const historico =
    p.historicoMiras || [];

const repeticoes = historico.filter(
    mira => mira === p.miraChute
).length;

// Goleiro aprende os padroes.
chanceDefesa += repeticoes * 0.10;

// Chutar no centro e mais arriscado.
if (p.miraChute === 2) {

    chanceDefesa += 0.15;
}

// Cobradas perfeitas dificultam a defesa.
if (perfeita) {

    chanceDefesa *= 0.25;
}

chanceDefesa = Math.min(
    0.90,
    chanceDefesa
);

// Memoriza as ultimas cinco cobrancas.
historico.push(p.miraChute);

p.historicoMiras = historico.slice(-5);

    const defendeu =
        Math.random() < chanceDefesa;

    let escolhaGoleiro;

    if (defendeu) {

        escolhaGoleiro = p.miraChute;

    } else {

        const outros = [0, 1, 2, 3, 4]
            .filter(i => i !== p.miraChute);

        escolhaGoleiro = outros[
            Math.floor(
                Math.random() * outros.length
            )
        ];
    }

    const destino =
        alvosPenaltis012[escolhaGoleiro];

    p.goleiroDestinoX = destino.x;

    p.goleiroDestinoY = destino.y + 30;

    p.destinoBolaX = alvo.x;

    p.destinoBolaY = alvo.y;

    p.perfeita = perfeita;

    // Resultado da cobranca.

    if (p.forcaChute > faixa.maximo) {

        p.resultado = "POR CIMA!";

        p.destinoBolaY = 65;

    } else if (
        p.forcaChute < faixa.minimo
    ) {

        p.resultado = "CHUTE FRACO!";

        p.goleiroDestinoX = alvo.x;

        p.goleiroDestinoY = alvo.y + 30;

    } else if (forcaBoa && defendeu) {

        p.resultado = "DEFENDEU!";

    } else {

        p.resultado = "GOOOOL!";
    }

    somPenalti012("chute");
}

// ============================================
// ACAO PRINCIPAL
// ============================================

function acaoPenaltis012() {

    if (
        penaltis012.estado === "mira"
    ) {

        confirmarMira012();

    } else if (
        penaltis012.estado === "forca"
    ) {

        chutarPenalti012();
    }
}

// ============================================
// CONFETES
// ============================================

function confetesPenaltis012() {

    const cores = [
        "#ffda42",
        "#ffffff",
        "#56b3dd",
        "#e46555",
        "#69c981"
    ];

    for (let i = 0; i < 70; i++) {

        penaltis012.particulas.push({
            x: Math.random() * W,
            y: -Math.random() * 120,
            vx: Math.random() * 4 - 2,
            vy: 1 + Math.random() * 3,
            cor: cores[i % cores.length],
            vida: 100 + Math.random() * 60
        });
    }
}

// ============================================
// PROCESSAR RESULTADO
// ============================================

function resultadoCobranca012() {

    const p = penaltis012;

    p.estado = "resultadoChute";

    p.resultadoTempo = 110;

    if (p.resultado === "GOOOOL!") {

        p.gols++;

        p.combo++;

        p.maiorCombo = Math.max(
            p.maiorCombo,
            p.combo
        );

        p.pontos += 100;

        p.moedas += 3;

        if (p.perfeita) {

            p.pontos += 50;

            p.moedas += 2;
        }

        if (p.combo % 5 === 0) {

            p.pontos += 250;

            p.moedas += 10;
        }

        confetesPenaltis012();

        somPenalti012("gol");

    } else {

        p.erros++;

        p.chances--;

        p.combo = 0;

        if (
            p.resultado === "DEFENDEU!" ||
            p.resultado === "CHUTE FRACO!"
        ) {

            somPenalti012("defesa");

        } else {

            criaSound("damage");
        }
    }
}

// ============================================
// ATUALIZACAO
// ============================================

function atualizarPenaltis012() {

    const p = penaltis012;

    if (
        p.estado === "inicio" ||
        p.estado === "fim"
    ) return;

    p.frame++;

    if (p.estado === "mira") {

        p.goleiroX = 480 +
            Math.sin(p.frame / 35) * 15;
    }

    if (p.estado === "forca") {

        const velocidade =
            goleirosPenaltis012[p.nivel]
                .velocidade;

        p.forca +=
            velocidade * p.sentidoForca;

        if (p.forca >= 100) {

            p.forca = 100;

            p.sentidoForca = -1;
        }

        if (p.forca <= 0) {

            p.forca = 0;

            p.sentidoForca = 1;
        }

        p.goleiroX = 480 +
            Math.sin(p.frame / 30) * 18;
    }

    // Animacao da bola.

    if (p.estado === "chute") {

        p.animacao++;

        const t = Math.min(
            1,
            p.animacao / 36
        );

        const arco =
            Math.sin(t * Math.PI) * 45;

        p.bolaX = 480 +
            (p.destinoBolaX - 480) * t;

        p.bolaY = 450 +
            (p.destinoBolaY - 450) * t -
            arco;

        p.bolaEscala =
            1 - t * 0.65;

        // Goleiro reage depois do chute.

        const mergulho = Math.max(
            0,
            Math.min(
                1,
                (p.animacao - 7) / 24
            )
        );

        p.goleiroX = 480 +
            (p.goleiroDestinoX - 480) *
            mergulho;

        p.goleiroY = 280 +
            (p.goleiroDestinoY - 280) *
            mergulho;

        p.goleiroAngulo =
            Math.sign(
                p.goleiroDestinoX - 480
            ) *
            mergulho * 1.1;

        if (t >= 1) {

            resultadoCobranca012();
        }
    }

    if (
        p.estado === "resultadoChute"
    ) {

        p.resultadoTempo--;

        if (p.resultadoTempo <= 0) {

            if (p.chances <= 0) {

                terminarPenaltis012();

            } else {

                novaCobranca012();
            }
        }
    }

    // Confetes da comemoracao.

    for (const c of p.particulas) {

        c.x += c.vx;

        c.y += c.vy;

        c.vida--;
    }

    p.particulas = p.particulas.filter(
        c => c.vida > 0 && c.y < H
    );
}

// ============================================
// TEXTO CENTRALIZADO
// ============================================

function textoPenaltis012(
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
// ESTADIO
// ============================================

function fundoPenaltis012() {

    const p = penaltis012;

    rect(0, 0, W, H, "#8bbbd4");

    // Cobertura do Maracana.

    artPolygon([
        [0, 45],
        [180, 15],
        [780, 15],
        [960, 45],
        [960, 95],
        [0, 95]
    ], "#d8dedb");

    rect(0, 80, W, 105, "#48545b");

    // Torcida.

    const cores = [
        "#d9dcd5",
        "#c44d45",
        "#e1be4c",
        "#769fb7",
        "#30383c",
        "#64a778"
    ];

    for (let linha = 0; linha < 5; linha++) {

        for (let i = 0; i < 80; i++) {

            const x = i * 12;

            const y = 85 + linha * 19;

            const n = i + linha * 80;

            const cor = cores[
                Math.floor(
                    artRandom(n + 200) *
                    cores.length
                ) % cores.length
            ];

            const comemora =
                p.resultado === "GOOOOL!" &&
                p.estado === "resultadoChute";

            const salto = comemora
                ? Math.abs(
                    Math.sin(
                        p.frame / 5 + n
                    )
                ) * 5
                : 0;

            rect(
                x + 3,
                y - salto,
                6, 6,
                "#c9a07b"
            );

            rect(
                x + 1,
                y + 6 - salto,
                10, 9,
                cor
            );
        }
    }

    // Faixa da torcida.

    rect(0, 180, W, 28, "#263c49");

    textoPenaltis012(
        "SUPER CRIA  •  MARACANA  •  RIO",
        W / 2,
        200,
        17,
        "#ffffff"
    );

    // Gramado.

    rect(0, 208, W, H - 208, "#4d914b");

    for (let i = 0; i < 6; i++) {

        rect(
            0,
            208 + i * 55,
            W, 27,
            "#5ca052"
        );
    }

    // Linhas da grande area.

    ctx.save();

    ctx.strokeStyle = "#e5eddb";

    ctx.lineWidth = 3;

    ctx.beginPath();

    ctx.moveTo(170, 305);

    ctx.lineTo(85, 490);

    ctx.lineTo(875, 490);

    ctx.lineTo(790, 305);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(310, 305);

    ctx.lineTo(270, 360);

    ctx.lineTo(690, 360);

    ctx.lineTo(650, 305);

    ctx.stroke();

    ctx.restore();

    circle(480, 450, 5, "#ffffff");
}

// ============================================
// GOL E REDE
// ============================================

function desenharGol012() {

    rect(
        210, 125,
        540, 195,
        "#254b3b"
    );

    ctx.save();

    ctx.strokeStyle = "#d2e1d4";

    ctx.lineWidth = 1.3;

    ctx.globalAlpha = 0.7;

    for (let x = 210; x <= 750; x += 24) {

        ctx.beginPath();

        ctx.moveTo(x, 125);

        ctx.lineTo(x, 320);

        ctx.stroke();
    }

    for (let y = 125; y <= 320; y += 20) {

        ctx.beginPath();

        ctx.moveTo(210, y);

        ctx.lineTo(750, y);

        ctx.stroke();
    }

    ctx.restore();

    // Travessao e postes.

    rect(200, 115, 560, 12, "#f4f5ed");

    rect(200, 115, 12, 210, "#f4f5ed");

    rect(748, 115, 12, 210, "#f4f5ed");

    rect(212, 127, 5, 195, "#a6b8b1");

    rect(743, 127, 5, 195, "#a6b8b1");
}

// ============================================
// GOLEIRO
// ============================================

function desenharGoleiro012() {

    const p = penaltis012;

    const cor =
        goleirosPenaltis012[p.nivel].cor;

    ctx.save();

    ctx.translate(
        p.goleiroX,
        p.goleiroY
    );

    ctx.rotate(p.goleiroAngulo);

    // Cabeca.

    rect(-15, -83, 30, 27, "#bc875f");

    rect(-17, -88, 34, 11, "#352c25");

    rect(-9, -73, 5, 4, "#292d30");

    rect(5, -73, 5, 4, "#292d30");

    // Camisa.

    rect(-21, -55, 42, 43, cor);

    rect(-21, -23, 42, 7, "#273a43");

    // Bracos.

    artPolygon([
        [-20, -53],
        [-49, -68],
        [-55, -57],
        [-22, -36]
    ], cor);

    artPolygon([
        [20, -53],
        [49, -68],
        [55, -57],
        [22, -36]
    ], cor);

    // Luvas.

    rect(-61, -73, 17, 19, "#f3f4ed");

    rect(44, -73, 17, 19, "#f3f4ed");

    // Calcao.

    rect(-20, -12, 40, 19, "#28343c");

    // Pernas.

    rect(-17, 7, 12, 25, "#e4e7df");

    rect(5, 7, 12, 25, "#e4e7df");

    // Chuteiras.

    rect(-23, 29, 20, 9, "#263038");

    rect(3, 29, 20, 9, "#263038");

    ctx.restore();
}

// ============================================
// COBRADOR
// ============================================

function desenharCobrador012() {

    const p = penaltis012;

    let x = 380;
    let y = 465;

    if (p.estado === "chute") {

        const t = Math.min(
            1,
            p.animacao / 12
        );

        x += t * 65;

        y -= t * 15;
    }

    ctx.save();

    ctx.translate(x, y);

    // Sombra.

    ctx.fillStyle = "#284c35";

    ctx.beginPath();

    ctx.ellipse(
        0, 7,
        32, 9,
        0, 0, Math.PI * 2
    );

    ctx.fill();

    // Cabeca vista por tras.

    rect(-17, -110, 34, 29, "#bd885f");

    rect(-19, -114, 38, 18, "#322923");

    rect(-18, -100, 7, 14, "#322923");

    // Camisa.

    rect(-24, -81, 48, 48, "#f1eee4");

    rect(-24, -81, 13, 48, "#b83b3b");

    rect(11, -81, 13, 48, "#b83b3b");

    textoPenaltis012(
        "10",
        0, -47,
        23,
        "#30383c"
    );

    // Bracos.

    rect(-35, -78, 11, 22, "#f1eee4");

    rect(24, -78, 11, 22, "#f1eee4");

    rect(-35, -56, 11, 22, "#bd885f");

    rect(24, -56, 11, 22, "#bd885f");

    // Calcao.

    rect(-23, -33, 46, 19, "#e5e5dc");

    // Pernas.

    rect(-19, -14, 14, 18, "#bd885f");

    if (
        p.estado === "chute" &&
        p.animacao < 16
    ) {

        artPolygon([
            [5, -15],
            [17, -15],
            [42, -27],
            [46, -16],
            [17, 2],
            [5, 2]
        ], "#bd885f");

    } else {

        rect(5, -14, 14, 18, "#bd885f");
    }

    rect(-22, 0, 20, 8, "#27343b");

    rect(4, 0, 20, 8, "#27343b");

    ctx.restore();
}

// ============================================
// BOLA
// ============================================

function desenharBola012() {

    const p = penaltis012;

    ctx.save();

    ctx.translate(
        p.bolaX,
        p.bolaY
    );

    ctx.scale(
        p.bolaEscala,
        p.bolaEscala
    );

    ctx.rotate(
        p.estado === "chute"
            ? p.animacao * 0.23
            : 0
    );

    circle(0, 0, 16, "#f5f4e9");

    artPolygon([
        [0, -7],
        [7, -2],
        [4, 7],
        [-4, 7],
        [-7, -2]
    ], "#29343a");

    circle(-11, -7, 4, "#29343a");

    circle(11, -7, 4, "#29343a");

    circle(0, 13, 4, "#29343a");

    ctx.restore();
}

// ============================================
// ALVOS DA MIRA
// ============================================

function desenharMira012() {

    const p = penaltis012;

    if (
        p.estado !== "mira" &&
        p.estado !== "forca"
    ) return;

    alvosPenaltis012.forEach((alvo, i) => {

        const selecionado = i === p.mira;

        ctx.save();

        ctx.globalAlpha = selecionado
            ? 1
            : 0.45;

        ctx.strokeStyle = selecionado
            ? "#ffda42"
            : "#ffffff";

        ctx.lineWidth = selecionado
            ? 5
            : 2;

        ctx.beginPath();

        ctx.arc(
            alvo.x,
            alvo.y,
            selecionado ? 23 : 17,
            0,
            Math.PI * 2
        );

        ctx.stroke();

        ctx.restore();
    });

    const alvo = alvosPenaltis012[p.mira];

    ctx.save();

    ctx.strokeStyle = "#ffffff99";

    ctx.lineWidth = 2;

    ctx.setLineDash([8, 10]);

    ctx.beginPath();

    ctx.moveTo(480, 450);

    ctx.lineTo(alvo.x, alvo.y);

    ctx.stroke();

    ctx.restore();
}

// ============================================
// BARRA DE FORCA
// ============================================

function desenharForca012() {

    const p = penaltis012;

    if (p.estado !== "forca") return;

    const faixa = faixaForca012();

    const x = 250;
    const y = 380;
    const w = 460;
    const h = 26;

    rect(
        x - 10,
        y - 38,
        w + 20,
        78,
        "#172e3a"
    );

    textoPenaltis012(
        "FORCA: " + Math.round(p.forca) + "%",
        W / 2,
        y - 13,
        19,
        "#ffffff"
    );

    rect(x, y, w, h, "#d9b84b");

    // Faixa ideal.

    rect(
        x + w * faixa.minimo / 100,
        y,
        w * (
            faixa.maximo - faixa.minimo
        ) / 100,
        h,
        "#4bbd75"
    );

    // Forca excessiva.

    rect(
        x + w * faixa.maximo / 100,
        y,
        w * (100 - faixa.maximo) / 100,
        h,
        "#d95555"
    );

    // Indicador em movimento.

    const marcador =
        x + w * p.forca / 100;

    rect(
        marcador - 4,
        y - 5,
        8,
        h + 10,
        "#ffffff"
    );

    rect(
        marcador - 1,
        y - 5,
        2,
        h + 10,
        "#29343a"
    );
}

// ============================================
// HUD
// ============================================

function hudPenaltis012() {

    const p = penaltis012;

    rect(0, 0, W, 48, "#172e3a");

    text(
        "PTS: " + p.pontos,
        15, 30,
        19, "#ffda42"
    );

    text(
        "R$ " + p.moedas,
        210, 30,
        19, "#ffda42"
    );

    text(
        "GOLS: " + p.gols,
        365, 30,
        19, "#ffffff"
    );

    text(
        "COMBO x" + p.combo,
        540, 30,
        18, "#ffffff"
    );

    textoPenaltis012(
        "♥".repeat(p.chances) +
        "♡".repeat(3 - p.chances),
        865, 31,
        26,
        "#ff7373"
    );

    rect(12, 55, 245, 32, "#263c49");

    textoPenaltis012(
        goleirosPenaltis012[p.nivel].nome,
        134, 77,
        15,
        "#ffffff"
    );

    rect(710, 55, 238, 32, "#263c49");

    textoPenaltis012(
        "RECORDE: " + p.recorde,
        829, 77,
        15,
        "#ffda42"
    );
}

// ============================================
// CONTROLES MOBILE
// ============================================

function botoesPenaltis012() {

    const p = penaltis012;

    if (
        p.estado !== "mira" &&
        p.estado !== "forca"
    ) return;

    if (p.estado === "mira") {

        rect(
            20, H - 65,
            85, 50,
            "#172e3a"
        );

        rect(
            115, H - 65,
            85, 50,
            "#172e3a"
        );

        textoPenaltis012(
            "←",
            62, H - 30,
            28,
            "#ffffff"
        );

        textoPenaltis012(
            "→",
            157, H - 30,
            28,
            "#ffffff"
        );
    }

    rect(
        W - 235,
        H - 65,
        215, 50,
        p.estado === "forca"
            ? "#c19b34"
            : "#347e57"
    );

    textoPenaltis012(
        p.estado === "forca"
            ? "CHUTAR!"
            : "CONFIRMAR MIRA",
        W - 127,
        H - 33,
        18,
        "#ffffff"
    );
}

// ============================================
// RESULTADO VISUAL
// ============================================

function desenharResultadoChute012() {

    const p = penaltis012;

    if (
        p.estado !== "resultadoChute"
    ) return;

    const gol = p.resultado === "GOOOOL!";

    rect(
        245, 335,
        470, 95,
        "#172e3a"
    );

    textoPenaltis012(
        p.resultado,
        W / 2,
        378,
        34,
        gol ? "#ffda42" : "#ff7474"
    );

    let mensagem;

    if (gol) {

        mensagem = p.perfeita
            ? "COBRANCA PERFEITA! +150 PTS"
            : "+100 PTS";

        if (p.combo % 5 === 0) {

            mensagem =
                "COMBO x" + p.combo +
                "  BONUS +250 PTS";
        }

    } else {

        mensagem =
            "CHANCES RESTANTES: " +
            p.chances;
    }

    textoPenaltis012(
        mensagem,
        W / 2,
        410,
        16,
        "#ffffff"
    );
}

// ============================================
// DESENHO PRINCIPAL
// ============================================

function desenharPenaltis012() {

    ctx.save();

    fundoPenaltis012();

    desenharGol012();

    desenharGoleiro012();

    desenharMira012();

    desenharCobrador012();

    desenharBola012();

    for (
        const c of penaltis012.particulas
    ) {

        rect(
            c.x, c.y,
            6, 8,
            c.cor
        );
    }

    hudPenaltis012();

    desenharForca012();

    desenharResultadoChute012();

    botoesPenaltis012();

    ctx.restore();
}

// ============================================
// TECLADO
// ============================================

window.addEventListener(
    "keydown",
    e => {

        if (!penaltis012.ativo) return;

        const comandos = [
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Space",
            "Enter",
            "KeyA",
            "KeyD"
        ];

        if (
            !comandos.includes(e.code)
        ) return;

        e.preventDefault();

        e.stopImmediatePropagation();

        if (e.repeat) return;

        if (
            e.code === "ArrowLeft" ||
            e.code === "KeyA"
        ) {

            moverMira012(-1);

        } else if (
            e.code === "ArrowRight" ||
            e.code === "KeyD"
        ) {

            moverMira012(1);

        } else if (
            e.code === "ArrowUp" ||
            e.code === "ArrowDown"
        ) {

            moverMira012(
                e.code === "ArrowUp"
                    ? -1
                    : 1
            );

        } else {

            acaoPenaltis012();
        }
    },
    true
);

// ============================================
// MOUSE E CELULAR
// ============================================

canvas.addEventListener(
    "pointerdown",
    e => {

        if (!penaltis012.ativo) return;

        const p = penaltis012;

        if (
            p.estado !== "mira" &&
            p.estado !== "forca"
        ) return;

        e.preventDefault();

        e.stopImmediatePropagation();

        const r =
            canvas.getBoundingClientRect();

        const x =
            (e.clientX - r.left) *
            W / r.width;

        const y =
            (e.clientY - r.top) *
            H / r.height;

        if (p.estado === "mira") {

            const alvo =
                alvosPenaltis012.findIndex(
                    a => Math.hypot(
                        a.x - x,
                        a.y - y
                    ) < 45
                );

            if (alvo >= 0) {

                p.mira = alvo;

                criaSound("select");

                return;
            }
        }

        if (y >= H - 75) {

            if (x >= W - 245) {

                acaoPenaltis012();

            } else if (
                p.estado === "mira"
            ) {

                if (x < 110) {

                    moverMira012(-1);

                } else if (x < 210) {

                    moverMira012(1);
                }
            }
        }
    },
    true
);

// ============================================
// FINAL DA PARTIDA
// ============================================

function terminarPenaltis012() {

    const p = penaltis012;

    if (p.estado === "fim") return;

    p.estado = "fim";

    if (p.pontos > p.recorde) {

        p.recorde = p.pontos;

        p.novoRecorde = true;

        salvarRecordePenaltis012();
    }

    if (!p.creditado) {

        p.creditado = true;

        if (p.origem === "aventura") {

            coins += p.moedas;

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

            dadosArcade011.moedas +=
                p.moedas;

            salvarArcade011();
        }
    }

    if (!modoTeste083) {

        registrarRanking011("penaltis", {
            nome: perfil082.nome || "Cria",
            pontos: p.pontos,
            moedas: p.moedas,
            obstaculos: p.gols
        });
    }

    mostrarResultadoPenaltis012();
}

// ============================================
// TELA FINAL
// ============================================

function mostrarResultadoPenaltis012() {

    const p = penaltis012;

    const arcade = p.origem === "arcade";

    const saldo = arcade
        ? dadosArcade011.moedas
        : coins;

    const aproveitamento =
        p.chutes > 0
            ? Math.round(
                p.gols / p.chutes * 100
            )
            : 0;

    const menu =
        document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            CRAQUE DO RIO
        </div>

        <h1>FIM DE JOGO!</h1>

        <h2 style="
            font-size:38px;
            color:#ffda42
        ">
            ${p.pontos} PTS
        </h2>

        <p style="color:#ffda42">
            ${p.novoRecorde
                ? "🏆 NOVO RECORDE!"
                : "RECORDE: " + p.recorde}
        </p>

        <p>
            ⚽ Gols: ${p.gols}
            | Chutes: ${p.chutes}
        </p>

        <p>
            Aproveitamento:
            ${aproveitamento}%
        </p>

        <p>
            Maior combo: ${p.maiorCombo}
        </p>

        <p>
            Goleiro:
            ${goleirosPenaltis012[p.nivel].nome}
        </p>

        <div style="
            background:#172e3a;
            border:2px solid #527482;
            padding:12px;
            border-radius:8px
        ">

            <p>
                Saldo anterior:
                R$ ${p.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas: + R$ ${p.moedas}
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
            <button onclick="repetirPenaltis012()">
                JOGAR NOVAMENTE
            </button>
        ` : ""}

        <button onclick="sairPenaltis012()">
            ${arcade
                ? "VOLTAR AO ARCADE"
                : "VOLTAR A AVENTURA"}
        </button>
    `;
}

function repetirPenaltis012() {

    if (
        penaltis012.origem !== "arcade" ||
        penaltis012.estado !== "fim"
    ) return;

    abrirPenaltis012(null);

    iniciarPenaltis012();
}

function sairPenaltis012() {

    const origem = penaltis012.origem;

    penaltis012.ativo = false;

    penaltis012.estado = "inicio";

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
// ENTRADA SECRETA DO MARACANA
// ============================================

configuracaoSegredos011[5] = {
    nome: "Craque do Rio",
    posicoes: [650, 2400, 4200],
    secreta: 2
};

const abrirFestivalAntesPenaltis012 =
    abrirFestival011;

abrirFestival011 = function (manilha) {

    if (
    manilha &&
    (
        manilha.fase === 5 ||
        (
            typeof faseMaracana010 !== "undefined" &&
            faseMaracana010
        )
    )
) {

        abrirPenaltis012(manilha);

        return;
    }

    abrirFestivalAntesPenaltis012(
        manilha
    );
};

// ============================================
// INTEGRACAO COM ARCADE
// ============================================

const jogarArcadeAntesPenaltis012 =
    jogarArcade011;

jogarArcade011 = function (id) {

    if (id === "penaltis") {

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirPenaltis012(null);

        return;
    }

    jogarArcadeAntesPenaltis012(id);
};

// ============================================
// RANKING
// ============================================

const rankingAntesPenaltis012 =
    abrirRanking011;

abrirRanking011 = function (id) {

    rankingAntesPenaltis012(id);

    if (id !== "penaltis") return;

    document.querySelectorAll(
        ".tabelaArcade011 th"
    ).forEach(coluna => {

        if (
            coluna.textContent.includes(
                "PASSAGENS"
            )
        ) {

            coluna.textContent = "GOLS";
        }
    });
};

// ============================================
// LOOP PRINCIPAL
// ============================================

const atualizarAntesPenaltis012 =
    update;

update = function (...args) {

    if (penaltis012.ativo) {

        atualizarPenaltis012();

        return;
    }

    atualizarAntesPenaltis012(...args);
};

const desenharAntesPenaltis012 =
    draw;

draw = function (...args) {

    if (penaltis012.ativo) {

        desenharPenaltis012();

        return;
    }

    desenharAntesPenaltis012(...args);
};

canvas.style.touchAction = "none";

console.log(
    "SUPER CRIA 0.12.1 - CRAQUE DO RIO"
);
