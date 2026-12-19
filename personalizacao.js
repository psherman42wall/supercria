
// ============================================
// SUPER CRIA 0.8.2 - MEU CRIA
// ============================================

const CHAVE_PERFIL082 = "super_cria_perfil_v1";

const modelos082 = [
    {
        nome: "Modelo 1",
        pele: "#efc29b",
        feminino: false
    },
    {
        nome: "Modelo 2",
        pele: "#a76c43",
        feminino: false
    },
    {
        nome: "Modelo 3",
        pele: "#efc29b",
        feminino: true
    },
    {
        nome: "Modelo 4",
        pele: "#a76c43",
        feminino: true
    }
];

const roupas082 = [
    {
        nome: "Flamengo",
        principal: "#d52d38",
        secundaria: "#25262a",
        estilo: "horizontal"
    },
    {
        nome: "Vasco",
        principal: "#25262a",
        secundaria: "#f5f2e9",
        estilo: "diagonal"
    },
    {
        nome: "Fluminense",
        principal: "#852d48",
        secundaria: "#30714f",
        estilo: "vertical"
    },
    {
        nome: "Botafogo",
        principal: "#f5f2e9",
        secundaria: "#25262a",
        estilo: "vertical"
    },
    {
        nome: "Brasil",
        principal: "#f1d044",
        secundaria: "#368a50",
        estilo: "gola"
    },
    {
        nome: "Praia",
        principal: "#53a5bb",
        secundaria: "#efcf87",
        estilo: "praia"
    },
    {
        nome: "Casual",
        principal: "#e7e0d1",
        secundaria: "#527b94",
        estilo: "gola"
    }
];

// ============================================
// PERFIL DO JOGADOR
// ============================================

let perfil082 = {
    nome: "Cria",
    modelo: 0,
    roupa: 5,
    cabelo: "preto",
    barbearia: false
};

function carregarPerfil082() {

    try {

        const salvo = JSON.parse(
            localStorage.getItem(CHAVE_PERFIL082)
        );

        if (!salvo) return;

        if (typeof salvo.nome === "string") {
            perfil082.nome = salvo.nome.slice(0, 18);
        }

        if (modelos082[salvo.modelo]) {
            perfil082.modelo = Number(salvo.modelo);
        }

        if (roupas082[salvo.roupa]) {
            perfil082.roupa = Number(salvo.roupa);
        }

        perfil082.barbearia =
            salvo.barbearia === true;

        if (
            perfil082.barbearia &&
            ["preto", "reflexo", "platinado"]
                .includes(salvo.cabelo)
        ) {

            perfil082.cabelo = salvo.cabelo;
        }

    } catch (erro) {

        console.warn(
            "Não foi possível carregar o perfil.",
            erro
        );
    }
}

function salvarPerfil082() {

    try {

        localStorage.setItem(
            CHAVE_PERFIL082,
            JSON.stringify(perfil082)
        );

        return true;

    } catch (erro) {

        console.warn(
            "Não foi possível salvar o perfil.",
            erro
        );

        return false;
    }
}

carregarPerfil082();

// ============================================
// CARACTERÍSTICAS DO PERSONAGEM
// ============================================

function corCabelo082() {

    if (perfil082.cabelo === "platinado") {
        return "#efeee7";
    }

    return "#242329";
}

currentCria = function () {

    const modelo = modelos082[perfil082.modelo];
    const roupa = roupas082[perfil082.roupa];

    return {
        ...crias[0],

        name: perfil082.nome || "Cria",

        skin: modelo.pele,

        shirt: roupa.principal,

        stripe: roupa.secundaria,

        hair: corCabelo082(),

        shorts: perfil082.roupa === 5
            ? "#d8ad69"
            : "#344452",

        shoes: "#e6e2d8",

        cap: false,

        speed: 1,

        jump: 1,

        doubleJump: false,

        phrase: "Partiu, cria!"
    };
};

// ============================================
// DESENHO PIXEL ART DO PERSONAGEM
// ============================================

