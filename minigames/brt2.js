
// ============================================
// SUPER CRIA 0.13.2
// BRT CARIOCA 2.0
// ============================================

(function () {

    const CHAVE_DISTANCIA = "super_cria_brt_distancia_v2";

    const niveis = [
        { km: 0, nome: "INICIANTE", velocidade: .007, intervalo: 110, duplo: .10 },
        { km: 1, nome: "MOTORISTA", velocidade: .009, intervalo: 95, duplo: .35 },
        { km: 3, nome: "EXPERIENTE", velocidade: .011, intervalo: 80, duplo: .55 },
        { km: 5, nome: "ESPECIALISTA", velocidade: .013, intervalo: 68, duplo: .75 },
        { km: 8, nome: "MESTRE", velocidade: .015, intervalo: 60, duplo: .90 },
        { km: 12, nome: "LENDA CARIOCA", velocidade: .017, intervalo: 52, duplo: 1 }
    ];

    function dificuldade() {

        let nivel = 0;

        for (let i = 0; i < niveis.length; i++) {

            if (brt011.distancia >= niveis[i].km * 1000) {
                nivel = i;
            }
        }

        return {
            ...niveis[nivel],
            numero: nivel + 1
        };
    }

    function sorteio(lista) {

        return lista[
            Math.floor(Math.random() * lista.length)
        ];
    }

    function recordeDistancia() {

        try {

            return Number(
                localStorage.getItem(CHAVE_DISTANCIA)
            ) || 0;

        } catch {
            return 0;
        }
    }

    // ========================================
    // REINICIAR PARTIDA
    // ========================================

    const abrirAnterior = abrirBRT011;

    abrirBRT011 = function (...args) {

        abrirAnterior(...args);

        Object.assign(brt011, {
            velocidade: .007,
            faixaLivre: 1,
            combo: 0,
            maiorCombo: 0,
            nivelAnterior: 1,
            recordeDistancia: recordeDistancia(),
            chuva: false,
            aviso: 100
        });

        const menu = document.getElementById("menu");

        menu.innerHTML = `
            <div class="subtitle">ARCADE CARIOCA</div>

            <div style="font-size:48px">🚌</div>

            <h1>BRT CARIOCA</h1>

            <h2>VOLTA PELO RIO 2.0</h2>

            <p>Quanto mais longe, maior o desafio!</p>

            <p>← → ou A e D para mudar de faixa.</p>

            <p>No celular, toque nas laterais da pista.</p>

            <p>Uma vida. Percurso infinito.</p>

            <p style="color:#ffda42">
                RECORDE: ${brt011.recorde} PTS
            </p>

            <p>
                MAIOR DISTANCIA:
                ${(brt011.recordeDistancia / 1000).toFixed(2)} KM
            </p>

            <button onclick="iniciarBRT011()">
                PARTIU RIO!
            </button>
        `;
    };

    // ========================================
    // NOVA PERSPECTIVA
    // ========================================

    projetarBRT011 = function (faixa, profundidade) {

        const p = Math.max(
            0,
            Math.min(1.15, profundidade)
        );

        const horizonte = 205;

        const perspectiva = Math.pow(p, 1.65);

        const largura = 25 + 420 * perspectiva;

        const centro = W / 2 +
            brt011.curva * Math.pow(1 - p, 2);

        return {
            x: centro + (faixa - 1) * largura * 2 / 3,

            y: horizonte +
                (H - horizonte - 8) * perspectiva,

            escala: .035 + perspectiva * .965,

            largura: largura,

            centro: centro
        };
    };

    // ========================================
    // GERACAO DE OBSTACULOS
    // ========================================

    gerarObjetosBRT011 = function () {

        const b = brt011;
        const d = dificuldade();

        // A faixa livre varia entre as rodadas.

        const possibilidades = [0, 1, 2].filter(
            f => Math.abs(f - b.faixaLivre) <= 1
        );

        const livre = sorteio(possibilidades);

        b.faixaLivre = livre;

        const bloqueadas = [0, 1, 2].filter(
            f => f !== livre
        );

        const quantidade =
            Math.random() < d.duplo ? 2 : 1;

        if (Math.random() < .5) {
            bloqueadas.reverse();
        }

        const tipos = [
            "carro",
            "carro",
            "van",
            "caminhao",
            "barreira"
        ];

        const cores = [
            "#bd4944",
            "#d8b44e",
            "#4285b0",
            "#d4d9db",
            "#608d72",
            "#333c48"
        ];

        for (let i = 0; i < quantidade; i++) {

            b.objetos.push({
                tipo: sorteio(tipos),
                faixa: bloqueadas[i],
                p: .02,
                cor: sorteio(cores),
                passou: false
            });
        }

        // Nem toda rodada possui moedas.

        if (Math.random() < .65) {

            const total = d.numero >= 4 ? 2 : 3;

            for (let i = 0; i < total; i++) {

                b.objetos.push({
                    tipo: "moeda",
                    faixa: livre,
                    p: .02 - i * .075,
                    especial: Math.random() < .08,
                    passou: false
                });
            }
        }
    };

    // ========================================
    // DIFICULDADE E COLISOES
    // ========================================

    atualizarBRT011 = function () {

        const b = brt011;

        if (b.estado !== "jogando") return;

        const d = dificuldade();

        b.frame++;

        b.velocidade +=
            (d.velocidade - b.velocidade) * .025;

        b.distancia += b.velocidade * 250;

        b.curva =
            Math.sin(b.distancia / 220) * 110 +
            Math.sin(b.distancia / 480) * 45;

        b.faixaVisual +=
            (b.faixa - b.faixaVisual) * .24;

        if (d.numero !== b.nivelAnterior) {

            b.nivelAnterior = d.numero;
            b.aviso = 100;

            criaSound("power");
        }

        const novoCenario =
            Math.floor(b.distancia / 1000) %
            cenariosBRT011.length;

        if (novoCenario !== b.cenario) {

            b.cenario = novoCenario;
            b.aviso = 100;

            b.pontos += 50;
            b.moedas += 3;

            b.chuva =
                d.numero >= 5 &&
                Math.random() < .35;
        }

        if (b.aviso > 0) b.aviso--;

        if (b.frame % 15 === 0) {
            b.pontos++;
        }

        if (b.frame - b.ultimoSpawn >= d.intervalo) {

            gerarObjetosBRT011();

            b.ultimoSpawn = b.frame;
        }

        for (const o of b.objetos) {

            o.p += b.velocidade;

            const distanciaLateral = Math.abs(
                o.faixa - b.faixaVisual
            );

            if (
                !o.passou &&
                o.p >= .86 &&
                o.p <= 1.01
            ) {

                if (
                    o.tipo === "moeda" &&
                    distanciaLateral < .32
                ) {

                    b.moedas += o.especial ? 5 : 1;

                    b.pontos += o.especial ? 25 : 5;

                    o.passou = true;

                    criaSound("coin");

                    const pos = projetarBRT011(
                        o.faixa,
                        o.p
                    );

                    criarParticulasBRT011(
                        pos.x,
                        pos.y - 25
                    );

                } else if (
                    o.tipo !== "moeda" &&
                    distanciaLateral <
                    (o.tipo === "caminhao" ? .44 : .38)
                ) {

                    terminarBRT011();
                    return;
                }
            }

            if (!o.passou && o.p > 1.01) {

                o.passou = true;

                if (o.tipo !== "moeda") {

                    b.passagens++;
                    b.combo++;

                    b.maiorCombo = Math.max(
                        b.combo,
                        b.maiorCombo
                    );

                    b.pontos += 10;

                    if (b.combo % 10 === 0) {

                        b.pontos += 50;
                        b.moedas += 3;

                        criaSound("power");
                    }
                }
            }
        }

        b.objetos = b.objetos.filter(
            o => !o.passou && o.p < 1.12
        );

        for (const p of b.particulas) {

            p.x += p.vx;
            p.y += p.vy;
            p.vy += .15;
            p.vida--;
        }

        b.particulas = b.particulas.filter(
            p => p.vida > 0
        );
    };

    // ========================================
    // NOVA PISTA
    // ========================================

    desenharPistaBRT011 = function () {

        const b = brt011;

        const noite =
            Math.floor(b.distancia / 6000) % 3 === 2;

        const segmentos = 100;

        for (let i = 0; i < segmentos; i++) {

            const p1 = i / segmentos;
            const p2 = (i + 1) / segmentos;

            const a = projetarBRT011(1, p1);
            const z = projetarBRT011(1, p2);

            const alternado =
                Math.floor(
                    i / 5 - b.distancia / 18
                ) % 2 !== 0;

            const asfalto = noite
                ? (alternado ? "#303a46" : "#35404c")
                : (alternado ? "#515a61" : "#4c555c");

            const borda = alternado
                ? "#d9dbd6"
                : "#8d969b";

            // Acostamento

            artPolygon([
                [a.centro - a.largura - 12 * a.escala, a.y],
                [a.centro + a.largura + 12 * a.escala, a.y],
                [z.centro + z.largura + 12 * z.escala, z.y],
                [z.centro - z.largura - 12 * z.escala, z.y]
            ], borda);

            // Asfalto

            artPolygon([
                [a.centro - a.largura, a.y],
                [a.centro + a.largura, a.y],
                [z.centro + z.largura, z.y],
                [z.centro - z.largura, z.y]
            ], asfalto);

            // Divisorias das faixas

            if (alternado) {

                for (const lado of [-1, 1]) {

                    const x1 =
                        a.centro + lado * a.largura / 3;

                    const x2 =
                        z.centro + lado * z.largura / 3;

                    const w1 = .3 + a.escala * 3;
                    const w2 = .3 + z.escala * 3;

                    artPolygon([
                        [x1 - w1, a.y],
                        [x1 + w1, a.y],
                        [x2 + w2, z.y],
                        [x2 - w2, z.y]
                    ], "#eeeade");
                }
            }
        }

        // Postes nas laterais da pista

        const postes = [];

        for (let i = 0; i < 9; i++) {

            const p = (
                i / 9 +
                b.distancia / 1600
            ) % 1;

            postes.push(p);
        }

        postes.sort((a, b) => a - b);

        for (const p of postes) {

            const pos = projetarBRT011(1, p);

            for (const lado of [-1, 1]) {

                const x = pos.centro +
                    lado * (
                        pos.largura + 24 * pos.escala
                    );

                ctx.save();

                ctx.translate(x, pos.y);
                ctx.scale(pos.escala, pos.escala);

                rect(-3, -145, 6, 145, "#76858d");

                rect(
                    lado === 1 ? -32 : 0,
                    -145,
                    32, 6,
                    "#76858d"
                );

                rect(
                    lado === 1 ? -32 : 22,
                    -139,
                    10, 5,
                    "#fff0b4"
                );

                if (noite) {

                    ctx.fillStyle = "#ffe9a520";

                    ctx.beginPath();

                    ctx.arc(
                        lado === 1 ? -27 : 27,
                        -137,
                        22,
                        0,
                        Math.PI * 2
                    );

                    ctx.fill();
                }

                ctx.restore();
            }
        }
    };

    // ========================================
    // VEICULOS MENORES
    // ========================================

    const desenharVeiculoAnterior =
        desenharVeiculoBRT011;

    desenharVeiculoBRT011 = function (o) {

        if (o.p < 0) return;

        const pos = projetarBRT011(o.faixa, o.p);

        ctx.save();

        ctx.translate(pos.x, pos.y);
        ctx.scale(.80, .80);
        ctx.translate(-pos.x, -pos.y);

        desenharVeiculoAnterior(o);

        ctx.restore();
    };

    const desenharOnibusAnterior =
        desenharJogadorBRT011;

    desenharJogadorBRT011 = function () {

        const pos = projetarBRT011(
            brt011.faixaVisual,
            .95
        );

        ctx.save();

        ctx.translate(pos.x, pos.y);

        ctx.scale(.74, .74);

        ctx.translate(-pos.x, -pos.y);

        desenharOnibusAnterior();

        ctx.restore();
    };

    // ========================================
    // HUD LIMPO
    // ========================================

    hudBRT011 = function () {

        const b = brt011;
        const d = dificuldade();

        rect(0, 0, W, 46, "#142c3bed");

        rect(0, 44, W, 2, "#d6b45c");

        text(
            "PTS " + b.pontos,
            18, 29, 18, "#ffda70"
        );

        text(
            "R$ " + b.moedas,
            205, 29, 18, "#ffda70"
        );

        textoCentroBRT011(
            (b.distancia / 1000).toFixed(2) + " KM",
            W / 2, 29, 19, "#ffffff"
        );

        text(
            "NIVEL " + d.numero,
            685, 29, 17, "#ffffff"
        );

        text(
            "♥ 1",
            880, 29, 20, "#ff7474"
        );

        rect(310, 56, 340, 29, "#172e3acc");

        textoCentroBRT011(
            cenariosBRT011[b.cenario].nome,
            W / 2, 76, 15, "#ffffff"
        );

        if (b.combo >= 10) {

            textoCentroBRT011(
                "COMBO x" + b.combo,
                W / 2, 107, 16, "#ffda70"
            );
        }

        if (b.aviso > 0) {

            ctx.save();

            ctx.globalAlpha = Math.min(
                1,
                b.aviso / 25
            );

            textoCentroBRT011(
                d.nome,
                W / 2, 135, 21, "#ffda70"
            );

            ctx.restore();
        }
    };

    // ========================================
    // CONTROLES VISUAIS
    // ========================================

    botoesBRT011 = function () {

        ctx.save();

        ctx.globalAlpha = .65;

        rect(
            20, H - 95,
            85, 75,
            "#172e3a"
        );

        rect(
            W - 105, H - 95,
            85, 75,
            "#172e3a"
        );

        ctx.restore();

        textoCentroBRT011(
            "←",
            62, H - 45,
            37, "#ffffff"
        );

        textoCentroBRT011(
            "→",
            W - 62, H - 45,
            37, "#ffffff"
        );
    };

    // ========================================
    // CHUVA LEVE
    // ========================================

    const desenharAnterior = desenharBRT011;

    desenharBRT011 = function () {

        desenharAnterior();

        if (!brt011.chuva) return;

        ctx.save();

        ctx.strokeStyle = "#c9e4f044";
        ctx.lineWidth = 1.3;

        for (let i = 0; i < 65; i++) {

            const x = (
                i * 137 +
                brt011.frame * 3
            ) % W;

            const y = 48 + (
                i * 83 +
                brt011.frame * 11
            ) % (H - 48);

            ctx.beginPath();

            ctx.moveTo(x, y);
            ctx.lineTo(x - 5, y + 16);

            ctx.stroke();
        }

        ctx.restore();
    };

    // ========================================
    // RECORDE DE DISTANCIA
    // ========================================

    const terminarAnterior = terminarBRT011;

    terminarBRT011 = function () {

        if (brt011.estado !== "jogando") return;

        if (
            !modoTeste083 &&
            brt011.distancia > recordeDistancia()
        ) {

            try {

                localStorage.setItem(
                    CHAVE_DISTANCIA,
                    brt011.distancia
                );

            } catch {}
        }

        terminarAnterior();
    };

    const resultadoAnterior = mostrarResultadoBRT011;

    mostrarResultadoBRT011 = function () {

        resultadoAnterior();

        const menu = document.getElementById("menu");

        const info = document.createElement("p");

        info.style.color = "#ffda70";

        info.innerHTML = `
            NIVEL ALCANCADO: ${dificuldade().numero}
            <br>
            RECORDE DE DISTANCIA:
            ${(recordeDistancia() / 1000).toFixed(2)} KM
        `;

        const botao = menu.querySelector("button");

        if (botao) {

            menu.insertBefore(info, botao);

        } else {

            menu.appendChild(info);
        }
    };

    console.log(
        "SUPER CRIA 0.13.2 - BRT CARIOCA 2.0 ATIVO"
    );

})();
