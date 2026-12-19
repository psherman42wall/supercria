// ============================================
// SUPER CRIA 0.11.4 - RECOMPENSAS DO ARCADE
// ============================================

const METAS_PIPAS011 = {
    prata: 500,
    ouro: 1000
};

// ============================================
// NOVA ROUPA
// ============================================

const roupaPipeiro011 = roupas082.length;

roupas082.push({

    nome: "Uniforme Pipeiro",
    principal: "#227b9e",
    secundaria: "#f1cf49",
    estilo: "gola",
    pipeiro: true
});

// ============================================
// NOVO PERSONAGEM
// ============================================

const modeloPipeiro011 = modelos082.length;

modelos082.push({

    nome: "Pipeiro",
    pele: "#a97048",
    feminino: false,
    pipeiro: true
});

// ============================================
// RECORDE E MEDALHAS
// ============================================

function recordePipeiro011() {

    const ranking = obterRanking011("pipas");

    return Math.max(

        carregarRecordePipas011(),

        ranking.length
            ? ranking[0].pontos
            : 0
    );
}

function medalhaPipeiro011() {

    if (!arcadeLiberado011("pipas")) {
        return "";
    }

    const recorde = recordePipeiro011();

    if (recorde >= METAS_PIPAS011.ouro) {
        return "🥇";
    }

    if (recorde >= METAS_PIPAS011.prata) {
        return "🥈";
    }

    return "🥉";
}

// ============================================
// LIBERAR RECOMPENSAS
// ============================================

function liberarPipeiro011(notificar = true) {

    if (modoTeste083) return [];

    if (!arcadeLiberado011("pipas")) return [];

    const recorde = recordePipeiro011();

    const novidades = [];

    // PRATA - UNIFORME

    if (

        recorde >= METAS_PIPAS011.prata &&

        !colecao086.roupas.includes(
            roupaPipeiro011
        )

    ) {

        colecao086.roupas.push(
            roupaPipeiro011
        );

        novidades.push(
            "Uniforme Pipeiro desbloqueado!"
        );
    }

    // OURO - PERSONAGEM

    if (

        recorde >= METAS_PIPAS011.ouro &&

        !colecao086.modelos.includes(
            modeloPipeiro011
        )

    ) {

        colecao086.modelos.push(
            modeloPipeiro011
        );

        novidades.push(
            "Personagem Pipeiro desbloqueado!"
        );
    }

    if (novidades.length > 0) {

        salvarColecao086();

        if (notificar) {

            mostrarRecompensa086(

                "RECOMPENSA DO ARCADE!",

                novidades.join(" ")
            );
        }
    }

    return novidades;
}

// ============================================
// VISUAL EXCLUSIVO DO PIPEIRO
// ============================================

const desenhoAntesPipeiro011 =
    desenharCria082;

desenharCria082 = function (

    g,
    andando = false,
    pulando = false,
    agachado = false,
    tick = 0

) {

    desenhoAntesPipeiro011(

        g,
        andando,
        pulando,
        agachado,
        tick
    );

    const modelo = modelos082[perfil082.modelo];

    const roupa = roupas082[perfil082.roupa];

    function R(x, y, w, h, cor) {

        g.fillStyle = cor;

        g.fillRect(x, y, w, h);
    }

    g.save();

    if (agachado) {

        g.scale(1, .75);
    }

    // BONE EXCLUSIVO

    if (modelo.pipeiro) {

        R(-13, -77, 26, 5, "#e9c343");

        R(-17, -72, 34, 10, "#e9c343");

        R(-17, -63, 43, 5, "#c99c24");

        R(-11, -74, 8, 7, "#fff0a1");

        R(-3, -71, 6, 6, "#227b9e");
    }

    // ESTAMPA DA PIPA

    if (roupa.pipeiro) {

        g.beginPath();

        g.moveTo(0, -35);
        g.lineTo(9, -25);
        g.lineTo(0, -14);
        g.lineTo(-9, -25);
        g.closePath();

        g.fillStyle = "#f1cf49";
        g.fill();

        g.beginPath();

        g.moveTo(0, -35);
        g.lineTo(0, -14);
        g.lineTo(-9, -25);
        g.closePath();

        g.fillStyle = "#e55b4e";
        g.fill();

        R(-1, -35, 2, 21, "#fff1ce");

        R(-9, -26, 18, 2, "#fff1ce");

        // Rabiola

        R(-1, -14, 2, 4, "#fff1ce");

        R(-4, -10, 4, 2, "#fff1ce");
    }

    g.restore();
};