function desenharCria082(
    g,
    andando = false,
    pulando = false,
    agachado = false,
    tick = 0
) {

    const m = modelos082[perfil082.modelo];
    const r = roupas082[perfil082.roupa];

    const pele = m.pele;
    const cabelo = corCabelo082();

    const passo = andando && !pulando
        ? Math.round(Math.sin(tick / 4) * 4)
        : 0;

    function R(x, y, w, h, cor) {

        g.fillStyle = cor;
        g.fillRect(x, y, w, h);
    }

    g.save();

    if (agachado) {
        g.scale(1, .75);
    }

    // Cabelo comprido dos modelos femininos

    if (m.feminino) {

        R(-16, -66, 31, 34, cabelo);

        R(-17, -57, 7, 28, cabelo);
    }

    // Cabeça

    R(-13, -64, 26, 25, pele);

    R(-16, -56, 4, 10, pele);

    R(13, -56, 4, 10, pele);

    // Sombra do rosto

    R(-13, -43, 26, 4, "#80533b55");

    // Cabelo

    R(-15, -70, 30, 11, cabelo);

    R(-12, -73, 24, 5, cabelo);

    R(-15, -60, 5, 7, cabelo);

    R(10, -60, 5, 5, cabelo);

    // Reflexo

    if (perfil082.cabelo === "reflexo") {

        R(-10, -71, 4, 9, "#d9b66b");

        R(0, -73, 4, 10, "#e6c887");

        R(9, -69, 3, 8, "#c9a15b");
    }

    // Olhos

    R(-7, -54, 4, 5, "#29282c");

    R(6, -54, 4, 5, "#29282c");

    R(-7, -54, 1, 1, "#ffffff");

    R(6, -54, 1, 1, "#ffffff");

    // Nariz e boca

    R(1, -49, 4, 3, "#85563d66");

    R(0, -44, 7, 2, "#754a38");

    // Pescoço

    R(-5, -39, 10, 6, pele);

    // Braços

    R(-20, -32, 7, 20, pele);

    R(13, -32, 7, 20, pele);

    // Camiseta

    R(-14, -36, 28, 26, r.principal);

    R(-20, -35, 8, 10, r.principal);

    R(12, -35, 8, 10, r.principal);

    // Estampas dos uniformes

    if (r.estilo === "horizontal") {

        R(-14, -31, 28, 6, r.secundaria);

        R(-14, -18, 28, 6, r.secundaria);

    } else if (r.estilo === "vertical") {

        for (let x = -12; x < 14; x += 10) {

            R(x, -36, 5, 26, r.secundaria);
        }

        if (perfil082.roupa === 2) {

            R(-13, -36, 2, 26, "#f1eee4");

            R(2, -36, 2, 26, "#f1eee4");
        }

    } else if (r.estilo === "diagonal") {

        g.fillStyle = r.secundaria;

        g.beginPath();

        g.moveTo(-14, -36);
        g.lineTo(-5, -36);
        g.lineTo(14, -19);
        g.lineTo(14, -10);
        g.lineTo(5, -10);
        g.lineTo(-14, -28);

        g.closePath();
        g.fill();

    } else if (r.estilo === "praia") {

        R(-14, -28, 28, 5, r.secundaria);

        R(-14, -15, 28, 3, "#f2eee0");

    } else {

        R(-7, -36, 14, 4, r.secundaria);

        R(-20, -28, 8, 3, r.secundaria);

        R(12, -28, 8, 3, r.secundaria);
    }

    // Detalhe da camisa

    R(7, -31, 4, 5, "#f5e9d2");

    // Bermuda

    const bermuda = perfil082.roupa === 5
        ? "#d8ad69"
        : "#344452";

    R(-13, -10, 12, 7, bermuda);

    R(1, -10, 12, 7, bermuda);

    // Pernas

    R(-11 + passo, -4, 8, 7, pele);

    R(3 - passo, -4, 8, 7, pele);

    // Calçados

    const calcado = perfil082.roupa === 5
        ? "#4287a8"
        : "#e6e2d8";

    R(-14 + passo, 2, 13, 5, calcado);

    R(1 - passo, 2, 13, 5, calcado);

    R(-14 + passo, 6, 13, 2, "#39444b");

    R(1 - passo, 6, 13, 2, "#39444b");

    g.restore();
}

// ============================================
// INTEGRAÇÃO COM O PERSONAGEM ORIGINAL
// ============================================

renderCria = function (
    c,
    andando,
    pulando,
    agachado,
    tick
) {

    desenharCria082(
        ctx,
        andando,
        pulando,
        agachado,
        tick
    );
};

// ============================================
// PRÉVIA DA PERSONALIZAÇÃO
// ============================================

