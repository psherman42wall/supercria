
// ============================================
// SUPER CRIA 0.8.3 - MINHA AVENTURA
// MENU, PAUSA E SALVAMENTO AUTOMÁTICO
// ============================================

const CHAVE_AVENTURA083 =
    "super_cria_aventura_v1";

const nomesFases083 = {
    1: "Comunidade",
    2: "Barbearia",
    3: "Avenida Brasil",
    4: "Copacabana",
    5: "Maracana",
    6: "Corcovado",
    7: "Feira de Sao Cristovao",
    8: "Madureira",
    9: "Trilhos Cariocas",
10: "Centro do Rio",
    11: "Sambodromo"
};

const TOTAL_FASES = Object.keys(nomesFases083).length;

let dados083 = {
    versao: 1,
    partida: null,
    maiorFase: 1,
    fasesConcluidas: [],
    aventurasConcluidas: 0,
    recordeMoedas: 0,
    som: true
};

let modoTeste083 = false;
let restaurando083 = false;
let partidaAtiva083 = false;
let pausado083 = false;
let personalizando083 = false;
let ultimoSave083 = 0;
let faseObservada083 = 1;
let erroSave083 = false;

// ============================================
// CARREGAMENTO DO PROGRESSO
// ============================================

function carregarDados083() {

    try {

        const salvo = JSON.parse(
            localStorage.getItem(
                CHAVE_AVENTURA083
            )
        );

        if (!salvo || salvo.versao !== 1) {
            return;
        }

        dados083.maiorFase = Math.max(
            1,
            Math.min(
                TOTAL_FASES,
                Number(salvo.maiorFase) || 1
            )
        );

        dados083.fasesConcluidas =
            Array.isArray(salvo.fasesConcluidas)

                ? salvo.fasesConcluidas.filter(
                    n => Object.keys(nomesFases083).map(Number).includes(n)
                )

                : [];

        dados083.aventurasConcluidas =
            Math.max(
                0,
                Number(
                    salvo.aventurasConcluidas
                ) || 0
            );

        dados083.recordeMoedas =
            Math.max(
                0,
                Number(salvo.recordeMoedas) || 0
            );

        dados083.som = salvo.som !== false;

        const p = salvo.partida;

        if (
            p &&
            Object.keys(nomesFases083).map(Number).includes(p.fase) &&
            Number.isFinite(p.moedas) &&
            Number.isFinite(p.vidas) &&
            p.vidas > 0
        ) {

            dados083.partida = {
                fase: p.fase,
                moedas: Math.max(
                    0, Math.floor(p.moedas)
                ),
                vidas: Math.max(
                    1, Math.floor(p.vidas)
                ),
                data: p.data || ""
            };
        }

    } catch (erro) {

        console.warn(
            "Erro ao carregar aventura.",
            erro
        );
    }
}

function gravarDados083() {

    try {

        localStorage.setItem(
            CHAVE_AVENTURA083,
            JSON.stringify(dados083)
        );

        erroSave083 = false;

        return true;

    } catch (erro) {

        erroSave083 = true;

        console.warn(
            "Erro ao salvar aventura.",
            erro
        );

        return false;
    }
}

carregarDados083();

soundEnabled = dados083.som;

// ============================================
// IDENTIFICAÇÃO DA FASE ATUAL
// ============================================

function faseAtual083() {

    if (
        typeof faseAvenida08 !== "undefined" &&
        faseAvenida08
    ) {
        return 3;
    }

    if (
        typeof faseBarbearia07 !== "undefined" &&
        faseBarbearia07
    ) {
        return 2;
    }

    if (level === 1) {
        return 1;
    }

    if (
        typeof avenidaConcluida08 !== "undefined" &&
        avenidaConcluida08
    ) {
        return 4;
    }

    return 2;
}

// ============================================
// SALVAMENTO AUTOMÁTICO
// ============================================

