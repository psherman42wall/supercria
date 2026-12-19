// ============================================
// SUPER CRIA 0.11.5
// NA REGUA - DESAFIO DO BARBEIRO
// ============================================

const CHAVE_BARBEIRO011 = "super_cria_barbeiro_v1";

const ferramentas011 = [

    { nome: "TESOURA", tipo: "tesoura" },
    { nome: "MAQUINA", tipo: "maquina" },
    { nome: "AGUA", tipo: "agua" },
    { nome: "PENTE", tipo: "pente" },
    { nome: "ESCOVA", tipo: "escova" },
    { nome: "GEL", tipo: "gel" }

];

const cortes011 = [

    "DEGRADE",
    "CORTE SOCIAL",
    "MOICANO",
    "NEVADO",
    "REFLEXO",
    "CORTE DO CRIA",
    "CORTE AMERICANO",
    "CORTE MILITAR"

];

let barbeiro011 = {

    ativo: false,
    estado: "inicio",
    origem: "aventura",

    pontos: 0,
    moedas: 0,
    clientes: 0,
    acertos: 0,
    combo: 0,

    tempo: 300,
    tempoMaximo: 300,

    corte: 0,
    pele: 0,
    etapa: 0,
    etapasTotal: 5,

    pedido: 0,
    ordem: [],
    botoes: [],

    frame: 0,
    feedback: "",
    feedbackTempo: 0,

    recorde: 0,
    novoRecorde: false,
    creditado: false,

    saldoInicial: 0,
    ultimoComando: 0,
    pausaCliente: 0,

    motivo: "",
    manilha: null

};

// ============================================
// RECORDE LOCAL
// ============================================

function recordeBarbeiro011() {

    try {

        const valor = Number(

            localStorage.getItem(
                CHAVE_BARBEIRO011
            )

        );

        return Number.isFinite(valor)
            ? Math.max(0, valor)
            : 0;

    } catch (erro) {

        return 0;
    }
}

function salvarRecordeBarbeiro011() {

    if (modoTeste083) return;

    try {

        localStorage.setItem(

            CHAVE_BARBEIRO011,

            barbeiro011.recorde
        );

    } catch (erro) {

        console.warn("Recorde nao salvo.");
    }
}

// ============================================
// DIFICULDADE PROGRESSIVA
// ============================================

function dificuldadeBarbeiro011() {

    const clientes = barbeiro011.clientes;

    if (clientes < 3) {

        return {
            quantidade: 3,
            recuperar: 90
        };
    }

    if (clientes < 6) {

        return {
            quantidade: 4,
            recuperar: 78
        };
    }

    if (clientes < 10) {

        return {
            quantidade: 5,
            recuperar: 66
        };
    }

    if (clientes < 15) {

        return {
            quantidade: 6,
            recuperar: 54
        };
    }

    if (clientes < 20) {

        return {
            quantidade: 6,
            recuperar: 42
        };
    }

    return {
        quantidade: 6,
        recuperar: 36
    };
}

// ============================================
// EMBARALHAR FERRAMENTAS
// ============================================

function embaralharBarbeiro011() {

    const b = barbeiro011;

    const dificuldade =
        dificuldadeBarbeiro011();

    const anterior = b.ordem.join(",");

    const nova = Array.from(

        { length: dificuldade.quantidade },

        (_, i) => i
    );

    for (let i = nova.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [nova[i], nova[j]] =
            [nova[j], nova[i]];
    }

    // Impede que a ordem inteira se repita

    if (nova.join(",") === anterior) {

        nova.push(nova.shift());
    }

    b.ordem = nova;

    // Escolhe um comando diferente

    const possibilidades = nova.filter(

        id => id !== b.pedido
    );

    b.pedido = possibilidades[

        Math.floor(
            Math.random() * possibilidades.length
        )
    ];

    b.ultimoComando = b.frame;
}

// ============================================
// NOVO CLIENTE
// ============================================