function atualizarPrevia082() {

    const preview = document.getElementById(
        "preview082"
    );

    if (!preview) return;

    const g = preview.getContext("2d");

    g.clearRect(
        0, 0, preview.width, preview.height
    );

    g.imageSmoothingEnabled = false;

    // Fundo

    g.fillStyle = "#304650";

    g.fillRect(
        0, 0, preview.width, preview.height
    );

    // Círculo decorativo

    g.fillStyle = "#405d68";

    g.beginPath();

    g.arc(100, 90, 65, 0, Math.PI * 2);

    g.fill();

    // Sombra

    g.fillStyle = "#1d303a";

    g.beginPath();

    g.ellipse(
        100, 176,
        40, 7,
        0, 0, Math.PI * 2
    );

    g.fill();

    // Personagem ampliado

    g.save();

    g.translate(100, 163);

    g.scale(1.8, 1.8);

    desenharCria082(g);

    g.restore();

    const nome = document.getElementById(
        "nomePreview082"
    );

    if (nome) {

        nome.textContent =
            perfil082.nome || "Seu cria";
    }

    const detalhe = document.getElementById(
        "detalhePreview082"
    );

    if (detalhe) {

        detalhe.textContent =
            roupas082[perfil082.roupa].nome +
            " | " +
            perfil082.cabelo;
    }
}

// ============================================
// MENU DE PERSONALIZAÇÃO
// ============================================

function abrirPersonalizacao082() {

    running = false;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `
        <div class="personalizacao082">

            <h1>SUPER CRIA</h1>

            <div class="subtitulo082">
                AS AVENTURAS DO RJ
            </div>

            <div class="editor082">

                <div class="colunaPreview082">

                    <canvas
                        id="preview082"
                        width="200"
                        height="190">
                    </canvas>

                    <h2 id="nomePreview082"></h2>

                    <p id="detalhePreview082"></p>

                </div>

                <div class="opcoes082">

                    <label>QUAL É O SEU APELIDO?</label>

                    <input
                        id="nome082"
                        type="text"
                        maxlength="18"
                        autocomplete="off"
                        placeholder="Seu apelido">

                    <label>ESCOLHA SEU CRIA</label>

                    <div
                        id="modelos082"
                        class="gradeModelos082">
                    </div>

                    <label>MANDA O ESTILO</label>

                    <div
                        id="roupas082"
                        class="gradeRoupas082">
                    </div>

                    <label>NA RÉGUA</label>

                    <div
                        id="cabelos082"
                        class="gradeCabelos082">
                    </div>

                    <p id="avisoCabelo082"></p>

                </div>

            </div>

            <button
                class="partiu082"
                onclick="confirmarCria082()">

                PARTIU, CRIA!

            </button>

            <p id="statusPerfil082">
                Perfil salvo neste navegador
            </p>

        </div>
    `;

    const input = document.getElementById(
        "nome082"
    );

    input.value = perfil082.nome;

    input.addEventListener("input", () => {

        perfil082.nome = input.value.slice(0, 18);

        atualizarPrevia082();

        salvarPerfil082();
    });

    // Impede comandos do jogo durante a digitação

    input.addEventListener("keydown", e => {

        e.stopPropagation();
    });

    input.addEventListener("keyup", e => {

        e.stopPropagation();
    });

    atualizarOpcoes082();

    atualizarPrevia082();
}

// ============================================
// BOTÕES DE MODELOS
// ============================================

function atualizarOpcoes082() {

    const modelos = document.getElementById(
        "modelos082"
    );

    const roupas = document.getElementById(
        "roupas082"
    );

    const cabelos = document.getElementById(
        "cabelos082"
    );

    if (!modelos || !roupas || !cabelos) return;

    modelos.innerHTML = modelos082.map((m, i) => `

        <button
            class="opcao082
            ${perfil082.modelo === i ? "ativa082" : ""}"

            onclick="escolherModelo082(${i})">

            <canvas
                id="modeloPreview082-${i}"
                width="64"
                height="64">
            </canvas>

            <span>${m.nome}</span>

        </button>

    `).join("");

    roupas.innerHTML = roupas082.map((r, i) => `

        <button
            class="opcao082
            ${perfil082.roupa === i ? "ativa082" : ""}"

            onclick="escolherRoupa082(${i})">

            <canvas
                id="roupaPreview082-${i}"
                width="48"
                height="42">
            </canvas>

            <span>${r.nome}</span>

        </button>

    `).join("");

    const estilos = [
        { id: "preto", nome: "Preto" },
        { id: "reflexo", nome: "Reflexo" },
        { id: "platinado", nome: "Platinado" }
    ];

    cabelos.innerHTML = estilos.map((c, i) => `

        <button
            class="opcao082
            ${perfil082.cabelo === c.id
                ? "ativa082" : ""}"

            ${i > 0 && !perfil082.barbearia
                ? "disabled" : ""}

            onclick="escolherCabelo082('${c.id}')">

            ${i > 0 && !perfil082.barbearia
                ? "🔒 " : ""}

            ${c.nome}

        </button>

    `).join("");

    document.getElementById(
        "avisoCabelo082"
    ).textContent = perfil082.barbearia

        ? "Na régua! Todos os cabelos liberados."

        : "Conclua a barbearia para liberar novos estilos.";

    desenharMiniaturas082();
}

