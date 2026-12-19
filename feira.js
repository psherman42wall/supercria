// ============================================
// SUPER CRIA 0.15.0 - FEIRA DE SAO CRISTOVAO
// ============================================

let faseFeira015 = false;

(function () {

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {
        return faseFeira015 ? 7 : faseAnterior();
    };

    configuracaoSegredos011[7] = {
        nome: "Feira Ninja",
        posicoes: [650, 2400, 4200],
        secreta: 1
    };

    temasSegredos012[7] = {
        tipo: "feira015",
        largura: 150,
        altura: 125,
        comando: "ENTRAR NA FRUTARIA",
        vazio: "BARRACA FECHADA!"
    };

    function construirFeira015() {

        platforms = [];
        items = [];
        enemies = [];
        pipes = [];
        particles = [];

        npcs05 = [];
        motos05 = [];
        blocosMoto051 = [];
        blocos06 = [];
        premios06 = [];
        chinelos06 = [];
        veiculos08 = [];
        semaforos08 = [];

        montado05 = false;
        motoAtual05 = null;
        fala05 = null;
        tempoFala05 = 0;

        faseCristo014 = false;
        faseMaracana010 = false;
        faseAvenida08 = false;
        faseBarbearia07 = false;

        barbeariaConcluida07 = true;
        avenidaConcluida08 = true;

        checkpoint084 = null;

        resetPlayer();

        player.x = 80;
        player.y = 350;
        camera = 0;

        // Terreno

        [
            [0, 1150],
            [1260, 1000],
            [2380, 1080],
            [3580, 1620]

        ].forEach(([x, w]) => {

            addPlatform(
                x, 470, w, 170, "ground"
            );
        });

        // Barracas e plataformas

        [
            [330, 355, 145],
            [780, 320, 140],
            [1080, 390, 240],
            [1500, 345, 150],
            [1810, 265, 140],
            [2180, 385, 260],
            [2700, 340, 140],
            [3000, 260, 140],
            [3380, 385, 260],
            [3900, 330, 160],
            [4350, 275, 145],
            [4700, 350, 150]

        ].forEach(([x, y, w]) => {

            addPlatform(
                x, y, w, 22, "barraca015"
            );

            for (let i = 0; i < 3; i++) {

                addItem(
                    x + 25 + i * 38,
                    y - 30,
                    "coin"
                );
            }
        });

        // Caixas de mercadorias

        [520, 980, 1700, 2100, 2900,
         3250, 3800, 4600].forEach(x => {

            addPlatform(
                x, 425, 48, 45, "caixa015"
            );
        });

        // Inimigos

        [900, 1400, 1950, 2550, 3150,
         3750, 4500, 4850].forEach(x => {

            addEnemy(x);
        });

        // Poderes aleatorios

        const poderes = [
            "globo",
            "mate",
            "pipa",
            "chinelo",
            "acai"
        ];

        for (let i = poderes.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [poderes[i], poderes[j]] =
                [poderes[j], poderes[i]];
        }

        criarBloco07(600, 340, poderes[0]);
        criarBloco07(1600, 320, poderes[1]);
        criarBloco07(2800, 320, poderes[2]);
        criarBloco07(4500, 320, poderes[3]);

        criarCheckpoints084();
        criarManilhas011();

        faseSonora085 = 0;
        passoMusical085 = 0;

        updateHUD();

        say(
            "MUNDO 1-7 - FEIRA DE SAO CRISTOVAO!",
            220
        );
    }

    // ========================================
    // DESENHO DAS BARRACAS
    // ========================================

    const cores = [
        "#c94e40",
        "#e3ad43",
        "#368b78",
        "#397da4",
        "#c97939"
    ];

    function barraca015(x, y, w, cor, nome) {

        rect(x, y, w, 150, "#d8b98a");

        rect(
            x + 8, y + 38,
            w - 16, 70, "#554638"
        );

        // Toldo

        for (let i = 0; i < 8; i++) {

            rect(
                x - 8 + i * (w + 16) / 8,
                y - 15,
                (w + 16) / 8 + 1,
                32,
                i % 2 ? "#f4e4bf" : cor
            );
        }

        rect(
            x + 8, y + 19,
            w - 16, 22, cor
        );

        ctx.save();

        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillStyle = "#fff3d7";

        ctx.fillText(
            nome, x + w / 2, y + 34
        );

        ctx.restore();

        // Balcao

        rect(x + 5, y + 100, w - 10, 13, "#946039");

        // Frutas

        for (let i = 0; i < 7; i++) {

            circle(
                x + 18 + i * (w - 36) / 6,
                y + 91,
                9,
                ["#eaa02c", "#81a34c", "#c94e40"][i % 3]
            );
        }

        rect(x + 8, y + 113, w - 16, 37, "#a47749");
    }

    // ========================================
    // FUNDO DA FEIRA
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseFeira015) {

            fundoAnterior(...args);
            return;
        }

        const ceu = ctx.createLinearGradient(
            0, 0, 0, H
        );

        ceu.addColorStop(0, "#579ac0");
        ceu.addColorStop(1, "#f0d8ad");

        ctx.fillStyle = ceu;
        ctx.fillRect(0, 0, W, H);

        // Pavilhao

        rect(0, 155, W, 315, "#c4a680");

        for (let i = -1; i < 8; i++) {

            const x =
                i * 180 - (camera * .2) % 180;

            rect(x, 140, 14, 330, "#82715e");

            rect(
                x + 30, 185,
                120, 65, "#65818a"
            );
        }

        // Estrutura metalica do teto

        rect(0, 120, W, 28, "#535c5b");
        rect(0, 150, W, 8, "#8b9390");

        for (let i = -1; i < 8; i++) {

            const x =
                i * 160 - (camera * .2) % 160;

            artPolygon([
                [x, 120],
                [x + 80, 55],
                [x + 160, 120]
            ], "#78817c");
        }

        // Barracas ao fundo

        const nomes = [
            "FRUTAS",
            "CORDEL",
            "TAPIOCA",
            "ARTESANATO",
            "FORRO",
            "COCADA",
            "COMIDAS TIPICAS"
        ];

        for (let i = 0; i < 24; i++) {

            const x = i * 210 - camera * .55;

            if (x < -220 || x > W + 220) continue;

            barraca015(
                x,
                300,
                180,
                cores[i % cores.length],
                nomes[i % nomes.length]
            );
        }

        // Bandeirinhas

        for (let i = -1; i < 32; i++) {

            const x =
                i * 36 - (camera * .35) % 36;

            const y =
                195 + Math.sin(i * .35) * 20;

            artPolygon([
                [x, y],
                [x + 28, y],
                [x + 28, y + 28],
                [x + 14, y + 19],
                [x, y + 28]
            ], cores[(i + 5) % cores.length]);
        }

        rect(0, 450, W, 90, "#ac9579");

        ctx.save();
        ctx.translate(-camera, 0);

        premios06.forEach(p => {

            if (p.active) desenharPremio06(p);
        });

        desenharChinelos06();

        ctx.restore();
    };

    // ========================================
    // PLATAFORMAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseFeira015) {

            plataformaAnterior(p);
            return;
        }

        if (p.type === "barraca015") {

            rect(p.x, p.y, p.w, p.h, "#95623b");

            for (let i = 0; i < p.w; i += 20) {

                rect(
                    p.x + i,
                    p.y,
                    Math.min(20, p.w - i),
                    13,
                    i % 40 ? "#f0ddae" : "#bb483d"
                );
            }

            return;
        }

        if (p.type === "caixa015") {

            rect(p.x, p.y, p.w, p.h, "#a77443");

            for (let i = 0; i < 4; i++) {

                rect(
                    p.x + 3,
                    p.y + i * 11,
                    p.w - 6,
                    8,
                    "#d1a36b"
                );
            }

            return;
        }

        if (p.type === "ground") {

            rect(p.x, p.y, p.w, p.h, "#82766a");
            rect(p.x, p.y, p.w, 8, "#c6b69b");

            for (let i = 0; i < p.w; i += 48) {

                rect(
                    p.x + i,
                    p.y + 12,
                    44, 22,
                    "#a59784"
                );
            }

            return;
        }

        plataformaAnterior(p);
    };

    // ========================================
    // ENTRADA SECRETA
    // ========================================

    const entradaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "feira015") {

            entradaAnterior(p);
            return;
        }

        barraca015(
            p.x,
            p.y + 15,
            p.w,
            "#438a55",
            "FRUTARIA"
        );

        rect(
            p.x + 50,
            p.y + 65,
            50,
            p.h - 65,
            "#34483b"
        );

        textoEntrada012(
            "↓",
            p.x + p.w / 2,
            p.y - 20 + Math.sin(frame / 15) * 4,
            24,
            "#ffffff"
        );
    };

    // ========================================
    // CARREGAMENTO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (!faseFeira015) {

            carregarAnterior(...args);
            return;
        }

        construirFeira015();
    };

    const hudAnterior = updateHUD;

    updateHUD = function (...args) {

        hudAnterior(...args);

        if (faseFeira015) {

            document.getElementById("world")
                .textContent = "MUNDO 1-7";
        }
    };

    const iniciarAnterior = startGame;

    startGame = function (...args) {

        faseFeira015 = false;

        iniciarAnterior(...args);
    };

    // ========================================
    // TRANSICAO CORCOVADO > FEIRA
    // ========================================

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (venceu && faseCristo014 && !faseFeira015) {

            if (!modoTeste083) {

                conquistarFase086(6);

                if (!dados083.fasesConcluidas.includes(6)) {

                    dados083.fasesConcluidas.push(6);
                }

                apagarCheckpoint084();
            }

            faseCristo014 = false;
            faseFeira015 = true;

            level = 2;
            running = true;

            loadLevel();

            faseObservada083 = 7;

            if (!modoTeste083) {

                salvarAventura083(true);
            }

            criaSound("win");

            return;
        }

        finalizarAnterior(venceu, ...args);
    };

    // ========================================
    // CHEGADA
    // ========================================

    const chegadaAnterior = drawFinish;

    drawFinish = function (...args) {

        if (!faseFeira015) {

            chegadaAnterior(...args);
            return;
        }

        const x = 5010;

        rect(x, 315, 9, 155, "#8d623e");
        rect(x + 130, 315, 9, 155, "#8d623e");

        rect(x - 8, 310, 155, 48, "#bd5140");

        text(
            "ATE LOGO!",
            x + 20, 340,
            17, "#fff0cf"
        );
    };

    // ========================================
    // MODO DE TESTE
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (numero) {

        if (Number(numero) !== 7) {

            faseFeira015 = false;

            selecionarAnterior(numero);
            return;
        }

        if (partidaAtiva083) {

            salvarAventura083();
        }

        partidaAtiva083 = false;
        modoTeste083 = true;
        pausado083 = false;

        faseFeira015 = true;
        faseCristo014 = false;
        faseMaracana010 = false;

        level = 2;
        coins = 0;
        lives = 3;
        nextExtraLife = 100;

        running = true;

        limparTeclas083();
        loadLevel();

        document.getElementById("menu")
            .style.display = "none";

        mostrarAvisoSave083(
            "MODO TESTE - FEIRA"
        );
    };

    window.addEventListener("keydown", e => {

        if (e.code === "F7" && !e.repeat) {

            e.preventDefault();

            selecionarFase08(7);
        }
    });

    const seletor = document.getElementById("seletor08");

    if (seletor) {

        const botao = document.createElement("button");

        botao.textContent = "F7 - FEIRA";
        botao.onclick = () => selecionarFase08(7);

        seletor.appendChild(botao);
    }

    console.log(
        "SUPER CRIA 0.15.0 - FEIRA CARREGADA!"
    );

})();