
// ============================================
// SUPER CRIA 0.22.0
// MOBILE EDITION
// ============================================

(function () {

    "use strict";

    const raiz = document.documentElement;

    const container = document.getElementById(
        "game-container"
    );

    const menu = document.getElementById("menu");

    const controles = document.getElementById(
        "controls"
    );

    let mobile = false;
    let pausadoPorRotacao = false;
    let ignorarRotacao = false;

    // ========================================
    // IDENTIFICAR DISPOSITIVO
    // ========================================

    function detectarMobile() {

        const toque =

            navigator.maxTouchPoints > 0;

        const ponteiro = window.matchMedia(

            "(pointer: coarse)"

        ).matches;

        const navegador =

            /Android|iPhone|iPad|iPod|Mobile/i

            .test(navigator.userAgent);

        return navegador || (toque && ponteiro);
    }

    function vertical() {

        return window.matchMedia(

            "(orientation: portrait)"

        ).matches;
    }

    function contaAberta() {

        const conta = document.getElementById(
            "contaSC"
        );

        return Boolean(conta && !conta.hidden);
    }

    function menuAberto() {

        return getComputedStyle(menu).display

            !== "none";
    }

    function limparTeclas() {

        Object.keys(keys).forEach(tecla => {

            keys[tecla] = false;
        });
    }

    // ========================================
    // AVISO DE ROTACAO
    // ========================================

    const aviso = document.createElement("div");

    aviso.id = "girarCelularSC";

    aviso.innerHTML = `

        <div class="iconeGirarSC">📱</div>

        <h2>VIRA O CELULAR, CRIA!</h2>

        <p>

            A aventura fica muito melhor

            com o celular deitado.

        </p>

        <button id="girarAgoraSC">

            TELA CHEIA

        </button>

        <button id="continuarVerticalSC">

            CONTINUAR ASSIM

        </button>

    `;

    document.body.appendChild(aviso);

    // ========================================
    // TELA CHEIA
    // ========================================

    const botaoTela = document.createElement(
        "button"
    );

    botaoTela.id = "telaCheiaSC";

    botaoTela.textContent = "⛶ TELA CHEIA";

    document.body.appendChild(botaoTela);

    async function telaCheia() {

        try {

            if (!document.fullscreenElement) {

                if (raiz.requestFullscreen) {

                    await raiz.requestFullscreen();

                } else if (raiz.webkitRequestFullscreen) {

                    await raiz.webkitRequestFullscreen();
                }
            }

        } catch (erro) {

            console.log(

                "Tela cheia indisponivel:",

                erro.message
            );
        }

        try {

            if (screen.orientation?.lock) {

                await screen.orientation.lock(

                    "landscape"
                );
            }

        } catch (erro) {

            console.log(

                "Rotacao manual necessaria."
            );
        }

        atualizarMobile();
    }

    botaoTela.addEventListener(

        "click",

        telaCheia
    );

    document.getElementById(

        "girarAgoraSC"

    ).addEventListener(

        "click",

        telaCheia
    );

    // ========================================
    // CONTINUAR NA VERTICAL
    // ========================================

    document.getElementById(

        "continuarVerticalSC"

    ).addEventListener("click", () => {

        ignorarRotacao = true;

        if (

            pausadoPorRotacao &&

            !contaAberta() &&

            !menuAberto()

        ) {

            running = true;
        }

        pausadoPorRotacao = false;

        atualizarMobile();
    });

    // ========================================
    // BOTAO PAUSA
    // ========================================

    const pausa = document.createElement(
        "button"
    );

    pausa.id = "pausaMobileSC";

    pausa.textContent = "Ⅱ";

    pausa.setAttribute(

        "aria-label",

        "Pausar aventura"
    );

    container.appendChild(pausa);

    pausa.addEventListener("click", () => {

        if (!running || contaAberta()) return;

        limparTeclas();

        // Usa o comando de pausa existente.
        window.dispatchEvent(

            new KeyboardEvent("keydown", {

                code: "Escape",

                key: "Escape",

                bubbles: true,

                cancelable: true
            })
        );

        window.dispatchEvent(

            new KeyboardEvent("keyup", {

                code: "Escape",

                key: "Escape",

                bubbles: true
            })
        );

        atualizarMobile();
    });

    // ========================================
    // MELHORAR NOMES DOS CONTROLES
    // ========================================

    const nomes = {

        ArrowLeft: "Andar para esquerda",

        ArrowRight: "Andar para direita",

        ArrowDown: "Agachar ou entrar na manilha",

        Shift: "Correr ou usar poder",

        Space: "Pular"
    };

    controles.querySelectorAll(

        "[data-key]"

    ).forEach(botao => {

        const tecla = botao.dataset.key;

        botao.setAttribute(

            "aria-label",

            nomes[tecla] || tecla
        );

        botao.addEventListener(

            "contextmenu",

            evento => evento.preventDefault()
        );
    });

    // ========================================
    // ATUALIZAR ESTADO MOBILE
    // ========================================

    function atualizarMobile() {

        mobile = detectarMobile();

        raiz.classList.toggle(

            "mobileSC",

            mobile
        );

        if (!mobile) {

            raiz.classList.remove(

                "jogandoMobileSC",

                "girarMobileSC",

                "contaMobileSC"
            );

            return;
        }

        const conta = contaAberta();

        const noMenu = menuAberto();

        raiz.classList.toggle(

            "contaMobileSC",

            conta
        );

        if (conta || noMenu) {

            pausadoPorRotacao = false;

            ignorarRotacao = false;

            raiz.classList.remove(

                "jogandoMobileSC",

                "girarMobileSC"
            );

            return;
        }

        const emAventura =

            running || pausadoPorRotacao;

        const precisaGirar =

            emAventura &&

            vertical() &&

            !ignorarRotacao;

        if (precisaGirar) {

            if (running) {

                running = false;

                pausadoPorRotacao = true;

                limparTeclas();
            }

        } else if (pausadoPorRotacao) {

            pausadoPorRotacao = false;

            running = true;
        }

        raiz.classList.toggle(

            "girarMobileSC",

            precisaGirar
        );

        raiz.classList.toggle(

            "jogandoMobileSC",

            running && !precisaGirar
        );
    }

    // ========================================
    // EVENTOS DO CELULAR
    // ========================================

    window.addEventListener("resize", () => {

        limparTeclas();

        atualizarMobile();
    });

    window.addEventListener(

        "orientationchange",

        () => {

            limparTeclas();

            setTimeout(atualizarMobile, 250);
        }
    );

    document.addEventListener(

        "fullscreenchange",

        atualizarMobile
    );

    window.addEventListener(

        "supercria:login",

        atualizarMobile
    );

    window.addEventListener(

        "supercria:logout",

        () => {

            limparTeclas();

            pausadoPorRotacao = false;

            ignorarRotacao = false;

            atualizarMobile();
        }
    );

    // ========================================
    // PROTEGER CONTROLES AO MINIMIZAR
    // ========================================

    document.addEventListener(

        "visibilitychange",

        () => {

            if (document.hidden) {

                limparTeclas();

                if (

                    running &&

                    window.progressoOnlineSC?.pronto &&

                    !modoTeste083

                ) {

                    try {

                        salvarAventura083(true);

                        window.progressoOnlineSC.salvar();

                    } catch (erro) {

                        console.warn(erro);
                    }
                }
            }
        }
    );

    // ========================================
    // BLOQUEAR MENU DE CONTEXTO NO JOGO
    // ========================================

    canvas.addEventListener(

        "contextmenu",

        evento => {

            if (mobile) {

                evento.preventDefault();
            }
        }
    );

    // ========================================
    // MONITORAR INTERFACE
    // ========================================

    setInterval(

        atualizarMobile,

        150
    );

    // ========================================
    // API MOBILE
    // ========================================

    window.mobileSC = {

        get ativo() {

            return mobile;
        },

        telaCheia,

        atualizar: atualizarMobile,

        vertical
    };

    atualizarMobile();

    console.log(

        "SUPER CRIA 0.22.0 - MOBILE EDITION OK!"
    );

})();