// ============================================
// MINIATURAS DOS MODELOS E ROUPAS
// ============================================

function desenharMiniaturas082() {

    const modeloOriginal = perfil082.modelo;

    const roupaOriginal = perfil082.roupa;

    modelos082.forEach((m, i) => {

        const c = document.getElementById(
            "modeloPreview082-" + i
        );

        if (!c) return;

        const g = c.getContext("2d");

        perfil082.modelo = i;

        g.clearRect(0, 0, 64, 64);

        g.save();

        g.translate(32, 60);

        g.scale(.75, .75);

        desenharCria082(g);

        g.restore();
    });

    perfil082.modelo = modeloOriginal;

    roupas082.forEach((r, i) => {

        const c = document.getElementById(
            "roupaPreview082-" + i
        );

        if (!c) return;

        const g = c.getContext("2d");

        perfil082.roupa = i;

        g.clearRect(0, 0, 48, 42);

        g.save();

        // Mostra somente a região da camiseta

        g.translate(24, 49);

        g.scale(1.05, 1.05);

        g.beginPath();

        g.rect(-22, -36, 44, 27);

        g.clip();

        desenharCria082(g);

        g.restore();
    });

    perfil082.roupa = roupaOriginal;
}

// ============================================
// ESCOLHAS DO JOGADOR
// ============================================

function escolherModelo082(i) {

    if (!modelos082[i]) return;

    perfil082.modelo = i;

    atualizarOpcoes082();

    atualizarPrevia082();

    salvarPerfil082();
}

function escolherRoupa082(i) {

    if (!roupas082[i]) return;

    perfil082.roupa = i;

    atualizarOpcoes082();

    atualizarPrevia082();

    salvarPerfil082();
}

function escolherCabelo082(cabelo) {

    if (
        !["preto", "reflexo", "platinado"]
            .includes(cabelo)
    ) return;

    if (
        cabelo !== "preto" &&
        !perfil082.barbearia
    ) return;

    perfil082.cabelo = cabelo;

    atualizarOpcoes082();

    atualizarPrevia082();

    salvarPerfil082();
}

function confirmarCria082() {

    perfil082.nome =
        perfil082.nome.trim().slice(0, 18) ||
        "Cria";

    salvarPerfil082();

    selectedCria = 0;

    Object.keys(keys).forEach(k => {

        keys[k] = false;
    });

    startGame();

    atualizarNomeHUD082();

    say(
        "PARTIU, " +
        perfil082.nome.toUpperCase() +
        "!",
        150
    );
}

// ============================================
// NOME PERSONALIZADO NO HUD
// ============================================

function atualizarNomeHUD082() {

    const nomeHUD = document.querySelector(
        "#hud span"
    );

    if (nomeHUD) {

        nomeHUD.textContent =
            perfil082.nome.toUpperCase();
    }
}

const iniciar082 = startGame;

startGame = function (...args) {

    iniciar082(...args);

    atualizarNomeHUD082();
};

// ============================================
// RECOMPENSA DA BARBEARIA
// ============================================

const derrotarAnterior082 = derrotarBoss07;

derrotarBoss07 = function (...args) {

    derrotarAnterior082(...args);

    // Desbloqueio permanente

    const primeiraVez = !perfil082.barbearia;

    perfil082.barbearia = true;

    // Não muda o cabelo automaticamente

    cabeloNevado07 = false;

    salvarPerfil082();

    if (primeiraVez) {

        say(
            "NA RÉGUA! REFLEXO E PLATINADO LIBERADOS!",
            240
        );
    }
};

// ============================================
// SUBSTITUI O MENU ANTIGO
// ============================================

showCriaSelection = function () {

    abrirPersonalizacao082();
};

// ============================================
// BOTÃO MEU CRIA NO SELETOR DE TESTES
// ============================================

const botaoMeuCria082 =
    document.createElement("button");

botaoMeuCria082.textContent =
    "👕 MEU CRIA";