function novoClienteBarbeiro011() {

    const b = barbeiro011;

    const corteAnterior = b.corte;

    do {

        b.corte = Math.floor(

            Math.random() * cortes011.length
        );

    } while (b.corte === corteAnterior);

    b.pele = Math.floor(Math.random() * 4);

    b.etapa = 0;

    b.etapasTotal = Math.min(

        8,

        5 + Math.floor(b.clientes / 5)
    );

    embaralharBarbeiro011();
}

// ============================================
// ABRIR MINIGAME
// ============================================

function abrirBarbeiro011(manilha = null) {

    running = false;

    Object.keys(keys).forEach(k => {

        keys[k] = false;
    });

    Object.assign(barbeiro011, {

        ativo: true,
        estado: "inicio",

        origem: manilha
            ? "aventura"
            : "arcade",

        pontos: 0,
        moedas: 0,
        clientes: 0,
        acertos: 0,
        combo: 0,

        tempo: 300,
        tempoMaximo: 300,

        corte: 0,
        pele: 0,
        etapa: 0,
        etapasTotal: 5,

        pedido: 0,
        ordem: [],
        botoes: [],

        frame: 0,
        feedback: "",
        feedbackTempo: 0,

        recorde: recordeBarbeiro011(),

        novoRecorde: false,
        creditado: false,

        saldoInicial: manilha

            ? coins

            : dadosArcade011.moedas,

        ultimoComando: 0,
        pausaCliente: 0,
        motivo: "",
        manilha: manilha

    });

    const descoberta = manilha

        ? descobrirArcade011("cortes")

        : false;

    novoClienteBarbeiro011();

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            MUNDO SECRETO 02
        </div>

        <div style="font-size:60px">💈</div>

        <h1>NA REGUA!</h1>

        <p>
            Bem-vindo ao desafio do barbeiro, cria!
        </p>

        <p>
            Toque na ferramenta solicitada.
        </p>

        <p>
            As ferramentas mudam de lugar!
        </p>

        <p>
            Cada acerto recupera tempo.
        </p>

        <p>
            Uma chance. Clientes infinitos.
        </p>

        <p style="color:#ffda42">
            RECORDE: ${barbeiro011.recorde} PTS
        </p>

        ${descoberta ? `

            <p style="color:#8ce3a3">
                NOVO MINIGAME LIBERADO NO ARCADE!
            </p>

        ` : ""}

        <button onclick="iniciarBarbeiro011()">
            PARTIU TRABALHAR!
        </button>
    `;
}

function iniciarBarbeiro011() {

    if (!barbeiro011.ativo) return;

    if (barbeiro011.estado !== "inicio") return;

    barbeiro011.estado = "jogando";

    document.getElementById("menu")
        .style.display = "none";

    criaSound("select");
}

// ============================================
// EFEITOS SONOROS
// ============================================

function somFerramenta011(id) {

    if (

        typeof audio085 === "undefined" ||

        !audio085 ||

        !soundEnabled

    ) return;

    const t = audio085.currentTime;

    switch (id) {

        // Tesoura

        case 0:

            ruido085(

                .06, .16, 3500,

                "highpass",

                canalEfeitos085, t
            );

            break;

        // Maquina

        case 1:

            nota085(

                105, .18, .08,

                "sawtooth",

                canalEfeitos085, t
            );

            break;

        // Agua

        case 2:

            ruido085(

                .20, .12, 2200,

                "bandpass",

                canalEfeitos085, t
            );

            break;

        // Pente

        case 3:

            nota085(

                700, .06, .08,

                "triangle",

                canalEfeitos085, t
            );

            break;

        // Escova

        case 4:

            ruido085(

                .12, .08, 1300,

                "bandpass",

                canalEfeitos085, t
            );

            break;

        // Gel

        case 5:

            nota085(

                350, .12, .08,

                "sine",

                canalEfeitos085, t,

                650
            );

            break;
    }
}

// ============================================
// RECEBER COMANDO
// ============================================

function comandoBarbeiro011(id) {

    const b = barbeiro011;

    if (

        !b.ativo ||

        b.estado !== "jogando" ||

        b.pausaCliente > 0

    ) return;

    // Uma escolha errada encerra a partida

    if (id !== b.pedido) {

        terminarBarbeiro011(

            "FERRAMENTA ERRADA!"
        );

        return;
    }

    const dificuldade =
        dificuldadeBarbeiro011();

    const rapido =

        b.frame - b.ultimoComando <= 45;

    b.pontos += rapido ? 20 : 10;

    b.moedas++;

    b.acertos++;
    b.combo++;
    b.etapa++;

    // Recupera parte do tempo

    b.tempo = Math.min(

        b.tempoMaximo,

        b.tempo + dificuldade.recuperar
    );

    b.feedback = rapido

        ? "PERFEITO!"

        : "BOA, CRIA!";

    b.feedbackTempo = 30;

    somFerramenta011(id);

    // Bonus de combo

    if (b.combo % 10 === 0) {

        b.pontos += 100;

        b.moedas += 10;

        b.feedback = "COMBO x" + b.combo;

        criaSound("power");
    }

    // Cliente finalizado

    if (b.etapa >= b.etapasTotal) {

        b.clientes++;

        b.pontos += 50;

        b.moedas += 5;

        // Bonus de dois segundos

        b.tempo = Math.min(

            b.tempoMaximo,

            b.tempo + 120
        );

        b.feedback = "TA NA REGUA!";

        b.feedbackTempo = 45;

        b.pausaCliente = 45;

        criaSound("win");

        return;
    }

    // Muda os comandos e as posicoes

    embaralharBarbeiro011();
}

// ============================================
// ATUALIZACAO DO TEMPO
// ============================================

function atualizarBarbeiro011() {

    const b = barbeiro011;

    if (b.estado !== "jogando") return;

    b.frame++;

    if (b.feedbackTempo > 0) {

        b.feedbackTempo--;
    }

    // Pausa breve para mostrar o corte pronto

    if (b.pausaCliente > 0) {

        b.pausaCliente--;

        if (b.pausaCliente === 0) {

            novoClienteBarbeiro011();
        }

        return;
    }

    // Cronometro continuo

    b.tempo--;

    // Alerta sonoro

    if (

        b.tempo < 90 &&

        b.frame % 30 === 0

    ) {

        criaSound("select");
    }

    if (b.tempo <= 0) {

        b.tempo = 0;

        terminarBarbeiro011(

            "O TEMPO ACABOU!"
        );
    }
}

// ============================================
// CENARIO DA BARBEARIA
// ============================================

function fundoBarbeiro011() {

    rect(0, 0, W, H, "#c6af91");

    rect(0, 310, W, 100, "#876c55");

    rect(0, 305, W, 8, "#604b3c");

    // Piso quadriculado

    for (let y = 0; y < 4; y++) {

        for (let x = 0; x < 20; x++) {

            rect(

                x * 48,

                410 + y * 40,

                48, 40,

                (x + y) % 2 === 0

                    ? "#ddd7ca"

                    : "#50585d"
            );
        }
    }

    // Espelho

    rect(65, 65, 340, 340, "#6d4f3a");

    rect(77, 77, 316, 316, "#99bac5");

    artPolygon([

        [85, 170],
        [180, 77],
        [230, 77],
        [85, 230]

    ], "#c8dce2");

    // Prateleira

    rect(470, 80, 450, 12, "#72523c");

    for (let i = 0; i < 8; i++) {

        const cores = [

            "#d45b4e",
            "#e5dcc8",
            "#438ba7",
            "#70a17b"

        ];

        rect(

            490 + i * 52,

            52,

            22, 28,

            cores[i % 4]
        );

        rect(

            496 + i * 52,

            45,

            10, 7,

            "#e5e6e5"
        );
    }
}

// ============================================
// DESENHAR CLIENTE
// ============================================

function desenharCliente011() {

    const b = barbeiro011;

    const peles = [

        "#edc29d",
        "#b77d52",
        "#8e5c40",
        "#d79e73"

    ];

    const pele = peles[b.pele];

    const progresso =

        b.etapa / b.etapasTotal;

    ctx.save();

    ctx.translate(235, 305);

    // Cadeira

    rect(-105, -5, 210, 135, "#713e36");

    rect(-95, 5, 190, 115, "#a65a4b");

    rect(-20, 130, 40, 50, "#a6b0b5");

    rect(-80, 175, 160, 12, "#c2c9cb");

    // Capa

    artPolygon([

        [-55, -35],
        [55, -35],
        [110, 105],
        [-110, 105]

    ], "#233540");

    artPolygon([

        [-35, -25],
        [-65, 95],
        [-45, 95],
        [-15, -25]

    ], "#405461");

    // Pescoco

    rect(-22, -60, 44, 30, pele);

    // Cabeca

    rect(-60, -180, 120, 125, pele);

    rect(-69, -125, 12, 28, pele);

    rect(57, -125, 12, 28, pele);

    // Transformacao do cabelo

    let corCabelo = "#302923";

    if (b.corte === 3 && progresso > .5) {

        corCabelo = "#e8e9e7";
    }

    const altura = Math.max(

        15,

        48 - progresso * 28
    );

    rect(

        -65,

        -180 - altura + 18,

        130,

        altura,

        corCabelo
    );

    const lateral = Math.max(

        5,

        40 - progresso * 35
    );

    rect(-65, -175, 14, lateral, corCabelo);

    rect(51, -175, 14, lateral, corCabelo);

    // Moicano

    if (b.corte === 2 && progresso > .5) {

        rect(-20, -220, 40, 50, corCabelo);
    }

    // Reflexo

    if (b.corte === 4 && progresso > .5) {

        for (let i = 0; i < 5; i++) {

            rect(

                -48 + i * 22,

                -193,

                6, 13,

                "#d8c396"
            );
        }
    }

    // Olhos

    rect(-37, -130, 15, 11, "#ffffff");

    rect(22, -130, 15, 11, "#ffffff");

    rect(-30, -130, 6, 11, "#262c30");

    rect(26, -130, 6, 11, "#262c30");

    // Nariz

    rect(-5, -115, 10, 20, "#a16e4d");

    // Expressao

    if (b.pausaCliente > 0) {

        rect(-22, -85, 44, 12, "#ffffff");

        rect(-22, -89, 44, 4, "#744a36");

    } else {

        rect(-15, -82, 30, 5, "#744a36");
    }

    text(

        "SUPER CRIA",

        -62, 40, 20, "#e3d6bc"
    );

    ctx.restore();
}

// ============================================
// ICONES DAS FERRAMENTAS EM PIXEL ART
// ============================================

function desenharFerramenta011(id, x, y, escala = 1) {

    ctx.save();

    ctx.translate(x, y);

    ctx.scale(escala, escala);

    switch (id) {

        // TESOURA

        case 0:

            circle(-15, 18, 13, "#d95b51");

            circle(15, 18, 13, "#d95b51");

            circle(-15, 18, 6, "#294653");

            circle(15, 18, 6, "#294653");

            artPolygon([

                [-19, 8],
                [22, -34],
                [13, 3],
                [-7, 14]

            ], "#e0e5e7");

            artPolygon([

                [19, 8],
                [-22, -34],
                [-13, 3],
                [7, 14]

            ], "#aebdc4");

            circle(0, 0, 4, "#66767e");

            break;

        // MAQUINA

        case 1:

            rect(-17, -20, 34, 48, "#30383e");

            rect(-13, -15, 26, 34, "#617780");

            rect(-21, -29, 42, 12, "#d6dfe1");

            for (let i = 0; i < 7; i++) {

                rect(

                    -20 + i * 6,

                    -35,

                    3, 9,

                    "#b4c4ca"
                );
            }

            rect(-4, 3, 8, 14, "#e0b94c");

            break;

        // AGUA

        case 2:

            rect(-17, -5, 34, 35, "#59b6df");

            rect(-12, -13, 24, 10, "#89d4ec");

            rect(-7, -23, 14, 12, "#e3e8e8");

            rect(-7, -28, 28, 8, "#d6dfe1");

            rect(-10, 4, 20, 16, "#d7f2ff");

            circle(29, -25, 3, "#a9e7ff");

            circle(37, -19, 3, "#a9e7ff");

            break;

        // PENTE

        case 3:

            rect(-32, -20, 64, 12, "#e0ae4e");

            for (let i = 0; i < 10; i++) {

                rect(

                    -30 + i * 6,

                    -8,

                    3, 30,

                    "#e0ae4e"
                );
            }

            break;

        // ESCOVA

        case 4:

            rect(-7, -4, 14, 36, "#a8734a");

            rect(-24, -30, 48, 30, "#c08e5c");

            for (let i = 0; i < 7; i++) {

                rect(

                    -21 + i * 6,

                    -36,

                    3, 12,

                    "#3c3430"
                );
            }

            break;

        // GEL

        case 5:

            rect(-24, -8, 48, 36, "#65a984");

            rect(-27, -20, 54, 14, "#dfe5df");

            rect(-17, 0, 34, 18, "#e5ebd8");

            rect(-9, 5, 18, 4, "#568a6d");

            break;
    }

    ctx.restore();
}

// ============================================
// TEXTO CENTRALIZADO
// ============================================

function textoCentroBarbeiro011(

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
// HUD DO MINIGAME
// ============================================

function hudBarbeiro011() {

    const b = barbeiro011;

    rect(0, 0, W, 48, "#172e3a");

    text(

        "PTS: " + b.pontos,

        18, 31, 20, "#ffda42"
    );

    text(

        "R$ " + b.moedas,

        230, 31, 20, "#ffda42"
    );

    text(

        "CLIENTES: " + b.clientes,

        410, 31, 18, "#ffffff"
    );

    text(

        "COMBO x" + b.combo,

        650, 31, 18, "#ffffff"
    );

    text(

        "♥ 1",

        875, 31, 20, "#ff7474"
    );
}

// ============================================
// PEDIDO E BARRA DE TEMPO
// ============================================

function painelPedido011() {

    const b = barbeiro011;

    rect(445, 108, 480, 155, "#172e3a");

    rect(451, 114, 468, 143, "#fff1d9");

    textoCentroBarbeiro011(

        "PEDIDO DO CLIENTE",

        685, 138, 15, "#766653"
    );

    textoCentroBarbeiro011(

        cortes011[b.corte],

        685, 164, 23, "#263b46"
    );

    textoCentroBarbeiro011(

        b.pausaCliente > 0

            ? "CORTE FINALIZADO!"

            : ferramentas011[b.pedido].nome + "!",

        685, 212, 32, "#263b46"
    );

    textoCentroBarbeiro011(

        "ETAPA " + b.etapa + "/" + b.etapasTotal,

        685, 242, 15, "#766653"
    );

    // Barra de tempo

    const proporcao = Math.max(

        0,

        b.tempo / b.tempoMaximo
    );

    const cor = proporcao > .5

        ? "#67c58a"

        : proporcao > .25

            ? "#edbd48"

            : "#ed6464";

    rect(445, 280, 480, 27, "#172e3a");

    rect(450, 285, 470, 17, "#405663");

    rect(

        450, 285,

        470 * proporcao,

        17, cor
    );

    textoCentroBarbeiro011(

        (b.tempo / 60).toFixed(1) + "s",

        685, 330, 18, "#ffffff"
    );

    // Feedback de acerto

    if (b.feedbackTempo > 0) {

        rect(65, 355, 340, 36, "#172e3a");

        textoCentroBarbeiro011(

            b.feedback,

            235, 380, 22, "#ffda42"
        );
    }
}

// ============================================
// BOTOES DENTRO DO CANVAS
// ============================================

function desenharBotoesBarbeiro011() {

    const b = barbeiro011;

    b.botoes = [];

    const quantidade = b.ordem.length;

    if (!quantidade) return;

    const colunas = quantidade <= 3 ? 3 : 3;

    const largura = 146;
    const altura = quantidade <= 3 ? 145 : 91;

    const espaco = 12;

    const inicioX = 454;
    const inicioY = 340;

    for (let i = 0; i < quantidade; i++) {

        const id = b.ordem[i];

        const coluna = i % colunas;

        const linha = Math.floor(i / colunas);

        const x = inicioX +

            coluna * (largura + espaco);

        const y = inicioY +

            linha * (altura + espaco);

        b.botoes.push({

            id: id,

            x: x,
            y: y,

            w: largura,
            h: altura
        });

        rect(

            x, y,

            largura, altura,

            "#152c38"
        );

        rect(

            x + 3, y + 3,

            largura - 6,

            altura - 6,

            "#365565"
        );

        desenharFerramenta011(

            id,

            x + largura / 2,

            y + altura * .40,

            quantidade <= 3 ? 1.15 : .75
        );

        textoCentroBarbeiro011(

            ferramentas011[id].nome,

            x + largura / 2,

            y + altura - 13,

            15, "#ffffff"
        );
    }
}

// ============================================
// DESENHO COMPLETO
// ============================================

function desenharBarbeiro011() {

    ctx.save();

    fundoBarbeiro011();

    desenharCliente011();

    hudBarbeiro011();

    painelPedido011();

    desenharBotoesBarbeiro011();

    // Alerta visual de tempo acabando

    if (

        barbeiro011.tempo < 75 &&

        barbeiro011.estado === "jogando"

    ) {

        ctx.strokeStyle = "#ed5252";

        ctx.lineWidth = 8;

        ctx.globalAlpha =

            .4 + Math.sin(
                barbeiro011.frame / 5
            ) * .3;

        ctx.strokeRect(4, 4, W - 8, H - 8);
    }

    ctx.restore();
}

// ============================================
// CONTROLE MOBILE E MOUSE
// ============================================

canvas.addEventListener("pointerdown", e => {

    const b = barbeiro011;

    if (!b.ativo) return;

    if (b.estado !== "jogando") return;

    e.preventDefault();

    e.stopImmediatePropagation();

    const limites =

        canvas.getBoundingClientRect();

    const x =

        (e.clientX - limites.left) *

        W / limites.width;

    const y =

        (e.clientY - limites.top) *

        H / limites.height;

    const botao = b.botoes.find(item =>

        x >= item.x &&

        x <= item.x + item.w &&

        y >= item.y &&

        y <= item.y + item.h
    );

    if (botao) {

        comandoBarbeiro011(botao.id);
    }

}, true);

// Controle opcional pelo teclado:
// Numeros de 1 a 6 representam as posicoes.

window.addEventListener("keydown", e => {

    if (!barbeiro011.ativo) return;

    const numero = Number(e.key);

    if (

        Number.isInteger(numero) &&

        numero >= 1 && numero <= 6

    ) {

        e.preventDefault();

        e.stopImmediatePropagation();

        if (e.repeat) return;

        const id =

            barbeiro011.ordem[numero - 1];

        if (id !== undefined) {

            comandoBarbeiro011(id);
        }
    }

}, true);

// ============================================
// FIM DA PARTIDA
// ============================================

function terminarBarbeiro011(motivo) {

    const b = barbeiro011;

    if (b.estado !== "jogando") return;

    b.estado = "resultado";

    b.motivo = motivo;

    criaSound("damage");

    if (b.pontos > b.recorde) {

        b.recorde = b.pontos;

        b.novoRecorde = true;

        salvarRecordeBarbeiro011();
    }

    if (!b.creditado) {

        b.creditado = true;

        if (b.origem === "aventura") {

            coins += b.moedas;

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

            dadosArcade011.moedas += b.moedas;

            salvarArcade011();
        }
    }

    if (!modoTeste083) {

        registrarRanking011("cortes", {

            nome: perfil082.nome || "Cria",

            pontos: b.pontos,

            moedas: b.moedas,

            obstaculos: b.clientes
        });
    }

    mostrarResultadoBarbeiro011();
}

// ============================================
// TELA DE RESULTADOS
// ============================================

function mostrarResultadoBarbeiro011() {

    const b = barbeiro011;

    const arcade = b.origem === "arcade";

    const saldo = arcade

        ? dadosArcade011.moedas

        : coins;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            NA REGUA
        </div>

        <h1>FIM DO EXPEDIENTE!</h1>

        <p style="color:#ff7474">
            ${b.motivo}
        </p>

        <h2 style="font-size:38px;color:#ffda42">
            ${b.pontos} PTS
        </h2>

        <p style="color:#ffda42">

            ${b.novoRecorde

                ? "🏆 NOVO RECORDE!"

                : "RECORDE: " + b.recorde}

        </p>

        <p>
            Clientes atendidos: ${b.clientes}
        </p>

        <p>
            Comandos corretos: ${b.acertos}
        </p>

        <p>
            Combo: x${b.combo}
        </p>

        <div style="
            background:#172e3a;
            border:2px solid #527482;
            padding:12px;
            border-radius:8px;
        ">

            <p>
                Saldo anterior: R$ ${b.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas conquistadas: + R$ ${b.moedas}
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

            <button onclick="repetirBarbeiro011()">
                JOGAR NOVAMENTE
            </button>

        ` : ""}

        <button onclick="sairBarbeiro011()">

            ${arcade

                ? "VOLTAR AO ARCADE"

                : "VOLTAR A AVENTURA"}

        </button>
    `;
}

// ============================================
// REPETIR PARTIDA
// ============================================

function repetirBarbeiro011() {

    if (

        barbeiro011.origem !== "arcade" ||

        barbeiro011.estado !== "resultado"

    ) return;

    abrirBarbeiro011(null);

    iniciarBarbeiro011();
}

// ============================================
// SAIR DO MINIGAME
// ============================================

function sairBarbeiro011() {

    const origem = barbeiro011.origem;

    barbeiro011.ativo = false;

    barbeiro011.estado = "inicio";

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
// MANILHAS DA BARBEARIA
// ============================================

configuracaoSegredos011[2] = {

    nome: "Na Regua",

    posicoes: [650, 2300, 4050],

    secreta: 2
};

// Direciona a entrada secreta da fase 2
// para o minigame correto.

const abrirFestivalAntesBarbeiro011 =

    abrirFestival011;

abrirFestival011 = function (manilha) {

    if (manilha && faseAtual083() === 2) {

        abrirBarbeiro011(manilha);

        return;
    }

    abrirFestivalAntesBarbeiro011(manilha);
};

// ============================================
// INTEGRACAO COM O ARCADE
// ============================================

const jogarArcadeAntesBarbeiro011 =

    jogarArcade011;

jogarArcade011 = function (id) {

    if (id === "cortes") {

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirBarbeiro011(null);

        return;
    }

    jogarArcadeAntesBarbeiro011(id);
};

// Corrige o nome da coluna do ranking

const rankingAntesBarbeiro011 =

    abrirRanking011;

abrirRanking011 = function (id) {

    rankingAntesBarbeiro011(id);

    if (id !== "cortes") return;

    const colunas = document.querySelectorAll(

        ".tabelaArcade011 th"
    );

    colunas.forEach(coluna => {

        if (coluna.textContent.includes("PASSAGENS")) {

            coluna.textContent = "CLIENTES";
        }
    });
};

// ============================================
// INTEGRACAO COM O LOOP PRINCIPAL
// ============================================

const atualizarAntesBarbeiro011 = update;

update = function (...args) {

    if (barbeiro011.ativo) {

        atualizarBarbeiro011();

        return;
    }

    atualizarAntesBarbeiro011(...args);
};

const desenharAntesBarbeiro011 = draw;

draw = function (...args) {

    if (barbeiro011.ativo) {

        desenharBarbeiro011();

        return;
    }

    desenharAntesBarbeiro011(...args);
};

canvas.style.touchAction = "none";

console.log(

    "SUPER CRIA 0.11.5 - NA REGUA"
);