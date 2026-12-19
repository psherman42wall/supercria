// ============================================
// SUPER CRIA 0.11.3 - ARCADE CARIOCA
// ============================================

const CHAVE_ARCADE011 = "super_cria_arcade_v1";

let origemFestival011 = "aventura";

let dadosArcade011 = {
    descobertos: [],
    rankings: {},
    moedas: 0,
    partidas: 0
};

const jogosArcade011 = [

    {
        id: "pipas",
        nome: "Festival de Pipas",
        icone: "🪁",
        fase: 1
    },

    {
        id: "cortes",
        nome: "Na Regua",
        icone: "💈",
        fase: 2
    },

    {
        id: "brt",
        nome: "BRT Carioca",
        icone: "🚌",
        fase: 3
    },

    {
        id: "surf",
        nome: "Rei das Ondas",
        icone: "🏄",
        fase: 4
    },

    {
        id: "penaltis",
        nome: "Craque do Rio",
        icone: "⚽",
        fase: 5
    }
];

// ============================================
// SALVAMENTO
// ============================================

function carregarArcade011() {

    try {

        const salvo = JSON.parse(
            localStorage.getItem(CHAVE_ARCADE011)
        );

        if (!salvo) return;

        dadosArcade011.descobertos =
            Array.isArray(salvo.descobertos)
                ? salvo.descobertos
                : [];

        dadosArcade011.rankings =
            salvo.rankings || {};

        dadosArcade011.moedas =
            Math.max(0, Number(salvo.moedas) || 0);

        dadosArcade011.partidas =
            Math.max(0, Number(salvo.partidas) || 0);

    } catch (erro) {

        console.warn("Erro ao carregar Arcade.");
    }
}

function salvarArcade011() {

    try {

        localStorage.setItem(
            CHAVE_ARCADE011,
            JSON.stringify(dadosArcade011)
        );

    } catch (erro) {

        console.warn("Erro ao salvar Arcade.");
    }
}

carregarArcade011();

// ============================================
// DESBLOQUEAR MINIGAME
// ============================================

function descobrirArcade011(id) {

    if (modoTeste083) return false;

    if (dadosArcade011.descobertos.includes(id)) {
        return false;
    }

    dadosArcade011.descobertos.push(id);

    salvarArcade011();

    return true;
}

function arcadeLiberado011(id) {

    return dadosArcade011.descobertos.includes(id);
}

// ============================================
// RANKING
// ============================================

function obterRanking011(id) {

    const ranking = dadosArcade011.rankings[id];

    return Array.isArray(ranking)
        ? ranking
        : [];
}

function registrarRanking011(id, resultado) {

    if (modoTeste083) return;

    const ranking = obterRanking011(id);

    ranking.push({

        nome: String(
            resultado.nome || "Cria"
        ).trim().slice(0, 18),

        pontos: resultado.pontos,

        moedas: resultado.moedas,

        obstaculos: resultado.obstaculos,

        data: Date.now()
    });

    ranking.sort((a, b) =>

        b.pontos - a.pontos ||
        b.moedas - a.moedas ||
        a.data - b.data
    );

    dadosArcade011.rankings[id] =
        ranking.slice(0, 10);

    dadosArcade011.partidas++;

    salvarArcade011();
}

// ============================================
// PROTECAO DE TEXTO
// ============================================

function textoSeguroArcade011(valor) {

    const elemento = document.createElement("div");

    elemento.textContent = String(valor);

    return elemento.innerHTML;
}

// ============================================
// ESTILO DO ARCADE
// ============================================

const estiloArcade011 =
    document.createElement("style");

estiloArcade011.textContent = `

    .gradeArcade011 {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        width: 90%;
        max-width: 760px;
    }

    .cartaoArcade011 {
        background: #203c49;
        border: 2px solid #527482;
        border-radius: 8px;
        padding: 12px;
        text-align: center;
        color: white;
    }

    .cartaoArcade011.bloqueado {
        background: #172d38;
        opacity: .7;
        border-color: #3c505b;
    }

    .iconeArcade011 {
        font-size: 42px;
        margin: 5px;
    }

    .cartaoArcade011 h3 {
        color: #ffda42;
        font-size: 15px;
        margin: 8px 0;
    }

    .cartaoArcade011 p {
        font-size: 11px;
        margin: 6px 0;
    }

    .cartaoArcade011 button {
        width: 100%;
        min-width: 0;
        font-size: 12px;
        padding: 9px;
        margin-top: 5px;
    }

    .tabelaArcade011 {
        width: 90%;
        max-width: 700px;
        border-collapse: collapse;
        background: #172e3a;
        font-size: 13px;
        color: white;
    }

    .tabelaArcade011 th {
        color: #ffda42;
        background: #294957;
    }

    .tabelaArcade011 td,
    .tabelaArcade011 th {
        padding: 8px;
        border-bottom: 1px solid #42616f;
        text-align: center;
    }

    @media (max-width: 650px) {

        .gradeArcade011 {
            grid-template-columns: repeat(2, 1fr);
        }

        .cartaoArcade011 {
            padding: 7px;
        }

        .iconeArcade011 {
            font-size: 28px;
        }
    }
`;