botaoMeuCria082.addEventListener(
    "click",
    () => {

        abrirPersonalizacao082();
    }
);

const seletorPerfil082 =
    document.getElementById("seletor08");

if (seletorPerfil082) {

    seletorPerfil082.appendChild(
        botaoMeuCria082
    );
}

// ============================================
// INICIALIZAÇÃO
// ============================================

abrirPersonalizacao082();

console.log(
    "SUPER CRIA 0.8.2 - MEU CRIA CARREGADO!"
);

// ============================================
// SUPER CRIA 0.8.6 - O ESTILO DO CRIA
// ============================================

const CHAVE_COLECAO086 = "super_cria_colecao_v1";

// ============================================
// NOVOS PERSONAGENS
// ============================================

modelos082[0].nome = "Cria";
modelos082[1].nome = "Menor";
modelos082[2].nome = "Reliquia";
modelos082[3].nome = "Consagrado";

modelos082.push({
    nome: "Mototaxista",
    pele: "#a76c43",
    feminino: false,
    capacete: true
});

// ============================================
// NOVAS ROUPAS
// ============================================

roupas082.push(

    {
        nome: "Cria",
        principal: "#527b94",
        secundaria: "#e7b85b",
        estilo: "gola"
    },

    {
        nome: "Mototaxista",
        principal: "#e6bf42",
        secundaria: "#343c42",
        estilo: "vertical"
    },

    {
        nome: "Bermuda de praia",
        principal: "#53a5bb",
        secundaria: "#efcf87",
        estilo: "bermuda"
    },

    {
        nome: "Sunga",
        principal: "#385d87",
        secundaria: "#efcf87",
        estilo: "sunga"
    },

    {
        nome: "Biquini",
        principal: "#d77d55",
        secundaria: "#efcf87",
        estilo: "biquini"
    }
);

// ============================================
// COLECAO PERMANENTE
// ============================================

let colecao086 = {

    roupas: [6, 7],

    modelos: [0, 1, 2, 3],

    cabelos: ["preto"],

    fases: []
};

function carregarColecao086() {

    try {

        const salvo = JSON.parse(

            localStorage.getItem(
                CHAVE_COLECAO086
            )
        );

        if (salvo) {

            for (const chave of Object.keys(colecao086)) {

                if (Array.isArray(salvo[chave])) {

                    colecao086[chave] = [

                        ...new Set([

                            ...colecao086[chave],

                            ...salvo[chave]
                        ])
                    ];
                }
            }
        }

    } catch (erro) {

        console.warn(
            "Erro ao carregar colecao",
            erro
        );
    }

    // Preserva a conquista anterior da barbearia

    if (perfil082.barbearia) {

        colecao086.cabelos = [

            ...new Set([

                ...colecao086.cabelos,

                "reflexo",

                "platinado"
            ])
        ];
    }
}

function salvarColecao086() {

    try {

        localStorage.setItem(

            CHAVE_COLECAO086,

            JSON.stringify(colecao086)
        );

    } catch (erro) {

        console.warn(
            "Erro ao salvar colecao",
            erro
        );
    }
}

carregarColecao086();

// ============================================
// VERIFICAR DESBLOQUEIOS
// ============================================

function roupaLiberada086(i) {

    return colecao086.roupas.includes(i);
}

function modeloLiberado086(i) {

    return colecao086.modelos.includes(i);
}

function cabeloLiberado086(id) {

    return colecao086.cabelos.includes(id);
}

function validarPerfil086() {

    if (!modeloLiberado086(perfil082.modelo)) {

        perfil082.modelo = 0;
    }

    if (!roupaLiberada086(perfil082.roupa)) {

        perfil082.roupa = 6;
    }

    if (!cabeloLiberado086(perfil082.cabelo)) {

        perfil082.cabelo = "preto";
    }

    perfil082.barbearia =
        cabeloLiberado086("platinado");

    salvarPerfil082();
}

validarPerfil086();

salvarColecao086();

// ============================================
// MODO DE TESTES
// ============================================

function estaTestando086() {

    return typeof modoTeste083 !== "undefined"
        && modoTeste083;
}

// ============================================
// NOTIFICACAO DE RECOMPENSA
// ============================================

let timerRecompensa086 = null;

