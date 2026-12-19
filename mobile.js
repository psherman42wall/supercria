
// ============================================
// SUPER CRIA 0.22.1
// ANALOG MOBILE
// ============================================

(function () {

    "use strict";

    const raiz = document.documentElement;
    const container = document.getElementById("game-container");
    const menu = document.getElementById("menu");

    const mobile =
        /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
        (
            navigator.maxTouchPoints > 0 &&
            matchMedia("(pointer: coarse)").matches
        );

    if (!mobile) return;

    raiz.classList.add("mobileSC");

    let ponteiro = null;
    let pausadoRotacao = false;
    let estavaJogando = false;

    // ========================================
    // CONTROLES
    // ========================================

    const painel = document.createElement("div");

    painel.id = "analogMobileSC";

    painel.innerHTML = `
        <div id="zonaAnalogSC">

            <div id="baseAnalogSC">
                <div id="centroAnalogSC"></div>
            </div>

        </div>

        <button id="acaoASC"
            aria-label="Pular">A</button>

        <button id="acaoBSC"
            aria-label="Usar poder">B</button>

        <button id="motoMobileSC"
            aria-label="Desmontar da moto">🏍️</button>
    `;

    container.appendChild(painel);

    const zona = document.getElementById("zonaAnalogSC");
    const base = document.getElementById("baseAnalogSC");
    const centro = document.getElementById("centroAnalogSC");
    const moto = document.getElementById("motoMobileSC");

    // ========================================
    // ANALOGICO
    // ========================================

    function atualizarAnalogico(e) {

        const r = base.getBoundingClientRect();

        const raio = r.width * 0.30;

        let x = e.clientX - (r.left + r.width / 2);
        let y = e.clientY - (r.top + r.height / 2);

        const distancia = Math.hypot(x, y);

        if (distancia > raio) {

            x = x / distancia * raio;
            y = y / distancia * raio;
        }

        centro.style.transform = `
            translate(
                calc(-50% + ${x}px),
                calc(-50% + ${y}px)
            )
        `;

        const horizontal = x / raio;
        const vertical = y / raio;

        // Pequena zona morta para evitar
        // movimentos involuntarios.

        keys.ArrowLeft = horizontal < -0.20;
        keys.ArrowRight = horizontal > 0.20;

        keys.ArrowDown =
            vertical > 0.65 &&
            Math.abs(vertical) > Math.abs(horizontal);

        // Corrida na extremidade do analogico.

        keys.Shift = Math.abs(horizontal) > 0.85;
    }

    function soltarAnalogico() {

        ponteiro = null;

        keys.ArrowLeft = false;
        keys.ArrowRight = false;
        keys.ArrowDown = false;
        keys.Shift = false;

        centro.style.transform = "translate(-50%, -50%)";
    }

    zona.addEventListener("pointerdown", e => {

        if (!running || ponteiro !== null) return;

        e.preventDefault();

        ponteiro = e.pointerId;

        zona.setPointerCapture(e.pointerId);

        atualizarAnalogico(e);
    });

    zona.addEventListener("pointermove", e => {

        if (e.pointerId !== ponteiro) return;

        e.preventDefault();

        atualizarAnalogico(e);
    });

    [
        "pointerup",
        "pointercancel",
        "lostpointercapture"

    ].forEach(evento => {

        zona.addEventListener(evento, e => {

            if (e.pointerId === ponteiro) {

                soltarAnalogico();
            }
        });
    });

    // ========================================
    // BOTOES DE ACAO
    // ========================================

    function configurarBotao(id, comandos) {

        const botao = document.getElementById(id);

        let dedo = null;

        botao.addEventListener("pointerdown", e => {

            if (!running || dedo !== null) return;

            e.preventDefault();

            dedo = e.pointerId;

            botao.setPointerCapture(e.pointerId);

            comandos.forEach(comando => {

                keys[comando] = true;
            });

            botao.classList.add("pressionadoSC");
        });

        function soltar(e) {

            if (e && e.pointerId !== dedo) return;

            dedo = null;

            comandos.forEach(comando => {

                keys[comando] = false;
            });

            botao.classList.remove("pressionadoSC");
        }

        [
            "pointerup",
            "pointercancel",
            "lostpointercapture"

        ].forEach(evento => {

            botao.addEventListener(evento, soltar);
        });

        return () => soltar();
    }

    const soltarA = configurarBotao(
        "acaoASC",
        ["Space"]
    );

    const soltarB = configurarBotao(
        "acaoBSC",
        ["KeyF", "KeyX"]
    );

    const soltarMoto = configurarBotao(
        "motoMobileSC",
        ["KeyE"]
    );

    function limparControles() {

        soltarAnalogico();
        soltarA();
        soltarB();
        soltarMoto();
    }

    // ========================================
    // TELA CHEIA
    // ========================================

    const tela = document.createElement("button");

    tela.id = "telaCheiaSC";
    tela.textContent = "⛶ TELA CHEIA";

    document.body.appendChild(tela);

    async function telaCheia() {

        try {

            if (!document.fullscreenElement &&
                raiz.requestFullscreen) {

                await raiz.requestFullscreen();
            }

        } catch (erro) {

            console.log("Tela cheia indisponivel.");
        }

        try {

            if (screen.orientation?.lock) {

                await screen.orientation.lock("landscape");
            }

        } catch (erro) {

            console.log("Gire o celular manualmente.");
        }

        atualizarMobile();
    }

    tela.onclick = telaCheia;

    // ========================================
    // ROTACAO
    // ========================================

    const aviso = document.createElement("div");

    aviso.id = "girarCelularSC";

    aviso.innerHTML = `
        <div class="iconeGirarSC">📱</div>

        <h2>VIRA O CELULAR, CRIA!</h2>

        <p>
            Jogue com o celular deitado
            para aproveitar toda a aventura.
        </p>

        <button id="girarAgoraSC">
            TELA CHEIA
        </button>

        <button id="voltarMobileSC">
            VOLTAR AO MENU
        </button>
    `;

    document.body.appendChild(aviso);

    document.getElementById("girarAgoraSC").onclick =
        telaCheia;

    document.getElementById("voltarMobileSC").onclick =
        () => {

            pausadoRotacao = false;

            limparControles();

            abrirMenu083();

            atualizarMobile();
        };

    function vertical() {

        return matchMedia("(orientation: portrait)").matches;
    }

    function contaAberta() {

        const conta = document.getElementById("contaSC");

        return Boolean(conta && !conta.hidden);
    }

    function menuAberto() {

        return getComputedStyle(menu).display !== "none";
    }

    // ========================================
    // DIMENSIONAMENTO DA TELA
    // ========================================

    function dimensionar() {

        const viewport = window.visualViewport;

        const largura = Math.min(
            window.innerWidth,
            viewport?.width || window.innerWidth
        );

        const altura = Math.min(
            window.innerHeight,
            viewport?.height || window.innerHeight
        );

        raiz.style.setProperty(
            "--mobile-largura",
            largura + "px"
        );

        raiz.style.setProperty(
            "--mobile-altura",
            altura + "px"
        );
    }

    // ========================================
    // ATUALIZAR INTERFACE
    // ========================================

    function atualizarMobile() {

        const conta = contaAberta();
        const noMenu = menuAberto();

        raiz.classList.toggle("contaMobileSC", conta);

        if (conta || noMenu) {

            pausadoRotacao = false;

        } else if (running && vertical()) {

            running = false;

            pausadoRotacao = true;

            limparControles();

        } else if (pausadoRotacao && !vertical()) {

            if (!document.hidden) {

                pausadoRotacao = false;

                running = true;
            }
        }

        const jogando =
            running &&
            !conta &&
            !noMenu &&
            !vertical();

        if (estavaJogando && !jogando) {

            limparControles();
        }

        estavaJogando = jogando;

        raiz.classList.toggle(
            "jogandoMobileSC",
            jogando
        );

        raiz.classList.toggle(
            "girarMobileSC",
            pausadoRotacao && !conta && !noMenu
        );

        moto.hidden =
            !jogando ||
            typeof montado05 === "undefined" ||
            !montado05;
    }

    // ========================================
    // EVENTOS
    // ========================================

    function redimensionar() {

        limparControles();

        dimensionar();

        atualizarMobile();
    }

    window.addEventListener("resize", redimensionar);

    window.visualViewport?.addEventListener(
        "resize",
        redimensionar
    );

    window.addEventListener("orientationchange", () => {

        redimensionar();

        setTimeout(redimensionar, 300);
    });

    window.addEventListener("blur", limparControles);

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            limparControles();

            if (
                window.progressoOnlineSC?.pronto &&
                !modoTeste083
            ) {

                salvarAventura083();

                window.progressoOnlineSC.salvar();
            }

        } else {

            redimensionar();
        }
    });

    window.addEventListener("supercria:login", atualizarMobile);

    window.addEventListener("supercria:logout", () => {

        pausadoRotacao = false;

        limparControles();

        atualizarMobile();
    });

    document.addEventListener(
        "fullscreenchange",
        redimensionar
    );

    painel.addEventListener("contextmenu", e => {

        e.preventDefault();
    });

    setInterval(atualizarMobile, 80);

    dimensionar();
    atualizarMobile();

    window.mobileSC = {

        ativo: true,
        telaCheia,
        atualizar: atualizarMobile,
        vertical
    };

    console.log(
        "SUPER CRIA 0.22.1 - ANALOG MOBILE OK!"
    );

})();