// ============================================
// CONQUISTAS NA TELA DE RESULTADOS
// ============================================

const resultadoAntesPipeiro011 =
    mostrarResultadoArcade011;

mostrarResultadoArcade011 = function () {

    resultadoAntesPipeiro011();

    if (modoTeste083) return;

    const novidades = liberarPipeiro011();

    const menu = document.getElementById("menu");

    const painel = document.createElement("div");

    painel.style.cssText = `

        background: #203c49;
        border: 2px solid #d7b63e;
        border-radius: 8px;
        padding: 10px;
        color: white;
        width: 80%;
        max-width: 450px;
        text-align: center;
    `;

    const recorde = recordePipeiro011();

    painel.innerHTML = `

        <h3 style="color:#ffda42">

            ${medalhaPipeiro011()}
            COLECAO DO PIPEIRO

        </h3>

        <p>

            ${recorde >= METAS_PIPAS011.prata

                ? "🥈 Uniforme desbloqueado"

                : "🔒 Uniforme: 500 pontos"}

        </p>

        <p>

            ${recorde >= METAS_PIPAS011.ouro

                ? "🥇 Personagem desbloqueado"

                : "🔒 Personagem: 1.000 pontos"}

        </p>
    `;

    novidades.forEach(nome => {

        const aviso = document.createElement("p");

        aviso.style.color = "#8ce3a3";

        aviso.textContent = nome;

        painel.appendChild(aviso);
    });

    menu.insertBefore(

        painel,

        menu.querySelector("button")
    );
};

// ============================================
// MEDALHAS E PROGRESSO NO ARCADE
// ============================================

const abrirArcadeAntesPipeiro011 =
    abrirArcade011;

abrirArcade011 = function () {

    abrirArcadeAntesPipeiro011();

    if (!arcadeLiberado011("pipas")) return;

    liberarPipeiro011(false);

    const cartoes = document.querySelectorAll(

        ".cartaoArcade011"
    );

    const cartao = Array.from(cartoes).find(

        c => c.textContent.includes(
            "Festival de Pipas"
        )
    );

    if (!cartao) return;

    const recorde = recordePipeiro011();

    const medalha = medalhaPipeiro011();

    const titulo = cartao.querySelector("h3");

    if (titulo) {

        titulo.textContent =

            medalha + " Festival de Pipas";
    }

    const progresso = document.createElement("div");

    const meta = recorde < METAS_PIPAS011.prata

        ? METAS_PIPAS011.prata

        : METAS_PIPAS011.ouro;

    const porcentagem = Math.min(

        100,

        recorde / meta * 100
    );

    progresso.innerHTML = `

        <p>

            ${recorde >= METAS_PIPAS011.ouro

                ? "COLECAO COMPLETA!"

                : "PROXIMA CONQUISTA"}

        </p>

        <div style="

            height: 9px;
            background: #142c38;
            border-radius: 5px;
            overflow: hidden;

        ">

            <div style="

                height: 100%;
                width: ${porcentagem}%;
                background: #ffda42;

            "></div>

        </div>

        <p>

            ${recorde >= METAS_PIPAS011.ouro

                ? "100%"

                : recorde + " / " + meta + " PTS"}

        </p>
    `;

    cartao.appendChild(progresso);
};

// ============================================
// RECUPERAR CONQUISTAS ANTERIORES
// ============================================

liberarPipeiro011(false);

console.log(

    "SUPER CRIA 0.11.4 - COLECAO DO PIPEIRO"
);
// Recupera o perfil depois de cadastrar
// os novos personagens e roupas.

carregarPerfil082();

validarPerfil086();