document.head.appendChild(estiloArcade011);

// ============================================
// MENU ARCADE CARIOCA
// ============================================

function abrirArcade011() {

    running = false;

    Object.keys(keys).forEach(k => {
        keys[k] = false;
    });

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    const total = jogosArcade011.filter(
        j => arcadeLiberado011(j.id)
    ).length;

    const cartoes = jogosArcade011.map(jogo => {

        const liberado =
            arcadeLiberado011(jogo.id);

        if (!liberado) {

            return `

                <div class="
                    cartaoArcade011 bloqueado
                ">

                    <div class="iconeArcade011">
                        🔒
                    </div>

                    <h3>
                        MUNDO SECRETO 0${jogo.fase}
                    </h3>

                    <p>???</p>

                    <p>
                        Encontre a manilha secreta
                    </p>

                </div>
            `;
        }

        const ranking = obterRanking011(jogo.id);

        let recorde = ranking.length
            ? ranking[0].pontos
            : 0;

        if (jogo.id === "pipas") {

            recorde = Math.max(
                recorde,
                carregarRecordePipas011()
            );
        }

        return `

            <div class="cartaoArcade011">

                <div class="iconeArcade011">
                    ${jogo.icone}
                </div>

                <h3>${jogo.nome}</h3>

                <p>
                    RECORDE: ${recorde} PTS
                </p>

                <button onclick="
                    jogarArcade011('${jogo.id}')
                ">
                    JOGAR
                </button>

                <button onclick="
                    abrirRanking011('${jogo.id}')
                ">
                    🏆 RANKING
                </button>

            </div>
        `;

    }).join("");

    menu.innerHTML = `

        <div class="subtitle">
            SUPER CRIA - O RIO ESCONDIDO
        </div>

        <h1 style="font-size:34px">
            ARCADE CARIOCA
        </h1>

        <p>
           MUNDOS SECRETOS: ${total}/${jogosArcade011.length}
        </p>

        <div class="gradeArcade011">
            ${cartoes}
        </div>

        <p style="color:#ffda42">
            🪙 Carteira Arcade:
            R$ ${dadosArcade011.moedas}
        </p>

        <button onclick="abrirMenu083()">
            VOLTAR AO MENU
        </button>
    `;
}

// ============================================
// TELA DE RANKING
// ============================================

function abrirRanking011(id) {

    const jogo = jogosArcade011.find(
        j => j.id === id
    );

    if (!jogo || !arcadeLiberado011(id)) {
        return;
    }

    const ranking = obterRanking011(id);

    const linhas = Array.from(
        { length: 10 },
        (_, i) => {

            const r = ranking[i];

            const posicao =
                i === 0 ? "🥇" :
                i === 1 ? "🥈" :
                i === 2 ? "🥉" :
                i + 1;

            return `

                <tr>

                    <td>${posicao}</td>

                    <td>
                        ${r
                            ? textoSeguroArcade011(r.nome)
                            : "---"}
                    </td>

                    <td>${r ? r.pontos : "-"}</td>

                    <td>${r ? r.moedas : "-"}</td>

                    <td>
                        ${r ? r.obstaculos : "-"}
                    </td>

                </tr>
            `;
        }

    ).join("");

    const menu = document.getElementById("menu");

    menu.innerHTML = `

        <div class="subtitle">
            TOP 10 - ARCADE CARIOCA
        </div>

        <h1 style="font-size:30px">
            ${jogo.icone} ${jogo.nome}
        </h1>

        <table class="tabelaArcade011">

            <thead>

                <tr>
                    <th>POS</th>
                    <th>CRIA</th>
                    <th>PTS</th>
                    <th>R$</th>
                    <th>PASSAGENS</th>
                </tr>

            </thead>

            <tbody>
                ${linhas}
            </tbody>

        </table>

        <small>
            Ranking local deste navegador
        </small>

        <button onclick="abrirArcade011()">
            VOLTAR AO ARCADE
        </button>
    `;
}

// ============================================
// JOGAR PELO ARCADE
// ============================================

function jogarArcade011(id) {

    if (!arcadeLiberado011(id)) return;

    if (id !== "pipas") return;

    modoTeste083 = false;

    origemFestival011 = "arcade";

    abrirFestival011(null);
}

// ============================================
// INTEGRACAO COM A DESCOBERTA
// ============================================

const abrirFestivalAntesArcade011 =
    abrirFestival011;

abrirFestival011 = function (manilha) {

    origemFestival011 =
        manilha ? "aventura" : "arcade";

    const descoberta = manilha
        ? descobrirArcade011("pipas")
        : false;

    abrirFestivalAntesArcade011(manilha);

    if (origemFestival011 === "arcade") {

        festival011.saldoInicial =
            dadosArcade011.moedas;
    }

    if (descoberta) {

        const aviso = document.createElement("p");

        aviso.style.color = "#8ce3a3";

        aviso.textContent =
            "NOVO MINIGAME LIBERADO NO ARCADE!";

        const menu =
            document.getElementById("menu");

        menu.insertBefore(
            aviso,
            menu.querySelector("button")
        );
    }
};

