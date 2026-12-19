
// ============================================
// SUPER CRIA 0.21.1
// SALVAMENTO INDIVIDUAL ONLINE
// ============================================

(function () {

    "use strict";

    let jogador = null;
    let ultimoSave = "";
    let salvando = null;
    let pronto = false;

    const chaves = {

        adventure: CHAVE_AVENTURA083,
        customization: CHAVE_PERFIL082,
        collection: CHAVE_COLECAO086,
        arcade: CHAVE_ARCADE011,
        checkpoints: CHAVE_CHECKPOINT084
    };

    // ========================================
    // LER DADOS LOCAIS
    // ========================================

    function lerLocal(chave) {

        try {

            return JSON.parse(
                localStorage.getItem(chave)
            ) || {};

        } catch (erro) {

            return {};
        }
    }

    function capturarDados() {

        const dados = {};

        for (const campo of Object.keys(chaves)) {

            dados[campo] = lerLocal(chaves[campo]);
        }

        return dados;
    }

    // ========================================
    // DADOS DE UM NOVO JOGADOR
    // ========================================

    function dadosIniciais(nickname) {

        return {

            adventure: {

                versao: 1,
                partida: null,
                maiorFase: 1,
                fasesConcluidas: [],
                aventurasConcluidas: 0,
                recordeMoedas: 0,
                som: true
            },

            customization: {

                nome: nickname,
                modelo: 0,
                roupa: 6,
                cabelo: "preto",
                barbearia: false
            },

            collection: {

                roupas: [6, 7],
                modelos: [0, 1, 2, 3],
                cabelos: ["preto"],
                fases: []
            },

            arcade: {

                descobertos: [],
                rankings: {},
                moedas: 0,
                partidas: 0
            },

            checkpoints: {}
        };
    }

    // ========================================
    // INDICADOR DE SINCRONIZACAO
    // ========================================

    const indicador = document.createElement("div");

    indicador.id = "statusOnlineSC";

    indicador.style.cssText = `
        position: fixed;
        bottom: 12px;
        right: 12px;
        z-index: 9991;
        padding: 8px 12px;
        background: #21182eee;
        color: #f4c655;
        border: 1px solid #b79648;
        border-radius: 8px;
        font: bold 11px Arial, sans-serif;
        pointer-events: none;
        display: none;
    `;

    document.body.appendChild(indicador);

    function status(texto, cor = "#f4c655") {

        indicador.style.display = "block";
        indicador.style.color = cor;
        indicador.textContent = texto;
    }

    // ========================================
    // APLICAR PROGRESSO
    // ========================================

    function aplicarDados(dados, nickname) {

        const iniciais = dadosIniciais(nickname);

        running = false;
        partidaAtiva083 = false;
        modoTeste083 = false;
        pausado083 = false;
        restaurando083 = false;
        personalizando083 = false;

        checkpoint084 = null;
        faseCheckpoint084 = null;
        bandeiras084 = [];

        limparTeclas083();

        for (const campo of Object.keys(chaves)) {

            const valor = dados[campo];

            const completo = {

                ...iniciais[campo],

                ...(valor &&
                    typeof valor === "object"
                    ? valor
                    : {})
            };

            if (
                campo === "checkpoints" &&
                !completo.fase
            ) {

                localStorage.removeItem(chaves[campo]);

            } else {

                localStorage.setItem(

                    chaves[campo],

                    JSON.stringify(completo)
                );
            }
        }

        // Limpa as variaveis em memoria antes
        // de carregar os dados da nova conta.

        dados083 = {

            ...iniciais.adventure
        };

        perfil082 = {

            ...iniciais.customization
        };

        colecao086 = {

            ...iniciais.collection
        };

        dadosArcade011 = {

            ...iniciais.arcade
        };

        carregarDados083();

        carregarPerfil082();

        carregarColecao086();

        carregarArcade011();

        validarPerfil086();

        perfil082.nome = nickname;

        soundEnabled = dados083.som;

        coins = 0;
        lives = 3;
        nextExtraLife = 100;

        salvarPerfil082();

        gravarDados083();

        salvarColecao086();

        salvarArcade011();

        updateHUD();
    }

    // ========================================
    // SALVAR NO SUPABASE
    // ========================================

    async function salvar(forcar = false) {

        if (!pronto || !jogador) return false;

        if (salvando) {

            await salvando;

            if (!pronto || !jogador) return false;

            return salvar(forcar);
        }

        const id = jogador.id;

        const dados = capturarDados();

        const assinatura = JSON.stringify(dados);

        if (!forcar && assinatura === ultimoSave) {

            return true;
        }

        status("☁ Sincronizando...");

        salvando = (async () => {

            try {

                const { error } = await bancoSC

                    .from("progress")

                    .upsert({

                        user_id: id,

                        ...dados

                    }, {

                        onConflict: "user_id"
                    });

                if (error) throw error;

                if (jogador?.id === id) {

                    ultimoSave = assinatura;

                    status(

                        "✓ Progresso salvo online",

                        "#91e5a6"
                    );
                }

                return true;

            } catch (erro) {

                console.error(

                    "SUPER CRIA - ERRO AO SINCRONIZAR",

                    erro
                );

                status(

                    "⚠ Salvamento online pendente",

                    "#ffb77b"
                );

                return false;
            }

        })();

        try {

            return await salvando;

        } finally {

            salvando = null;
        }
    }

    // ========================================
    // CARREGAR CONTA
    // ========================================

    async function carregar(perfil) {

        pronto = false;

        status("☁ Carregando progresso...");

        const { data, error } = await bancoSC

            .from("progress")

            .select("*")

            .eq("user_id", perfil.id)

            .maybeSingle();

        if (error) {

            status(

                "⚠ Erro ao carregar progresso",

                "#ffb77b"
            );

            throw error;
        }

        const local = capturarDados();

        let dados = data;

        // Backup do progresso antigo.

        const chaveBackup =
            "super_cria_backup_anterior_0211";

        if (!localStorage.getItem(chaveBackup)) {

            localStorage.setItem(

                chaveBackup,

                JSON.stringify(local)
            );
        }

        // Primeiro acesso de uma conta.

        if (!dados) {

            dados = dadosIniciais(perfil.nickname);

            const importado = localStorage.getItem(

                "super_cria_importacao_0211"
            );

            const existeProgresso =

                local.adventure.maiorFase > 1 ||

                Boolean(local.adventure.partida) ||

                local.arcade.partidas > 0;

            if (!importado && existeProgresso) {

                const importar = confirm(

                    "Encontramos um progresso antigo " +

                    "neste navegador.\n\n" +

                    "Deseja importar esse progresso " +

                    "para a conta " +

                    perfil.nickname + "?"
                );

                if (importar) {

                    dados = local;
                }
            }

            // Cria a primeira linha sem sobrescrever
            // um progresso criado em outro dispositivo.

            const resultado = await bancoSC

                .from("progress")

                .insert({

                    user_id: perfil.id,

                    adventure: dados.adventure,

                    customization: dados.customization,

                    collection: dados.collection,

                    arcade: dados.arcade,

                    checkpoints: dados.checkpoints
                });

            if (resultado.error) {

                throw resultado.error;
            }

            localStorage.setItem(

                "super_cria_importacao_0211",

                perfil.id
            );
        }

        aplicarDados(dados, perfil.nickname);

        jogador = perfil;

        pronto = true;

        ultimoSave = JSON.stringify(capturarDados());

        status(

            "✓ Conta sincronizada",

            "#91e5a6"
        );

        console.log(

            "SUPER CRIA - PROGRESSO CARREGADO:",

            perfil.nickname
        );
    }

    // ========================================
    // ENCERRAR SINCRONIZACAO
    // ========================================

    function desconectar() {

        pronto = false;

        jogador = null;

        ultimoSave = "";

        indicador.style.display = "none";
    }

    // ========================================
    // SALVAMENTO AUTOMATICO
    // ========================================

    setInterval(() => {

        if (!pronto || !jogador) return;

        if (modoTeste083) return;

        if (salvando) return;

        salvar();

    }, 15000);

    // Salva quando o jogador volta ao menu.

    const menuAnterior = abrirMenu083;

    abrirMenu083 = function (...args) {

        const resultado = menuAnterior(...args);

        if (pronto && !modoTeste083) {

            salvar();
        }

        return resultado;
    };

    // Tenta sincronizar quando a internet volta.

    window.addEventListener("online", () => {

        if (pronto && !modoTeste083) {

            salvar(true);
        }
    });

    window.addEventListener("supercria:logout", () => {

        desconectar();
    });

    // ========================================
    // API DO SISTEMA ONLINE
    // ========================================

    window.progressoOnlineSC = {

        carregar,

        salvar,

        desconectar,

        get pronto() {

            return pronto;
        }
    };

    console.log(

        "SUPER CRIA 0.21.1 - PROGRESSO ONLINE OK!"
    );

})();
