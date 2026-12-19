
// ============================================
// SUPER CRIA 0.15.3.1
// FEIRA NINJA - OXENTE, NAO CORTA ISSO!
// ============================================

(function () {

    const menu = document.getElementById("menu");
    const container = document.getElementById("game-container");

    const frutas = [
        { tipo: "caju", emoji: "🍎", pontos: 10, cor: "#ef6740", r: 25 },
        { tipo: "manga", emoji: "🥭", pontos: 15, cor: "#ffc342", r: 29 },
        { tipo: "coco", emoji: "🥥", pontos: 20, cor: "#a4784a", r: 28 },
        { tipo: "abacaxi", emoji: "🍍", pontos: 25, cor: "#e4bd42", r: 30 },
        { tipo: "melancia", emoji: "🍉", pontos: 30, cor: "#64aa50", r: 36 },
        { tipo: "dourado", emoji: "🌟", pontos: 100, cor: "#ffdc42", r: 27 }
    ];

    const obstaculos = [
        {
            tipo: "chapeu",
            emoji: "🤠",
            r: 31,
            frase: "O CABRA, RESPEITA MEU CHAPEU!"
        },
        {
            tipo: "barril",
            emoji: "🛢️",
            r: 30,
            frase: "AI TU QUEBROU A FEIRA!"
        },
        {
            tipo: "sanfona",
            emoji: "🪗",
            r: 32,
            frase: "ACABOU O FORRO, CRIATURA!"
        },
        {
            tipo: "mandacaru",
            emoji: "🌵",
            r: 30,
            frase: "OXENTE! LOGO NO MANDACARU?"
        }
    ];

    const especiais = [
        {
            tipo: "tempo",
            emoji: "🥥",
            cor: "#65dfff",
            r: 28
        },
        {
            tipo: "dobro",
            emoji: "🍉",
            cor: "#ffdc42",
            r: 33
        },
        {
            tipo: "escudo",
            emoji: "❤️",
            cor: "#ff8099",
            r: 26
        }
    ];

    const f = {
        ativo: false,
        estado: "inicio",
        origem: "aventura",
        teste: false,
        pontos: 0,
        moedas: 0,
        cortes: 0,
        combo: 0,
        maiorCombo: 0,
        ultimoCorte: -100,
        tempo: 0,
        nivel: 1,
        proximo: 0,
        lento: 0,
        dobro: 0,
        escudo: false,
        objetos: [],
        particulas: [],
        avisos: [],
        rastro: [],
        recorde: 0,
        creditado: false,
        ultimoTempo: 0
    };

    let animacao = 0;
    let ponteiro = null;
    let cursorAnterior = "";
    let toqueAnterior = "";

    const aleatorio = (a, b) =>
        a + Math.random() * (b - a);

    const escolher = lista =>
        lista[Math.floor(Math.random() * lista.length)];

    // ========================================
    // REGISTRO NO ARCADE
    // ========================================

    if (!jogosArcade011.some(j => j.id === "feira")) {

        jogosArcade011.push({
            id: "feira",
            nome: "Feira Ninja",
            icone: "🍉",
            fase: 7
        });
    }

    // ========================================
    // RECOMPENSA FORROZEIRO
    // ========================================

    let roupaForrozeiro = roupas082.findIndex(
        r => r.nome === "Forrozeiro"
    );

    if (roupaForrozeiro < 0) {

        roupaForrozeiro = roupas082.length;

        roupas082.push({
            nome: "Forrozeiro",
            principal: "#a8753d",
            secundaria: "#eac47b",
            estilo: "gola",
            forrozeiro015: true
        });
    }

    function liberarForrozeiro() {

        if (f.teste || f.pontos < 1500) {
            return false;
        }

        if (colecao086.roupas.includes(roupaForrozeiro)) {
            return false;
        }

        colecao086.roupas.push(roupaForrozeiro);
        salvarColecao086();

        return true;
    }

    const desenharCriaAnterior = desenharCria082;

    desenharCria082 = function (g, ...args) {

        desenharCriaAnterior(g, ...args);

        if (perfil082.roupa !== roupaForrozeiro) return;

        g.save();

        g.fillStyle = "#694425";
        g.fillRect(-26, -72, 52, 7);

        g.fillStyle = "#b68a50";
        g.fillRect(-18, -84, 36, 15);

        g.fillStyle = "#eac47b";
        g.fillRect(-17, -74, 34, 4);

        for (let i = -12; i <= 12; i += 8) {

            g.fillStyle = "#fff0bc";
            g.fillRect(i, -79, 3, 3);
        }

        g.restore();
    };

    // ========================================
    // FUNCOES GRAFICAS
    // ========================================

    function bloco(x, y, w, h, cor) {

        ctx.fillStyle = cor;
        ctx.fillRect(x, y, w, h);
    }

    function bola(x, y, r, cor) {

        ctx.fillStyle = cor;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    function elipse(x, y, rx, ry, cor) {

        ctx.fillStyle = cor;
        ctx.beginPath();

        ctx.ellipse(
            x, y, rx, ry,
            0, 0, Math.PI * 2
        );

        ctx.fill();
    }

    function escrever(txt, x, y, tamanho, cor, alinhamento = "left") {

        ctx.font = `bold ${tamanho}px monospace`;
        ctx.fillStyle = cor;
        ctx.textAlign = alinhamento;
        ctx.fillText(txt, x, y);
    }

    // ========================================
    // ABERTURA
    // ========================================

    function abrirFeira(manilha) {

        cancelAnimationFrame(animacao);

        f.ativo = true;
        f.estado = "inicio";
        f.origem = manilha ? "aventura" : "arcade";
        f.teste = !!modoTeste083;

        f.recorde =
            obterRanking011("feira")[0]?.pontos || 0;

        running = false;

        cursorAnterior = canvas.style.cursor;
        toqueAnterior = canvas.style.touchAction;

        Object.keys(keys).forEach(k => keys[k] = false);

        container.classList.add("feiraNinja015");

        const descoberta = manilha && !f.teste
            ? descobrirArcade011("feira")
            : false;

        menu.style.display = "flex";

        menu.innerHTML = `
            <div class="subtitle">
                SUPER CRIA - MUNDO SECRETO 07
            </div>

            <div style="font-size:55px">
                🍉🥭🍍
            </div>

            <h1 style="color:#ffda42">
                FEIRA NINJA
            </h1>

            <p>OXENTE, NAO CORTA ISSO!</p>

            <p>
                Deslize o mouse ou o dedo
                sobre as frutas.
            </p>

            <p style="color:#ff9292">
                Evite os itens com contorno vermelho!
            </p>

            <p style="color:#ffda42">
                Itens brilhantes concedem poderes!
            </p>

            <p>
                ❤️ 1 VIDA | RECORDE: ${f.recorde}
            </p>

            ${descoberta ? `
                <p style="color:#8ce3a3">
                    NOVO ARCADE DESBLOQUEADO!
                </p>
            ` : ""}

            <button id="iniciarFeira015">
                PARTIU FEIRA!
            </button>

            <button id="sairFeira015">
                VOLTAR
            </button>
        `;

        document.getElementById(
            "iniciarFeira015"
        ).onclick = iniciarFeira;

        document.getElementById(
            "sairFeira015"
        ).onclick = sairFeira;
    }

    // ========================================
    // INICIAR PARTIDA
    // ========================================

    function iniciarFeira() {

        cancelAnimationFrame(animacao);

        Object.assign(f, {
            estado: "jogando",
            pontos: 0,
            moedas: 0,
            cortes: 0,
            combo: 0,
            maiorCombo: 0,
            ultimoCorte: -100,
            tempo: 0,
            nivel: 1,
            proximo: .8,
            lento: 0,
            dobro: 0,
            escudo: false,
            objetos: [],
            particulas: [],
            avisos: [],
            rastro: [],
            creditado: false,
            ultimoTempo: performance.now()
        });

        ponteiro = null;

        menu.innerHTML = "";
        menu.style.display = "none";

        canvas.style.touchAction = "none";
        canvas.style.cursor = "crosshair";

        animacao = requestAnimationFrame(loopFeira);
    }

    // ========================================
    // LANCAMENTO DOS OBJETOS
    // ========================================

    function lancar(config, categoria, x) {

        x = x ?? aleatorio(100, W - 100);

        f.objetos.push({
            ...config,
            categoria,
            x,
            y: H + 45,
            vx: (W / 2 - x) * .38 +
                aleatorio(-45, 45),
            vy: -aleatorio(720, 830) -
                Math.min(70, f.nivel * 5),
            angulo: aleatorio(-.5, .5),
            giro: aleatorio(-2.5, 2.5),
            cortado: false
        });
    }

    function lancarGrupo() {

        const quantidade = Math.min(
            5,
            1 + Math.floor(f.nivel / 2)
        );

        const posicoes = Array.from(
            { length: 7 },
            (_, i) => 100 + i * (W - 200) / 6
        );

        for (let i = posicoes.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [posicoes[i], posicoes[j]] =
                [posicoes[j], posicoes[i]];
        }

        for (let i = 0; i < quantidade; i++) {

            const fruta = Math.random() < .035
                ? frutas[5]
                : escolher(frutas.slice(0, 5));

            lancar(fruta, "fruta", posicoes.pop());
        }

        // Obstaculos a partir do nivel 3.

        if (f.nivel >= 3) {

            const disponiveis = f.nivel < 5
                ? obstaculos.slice(0, 2)
                : obstaculos;

            const chance = Math.min(
                .85,
                .18 + f.nivel * .065
            );

            if (Math.random() < chance) {

                lancar(
                    escolher(disponiveis),
                    "obstaculo",
                    posicoes.pop()
                );
            }

            if (
                f.nivel >= 10 &&
                posicoes.length &&
                Math.random() < .35
            ) {

                lancar(
                    escolher(obstaculos),
                    "obstaculo",
                    posicoes.pop()
                );
            }
        }

        // Poderes raros.

        if (
            f.nivel >= 2 &&
            posicoes.length &&
            Math.random() < .09
        ) {

            lancar(
                escolher(especiais),
                "especial",
                posicoes.pop()
            );
        }
    }

    // ========================================
    // PARTICULAS
    // ========================================

    function explodir(o, cor) {

        for (let i = 0; i < 22; i++) {

            f.particulas.push({
                x: o.x,
                y: o.y,
                vx: aleatorio(-260, 260),
                vy: aleatorio(-230, 80),
                vida: aleatorio(.3, .8),
                cor: cor || o.cor || "#ffffff",
                tamanho: aleatorio(3, 8)
            });
        }
    }

    function aviso(texto, x, y, cor) {

        f.avisos.push({
            texto,
            x,
            y,
            cor,
            vida: 1.1
        });
    }

    // ========================================
    // PROTECAO CONTRA UM ERRO
    // ========================================

    function cometerErro(motivo, o) {

        if (f.escudo) {

            f.escudo = false;
            f.combo = 0;

            if (o) {

                o.cortado = true;

                explodir(o, "#ff8ca8");
            }

            aviso(
                "PROTECAO UTILIZADA!",
                W / 2,
                H / 2,
                "#ff9ab7"
            );

            criaSound("power");

            return;
        }

        terminarFeira(motivo);
    }

    // ========================================
    // CORTAR OBJETOS
    // ========================================

    function cortar(o) {

        if (o.cortado || f.estado !== "jogando") {
            return;
        }

        if (o.categoria === "obstaculo") {

            cometerErro(o.frase, o);
            return;
        }

        o.cortado = true;

        if (o.categoria === "especial") {

            switch (o.tipo) {

                case "tempo":

                    f.lento = 5;

                    aviso(
                        "TEMPO CONGELADO!",
                        W / 2, 150,
                        "#86eaff"
                    );

                    break;

                case "dobro":

                    f.dobro = 10;

                    aviso(
                        "PONTOS EM DOBRO!",
                        W / 2, 150,
                        "#ffda42"
                    );

                    break;

                case "escudo":

                    f.escudo = true;

                    aviso(
                        "PROTECAO ATIVADA!",
                        W / 2, 150,
                        "#ff9ab7"
                    );

                    break;
            }

            explodir(o);
            criaSound("power");

            return;
        }

        f.cortes++;

        f.combo = f.tempo - f.ultimoCorte < .45
            ? f.combo + 1
            : 1;

        f.ultimoCorte = f.tempo;

        f.maiorCombo = Math.max(
            f.maiorCombo,
            f.combo
        );

        let pontos = o.pontos;

        if (f.combo >= 3) {

            pontos += f.combo * 5;

            aviso(
                "COMBO X" + f.combo,
                o.x,
                o.y - 35,
                "#ffda42"
            );
        }

        if (f.dobro > 0) {
            pontos *= 2;
        }

        f.pontos += pontos;
        f.moedas = Math.floor(f.pontos / 50);

        explodir(o);

        aviso(
            "+" + pontos,
            o.x,
            o.y,
            "#ffffff"
        );

        criaSound("coin");
    }

    // ========================================
    // CONTROLES
    // ========================================

    function posicao(e) {

        const r = canvas.getBoundingClientRect();

        return {
            x: (e.clientX - r.left) * W / r.width,
            y: (e.clientY - r.top) * H / r.height
        };
    }

    function distanciaSegmento(p, a, b) {

        const dx = b.x - a.x;
        const dy = b.y - a.y;

        const l = dx * dx + dy * dy;

        const t = l
            ? Math.max(0, Math.min(1,
                ((p.x - a.x) * dx +
                 (p.y - a.y) * dy) / l
            ))
            : 0;

        return Math.hypot(
            p.x - a.x - dx * t,
            p.y - a.y - dy * t
        );
    }

    function movimentar(e) {

        if (!f.ativo || f.estado !== "jogando") return;

        if (e.pointerType === "touch") {
            e.preventDefault();
        }

        const atual = posicao(e);

        f.rastro.push({
            ...atual,
            vida: .16
        });

        if (ponteiro) {

            const distancia = Math.hypot(
                atual.x - ponteiro.x,
                atual.y - ponteiro.y
            );

            if (distancia > 2) {

                for (const o of f.objetos) {

                    if (o.cortado) continue;

                    if (
                        distanciaSegmento(
                            o,
                            ponteiro,
                            atual
                        ) < o.r
                    ) {

                        cortar(o);

                        if (f.estado !== "jogando") {
                            break;
                        }
                    }
                }
            }
        }

        ponteiro = atual;
    }

    canvas.addEventListener("pointerdown", e => {

        if (!f.ativo || f.estado !== "jogando") return;

        ponteiro = posicao(e);

        try {

            canvas.setPointerCapture(e.pointerId);

        } catch (erro) {}
    });

    canvas.addEventListener(
        "pointermove",
        movimentar,
        { passive: false }
    );

    ["pointerup", "pointerleave", "pointercancel"]
        .forEach(evento => {

            canvas.addEventListener(evento, () => {
                ponteiro = null;
            });
        });

    // ========================================
    // ATUALIZACAO
    // ========================================

    function atualizarFeira(dt) {

        f.tempo += dt;

        f.lento = Math.max(0, f.lento - dt);
        f.dobro = Math.max(0, f.dobro - dt);

        f.nivel = 1 + Math.floor(f.cortes / 12);

        if (f.tempo - f.ultimoCorte > .45) {
            f.combo = 0;
        }

        const velocidadeTempo =
            f.lento > 0 ? .45 : 1;

        const passo = dt * velocidadeTempo;

        f.proximo -= passo;

        if (f.proximo <= 0) {

            lancarGrupo();

            f.proximo = Math.max(
                .65,
                1.7 - f.nivel * .075
            );
        }

        for (const o of f.objetos) {

            if (o.cortado) continue;

            o.x += o.vx * passo;
            o.y += o.vy * passo;

            o.vy += 850 * passo;
            o.angulo += o.giro * passo;

            if (o.y > H + 70 && o.vy > 0) {

                if (o.categoria === "fruta") {

                    cometerErro(
                        "OXENTE! UMA FRUTA CAIU!",
                        o
                    );

                    if (f.estado !== "jogando") {
                        return;
                    }
                }

                o.cortado = true;
            }
        }

        f.objetos = f.objetos.filter(o => !o.cortado);

        f.particulas.forEach(p => {

            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 450 * dt;
            p.vida -= dt;
        });

        f.particulas = f.particulas.filter(p => p.vida > 0);

        f.avisos.forEach(a => {

            a.vida -= dt;
            a.y -= 40 * dt;
        });

        f.avisos = f.avisos.filter(a => a.vida > 0);

        f.rastro.forEach(p => p.vida -= dt);

        f.rastro = f.rastro.filter(p => p.vida > 0);
    }

    // ========================================
    // CENARIO
    // ========================================

    function fundoFeira() {

        const fundo = ctx.createLinearGradient(0, 0, 0, H);

        fundo.addColorStop(0, "#79533b");
        fundo.addColorStop(1, "#30241e");

        ctx.fillStyle = fundo;
        ctx.fillRect(0, 0, W, H);

        // Parede de madeira.

        for (let x = 0; x < W; x += 80) {

            bloco(x, 0, 3, H, "#36261d");
            bloco(x + 4, 0, 2, H, "#99704a");
        }

        // Toldo.

        for (let x = 0; x < W; x += 60) {

            bloco(
                x, 0, 60, 83,
                x % 120 ? "#ead4a7" : "#b84d3a"
            );
        }

        // Bandeirinhas.

        const cores = [
            "#df5b46",
            "#f1ca49",
            "#5aa577",
            "#569cc8"
        ];

        for (let i = 0; i < 25; i++) {

            const x = i * 42;
            const y = 95 + Math.sin(i / 3) * 14;

            ctx.fillStyle = cores[i % 4];

            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + 30, y);
            ctx.lineTo(x + 30, y + 30);
            ctx.lineTo(x + 15, y + 20);
            ctx.lineTo(x, y + 30);
            ctx.closePath();
            ctx.fill();
        }

        // Placa ao fundo.

        bloco(W / 2 - 170, 165, 340, 65, "#483323");
        bloco(W / 2 - 165, 170, 330, 55, "#88613e");

        escrever(
            "FEIRA DE SAO CRISTOVAO",
            W / 2, 203,
            20, "#d7b98b", "center"
        );

        // Balcao.

        bloco(0, H - 28, W, 28, "#8e5b35");
        bloco(0, H - 28, W, 5, "#c49b65");
    }

    // ========================================
    // DESENHO DAS FRUTAS
    // ========================================

    function desenharFruta(o) {

        const r = o.r;

        if (o.tipo === "melancia" || o.tipo === "dobro") {

            const ouro = o.tipo === "dobro";

            bola(0, 0, r, ouro ? "#c38a24" : "#254d35");

            bola(
                0, 0, r - 3,
                ouro ? "#ffdb42" : "#76a84e"
            );

            ctx.save();

            ctx.beginPath();
            ctx.arc(0, 0, r - 3, 0, Math.PI * 2);
            ctx.clip();

            for (let i = -2; i <= 2; i++) {

                ctx.strokeStyle = ouro
                    ? "#c79b25"
                    : "#326d3e";

                ctx.lineWidth = 6;

                ctx.beginPath();
                ctx.moveTo(i * 13, -r);

                ctx.quadraticCurveTo(
                    i * 13 + 12, 0,
                    i * 13, r
                );

                ctx.stroke();
            }

            ctx.restore();

        } else if (o.tipo === "coco" || o.tipo === "tempo") {

            const azul = o.tipo === "tempo";

            bola(0, 0, r, azul ? "#1d679c" : "#573a26");

            bola(
                0, 0, r - 3,
                azul ? "#5ad9ff" : "#9d7046"
            );

            for (let i = 0; i < 3; i++) {

                bola(
                    -8 + i * 8,
                    -9 + i % 2 * 7,
                    3,
                    azul ? "#205b86" : "#3b2a20"
                );
            }

        } else if (o.tipo === "abacaxi") {

            elipse(0, 4, r * .7, r, "#805c25");
            elipse(0, 4, r * .6, r - 4, "#e0ae3b");

            for (let y = -15; y < 25; y += 10) {

                for (let x = -12; x < 15; x += 10) {

                    bloco(x, y, 5, 5, "#b07c29");
                }
            }

            for (let i = -2; i <= 2; i++) {

                ctx.fillStyle = "#44894b";

                ctx.beginPath();
                ctx.moveTo(-5, -20);
                ctx.lineTo(i * 10, -45);
                ctx.lineTo(7, -20);
                ctx.fill();
            }

        } else if (o.tipo === "manga") {

            elipse(0, 0, r * .75, r, "#b66b25");
            elipse(0, 0, r * .68, r - 3, "#f1b83e");
            elipse(-8, -8, 8, 13, "#f7d76b");

            bloco(-2, -r - 4, 5, 8, "#77532b");

        } else if (o.tipo === "escudo") {

            bola(-10, -7, 14, "#ff577f");
            bola(10, -7, 14, "#ff577f");

            ctx.fillStyle = "#ff577f";

            ctx.beginPath();
            ctx.moveTo(-24, -4);
            ctx.lineTo(24, -4);
            ctx.lineTo(0, 25);
            ctx.fill();

        } else {

            const ouro = o.tipo === "dourado";

            elipse(
                0, 0, r * .85, r,
                ouro ? "#ffcf36" : "#e75d35"
            );

            elipse(
                -7, -8, 7, 10,
                ouro ? "#fff3a0" : "#ffad54"
            );

            elipse(0, r + 3, 10, 7, "#706d51");

            bloco(-2, -r - 4, 5, 7, "#528c48");
        }
    }

    // ========================================
    // OBSTACULOS NORDESTINOS
    // ========================================

    function desenharObstaculo(o) {

        switch (o.tipo) {

            case "chapeu":

                elipse(0, 12, 36, 10, "#694322");
                elipse(0, 8, 34, 8, "#bc8c4c");

                bloco(-22, -20, 44, 30, "#8d5b2e");
                bloco(-19, -18, 38, 25, "#c69a59");
                bloco(-20, 1, 40, 7, "#f0cb82");

                for (let x = -14; x <= 14; x += 14) {

                    escrever(
                        "✦", x, -5,
                        14, "#ffe7a5", "center"
                    );
                }

                break;

            case "barril":

                elipse(0, 0, 25, 31, "#67432b");
                elipse(0, 0, 21, 29, "#b57b44");

                for (let x = -16; x < 20; x += 9) {

                    bloco(x, -23, 2, 46, "#80502d");
                }

                bloco(-25, -17, 50, 6, "#555b60");
                bloco(-25, 13, 50, 6, "#555b60");

                elipse(0, -26, 20, 6, "#d6a56a");

                break;

            case "sanfona":

                bloco(-34, -22, 68, 44, "#55312a");
                bloco(-30, -19, 60, 38, "#bc493d");

                for (let x = -12; x <= 12; x += 6) {

                    bloco(x, -19, 3, 38, "#5d3333");
                    bloco(x + 3, -19, 2, 38, "#e3a27d");
                }

                bloco(-30, -19, 16, 38, "#e6d6b6");

                for (let y = -15; y < 18; y += 6) {

                    bloco(-29, y, 14, 2, "#443d35");
                }

                for (let y = -12; y <= 12; y += 8) {

                    bola(24, y, 2, "#f8dfab");
                }

                break;

            case "mandacaru":

                bloco(-8, -31, 16, 60, "#245d39");
                bloco(-5, -29, 10, 55, "#5fa45c");

                bloco(-26, -16, 10, 26, "#4a8d4d");
                bloco(-24, 1, 20, 9, "#4a8d4d");

                bloco(17, -23, 10, 31, "#4a8d4d");
                bloco(5, -1, 20, 9, "#4a8d4d");

                for (let y = -23; y < 26; y += 10) {

                    bloco(-10, y, 3, 2, "#e2d6a4");
                    bloco(8, y + 4, 3, 2, "#e2d6a4");
                }

                break;
        }
    }

    // ========================================
    // DESENHO DOS OBJETOS
    // ========================================

    function desenharObjeto(o) {

        ctx.save();

        ctx.translate(o.x, o.y);

        // Vermelho = perigo.
        // Dourado = poder.

        if (o.categoria === "obstaculo") {

            ctx.shadowColor = "#ff3636";
            ctx.shadowBlur = 15;

            ctx.strokeStyle = "#ff5959";
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.arc(0, 0, o.r + 8, 0, Math.PI * 2);
            ctx.stroke();

        } else if (
            o.categoria === "especial" ||
            o.tipo === "dourado"
        ) {

            ctx.shadowColor = o.cor || "#ffda42";
            ctx.shadowBlur = 22;

            ctx.strokeStyle = "#ffdf65";
            ctx.lineWidth = 3;

            ctx.beginPath();
            ctx.arc(0, 0, o.r + 8, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.shadowBlur = 0;

        ctx.rotate(o.angulo);

        if (o.categoria === "obstaculo") {

            desenharObstaculo(o);

        } else {

            desenharFruta(o);
        }

        ctx.restore();
    }

    // ========================================
    // HUD
    // ========================================

    function desenharHUD() {

        bloco(0, 0, W, 64, "#211b18f5");

        escrever(f.pontos + " PTS", 20, 38, 23, "#ffda42");

        escrever(
            "FRUTAS: " + f.cortes,
            220, 37, 16, "#ffffff"
        );

        escrever(
            "NIVEL: " + f.nivel,
            410, 37, 16, "#ffffff"
        );

        escrever(
            "R$ " + f.moedas,
            590, 37, 16, "#ffda42"
        );

        escrever(
            "VIDA: 1",
            W - 115, 37, 16, "#ff9292"
        );

        let x = 15;

        if (f.lento > 0) {

            bloco(x, 70, 160, 30, "#174c70");

            escrever(
                "TEMPO: " + Math.ceil(f.lento) + "s",
                x + 8, 90, 14, "#a4ecff"
            );

            x += 170;
        }

        if (f.dobro > 0) {

            bloco(x, 70, 160, 30, "#795a20");

            escrever(
                "X2: " + Math.ceil(f.dobro) + "s",
                x + 8, 90, 14, "#ffdf65"
            );

            x += 170;
        }

        if (f.escudo) {

            bloco(x, 70, 180, 30, "#79384e");

            escrever(
                "PROTECAO ATIVA",
                x + 8, 90, 14, "#ffb0c6"
            );
        }

        if (f.combo >= 3) {

            escrever(
                "COMBO X" + f.combo,
                W - 20, H - 45,
                24, "#ffda42", "right"
            );
        }
    }

    // ========================================
    // DESENHO GERAL
    // ========================================

    function desenharFeira() {

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        fundoFeira();

        f.objetos.forEach(o => {

            if (!o.cortado) {
                desenharObjeto(o);
            }
        });

        f.particulas.forEach(p => {

            ctx.globalAlpha = Math.min(1, p.vida * 2);

            bloco(
                p.x, p.y,
                p.tamanho, p.tamanho,
                p.cor
            );
        });

        ctx.globalAlpha = 1;

        // Rastro luminoso.

        ctx.lineCap = "round";

        for (let i = 1; i < f.rastro.length; i++) {

            const a = f.rastro[i - 1];
            const b = f.rastro[i];

            ctx.globalAlpha = Math.max(0, b.vida / .16);

            ctx.strokeStyle = "#75dfff";
            ctx.lineWidth = 10;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 3;
            ctx.stroke();
        }

        ctx.globalAlpha = 1;

        f.avisos.forEach(a => {

            ctx.globalAlpha = Math.min(1, a.vida);

            escrever(
                a.texto, a.x, a.y,
                22, a.cor, "center"
            );
        });

        ctx.globalAlpha = 1;

        if (f.lento > 0) {

            bloco(0, 0, W, H, "#65caff22");
        }

        if (f.dobro > 0) {

            ctx.strokeStyle = "#ffda4266";
            ctx.lineWidth = 8;
            ctx.strokeRect(4, 4, W - 8, H - 8);
        }

        desenharHUD();

        ctx.restore();
    }

    // ========================================
    // LOOP INDEPENDENTE
    // ========================================

    function loopFeira(agora) {

        if (!f.ativo || f.estado !== "jogando") return;

        const dt = Math.max(
            0,
            Math.min(.035, (agora - f.ultimoTempo) / 1000)
        );

        f.ultimoTempo = agora;

        atualizarFeira(dt);

        if (f.estado !== "jogando") return;

        desenharFeira();

        animacao = requestAnimationFrame(loopFeira);
    }

    const drawAnterior = draw;

    draw = function (...args) {

        if (f.ativo) {

            if (f.estado === "jogando") {

                desenharFeira();
            }

            return;
        }

        return drawAnterior(...args);
    };

    // ========================================
    // RESULTADOS
    // ========================================

    function terminarFeira(motivo) {

        if (f.estado !== "jogando") return;

        f.estado = "resultado";

        cancelAnimationFrame(animacao);

        criaSound("damage");

        const novoRecorde = f.pontos > f.recorde;

        let recompensa = false;

        if (!f.creditado && !f.teste) {

            f.creditado = true;

            if (f.origem === "aventura") {

                coins += f.moedas;
                updateHUD();

            } else {

                dadosArcade011.moedas += f.moedas;
            }

            registrarRanking011("feira", {
                nome: perfil082.nome || "Cria",
                pontos: f.pontos,
                moedas: f.moedas,
                obstaculos: f.cortes
            });

            recompensa = liberarForrozeiro();

            salvarArcade011();
        }

        f.recorde = Math.max(f.recorde, f.pontos);

        const medalha =
            f.pontos >= 1500 ? "🥇 OURO" :
            f.pontos >= 750 ? "🥈 PRATA" :
            "🥉 BRONZE";

        menu.style.display = "flex";

        menu.innerHTML = `

            <div class="subtitle">
                FEIRA NINJA
            </div>

            <h1 style="color:#ffda42">
                OXENTE!
            </h1>

            <p style="color:#ff9292">
                ${motivo}
            </p>

            <div style="
                font-size:44px;
                color:#ffda42;
                font-weight:bold
            ">
                ${f.pontos} PTS
            </div>

            <h2>${medalha}</h2>

            <p>
                Frutas cortadas: ${f.cortes}
            </p>

            <p>
                Maior combo: X${f.maiorCombo}
            </p>

            <p>
                Nivel alcancado: ${f.nivel}
            </p>

            <p style="color:#8ce3a3">
                ${f.teste ? "Moedas de teste:" : "Moedas conquistadas:"}
                R$ ${f.moedas}
            </p>

            <p style="color:#ffda42">
                ${novoRecorde
                    ? "NOVO RECORDE DA PARTIDA!"
                    : "RECORDE: " + f.recorde}
            </p>

            ${recompensa ? `
                <div style="
                    background:#79552e;
                    border:2px solid #ffda42;
                    padding:12px;
                    border-radius:8px
                ">
                    🏆 NOVA ROUPA DESBLOQUEADA!
                    <h3>FORROZEIRO</h3>
                </div>
            ` : ""}

            <small>
                ${f.teste
                    ? "MODO TESTE - SEM SALVAMENTO"
                    : "PONTUACAO REGISTRADA"}
            </small>

            ${f.origem === "arcade" ? `
                <button id="repetirFeira015">
                    JOGAR NOVAMENTE
                </button>
            ` : ""}

            <button id="voltarFeira015">
                ${f.origem === "arcade"
                    ? "VOLTAR AO ARCADE"
                    : "VOLTAR A AVENTURA"}
            </button>
        `;

        const repetir = document.getElementById(
            "repetirFeira015"
        );

        if (repetir) {
            repetir.onclick = iniciarFeira;
        }

        document.getElementById(
            "voltarFeira015"
        ).onclick = sairFeira;
    }

    // ========================================
    // SAIDA
    // ========================================

    function sairFeira() {

        cancelAnimationFrame(animacao);

        f.ativo = false;
        f.estado = "inicio";

        ponteiro = null;

        canvas.style.cursor = cursorAnterior;
        canvas.style.touchAction = toqueAnterior;

        container.classList.remove("feiraNinja015");

        Object.keys(keys).forEach(k => keys[k] = false);

        if (f.origem === "arcade") {

            running = false;
            abrirArcade011();

        } else {

            menu.innerHTML = "";
            menu.style.display = "none";

            voltarSegredo011();
        }
    }

    // ========================================
    // INTEGRACAO COM A FRUTARIA
    // ========================================

    const abrirAnterior = abrirFestival011;

    abrirFestival011 = function (manilha) {

        if (
            manilha &&
            (
                manilha.fase === 7 ||
                faseFeira015
            )
        ) {

            abrirFeira(manilha);
            return;
        }

        return abrirAnterior(manilha);
    };

    // ========================================
    // INTEGRACAO COM O ARCADE
    // ========================================

    const jogarAnterior = jogarArcade011;

    jogarArcade011 = function (id) {

        if (id !== "feira") {

            return jogarAnterior(id);
        }

        if (!arcadeLiberado011(id)) return;

        modoTeste083 = false;

        abrirFeira(null);
    };

    // ========================================
    // RANKING
    // ========================================

    const rankingAnterior = abrirRanking011;

    abrirRanking011 = function (id) {

        rankingAnterior(id);

        if (id !== "feira") return;

        menu.querySelectorAll("th").forEach(th => {

            if (th.textContent.trim() === "PASSAGENS") {

                th.textContent = "FRUTAS";
            }
        });
    };

    // ========================================
    // MEDALHAS NO MENU ARCADE
    // ========================================

    const arcadeAnterior = abrirArcade011;

    abrirArcade011 = function (...args) {

        arcadeAnterior(...args);

        menu.querySelectorAll(".cartaoArcade011")
            .forEach(cartao => {

                const titulo = cartao.querySelector("h3");

                if (
                    !titulo ||
                    titulo.textContent.trim() !== "Feira Ninja"
                ) return;

                const recorde =
                    obterRanking011("feira")[0]?.pontos || 0;

                const medalha =
                    recorde >= 1500 ? "🥇 OURO" :
                    recorde >= 750 ? "🥈 PRATA" :
                    "🥉 BRONZE";

                const p = document.createElement("p");

                p.style.color = "#ffda42";

                p.textContent = medalha;

                titulo.after(p);
            });
    };

    // ========================================
    // INTERFACE
    // ========================================

    const estilo = document.createElement("style");

    estilo.textContent = `

        #game-container.feiraNinja015 #hud,
        #game-container.feiraNinja015 #controls,
        #game-container.feiraNinja015 #message,
        #game-container.feiraNinja015 #botaoPausa083 {

            visibility: hidden !important;
        }

        #game-container.feiraNinja015 canvas {

            filter: none !important;
        }

        #menu:has(.gradeArcade011) {

            overflow-y: auto;
            justify-content: flex-start;
            padding: 15px;
        }
    `;

    document.head.appendChild(estilo);

    // ========================================
    // F8 - TESTE RAPIDO
    // ========================================

    window.addEventListener("keydown", e => {

        if (
            e.code === "F8" &&
            !e.repeat &&
            running &&
            modoTeste083 &&
            faseFeira015 &&
            !f.ativo
        ) {

            e.preventDefault();

            const secreta = manilhas011.find(
                m => m.secreta
            );

            if (secreta) {

                abrirSegredo011(secreta);

            } else {

                say(
                    "ENTRADA SECRETA NAO ENCONTRADA",
                    100
                );
            }
        }
    });

    console.log(
        "SUPER CRIA 0.15.3.1 - FEIRA NINJA OK!"
    );

})();
