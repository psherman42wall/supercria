// ============================================
// SUPER CRIA 0.15.1
// EASTER EGG - CARAMELO DO TEMPO
// ============================================

(function () {

    const caramelo = {
        ativo: false,
        segredo: "",
        ultimaTecla: 0,
        transformacao: 0,
        animacao: 0,
        tempoCongelado: 0
    };

    // ========================================
    // TRANSFORMAÇÃO
    // ========================================

    function transformar() {

        caramelo.ativo = !caramelo.ativo;
        caramelo.transformacao = 150;
        caramelo.tempoCongelado = frame;

        canvas.classList.toggle(
            "carameloCongelado",
            caramelo.ativo
        );

        if (caramelo.ativo) {

            try {
                localStorage.setItem(
                    "super_cria_segredo_caramelo",
                    "true"
                );
            } catch (erro) {}

            criaSound("win");

            burst(
                player.x + player.w / 2,
                player.y + player.h / 2,
                "#9cecff"
            );

            say(
                "EASTER EGG DESBLOQUEADO!",
                180
            );

        } else {

            criaSound("power");

            say("O TEMPO VOLTOU AO NORMAL!", 150);
        }
    }

    // ========================================
    // CÓDIGO SECRETO RIO
    // ========================================

    window.addEventListener("keydown", e => {

        if (!running || e.repeat) return;

        if (
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLTextAreaElement ||
            e.target.isContentEditable
        ) return;

        if (e.ctrlKey || e.altKey || e.metaKey) return;

        const agora = performance.now();

        if (agora - caramelo.ultimaTecla > 2500) {
            caramelo.segredo = "";
        }

        caramelo.ultimaTecla = agora;

        if (/^[a-z]$/i.test(e.key)) {

            caramelo.segredo = (
                caramelo.segredo +
                e.key.toLowerCase()
            ).slice(-3);

            if (caramelo.segredo === "rio") {

                caramelo.segredo = "";
                transformar();
                return;
            }
        }

        if (!caramelo.ativo) return;

        // Avançar ou voltar de fase.
        if (
            e.code === "KeyN" ||
            e.code === "KeyB"
        ) {

            const atual = faseAtual083();

            const destino = atual +
                (e.code === "KeyN" ? 1 : -1);

            if (
                destino >= 1 &&
                nomesFases083[destino]
            ) {
                selecionarFase08(destino);
            }

            e.preventDefault();
        }

    });

    // ========================================
    // PROTEÇÃO CONTRA DANOS
    // ========================================

    const danoAnterior = damage;

    damage = function (queda = false, ...args) {

        if (!caramelo.ativo || !running) {
            return danoAnterior(queda, ...args);
        }

        // Se cair, retorna ao checkpoint
        // sem perder moedas ou vidas.

        if (queda) {

            const saldo = coins;
            const vidas = lives;

            resetPlayer();

            coins = saldo;
            lives = vidas;

            updateHUD();

            say(
                "O CARAMELO DESAFIOU O TEMPO!",
                100
            );
        }
    };

    // ========================================
    // CONGELAMENTO DOS INIMIGOS
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        if (!caramelo.ativo || !running) {
            return atualizarAnterior(...args);
        }

        const listaOriginal = enemies;

        const congelados = listaOriginal.map(e => ({
            objeto: e,
            estado: { ...e }
        }));

        const invencibilidade = player.invincible;

        player.invincible = Math.max(
            invencibilidade,
            2
        );

        // Impede colisões e movimentação
        // durante a atualização normal.

        congelados.forEach(({ objeto }) => {
            objeto.alive = false;
        });

        try {

            atualizarAnterior(...args);

        } finally {

            // Restaura os inimigos apenas
            // se continuarmos no mesmo cenário.

            if (enemies === listaOriginal) {

                congelados.forEach(
                    ({ objeto, estado }) => {

                        Object.assign(objeto, estado);
                    }
                );
            }

            player.invincible = Math.max(
                player.invincible,
                invencibilidade - 1
            );
        }

        caramelo.animacao++;

        if (caramelo.transformacao > 0) {
            caramelo.transformacao--;
        }
    };

    // ========================================
    // SPRITE DO CACHORRO CARAMELO
    // ========================================

    function desenharCachorro(
        g,
        andando,
        pulando,
        tick
    ) {

        const escuro = "#694329";
        const sombra = "#a76b32";
        const pelo = "#d99a4b";
        const luz = "#efbd76";
        const creme = "#f3d6a5";

        const passo = andando
            ? Math.sin(tick / 2.8) * 5
            : 0;

        const altura = andando
            ? Math.abs(Math.sin(tick / 3)) * 2
            : 0;

        function bloco(x, y, w, h, cor) {

            g.fillStyle = cor;

            g.fillRect(
                Math.round(x),
                Math.round(y),
                w,
                h
            );
        }

        g.save();

        g.translate(0, -altura);

        if (pulando) {
            g.rotate(-.10);
        }

        // Aura temporal.

        const aura = g.createRadialGradient(
            0, -23, 3,
            0, -23, 43
        );

        aura.addColorStop(0, "#b7efff66");
        aura.addColorStop(1, "#51baff00");

        g.fillStyle = aura;
        g.fillRect(-48, -70, 96, 96);

        // Rabo animado.

        g.save();

        g.translate(-23, -23);

        g.rotate(
            Math.sin(tick / 6) * .25
        );

        bloco(-14, -10, 7, 8, escuro);
        bloco(-12, -8, 5, 8, pelo);
        bloco(-9, -3, 10, 6, pelo);

        g.restore();

        // Patas traseiras distantes.

        bloco(-19 - passo, -14, 8, 13, escuro);
        bloco(12 + passo, -14, 8, 13, escuro);

        // Corpo.

        bloco(-25, -31, 48, 22, escuro);
        bloco(-23, -29, 44, 18, pelo);
        bloco(-20, -29, 35, 5, luz);
        bloco(-19, -14, 35, 4, sombra);

        // Barriga.

        bloco(-8, -15, 24, 5, creme);

        // Patas próximas.

        bloco(-20 + passo, -15, 9, 15, escuro);
        bloco(-18 + passo, -14, 6, 11, pelo);
        bloco(-20 + passo, -4, 11, 4, creme);

        bloco(12 - passo, -15, 9, 15, escuro);
        bloco(14 - passo, -14, 6, 11, pelo);
        bloco(12 - passo, -4, 11, 4, creme);

        // Pescoço.

        bloco(10, -38, 15, 23, escuro);
        bloco(12, -36, 11, 19, pelo);

        // Cabeça.

        bloco(13, -47, 24, 24, escuro);
        bloco(15, -45, 20, 20, pelo);
        bloco(17, -45, 15, 5, luz);

        // Orelhas.

        bloco(12, -50, 10, 19, escuro);
        bloco(14, -48, 6, 14, sombra);

        bloco(29, -49, 6, 7, sombra);

        // Focinho.

        bloco(30, -35, 14, 10, escuro);
        bloco(31, -34, 11, 7, creme);

        // Nariz e olho.

        bloco(40, -35, 5, 5, "#302720");
        bloco(29, -40, 4, 5, "#302720");
        bloco(30, -40, 2, 2, "#ffffff");

        // Coleira azul temporal.

        bloco(10, -24, 16, 4, "#267fbd");
        bloco(16, -24, 5, 7, "#bdf7ff");

        g.restore();
    }

    // ========================================
    // SUBSTITUIÇÃO VISUAL DO PERSONAGEM
    // ========================================

    const jogadorAnterior = drawPlayer;

    drawPlayer = function (...args) {

        if (!caramelo.ativo) {
            return jogadorAnterior(...args);
        }

        ctx.save();

        ctx.translate(
            player.x + player.w / 2,
            player.y + player.h
        );

        ctx.scale(
            player.direction || 1,
            1
        );

        desenharCachorro(
            ctx,
            player.vx !== 0 && player.grounded,
            !player.grounded,
            caramelo.animacao
        );

        ctx.restore();
    };

    // ========================================
    // INIMIGOS CONGELADOS - EFEITO VISUAL
    // ========================================

    const inimigoAnterior = drawEnemy;

    drawEnemy = function (e, ...args) {

        if (!caramelo.ativo || !e.alive) {
            return inimigoAnterior(e, ...args);
        }

        ctx.save();

        const tempoReal = frame;

        try {

            frame = caramelo.tempoCongelado;

            ctx.filter =
                "saturate(0.45) brightness(1.15)";

            inimigoAnterior(e, ...args);

        } finally {

            frame = tempoReal;
            ctx.restore();
        }

        ctx.save();

        ctx.fillStyle = "#81dfff35";

        ctx.fillRect(
            e.x - 3,
            e.y - 3,
            e.w + 6,
            e.h + 6
        );

        ctx.strokeStyle = "#b9efff99";
        ctx.lineWidth = 1;

        ctx.strokeRect(
            e.x - 3,
            e.y - 3,
            e.w + 6,
            e.h + 6
        );

        ctx.restore();
    };

    // ========================================
    // CONGELAMENTO VISUAL DO CENÁRIO
    // ========================================

    const fundoAnterior = drawBackground;

    drawBackground = function (...args) {

        if (!caramelo.ativo) {
            return fundoAnterior(...args);
        }

        const tempoReal = frame;

        try {

            frame = caramelo.tempoCongelado;

            fundoAnterior(...args);

        } finally {

            frame = tempoReal;
        }
    };

    // ========================================
    // TELA AZUL E ANIMAÇÃO DE DESBLOQUEIO
    // ========================================

    const desenharAnterior = draw;

    draw = function (...args) {

        desenharAnterior(...args);

        if (!caramelo.ativo || !running) return;

        ctx.save();

        ctx.setTransform(1, 0, 0, 1, 0, 0);

        // Camada azul.

        ctx.fillStyle = "#298ee51c";
        ctx.fillRect(0, 0, W, H);

        // Bordas congeladas.

        const gelo = ctx.createRadialGradient(
            W / 2, H / 2, H * .3,
            W / 2, H / 2, W * .65
        );

        gelo.addColorStop(0, "#76ceff00");
        gelo.addColorStop(1, "#8edfff99");

        ctx.fillStyle = gelo;
        ctx.fillRect(0, 0, W, H);

        // Cristais de gelo.

        for (let i = 0; i < 40; i++) {

            const x = artRandom(i + 800) * W;
            const y = artRandom(i + 900) * H;

            ctx.fillStyle = "#d6f5ff88";

            ctx.fillRect(
                x, y,
                2 + i % 3,
                2 + i % 3
            );
        }

        // Indicador discreto.

        ctx.fillStyle = "#102f4ddd";
        ctx.fillRect(W - 230, H - 42, 215, 28);

        ctx.fillStyle = "#b9efff";
        ctx.font = "bold 13px monospace";

        ctx.fillText(
            "CARAMELO DO TEMPO",
            W - 218,
            H - 23
        );

        // Animação de transformação.

        if (caramelo.transformacao > 0) {

            const progresso =
                1 - caramelo.transformacao / 150;

            const x =
                player.x - camera + player.w / 2;

            const y =
                player.y + player.h / 2;

            ctx.strokeStyle = "#bdf5ff";

            ctx.globalAlpha = 1 - progresso;
            ctx.lineWidth = 5;

            ctx.beginPath();

            ctx.arc(
                x, y,
                20 + progresso * W,
                0, Math.PI * 2
            );

            ctx.stroke();

            ctx.globalAlpha = 1;

            // Painel de desbloqueio.

            ctx.fillStyle = "#102c46ed";

            ctx.fillRect(
                W / 2 - 235,
                75, 470, 160
            );

            ctx.strokeStyle = "#8de5ff";
            ctx.lineWidth = 2;

            ctx.strokeRect(
                W / 2 - 235,
                75, 470, 160
            );

            ctx.textAlign = "center";

            ctx.fillStyle = "#a7eaff";
            ctx.font = "bold 16px monospace";

            ctx.fillText(
                "EASTER EGG DESBLOQUEADO!",
                W / 2, 103
            );

            ctx.fillStyle = "#ffdb76";
            ctx.font = "bold 27px monospace";

            ctx.fillText(
                "CARAMELO DO TEMPO",
                W / 2, 138
            );

            ctx.save();

            ctx.translate(W / 2, 205);
            ctx.scale(1.1, 1.1);

            desenharCachorro(
                ctx,
                false,
                false,
                caramelo.animacao
            );

            ctx.restore();

            ctx.fillStyle = "#c5eaff";
            ctx.font = "11px monospace";

            ctx.fillText(
                "ATE O TEMPO RESPEITA O CARAMELO!",
                W / 2, 225
            );
        }

        ctx.restore();
    };

    // ========================================
    // RESET AO INICIAR NOVA AVENTURA
    // ========================================

    const iniciarAnterior = startGame;

    startGame = function (...args) {

        caramelo.ativo = false;
        caramelo.segredo = "";
        caramelo.transformacao = 0;

        canvas.classList.remove(
            "carameloCongelado"
        );

        return iniciarAnterior(...args);
    };

    console.log(
        "SUPER CRIA 0.15.1 - SEGREDO CARREGADO!"
    );

})();