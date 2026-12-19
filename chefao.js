
// ============================================
// SUPER CRIA 0.20.3
// REI DA SAPUCAI
// ============================================

(function () {

    const ENTRADA = 4240;

    const ARENA_INICIO = 4260;

    const ARENA_FIM = 5190;

    const MAX_VIDA = 9;

    const BOSS_W = 126;

    const BOSS_H = 150;

    const boss = {

        ativo: false,

        venceu: false,

        vida: MAX_VIDA,

        x: 4960,

        y: GROUND - BOSS_H,

        fase: 1,

        tempo: 0,

        ataque: 150,

        invocacao: 180,

        vulneravel: 0,

        aviso: 0,

        tipoAtaque: 0,

        municao: 12,

        recarga: 0,

        reposicao: 0,

        bag: null,

        ouro: false,

        ouroDisponivel: false,

        projeteis: [],

        chinelos: [],

        plataformas: [],

        efeitos: [],

        vidasAnterior: 3,

        mensagem: "",

        tempoMensagem: 0,

        bagInicial: true,

        finalizando: false,

        tempoFinal: 0
    };

    let teclaAtaque = false;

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

    function txt(t, x, y, tamanho, cor) {

        ctx.font = `bold ${tamanho}px monospace`;

        ctx.textAlign = "center";

        ctx.fillStyle = cor;

        ctx.fillText(t, x, y);
    }

    function poli(pontos, cor) {

        ctx.fillStyle = cor;

        ctx.beginPath();

        pontos.forEach(([x, y], i) => {

            if (i === 0) ctx.moveTo(x, y);

            else ctx.lineTo(x, y);
        });

        ctx.closePath();

        ctx.fill();
    }

    function colisao(a, b) {

        return (

            a.x < b.x + b.w &&

            a.x + a.w > b.x &&

            a.y < b.y + b.h &&

            a.y + a.h > b.y
        );
    }

    function mensagem(texto, tempo = 120) {

        boss.mensagem = texto;

        boss.tempoMensagem = tempo;
    }

    // ========================================
    // PARTICULAS
    // ========================================

    function explosao(x, y, cor, quantidade = 20) {

        for (let i = 0; i < quantidade; i++) {

            boss.efeitos.push({

                x,

                y,

                vx: (Math.random() - .5) * 12,

                vy: -Math.random() * 8,

                vida: 35 + Math.random() * 25,

                cor
            });
        }
    }

    // ========================================
    // LIMPAR ESTADO
    // ========================================

    function limparBoss() {

        boss.ativo = false;

        boss.venceu = false;

        boss.vida = MAX_VIDA;

        boss.fase = 1;

        boss.x = 4960;

        boss.y = GROUND - BOSS_H;

        boss.tempo = 0;

        boss.ataque = 150;

        boss.invocacao = 180;

        boss.vulneravel = 0;

        boss.aviso = 0;

        boss.tipoAtaque = 0;

        boss.municao = 12;

        boss.recarga = 0;

        boss.reposicao = 0;

        boss.bag = null;

        boss.ouro = false;

        boss.ouroDisponivel = false;

        boss.projeteis = [];

        boss.chinelos = [];

        boss.plataformas = [];

        boss.efeitos = [];

        boss.mensagem = "";

        boss.tempoMensagem = 0;

        boss.bagInicial = true;

        boss.finalizando = false;

        boss.tempoFinal = 0;

        teclaAtaque = false;
    }

    // ========================================
    // CHECKPOINT DA ARENA
    // ========================================

    function prepararCheckpoint() {

        if (typeof bandeiras084 === "undefined") return;

        const existe = bandeiras084.some(b =>

            Math.abs(b.x - 4100) < 100
        );

        if (!existe) {

            bandeiras084.push({

                id: "chefao020",

                x: 4100,

                y: GROUND - 95,

                w: 32,

                h: 95,

                ativo: false
            });
        }
    }

    // ========================================
    // BAG INICIAL OBRIGATORIA
    // ========================================

    function desenharBag(x, y, inicial = false) {

        r(x, y, 42, 40, "#e7bb3f");

        r(x, y, 42, 6, "#ffe188");

        r(x + 5, y + 9, 32, 18, "#282733");

        txt("CRIA", x + 21, y + 22, 10, "#ffffff");

        r(x + 8, y + 31, 26, 3, "#b18a2b");

        txt(

            inicial ? "CHINELO GARANTIDO" : "+6 CHINELOS",

            x + 21,

            y - 10,

            11,

            "#ffe39a"
        );
    }

    function verificarBagInicial() {

        if (!boss.bagInicial) return;

        const bag = {

            x: 4160,

            y: GROUND - 40,

            w: 42,

            h: 40
        };

        if (colisao(player, bag)) {

            boss.bagInicial = false;

            boss.municao = 12;

            criaSound("power");

            mensagem("CHINELOS EQUIPADOS!", 120);

            explosao(

                bag.x + 20,

                bag.y + 20,

                "#f4ce58"
            );
        }
    }

    // ========================================
    // INICIAR BATALHA
    // ========================================

    function iniciarBoss() {

        if (boss.ativo || boss.venceu) return;

        limparBoss();

        boss.ativo = true;

        boss.bagInicial = false;

        boss.vidasAnterior = lives;

        boss.municao = 12;

        boss.ataque = 130;

        boss.invocacao = 160;

        boss.vulneravel = 0;

        // Limpa inimigos da fase anterior.

        enemies = [];

        chinelos06 = [];

        // Remove bags comuns dentro da arena.

        platforms = platforms.filter(p =>

            p.x < ARENA_INICIO ||

            p.type === "ground"
        );

        player.x = ARENA_INICIO + 35;

        player.y = GROUND - player.h;

        player.vx = 0;

        player.vy = 0;

        player.invincible = 100;

        camera = WORLD_WIDTH - W;

        mensagem("REI DA SAPUCAI!", 150);

        criaSound("power");
    }

    // ========================================
    // REINICIAR APOS PERDER VIDA
    // ========================================

    function reiniciarBoss() {

        const vidas = lives;

        limparBoss();

        boss.ativo = true;

        boss.bagInicial = false;

        boss.vidasAnterior = vidas;

        boss.municao = 12;

        enemies = [];

        chinelos06 = [];

        platforms = platforms.filter(p =>

            !p.chefao020
        );

        player.x = ARENA_INICIO + 35;

        player.y = GROUND - player.h;

        player.vx = 0;

        player.vy = 0;

        player.invincible = 120;

        camera = WORLD_WIDTH - W;

        mensagem("TENTE NOVAMENTE, CRIA!", 120);
    }

    // ========================================
    // DISPARAR CHINELO
    // ========================================

    function atirar() {

        if (

            !boss.ativo ||

            boss.venceu ||

            boss.finalizando ||

            boss.recarga > 0

        ) return;

        if (!boss.ouro && boss.municao <= 0) {

            mensagem("PROCURE UMA BAG!", 75);

            return;
        }

        const dourado = boss.ouro;

        if (dourado) {

            boss.ouro = false;

        } else {

            boss.municao--;
        }

        const direcao = player.direction < 0 ? -1 : 1;

        boss.chinelos.push({

            x: player.x + player.w / 2,

            y: player.y + 12,

            w: dourado ? 46 : 22,

            h: dourado ? 22 : 10,

            vx: direcao * (dourado ? 13 : 10),

            vy: dourado ? 0 : -.8,

            dourado,

            vida: 120
        });

        boss.recarga = dourado ? 30 : 24;

        criaSound("jump");
    }

    // ========================================
    // CONTROLE DE ATAQUE
    // ========================================

    window.addEventListener("keydown", e => {

        if (!boss.ativo || !running) return;

        if (

            e.code !== "ShiftLeft" &&

            e.code !== "ShiftRight" &&

            e.code !== "KeyX"

        ) return;

        e.preventDefault();

        e.stopImmediatePropagation();

        if (e.repeat) return;

        atirar();

    }, true);

    // Controle mobile pelo botao Shift.

    function verificarAtaqueMobile() {

        const pressionado = Boolean(

            keys.Shift ||

            keys.ShiftLeft ||

            keys.KeyX
        );

        if (pressionado && !teclaAtaque) {

            atirar();
        }

        teclaAtaque = pressionado;
    }

    // ========================================
    // AREA VULNERAVEL DO CHEFAO
    // ========================================

    function pontoFraco() {

        return {

            x: boss.x + 16,

            y: boss.y + 80,

            w: 94,

            h: 65
        };
    }

    function corpoBoss() {

        return {

            x: boss.x + 15,

            y: boss.y + 20,

            w: BOSS_W - 30,

            h: BOSS_H - 20
        };
    }

    // ========================================
    // RECEBER CHINELADA
    // ========================================

    function receberChinelada(p) {

        if (p.dourado) {

            if (boss.vida === 0) {

                vencerBoss();

            } else {

                boss.ouroDisponivel = true;
            }

            return;
        }

        if (

            boss.vida <= 0 ||

            boss.vulneravel <= 0 ||

            !colisao(p, pontoFraco())

        ) {

            mensagem("SURDO PROTEGIDO!", 45);

            explosao(

                p.x, p.y,

                "#b7b7c7",

                6
            );

            return;
        }

        boss.vida--;

        boss.vulneravel = 0;

        criaSound("damage");

        explosao(

            boss.x + 60,

            boss.y + 105,

            "#f9d063",

            30
        );

        mensagem("ACERTOU O SURDO!", 70);

        if (boss.vida === 6) {

            boss.fase = 2;

            mensagem("BATERIA FURIOSA!", 120);
        }

        if (boss.vida === 3) {

            boss.fase = 3;

            mensagem("O CAOS COMECOU!", 120);
        }

        if (boss.vida === 0) {

            iniciarEscalada();
        }
    }

    // ========================================
    // ATUALIZAR CHINELOS
    // ========================================

    function atualizarChinelos() {

        for (const p of boss.chinelos) {

            p.x += p.vx;

            p.y += p.vy;

            p.vida--;

            if (!p.dourado) {

                p.vy += .015;
            }

            // Chinelo comum elimina mini-inimigos.

            if (!p.dourado) {

                for (const e of enemies) {

                    if (

                        e.alive &&

                        colisao(p, e)

                    ) {

                        e.alive = false;

                        p.vida = 0;

                        explosao(

                            e.x + e.w / 2,

                            e.y + e.h / 2,

                            "#f0ca66",

                            10
                        );

                        criaSound("coin");

                        break;
                    }
                }
            }

            if (p.vida <= 0) continue;

            if (colisao(p, corpoBoss())) {

                receberChinelada(p);

                p.vida = 0;
            }

            if (

                p.x < ARENA_INICIO ||

                p.x > ARENA_FIM ||

                p.y > H ||

                p.y < 0

            ) {

                p.vida = 0;

                if (p.dourado && !boss.venceu) {

                    boss.ouroDisponivel = true;

                    mensagem(

                        "ERROU! VOLTE AO TOPO!",

                        100
                    );
                }
            }

            if (

                p.dourado &&

                p.vida <= 0 &&

                !boss.venceu

            ) {

                boss.ouroDisponivel = true;
            }
        }

        boss.chinelos = boss.chinelos.filter(

            p => p.vida > 0
        );
    }

    // ========================================
    // INVOCAR MINI-INIMIGOS
    // ========================================

    function invocarInimigos() {

        const limite =

            boss.fase === 1 ? 3 :

            boss.fase === 2 ? 5 :

            boss.fase === 3 ? 7 : 8;

        const ativos = enemies.filter(

            e => e.alive
        ).length;

        if (ativos >= limite) return;

        const tipos =

            boss.fase === 1

            ? ["mestreSala", "surdo"]

            : boss.fase === 2

            ? [

                "mestreSala",

                "portaBandeira",

                "baiana",

                "surdo"
            ]

            : [

                "mestreSala",

                "portaBandeira",

                "baiana",

                "ritmista",

                "passista",

                "surdo"
            ];

        const quantidade =

            boss.fase >= 3 ? 2 : 1;

        for (

            let i = 0;

            i < quantidade && ativos + i < limite;

            i++

        ) {

            const tipo = tipos[

                Math.floor(Math.random() * tipos.length)
            ];

            let x = 4390 + Math.random() * 480;

            if (Math.abs(x - player.x) < 130) {

                x = player.x < 4650 ? 4860 : 4380;
            }

            if (

                typeof window.criarInimigoCarnaval020

                === "function"

            ) {

                const e = window.criarInimigoCarnaval020(

                    x, tipo
                );

                if (e) {

                    e.chefao020 = true;

                    e.direction =

                        player.x < x ? -1 : 1;
                }

                explosao(

                    x,

                    GROUND - 25,

                    "#b984e5",

                    20
                );
            }
        }
    }

    // ========================================
    // ATAQUE 1: ONDA SONORA
    // ========================================

    function ondaSonora() {

        boss.projeteis.push({

            tipo: "onda",

            x: boss.x - 20,

            y: GROUND - 27,

            w: 32,

            h: 27,

            vx: -(5 + boss.fase * 1.3),

            vy: 0,

            vida: 180
        });
    }

    // ========================================
    // ATAQUE 2: CONFETES ENCANTADOS
    // ========================================

    function confetesAtaque() {

        const quantidade =

            boss.fase >= 3 ? 5 : 3;

        for (let i = 0; i < quantidade; i++) {

            const x = Math.max(

                ARENA_INICIO + 20,

                Math.min(

                    ARENA_FIM - 25,

                    player.x + (i - 2) * 105
                )
            );

            boss.projeteis.push({

                tipo: "confete",

                x,

                y: -30 - i * 25,

                w: 22,

                h: 22,

                vx: 0,

                vy: 3.5 + boss.fase * .8,

                vida: 220
            });
        }
    }

    // ========================================
    // ATAQUE 3: PROJETEIS DIRECIONADOS
    // ========================================

    function ataqueDirecionado() {

        const x = boss.x + 30;

        const y = boss.y + 60;

        const dx = player.x - x;

        const dy = player.y - y;

        const distancia = Math.max(

            1,

            Math.hypot(dx, dy)
        );

        const velocidade = 5 + boss.fase;

        boss.projeteis.push({

            tipo: "nota",

            x,

            y,

            w: 24,

            h: 24,

            vx: dx / distancia * velocidade,

            vy: dy / distancia * velocidade,

            vida: 160
        });
    }

    // ========================================
    // SEQUENCIA DE ATAQUES
    // ========================================

    function escolherAtaque() {

        if (boss.fase === 1) {

            boss.tipoAtaque = 0;

        } else if (boss.fase === 2) {

            boss.tipoAtaque =

                Math.floor(Math.random() * 2);

        } else {

            boss.tipoAtaque =

                Math.floor(Math.random() * 3);
        }

        // Aviso antes do ataque.

        boss.aviso =

            boss.fase === 1 ? 50 :

            boss.fase === 2 ? 40 : 30;

        boss.vulneravel = 0;
    }

    function executarAtaque() {

        if (boss.tipoAtaque === 0) {

            ondaSonora();

            if (boss.fase >= 3) {

                ataqueDirecionado();
            }

        } else if (boss.tipoAtaque === 1) {

            confetesAtaque();

        } else {

            ataqueDirecionado();

            if (boss.fase >= 3) {

                ondaSonora();
            }
        }

        criaSound("jump");

        // Surdo fica exposto depois de atacar.

        if (boss.vida > 0) {

            boss.vulneravel =

                boss.fase === 1 ? 110 :

                boss.fase === 2 ? 85 : 65;
        }

        boss.ataque =

            boss.fase === 1 ? 210 :

            boss.fase === 2 ? 175 :

            boss.fase === 3 ? 140 : 105;
    }

    // ========================================
    // PROJETEIS DO CHEFAO
    // ========================================

    function atualizarProjeteis() {

        for (const p of boss.projeteis) {

            p.x += p.vx;

            p.y += p.vy;

            p.vida--;

            if (

                colisao(player, p) &&

                player.invincible <= 0

            ) {

                p.vida = 0;

                damage();

                if (

                    !running ||

                    lives !== boss.vidasAnterior

                ) break;
            }
        }

        boss.projeteis = boss.projeteis.filter(p =>

            p.vida > 0 &&

            p.x > ARENA_INICIO - 40 &&

            p.x < ARENA_FIM + 40 &&

            p.y < H + 40
        );
    }

    // ========================================
    // REPOSICAO DE MUNICAO
    // ========================================

    function atualizarBags() {

        if (boss.bag) {

            if (colisao(player, boss.bag)) {

                boss.municao = Math.min(

                    18,

                    boss.municao + 6
                );

                explosao(

                    boss.bag.x + 20,

                    boss.bag.y + 20,

                    "#f5cd5b"
                );

                boss.bag = null;

                boss.reposicao = 900;

                criaSound("power");

                mensagem("+6 CHINELOS!", 80);
            }

            return;
        }

        boss.reposicao--;

        if (

            boss.reposicao <= 0 &&

            boss.municao <= 8

        ) {

            const locais = [

                4330, 4490, 4700
            ];

            const x = locais[

                Math.floor(Math.random() * locais.length)
            ];

            boss.bag = {

                x,

                y: GROUND - 40,

                w: 42,

                h: 40
            };
        }
    }

    // ========================================
    // ESCALADA FINAL
    // ========================================

    function iniciarEscalada() {

        boss.fase = 4;

        boss.vulneravel = 0;

        boss.ouroDisponivel = true;

        mensagem(

            "SUBA E PEGUE O CHINELO DE OURO!",

            200
        );

        criaSound("power");

        const estrutura = [

            [4300, 390, 115, "fixa"],

            [4470, 310, 105, "movel"],

            [4320, 235, 100, "fragil"],

            [4500, 155, 105, "movel"],

            [4670, 80, 135, "fixa"]
        ];

        estrutura.forEach(([x, y, w, tipo]) => {

            addPlatform(

                x, y, w, 18,

                "chefaoPlataforma020"
            );

            const p = platforms[platforms.length - 1];

            p.chefao020 = true;

            p.tipoChefao020 = tipo;

            p.baseX020 = x;

            p.baseY020 = y;

            p.tempo020 = 0;

            p.quebrada020 = false;

            p.retorno020 = 0;

            boss.plataformas.push(p);
        });
    }

    // ========================================
    // PLATAFORMAS DA ESCALADA
    // ========================================

    function atualizarEscalada() {

        if (boss.fase !== 4) return;

        for (const p of boss.plataformas) {

            if (p.quebrada020) {

                p.retorno020--;

                if (p.retorno020 <= 0) {

                    p.quebrada020 = false;

                    p.y = p.baseY020;

                    p.tempo020 = 0;
                }

                continue;
            }

            const emCima =

                player.grounded &&

                Math.abs(

                    player.y + player.h - p.y

                ) < 6 &&

                player.x + player.w > p.x &&

                player.x < p.x + p.w;

            if (p.tipoChefao020 === "movel") {

                const anterior = p.x;

                p.x = p.baseX020 +

                    Math.sin(

                        boss.tempo / 45 + p.baseX020

                    ) * 45;

                if (emCima) {

                    player.x += p.x - anterior;
                }
            }

            if (

                p.tipoChefao020 === "fragil" &&

                emCima

            ) {

                p.tempo020++;

                if (p.tempo020 >= 65) {

                    p.quebrada020 = true;

                    p.retorno020 = 180;

                    p.y = H + 500;

                    player.grounded = false;

                    explosao(

                        p.x + p.w / 2,

                        p.baseY020,

                        "#c69a66",

                        15
                    );
                }
            }
        }

        const ouro = {

            x: 4710,

            y: 28,

            w: 44,

            h: 42
        };

        if (

            boss.ouroDisponivel &&

            colisao(player, ouro)

        ) {

            boss.ouroDisponivel = false;

            boss.ouro = true;

            criaSound("power");

            explosao(

                ouro.x + 22,

                ouro.y + 20,

                "#ffe16b",

                45
            );

            mensagem(

                "CHINELO DE OURO! ACERTE O REI!",

                180
            );
        }
    }

    // ========================================
    // VITORIA DEFINITIVA
    // ========================================

    function vencerBoss() {

        if (boss.venceu) return;

        boss.venceu = true;

        boss.finalizando = true;

        boss.tempoFinal = 150;

        boss.projeteis = [];

        boss.chinelos = [];

        enemies = [];

        player.invincible = 999;

        mensagem(

            "O REI DA SAPUCAI FOI DERROTADO!",

            150
        );

        criaSound("win");

        explosao(

            boss.x + BOSS_W / 2,

            boss.y + BOSS_H / 2,

            "#ffe36b",

            100
        );

        if (!modoTeste083) {

            let indice = roupas082.findIndex(

                r => r.nome === "Rei do Rio"
            );

            if (indice < 0) {

                indice = roupas082.length;

                roupas082.push({

                    nome: "Rei do Rio",

                    principal: "#7135a0",

                    secundaria: "#f1c64d",

                    estilo: "gola"
                });
            }

            if (!colecao086.roupas.includes(indice)) {

                colecao086.roupas.push(indice);

                salvarColecao086();
            }

            conquistarFase086(11);

            if (!dados083.fasesConcluidas.includes(11)) {

                dados083.fasesConcluidas.push(11);
            }
        }
    }

    // ========================================
    // DESENHAR O REI DA SAPUCAI
    // ========================================

    function desenharBoss() {

        if (boss.venceu) return;

        ctx.save();

        ctx.translate(boss.x, boss.y);

        const tremor = boss.aviso > 0

            ? Math.sin(frame * .8) * 3

            : 0;

        ctx.translate(tremor, 0);

        // Plumas gigantes.

        for (let i = -4; i <= 4; i++) {

            const movimento =

                Math.sin(frame / 15 + i) * 5;

            poli([

                [63, 70],

                [

                    63 + i * 19,

                    -25 + Math.abs(i) * 9 + movimento

                ],

                [63 + i * 9, 20]

            ], i % 2 ? "#9653c4" : "#e6b744");
        }

        // Pernas.

        r(22, 116, 27, 34, "#68328d");

        r(77, 116, 27, 34, "#68328d");

        r(17, 141, 36, 9, "#d8ad43");

        r(73, 141, 36, 9, "#d8ad43");

        // Corpo.

        r(12, 54, 102, 78, "#7a3ca7");

        r(12, 54, 102, 8, "#e7bd4e");

        r(12, 122, 102, 8, "#e7bd4e");

        // Rosto.

        r(38, 12, 50, 48, "#b98159");

        r(42, 28, 13, 8, "#2a2032");

        r(71, 28, 13, 8, "#2a2032");

        r(49, 30, 4, 4, "#ffe68d");

        r(73, 30, 4, 4, "#ffe68d");

        r(54, 45, 20, 5, "#62384a");

        // Coroa.

        poli([

            [34, 18],

            [29, -5],

            [45, 4],

            [63, -16],

            [81, 4],

            [97, -5],

            [92, 18]

        ], "#efc44e");

        c(63, 5, 6, "#ba4f83");

        // Bracos.

        const braco = boss.aviso > 0

            ? -15

            : Math.sin(frame / 8) * 5;

        r(0, 55 + braco, 20, 45, "#8e4ab5");

        r(106, 55 - braco, 20, 45, "#8e4ab5");

        // Surdo dourado.

        const brilho =

            boss.vulneravel > 0 &&

            boss.vida > 0;

        if (brilho) {

            c(63, 107, 57, "#ffe27233");

            c(63, 107, 47, "#ffe27233");
        }

        r(

            17, 86, 92, 54,

            brilho ? "#f1c54d" : "#a67935"
        );

        r(17, 132, 92, 8, "#e8bf55");

        ctx.fillStyle =

            brilho ? "#fff4bb" : "#d8c59d";

        ctx.beginPath();

        ctx.ellipse(

            63, 86, 46, 12,

            0, 0, Math.PI * 2
        );

        ctx.fill();

        for (let i = 0; i < 6; i++) {

            r(

                25 + i * 15,

                96, 3, 33,

                "#f3d17a"
            );
        }

        if (brilho) {

            txt(

                "ACERTE!",

                63, 78,

                14, "#fff4b0"
            );
        }

        if (boss.aviso > 0) {

            txt("!", 63, -35, 35, "#ffb64f");
        }

        if (boss.vida === 0) {

            txt(

                "ENFRAQUECIDO",

                63, -35,

                13, "#ffe391"
            );
        }

        ctx.restore();
    }

    // ========================================
    // DESENHAR CHINELOS
    // ========================================

    function desenharChinelo(x, y, w, h, dourado) {

        ctx.save();

        ctx.translate(x + w / 2, y + h / 2);

        ctx.rotate(frame / 5);

        if (dourado) {

            c(0, 0, w, "#ffdb5333");

            c(0, 0, w / 1.5, "#ffdb5355");
        }

        r(

            -w / 2,

            -h / 2,

            w, h,

            dourado ? "#edbd43" : "#4e9ac9"
        );

        ctx.strokeStyle =

            dourado ? "#fff1a4" : "#d5edff";

        ctx.lineWidth = 3;

        ctx.beginPath();

        ctx.moveTo(-w / 4, -h / 2);

        ctx.lineTo(0, h / 3);

        ctx.lineTo(w / 4, -h / 2);

        ctx.stroke();

        ctx.restore();
    }

    // ========================================
    // DESENHAR ATAQUES
    // ========================================

    function desenharProjeteis() {

        for (const p of boss.projeteis) {

            if (p.tipo === "onda") {

                ctx.strokeStyle = "#e9ba53";

                ctx.lineWidth = 4;

                for (let i = 0; i < 3; i++) {

                    ctx.beginPath();

                    ctx.arc(

                        p.x + 20,

                        p.y + 15,

                        6 + i * 7,

                        Math.PI - .8,

                        Math.PI + .8
                    );

                    ctx.stroke();
                }

            } else if (p.tipo === "confete") {

                c(

                    p.x + 11,

                    p.y + 11,

                    16,

                    "#ef8d4333"
                );

                r(

                    p.x, p.y,

                    p.w, p.h,

                    "#e58d4d"
                );

                r(

                    p.x + 5,

                    p.y + 5,

                    12, 12,

                    "#ffe098"
                );

            } else {

                c(

                    p.x + 12,

                    p.y + 12,

                    16,

                    "#b56fe855"
                );

                txt(

                    "♪",

                    p.x + 12,

                    p.y + 21,

                    27,

                    "#f0b6ff"
                );
            }
        }
    }

    // ========================================
    // HUD DA BATALHA
    // ========================================

    function desenharHUD() {

        r(210, 48, 540, 72, "#181526ee");

        r(210, 48, 540, 3, "#dfb64f");

        txt(

            "REI DA SAPUCAI",

            W / 2, 69,

            17, "#f7d36b"
        );

        for (let i = 0; i < MAX_VIDA; i++) {

            r(

                238 + i * 54,

                80, 48, 13,

                i < boss.vida

                    ? "#ce5263"

                    : "#4c354d"
            );
        }

        const nomes = [

            "",

            "O DESFILE",

            "BATERIA FURIOSA",

            "O CAOS",

            "A APOTEOSE"
        ];

        txt(

            nomes[boss.fase],

            W / 2, 110,

            12, "#ffffff"
        );

        r(18, 130, 165, 52, "#181526dd");

        txt(

            "CHINELOS: " + boss.municao,

            100, 150,

            14, "#ffe18a"
        );

        txt(

            "SHIFT OU X",

            100, 169,

            11, "#ffffff"
        );

        if (boss.ouro) {

            r(18, 190, 165, 38, "#bc8a2e");

            txt(

                "CHINELO DE OURO!",

                100, 214,

                12, "#fff4c4"
            );
        }

        if (boss.tempoMensagem > 0) {

            r(

                W / 2 - 260,

                H - 58,

                520, 32,

                "#191525ee"
            );

            txt(

                boss.mensagem,

                W / 2,

                H - 37,

                15,

                "#ffe28b"
            );
        }
    }

    // ========================================
    // DESENHAR PLATAFORMAS
    // ========================================

    const plataformaAnterior = drawPlatform;

    drawPlatform = function (p) {

        if (!p.chefao020) {

            return plataformaAnterior(p);
        }

        if (p.quebrada020) return;

        const cor =

            p.tipoChefao020 === "movel"

            ? "#ba9145"

            : p.tipoChefao020 === "fragil"

            ? "#a16c60"

            : "#8355a8";

        r(p.x, p.y, p.w, p.h, cor);

        r(p.x, p.y, p.w, 4, "#e9c96b");

        if (p.tipoChefao020 === "fragil") {

            for (let i = 10; i < p.w; i += 25) {

                r(

                    p.x + i,

                    p.y + 5,

                    3, 10,

                    "#59394b"
                );
            }

            if (p.tempo020 > 35) {

                r(

                    p.x, p.y,

                    p.w, p.h,

                    "#ff603955"
                );
            }
        }
    };

    // ========================================
    // ATUALIZAR BATALHA
    // ========================================

    function atualizarBoss() {

        boss.tempo++;

        if (boss.tempoMensagem > 0) {

            boss.tempoMensagem--;
        }

        if (boss.finalizando) {

            boss.tempoFinal--;

            if (boss.tempoFinal <= 0) {

                boss.finalizando = false;

                finalizarCampanha();

                return;
            }

        } else {

            verificarAtaqueMobile();

            boss.recarga = Math.max(

                0, boss.recarga - 1
            );

            boss.vulneravel = Math.max(

                0, boss.vulneravel - 1
            );

            // Ataques com aviso.

            if (boss.aviso > 0) {

                boss.aviso--;

                if (boss.aviso === 0) {

                    executarAtaque();
                }

            } else {

                boss.ataque--;

                if (boss.ataque <= 0) {

                    escolherAtaque();
                }
            }

            // Invocacoes.

            boss.invocacao--;

            if (boss.invocacao <= 0) {

                invocarInimigos();

                boss.invocacao =

                    boss.fase === 1 ? 240 :

                    boss.fase === 2 ? 190 :

                    boss.fase === 3 ? 150 : 120;
            }

            atualizarChinelos();

            if (!boss.venceu) {

                atualizarProjeteis();

                atualizarBags();

                atualizarEscalada();
            }

            if (

                !boss.venceu &&

                player.invincible <= 0 &&

                colisao(player, corpoBoss())

            ) {

                damage();
            }

            // Mantem inimigos dentro da arena.

            for (const e of enemies) {

                if (!e.alive) continue;

                if (e.x < ARENA_INICIO + 15) {

                    e.x = ARENA_INICIO + 15;

                    e.direction = 1;
                }

                if (e.x > ARENA_FIM - e.w) {

                    e.x = ARENA_FIM - e.w;

                    e.direction = -1;
                }
            }
        }

        // Particulas.

        for (const p of boss.efeitos) {

            p.x += p.vx;

            p.y += p.vy;

            p.vy += .18;

            p.vida--;
        }

        boss.efeitos = boss.efeitos.filter(

            p => p.vida > 0
        );
    }

    // ========================================
    // INTEGRACAO COM UPDATE PRINCIPAL
    // ========================================

    const atualizarAnterior = update;

    update = function (...args) {

        atualizarAnterior(...args);

        if (

            !faseSambodromo020 ||

            !running

        ) return;

        if (!boss.ativo) {

            verificarBagInicial();

            if (player.x >= ENTRADA) {

                iniciarBoss();
            }

            return;
        }

        if (lives < boss.vidasAnterior) {

            if (lives > 0) {

                reiniciarBoss();
            }

            return;
        }

        // Arena fechada.

        player.x = Math.max(

            ARENA_INICIO + 8,

            Math.min(

                ARENA_FIM - player.w,

                player.x
            )
        );

        camera = WORLD_WIDTH - W;

        atualizarBoss();
    };

    // ========================================
    // INTEGRACAO COM DRAW PRINCIPAL
    // ========================================

    const drawAnterior = draw;

    draw = function (...args) {

        drawAnterior(...args);

        if (

            !faseSambodromo020 ||

            !running

        ) return;

        ctx.save();

        ctx.translate(-camera, 0);

        if (!boss.ativo) {

            if (boss.bagInicial) {

                desenharBag(

                    4160,

                    GROUND - 40,

                    true
                );
            }

        } else {

            // Portao da arena.

            r(

                ARENA_INICIO - 8,

                0,

                12,

                GROUND,

                "#7956a7"
            );

            for (let y = 0; y < GROUND; y += 30) {

                r(

                    ARENA_INICIO - 8,

                    y,

                    12, 4,

                    "#e6c05b"
                );
            }

            desenharBoss();

            desenharProjeteis();

            if (boss.bag) {

                desenharBag(

                    boss.bag.x,

                    boss.bag.y
                );
            }

            if (boss.ouroDisponivel) {

                const y =

                    28 + Math.sin(frame / 12) * 4;

                desenharChinelo(

                    4710,

                    y,

                    44, 20,

                    true
                );

                txt(

                    "PODER LENDARIO",

                    4732,

                    18,

                    11,

                    "#ffe391"
                );
            }

            for (const p of boss.chinelos) {

                desenharChinelo(

                    p.x, p.y,

                    p.w, p.h,

                    p.dourado
                );
            }

            for (const p of boss.efeitos) {

                ctx.globalAlpha = Math.min(

                    1, p.vida / 20
                );

                r(p.x, p.y, 5, 5, p.cor);
            }

            ctx.globalAlpha = 1;
        }

        ctx.restore();

        if (boss.ativo) {

            desenharHUD();
        }
    };

    // ========================================
    // FINAL DA CAMPANHA
    // ========================================

    const finalizarAnterior = finishGame;

    function finalizarCampanha() {

        // O Sambodromo bloqueava o final
        // enquanto o chefao nao existia.

        const estadoAnterior = faseSambodromo020;

        faseSambodromo020 = false;

        try {

            finalizarAnterior(true);

        } finally {

            faseSambodromo020 = estadoAnterior;
        }

        boss.ativo = false;
    }

    finishGame = function (venceu, ...args) {

        if (

            faseSambodromo020 &&

            venceu

        ) {

            if (boss.venceu) return;

            if (!boss.ativo) {

                iniciarBoss();
            }

            return;
        }

        return finalizarAnterior(venceu, ...args);
    };

    // ========================================
    // CARREGAR FASE
    // ========================================

    const carregarAnterior = loadLevel;

    loadLevel = function (...args) {

        const estavaNaBatalha =

            boss.ativo &&

            faseSambodromo020;

        const vidasAntes = boss.vidasAnterior;

        carregarAnterior(...args);

        limparBoss();

        if (faseSambodromo020) {

            prepararCheckpoint();

            if (

                estavaNaBatalha &&

                lives < vidasAntes &&

                lives > 0

            ) {

                reiniciarBoss();
            }
        }
    };

    // ========================================
    // ATALHO DE TESTE
    // ========================================

    window.addEventListener("keydown", e => {

        if (

            e.code === "KeyG" &&

            !e.repeat &&

            modoTeste083 &&

            faseSambodromo020 &&

            running &&

            !boss.ativo

        ) {

            e.preventDefault();

            iniciarBoss();
        }
    });

    console.log(

        "SUPER CRIA 0.20.3 - REI DA SAPUCAI OK!"
    );

})();