function mostrarRecompensa086(titulo, descricao) {

    let aviso = document.getElementById(
        "recompensa086"
    );

    if (!aviso) {

        aviso = document.createElement("div");

        aviso.id = "recompensa086";

        document.getElementById(
            "game-container"
        ).appendChild(aviso);
    }

    aviso.innerHTML = "";

    const chamada = document.createElement("small");

    chamada.textContent = "NOVA DESCOBERTA!";

    const nome = document.createElement("strong");

    nome.textContent = titulo;

    const detalhe = document.createElement("span");

    detalhe.textContent = descricao;

    aviso.append(chamada, nome, detalhe);

    aviso.classList.remove("visivel086");

    void aviso.offsetWidth;

    aviso.classList.add("visivel086");

    criaSound("secret");

    clearTimeout(timerRecompensa086);

    timerRecompensa086 = setTimeout(() => {

        aviso.classList.remove("visivel086");

    }, 5000);
}

// ============================================
// RECOMPENSAS POR FASE
// ============================================

const recompensas086 = {

    2: {

        cabelos: ["reflexo", "platinado"],

        titulo: "NA REGUA!",

        descricao: "Reflexo e platinado liberados."
    },

    3: {

        modelos: [4],

        roupas: [8],

        titulo: "MOTOTAXISTA!",

        descricao: "Novo personagem e uniforme."
    },

    4: {

        roupas: [5, 9, 10, 11],

        titulo: "PARTIU PRAIA!",

        descricao: "Colecao de praia liberada."
    },

    5: {

        roupas: [0, 1, 2, 3, 4],

        titulo: "DIA DE MARACA!",

        descricao: "Colecao de futebol liberada."
    }
};

function conquistarFase086(fase) {

    if (estaTestando086()) return;

    fase = Number(fase);

    if (!Number.isInteger(fase)) return;

    const recompensa = recompensas086[fase];

    let novidade = false;

    if (!colecao086.fases.includes(fase)) {

        colecao086.fases.push(fase);
    }

    if (recompensa) {

        for (const categoria of [

            "roupas",
            "modelos",
            "cabelos"

        ]) {

            const itens = recompensa[categoria] || [];

            for (const item of itens) {

                if (!colecao086[categoria].includes(item)) {

                    colecao086[categoria].push(item);

                    novidade = true;
                }
            }
        }
    }

    perfil082.barbearia =
        cabeloLiberado086("platinado");

    salvarPerfil082();

    salvarColecao086();

    if (novidade && recompensa) {

        mostrarRecompensa086(

            recompensa.titulo,

            recompensa.descricao
        );
    }
}

// ============================================
// PROTEGER ESCOLHAS BLOQUEADAS
// ============================================

const escolherModeloAnterior086 =
    escolherModelo082;

escolherModelo082 = function (i) {

    if (!modeloLiberado086(i)) return;

    escolherModeloAnterior086(i);
};

const escolherRoupaAnterior086 =
    escolherRoupa082;

escolherRoupa082 = function (i) {

    if (!roupaLiberada086(i)) return;

    escolherRoupaAnterior086(i);
};

const escolherCabeloAnterior086 =
    escolherCabelo082;

escolherCabelo082 = function (id) {

    if (!cabeloLiberado086(id)) return;

    escolherCabeloAnterior086(id);
};

// ============================================
// DESENHO DOS NOVOS ESTILOS
// ============================================

const desenhoAnterior086 = desenharCria082;

