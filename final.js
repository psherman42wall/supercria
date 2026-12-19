// ============================================
// SUPER CRIA 0.14.1
// FINAL CINEMATOGRAFICO
// ============================================

(function () {

    const menu = document.getElementById("menu");

    let animacaoFinal = 0;
    let audioFinal = null;
    let inicioFinal = 0;
    let moedasFinal = 0;
    let pulouFinal = false;

    const movimentoReduzido = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const coresConfete = [
        "#ffda45",
        "#47b978",
        "#ffffff",
        "#e56b53",
        "#55b6e8",
        "#dba6ff"
    ];

    const confetes = Array.from(
        { length: 100 },
        () => ({
            x: Math.random() * 960,
            y: Math.random() * 540,
            velocidade: 25 + Math.random() * 65,
            tamanho: 3 + Math.random() * 5,
            fase: Math.random() * 6.28,
            cor: coresConfete[
                Math.floor(
                    Math.random() * coresConfete.length
                )
            ]
        })
    );

    function pararFinalSC() {

        cancelAnimationFrame(animacaoFinal);

        animacaoFinal = 0;

        if (audioFinal) {

            const antigo = audioFinal;

            audioFinal = null;

            antigo.close().catch(() => {});
        }
    }

    function bloco(g, x, y, w, h, cor) {

        g.fillStyle = cor;

        g.fillRect(
            Math.round(x),
            Math.round(y),
            w,
            h
        );
    }

    function poligono(g, pontos, cor) {

        g.fillStyle = cor;
        g.beginPath();

        pontos.forEach(([x, y], i) => {

            if (i === 0) {
                g.moveTo(x, y);
            } else {
                g.lineTo(x, y);
            }

        });

        g.closePath();
        g.fill();
    }

    function circulo(g, x, y, r, cor) {

        g.fillStyle = cor;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
    }

    // ========================================
    // CRISTO REDENTOR
    // ========================================

    function desenharCristo(g, x, y) {

        g.save();
        g.translate(x, y);

        bloco(g, -29, 70, 58, 12, "#827e78");
        bloco(g, -20, 52, 40, 18, "#b1ada1");

        poligono(g, [
            [-11, -5],
            [11, -5],
            [21, 52],
            [-21, 52]
        ], "#ddd8ca");

        bloco(g, -58, -9, 116, 13, "#eee6d5");

        bloco(g, -7, -29, 14, 20, "#eee6d5");

        bloco(g, 5, -26, 4, 17, "#b7b5aa");

        poligono(g, [
            [4, 4],
            [11, 4],
            [21, 52],
            [8, 52]
        ], "#b4b5ab");

        bloco(g, -58, 2, 116, 4, "#b4b5ab");

        g.restore();
    }

    // ========================================
    // NUVENS
    // ========================================

    function nuvem(g, x, y, escala) {

        g.save();
        g.translate(x, y);
        g.scale(escala, escala);

        bloco(g, 0, 15, 120, 15, "#e9bba0");
        bloco(g, 15, 0, 85, 20, "#f4d3b5");
        bloco(g, 40, -10, 35, 20, "#f8dfbd");

        g.restore();
    }

    // ========================================
    // CASAS DA CIDADE
    // ========================================

    function cidade(g, tempo) {

        const cores = [
            "#655b63",
            "#887078",
            "#a0847c",
            "#726c80",
            "#807b80"
        ];

        for (let i = 0; i < 40; i++) {

            const x = i * 26 - 20;

            const altura =
                35 + Math.abs(
                    Math.sin(i * 78.31)
                ) * 95;

            const y = 450 - altura;

            bloco(
                g, x, y, 24, altura,
                cores[i % cores.length]
            );

            bloco(
                g, x - 2, y - 4,
                28, 5, "#544e58"
            );

            for (
                let andar = 0;
                andar < altura - 15;
                andar += 17
            ) {

                const acesa =
                    Math.sin(i * 17 + andar) > -.2;

                bloco(
                    g,
                    x + 4,
                    y + andar + 7,
                    5, 7,
                    acesa ? "#ffd789" : "#394956"
                );

                bloco(
                    g,
                    x + 15,
                    y + andar + 7,
                    5, 7,
                    acesa ? "#eebd72" : "#394956"
                );
            }
        }
    }

    // ========================================
    // FOGOS DECORATIVOS
    // ========================================

    function fogos(g, tempo) {

        for (let i = 0; i < 4; i++) {

            const ciclo =
                ((tempo + i * 1.7) % 5) / 5;

            if (ciclo > .75) continue;

            const x = 100 + i * 245;

            const y =
                65 + Math.sin(i * 2) * 35;

            const raio = ciclo * 125;

            g.globalAlpha =
                Math.max(0, 1 - ciclo / .75);

            for (let j = 0; j < 20; j++) {

                const angulo =
                    j * Math.PI * 2 / 20;

                bloco(
                    g,
                    x + Math.cos(angulo) * raio,
                    y + Math.sin(angulo) * raio,
                    4, 4,
                    coresConfete[i]
                );
            }
        }

        g.globalAlpha = 1;
    }

    // ========================================
    // CENARIO ANIMADO
    // ========================================

    function desenharCenario(g, tempo) {

        g.clearRect(0, 0, 960, 540);

        const ceu = g.createLinearGradient(
            0, 0, 0, 540
        );

        ceu.addColorStop(0, "#253653");
        ceu.addColorStop(.45, "#a57588");
        ceu.addColorStop(.8, "#e9ad79");
        ceu.addColorStop(1, "#efc78c");

        g.fillStyle = ceu;
        g.fillRect(0, 0, 960, 540);

        // Sol

        circulo(
            g, 760, 170, 105,
            "rgba(255, 201, 111, .12)"
        );

        circulo(g, 760, 170, 77, "#ffda95");

        // Nuvens em movimento

        for (let i = 0; i < 5; i++) {

            const x =
                ((i * 245 + tempo * 9) % 1200)
                - 150;

            nuvem(
                g,
                x,
                55 + i % 3 * 42,
                .7 + i % 2 * .3
            );
        }

        // Montanhas distantes

        poligono(g, [
            [0, 380],
            [100, 240],
            [210, 290],
            [340, 150],
            [480, 330],
            [640, 180],
            [780, 300],
            [900, 200],
            [960, 290],
            [960, 540],
            [0, 540]
        ], "#646f80");

        // Corcovado

        poligono(g, [
            [0, 450],
            [120, 300],
            [240, 255],
            [330, 320],
            [450, 390],
            [550, 330],
            [700, 420],
            [960, 370],
            [960, 540],
            [0, 540]
        ], "#405d60");

        desenharCristo(g, 240, 173);

        // Vegetacao

        for (let i = 0; i < 45; i++) {

            const x = i * 23;

            const y =
                390 + Math.sin(i * .8) * 25;

            circulo(
                g, x, y,
                20 + i % 4 * 4,
                i % 2
                    ? "#355854"
                    : "#294a49"
            );
        }

        // Baia

        bloco(g, 0, 420, 960, 120, "#426d7b");

        for (let i = 0; i < 32; i++) {

            const x =
                (i * 79 + tempo * 15) % 960;

            bloco(
                g,
                x,
                425 + i * 19 % 100,
                20 + i % 5 * 8,
                2,
                "#8c9e9f"
            );
        }

        cidade(g, tempo);

        // Mirante

        bloco(g, 0, 490, 960, 50, "#343d43");
        bloco(g, 0, 490, 960, 6, "#a5a39a");

        for (let i = 0; i < 40; i++) {

            bloco(
                g,
                i * 26,
                505,
                18,
                3,
                "#62686a"
            );
        }

        // Personagem do jogador

        if (
            typeof desenharCria082 === "function"
        ) {

            g.save();

            const salto = movimentoReduzido
                ? 0
                : Math.abs(
                    Math.sin(tempo * 2.5)
                ) * 13;

            g.translate(115, 484 - salto);

            g.scale(2.2, 2.2);

            desenharCria082(
                g,
                false,
                salto > 5,
                false,
                Math.floor(tempo * 60)
            );

            g.restore();
        }

        // Efeitos de comemoracao

        if (!movimentoReduzido) {

            fogos(g, tempo);

            confetes.forEach(p => {

                const x =
                    p.x +
                    Math.sin(
                        tempo * 2 + p.fase
                    ) * 18;

                const y =
                    (p.y + tempo * p.velocidade)
                    % 580 - 20;

                g.save();
                g.translate(x, y);
                g.rotate(tempo + p.fase);

                bloco(
                    g,
                    0, 0,
                    p.tamanho,
                    p.tamanho * .55,
                    p.cor
                );

                g.restore();
            });
        }
    }

    // ========================================
    // MUSICA ORIGINAL DE VITORIA
    // ========================================

    function tocarMusicaFinal() {

        if (
            typeof soundEnabled !== "undefined"
            && !soundEnabled
        ) return;

        const Audio =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!Audio) return;

        try {

            audioFinal = new Audio();

            const audio = audioFinal;

            const master = audio.createGain();

            const volume =
                typeof volumes085 !== "undefined"
                    ? volumes085.musica
                    : .30;

            master.gain.value = volume * .55;

            master.connect(audio.destination);

            function nota(
                midi,
                tempo,
                duracao,
                intensidade,
                tipo = "triangle"
            ) {

                const osc =
                    audio.createOscillator();

                const gain =
                    audio.createGain();

                osc.type = tipo;

                osc.frequency.value =
                    440 * Math.pow(
                        2, (midi - 69) / 12
                    );

                gain.gain.setValueAtTime(
                    .0001, tempo
                );

                gain.gain.exponentialRampToValueAtTime(
                    Math.max(.0002, intensidade),
                    tempo + .015
                );

                gain.gain.exponentialRampToValueAtTime(
                    .0001,
                    tempo + duracao
                );

                osc.connect(gain);
                gain.connect(master);

                osc.start(tempo);
                osc.stop(tempo + duracao + .02);
            }

            audio.resume().then(() => {

                if (audioFinal !== audio) return;

                const inicio =
                    audio.currentTime + .1;

                const passo = 60 / 116 / 2;

                // Melodia original

                const melodia = [
                    72, 76, 79, 81,
                    79, 76, 74, 76,
                    77, 81, 84, 81,
                    79, 77, 76, 74,
                    76, 79, 83, 86,
                    84, 81, 79, 77,
                    76, 74, 72, 74,
                    76, 79, 84, 84
                ];

                const acordes = [
                    [60, 64, 67],
                    [65, 69, 72],
                    [67, 71, 74],
                    [60, 64, 67]
                ];

                // Dois ciclos musicais

                for (let i = 0; i < 64; i++) {

                    const t = inicio + i * passo;

                    const acorde =
                        acordes[
                            Math.floor(i / 8) % 4
                        ];

                    nota(
                        melodia[i % 32],
                        t,
                        passo * .85,
                        .16,
                        "triangle"
                    );

                    // Acompanhamento tipo cavaquinho

                    if (i % 2 === 1) {

                        acorde.forEach((n, j) => {

                            nota(
                                n + 12,
                                t + j * .012,
                                .11,
                                .045,
                                "triangle"
                            );
                        });
                    }

                    // Baixo

                    if (i % 4 === 0) {

                        nota(
                            acorde[0] - 24,
                            t,
                            passo * 1.7,
                            .18,
                            "sine"
                        );
                    }

                    // Percussao sintetizada

                    if (i % 2 === 0) {

                        nota(
                            35, t,
                            .12, .17, "sine"
                        );
                    }

                    nota(
                        96, t + .04,
                        .045, .025, "square"
                    );
                }

                // Acorde final

                [60, 64, 67, 72, 84]
                    .forEach(n => {

                        nota(
                            n,
                            inicio + 64 * passo,
                            1.8,
                            .08
                        );
                    });

            }).catch(() => {});

        } catch (erro) {

            console.warn(
                "Musica final indisponivel:",
                erro
            );
        }
    }

    // ========================================
    // ANIMACAO E CONTAGEM DAS MOEDAS
    // ========================================

    function animarFinalSC(agora) {

        const tela =
            menu.querySelector(".finalSC");

        if (
            !tela ||
            menu.style.display === "none"
        ) {

            pararFinalSC();
            return;
        }

        const canvasFinal =
            document.getElementById(
                "canvasFinalSC"
            );

        if (!canvasFinal) return;

        const g =
            canvasFinal.getContext("2d");

        g.imageSmoothingEnabled = false;

        const tempo =
            (agora - inicioFinal) / 1000;

        desenharCenario(
            g,
            movimentoReduzido ? 0 : tempo
        );

        const contador =
            document.getElementById(
                "contadorFinalSC"
            );

        if (contador) {

            const progresso =
                pulouFinal || movimentoReduzido
                    ? 1
                    : Math.min(
                        1,
                        Math.max(
                            0,
                            (tempo - 1.5) / 4
                        )
                    );

            const suave =
                1 - Math.pow(1 - progresso, 3);

            const valor = Math.floor(
                moedasFinal * suave
            );

            contador.textContent =
                "R$ " + valor.toLocaleString("pt-BR");
        }

        animacaoFinal =
            requestAnimationFrame(animarFinalSC);
    }

    // ========================================
    // MOSTRAR TELA DE VITORIA
    // ========================================

    function abrirFinalSC() {

        pararFinalSC();

        moedasFinal = Math.max(0, coins);

        pulouFinal = false;

        inicioFinal = performance.now();

        const totalFases =
            Object.keys(nomesFases083).length;

        const descobertos =
            typeof dadosArcade011 !== "undefined"
                ? dadosArcade011.descobertos.length
                : 0;

        const totalArcades =
            typeof jogosArcade011 !== "undefined"
                ? jogosArcade011.length
                : totalFases;

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="finalSC">

                <canvas
                    id="canvasFinalSC"
                    width="960"
                    height="540">
                </canvas>

                <div class="finalVinhetaSC"></div>

                <button
                    class="pularFinalSC"
                    id="pularFinalSC">
                    PULAR ANIMAÇÃO »
                </button>

                <div class="finalConteudoSC">

                    <div class="finalMarcaSC">
                        SUPER CRIA
                    </div>

                    <h1 class="finalTituloSC">
                        BRABO<br>DEMAIS!
                    </h1>

                    <div class="finalFraseSC">
                        O RIO É TEU, CRIA!
                    </div>

                    <div class="finalResultadosSC">

                        <div class="finalDadoSC">

                            <strong id="contadorFinalSC">
                                R$ 0
                            </strong>

                            <span>
                                MOEDAS CONQUISTADAS
                            </span>

                        </div>

                        <div class="finalDadoSC">

                            <strong>
                                ${totalFases}/${totalFases}
                            </strong>

                            <span>
                                FASES CONCLUÍDAS
                            </span>

                        </div>

                        <div class="finalDadoSC">

                            <strong>
                                ❤️ ${lives}
                            </strong>

                            <span>
                                VIDAS RESTANTES
                            </span>

                        </div>

                        <div class="finalDadoSC">

                            <strong>
                                ${descobertos}/${totalArcades}
                            </strong>

                            <span>
                                ARCADES DESCOBERTOS
                            </span>

                        </div>

                    </div>

                    <div class="finalBotoesSC">

                        <button
                            class="finalDestaqueSC"
                            id="finalReiniciarSC">

                            JOGAR NOVAMENTE

                        </button>

                        <button id="finalArcadeSC">

                            ARCADES CARIOCAS

                        </button>

                        <button id="finalMenuSC">

                            MENU PRINCIPAL

                        </button>

                    </div>

                    <div class="finalCreditosSC">

                        CRIADO POR PAULO SÉRGIO

                        <br>

                        UMA HOMENAGEM AO RIO DE JANEIRO

                        <br>

                        OBRIGADO POR JOGAR!

                    </div>

                </div>

            </div>
        `;

        document.getElementById(
            "pularFinalSC"
        ).onclick = () => {

            pulouFinal = true;

            menu.querySelector(
                ".finalSC"
            ).classList.add("finalPulouSC");

            document.getElementById(
                "pularFinalSC"
            ).style.display = "none";
        };

        document.getElementById(
            "finalReiniciarSC"
        ).onclick = () => {

            pararFinalSC();

            menu.innerHTML = "";

            reiniciar083();
        };

        document.getElementById(
            "finalMenuSC"
        ).onclick = () => {

            pararFinalSC();

            menu.innerHTML = "";

            sairParaMenu083();
        };

        document.getElementById(
            "finalArcadeSC"
        ).onclick = () => {

            pararFinalSC();

            menu.innerHTML = "";

            if (
                typeof abrirArcade011 === "function"
            ) {

                abrirArcade011();

            } else {

                abrirMenu083();
            }
        };

        tocarMusicaFinal();

        animacaoFinal =
            requestAnimationFrame(animarFinalSC);
    }

    // ========================================
    // INTEGRACAO SEGURA COM O JOGO
    // ========================================

    const finalizarAnteriorSC = finishGame;

    finishGame = function (venceu, ...args) {

        const estavaTestando =
            typeof modoTeste083 !== "undefined"
            && modoTeste083;

        // Executa primeiro todo o sistema original.
        // Preserva salvamento e mudancas de fase.

        const resultado =
            finalizarAnteriorSC.call(
                this, venceu, ...args
            );

        if (!venceu || estavaTestando) {

            return resultado;
        }

        // Confirma que a aventura realmente acabou.
        // Nao interfere nas transicoes intermediarias.

        const titulo =
            menu.querySelector(".painel083 h1");

        const vitoriaReal =
            !running &&
            menu.style.display !== "none" &&
            titulo &&
            titulo.textContent.includes(
                "BRABO DEMAIS"
            );

        if (vitoriaReal) {

            abrirFinalSC();
        }

        return resultado;
    };

    // Encerra efeitos ao trocar de tela.

    const observadorFinalSC =
        new MutationObserver(() => {

            if (
                !menu.querySelector(".finalSC") ||
                menu.style.display === "none"
            ) {

                pararFinalSC();
            }
        });

    observadorFinalSC.observe(menu, {

        childList: true,
        attributes: true,
        attributeFilter: ["style"]
    });

    window.addEventListener(
        "pagehide",
        pararFinalSC
    );

    console.log(
        "SUPER CRIA 0.14.1 - FINAL CINEMATOGRAFICO!"
    );

})();