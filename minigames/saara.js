
// ============================================
// SUPER CRIA 0.19.2
// PERDIDO NO SAARA
// ============================================

(function () {

    const menu = document.getElementById("menu");
    const container = document.getElementById("game-container");

    const COLS = 31;
    const ROWS = 19;
    const TILE = 24;

    const OX = (960 - COLS * TILE) / 2;
    const OY = 70;

    const DIRS = [
        { x: 1, y: 0 },
        { x: -1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: -1 }
    ];

    const teclas = {
        ArrowRight: DIRS[0],
        ArrowLeft: DIRS[1],
        ArrowDown: DIRS[2],
        ArrowUp: DIRS[3],
        d: DIRS[0],
        a: DIRS[1],
        s: DIRS[2],
        w: DIRS[3]
    };

    const cores = [
        "#d45e51",
        "#57a6c7",
        "#a47ac7",
        "#6ca779"
    ];

    const lojas = [
        "BAZAR",
        "MODA",
        "FESTAS",
        "TECIDO",
        "CAPAS",
        "SAARA",
        "PRESENTES"
    ];

    const saara = {
        ativo: false,
        estado: "inicio",
        origem: "aventura",
        teste: false,
        nivel: 1,
        pontos: 0,
        moedas: 0,
        recorde: 0,
        creditado: false,
        mapa: [],
        restantes: 0,
        ambulantes: [],
        cria: null,
        direcao: null,
        tempo: 0,
        espera: 0,
        ultimoTempo: 0
    };

    let animacao = 0;

    // ========================================
    // CADASTRAR ARCADE
    // ========================================

    if (!jogosArcade011.some(j => j.id === "saara")) {

        jogosArcade011.push({
            id: "saara",
            nome: "Perdido no Saara",
            icone: "🛍️",
            fase: 10
        });
    }

    // ========================================
    // ROUPAS EXCLUSIVAS
    // ========================================

    function cadastrarRoupa(nome, principal, secundaria) {

        let id = roupas082.findIndex(r => r.nome === nome);

        if (id < 0) {

            id = roupas082.length;

            roupas082.push({
                nome,
                principal,
                secundaria,
                estilo: "gola"
            });
        }

        return id;
    }

    const roupaCamelo = cadastrarRoupa(
        "Camelo Carioca",
        "#e4b449",
        "#385c6e"
    );

    const roupaRei = cadastrarRoupa(
        "Rei do Saara",
        "#743e94",
        "#f2cf65"
    );

    // ========================================
    // UTILIDADES
    // ========================================

    function embaralhar(lista) {

        const a = [...lista];

        for (let i = a.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [a[i], a[j]] = [a[j], a[i]];
        }

        return a;
    }

    function dentro(x, y) {

        return x >= 0 &&
               x < COLS &&
               y >= 0 &&
               y < ROWS;
    }

    function livre(x, y) {

        return dentro(x, y) &&
               saara.mapa[y][x] !== 1;
    }

    function distancia(a, b) {

        return Math.abs(a.x - b.x) +
               Math.abs(a.y - b.y);
    }

    function limparTeclas() {

        Object.keys(keys).forEach(k => {
            keys[k] = false;
        });
    }

    function som(tipo) {

        if (soundEnabled) criaSound(tipo);
    }

    // ========================================
    // GERADOR DE LABIRINTOS
    // ========================================

    function gerarMapa() {

        const mapa = Array.from(
            { length: ROWS },
            () => Array(COLS).fill(1)
        );

        const pilha = [{ x: 1, y: 1 }];

        mapa[1][1] = 0;

        // Gera corredores conectados.

        while (pilha.length) {

            const atual = pilha[pilha.length - 1];

            const opcoes = embaralhar(DIRS).filter(d => {

                const x = atual.x + d.x * 2;
                const y = atual.y + d.y * 2;

                return x > 0 &&
                       x < COLS - 1 &&
                       y > 0 &&
                       y < ROWS - 1 &&
                       mapa[y][x] === 1;
            });

            if (!opcoes.length) {

                pilha.pop();
                continue;
            }

            const d = opcoes[0];

            const nx = atual.x + d.x * 2;
            const ny = atual.y + d.y * 2;

            mapa[atual.y + d.y][atual.x + d.x] = 0;
            mapa[ny][nx] = 0;

            pilha.push({ x: nx, y: ny });
        }

        // Abre caminhos extras para criar
        // rotas alternativas e evitar muitos
        // corredores sem saida.

        const atalhos = [];

        for (let y = 1; y < ROWS - 1; y++) {

            for (let x = 1; x < COLS - 1; x++) {

                if (mapa[y][x] !== 1) continue;

                const horizontal =
                    mapa[y][x - 1] === 0 &&
                    mapa[y][x + 1] === 0;

                const vertical =
                    mapa[y - 1][x] === 0 &&
                    mapa[y + 1][x] === 0;

                if (horizontal || vertical) {

                    atalhos.push({ x, y });
                }
            }
        }

        embaralhar(atalhos)
            .slice(0, 45)
            .forEach(p => {

                mapa[p.y][p.x] = 0;
            });

        // Espalha moedas em todos os caminhos.

        for (let y = 0; y < ROWS; y++) {

            for (let x = 0; x < COLS; x++) {

                if (mapa[y][x] === 0) {

                    mapa[y][x] = 2;
                }
            }
        }

        mapa[1][1] = 0;

        return mapa;
    }

    // ========================================
    // PERSONAGENS E MOVIMENTACAO
    // ========================================

    function entidade(x, y, tipo = 0) {

        return {
            x, y,
            px: x,
            py: y,
            tx: x,
            ty: y,
            progresso: 1,
            direcao: { x: 0, y: 0 },
            tipo
        };
    }

    function novoNivel() {

        const anterior = JSON.stringify(saara.mapa);

        do {

            saara.mapa = gerarMapa();

        } while (JSON.stringify(saara.mapa) === anterior);

        saara.cria = entidade(1, 1);

        saara.direcao = null;

        saara.restantes = saara.mapa
            .flat()
            .filter(v => v === 2)
            .length;

        const posicoes = [
            { x: COLS - 2, y: ROWS - 2 },
            { x: COLS - 2, y: 1 },
            { x: 1, y: ROWS - 2 },
            { x: 15, y: 9 }
        ];

        saara.ambulantes = posicoes.map((p, i) => {

            return entidade(p.x, p.y, i);
        });

        // Tempo para observar o novo labirinto.

        saara.espera = 2.5;

        limparTeclas();
    }

    // ========================================
    // BUSCA DE CAMINHO
    // ========================================

    function buscarCaminho(inicio, destino) {

        const fila = [{
            x: inicio.x,
            y: inicio.y,
            primeiro: null
        }];

        const visitados = new Set([
            `${inicio.x},${inicio.y}`
        ]);

        let indice = 0;

        while (indice < fila.length) {

            const atual = fila[indice++];

            if (
                atual.x === destino.x &&
                atual.y === destino.y
            ) {

                return atual.primeiro;
            }

            for (const d of DIRS) {

                const x = atual.x + d.x;
                const y = atual.y + d.y;

                const chave = `${x},${y}`;

                if (
                    !livre(x, y) ||
                    visitados.has(chave)
                ) continue;

                visitados.add(chave);

                fila.push({
                    x,
                    y,
                    primeiro: atual.primeiro || d
                });
            }
        }

        return null;
    }

    // ========================================
    // INTELIGENCIA DOS AMBULANTES
    // ========================================

    function escolherDirecao(e) {

        const p = saara.cria;

        let alvo = {
            x: p.tx,
            y: p.ty
        };

        // Vermelho: perseguidor direto.

        // Azul: tenta antecipar o jogador.

        if (e.tipo === 1) {

            for (let i = 0; i < 3; i++) {

                const x = alvo.x + p.direcao.x;
                const y = alvo.y + p.direcao.y;

                if (!livre(x, y)) break;

                alvo = { x, y };
            }
        }

        // Roxo: alterna perseguicao e patrulha.

        if (
            e.tipo === 2 &&
            Math.floor(saara.tempo / 7) % 2 === 0
        ) {

            alvo = {
                x: COLS - 2,
                y: ROWS - 2
            };
        }

        // Verde: patrulha quando esta distante.

        if (
            e.tipo === 3 &&
            distancia(e, p) > 12
        ) {

            alvo = {
                x: 1,
                y: ROWS - 2
            };
        }

        const opcoes = DIRS.filter(d =>

            livre(e.x + d.x, e.y + d.y)
        );

        if (!opcoes.length) return null;

        // Pequena imprevisibilidade.

        if (Math.random() < .12) {

            return opcoes[
                Math.floor(Math.random() * opcoes.length)
            ];
        }

        return buscarCaminho(e, alvo) ||
               opcoes[Math.floor(Math.random() * opcoes.length)];
    }

    // ========================================
    // MOVIMENTO SUAVE ENTRE QUADRADOS
    // ========================================

    function mover(e, dt, velocidade, escolher, chegou) {

        let restante = dt * velocidade;

        while (restante > .0001) {

            if (e.progresso >= 1) {

                const d = escolher(e);

                if (!d) return;

                const nx = e.x + d.x;
                const ny = e.y + d.y;

                if (!livre(nx, ny)) return;

                e.tx = nx;
                e.ty = ny;
                e.direcao = d;
                e.progresso = 0;
            }

            const passo = Math.min(
                restante,
                1 - e.progresso
            );

            e.progresso += passo;
            restante -= passo;

            e.px = e.x +
                (e.tx - e.x) * e.progresso;

            e.py = e.y +
                (e.ty - e.y) * e.progresso;

            if (e.progresso >= .99999) {

                e.x = e.tx;
                e.y = e.ty;
                e.px = e.x;
                e.py = e.y;
                e.progresso = 1;

                if (chegou) chegou(e);
            }
        }
    }

    function direcaoCria(e) {

        const d = saara.direcao;

        if (
            d &&
            livre(e.x + d.x, e.y + d.y)
        ) {

            return d;
        }

        const atual = e.direcao;

        if (
            (atual.x || atual.y) &&
            livre(e.x + atual.x, e.y + atual.y)
        ) {

            return atual;
        }

        return null;
    }

    // ========================================
    // COLETAR MOEDAS
    // ========================================

    function coletar(p) {

        if (saara.mapa[p.y][p.x] !== 2) return;

        saara.mapa[p.y][p.x] = 0;

        saara.restantes--;
        saara.moedas++;
        saara.pontos += 10;

        // Som curto para nao sobrecarregar
        // o audio com centenas de moedas.

        if (
            soundEnabled &&
            typeof audio085 !== "undefined" &&
            audio085
        ) {

            nota085(
                900, .035, .035,
                "sine",
                canalEfeitos085,
                audio085.currentTime
            );
        }
    }

    // ========================================
    // ATUALIZAR PARTIDA
    // ========================================

    function atualizar(dt) {

        if (saara.espera > 0) {

            saara.espera -= dt;
            return;
        }

        saara.tempo += dt;

        mover(
            saara.cria,
            dt,
            6.8,
            direcaoCria,
            coletar
        );

        const velocidades = [
            3.9,
            3.7,
            3.5,
            3.6
        ];

        for (const e of saara.ambulantes) {

            const velocidade = Math.min(

                6.4,

                velocidades[e.tipo] +
                (saara.nivel - 1) * .22
            );

            mover(
                e,
                dt,
                velocidade,
                escolherDirecao
            );
        }

        // Colisao: apenas uma vida.

        for (const e of saara.ambulantes) {

            const dx = e.px - saara.cria.px;
            const dy = e.py - saara.cria.py;

            if (Math.hypot(dx, dy) < .67) {

                terminarSaara();
                return;
            }
        }

        // Todas as moedas coletadas.

        if (saara.restantes <= 0) {

            saara.pontos += 1000;
            saara.nivel++;

            som("win");

            novoNivel();
        }
    }

    // ========================================
    // FUNCOES GRAFICAS
    // ========================================

    function r(x, y, w, h, cor) {

        ctx.fillStyle = cor;
        ctx.fillRect(x, y, w, h);
    }

    function c(x, y, raio, cor) {

        ctx.fillStyle = cor;
        ctx.beginPath();
        ctx.arc(x, y, raio, 0, Math.PI * 2);
        ctx.fill();
    }

    function txt(t, x, y, tamanho, cor, alinhamento = "center") {

        ctx.fillStyle = cor;
        ctx.font = `bold ${tamanho}px monospace`;
        ctx.textAlign = alinhamento;
        ctx.fillText(t, x, y);
    }

    // ========================================
    // DESENHAR LABIRINTO
    // ========================================

    function desenharMapa() {

        const paletas = [
            ["#b96c57", "#deb095"],
            ["#557f8b", "#a4c2c4"],
            ["#aa8951", "#e5cc94"],
            ["#84739d", "#c0add2"],
            ["#668b70", "#abc6a5"]
        ];

        for (let y = 0; y < ROWS; y++) {

            for (let x = 0; x < COLS; x++) {

                const px = OX + x * TILE;
                const py = OY + y * TILE;

                const valor = saara.mapa[y][x];

                if (valor === 1) {

                    const indice =
                        Math.floor(x / 4) +
                        Math.floor(y / 3) +
                        saara.nivel;

                    const paleta =
                        paletas[indice % paletas.length];

                    r(px, py, TILE, TILE, paleta[0]);

                    r(px + 1, py + 1, TILE - 2, 3, paleta[1]);

                    r(px, py + TILE - 3, TILE, 3, "#00000030");

                    // Fachada de loja.

                    if (livre(x, y + 1)) {

                        r(px + 2, py + 8, TILE - 4, 13, "#34444b");

                        for (let i = 0; i < 4; i++) {

                            r(
                                px + i * 6,
                                py + 3,
                                6, 7,
                                i % 2 ? "#eee2c6" : paleta[0]
                            );
                        }

                        r(px + 5, py + 12, 5, 6, "#d8ae62");
                        r(px + 14, py + 12, 5, 6, "#88b4b0");
                    }

                } else {

                    r(px, py, TILE, TILE, "#39464b");

                    r(
                        px + 1, py + 1,
                        TILE - 2, TILE - 2,
                        "#414f54"
                    );

                    if (valor === 2) {

                        c(
                            px + TILE / 2,
                            py + TILE / 2,
                            3.5,
                            "#f2cb58"
                        );

                        c(
                            px + TILE / 2 - 1,
                            py + TILE / 2 - 1,
                            1.3,
                            "#fff2aa"
                        );
                    }
                }
            }
        }
    }

    // ========================================
    // DESENHAR O CRIA
    // ========================================

    function desenharCria() {

        const p = saara.cria;

        const x = OX + (p.px + .5) * TILE;
        const y = OY + (p.py + .5) * TILE;

        const passo = Math.sin(saara.tempo * 22) * 2;

        const modelo = modelos082[perfil082.modelo] ||
                       modelos082[0];

        const roupa = roupas082[perfil082.roupa] ||
                      roupas082[0];

        ctx.save();
        ctx.translate(x, y);

        // Sombra.

        c(0, 8, 8, "#222c32");

        // Pernas.

        r(-6, 4, 5, 6 + passo, "#354b69");
        r(1, 4, 5, 6 - passo, "#354b69");

        // Camisa.

        r(-8, -3, 16, 10, roupa.principal || "#efc34e");

        r(-8, 1, 16, 3, roupa.secundaria || "#ffffff");

        // Cabeca.

        r(-6, -12, 12, 11, modelo.pele || "#bd8a60");

        r(-7, -13, 14, 4, "#29282c");

        r(-4, -7, 2, 2, "#252525");
        r(3, -7, 2, 2, "#252525");

        ctx.restore();
    }

    // ========================================
    // DESENHAR AMBULANTES
    // ========================================

    function desenharAmbulante(e) {

        const x = OX + (e.px + .5) * TILE;
        const y = OY + (e.py + .5) * TILE;

        const cor = cores[e.tipo];

        const passo = Math.sin(
            saara.tempo * 19 + e.tipo
        ) * 2;

        ctx.save();
        ctx.translate(x, y);

        c(0, 8, 9, "#222c32");

        // Pernas.

        r(-6, 4, 5, 6 + passo, "#313c49");
        r(1, 4, 5, 6 - passo, "#313c49");

        // Camisa.

        r(-8, -3, 16, 10, cor);

        // Cabeca.

        r(-6, -12, 12, 11, "#bf906a");

        // Bone.

        r(-7, -14, 14, 5, cor);
        r(-8, -10, 17, 2, cor);

        // Olhos.

        r(-4, -6, 2, 2, "#24282c");
        r(3, -6, 2, 2, "#24282c");

        // Sacola de mercadorias.

        r(7, 0, 6, 9, "#dfbd80");
        r(8, -3, 4, 3, "#9d7847");

        ctx.restore();
    }

    // ========================================
    // TELA PRINCIPAL
    // ========================================

    function desenharSaara() {

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        r(0, 0, W, H, "#202d36");

        r(0, 0, W, 6, "#e4bb58");

        txt(
            "PERDIDO NO SAARA",
            W / 2, 27,
            23, "#f4d16c"
        );

        txt(
            `PTS ${saara.pontos}`,
            22, 52, 15,
            "#ffffff", "left"
        );

        txt(
            `R$ ${saara.moedas}`,
            245, 52, 15,
            "#f4d16c"
        );

        txt(
            `NIVEL ${saara.nivel}`,
            W / 2, 52,
            15, "#ffffff"
        );

        txt(
            `FALTAM ${saara.restantes}`,
            700, 52,
            15, "#ffffff"
        );

        txt(
            "VIDA 1",
            935, 52,
            15, "#ef7777", "right"
        );

        if (saara.mapa.length) {

            r(
                OX - 5,
                OY - 5,
                COLS * TILE + 10,
                ROWS * TILE + 10,
                "#c2a46b"
            );

            desenharMapa();

            saara.ambulantes.forEach(desenharAmbulante);

            desenharCria();
        }

        // Decoracao lateral.

        for (let i = 0; i < 7; i++) {

            const y = 95 + i * 60;

            r(9, y, 85, 35, cores[i % 4]);

            r(866, y, 85, 35, cores[(i + 2) % 4]);

            txt(
                lojas[i],
                51, y + 22,
                10, "#ffffff"
            );

            txt(
                lojas[(i + 3) % 7],
                908, y + 22,
                10, "#ffffff"
            );
        }

        if (
            saara.estado === "jogando" &&
            saara.espera > 0
        ) {

            r(250, 205, 460, 110, "#18262de8");

            txt(
                `LABIRINTO ${saara.nivel}`,
                W / 2, 247,
                28, "#f4d16c"
            );

            txt(
                `PREPARE-SE: ${Math.ceil(saara.espera)}`,
                W / 2, 286,
                19, "#ffffff"
            );
        }

        ctx.restore();
    }

    // ========================================
    // LOOP INDEPENDENTE
    // ========================================

    function loop(t) {

        if (
            !saara.ativo ||
            saara.estado !== "jogando"
        ) return;

        const dt = saara.ultimoTempo

            ? Math.min(
                .035,
                (t - saara.ultimoTempo) / 1000
            )

            : 0;

        saara.ultimoTempo = t;

        atualizar(dt);

        if (saara.estado === "jogando") {

            animacao = requestAnimationFrame(loop);
        }
    }

    // ========================================
    // ABRIR MINIGAME
    // ========================================

    function abrirSaara(manilha) {

        cancelAnimationFrame(animacao);

        saara.ativo = true;
        saara.estado = "inicio";

        saara.origem = manilha
            ? "aventura"
            : "arcade";

        saara.teste = modoTeste083;

        saara.recorde =
            obterRanking011("saara")[0]?.pontos || 0;

        saara.nivel = 1;
        saara.pontos = 0;
        saara.moedas = 0;
        saara.tempo = 0;
        saara.creditado = false;

        running = false;

        limparTeclas();

        novoNivel();

        if (manilha && !saara.teste) {

            descobrirArcade011("saara");
        }

        container.classList.add("saara019");

        menu.style.display = "flex";

        menu.innerHTML = `
            <div class="subtitle">
                MUNDO SECRETO 10
            </div>

            <h1 style="font-size:36px">
                PERDIDO<br>NO SAARA
            </h1>

            <p>
                Os ambulantes estao atras de voce!
            </p>

            <p>
                Pegue todas as moedas e descubra
                um novo labirinto.
            </p>

            <p style="color:#ffda42">
                RECORDE: ${saara.recorde} PTS
            </p>

            <p>❤️ UMA VIDA</p>

            <button onclick="iniciarSaara019()">
                PARTIU SAARA!
            </button>

            <button onclick="sairSaara019()">
                VOLTAR
            </button>

            <small>
                Setas ou WASD para movimentar
            </small>
        `;
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    window.iniciarSaara019 = function () {

        if (!saara.ativo) return;

        cancelAnimationFrame(animacao);

        saara.estado = "jogando";
        saara.nivel = 1;
        saara.pontos = 0;
        saara.moedas = 0;
        saara.tempo = 0;
        saara.creditado = false;
        saara.ultimoTempo = 0;

        novoNivel();

        menu.style.display = "none";

        limparTeclas();

        animacao = requestAnimationFrame(loop);
    };

    // ========================================
    // RECOMPENSAS
    // ========================================

    function liberarRecompensas() {

        const novas = [];

        if (saara.teste) return novas;

        if (
            saara.pontos >= 5000 &&
            !colecao086.roupas.includes(roupaCamelo)
        ) {

            colecao086.roupas.push(roupaCamelo);

            novas.push("Camelo Carioca");
        }

        if (
            saara.pontos >= 15000 &&
            !colecao086.roupas.includes(roupaRei)
        ) {

            colecao086.roupas.push(roupaRei);

            novas.push("Rei do Saara");
        }

        if (novas.length) {

            salvarColecao086();
        }

        return novas;
    }

    // ========================================
    // FIM DA PARTIDA
    // ========================================

    function terminarSaara() {

        if (saara.estado !== "jogando") return;

        saara.estado = "resultado";

        cancelAnimationFrame(animacao);

        limparTeclas();

        som("damage");

        const recordeAnterior = saara.recorde;

        const medalha =
            saara.pontos >= 15000 ? "🥇 OURO" :
            saara.pontos >= 5000 ? "🥈 PRATA" :
            "🥉 BRONZE";

        let novas = [];

        if (!saara.creditado && !saara.teste) {

            saara.creditado = true;

            if (saara.origem === "aventura") {

                coins += saara.moedas;

                updateHUD();

                salvarAventura083(true);

            } else {

                dadosArcade011.moedas += saara.moedas;
            }

            registrarRanking011("saara", {

                nome: perfil082.nome || "Cria",

                pontos: saara.pontos,

                moedas: saara.moedas,

                obstaculos: saara.nivel
            });

            novas = liberarRecompensas();

            salvarArcade011();
        }

        saara.recorde = Math.max(
            saara.recorde,
            saara.pontos
        );

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="subtitle">
                FIM DA CORRERIA
            </div>

            <h1 style="font-size:32px">
                TE PEGARAM!
            </h1>

            <h2 style="color:#ffda42">
                ${medalha}
            </h2>

            <p>PONTOS: ${saara.pontos}</p>

            <p>LABIRINTO ALCANCADO: ${saara.nivel}</p>

            <p>LABIRINTOS COMPLETOS: ${saara.nivel - 1}</p>

            <p style="color:#8ce3a3">
                MOEDAS: + R$ ${saara.moedas}
            </p>

            ${saara.pontos > recordeAnterior
                ? `<p style="color:#ffda42">
                    NOVO RECORDE!
                   </p>`
                : ""}

            ${novas.map(nome => `
                <p style="color:#8ce3a3">
                    ROUPA LIBERADA: ${nome}
                </p>
            `).join("")}

            ${saara.teste
                ? "<small>MODO TESTE - SEM SALVAMENTO</small>"
                : ""}

            ${saara.origem === "arcade"
                ? `<button onclick="iniciarSaara019()">
                    JOGAR NOVAMENTE
                   </button>`
                : ""}

            <button onclick="sairSaara019()">

                ${saara.origem === "arcade"
                    ? "VOLTAR AO ARCADE"
                    : "VOLTAR A AVENTURA"}

            </button>
        `;
    }

    // ========================================
    // SAIR DO MINIGAME
    // ========================================

    window.sairSaara019 = function () {

        if (!saara.ativo) return;

        cancelAnimationFrame(animacao);

        const origem = saara.origem;

        saara.ativo = false;
        saara.estado = "inicio";

        container.classList.remove("saara019");

        limparTeclas();

        if (origem === "arcade") {

            running = false;

            abrirArcade011();

        } else {

            voltarSegredo011();
        }
    };

    // ========================================
    // CONTROLES
    // ========================================

    window.addEventListener("keydown", e => {

        if (!saara.ativo) return;

        const d = teclas[e.key];

        if (d && saara.estado === "jogando") {

            e.preventDefault();

            saara.direcao = d;
        }

        if (e.key === "Escape") {

            e.preventDefault();

            sairSaara019();
        }

    });

    // Controles para celular.

    const controles = document.createElement("div");

    controles.id = "controlesSaara019";

    controles.innerHTML = `
        <button data-dir="ArrowUp">▲</button>
        <div>
            <button data-dir="ArrowLeft">◀</button>
            <button data-dir="ArrowDown">▼</button>
            <button data-dir="ArrowRight">▶</button>
        </div>
    `;

    container.appendChild(controles);

    controles.querySelectorAll("button").forEach(b => {

        b.addEventListener("pointerdown", e => {

            e.preventDefault();

            if (saara.estado === "jogando") {

                saara.direcao = teclas[b.dataset.dir];
            }
        });
    });

    // ========================================
    // INTEGRACAO COM O DESENHO PRINCIPAL
    // ========================================

    const drawAnterior = draw;

    draw = function (...args) {

        if (saara.ativo) {

            desenharSaara();

            return;
        }

        return drawAnterior(...args);
    };

    // ========================================
    // INTEGRACAO COM AS ENTRADAS SECRETAS
    // ========================================

    const festivalAnterior = abrirFestival011;

    abrirFestival011 = function (manilha) {

        if (
            Number(manilha?.fase) === 10 ||
            manilha?.tema === "saara019"
        ) {

            abrirSaara(manilha);

            return;
        }

        return festivalAnterior(manilha);
    };

    // ========================================
    // INTEGRACAO COM O MENU ARCADE
    // ========================================

    const jogarAnterior = jogarArcade011;

    jogarArcade011 = function (id) {

        if (id !== "saara") {

            return jogarAnterior(id);
        }

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirSaara(null);
    };

    // ========================================
    // RANKING
    // ========================================

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id) {

        rankingAnterior(id);

        if (id === "saara") {

            menu.querySelectorAll("th").forEach(th => {

                if (th.textContent.trim() === "PASSAGENS") {

                    th.textContent = "NIVEL";
                }
            });
        }
    };

    // ========================================
    // ESTILO
    // ========================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        #controlesSaara019 {
            display: none;
        }

        .saara019 #hud,
        .saara019 #message,
        .saara019 #controls {
            display: none !important;
        }

        .saara019 #game {
            filter: none !important;
        }

        .saara019 #menu {
            overflow-y: auto;
        }

        .saara019 #menu p {
            margin: 5px 0;
        }

        .saara019 #menu button {
            margin-top: 6px;
        }

        @media (pointer: coarse) {

            .saara019 #controlesSaara019 {
                display: flex;
                flex-direction: column;
                align-items: center;
                position: absolute;
                bottom: 5px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 20;
                gap: 3px;
                touch-action: none;
            }

            #controlesSaara019 button {
                width: 45px;
                height: 40px;
                padding: 3px;
                min-width: 0;
                background: #263b46bb;
                color: white;
                border: 1px solid #ffffff88;
            }
        }
    `;

    document.head.appendChild(estilo);

    console.log(
        "SUPER CRIA 0.19.2 - PERDIDO NO SAARA OK!"
    );

})();