desenharCria082 = function (

    g,

    andando = false,

    pulando = false,

    agachado = false,

    tick = 0

) {

    desenhoAnterior086(

        g,
        andando,
        pulando,
        agachado,
        tick
    );

    const modelo = modelos082[perfil082.modelo];

    const roupa = roupas082[perfil082.roupa];

    const pele = modelo.pele;

    const passo = andando && !pulando

        ? Math.round(Math.sin(tick / 4) * 4)

        : 0;

    function R(x, y, w, h, cor) {

        g.fillStyle = cor;

        g.fillRect(x, y, w, h);
    }

    g.save();

    if (agachado) {

        g.scale(1, .75);
    }

    // ========================================
    // CAPACETE DO MOTOTAXISTA
    // ========================================

    if (modelo.capacete) {

        R(-14, -74, 28, 5, "#e9c43c");

        R(-18, -69, 36, 13, "#e9c43c");

        R(-19, -59, 7, 18, "#d6a929");

        R(12, -59, 7, 18, "#d6a929");

        R(-12, -62, 24, 5, "#414b50");

        R(-12, -69, 5, 8, "#f7df81");

        R(-12, -42, 24, 4, "#414b50");
    }

    // ========================================
    // UNIFORME DO MOTOTAXISTA
    // ========================================

    if (perfil082.roupa === 8) {

        R(-14, -36, 28, 26, "#e6bf42");

        R(-11, -36, 5, 26, "#343c42");

        R(6, -36, 5, 26, "#343c42");

        R(-14, -21, 28, 4, "#f0eee2");

        R(-5, -31, 10, 6, "#343c42");

        R(-3, -30, 6, 2, "#e6bf42");
    }

    // ========================================
    // ESTILOS DE PRAIA
    // ========================================

    const estilosPraia = [

        "bermuda",
        "sunga",
        "biquini"
    ];

    if (estilosPraia.includes(roupa.estilo)) {

        // Base do traje

        R(-14, -36, 28, 26, pele);

        R(-20, -35, 8, 10, pele);

        R(12, -35, 8, 10, pele);

        // Traje de banho

        if (
            roupa.estilo === "biquini" ||
            modelo.feminino
        ) {

            R(-14, -33, 28, 11, roupa.principal);

            R(-10, -37, 4, 7, roupa.principal);

            R(6, -37, 4, 7, roupa.principal);

            R(-14, -23, 28, 3, roupa.secundaria);
        }

        // Bermuda

        if (roupa.estilo === "bermuda") {

            R(-14, -15, 28, 7, roupa.principal);

            R(-13, -10, 12, 7, roupa.principal);

            R(1, -10, 12, 7, roupa.principal);

            R(-14, -15, 28, 3, roupa.secundaria);

        } else {

            R(-14, -13, 28, 8, roupa.principal);

            R(-13, -5, 12, 2, pele);

            R(1, -5, 12, 2, pele);

            R(-14, -13, 28, 3, roupa.secundaria);
        }

        // Chinelos

        R(-14 + passo, 2, 13, 5, pele);

        R(1 - passo, 2, 13, 5, pele);

        R(-14 + passo, 3, 13, 2, "#4287a8");

        R(1 - passo, 3, 13, 2, "#4287a8");

        R(-14 + passo, 6, 13, 2, "#39444b");

        R(1 - passo, 6, 13, 2, "#39444b");
    }

    g.restore();
};

// ============================================
// NOVO GUARDA-ROUPA
// ============================================

function botaoBloqueado086() {

    return `

        <button
            class="opcao082 bloqueado086"
            disabled>

            <div class="silhueta086">?</div>

            <span>???</span>

        </button>
    `;
}

atualizarOpcoes082 = function () {

    const modelos = document.getElementById(
        "modelos082"
    );

    const roupas = document.getElementById(
        "roupas082"
    );

    const cabelos = document.getElementById(
        "cabelos082"
    );

    if (!modelos || !roupas || !cabelos) return;

    // ========================================
    // PERSONAGENS
    // ========================================

    modelos.innerHTML = modelos082.map((m, i) => {

        if (!modeloLiberado086(i)) {

            return botaoBloqueado086();
        }

        return `

            <button
                class="opcao082
                ${perfil082.modelo === i
                    ? "ativa082" : ""}"

                onclick="escolherModelo082(${i})">

                <canvas
                    id="modeloPreview082-${i}"
                    width="64"
                    height="64">
                </canvas>

                <span>${m.nome}</span>

            </button>
        `;

    }).join("");

    // ========================================
    // ROUPAS
    // ========================================

   const ordemRoupas = [

    6, 7, 8, 5, 9, 10, 11, 0, 1, 2, 3, 4,

    ...roupas082
        .map((r, i) => i)
        .filter(i => i >= 12)
];

    roupas.innerHTML = ordemRoupas.map(i => {

        const r = roupas082[i];

        if (!roupaLiberada086(i)) {

            return botaoBloqueado086();
        }

        return `

            <button
                class="opcao082
                ${perfil082.roupa === i
                    ? "ativa082" : ""}"

                onclick="escolherRoupa082(${i})">

                <canvas
                    id="roupaPreview082-${i}"
                    width="48"
                    height="60">
                </canvas>

                <span>${r.nome}</span>

            </button>
        `;

    }).join("");

    // ========================================
    // CABELOS
    // ========================================

    const estilos = [

        { id: "preto", nome: "Preto" },

        { id: "reflexo", nome: "Reflexo" },

        { id: "platinado", nome: "Platinado" }
    ];

    cabelos.innerHTML = estilos.map(c => {

        if (!cabeloLiberado086(c.id)) {

            return botaoBloqueado086();
        }

        return `

            <button
                class="opcao082
                ${perfil082.cabelo === c.id
                    ? "ativa082" : ""}"

                onclick="escolherCabelo082('${c.id}')">

                ${c.nome}

            </button>
        `;

    }).join("");

    const aviso = document.getElementById(
        "avisoCabelo082"
    );

    if (aviso) {

        aviso.textContent =
            "Explore o Rio para descobrir novos estilos.";
    }

    desenharMiniaturas082();

    desenharMiniaturasRoupas086();

    atualizarContador086();
};

