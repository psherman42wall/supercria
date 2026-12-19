
// ============================================
// SUPER CRIA 0.14.0 - CORCOVADO
// ============================================

let faseCristo014 = false;

(function () {

    const faseAnterior = faseAtual083;

    faseAtual083 = function () {
        return faseCristo014 ? 6 : faseAnterior();
    };

    configuracaoSegredos011[6] = {
        nome: "Nas Alturas",
        posicoes: [550, 2350, 4200],
        secreta: 1
    };

    temasSegredos012[6] = {
        tipo: "corcovado",
        largura: 150,
        altura: 115,
        comando: "ENTRAR NA ESTACAO",
        vazio: "ESTACAO FECHADA!"
    };

    function construirFase() {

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

        faseMaracana010 = false;
        faseAvenida08 = false;
        faseBarbearia07 = false;

        barbeariaConcluida07 = true;
        avenidaConcluida08 = true;

        resetPlayer();

        player.x = 80;
        player.y = 350;
        camera = 0;

        // Terrenos e desníveis.

        [
            [0, 1100, 470],
            [1210, 990, 450],
            [2320, 930, 425],
            [3370, 930, 400],
            [4420, 780, 375]

        ].forEach(([x, w, y]) => {

            addPlatform(
                x, y, w, H - y + 100,
                "ground"
            );
        });

        // Plataformas de travessia.

        [
            [330, 360, 125],
            [730, 345, 120],
            [1050, 390, 200],
            [1450, 330, 130],
            [1790, 265, 125],
            [2130, 355, 230],
            [2600, 310, 110],
            [2870, 245, 125],
            [3180, 335, 230],
            [3550, 280, 115],
            [3800, 210, 110],
            [4230, 310, 230],
            [4650, 265, 130],
            [4850, 200, 120]

        ].forEach(([x, y, w]) => {

            addPlatform(x, y, w, 22, "pedra014");

            for (let i = 0; i < 3; i++) {

                addItem(
                    x + 20 + i * 32,
                    y - 30,
                    "coin"
                );
            }
        });

        // Obstáculos naturais.

        [
            [900, 415],
            [1650, 395],
            [2700, 365],
            [3050, 370],
            [3950, 340],
            [4780, 320]

        ].forEach(([x, y]) => {

            addPlatform(
                x, y, 48, 55,
                "rocha014"
            );
        });

        // Poderes variados.

        const poderes = [
            "globo", "mate", "pipa",
            "chinelo", "acai"
        ];

        for (let i = poderes.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [poderes[i], poderes[j]] =
                [poderes[j], poderes[i]];
        }

        criarBloco07(450, 330, poderes[0]);
        criarBloco07(1900, 300, poderes[1]);
        criarBloco07(3000, 200, poderes[2]);
        criarBloco07(4550, 240, poderes[3]);

        criarCheckpoints084();
        criarManilhas011();

        updateHUD();

        say("MUNDO 1-6 - CORCOVADO!", 200);
    }

    // ========================================
    // CRISTO REDENTOR
    // ========================================

    function desenharCristo(x, y, escala) {

        ctx.save();

        ctx.translate(x, y);
        ctx.scale(escala, escala);

        // Pedestal.

        rect(-54, -40, 108, 40, "#8b9290");
        rect(-60, -47, 120, 9, "#c5cbc5");

        // Corpo e túnica.

        artPolygon([
            [-18, -200],
            [18, -200],
            [32, -47],
            [-32, -47]
        ], "#d5d9d3");

        artPolygon([
            [0, -195],
            [18, -195],
            [32, -47],
            [0, -47]
        ], "#aeb8b5");

        // Braços abertos.

        artPolygon([
            [-112, -205],
            [-18, -193],
            [-18, -160],
            [-112, -186]
        ], "#d5d9d3");

        artPolygon([
            [112, -205],
            [18, -193],
            [18, -160],
            [112, -186]
        ], "#bfc8c3");

        rect(-124, -207, 17, 18, "#e0e3dc");
        rect(107, -207, 17, 18, "#d0d6d0");

        // Cabeça.

        rect(-8, -219, 16, 25, "#c5ccc6");
        rect(-14, -245, 28, 32, "#d9ddd6");
        rect(-15, -248, 30, 8, "#a9b4b0");

        // Dobras da túnica.

        rect(-13, -150, 4, 93, "#b5bfba");
        rect(12, -130, 4, 73, "#99aaa5");

        ctx.restore();
    }

    // ========================================
    // VEGETAÇÃO
    // ========================================

    function arvore(x, y, s) {

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(s, s);

        rect(-8, -110, 16, 110, "#655846");
        rect(1, -110, 7, 110, "#493f35");

        circle(-30, -110, 39, "#286247");
        circle(30, -115, 42, "#347c50");
        circle(0, -155, 45, "#408b57");
        circle(-12, -140, 29, "#569b60");

        ctx.restore();
    }

    // ========================================
    // CENÁRIO COM PARALLAX
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!faseCristo014) {

            fundoAnterior(...args);
            return;
        }

        const ceu = ctx.createLinearGradient(
            0, 0, 0, H
        );

        ceu.addColorStop(0, "#65a9d4");
        ceu.addColorStop(1, "#dce9dc");

        ctx.fillStyle = ceu;
        ctx.fillRect(0, 0, W, H);

        circle(780, 85, 43, "#fff1b3");

        for (let i = 0; i < 7; i++) {

            artCloud(
                ((i * 240 - camera * .08) % 1680),
                55 + i % 3 * 28,
                .85
            );
        }

        // Montanhas distantes.

        for (let i = -1; i < 6; i++) {

            const x = i * 340 - (camera * .12) % 340;

            artPolygon([
                [x, 420],
                [x + 170, 150 + i % 3 * 30],
                [x + 340, 420]
            ], "#83a6a0");
        }

        // Floresta mais próxima.

        for (let i = -1; i < 8; i++) {

            const x = i * 210 - (camera * .28) % 210;

            artPolygon([
                [x, 470],
                [x + 110, 230 + i % 3 * 20],
                [x + 240, 470]
            ], "#487e63");
        }

        rect(0, 440, W, 100, "#49765a");

        if (player.x < 1250) {

            // Cosme Velho.

            for (let i = 0; i < 8; i++) {

                const x = i * 150 - camera * .45;
                const y = 320 + i % 3 * 15;

                rect(x, y, 125, 120, "#e4c7a0");

                artPolygon([
                    [x - 8, y],
                    [x + 62, y - 42],
                    [x + 133, y]
                ], "#9e5d47");

                rect(x + 20, y + 25, 25, 35, "#52747c");
                rect(x + 80, y + 25, 25, 35, "#52747c");
                rect(x + 50, y + 75, 28, 45, "#765e47");
            }

        } else if (player.x < 3900) {

            // Mata Atlântica.

            for (let i = -1; i < 10; i++) {

                arvore(
                    i * 130 - (camera * .5) % 130,
                    460,
                    .85 + (i + 1) % 3 * .2
                );
            }

        } else {

            // Vista panorâmica do Rio.

            rect(0, 330, W, 130, "#76b9ce");

            for (let i = 0; i < 35; i++) {

                const x = i * 29;
                const h = 15 + artRandom(i + 400) * 50;

                rect(
                    x, 410 - h, 23, h,
                    "#c9d2cd"
                );
            }

            desenharCristo(
                4800 - camera,
                370,
                1.15
            );
        }
    };

    // ========================================
    // PLATAFORMAS PERSONALIZADAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!faseCristo014) {

            plataformaAnterior(p);
            return;
        }

        if (
            p.type === "ground" ||
            p.type === "pedra014" ||
            p.type === "rocha014"
        ) {

            rect(p.x, p.y, p.w, p.h, "#786d59");

            rect(
                p.x, p.y, p.w, 8,
                "#69a45d"
            );

            rect(
                p.x, p.y + 8, p.w, 5,
                "#426e45"
            );

            for (let i = 12; i < p.w; i += 32) {

                rect(
                    p.x + i,
                    p.y + 16,
                    13, 4,
                    "#958671"
                );
            }

            return;
        }

        plataformaAnterior(p);
    };

    // ========================================
    // ESTAÇÕES SECRETAS
    // ========================================

    const entradaAnterior = desenharManilha011;

    desenharManilha011 = function (p) {

        if (p.tema !== "corcovado") {

            entradaAnterior(p);
            return;
        }

        const { x, y, w, h } = p;

        rect(x, y + 25, w, h - 25, "#d5c7a9");

        artPolygon([
            [x - 10, y + 25],
            [x + w / 2, y - 12],
            [x + w + 10, y + 25]
        ], "#a34f3e");

        rect(
            x + 8, y + 27,
            w - 16, 23,
            "#345b48"
        );

        textoEntrada012(
            "CORCOVADO",
            x + w / 2,
            y + 44,
            14,
            "#fff3d7"
        );

        rect(
            x + 50, y + 60,
            50, h - 60,
            "#394b42"
        );

        rect(x + 10, y + 65, 30, 30, "#729fa9");
        rect(x + 110, y + 65, 30, 30, "#729fa9");

        textoEntrada012(
            "↓",
            x + w / 2,
            y - 20 + Math.sin(frame / 15) * 4,
            24,
            "#ffffff"
        );
    };

    // ========================================
    // CARREGAMENTO E PROGRESSÃO
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        if (!faseCristo014) {

            carregarAnterior(...args);
            return;
        }

        checkpoint084 = null;

        construirFase();

        faseSonora085 = 0;
        passoMusical085 = 0;
    };

    const hudAnterior = updateHUD;

    updateHUD = function (...args) {

        hudAnterior(...args);

        if (faseCristo014) {

            document.getElementById("world")
                .textContent = "MUNDO 1-6";
        }
    };

    const iniciarAnterior = startGame;

    startGame = function (...args) {

        faseCristo014 = false;

        iniciarAnterior(...args);
    };

    const finalizarAnterior = finishGame;

    finishGame = function (venceu, ...args) {

        if (
            venceu &&
            !faseCristo014 &&
            faseMaracana010
        ) {

            if (!modoTeste083) {

                conquistarFase086(5);

                if (!dados083.fasesConcluidas.includes(5)) {

                    dados083.fasesConcluidas.push(5);
                }

                apagarCheckpoint084();
            }

            faseMaracana010 = false;
            faseCristo014 = true;

            level = 2;
            running = true;

            loadLevel();

            faseObservada083 = 6;

            if (!modoTeste083) {

                salvarAventura083(true);
            }

            criaSound("win");

            return;
        }

        finalizarAnterior(venceu, ...args);
    };

    // ========================================
    // MODO TESTE F6
    // ========================================

    const selecionarAnterior = selecionarFase08;

    selecionarFase08 = function (numero) {

        if (partidaAtiva083) {

            salvarAventura083();
        }

        if (Number(numero) !== 6) {

            faseCristo014 = false;

            selecionarAnterior(numero);
            return;
        }

        partidaAtiva083 = false;
        modoTeste083 = true;
        pausado083 = false;

        faseCristo014 = true;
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
            "MODO TESTE - CORCOVADO"
        );
    };

    window.addEventListener("keydown", e => {

        if (
            e.code === "F6" &&
            !e.repeat &&
            !e.ctrlKey
        ) {

            e.preventDefault();

            selecionarFase08(6);
        }
    });

    const seletor = document.getElementById("seletor08");

    if (seletor) {

        const botao = document.createElement("button");

        botao.textContent = "F6 - CORCOVADO";
        botao.onclick = () => selecionarFase08(6);

        seletor.appendChild(botao);
    }

})();