// ============================================
// RESULTADOS E MOEDAS
// ============================================

const terminarFestivalAntesArcade011 =
    terminarFestival011;

terminarFestival011 = function () {

    const f = festival011;

    if (f.estado !== "jogando") return;

    if (origemFestival011 === "aventura") {

        terminarFestivalAntesArcade011();

    } else {

        // Arcade nao altera vidas ou saldo
        // da aventura principal.

        f.estado = "resultado";

        criaSound("damage");

        if (f.pontos > f.recorde) {

            f.recorde = f.pontos;
            f.novoRecorde = true;

            salvarRecordePipas011();
        }

        if (!f.creditado) {

            dadosArcade011.moedas += f.moedas;

            f.creditado = true;

            salvarArcade011();
        }
    }

    if (!modoTeste083) {

        registrarRanking011("pipas", {

            nome: perfil082.nome || "Cria",

            pontos: f.pontos,

            moedas: f.moedas,

            obstaculos: f.contador
        });
    }

    mostrarResultadoArcade011();
};

// ============================================
// NOVA TELA DE RESULTADOS
// ============================================

function mostrarResultadoArcade011() {

    const f = festival011;

    const peloArcade =
        origemFestival011 === "arcade";

    const saldo = peloArcade
        ? dadosArcade011.moedas
        : coins;

    const menu = document.getElementById("menu");

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="subtitle">
            FESTIVAL DE PIPAS
        </div>

        <h1 style="font-size:32px">
            FIM DE JOGO!
        </h1>

        <div style="
            font-size:38px;
            color:#ffda42;
            font-weight:bold;
        ">
            ${f.pontos} PTS
        </div>

        <p style="color:#ffda42">

            ${f.novoRecorde
                ? "🏆 NOVO RECORDE!"
                : "RECORDE: " + f.recorde}

        </p>

        <p>
            CRIA:
            ${textoSeguroArcade011(perfil082.nome)}
        </p>

        <p>
            Obstaculos superados: ${f.contador}
        </p>

        <div style="
            background:#142c38;
            padding:12px;
            border:2px solid #557381;
            border-radius:8px;
        ">

            <p>
                Saldo anterior:
                R$ ${f.saldoInicial}
            </p>

            <p style="color:#8ce3a3">
                Moedas conquistadas:
                + R$ ${f.moedas}
            </p>

            <h2 style="color:#ffda42">
                TOTAL: R$ ${saldo}
            </h2>

            <small>
                ${peloArcade
                    ? "CARTEIRA ARCADE"
                    : "SALDO DA AVENTURA"}
            </small>

        </div>

        <p>

            ${modoTeste083
                ? "MODO TESTE - SEM SALVAMENTO"
                : "Pontuacao registrada no ranking!"}

        </p>

        ${peloArcade ? `

            <button onclick="repetirFestival011()">
                JOGAR NOVAMENTE
            </button>

        ` : ""}

        <button onclick="sairFestival011()">

            ${peloArcade
                ? "VOLTAR AO ARCADE"
                : "VOLTAR A AVENTURA"}

        </button>
    `;
}

// ============================================
// REPETIR PELO ARCADE
// ============================================

function repetirFestival011() {

    if (origemFestival011 !== "arcade") return;

    if (festival011.estado !== "resultado") return;

    abrirFestival011(null);

    iniciarFestival011();
}

// ============================================
// SAIDA DO MINIGAME
// ============================================

const sairFestivalAntesArcade011 =
    sairFestival011;

sairFestival011 = function () {

    if (origemFestival011 === "arcade") {

        festival011.ativo = false;

        festival011.estado = "inicio";

        running = false;

        Object.keys(keys).forEach(k => {
            keys[k] = false;
        });

        abrirArcade011();

        return;
    }

    sairFestivalAntesArcade011();
};

// ============================================
// BOTAO NO MENU PRINCIPAL
// ============================================

function adicionarBotaoArcade011() {

    const menu = document.getElementById("menu");

    if (!menu) return;

    if (document.getElementById("botaoArcade011")) {
        return;
    }

    const botao = document.createElement("button");

    botao.id = "botaoArcade011";

    botao.textContent = "🕹️ ARCADE CARIOCA";

    botao.onclick = abrirArcade011;

    const botoes = Array.from(
        menu.querySelectorAll("button")
    );

    const mapa = botoes.find(b =>
        b.textContent.toUpperCase().includes("MAPA")
    );

    if (mapa && mapa.parentNode) {

        mapa.parentNode.insertBefore(botao, mapa);

    } else {

        menu.appendChild(botao);
    }
}

const abrirMenuAntesArcade011 = abrirMenu083;

abrirMenu083 = function (...args) {

    abrirMenuAntesArcade011(...args);

    adicionarBotaoArcade011();
};

adicionarBotaoArcade011();

console.log(
    "SUPER CRIA 0.11.3 - ARCADE CARIOCA"
);