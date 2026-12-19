
// ============================================
// SUPER CRIA 0.21.2
// OS BRABOS DO RIO
// ============================================

(function () {

    "use strict";

    let categoriaAtual = "geral";
    let requisicao = 0;
    let sincronizando = false;

    const enviados = new Map();

    // ========================================
    // IDENTIFICAR JOGADOR
    // ========================================

    function jogadorAtual() {

        if (!window.contaOnlineSC?.conectado) {

            return null;
        }

        if (!window.progressoOnlineSC?.pronto) {

            return null;
        }

        return window.contaOnlineSC.perfil;
    }

    // ========================================
    // FORMATAR PONTOS
    // ========================================

    function numero(valor) {

        return Math.max(

            0,

            Math.min(

                1000000000,

                Math.floor(Number(valor) || 0)
            )
        );
    }

    function formatar(valor) {

        return numero(valor).toLocaleString("pt-BR");
    }

    function seguro(valor) {

        const div = document.createElement("div");

        div.textContent = String(valor ?? "");

        return div.innerHTML;
    }

    // ========================================
    // CALCULAR PONTUACAO GERAL
    // ========================================

    function calcularGeral() {

        const fases = new Set(

            dados083.fasesConcluidas || []

        ).size;

        const descobertos = new Set(

            dadosArcade011.descobertos || []

        ).size;

        const roupas = new Set(

            colecao086.roupas || []

        ).size;

        const aventuras = numero(

            dados083.aventurasConcluidas
        );

        let pontosArcade = 0;

        for (const jogo of jogosArcade011) {

            const ranking = obterRanking011(jogo.id);

            const recorde = Math.max(

                0,

                ...ranking.map(

                    r => numero(r.pontos)
                )
            );

            pontosArcade += recorde;
        }

        return numero(

            fases * 1000 +

            descobertos * 500 +

            Math.max(0, roupas - 2) * 200 +

            aventuras * 5000 +

            Math.floor(pontosArcade / 10)
        );
    }

    // ========================================
    // REGISTRAR RECORDE ONLINE
    // ========================================

    async function enviarRecorde(categoria, pontos) {

        const jogador = jogadorAtual();

        if (!jogador || modoTeste083) {

            return false;
        }

        pontos = numero(pontos);

        if (pontos <= 0) return true;

        const chave = jogador.id + ":" + categoria;

        if ((enviados.get(chave) || 0) >= pontos) {

            return true;
        }

        try {

            const { error } = await bancoSC.rpc(

                "registrar_recorde_sc",

                {

                    p_categoria: categoria,

                    p_pontos: pontos
                }
            );

            if (error) throw error;

            if (jogadorAtual()?.id === jogador.id) {

                enviados.set(

                    chave,

                    Math.max(

                        pontos,

                        enviados.get(chave) || 0
                    )
                );
            }

            return true;

        } catch (erro) {

            console.warn(

                "SUPER CRIA - RANKING PENDENTE:",

                erro.message
            );

            return false;
        }
    }

    // ========================================
    // SINCRONIZAR TODOS OS RECORDES
    // ========================================

    async function sincronizarRankings() {

        const jogador = jogadorAtual();

        if (

            !jogador ||

            modoTeste083 ||

            sincronizando

        ) return;

        sincronizando = true;

        try {

            const registros = [

                {

                    categoria: "geral",

                    pontos: calcularGeral()
                }
            ];

            for (const jogo of jogosArcade011) {

                const ranking = obterRanking011(jogo.id);

                const recorde = Math.max(

                    0,

                    ...ranking.map(

                        r => numero(r.pontos)
                    )
                );

                if (recorde > 0) {

                    registros.push({

                        categoria: jogo.id,

                        pontos: recorde
                    });
                }
            }

            for (const registro of registros) {

                if (

                    jogadorAtual()?.id !== jogador.id ||

                    modoTeste083

                ) break;

                await enviarRecorde(

                    registro.categoria,

                    registro.pontos
                );
            }

        } finally {

            sincronizando = false;
        }
    }

    // ========================================
    // INTEGRAR COM MINIGAMES
    // ========================================

    const registrarAnterior = registrarRanking011;

    registrarRanking011 = function (

        id,

        resultado,

        ...args

    ) {

        if (modoTeste083) {

            return registrarAnterior(

                id, resultado, ...args
            );
        }

        const jogador = jogadorAtual();

        const dados = {

            ...resultado,

            nome: jogador?.nickname ||

                resultado.nome ||

                "Cria"
        };

        const retorno = registrarAnterior(

            id, dados, ...args
        );

        if (jogador) {

            sincronizarRankings();
        }

        return retorno;
    };

    // ========================================
    // ESTILO DO RANKING
    // ========================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        .rankingOnlineSC {

            width: min(760px, 94vw);

            max-height: 88vh;

            overflow-y: auto;

            padding: 20px;

            border: 2px solid #d7ad49;

            border-radius: 15px;

            background: #21182f;

            color: white;

            font-family: Arial, sans-serif;

            box-sizing: border-box;
        }

        .rankingOnlineSC h1 {

            color: #f4c655;

            font-size: clamp(22px, 5vw, 35px);

            margin: 8px 0;
        }

        .rankingOnlineSC select {

            width: 100%;

            padding: 12px;

            margin: 15px 0;

            border: 1px solid #a38648;

            border-radius: 8px;

            background: #38294b;

            color: white;

            font-size: 15px;
        }

        .rankingLinhaSC {

            display: grid;

            grid-template-columns: 45px 1fr auto;

            align-items: center;

            gap: 12px;

            padding: 13px 10px;

            border-bottom: 1px solid #483856;

            text-align: left;
        }

        .rankingLinhaSC.eu {

            background: #c9a34325;

            border: 1px solid #c9a343;

            border-radius: 8px;
        }

        .rankingPosicaoSC {

            color: #f4c655;

            font-size: 20px;

            font-weight: bold;
        }

        .rankingNomeSC {

            overflow-wrap: anywhere;

            font-size: 14px;
        }

        .rankingPontosSC {

            color: #f4c655;

            font-weight: bold;

            font-size: 14px;
        }

        .rankingInfoSC {

            color: #bcb0ca;

            font-size: 12px;

            margin: 12px 0;

            line-height: 1.5;
        }

        .rankingBotoesSC {

            display: flex;

            flex-wrap: wrap;

            justify-content: center;

            gap: 10px;

            margin-top: 20px;
        }

        .rankingBotoesSC button {

            min-width: 0;

            font-size: 12px;
        }

    `;

    document.head.appendChild(estilo);

    // ========================================
    // CONSULTAR RANKING GLOBAL
    // ========================================

    async function consultarRanking(categoria) {

        const atual = ++requisicao;

        const jogador = jogadorAtual();

        const painel = document.getElementById(

            "listaRankingOnlineSC"
        );

        if (!painel || !jogador) return;

        painel.textContent = "Carregando os brabos...";

        try {

            const { data, error } = await bancoSC

                .from("leaderboards")

                .select(

                    "user_id,pontos,updated_at," +

                    "profiles(nickname)"
                )

                .eq("categoria", categoria)

                .order("pontos", {

                    ascending: false
                })

                .order("updated_at", {

                    ascending: true
                })

                .order("user_id", {

                    ascending: true
                })

                .limit(50);

            if (error) throw error;

            if (

                atual !== requisicao ||

                !painel.isConnected ||

                jogadorAtual()?.id !== jogador.id

            ) return;

            if (!data.length) {

                painel.innerHTML = `

                    <p class="rankingInfoSC">

                        Ainda nao existem recordes.

                        Seja o primeiro brabo do Rio!

                    </p>
                `;

                return;
            }

            painel.innerHTML = data.map((linha, i) => {

                const posicao =

                    i === 0 ? "🥇" :

                    i === 1 ? "🥈" :

                    i === 2 ? "🥉" :

                    (i + 1) + "º";

                const souEu =

                    linha.user_id === jogador.id;

                const nickname = seguro(

                    linha.profiles?.nickname ||

                    "Cria"
                );

                return `

                    <div class="rankingLinhaSC ${
                        souEu ? "eu" : ""
                    }">

                        <div class="rankingPosicaoSC">

                            ${posicao}

                        </div>

                        <div class="rankingNomeSC">

                            ${nickname}

                            ${souEu ? " (VOCE)" : ""}

                        </div>

                        <div class="rankingPontosSC">

                            ${formatar(linha.pontos)} PTS

                        </div>

                    </div>
                `;

            }).join("");

        } catch (erro) {

            if (

                atual !== requisicao ||

                !painel.isConnected

            ) return;

            painel.textContent =

                "Nao foi possivel carregar o ranking.";

            console.error(

                "SUPER CRIA - ERRO RANKING:",

                erro.message
            );
        }
    }

    // ========================================
    // ABRIR OS BRABOS DO RIO
    // ========================================

    function abrirRankingGlobal(categoria = "geral") {

        if (!jogadorAtual()) return;

        running = false;

        Object.keys(keys).forEach(k => {

            keys[k] = false;
        });

        categoriaAtual = categoria;

        const menu = document.getElementById("menu");

        menu.style.display = "flex";

        const categorias = [

            {

                id: "geral",

                nome: "Ranking Geral"
            },

            ...jogosArcade011
        ];

        const opcoes = categorias.map(jogo => `

            <option

                value="${seguro(jogo.id)}"

                ${
                    jogo.id === categoriaAtual

                    ? "selected" : ""
                }

            >

                ${seguro(jogo.nome)}

            </option>

        `).join("");

        menu.innerHTML = `

            <div class="rankingOnlineSC">

                <div class="subtitle">

                    SUPER CRIA - COMPETICAO ONLINE

                </div>

                <h1>🏆 OS BRABOS DO RIO</h1>

                <p class="rankingInfoSC">

                    TOP 50 GLOBAL • TODOS OS TEMPOS

                </p>

                <select id="categoriaRankingSC">

                    ${opcoes}

                </select>

                <p class="rankingInfoSC">

                    SUA PONTUACAO GERAL:

                    ${formatar(calcularGeral())} PTS

                </p>

                <div id="listaRankingOnlineSC">

                    Carregando...

                </div>

                <div class="rankingBotoesSC">

                    <button id="atualizarRankingSC">

                        ATUALIZAR

                    </button>

                    <button id="voltarRankingSC">

                        VOLTAR AO MENU

                    </button>

                </div>

                <p class="rankingInfoSC">

                    Ranking experimental.

                    Pontuacoes ainda nao verificadas.

                </p>

            </div>
        `;

        document.getElementById(

            "categoriaRankingSC"

        ).onchange = e => {

            categoriaAtual = e.target.value;

            consultarRanking(categoriaAtual);
        };

        document.getElementById(

            "atualizarRankingSC"

        ).onclick = async () => {

            await sincronizarRankings();

            consultarRanking(categoriaAtual);
        };

        document.getElementById(

            "voltarRankingSC"

        ).onclick = () => {

            requisicao++;

            abrirMenu083();
        };

        sincronizarRankings().then(() => {

            if (

                document.getElementById(

                    "listaRankingOnlineSC"
                )

            ) {

                consultarRanking(categoriaAtual);
            }
        });
    }

    // ========================================
    // BOTAO NO MENU PRINCIPAL
    // ========================================

    const menuAnterior = abrirMenu083;

    abrirMenu083 = function (...args) {

        const retorno = menuAnterior(...args);

        if (!jogadorAtual()) return retorno;

        const menu = document.getElementById("menu");

        const botoes = menu.querySelector(

            ".botoesMenu083"
        );

        if (

            botoes &&

            !document.getElementById("botaoBrabosSC")

        ) {

            const botao = document.createElement(

                "button"
            );

            botao.id = "botaoBrabosSC";

            botao.textContent = "🏆 OS BRABOS DO RIO";

            botao.onclick = () => {

                abrirRankingGlobal("geral");
            };

            botoes.appendChild(botao);
        }

        sincronizarRankings();

        return retorno;
    };

    // ========================================
    // RANKING GLOBAL DENTRO DO ARCADE
    // ========================================

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id, ...args) {

        const retorno = rankingAnterior(id, ...args);

        if (

            !jogadorAtual() ||

            !arcadeLiberado011(id)

        ) return retorno;

        const menu = document.getElementById("menu");

        if (!document.getElementById("globalArcadeSC")) {

            const botao = document.createElement(

                "button"
            );

            botao.id = "globalArcadeSC";

            botao.textContent = "🌎 RANKING GLOBAL";

            botao.onclick = () => {

                abrirRankingGlobal(id);
            };

            menu.appendChild(botao);
        }

        return retorno;
    };

    // ========================================
    // SINCRONIZACAO AUTOMATICA
    // ========================================

    window.addEventListener(

        "supercria:login",

        () => {

            enviados.clear();

            sincronizarRankings();
        }
    );

    window.addEventListener(

        "supercria:logout",

        () => {

            enviados.clear();

            requisicao++;
        }
    );

    window.addEventListener(

        "online",

        sincronizarRankings
    );

    setInterval(

        sincronizarRankings,

        30000
    );

    // ========================================
    // API
    // ========================================

    window.rankingOnlineSC = {

        abrir: abrirRankingGlobal,

        sincronizar: sincronizarRankings,

        calcularGeral
    };

    console.log(

        "SUPER CRIA 0.21.2 - OS BRABOS DO RIO OK!"
    );

})();
