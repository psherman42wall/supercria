
// ============================================
// SUPER CRIA 0.14.0 - NAS ALTURAS
// ============================================

(function () {

    const A = {
        ativo: false,
        estado: "inicio",
        origem: "aventura"
    };

    const CHAVE = "super_cria_alturas_v1";

    const esquerda = 245;
    const direita = 715;

    const comandos = {
        esquerda: false,
        direita: false
    };

    function recorde() {

        try {
            return Number(localStorage.getItem(CHAVE)) || 0;
        } catch {
            return 0;
        }
    }

    function centro(t, x, y, tamanho, cor) {

        ctx.save();
        ctx.font = `bold ${tamanho}px monospace`;
        ctx.textAlign = "center";
        ctx.fillStyle = cor;
        ctx.fillText(t, x, y);
        ctx.restore();
    }

    function limpar() {

        comandos.esquerda = false;
        comandos.direita = false;
        limparTeclas083();
    }

    function abrir(manilha = null) {

        running = false;

        limpar();

        Object.assign(A, {

            ativo: true,
            estado: "inicio",
            origem: manilha ? "aventura" : "arcade",

            x: 480,
            y: 445,
            vx: 0,
            vy: -12,

            camera: 0,
            altura: 0,
            pontos: 0,
            moedas: 0,

            frame: 0,
            plataformas: [],
            topo: 480,
            ultimoX: 480,
            ultimaLargura: 130,

            recorde: recorde()
        });

        A.plataformas.push({
            x: 415,
            y: 480,
            w: 130,
            tipo: "normal",
            usada: false,
            moeda: false
        });

        gerarPlataformas();

        if (manilha) {

            descobrirArcade011("alturas");
        }

        const menu = document.getElementById("menu");

        menu.style.display = "flex";

        menu.innerHTML = `
            <div class="subtitle">ARCADE CARIOCA</div>
            <h1>NAS ALTURAS</h1>
            <p>Até onde você consegue subir?</p>
            <p>O Cria pula automaticamente.</p>
            <p>Use ← → ou A e D para se movimentar.</p>
            <p>Uma vida. Caiu, acabou!</p>
            <p>RECORDE: ${A.recorde} M</p>
            <button id="iniciarAlturas014">
                PARTIU SUBIR!
            </button>
        `;

        document.getElementById("iniciarAlturas014")
            .onclick = iniciar;
    }

    function iniciar() {

        A.estado = "jogando";

        document.getElementById("menu")
            .style.display = "none";

        criaSound("select");
    }

    // ========================================
    // GERAÇÃO DE PLATAFORMAS
    // ========================================

    function gerarPlataformas() {

        while (A.topo > A.camera - 180) {

            const nivel = Math.min(
                6,
                Math.floor(A.altura / 250)
            );

            const w = Math.max(
                64,
                125 - nivel * 10
            );

            const distancia = 68 + nivel * 7 +
                Math.random() * 12;

            A.topo -= distancia;

            const deslocamento =
                (Math.random() - .5) * 220;

            const centroX = Math.max(
                esquerda + w / 2 + 15,
                Math.min(
                    direita - w / 2 - 15,
                    A.ultimoX + deslocamento
                )
            );

            A.ultimoX = centroX;

            const r = Math.random();

            let tipo = "normal";

            if (nivel >= 2 && r < .22) {

                tipo = "movel";

            } else if (nivel >= 1 && r < .42) {

                tipo = "fragil";
            }

            A.plataformas.push({

                x: centroX - w / 2,
                baseX: centroX - w / 2,
                y: A.topo,
                w,
                tipo,
                fase: Math.random() * 6.28,
                usada: false,
                moeda: Math.random() < .32
            });
        }
    }

    // ========================================
    // FÍSICA
    // ========================================

    function atualizar() {

        if (A.estado !== "jogando") return;

        A.frame++;

        const direcao =
            Number(comandos.direita) -
            Number(comandos.esquerda);

        A.vx += (direcao * 5.7 - A.vx) * .25;

        A.x += A.vx;

        A.x = Math.max(
            esquerda + 15,
            Math.min(direita - 15, A.x)
        );

        const anteriorY = A.y;

        A.vy += .36;
        A.y += A.vy;

        for (const p of A.plataformas) {

            if (p.tipo === "movel") {

                p.x = Math.max(
                    esquerda + 5,
                    Math.min(
                        direita - p.w - 5,
                        p.baseX +
                        Math.sin(A.frame / 35 + p.fase) * 42
                    )
                );
            }

            if (
                !p.usada &&
                A.vy > 0 &&
                anteriorY <= p.y &&
                A.y >= p.y &&
                A.x + 12 > p.x &&
                A.x - 12 < p.x + p.w
            ) {

                A.y = p.y;
                A.vy = -12;

                if (p.tipo === "fragil") {

                    p.usada = true;
                }

                criaSound("jump");

                break;
            }
        }

        for (const p of A.plataformas) {

            if (
                p.moeda &&
                Math.hypot(
                    A.x - (p.x + p.w / 2),
                    A.y - 25 - (p.y - 34)
                ) < 28
            ) {

                p.moeda = false;

                A.moedas++;

                criaSound("coin");
            }
        }

        A.camera = Math.min(
            A.camera,
            A.y - 215
        );

        A.altura = Math.max(
            A.altura,
            Math.floor((445 - A.y) / 5)
        );

        A.pontos = A.altura + A.moedas * 10;

        gerarPlataformas();

        A.plataformas = A.plataformas.filter(
            p => p.y - A.camera < H + 120
        );

        if (A.y - A.camera > H + 60) {

            terminar();
        }
    }

    // ========================================
    // GRÁFICOS
    // ========================================

    function desenhar() {

        const noite = A.altura >= 1500;

        const ceu = ctx.createLinearGradient(
            0, 0, 0, H
        );

        ceu.addColorStop(
            0, noite ? "#142340" : "#65a9d5"
        );

        ceu.addColorStop(
            1, noite ? "#48658b" : "#d8e9e4"
        );

        ctx.fillStyle = ceu;
        ctx.fillRect(0, 0, W, H);

        circle(
            820, 100, 36,
            noite ? "#e5e9df" : "#fff0b3"
        );

        if (noite) {

            for (let i = 0; i < 65; i++) {

                rect(
                    artRandom(i + 50) * W,
                    artRandom(i + 900) * H,
                    2, 2, "#ffffffaa"
                );
            }
        }

        if (A.altura < 650) {

            const descida = Math.min(
                320,
                A.altura * .5
            );

            artPolygon([
                [0, 540],
                [140, 190 + descida],
                [310, 400 + descida],
                [530, 160 + descida],
                [960, 450 + descida],
                [960, 540]
            ], "#659184");
        }

        for (let i = 0; i < 8; i++) {

            artCloud(
                i * 150 - 40,
                ((i * 103 - A.camera * .25) % 650) - 60,
                .8
            );
        }

        // Área central do jogo.

        rect(0, 0, esquerda, H, "#10283d66");

        rect(
            direita, 0,
            W - direita, H,
            "#10283d66"
        );

        rect(esquerda, 0, 2, H, "#ffffff55");
        rect(direita, 0, 2, H, "#ffffff55");

        for (const p of A.plataformas) {

            const y = p.y - A.camera;

            if (y < -30 || y > H + 30) continue;

            if (!p.usada) {

                const cor =
                    p.tipo === "movel" ? "#437d9d" :
                    p.tipo === "fragil" ? "#a87c4c" :
                    "#716b57";

                rect(p.x, y, p.w, 16, cor);

                rect(
                    p.x, y, p.w, 5,
                    p.tipo === "fragil"
                        ? "#e0bc77"
                        : "#86b96b"
                );

                if (p.tipo === "fragil") {

                    rect(
                        p.x + p.w / 2,
                        y + 5,
                        3, 11,
                        "#574735"
                    );
                }
            }

            if (p.moeda) {

                circle(
                    p.x + p.w / 2,
                    y - 34,
                    9,
                    "#ffd24b"
                );

                centro(
                    "$",
                    p.x + p.w / 2,
                    y - 30,
                    12,
                    "#936321"
                );
            }
        }

        // Personagem personalizado.

        ctx.save();

        ctx.translate(
            A.x,
            A.y - A.camera - 5
        );

        ctx.scale(
            A.vx < 0 ? -.65 : .65,
            .65
        );

        desenharCria082(
            ctx, false, true, false, A.frame
        );

        ctx.restore();

        // HUD.

        rect(0, 0, W, 48, "#142c3ded");

        centro(
            "ALTURA " + A.altura + " M",
            W / 2, 31, 22, "#ffffff"
        );

        centro(
            "R$ " + A.moedas,
            115, 30, 19, "#ffda70"
        );

        centro(
            "♥ 1",
            860, 30, 22, "#ff7474"
        );

        centro(
            "RECORDE",
            120, 120, 16, "#ffffff"
        );

        centro(
            A.recorde + " M",
            120, 150, 23, "#ffda70"
        );

        centro(
            "PONTOS",
            840, 120, 16, "#ffffff"
        );

        centro(
            A.pontos,
            840, 150, 23, "#ffda70"
        );

        centro(
            "NAS ALTURAS",
            120, 240, 17, "#ffffff"
        );

        rect(40, H - 125, 155, 95, "#172e3acc");

        rect(
            W - 195, H - 125,
            155, 95,
            "#172e3acc"
        );

        centro(
            "←",
            117, H - 65, 44, "#ffffff"
        );

        centro(
            "→",
            W - 117, H - 65, 44, "#ffffff"
        );
    }

    // ========================================
    // RESULTADOS
    // ========================================

    function terminar() {

        if (A.estado !== "jogando") return;

        A.estado = "resultado";

        limpar();

        criaSound("damage");

        if (!modoTeste083) {

            if (A.altura > recorde()) {

                try {

                    localStorage.setItem(
                        CHAVE,
                        A.altura
                    );

                } catch {}
            }

            registrarRanking011("alturas", {

                nome: perfil082.nome || "Cria",
                pontos: A.pontos,
                moedas: A.moedas,
                obstaculos: A.altura
            });
        }

        if (A.origem === "aventura") {

            coins += A.moedas;
            manilhaUsada011 = true;

            while (coins >= nextExtraLife) {

                lives++;
                nextExtraLife += 100;
            }

            updateHUD();

            if (!modoTeste083) {

                salvarAventura083();
            }

        } else if (!modoTeste083) {

            dadosArcade011.moedas += A.moedas;

            salvarArcade011();
        }

        const menu = document.getElementById("menu");

        menu.style.display = "flex";

        menu.innerHTML = `
            <div class="subtitle">NAS ALTURAS</div>
            <h1>FIM DA SUBIDA!</h1>
            <h2>${A.altura} METROS</h2>
            <p>PONTOS: ${A.pontos}</p>
            <p>MOEDAS: R$ ${A.moedas}</p>
            <p>RECORDE: ${recorde()} M</p>
            ${A.origem === "arcade"
                ? '<button id="repetirAlturas014">JOGAR NOVAMENTE</button>'
                : ""}
            <button id="sairAlturas014">
                ${A.origem === "arcade"
                    ? "VOLTAR AO ARCADE"
                    : "CONTINUAR AVENTURA"}
            </button>
        `;

        const repetir = document.getElementById(
            "repetirAlturas014"
        );

        if (repetir) {

            repetir.onclick = () => {
                abrir();
                iniciar();
            };
        }

        document.getElementById("sairAlturas014")
            .onclick = () => {

                A.ativo = false;

                limpar();

                if (A.origem === "arcade") {

                    abrirArcade011();

                } else {

                    voltarSegredo011();
                }
            };
    }

    // ========================================
    // CONTROLES
    // ========================================

    function tecla(e) {

        if (
            e.code === "ArrowLeft" ||
            e.code === "KeyA"
        ) return "esquerda";

        if (
            e.code === "ArrowRight" ||
            e.code === "KeyD"
        ) return "direita";

        return null;
    }

    window.addEventListener("keydown", e => {

        if (!A.ativo) return;

        const lado = tecla(e);

        if (!lado) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        if (A.estado === "jogando") {

            comandos[lado] = true;
        }

    }, true);

    window.addEventListener("keyup", e => {

        const lado = tecla(e);

        if (lado) comandos[lado] = false;

    }, true);

    const toques = new Map();

    canvas.addEventListener("pointerdown", e => {

        if (
            !A.ativo ||
            A.estado !== "jogando"
        ) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        const r = canvas.getBoundingClientRect();

        const x =
            (e.clientX - r.left) * W / r.width;

        const lado =
            x < W / 2 ? "esquerda" : "direita";

        toques.set(e.pointerId, lado);

        comandos[lado] = true;

        canvas.setPointerCapture(e.pointerId);

    }, true);

    function soltar(e) {

        const lado = toques.get(e.pointerId);

        toques.delete(e.pointerId);

        if (lado) {

            comandos[lado] =
                [...toques.values()].includes(lado);
        }
    }

    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);

    window.addEventListener("blur", () => {

        toques.clear();
        limpar();
    });

    canvas.style.touchAction = "none";

    // ========================================
    // INTEGRAÇÃO COM O ARCADE
    // ========================================

    jogosArcade011.push({

        id: "alturas",
        nome: "Nas Alturas",
        icone: "⛰️",
        fase: 6
    });

    const festivalAnterior = abrirFestival011;

    abrirFestival011 = function (manilha) {

        if (manilha && manilha.fase === 6) {

            abrir(manilha);
            return;
        }

        festivalAnterior(manilha);
    };

    const arcadeAnterior = jogarArcade011;

    jogarArcade011 = function (id) {

        if (id === "alturas") {

            if (!arcadeLiberado011(id)) return;

            modoTeste083 = false;

            abrir();
            return;
        }

        arcadeAnterior(id);
    };

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id) {

        rankingAnterior(id);

        if (id === "alturas") {

            document.querySelectorAll(
                ".tabelaArcade011 th"
            ).forEach(th => {

                if (th.textContent === "PASSAGENS") {

                    th.textContent = "ALTURA (M)";
                }
            });
        }
    };

    const updateAnterior = update;

    update = function (...args) {

        if (A.ativo) {

            atualizar();
            return;
        }

        updateAnterior(...args);
    };

    const drawAnterior = draw;

    draw = function (...args) {

        if (A.ativo) {

            desenhar();
            return;
        }

        drawAnterior(...args);
    };

})();