// ============================================
// SUPER CRIA 0.14.2
// SUBIDA AO CORCOVADO
// ============================================

(function () {

    // ========================================
    // INIMIGOS
    // ========================================

    function criarAnimal(x, y, tipo) {

        addEnemy(x);

        const e = enemies[enemies.length - 1];

        e.type = tipo;
        e.y = y;
        e.baseY014 = y;
        e.origin = x;
        e.direction = -1;

        if (tipo === "macaco014") {
            e.w = 34;
            e.h = 38;
        }

        if (tipo === "tucano014") {
            e.w = 42;
            e.h = 26;
        }

        if (tipo === "javali014") {
            e.w = 46;
            e.h = 30;
        }
    }

    // ========================================
    // CONSTRUCAO DOS DESAFIOS
    // ========================================

    const carregar0142 = loadLevel;

    loadLevel = function (...args) {

        carregar0142(...args);

        if (!faseCristo014) return;

        // Cosme Velho.

        criarAnimal(780, 440, "javali014");

        // Mata Atlantica.

        criarAnimal(1520, 292, "macaco014");
        criarAnimal(1800, 420, "javali014");
        criarAnimal(2000, 270, "tucano014");

        // Subida da montanha.

        criarAnimal(2670, 387, "macaco014");
        criarAnimal(2940, 185, "tucano014");
        criarAnimal(3080, 395, "javali014");
        criarAnimal(3660, 362, "macaco014");
        criarAnimal(3900, 220, "tucano014");

        // Mirante.

        criarAnimal(4630, 345, "javali014");
        criarAnimal(4820, 260, "tucano014");

        // Reposiciona os blocos de poderes
        // existentes em locais acessiveis.

        const locais = [
            [650, 345],
            [1590, 325],
            [2800, 300],
            [4490, 250]
        ];

        blocos06.forEach((b, i) => {

            if (!locais[i]) return;

            b.x = locais[i][0];
            b.y = locais[i][1];

            b.type = "powerBox06";
            b.used = false;
            b.bounce06 = 0;
        });

        // Plataforma movel: Trem do Corcovado.

        platforms.push({

            x: 3500,
            y: 310,
            w: 145,
            h: 48,

            type: "trem014",

            baseX014: 3500,
            amplitude014: 85
        });
    };

    // ========================================
    // MOVIMENTO DOS ANIMAIS E TREM
    // ========================================

    const atualizar0142 = update;

    update = function (...args) {

        if (faseCristo014 && running) {

            for (const e of enemies) {

                if (!e.alive) continue;

                if (e.type === "macaco014") {

                    e.y = e.baseY014 -
                        Math.abs(
                            Math.sin(frame / 28 + e.origin)
                        ) * 38;
                }

                if (e.type === "tucano014") {

                    e.y = e.baseY014 +
                        Math.sin(frame / 25 + e.origin) * 30;
                }
            }

            for (const p of platforms) {

                if (p.type !== "trem014") continue;

                const anteriorX = p.x;

                const emCima =
                    Math.abs(
                        player.y + player.h - p.y
                    ) < 5 &&
                    player.x + player.w > p.x &&
                    player.x < p.x + p.w &&
                    player.vy >= 0;

                p.x = p.baseX014 +
                    Math.sin(frame / 70) *
                    p.amplitude014;

                if (emCima) {

                    player.x += p.x - anteriorX;
                }
            }
        }

        atualizar0142(...args);
    };

    // ========================================
    // SPRITES DOS ANIMAIS
    // ========================================

    const inimigo0142 = drawEnemy;

    drawEnemy = function (e) {

        const tipos = [
            "macaco014",
            "tucano014",
            "javali014"
        ];

        if (
            !faseCristo014 ||
            !tipos.includes(e.type)
        ) {

            inimigo0142(e);
            return;
        }

        if (!e.alive) return;

        ctx.save();

        ctx.translate(
            e.x + e.w / 2,
            e.y + e.h / 2
        );

        ctx.scale(
            e.direction < 0 ? -1 : 1,
            1
        );

        // MACACO

        if (e.type === "macaco014") {

            circle(-13, -9, 6, "#79513b");
            circle(13, -9, 6, "#79513b");

            circle(0, -8, 13, "#80563c");
            circle(0, -5, 9, "#c69a70");

            rect(-6, -10, 3, 4, "#30251e");
            rect(4, -10, 3, 4, "#30251e");

            rect(-9, 4, 18, 15, "#80563c");

            circle(0, 10, 6, "#c69a70");

            rect(-15, 3, 6, 14, "#80563c");
            rect(9, 3, 6, 14, "#80563c");

            rect(-10, 16, 7, 4, "#523d2d");
            rect(3, 16, 7, 4, "#523d2d");

            ctx.strokeStyle = "#80563c";
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.moveTo(-8, 12);
            ctx.quadraticCurveTo(-28, 8, -22, -9);
            ctx.stroke();
        }

        // TUCANO

        if (e.type === "tucano014") {

            circle(-4, 2, 12, "#26353a");
            circle(7, -5, 10, "#26353a");
            circle(8, 0, 7, "#f1e9d1");

            artPolygon([
                [13, -10],
                [31, -5],
                [27, 3],
                [12, 2]
            ], "#e9a33c");

            rect(26, -5, 5, 6, "#354148");

            circle(9, -8, 3, "#f1e9d1");
            circle(10, -8, 1.5, "#17232b");

            const asa =
                Math.sin(frame / 4) * 9;

            artPolygon([
                [-5, 0],
                [-21, -8 + asa],
                [-18, 8 + asa],
                [-3, 9]
            ], "#41565b");

            rect(-17, 6, 10, 5, "#25363b");
        }

        // JAVALI

        if (e.type === "javali014") {

            rect(-21, -10, 34, 23, "#665347");

            rect(-18, -13, 28, 6, "#483d34");

            rect(8, -9, 13, 19, "#806a58");

            rect(18, -3, 8, 9, "#a18a76");

            rect(20, -1, 3, 3, "#45362d");

            rect(11, -13, 6, 8, "#665347");

            rect(13, -6, 3, 3, "#241f1c");

            const passo =
                Math.sin(frame / 6) * 3;

            rect(-17 + passo, 9, 6, 8, "#463b33");
            rect(6 - passo, 9, 6, 8, "#463b33");

            rect(-25, -6, 6, 3, "#665347");
        }

        ctx.restore();
    };

    // ========================================
    // TREM DO CORCOVADO
    // ========================================

    const plataforma0142 = drawPlatform;

    drawPlatform = function (p) {

        if (
            !faseCristo014 ||
            p.type !== "trem014"
        ) {

            plataforma0142(p);
            return;
        }

        const x = p.x;
        const y = p.y;

        rect(x, y, p.w, 43, "#b83e36");

        rect(x - 3, y, p.w + 6, 6, "#e5dfc9");

        rect(x + 5, y + 9, p.w - 10, 20, "#d6c6a5");

        for (let i = 0; i < 5; i++) {

            const j = x + 9 + i * 26;

            rect(j, y + 11, 21, 15, "#35576a");

            rect(j + 2, y + 13, 16, 3, "#8ab2bb");
        }

        rect(x + 5, y + 32, p.w - 10, 3, "#e7b853");

        text(
            "CORCOVADO",
            x + 35, y + 41,
            10, "#fff0d5"
        );

        circle(x + 24, y + 46, 7, "#29343a");
        circle(x + p.w - 24, y + 46, 7, "#29343a");

        circle(x + 24, y + 46, 3, "#9aa3a1");
        circle(x + p.w - 24, y + 46, 3, "#9aa3a1");
    };

    // ========================================
    // DETALHES DO CENARIO
    // ========================================

    const fundo0142 = drawBackground;

    drawBackground = function (...args) {

        fundo0142(...args);

        if (!faseCristo014) return;

        ctx.save();
        ctx.translate(-camera, 0);

        // Vegetacao junto ao terreno.

        for (let i = 0; i < 85; i++) {

            const x = 125 + i * 58;

            if (
                x < camera - 80 ||
                x > camera + W + 80
            ) continue;

            const solo = platforms.find(p =>
                p.type === "ground" &&
                x >= p.x &&
                x < p.x + p.w
            );

            if (!solo) continue;

            const y = solo.y;

            const h = 8 + artRandom(i + 600) * 18;

            rect(x, y - h, 3, h, "#386746");

            artPolygon([
                [x, y - 5],
                [x - 12, y - h],
                [x + 2, y - 11]
            ], "#4e8a50");

            artPolygon([
                [x, y - 5],
                [x + 13, y - h],
                [x + 3, y - 12]
            ], "#6aa05b");

            if (i % 4 === 0) {

                circle(
                    x + 1, y - h,
                    3, "#edc45e"
                );
            }
        }

        // Placas turisticas.

        const placas = [
            [170, 470, "COSME VELHO"],
            [1300, 450, "MATA ATLANTICA"],
            [2420, 425, "SUBIDA DO CORCOVADO"],
            [4480, 375, "MIRANTE"]
        ];

        placas.forEach(([x, y, nome]) => {

            rect(x + 65, y - 85, 7, 85, "#75634a");

            rect(x, y - 100, 140, 34, "#345c48");

            rect(x + 3, y - 97, 134, 3, "#91ac7c");

            ctx.save();

            ctx.font = "bold 10px monospace";
            ctx.textAlign = "center";
            ctx.fillStyle = "#f5ebd0";

            ctx.fillText(
                nome,
                x + 70,
                y - 79
            );

            ctx.restore();
        });

        // Renderiza os poderes liberados.
        // O fundo original do Cristo nao
        // desenhava estes elementos.

        premios06.forEach(p => {

            if (p.active) {

                desenharPremio06(p);
            }
        });

        desenharChinelos06();

        ctx.restore();
    };

    // ========================================
    // CHEGADA AO CRISTO
    // ========================================

    const chegada0142 = drawFinish;

    drawFinish = function (...args) {

        if (!faseCristo014) {

            chegada0142(...args);
            return;
        }

        const x = 5010;
        const y = 375;

        rect(x, y - 145, 8, 145, "#8d938a");

        rect(x + 130, y - 145, 8, 145, "#8d938a");

        rect(x - 10, y - 150, 158, 45, "#345c48");

        rect(x - 6, y - 146, 150, 3, "#a3bc8b");

        text(
            "CORCOVADO",
            x + 18, y - 130,
            15, "#fff0d5"
        );

        text(
            "MISSAO CUMPRIDA",
            x + 10, y - 114,
            12, "#e7ce83"
        );

        for (let i = 0; i < 6; i++) {

            artPolygon([
                [x + i * 23, y - 105],
                [x + i * 23 + 20, y - 105],
                [x + i * 23 + 10, y - 87]
            ], i % 2 ? "#e8c34c" : "#69a365");
        }
    };

    console.log(
        "SUPER CRIA 0.14.2 - CORCOVADO EXPANDIDO!"
    );

})();