function salvarAventura083(notificar = false) {

    if (
        modoTeste083 ||
        restaurando083 ||
        !partidaAtiva083 ||
        lives <= 0
    ) {

        return false;
    }

    const fase = faseAtual083();

    dados083.partida = {
        fase,
        moedas: coins,
        vidas: lives,
        data: new Date().toISOString()
    };

    dados083.maiorFase = Math.max(
        dados083.maiorFase,
        fase
    );

    dados083.recordeMoedas = Math.max(
        dados083.recordeMoedas,
        coins
    );

    dados083.som = soundEnabled;

    const salvo = gravarDados083();

    salvarPerfil082();

    if (notificar) {

        mostrarAvisoSave083(
            salvo
                ? "AVENTURA SALVA!"
                : "NÃO FOI POSSÍVEL SALVAR"
        );
    }

    return salvo;
}

// ============================================
// NOTIFICAÇÃO DISCRETA
// ============================================

let avisoTimer083 = null;

function mostrarAvisoSave083(mensagem) {

    let aviso = document.getElementById(
        "avisoSave083"
    );

    if (!aviso) {

        aviso = document.createElement("div");

        aviso.id = "avisoSave083";

        document.getElementById(
            "game-container"
        ).appendChild(aviso);
    }

    aviso.textContent = mensagem;

    aviso.classList.add("visivel083");

    clearTimeout(avisoTimer083);

    avisoTimer083 = setTimeout(() => {

        aviso.classList.remove(
            "visivel083"
        );

    }, 1800);
}

// ============================================
// LIMPAR COMANDOS PRESSIONADOS
// ============================================

function limparTeclas083() {

    Object.keys(keys).forEach(k => {

        keys[k] = false;
    });
}

// ============================================
// PRÉVIA DO PERSONAGEM SALVO
// ============================================

function desenharPerfilMenu083() {

    const c = document.getElementById(
        "avatar083"
    );

    if (!c) return;

    const g = c.getContext("2d");

    g.clearRect(
        0, 0, c.width, c.height
    );

    g.imageSmoothingEnabled = false;

    g.fillStyle = "#304953";

    g.fillRect(
        0, 0, c.width, c.height
    );

    g.save();

    g.translate(
        c.width / 2,
        c.height - 12
    );

    g.scale(1.05, 1.05);

    desenharCria082(g);

    g.restore();
}

// ============================================
// MENU PRINCIPAL
// ============================================