// ============================================
// MINIATURAS DAS ROUPAS COMPLETAS
// ============================================

function desenharMiniaturasRoupas086() {

    const roupaOriginal = perfil082.roupa;

    try {

        roupas082.forEach((r, i) => {

            if (!roupaLiberada086(i)) return;

            const canvas = document.getElementById(

                "roupaPreview082-" + i
            );

            if (!canvas) return;

            const g = canvas.getContext("2d");

            perfil082.roupa = i;

            g.clearRect(

                0, 0,

                canvas.width,

                canvas.height
            );

            g.save();

            g.translate(24, 49);

            g.scale(.95, .95);

            g.beginPath();

            g.rect(-22, -38, 44, 48);

            g.clip();

            desenharCria082(g);

            g.restore();
        });

    } finally {

        perfil082.roupa = roupaOriginal;
    }
}

// ============================================
// CONTADOR DE DESCOBERTAS
// ============================================

function atualizarContador086() {

    const total =

        roupas082.length +

        modelos082.length +

        3;

    const descobertos =

        colecao086.roupas.filter(
            i => roupas082[i]
        ).length +

        colecao086.modelos.filter(
            i => modelos082[i]
        ).length +

        colecao086.cabelos.filter(
            id => [
                "preto",
                "reflexo",
                "platinado"
            ].includes(id)
        ).length;

    const porcentagem =

        Math.round(descobertos / total * 100);

    const status = document.getElementById(
        "statusPerfil082"
    );

    if (!status) return;

    status.innerHTML = `

        <div class="colecao086">

            <div class="tituloColecao086">

                <span>COLECAO DO CRIA</span>

                <strong>
                    ${descobertos}/${total}
                </strong>

            </div>

            <div class="barraColecao086">

                <div style="width:${porcentagem}%">
                </div>

            </div>

            <small>

                ${porcentagem}% descoberto

                | Perfil salvo neste navegador

            </small>

        </div>
    `;
}

// ============================================
// INTEGRACAO COM A AVENTURA
// Executada depois dos outros scripts
// ============================================

function integrarAventura086() {

    // Impede instalacao duplicada

    if (integrarAventura086.instalado) return;

    integrarAventura086.instalado = true;

    // ========================================
    // RECOMPENSA DA BARBEARIA
    // ========================================

    const bossAnterior086 = derrotarBoss07;

    derrotarBoss07 = function (...args) {

        const perfilAntes = {

            ...perfil082
        };

        const teste = estaTestando086();

        const resultado = bossAnterior086(...args);

        if (teste) {

            // Nao permite que o modo teste
            // desbloqueie cabelos permanentemente.

            perfil082.barbearia =
                perfilAntes.barbearia;

            perfil082.cabelo =
                perfilAntes.cabelo;

            salvarPerfil082();

        } else {

            conquistarFase086(2);
        }

        return resultado;
    };

    // ========================================
    // CONCLUSAO DAS FASES
    // ========================================

    const updateAnterior086 = update;

    update = function (...args) {

        const estavaJogando = running;

        const teste = estaTestando086();

        const faseAntes = Number(
            faseAtual083()
        );

        const resultado = updateAnterior086(...args);

        const faseDepois = Number(
            faseAtual083()
        );

        if (

            estavaJogando &&

            !teste &&

            faseDepois === faseAntes + 1

        ) {

            conquistarFase086(faseAntes);
        }

        return resultado;
    };

    // ========================================
    // CONCLUSAO DA ULTIMA FASE
    // ========================================

    const finishAnterior086 = finishGame;

    finishGame = function (win, ...args) {

        const fase = Number(
            faseAtual083()
        );

        const teste = estaTestando086();

        const resultado = finishAnterior086(
            win,
            ...args
        );

        if (win === true && !teste) {

            conquistarFase086(fase);
        }

        return resultado;
    };

    atualizarOpcoes082();

    atualizarPrevia082();

    console.log(
        "SUPER CRIA 0.8.6 - COLECAO CARIOCA!"
    );
}

if (document.readyState === "complete") {

    integrarAventura086();

} else {

    window.addEventListener(

        "load",

        integrarAventura086,

        { once: true }
    );
}
