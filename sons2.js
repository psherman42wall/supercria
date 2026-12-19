
// ============================================
// SUPER CRIA 0.15.4 - OS SONS DO RIO 2.0
// ============================================

(function () {

    const frases = {

        1: [
            "Aí, cria! Vai ter churrasco mais tarde!",
            "Olha o gás!",
            "Pega a visão, menor!",
            "Bom dia, vizinhança!",
            "Bora jogar uma bola?"
        ],

        2: [
            "Vai querer o degradê ou o reflexo?",
            "Próximo! Pode sentar na cadeira!",
            "Hoje vai sair na régua!",
            "Ficou brabo esse corte!"
        ],

        3: [
            "Anda, meu parceiro!",
            "Vai descer no próximo?",
            "Central! Central! Últimas vagas!",
            "Olha o trânsito, meu amigo!"
        ],

        4: [
            "Olha o mate gelado!",
            "Biscoito Globo! Doce e salgado!",
            "Água de coco! Geladinha!",
            "Olha o queijo coalho!",
            "Olha o açaí!",
            "Vai uma canga aí?"
        ],

        5: [
            "É campeão! É campeão!",
            "Vamo, meu time!",
            "Gooooool!",
            "Eu acredito!",
            "Vamos pra cima!"
        ],

        6: [
            "Olha que vista maravilhosa!",
            "Bora tirar uma foto!",
            "O Rio de Janeiro é lindo!",
            "Olha o macaquinho ali!"
        ],

        7: [
            "Olha a tapioca quentinha!",
            "Chegue mais, meu rei!",
            "Bora dançar um forrozinho!",
            "Tem caju, manga e rapadura!",
            "Olha a carne de sol!",
            "Pode chegar, freguesia!",
            "Oxente, que feira boa!"
        ]

        8: [
    "Olha a promoção do Mercadão!",
    "Pode chegar, freguesia!",
    "Hoje tem baile no viaduto!",
    "Bora pro charme!",
    "Madureira é bom demais!"
],

9: [
    "Atencao, passageiros!",
    "Proxima estacao, Central!",
    "Aguarde a abertura das portas!",
    "Bem-vindo ao Metro Rio!",
    "Boa viagem!"
],

10: [
    "Olha a promocao!",
    "Chega mais, fregues!",
    "Tem de tudo aqui!",
    "Bem-vindo ao Saara!",
    "Olha o precinho!"
],
    };

    const escolher = lista =>
        lista[Math.floor(Math.random() * lista.length)];

    const aleatorio = (a, b) =>
        a + Math.random() * (b - a);

    // ========================================
    // CONFIGURACOES
    // ========================================

    let volumeVoz = .65;

    try {

        const salvo = localStorage.getItem(
            "super_cria_voz_0154"
        );

        if (salvo !== null) {

            volumeVoz = Math.max(
                0,
                Math.min(1, Number(salvo) || 0)
            );
        }

    } catch (erro) {}

    let vozes = [];
    let falando = false;
    let falaAtual = null;
    let ultimaFrase = "";
    let proximaFala = 0;
    let ultimaFase = -1;

    const possuiVoz =
        "speechSynthesis" in window &&
        "SpeechSynthesisUtterance" in window;

    function carregarVozes() {

        if (!possuiVoz) return;

        vozes = speechSynthesis.getVoices()
            .filter(v =>
                v.lang.toLowerCase()
                    .replace("_", "-") === "pt-br"
            );
    }

    if (possuiVoz) {

        carregarVozes();

        speechSynthesis.addEventListener(
            "voiceschanged",
            carregarVozes
        );
    }

    // ========================================
    // VOZES DOS PERSONAGENS
    // ========================================

    function pararVoz() {

        if (!possuiVoz) return;

        if (falando || falaAtual) {

            falaAtual = null;
            falando = false;

            speechSynthesis.cancel();
        }
    }

    function falar(texto, fase) {

        if (
            !possuiVoz ||
            !soundEnabled ||
            volumeVoz <= 0 ||
            falando ||
            speechSynthesis.speaking
        ) return;

        const fala =
            new SpeechSynthesisUtterance(texto);

        fala.lang = "pt-BR";

        if (vozes.length) {

            fala.voice = escolher(vozes);
        }

        fala.volume = volumeVoz;

        fala.rate = aleatorio(.90, 1.12);

        fala.pitch = aleatorio(.82, 1.18);

        // Ambulantes falando mais animados.

        if (fase === 4 || fase === 7) {

            fala.rate = aleatorio(.88, 1.04);
            fala.pitch = aleatorio(.90, 1.15);
        }

        // Torcedor empolgado.

        if (fase === 5) {

            fala.rate = 1.12;
            fala.pitch = 1.08;
        }

        falaAtual = fala;
        falando = true;

        fala.onend = fala.onerror = () => {

            if (falaAtual === fala) {

                falando = false;
                falaAtual = null;
            }
        };

        speechSynthesis.speak(fala);
    }

    // ========================================
    // DETECCAO DOS MINIGAMES
    // ========================================

    function feiraNinjaAtiva() {

        const container = document.getElementById(
            "game-container"
        );

        const menu = document.getElementById(
            "menu"
        );

        return container.classList.contains(
            "feiraNinja015"
        ) && getComputedStyle(menu).display === "none";
    }

    function faseAudio() {

        if (feiraNinjaAtiva()) return 107;

        if (tocandoFestival011()) return 101;

        if (!running) return 0;

        return faseAtual083();
    }

    // ========================================
    // BUZINAS E MOTORES
    // ========================================

    function buzina(t, grave = false) {

        const frequencias = grave
            ? [185, 247]
            : [349, 440];

        frequencias.forEach(f => {

            nota085(
                f,
                grave ? .65 : .28,
                .23,
                "sawtooth",
                canalAmbiente085,
                t
            );
        });
    }

    function transito(t) {

        // Motor passando.

        nota085(
            65, 2.2, .22,
            "triangle",
            canalAmbiente085,
            t, 145
        );

        ruido085(
            2.3, .28, 380,
            "lowpass",
            canalAmbiente085,
            t
        );

        // Buzinas aleatorias.

        if (Math.random() < .75) {

            buzina(t + .35);

            if (Math.random() < .5) {

                buzina(t + .8);
            }
        }

        // Buzina de onibus.

        if (Math.random() < .3) {

            buzina(t + 1.2, true);
        }

        // Freio pneumatico.

        if (Math.random() < .4) {

            ruido085(
                .65, .30, 2600,
                "bandpass",
                canalAmbiente085,
                t + 1.1
            );
        }
    }

    // ========================================
    // ONDAS DE COPACABANA
    // ========================================

    function ondas(t) {

        ruido085(
            4.5, .65, 550,
            "lowpass",
            canalAmbiente085,
            t
        );

        ruido085(
            2.8, .32, 1400,
            "bandpass",
            canalAmbiente085,
            t + .5
        );

        ruido085(
            1.6, .20, 3500,
            "highpass",
            canalAmbiente085,
            t + 1.2
        );

        // Gaivotas.

        if (Math.random() < .45) {

            for (let i = 0; i < 2; i++) {

                nota085(
                    1450, .35, .15,
                    "sine",
                    canalAmbiente085,
                    t + i * .45,
                    780
                );
            }
        }
    }

    // ========================================
    // TORCIDA DO MARACANA
    // ========================================

    function torcida(t) {

        ruido085(
            5, .60, 750,
            "bandpass",
            canalAmbiente085,
            t
        );

        ruido085(
            4.5, .35, 350,
            "lowpass",
            canalAmbiente085,
            t
        );

        // Palmas ritmadas.

        for (let i = 0; i < 8; i++) {

            ruido085(
                .13, .25, 1900,
                "bandpass",
                canalAmbiente085,
                t + i * .36
            );
        }

        // Tambores da arquibancada.

        for (let i = 0; i < 4; i++) {

            nota085(
                115, .22, .26,
                "sine",
                canalAmbiente085,
                t + i * .72,
                45
            );
        }

        // Apito.

        if (Math.random() < .35) {

            nota085(
                2400, .38, .10,
                "sine",
                canalAmbiente085,
                t + 1.3,
                2800
            );
        }
    }

    // ========================================
    // CORCOVADO - NATUREZA
    // ========================================

    function natureza(t) {

        ruido085(
            4, .20, 950,
            "lowpass",
            canalAmbiente085,
            t
        );

        // Passaros com cantos variados.

        for (let i = 0; i < 5; i++) {

            nota085(
                aleatorio(1400, 2600),
                aleatorio(.10, .22),
                .15,
                "sine",
                canalAmbiente085,
                t + i * .24,
                aleatorio(1900, 3400)
            );
        }

        // Folhas balancando.

        ruido085(
            2.8, .15, 3800,
            "highpass",
            canalAmbiente085,
            t + .6
        );
    }

    // ========================================
    // AMBIENTE DA FEIRA
    // ========================================

    function ambienteFeira(t) {

        // Murmurio estilizado de pessoas.

        ruido085(
            4.5, .28, 850,
            "bandpass",
            canalAmbiente085,
            t
        );

        // Caixas e objetos sendo movimentados.

        if (Math.random() < .5) {

            for (let i = 0; i < 3; i++) {

                nota085(
                    aleatorio(100, 180),
                    .09, .12,
                    "triangle",
                    canalAmbiente085,
                    t + i * .23,
                    65
                );
            }
        }

        // Triangulo distante.

        nota085(
            3400, .35, .07,
            "sine",
            canalAmbiente085,
            t + 1.2
        );
    }

    // ========================================
    // COMUNIDADE E BARBEARIA
    // ========================================

    function comunidade(t) {

        ambienteComunidade085(t);

        ruido085(
            3, .12, 700,
            "bandpass",
            canalAmbiente085,
            t
        );

        if (Math.random() < .3) {

            nota085(
                100, 1.5, .18,
                "triangle",
                canalAmbiente085,
                t, 180
            );
        }
    }

    function barbearia(t) {

        ambienteBarbearia085(t);

        ruido085(
            3, .10, 900,
            "bandpass",
            canalAmbiente085,
            t
        );
    }

    // ========================================
    // INSTRUMENTO - SANFONA SINTETIZADA
    // ========================================

    function sanfona(n, t, duracao = .20) {

        const freq = midi085(n);

        nota085(
            freq, duracao, .15,
            "triangle",
            canalMusica085,
            t
        );

        nota085(
            freq * 1.004, duracao, .055,
            "sawtooth",
            canalMusica085,
            t
        );

        nota085(
            freq * .996, duracao, .045,
            "sawtooth",
            canalMusica085,
            t
        );

        nota085(
            freq * 2, duracao, .025,
            "triangle",
            canalMusica085,
            t
        );
    }

    // ========================================
    // TRIANGULO
    // ========================================

    function triangulo(t, forte) {

        [3100, 4370, 5800].forEach(f => {

            nota085(
                f,
                forte ? .16 : .055,
                forte ? .025 : .012,
                "sine",
                canalMusica085,
                t
            );
        });
    }

    // ========================================
    // ZABUMBA
    // ========================================

    function zabumba(t, grave) {

        if (grave) {

            nota085(
                120, .19, .38,
                "sine",
                canalMusica085,
                t, 45
            );

        } else {

            ruido085(
                .08, .20, 1300,
                "bandpass",
                canalMusica085,
                t
            );
        }
    }

    // ========================================
    // FORRO ORIGINAL DA FEIRA
    // ========================================

    function musicaForro(p, t, compasso) {

        const melodias = [

            [
                69, null, 72, 74,
                76, null, 74, 72,
                69, 67, 69, null,
                72, 74, 72, null
            ],

            [
                67, null, 69, 72,
                74, 72, 69, null,
                67, 64, 67, 69,
                72, null, 69, null
            ],

            [
                65, null, 69, 72,
                77, 76, 72, null,
                69, 72, 69, 65,
                67, null, 69, null
            ],

            [
                67, 69, 71, 74,
                79, null, 74, 71,
                69, 67, 64, 67,
                69, null, null, null
            ]
        ];

        const melodia = melodias[compasso % 4];

        if (melodia[p] !== null) {

            sanfona(melodia[p], t, .16);
        }

        const acordes = [
            [57, 60, 64],
            [55, 59, 62],
            [53, 57, 60],
            [55, 59, 62]
        ];

        const acorde = acordes[compasso % 4];

        if ([0, 8].includes(p)) {

            zabumba(t, true);

            baixo085(acorde[0] - 12, t, .25);
        }

        if ([4, 12].includes(p)) {

            zabumba(t, false);

            baixo085(acorde[2] - 12, t, .18);
        }

        if ([2, 6, 10, 14].includes(p)) {

            acorde.forEach(n => {

                nota085(
                    midi085(n), .11, .05,
                    "triangle",
                    canalMusica085,
                    t
                );
            });
        }

        triangulo(t, p % 2 === 0);
    }

    // ========================================
    // MUSICA ORIGINAL DO CORCOVADO
    // ========================================

    function musicaCorcovado(p, t, compasso) {

        const acordes = [
            [60, 64, 67, 71],
            [57, 60, 64, 67],
            [53, 57, 60, 64],
            [55, 59, 62, 65]
        ];

        const acorde = acordes[compasso % 4];

        if (p % 2 === 0) {

            const n = acorde[
                Math.floor(p / 2) % acorde.length
            ];

            nota085(
                midi085(n + 12),
                .42, .09,
                "sine",
                canalMusica085,
                t
            );
        }

        if ([0, 6, 10].includes(p)) {

            acorde085(acorde, t, .55);
        }

        if ([0, 8].includes(p)) {

            baixo085(acorde[0] - 24, t, .5);
        }

        if ([4, 12].includes(p)) {

            chimbal085(t, .045);
        }
    }

    // ========================================
    // SUBSTITUIR AMBIENTES ANTIGOS
    // ========================================

    const comunidadeOriginal =
        ambienteComunidade085;

    const barbeariaOriginal =
        ambienteBarbearia085;

    ambienteComunidade085 = function (t) {

        comunidadeOriginal(t);

        ruido085(
            3, .16, 700,
            "bandpass",
            canalAmbiente085,
            t
        );
    };

    ambienteBarbearia085 = function (t) {

        barbeariaOriginal(t);

        ruido085(
            3, .12, 900,
            "bandpass",
            canalAmbiente085,
            t
        );
    };

    ambienteAvenida085 = transito;
    ambientePraia085 = ondas;
    ambienteMaracana010 = torcida;

    // ========================================
    // NOVO CONTROLADOR DE AUDIO
    // ========================================

    
// ============================================
// MADUREIRA - CHARME ORIGINAL
// ============================================

function musicaMadureira016(p, t, compasso) {

    const acordes = [

        [57, 60, 64, 67, 71],
        [53, 57, 60, 64, 67],
        [60, 64, 67, 71, 74],
        [55, 59, 62, 65, 69]
    ];

    const acorde = acordes[compasso % 4];

    // Bateria R&B.

    if ([0, 6, 8, 11].includes(p)) {

        nota085(
            110, .20, .40,
            "sine",
            canalMusica085,
            t, 43
        );
    }

    if ([4, 12].includes(p)) {

        ruido085(
            .14, .23, 1700,
            "bandpass",
            canalMusica085,
            t
        );

        ruido085(
            .08, .12, 3500,
            "highpass",
            canalMusica085,
            t + .015
        );
    }

    if (p % 2 === 0) {

        chimbal085(
            t,
            p % 4 === 0 ? .075 : .035
        );
    }

    // Contrabaixo com groove.

    const linhaBaixo = [

        acorde[0] - 24,
        null,
        null,
        acorde[0] - 12,

        null,
        acorde[2] - 24,
        acorde[0] - 24,
        null,

        acorde[0] - 24,
        null,
        acorde[2] - 24,
        null,

        null,
        acorde[1] - 24,
        null,
        acorde[0] - 24
    ];

    if (linhaBaixo[p] !== null) {

        nota085(
            midi085(linhaBaixo[p]),
            .27, .28,
            "triangle",
            canalMusica085,
            t
        );
    }

    // Piano eletrico sintetizado.

    if ([0, 3, 7, 10, 14].includes(p)) {

        acorde.forEach((n, i) => {

            const freq = midi085(n);

            nota085(
                freq,
                .48,
                .055,
                "sine",
                canalMusica085,
                t + i * .008
            );

            nota085(
                freq * 2,
                .17,
                .015,
                "triangle",
                canalMusica085,
                t + i * .008
            );
        });
    }

    // Melodia original.

    const melodias = [

        [
            76, null, 79, null,
            81, null, 79, 76,
            null, 72, null, 76,
            74, null, 72, null
        ],

        [
            72, null, 76, null,
            77, null, 76, 72,
            null, 69, null, 72,
            76, null, 72, null
        ],

        [
            79, null, 76, null,
            74, null, 76, 79,
            null, 83, null, 79,
            76, null, 74, null
        ],

        [
            74, null, 77, null,
            79, null, 77, 74,
            null, 71, null, 74,
            72, null, 71, null
        ]
    ];

    const n = melodias[compasso % 4][p];

    if (n !== null) {

        nota085(
            midi085(n),
            .25, .075,
            "triangle",
            canalMusica085,
            t
        );
    }
}

function ambienteMadureira016(t) {

    // Movimento do comercio.

    ruido085(
        4, .28, 800,
        "bandpass",
        canalAmbiente085,
        t
    );

    // Veiculos distantes.

    if (Math.random() < .45) {

        nota085(
            85, 1.8, .12,
            "triangle",
            canalAmbiente085,
            t, 140
        );
    }

    // Palmas e movimento do baile.

    if (Math.random() < .6) {

        for (let i = 0; i < 4; i++) {

            ruido085(
                .09, .14, 1900,
                "bandpass",
                canalAmbiente085,
                t + i * .62
            );
        }
    }
}


// ============================================
// TRILHA ORIGINAL - TRILHOS CARIOCAS
// ============================================

function musicaTrilhos017(p, t, compasso) {

    const acordes = [

        [57, 60, 64, 67],

        [53, 57, 60, 64],

        [60, 64, 67, 71],

        [55, 59, 62, 65]
    ];

    const acorde = acordes[compasso % 4];

    // Bumbo.

    if ([0, 8, 10].includes(p)) {

        nota085(

            115, .19, .32,

            "sine",

            canalMusica085,

            t, 43
        );
    }

    // Percussao.

    if ([4, 12].includes(p)) {

        ruido085(

            .11, .20, 2100,

            "bandpass",

            canalMusica085,

            t
        );
    }

    if (p % 2 === 0) {

        chimbal085(t, .045);
    }

    // Ritmo mecanico.

    if ([2, 6, 10, 14].includes(p)) {

        ruido085(

            .045, .075, 850,

            "bandpass",

            canalMusica085,

            t
        );
    }

    // Contrabaixo.

    const baixo = [

        acorde[0] - 24,

        null,

        acorde[0] - 12,

        null,

        acorde[2] - 24,

        null,

        acorde[0] - 24,

        null,

        acorde[0] - 24,

        null,

        acorde[2] - 24,

        null,

        acorde[1] - 24,

        null,

        acorde[0] - 24,

        null
    ];

    if (baixo[p] !== null) {

        nota085(

            midi085(baixo[p]),

            .20, .23,

            "triangle",

            canalMusica085,

            t
        );
    }

    // Sintetizador melodico.

    const melodia = [

        76, null, 79, 81,

        null, 79, 76, null,

        72, null, 74, 76,

        null, 79, 74, null
    ];

    if (melodia[p] !== null) {

        nota085(

            midi085(melodia[p]),

            .20, .07,

            "triangle",

            canalMusica085,

            t
        );
    }

    // Acordes.

    if ([0, 6, 12].includes(p)) {

        acorde.forEach((n, i) => {

            nota085(

                midi085(n),

                .35, .045,

                "sine",

                canalMusica085,

                t + i * .012
            );
        });
    }
}

function ambienteTrilhos017(t) {

    // Som distante dos trens.

    ruido085(

        3.5, .25, 380,

        "bandpass",

        canalAmbiente085,

        t
    );

    // Sinal sonoro da estacao.

    if (Math.random() < .35) {

        [72, 76, 79].forEach((n, i) => {

            nota085(

                midi085(n),

                .22, .10,

                "sine",

                canalAmbiente085,

                t + i * .18
            );
        });
    }
}

function musicaCentro019(p, t, compasso) {

    const acordes = [

        [60, 64, 67, 69],

        [57, 60, 64, 67],

        [62, 65, 69, 72],

        [55, 59, 62, 65]
    ];

    const acorde = acordes[compasso % 4];

    // Surdo.

    if ([0, 8, 10].includes(p)) {

        nota085(

            105, .22, .35,

            "sine",

            canalMusica085,

            t, 43
        );
    }

    // Caixa.

    if ([4, 12].includes(p)) {

        ruido085(

            .10, .18, 2100,

            "bandpass",

            canalMusica085, t
        );
    }

    // Pandeiro.

    if (p % 2 === 0) {

        ruido085(

            .045, .065, 6800,

            "highpass",

            canalMusica085, t
        );
    }

    // Tamborim.

    if ([3, 6, 7, 11, 14, 15].includes(p)) {

        nota085(

            850, .045, .045,

            "triangle",

            canalMusica085, t
        );
    }

    // Baixo.

    if ([0, 3, 6, 8, 11, 14].includes(p)) {

        const n =

            acorde[p % 2 === 0 ? 0 : 2] - 24;

        nota085(

            midi085(n),

            .20, .25,

            "triangle",

            canalMusica085, t
        );
    }

    // Cavaquinho sintetizado.

    if ([2, 5, 7, 10, 13, 15].includes(p)) {

        acorde.forEach((n, i) => {

            nota085(

                midi085(n + 12),

                .10, .045,

                "triangle",

                canalMusica085,

                t + i * .009
            );
        });
    }

    const melodias = [

        [76, null, 79, 81, null, 79, 76, null,
         74, null, 76, 79, null, 76, 72, null],

        [72, null, 76, 79, null, 76, 72, null,
         69, null, 72, 76, null, 72, 69, null],

        [77, null, 81, 84, null, 81, 77, null,
         74, null, 77, 81, null, 77, 74, null],

        [74, null, 77, 79, null, 77, 74, null,
         71, null, 74, 77, null, 74, 71, null]
    ];

    const n = melodias[compasso % 4][p];

    if (n !== null) {

        nota085(

            midi085(n),

            .17, .065,

            "triangle",

            canalMusica085, t
        );
    }
}

function ambienteCentro019(t) {

    // Movimento urbano.

    ruido085(

        3.5, .16, 420,

        "bandpass",

        canalAmbiente085, t
    );

    // Sons distantes da cidade.

    if (Math.random() < .25) {

        nota085(

            320, .20, .045,

            "sine",

            canalAmbiente085,

            t + .5
        );
    }
}

    const trilhas = {

        1: {
            bpm: 130,
            tocar: musicaComunidade085,
            ambiente: ambienteComunidade085,
            intervalo: 4
        },

        2: {
            bpm: 100,
            tocar: musicaBarbearia085,
            ambiente: ambienteBarbearia085,
            intervalo: 4
        },

        3: {
            bpm: 112,
            tocar: musicaAvenida085,
            ambiente: transito,
            intervalo: 3
        },

        4: {
            bpm: 92,
            tocar: musicaPraia085,
            ambiente: ondas,
            intervalo: 4
        },

        5: {
            bpm: 138,
            tocar: musicaMaracana010,
            ambiente: torcida,
            intervalo: 4.5
        },

        6: {
            bpm: 84,
            tocar: musicaCorcovado,
            ambiente: natureza,
            intervalo: 4
        },

        7: {
            bpm: 116,
            tocar: musicaForro,
            ambiente: ambienteFeira,
            intervalo: 4
        },

        101: {
            bpm: 145,
            tocar: musicaPipas011,
            ambiente: ambientePipas011,
            intervalo: 4
        },

        107: {
            bpm: 152,
            tocar: musicaForro,
            ambiente: ambienteFeira,
            intervalo: 5
        },

        8: {
    bpm: 96,
    tocar: musicaMadureira016,
    ambiente: ambienteMadureira016,
    intervalo: 4
},

9: {
    bpm: 118,
    tocar: musicaTrilhos017,
    ambiente: ambienteTrilhos017,
    intervalo: 5
},

10: {

    bpm: 124,

    tocar: musicaCentro019,

    ambiente: ambienteCentro019,

    intervalo: 4
},
    };

    // ========================================
    // VOLUMES
    // ========================================

    aplicarVolumes085 = function () {

        if (!audio085) return;

        const ativo =
            faseAudio() !== 0 &&
            soundEnabled &&
            !document.hidden;

        const t = audio085.currentTime;

        canalMusica085.gain.setTargetAtTime(
            ativo ? volumes085.musica : 0,
            t, .12
        );

        canalAmbiente085.gain.setTargetAtTime(
            ativo ? volumes085.ambiente : 0,
            t, .12
        );

        canalEfeitos085.gain.setTargetAtTime(
            soundEnabled ? volumes085.efeitos : 0,
            t, .03
        );
    };

    function atualizarSons2() {

        const fase = faseAudio();

        if (
            !audio085 ||
            !audioLiberado085 ||
            audio085.state !== "running" ||
            !soundEnabled ||
            document.hidden ||
            fase === 0
        ) {

            pararVoz();

            ultimaFase = -1;

            if (audio085) {

                aplicarVolumes085();
            }

            return;
        }

        aplicarVolumes085();

        const agora = audio085.currentTime;

        const trilha = trilhas[fase] || trilhas[1];

        if (fase !== ultimaFase) {

            pararVoz();

            ultimaFase = fase;

            faseSonora085 = fase;

            passoMusical085 = 0;

            proximaNota085 = agora + .05;

            proximoAmbiente085 = agora + .3;

            proximaFala = agora + 2;

            ultimaFrase = "";
        }

        const intervalo = 60 / trilha.bpm / 4;

        if (proximaNota085 < agora - .4) {

            proximaNota085 = agora + .02;
        }

        let limite = 0;

        while (
            proximaNota085 < agora + .12 &&
            limite < 8
        ) {

            if (volumes085.musica > 0) {

                trilha.tocar(
                    passoMusical085 % 16,
                    proximaNota085,
                    Math.floor(passoMusical085 / 16)
                );
            }

            passoMusical085++;

            proximaNota085 += intervalo;

            limite++;
        }

        // Ambiente.

        if (agora >= proximoAmbiente085) {

            if (volumes085.ambiente > 0) {

                trilha.ambiente(agora);
            }

            proximoAmbiente085 =
                agora + trilha.intervalo;
        }

        // Vozes aleatorias sem repeticao imediata.

        const faseVoz = fase === 107 ? 7 : fase;

        const lista = frases[faseVoz];

        if (
            lista &&
            agora >= proximaFala &&
            !falando
        ) {

            const disponiveis = lista.filter(
                frase => frase !== ultimaFrase
            );

            const frase = escolher(disponiveis);

            ultimaFrase = frase;

            falar(frase, faseVoz);

            proximaFala = agora + aleatorio(7, 14);
        }
    }

    // ========================================
    // NOVO CONTROLE DE VOZES NO MENU
    // ========================================

    const configAnterior = configuracoes083;

    configuracoes083 = function (...args) {

        configAnterior(...args);

        const painel = document.querySelector(
            ".controleAudio085"
        );

        if (!painel) return;

        const linha = document.createElement("div");

        linha.className = "linhaAudio085";

        linha.innerHTML = `
            <div class="tituloAudio085">

                <span>Vozes dos personagens</span>

                <strong id="volumeVoz0154">
                    ${Math.round(volumeVoz * 100)}%
                </strong>

            </div>

            <input
                id="controleVoz0154"
                type="range"
                min="0"
                max="100"
                value="${Math.round(volumeVoz * 100)}"
                aria-label="Volume das vozes"
            >

            <button id="testarVoz0154">
                TESTAR VOZ
            </button>
        `;

        painel.appendChild(linha);

        linha.querySelector(
            "#controleVoz0154"
        ).oninput = function () {

            volumeVoz = Number(this.value) / 100;

            linha.querySelector(
                "#volumeVoz0154"
            ).textContent = this.value + "%";

            try {

                localStorage.setItem(
                    "super_cria_voz_0154",
                    volumeVoz
                );

            } catch (erro) {}

            if (volumeVoz === 0) {

                pararVoz();
            }
        };

        linha.querySelector(
            "#testarVoz0154"
        ).onclick = () => {

            pararVoz();

            falar("Olha o mate gelado!", 4);
        };
    };

    // ========================================
    // TESTE DE VOZ NO MENU
    // ========================================

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                pararVoz();
            }
        }
    );

    // ========================================
    // INICIALIZACAO
    // ========================================

    setInterval(atualizarSons2, 50);

    console.log(
        "SUPER CRIA 0.15.4 - OS SONS DO RIO 2.0!"
    );

})();