function abrirMenu083() {

    if (partidaAtiva083) {

        salvarAventura083();
    }

    running = false;
    pausado083 = false;
    partidaAtiva083 = false;
    personalizando083 = false;

    limparTeclas083();

    const menu = document.getElementById(
        "menu"
    );

    const p = dados083.partida;

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="menuPrincipal083">

            <div class="logo083">

                <div class="titulo083">
                    SUPER CRIA
                </div>

                <div class="sub083">
                    AS AVENTURAS DO RJ
                </div>

                <div class="slogan083">
                    O RIO COMO VOCÊ NUNCA JOGOU
                </div>

            </div>

            <div class="perfilMenu083">

                <canvas
                    id="avatar083"
                    width="76"
                    height="96">
                </canvas>

                <div class="infoPerfil083">

                    <strong
                        id="nomeMenu083">
                    </strong>

                    <span>
                        ${p
                            ? "Mundo 1-" +
                                p.fase +
                                " | " +
                                nomesFases083[p.fase]

                            : "Sua aventura começa aqui!"
                        }
                    </span>

                    <small>
                        ${p
                            ? "R$ " +
                                p.moedas +
                                " | " +
                                p.vidas +
                                " vidas"

                            : "Nenhuma partida salva"
                        }
                    </small>

                </div>

            </div>

            <div class="botoesMenu083">

                <button
                    class="destaque083"
                    ${p ? "" : "disabled"}
                    onclick="continuarAventura083()">

                    ▶ CONTINUAR AVENTURA

                </button>

                <button
                    onclick="novaAventura083()">

                    NOVA AVENTURA

                </button>

                <button
                    onclick="editarCria083()">

                    MEU CRIA

                </button>

                <button
                    onclick="abrirMapa083()">

                    MAPA DO RJ

                </button>

                <button disabled>

                    FIGURINHAS DO RJ - EM BREVE

                </button>

                <button
                    onclick="configuracoes083()">

                    CONFIGURAÇÕES

                </button>

            </div>

            <div class="rodape083">

                VERSÃO 0.8.3 |
                SALVAMENTO LOCAL

            </div>

        </div>
    `;

    document.getElementById(
        "nomeMenu083"
    ).textContent = perfil082.nome || "Cria";

    desenharPerfilMenu083();
}

// ============================================
// NOVA AVENTURA
// ============================================

function novaAventura083() {

    if (dados083.partida) {

        const confirmar = window.confirm(

            "Começar uma nova aventura?\n\n" +

            "A partida atual será substituída " +
            "quando você iniciar o jogo.\n\n" +

            "Seus cabelos e recompensas " +
            "permanentes serão mantidos."
        );

        if (!confirmar) return;
    }

    personalizando083 = false;

    abrirPersonalizacao082();

    adicionarVoltarEditor083();
}

// ============================================
// EDITAR PERSONAGEM SEM APAGAR PARTIDA
// ============================================

function editarCria083() {

    personalizando083 = true;

    abrirPersonalizacao082();

    const botao = document.querySelector(
        ".partiu082"
    );

    if (botao) {

        botao.textContent =
            "SALVAR MEU CRIA";

        botao.onclick = () => {

            perfil082.nome =
                perfil082.nome.trim()
                    .slice(0, 18) || "Cria";

            salvarPerfil082();

            personalizando083 = false;

            abrirMenu083();
        };
    }

    adicionarVoltarEditor083();
}

function adicionarVoltarEditor083() {

    const editor = document.querySelector(
        ".personalizacao082"
    );

    if (!editor) return;

    const voltar = document.createElement(
        "button"
    );

    voltar.className = "voltar083";

    voltar.textContent = "VOLTAR AO MENU";

    voltar.onclick = abrirMenu083;

    editor.appendChild(voltar);
}

// ============================================
// INICIAR PARTIDA NORMAL
// ============================================

const iniciarAnterior083 = startGame;

startGame = function (...args) {

    pausado083 = false;

    iniciarAnterior083(...args);

    if (
        !restaurando083 &&
        !modoTeste083
    ) {

        partidaAtiva083 = true;

        faseObservada083 = faseAtual083();

        ultimoSave083 = frame;

        salvarAventura083();
    }
};

// ============================================
// CONTINUAR AVENTURA
// ============================================

function continuarAventura083() {

    if (!dados083.partida) return;

    const p = {
        ...dados083.partida
    };

    modoTeste083 = false;

    restaurando083 = true;

    try {

        startGame();

        if (p.fase > 1) {

            level = 2;

            faseBarbearia07 = false;

            faseAvenida08 = false;

            barbeariaConcluida07 =
                p.fase >= 3;

            avenidaConcluida08 =
                p.fase >= 4;
                faseMaracana010 = p.fase === 5;
faseCristo014 = p.fase === 6;
faseFeira015 = p.fase === 7;
faseMadureira016 = p.fase === 8;
faseTrilhos017 = p.fase === 9;
faseCentro019 = p.fase === 10;
faseSambodromo020 = p.fase === 11;

            loadLevel();
        }

        coins = p.moedas;

        lives = p.vidas;

        if (
            typeof nextExtraLife !==
                "undefined"
        ) {

            nextExtraLife =
                (Math.floor(coins / 100) + 1)
                * 100;
        }

        player.invincible = 120;

        faseObservada083 = faseAtual083();

        partidaAtiva083 = true;

        pausado083 = false;

        running = true;

        ultimoSave083 = frame;

        updateHUD();

        atualizarNomeHUD082();

        limparTeclas083();

        document.getElementById(
            "menu"
        ).style.display = "none";

        say(
            "BEM-VINDO DE VOLTA, " +
            perfil082.nome.toUpperCase() +
            "!",
            180
        );

    } catch (erro) {

        console.error(
            "Erro ao continuar aventura.",
            erro
        );

        partidaAtiva083 = false;

        abrirMenu083();

        alert(
            "Não foi possível restaurar " +
            "a fase salva."
        );

    } finally {

        restaurando083 = false;
    }
}

// ============================================
// MONITORAMENTO DA PROGRESSÃO
// ============================================

const atualizarAnterior083 = update;

update = function (...args) {

    if (!running || pausado083) return;

    atualizarAnterior083(...args);

    if (
        !running ||
        !partidaAtiva083 ||
        modoTeste083 ||
        restaurando083
    ) return;

    const fase = faseAtual083();

    // Detecta mudança de fase

    if (fase > faseObservada083) {

        if (
            !dados083.fasesConcluidas.includes(
                faseObservada083
            )
        ) {

            dados083.fasesConcluidas.push(
                faseObservada083
            );
        }

        faseObservada083 = fase;

        salvarAventura083(true);
    }

    // Salva aproximadamente a cada 5 segundos
    // de jogo a 60 quadros por segundo.

    if (frame - ultimoSave083 >= 300) {

        ultimoSave083 = frame;

        salvarAventura083();
    }
};

// ============================================
// PAUSAR PARTIDA
// ============================================

function pausarAventura083() {

    if (!running) return;

    if (!modoTeste083) {

        salvarAventura083();
    }

    running = false;

    pausado083 = true;

    limparTeclas083();

    const menu = document.getElementById(
        "menu"
    );

    menu.style.display = "flex";

    menu.innerHTML = `

        <div class="painel083">

            <h1>DEU UMA PAUSA?</h1>

            <p>
                MUNDO 1-${faseAtual083()}
                |
                ${nomesFases083[faseAtual083()]}
            </p>

            <div class="botoesMenu083">

                <button
                    class="destaque083"
                    onclick="retomar083()">

                    ▶ VOLTAR AO JOGO

                </button>

                <button
                    ${modoTeste083
                        ? "disabled" : ""}
                    onclick="salvarAventura083(true)">

                    SALVAR AVENTURA

                </button>

                <button
                    onclick="sairParaMenu083()">

                    MENU PRINCIPAL

                </button>

            </div>

            <small>
                ${modoTeste083

                    ? "Modo de teste - sem salvamento"

                    : "Seu progresso fica neste navegador"
                }
            </small>

        </div>
    `;
}

function retomar083() {

    pausado083 = false;

    running = true;

    limparTeclas083();

    document.getElementById(
        "menu"
    ).style.display = "none";
}

function sairParaMenu083() {

    if (!modoTeste083) {

        salvarAventura083();
    }

    partidaAtiva083 = false;

    modoTeste083 = false;

    abrirMenu083();
}

// ============================================
// FIM DA PARTIDA
// ============================================

const finalizarAnterior083 = finishGame;

finishGame = function (venceu) {

    if (!modoTeste083) {

        dados083.recordeMoedas = Math.max(
            dados083.recordeMoedas,
            coins
        );

        if (venceu) {

            dados083.aventurasConcluidas++;

            dados083.maiorFase = TOTAL_FASES;

            dados083.fasesConcluidas =
                Object.keys(nomesFases083).map(Number);
        }

        // Encerra a partida atual, mas mantém
        // todas as recompensas permanentes.

        dados083.partida = null;

        gravarDados083();
    }

    partidaAtiva083 = false;

    pausado083 = false;

    finalizarAnterior083(venceu);

    const menu = document.getElementById(
        "menu"
    );

    menu.innerHTML = `

        <div class="painel083">

            <h1>
                ${venceu

                    ? "BRABO DEMAIS!"

                    : "DEU RUIM, CRIA!"
                }
            </h1>

            <p>
                ${venceu

                    ? "Você concluiu a aventura!"

                    : "Bora tentar mais uma vez?"
                }
            </p>

            <div class="resultado083">

                <strong>R$ ${coins}</strong>

                <span>
                    Moedas nesta partida
                </span>

            </div>

            <div class="botoesMenu083">

                <button
                    class="destaque083"
                    onclick="reiniciar083()">

                    JOGAR NOVAMENTE

                </button>

                <button
                    onclick="sairParaMenu083()">

                    MENU PRINCIPAL

                </button>

            </div>

        </div>
    `;
};

function reiniciar083() {

    modoTeste083 = false;

    novaAventura083();
}

// ============================================
// MAPA PROVISÓRIO DO RIO
// ============================================

function abrirMapa083() {

    const menu = document.getElementById(
        "menu"
    );

    menu.innerHTML = `

        <div class="painel083">

            <h1>MAPA DO RJ</h1>

            <p>OS PRIMEIROS CAMINHOS DO CRIA</p>

            <div class="mapa083">

                ${Object.keys(nomesFases083).map(Number).map(fase => {

                    const concluida =
                        dados083.fasesConcluidas
                            .includes(fase);

                    const liberada =
                        fase <= dados083.maiorFase;

                    const icones = {
                        1: "🏘️",
                        2: "💈",
                        3: "🚌",
                        4: "🏖️",
                        5: "🏟️",
6: "⛰️",
7: "🍉",
8: "🎵",
9: "🚆",
10: "🏙️"
                    };

                    return `

                        <div class="faseMapa083
                            ${liberada
                                ? ""
                                : "bloqueada083"}">

                            <div class="iconeMapa083">

                                ${liberada
                                    ? icones[fase]
                                    : "🔒"}

                            </div>

                            <strong>
                                1-${fase}
                            </strong>

                            <span>
                                ${nomesFases083[fase]}
                            </span>

                            <small>

                                ${concluida

                                    ? "CONCLUÍDA"

                                    : liberada

                                        ? "DESCOBERTA"

                                        : "BLOQUEADA"
                                }

                            </small>

                        </div>
                    `;

                }).join("")}

                <div class="
                    faseMapa083 bloqueada083">

                    <div class="iconeMapa083">
                        ?
                    </div>

                    <strong>???</strong>

                    <span>Segredo do RJ</span>

                    <small>DESCONHECIDO</small>

                </div>

            </div>

            <p class="textoPequeno083">

                O Rio ainda tem muitos
                segredos para revelar...

            </p>

            <button
                class="voltar083"
                onclick="abrirMenu083()">

                VOLTAR

            </button>

        </div>
    `;
}

// ============================================
// CONFIGURAÇÕES
// ============================================

function configuracoes083() {

    const menu = document.getElementById(
        "menu"
    );

    menu.innerHTML = `

        <div class="painel083">

            <h1>CONFIGURAÇÕES</h1>

            <div class="botoesMenu083">

                <button
                    onclick="alternarSom083()">

                    SOM:
                    ${soundEnabled
                        ? "LIGADO"
                        : "DESLIGADO"}

                </button>

                <button
                    onclick="alternarDev083()">

                    MENU DE TESTES:
                    ${devVisivel083
                        ? "VISÍVEL"
                        : "OCULTO"}

                </button>

                <button
                    onclick="apagarPartida083()">

                    APAGAR PARTIDA SALVA

                </button>

                <button
                    onclick="abrirMenu083()">

                    VOLTAR

                </button>

            </div>

            <p class="textoPequeno083">

                Apagar a partida não remove
                seu personagem ou os cabelos
                desbloqueados.

            </p>

        </div>
    `;
}

function alternarSom083() {

    soundEnabled = !soundEnabled;

    dados083.som = soundEnabled;

    gravarDados083();

    configuracoes083();
}

function apagarPartida083() {

    if (!window.confirm(

        "Apagar somente a partida salva?\n\n" +

        "Seu personagem e suas recompensas " +
        "serão mantidos."

    )) return;

    dados083.partida = null;

    partidaAtiva083 = false;

    gravarDados083();

    abrirMenu083();
}

// ============================================
// MODO DESENVOLVEDOR
// ============================================

let devVisivel083 = true;

const selecionarAnterior083 =
    selecionarFase08;

selecionarFase08 = function (numero) {

    // Protege o progresso da aventura real.

    if (partidaAtiva083) {

        salvarAventura083();
    }

    partidaAtiva083 = false;

    modoTeste083 = true;

    pausado083 = false;

    selecionarAnterior083(numero);

    mostrarAvisoSave083(
        "MODO TESTE - SEM SAVE"
    );
};

function alternarDev083() {

    devVisivel083 = !devVisivel083;

    const seletor = document.getElementById(
        "seletor08"
    );

    if (seletor) {

        seletor.style.display =
            devVisivel083 ? "flex" : "none";
    }

    configuracoes083();
}

// ============================================
// PROTEÇÃO DAS RECOMPENSAS NO MODO TESTE
// ============================================

const bossAnterior083 = derrotarBoss07;

derrotarBoss07 = function (...args) {

    if (!modoTeste083) {

        bossAnterior083(...args);

        salvarAventura083(true);

        return;
    }

    // Preserva os desbloqueios reais
    // ao testar o chefão.

    const cabeloLiberado =
        perfil082.barbearia;

    const estiloAnterior =
        perfil082.cabelo;

    bossAnterior083(...args);

    perfil082.barbearia = cabeloLiberado;

    perfil082.cabelo = estiloAnterior;

    salvarPerfil082();
};

// ============================================
// BOTÃO DE PAUSA
// ============================================

const botaoPausa083 =
    document.createElement("button");

botaoPausa083.id = "botaoPausa083";

botaoPausa083.textContent = "Ⅱ";

botaoPausa083.title = "Pausar jogo (P)";

botaoPausa083.setAttribute(
    "aria-label",
    "Pausar jogo"
);

botaoPausa083.onclick = () => {

    if (pausado083) {

        retomar083();

    } else if (running) {

        pausarAventura083();
    }
};

document.getElementById(
    "game-container"
).appendChild(botaoPausa083);

// ============================================
// ATALHOS
// ============================================

window.addEventListener("keydown", e => {

    if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
    ) return;

    if (e.code === "KeyP" && !e.repeat) {

        e.preventDefault();

        if (pausado083) {

            retomar083();

        } else if (running) {

            pausarAventura083();
        }
    }
});

// ============================================
// SALVAR AO SAIR DA PÁGINA
// ============================================

window.addEventListener("pagehide", () => {

    salvarAventura083();
});

document.addEventListener(
    "visibilitychange",
    () => {

        if (document.hidden) {

            salvarAventura083();

            if (running) {

                pausarAventura083();
            }
        }
    }
);

// ============================================
// REDIRECIONAR MENU ANTIGO
// ============================================

showCriaSelection = function () {

    abrirMenu083();
};

// Redireciona o botão Meu Cria
// do seletor de testes.

if (typeof botaoMeuCria082 !== "undefined") {

    const novoBotao =
        botaoMeuCria082.cloneNode(true);

    novoBotao.onclick = () => {

        if (partidaAtiva083) {

            salvarAventura083();
        }

        partidaAtiva083 = false;

        modoTeste083 = false;

        editarCria083();
    };

    botaoMeuCria082.replaceWith(novoBotao);
}

// ============================================
// INICIALIZAÇÃO
// ============================================

abrirMenu083();

console.log(
    "SUPER CRIA 0.8.3 - MINHA AVENTURA!"
);
