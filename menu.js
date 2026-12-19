
// ============================================
// SUPER CRIA 0.13.1
// NOVO MENU PRINCIPAL
// ============================================

(function () {

    const menu = document.getElementById("menu");

    if (!menu) return;

    let animacao013 = 0;
    let ultimoQuadro013 = 0;

    // ========================================
    // UTILIDADES GRAFICAS
    // ========================================

    function aleatorio013(n) {

        const v = Math.sin(n * 127.1 + 311.7)
            * 43758.5453;

        return v - Math.floor(v);
    }

    function bloco013(g, x, y, w, h, cor) {

        g.fillStyle = cor;
        g.fillRect(
            Math.round(x),
            Math.round(y),
            w,
            h
        );
    }

    function poligono013(g, pontos, cor) {

        g.beginPath();

        pontos.forEach((p, i) => {

            if (i === 0) {
                g.moveTo(p[0], p[1]);
            } else {
                g.lineTo(p[0], p[1]);
            }
        });

        g.closePath();
        g.fillStyle = cor;
        g.fill();
    }

    // ========================================
    // CASAS DA COMUNIDADE
    // ========================================

    function casaMenu013(g, x, y, w, h, seed) {

        const cores = [
            "#bb7658",
            "#d4ad79",
            "#92aaa6",
            "#c99b83",
            "#aeb6a3",
            "#bd8c62"
        ];

        const cor = cores[
            Math.floor(aleatorio013(seed) * cores.length)
        ];

        bloco013(g, x + 5, y + 4, w, h, "#435952");

        bloco013(g, x, y, w, h, cor);

        bloco013(g, x, y, 3, h, "#ffffff25");

        bloco013(g, x + w - 6, y, 6, h, "#00000020");

        // Telhado

        bloco013(g, x - 3, y - 7, w + 6, 8, "#755443");

        bloco013(g, x - 3, y - 7, w + 6, 2, "#bd8b67");

        // Janelas

        for (let i = 0; i < 2; i++) {

            const wx = x + 8 + i * (w / 2);

            bloco013(g, wx, y + 12, 13, 18, "#314a56");

            bloco013(g, wx + 2, y + 14, 4, 12, "#7798a4");

            bloco013(g, wx + 6, y + 12, 2, 18, "#d0c4ab");

            bloco013(g, wx - 2, y + 30, 17, 3, "#8b8172");
        }

        // Porta

        bloco013(
            g, x + w - 22,
            y + h - 27, 15, 27, "#655346"
        );

        // Caixa d'agua

        if (aleatorio013(seed + 21) > .45) {

            bloco013(g, x + w - 28, y - 23, 22, 16, "#355e7d");

            bloco013(g, x + w - 26, y - 21, 4, 12, "#6e9bb1");

            bloco013(g, x + w - 30, y - 25, 26, 4, "#294961");
        }

        // Antena

        if (aleatorio013(seed + 12) > .7) {

            bloco013(g, x + 10, y - 28, 2, 21, "#5b6663");

            bloco013(g, x + 3, y - 26, 16, 2, "#5b6663");
        }
    }

    // ========================================
    // NUVENS
    // ========================================

    function nuvemMenu013(g, x, y, escala) {

        g.save();

        g.translate(x, y);
        g.scale(escala, escala);

        bloco013(g, 0, 10, 85, 15, "#f5e8ceaa");
        bloco013(g, 15, 0, 45, 25, "#f5e8ceaa");
        bloco013(g, 32, -8, 28, 15, "#f5e8ceaa");

        g.restore();
    }

    // ========================================
    // PIPAS ANIMADAS
    // ========================================

    function pipaMenu013(g, x, y, tempo, cor) {

        const movimento = Math.sin(tempo * 1.4 + x) * 8;

        g.save();

        g.translate(x + movimento, y);

        g.rotate(Math.sin(tempo + x) * .12);

        poligono013(g, [
            [0, -15],
            [13, 0],
            [0, 18],
            [-13, 0]
        ], cor);

        poligono013(g, [
            [0, -15],
            [0, 18],
            [-13, 0]
        ], "#e6c55b");

        g.beginPath();
        g.moveTo(0, 18);

        for (let i = 1; i <= 8; i++) {

            g.lineTo(
                Math.sin(i * .9 + tempo * 2) * 6,
                18 + i * 5
            );
        }

        g.strokeStyle = "#e6ddc5";
        g.lineWidth = 1.5;
        g.stroke();

        g.restore();
    }

    // ========================================
    // PAISAGEM CARIOCA
    // ========================================

    function desenharFundoMenu013(c, tempo) {

        const g = c.getContext("2d");

        const largura = c.width;
        const altura = c.height;

        g.clearRect(0, 0, largura, altura);

        const ceu = g.createLinearGradient(
            0, 0, 0, altura
        );

        ceu.addColorStop(0, "#315c7a");
        ceu.addColorStop(.65, "#b4b8a0");
        ceu.addColorStop(1, "#e1b37e");

        g.fillStyle = ceu;
        g.fillRect(0, 0, largura, altura);

        // Sol

        g.fillStyle = "#f6d58d";
        g.beginPath();
        g.arc(790, 130, 76, 0, Math.PI * 2);
        g.fill();

        // Nuvens em movimento

        for (let i = 0; i < 5; i++) {

            const x = (
                i * 230 + tempo * (5 + i)
            ) % 1200 - 120;

            nuvemMenu013(
                g, x, 45 + i % 3 * 35,
                .7 + i * .12
            );
        }

        // Montanhas distantes

        poligono013(g, [
            [0, 350],
            [150, 175],
            [260, 280],
            [420, 120],
            [530, 245],
            [690, 95],
            [830, 245],
            [960, 160],
            [960, 540],
            [0, 540]
        ], "#77968d");

        // Corcovado

        poligono013(g, [
            [330, 380],
            [470, 240],
            [570, 155],
            [605, 155],
            [730, 340],
            [960, 380],
            [960, 540],
            [330, 540]
        ], "#4c796e");

        // Cristo Redentor

        bloco013(g, 582, 109, 9, 45, "#e4dfce");
        bloco013(g, 564, 119, 45, 8, "#e4dfce");
        bloco013(g, 582, 99, 9, 10, "#e4dfce");
        bloco013(g, 576, 151, 22, 6, "#b9c1b4");

        // Mar

        bloco013(g, 0, 370, 960, 170, "#397b8b");

        for (let i = 0; i < 18; i++) {

            const x = aleatorio013(i + 40) * 960;
            const y = 380 + aleatorio013(i + 70) * 140;

            bloco013(
                g,
                x + Math.sin(tempo + i) * 5,
                y,
                25 + aleatorio013(i) * 45,
                2,
                "#a9c9c54d"
            );
        }

        // Morro em primeiro plano

        poligono013(g, [
            [0, 540],
            [0, 395],
            [220, 345],
            [460, 420],
            [650, 310],
            [960, 365],
            [960, 540]
        ], "#355c53");

        // Casas em tres camadas

        for (let linha = 0; linha < 3; linha++) {

            for (let i = 0; i < 15; i++) {

                const seed = linha * 100 + i;

                const x = i * 70
                    + (linha % 2) * 28 - 35;

                const y = 330 + linha * 77
                    + aleatorio013(seed + 1) * 35;

                casaMenu013(
                    g,
                    x,
                    y,
                    61,
                    65 + aleatorio013(seed + 2) * 25,
                    seed
                );
            }
        }

        // Pipas

        pipaMenu013(g, 700, 65, tempo, "#cf634d");
        pipaMenu013(g, 875, 205, tempo + 2, "#6aab83");
        pipaMenu013(g, 390, 95, tempo + 4, "#d97d49");

        // Escurecimento atras dos botoes

        const sombra = g.createLinearGradient(
            0, 0, largura, 0
        );

        sombra.addColorStop(0, "#0d202fee");
        sombra.addColorStop(.42, "#102634d9");
        sombra.addColorStop(.75, "#10263433");
        sombra.addColorStop(1, "#10263422");

        g.fillStyle = sombra;
        g.fillRect(0, 0, largura, altura);

        // Vinheta

        const vinheta = g.createRadialGradient(
            480, 260, 150,
            480, 260, 580
        );

        vinheta.addColorStop(0, "#00000000");
        vinheta.addColorStop(1, "#08172077");

        g.fillStyle = vinheta;
        g.fillRect(0, 0, largura, altura);
    }

    // ========================================
    // PERSONAGEM PERSONALIZADO
    // ========================================

    function desenharAvatarMenu013(tempo) {

        const c = document.getElementById("avatar083");

        if (!c) return;

        const g = c.getContext("2d");

        g.clearRect(0, 0, c.width, c.height);

        g.imageSmoothingEnabled = false;

        // Iluminacao atras do personagem

        const luz = g.createRadialGradient(
            100, 95, 10,
            100, 95, 100
        );

        luz.addColorStop(0, "#e5bd6033");
        luz.addColorStop(1, "#e5bd6000");

        g.fillStyle = luz;
        g.fillRect(0, 0, c.width, c.height);

        // Sombra no chao

        g.fillStyle = "#07192388";
        g.beginPath();
        g.ellipse(
            100, 172, 43, 8,
            0, 0, Math.PI * 2
        );
        g.fill();

        // Usa o personagem real do jogador

        g.save();

        g.translate(
            100,
            160 + Math.round(Math.sin(tempo * 2))
        );

        g.scale(1.85, 1.85);

        desenharCria082(g);

        g.restore();
    }

    // ========================================
    // ANIMACAO DO MENU
    // ========================================

    function animarMenu013(agora) {

        const principal = menu.querySelector(
            ".menuVisual013"
        );

        if (
            !principal ||
            getComputedStyle(menu).display === "none"
        ) {

            animacao013 = 0;
            return;
        }

        // Limita a animacao a cerca de 30 FPS

        if (agora - ultimoQuadro013 >= 33) {

            ultimoQuadro013 = agora;

            const reduzirMovimento = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            const tempo = reduzirMovimento
                ? 0
                : agora / 1000;

            const fundo = menu.querySelector(
                ".fundoMenu013"
            );

            if (fundo) {
                desenharFundoMenu013(fundo, tempo);
            }

            desenharAvatarMenu013(tempo);
        }

        animacao013 = requestAnimationFrame(
            animarMenu013
        );
    }

    // ========================================
    // ESTATISTICAS REAIS DO JOGADOR
    // ========================================

    function estatisticas013() {

        const fases = new Set(
            dados083.fasesConcluidas
        ).size;

        const totalFases = Object.keys(
            nomesFases083
        ).length;

        const descobertos =
            typeof dadosArcade011 !== "undefined"
                ? new Set(dadosArcade011.descobertos).size
                : 0;

        const totalJogos =
            typeof jogosArcade011 !== "undefined"
                ? jogosArcade011.length
                : 5;

        const recorde = dados083.recordeMoedas || 0;

        const progresso = Math.min(
            100,
            Math.round(fases / totalFases * 100)
        );

        return `
            <div class="estatisticasMenu013">

                <div class="estatisticaMenu013">
                    <strong>${fases}/${totalFases}</strong>
                    <span>FASES</span>
                </div>

                <div class="estatisticaMenu013">
                    <strong>${descobertos}/${totalJogos}</strong>
                    <span>MINIGAMES</span>
                </div>

                <div class="estatisticaMenu013">
                    <strong>${recorde}</strong>
                    <span>RECORDE R$</span>
                </div>

            </div>

            <div class="progressoMenu013">

                <small>
                    PROGRESSO DA AVENTURA — ${progresso}%
                </small>

                <div class="trilhoMenu013">
                    <div style="width:${progresso}%"></div>
                </div>

            </div>
        `;
    }

    // ========================================
    // TRANSFORMA O MENU ORIGINAL
    // ========================================

    function aplicarMenu013() {

        const principal = menu.querySelector(
            ".menuPrincipal083"
        );

        if (!principal) return;

        if (principal.classList.contains("menuVisual013")) {
            return;
        }

        const perfil = principal.querySelector(
            ".perfilMenu083"
        );

        const avatar = principal.querySelector(
            "#avatar083"
        );

        const botoes = principal.querySelector(
            ".botoesMenu083"
        );

        if (!perfil || !avatar || !botoes) return;

        principal.classList.add("menuVisual013");

        // Cenario de fundo

        const fundo = document.createElement("canvas");

        fundo.className = "fundoMenu013";
        fundo.width = 960;
        fundo.height = 540;

        fundo.setAttribute("aria-hidden", "true");

        principal.prepend(fundo);

        // Avatar ampliado

        avatar.width = 200;
        avatar.height = 190;

        const tituloPerfil = document.createElement("div");

        tituloPerfil.className = "tituloPerfil013";
        tituloPerfil.textContent = "MEU CRIA";

        perfil.prepend(tituloPerfil);

        perfil.insertAdjacentHTML(
            "beforeend",
            estatisticas013()
        );

        // Preserva os botoes e suas funcoes originais

        const icones = [
            ["CONTINUAR", "▶"],
            ["NOVA AVENTURA", "★"],
            ["MEU CRIA", "♟"],
            ["ARCADE", "🕹"],
            ["MAPA", "◇"],
            ["FIGURINHAS", "▣"],
            ["CONFIGURA", "⚙"]
        ];

        botoes.querySelectorAll("button").forEach(botao => {

            const nome = botao.textContent
                .trim()
                .replace(/\s+/g, " ");

            const encontrado = icones.find(
                item => nome.includes(item[0])
            );

            if (encontrado) {

                const icone = document.createElement("span");

                icone.className = "iconeMenu013";
                icone.textContent = encontrado[1];

                const texto = document.createElement("span");

                texto.textContent = nome.replace(
                    /^[▶🕹️\s]+/u, ""
                );

                const seta = document.createElement("span");

                seta.className = "setaMenu013";
                seta.textContent = "›";

                botao.replaceChildren(
                    icone, texto, seta
                );
            }

            if (
                !botao.disabled &&
                (
                    nome.includes("CONTINUAR") ||
                    (
                        !dados083.partida &&
                        nome.includes("NOVA AVENTURA")
                    )
                )
            ) {

                botao.classList.add("destaque013");
            }

            botao.addEventListener("pointerenter", e => {

                if (
                    e.pointerType === "mouse" &&
                    !botao.disabled &&
                    soundEnabled
                ) {

                    try {
                        criaSound("select");
                    } catch (erro) {
                        // O menu funciona mesmo sem audio.
                    }
                }
            });
        });

        // Rodape atualizado

        const rodape = principal.querySelector(
            ".rodape083"
        );

        if (rodape) {

            rodape.innerHTML = `
                <span>
                    SUPER CRIA V.0.13.1
                </span>

                <span>
                    UM JOGO INDEPENDENTE BRASILEIRO
                </span>

                <span>
                    SALVAMENTO LOCAL
                </span>
            `;
        }

        desenharFundoMenu013(fundo, 0);

        desenharAvatarMenu013(0);

        if (animacao013) {
            cancelAnimationFrame(animacao013);
        }

        animacao013 = requestAnimationFrame(
            animarMenu013
        );
    }

    // ========================================
    // INTEGRACAO COM O MENU ORIGINAL
    // ========================================

    const abrirMenuAnterior013 = abrirMenu083;

    abrirMenu083 = function (...args) {

        const resultado = abrirMenuAnterior013.apply(
            this, args
        );

        aplicarMenu013();

        return resultado;
    };

    // Detecta quando outro sistema recria o menu

    const observador013 = new MutationObserver(() => {

        aplicarMenu013();

        if (
            !animacao013 &&
            menu.querySelector(".menuVisual013") &&
            getComputedStyle(menu).display !== "none"
        ) {

            animacao013 = requestAnimationFrame(
                animarMenu013
            );
        }
    });

    observador013.observe(menu, {
        childList: true,
        attributes: true,
        attributeFilter: ["style"]
    });

    // Aplica ao menu que ja esta carregado

    aplicarMenu013();

    console.log(
        "SUPER CRIA 0.13.1 - NOVO MENU ATIVO"
    );

})();
