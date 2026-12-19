
// ============================================
// SUPER CRIA 0.8.5 - OS SONS DO RIO
// ============================================

const CHAVE_SOM085 = "super_cria_audio_v1";

let volumes085 = {
    musica: 0.30,
    ambiente: 0.22,
    efeitos: 0.65
};

try {

    const salvo = JSON.parse(
        localStorage.getItem(CHAVE_SOM085)
    );

    if (salvo) {

        Object.keys(volumes085).forEach(k => {

            if (Number.isFinite(salvo[k])) {

                volumes085[k] = Math.max(
                    0,
                    Math.min(1, salvo[k])
                );
            }
        });
    }

} catch (erro) {

    console.warn(erro);
}

// ============================================
// MOTOR DE AUDIO
// ============================================

let audio085 = null;

let canalMusica085 = null;
let canalAmbiente085 = null;
let canalEfeitos085 = null;

let bufferRuido085 = null;

let faseSonora085 = 0;
let passoMusical085 = 0;
let proximaNota085 = 0;
let proximoAmbiente085 = 0;

let audioLiberado085 = false;

function iniciarAudio085() {

    if (!audio085) {

        const AudioContext =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContext) return;

        audio085 = new AudioContext();

        canalMusica085 =
            audio085.createGain();

        canalAmbiente085 =
            audio085.createGain();

        canalEfeitos085 =
            audio085.createGain();

        const compressor =
            audio085.createDynamicsCompressor();

        canalMusica085.connect(compressor);

        canalAmbiente085.connect(compressor);

        canalEfeitos085.connect(compressor);

        compressor.connect(
            audio085.destination
        );

        // Banco de ruido para efeitos ambientes

        bufferRuido085 =
            audio085.createBuffer(

                1,

                audio085.sampleRate * 3,

                audio085.sampleRate
            );

        const dados =
            bufferRuido085.getChannelData(0);

        for (let i = 0; i < dados.length; i++) {

            dados[i] = Math.random() * 2 - 1;
        }

        aplicarVolumes085();
    }

    audio085.resume().then(() => {

        audioLiberado085 = true;

    }).catch(console.warn);
}

window.addEventListener(
    "pointerdown",
    iniciarAudio085,
    { once: true }
);

window.addEventListener(
    "keydown",
    iniciarAudio085,
    { once: true }
);

// ============================================
// CONTROLE DE VOLUME
// ============================================

function aplicarVolumes085() {

    if (!audio085) return;

    const agora = audio085.currentTime;

    canalMusica085.gain.setTargetAtTime(

        soundEnabled && (running || tocandoFestival011())
            ? volumes085.musica
            : 0,

        agora,
        .08
    );

    canalAmbiente085.gain.setTargetAtTime(

        soundEnabled && (running || tocandoFestival011())
            ? volumes085.ambiente
            : 0,

        agora,
        .08
    );

    canalEfeitos085.gain.setTargetAtTime(

        soundEnabled
            ? volumes085.efeitos
            : 0,

        agora,
        .03
    );
}

function salvarVolumes085() {

    try {

        localStorage.setItem(

            CHAVE_SOM085,

            JSON.stringify(volumes085)
        );

    } catch (erro) {

        console.warn(erro);
    }
}

function alterarVolume085(tipo, valor) {

    volumes085[tipo] =
        Math.max(
            0,
            Math.min(1, Number(valor) / 100)
        );

    const indicador = document.getElementById(
        "volume085-" + tipo
    );

    if (indicador) {

        indicador.textContent =
            Math.round(volumes085[tipo] * 100)
            + "%";
    }

    aplicarVolumes085();

    salvarVolumes085();
}

// ============================================
// SINTETIZADOR DE NOTAS
// ============================================

function nota085(
    frequencia,
    duracao,
    volume,
    tipo = "triangle",
    canal = canalMusica085,
    inicio = null,
    frequenciaFinal = null
) {

    if (!audio085 || !canal) return;

    const t = inicio === null

        ? audio085.currentTime

        : Math.max(
            inicio,
            audio085.currentTime
        );

    const oscilador =
        audio085.createOscillator();

    const ganho =
        audio085.createGain();

    oscilador.type = tipo;

    oscilador.frequency.setValueAtTime(
        frequencia,
        t
    );

    if (frequenciaFinal !== null) {

        oscilador.frequency
            .exponentialRampToValueAtTime(

                Math.max(20, frequenciaFinal),

                t + duracao
            );
    }

    ganho.gain.setValueAtTime(.0001, t);

    ganho.gain.exponentialRampToValueAtTime(

        Math.max(.0001, volume),

        t + .008
    );

    ganho.gain.exponentialRampToValueAtTime(

        .0001,

        t + duracao
    );

    oscilador.connect(ganho);

    ganho.connect(canal);

    oscilador.start(t);

    oscilador.stop(t + duracao + .02);
}

function midi085(n) {

    return 440 * Math.pow(
        2,
        (n - 69) / 12
    );
}

// ============================================
// SINTETIZADOR DE RUIDOS
// ============================================

function ruido085(
    duracao,
    volume,
    frequencia,
    tipo = "bandpass",
    canal = canalAmbiente085,
    inicio = null
) {

    if (
        !audio085 ||
        !bufferRuido085 ||
        !canal
    ) return;

    const t = inicio === null

        ? audio085.currentTime

        : Math.max(
            inicio,
            audio085.currentTime
        );

    const fonte =
        audio085.createBufferSource();

    const filtro =
        audio085.createBiquadFilter();

    const ganho =
        audio085.createGain();

    fonte.buffer = bufferRuido085;

    fonte.loop = true;

    filtro.type = tipo;

    filtro.frequency.value = frequencia;

    filtro.Q.value = .8;

    ganho.gain.setValueAtTime(.0001, t);

    ganho.gain.linearRampToValueAtTime(

        volume,

        t + Math.min(.2, duracao * .2)
    );

    ganho.gain.exponentialRampToValueAtTime(

        .0001,

        t + duracao
    );

    fonte.connect(filtro);

    filtro.connect(ganho);

    ganho.connect(canal);

    fonte.start(t);

    fonte.stop(t + duracao + .02);
}

// ============================================
// INSTRUMENTOS
// ============================================

function bumbo085(t) {

    nota085(
        125, .16, .42,
        "sine",
        canalMusica085,
        t,
        42
    );
}

function caixa085(t) {

    ruido085(
        .12, .18, 1700,
        "bandpass",
        canalMusica085,
        t
    );
}

function chimbal085(t, volume = .08) {

    ruido085(
        .045, volume, 6500,
        "highpass",
        canalMusica085,
        t
    );
}

function baixo085(n, t, duracao = .2) {

    nota085(
        midi085(n),
        duracao,
        .23,
        "triangle",
        canalMusica085,
        t
    );
}

function acorde085(notas, t, duracao = .25) {

    notas.forEach((n, i) => {

        nota085(

            midi085(n),

            duracao,

            .065,

            "triangle",

            canalMusica085,

            t + i * .012
        );
    });
}

// ============================================
// TRILHA 1 - COMUNIDADE
// FUNK INSTRUMENTAL ORIGINAL
// ============================================

function musicaComunidade085(p, t) {

    if ([0, 3, 6, 8, 11, 14].includes(p)) {

        bumbo085(t);
    }

    if ([4, 7, 12, 15].includes(p)) {

        caixa085(t);
    }

    if (p % 2 === 0) {

        chimbal085(t);
    }

    const baixo = [
        36, null, 36, 43,
        null, 39, 36, null,
        36, null, 46, 43,
        null, 39, 36, null
    ];

    if (baixo[p] !== null) {

        baixo085(baixo[p], t, .17);
    }

    const melodia = {
        2: 60,
        5: 63,
        9: 67,
        13: 58
    };

    if (melodia[p]) {

        nota085(

            midi085(melodia[p]),

            .12,

            .055,

            "square",

            canalMusica085,

            t
        );
    }
}

// ============================================
// TRILHA 2 - BARBEARIA
// PAGODE INSTRUMENTAL ORIGINAL
// ============================================

function musicaBarbearia085(p, t) {

    if (p === 0 || p === 8) {

        bumbo085(t);
    }

    if ([3, 6, 10, 14].includes(p)) {

        ruido085(

            .08, .14, 1200,

            "bandpass",

            canalMusica085,

            t
        );
    }

    chimbal085(
        t,
        p % 2 === 0 ? .07 : .035
    );

    const acordes = [

        [60, 64, 67, 69],

        [57, 60, 64, 67],

        [62, 65, 69, 72],

        [55, 59, 62, 65]
    ];

    const compasso =
        Math.floor(passoMusical085 / 16) % 4;

    if ([2, 5, 8, 11, 14].includes(p)) {

        acorde085(
            acordes[compasso],
            t,
            .13
        );
    }

    if (p === 0 || p === 8) {

        baixo085(

            acordes[compasso][0] - 24,

            t,

            .32
        );
    }
}

// ============================================
// TRILHA 3 - AVENIDA BRASIL
// BATIDA URBANA ORIGINAL
// ============================================

function musicaAvenida085(p, t) {

    if ([0, 6, 8, 10].includes(p)) {

        bumbo085(t);
    }

    if (p === 4 || p === 12) {

        caixa085(t);
    }

    chimbal085(

        t,

        p % 2 === 0 ? .08 : .035
    );

    const notas = [
        40, null, 40, null,
        43, null, 38, null,
        40, null, 47, null,
        43, null, 38, null
    ];

    if (notas[p] !== null) {

        baixo085(
            notas[p],
            t,
            .2
        );
    }

    if ([3, 7, 11, 15].includes(p)) {

        nota085(

            midi085(
                [64, 67, 62, 59][
                    Math.floor(p / 4)
                ]
            ),

            .16,

            .06,

            "triangle",

            canalMusica085,

            t
        );
    }
}

// ============================================
// TRILHA 4 - COPACABANA
// BOSSA NOVA ORIGINAL
// ============================================

function musicaPraia085(p, t) {

    const acordes = [

        [60, 64, 67, 71],

        [57, 60, 64, 67],

        [62, 65, 69, 72],

        [55, 59, 62, 65]
    ];

    const compasso =
        Math.floor(passoMusical085 / 16) % 4;

    if ([0, 3, 6, 10, 13].includes(p)) {

        acorde085(

            acordes[compasso],

            t,

            .35
        );
    }

    if (p === 0 || p === 8) {

        baixo085(

            acordes[compasso][0] - 24,

            t,

            .4
        );
    }

    if (p % 2 === 0) {

        chimbal085(t, .045);
    }

    if (p === 4 || p === 12) {

        ruido085(

            .055, .045, 900,

            "bandpass",

            canalMusica085,

            t
        );
    }
}

// ============================================
// AMBIENTE - COMUNIDADE
// ============================================

function ambienteComunidade085(t) {

    if (Math.random() < .7) {

        // Passaros

        for (let i = 0; i < 3; i++) {

            nota085(

                1700 + Math.random() * 600,

                .12,

                .11,

                "sine",

                canalAmbiente085,

                t + i * .17,

                2500
            );
        }

    } else {

        // Latido cartunesco do caramelo

        for (let i = 0; i < 2; i++) {

            nota085(

                180,

                .14,

                .13,

                "triangle",

                canalAmbiente085,

                t + i * .23,

                95
            );

            ruido085(

                .1, .09, 500,

                "bandpass",

                canalAmbiente085,

                t + i * .23
            );
        }
    }
}

// ============================================
// AMBIENTE - BARBEARIA
// ============================================

function ambienteBarbearia085(t) {

    if (Math.random() < .65) {

        // Maquina de cortar cabelo

        nota085(

            105, 1.5, .075,

            "sawtooth",

            canalAmbiente085,

            t,

            115
        );

        ruido085(

            1.5, .05, 1300,

            "bandpass",

            canalAmbiente085,

            t
        );

    } else {

        // Tesoura

        for (let i = 0; i < 3; i++) {

            ruido085(

                .06, .14, 4500,

                "highpass",

                canalAmbiente085,

                t + i * .25
            );
        }
    }
}

// ============================================
// AMBIENTE - AVENIDA BRASIL
// ============================================

function ambienteAvenida085(t) {

    if (Math.random() < .55) {

        // Buzina distante

        nota085(

            330, .25, .10,

            "triangle",

            canalAmbiente085,

            t
        );

        nota085(

            440, .25, .07,

            "triangle",

            canalAmbiente085,

            t
        );

    } else {

        // Motor passando

        nota085(

            65, 1.6, .10,

            "triangle",

            canalAmbiente085,

            t,

            135
        );

        ruido085(

            1.5, .08, 250,

            "lowpass",

            canalAmbiente085,

            t
        );
    }
}

// ============================================
// AMBIENTE - COPACABANA
// ============================================

function ambientePraia085(t) {

    // Ondas do mar

    ruido085(

        2.8, .28, 650,

        "lowpass",

        canalAmbiente085,

        t
    );

    // Espuma das ondas

    ruido085(

        1.6, .09, 1800,

        "bandpass",

        canalAmbiente085,

        t + .5
    );

    if (Math.random() < .3) {

        // Gaivota

        nota085(

            1050, .35, .08,

            "triangle",

            canalAmbiente085,

            t + .5,

            650
        );
    }
}

// ============================================
// CONTROLADOR DAS TRILHAS
// ============================================

function atualizarAudio085() {

    if (
        !audio085 ||
        !audioLiberado085
    ) return;

    aplicarVolumes085();

    const agora = audio085.currentTime;

    if (
        (!running && !tocandoFestival011()) ||
        !soundEnabled ||
        document.hidden ||
        audio085.state !== "running"
    ) {

        proximaNota085 = agora + .1;

        proximoAmbiente085 = agora + .5;

        return;
    }

    const fase = tocandoFestival011()

    ? 101

    : faseAtual083();

    if (fase !== faseSonora085) {

        faseSonora085 = fase;

        passoMusical085 = 0;

        proximaNota085 = agora + .1;

        proximoAmbiente085 = agora + .5;
    }

    const trilhas = {


    1: {
        bpm: 130,
        tocar: musicaComunidade085,
        ambiente: ambienteComunidade085
    },

    2: {
        bpm: 100,
        tocar: musicaBarbearia085,
        ambiente: ambienteBarbearia085
    },

    3: {
        bpm: 112,
        tocar: musicaAvenida085,
        ambiente: ambienteAvenida085
    },

    4: {
        bpm: 92,
        tocar: musicaPraia085,
        ambiente: ambientePraia085
    },

    5: {
        bpm: 138,
        tocar: musicaMaracana010,
        ambiente: ambienteMaracana010
    },

    101: {

    bpm: 145,

    tocar: musicaPipas011,

    ambiente: ambientePipas011
}
};

    const trilha = trilhas[fase] || trilhas[1];

    const intervalo = 60 / trilha.bpm / 4;

    if (proximaNota085 < agora - .5) {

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

                proximaNota085
            );
        }

        passoMusical085++;

        proximaNota085 += intervalo;

        limite++;
    }

    if (agora >= proximoAmbiente085) {

        if (volumes085.ambiente > 0) {

            trilha.ambiente(agora);
        }

        proximoAmbiente085 = agora +

            (fase === 4

                ? 2.8

                : 4 + Math.random() * 5
            );
    }
}

// Controlador substituido pelo sons2.js

// ============================================
// EFEITOS SONOROS DO JOGO
// ============================================

const somAnterior085 = criaSound;

criaSound = function (tipo) {

    if (!soundEnabled) return;

    if (!audio085 || !audioLiberado085) {

        somAnterior085(tipo);

        return;
    }

    if (volumes085.efeitos <= 0) return;

    const t = audio085.currentTime;

    const canal = canalEfeitos085;

    switch (tipo) {

        case "coin":

            nota085(
                880, .07, .20,
                "square", canal, t
            );

            nota085(
                1320, .10, .15,
                "square", canal, t + .06
            );

            break;

        case "jump":

            nota085(
                250, .13, .17,
                "square", canal, t, 540
            );

            break;

        case "power":

            [392, 523, 659, 784]
                .forEach((n, i) => {

                    nota085(

                        n, .15, .15,

                        "triangle",

                        canal,

                        t + i * .07
                    );
                });

            break;

        case "damage":

            nota085(
                350, .25, .16,
                "triangle", canal, t, 90
            );

            break;

        case "pipe":

            nota085(
                480, .3, .16,
                "square", canal, t, 120
            );

            break;

        case "checkpoint":

            [523, 659, 784, 1047]
                .forEach((n, i) => {

                    nota085(

                        n, .23, .17,

                        "triangle",

                        canal,

                        t + i * .09
                    );
                });

            break;

        case "secret":

            [330, 440, 554, 880]
                .forEach((n, i) => {

                    nota085(

                        n, .3, .13,

                        "sine",

                        canal,

                        t + i * .12
                    );
                });

            break;

        case "win":

            [523, 659, 784, 659, 1047]
                .forEach((n, i) => {

                    nota085(

                        n, .25, .16,

                        "triangle",

                        canal,

                        t + i * .13
                    );
                });

            break;

        case "select":

            nota085(
                660, .08, .12,
                "triangle", canal, t
            );

            break;

        default:

            nota085(
                440, .09, .10,
                "triangle", canal, t
            );
    }
};

// ============================================
// SOM EXCLUSIVO DO CHECKPOINT
// ============================================

const ativarAnterior085 =
    ativarCheckpoint084;

ativarCheckpoint084 = function (bandeira) {

    const estavaAtiva = bandeira.ativo;

    ativarAnterior085(bandeira);

    if (
        !estavaAtiva &&
        bandeira.ativo
    ) {

        criaSound("checkpoint");
    }
};

// ============================================
// SOM DE TRANSICAO ENTRE FASES
// ============================================

const carregarAnterior085 = loadLevel;

loadLevel = function (...args) {

    carregarAnterior085(...args);

    faseSonora085 = 0;

    passoMusical085 = 0;
};

// ============================================
// MENU DE CONFIGURACOES DE AUDIO
// ============================================

const configuracoesAnterior085 =
    configuracoes083;

configuracoes083 = function () {

    configuracoesAnterior085();

    const painel = document.querySelector(
        ".painel083"
    );

    if (!painel) return;

    const controle = document.createElement(
        "div"
    );

    controle.className = "controleAudio085";

    controle.innerHTML = `

        <h3>OS SONS DO RIO</h3>

        ${[
            {
                id: "musica",
                nome: "Trilha sonora"
            },
            {
                id: "ambiente",
                nome: "Sons ambientes"
            },
            {
                id: "efeitos",
                nome: "Efeitos sonoros"
            }

        ].map(item => `

            <div class="linhaAudio085">

                <div class="tituloAudio085">

                    <span>${item.nome}</span>

                    <strong
                        id="volume085-${item.id}">

                        ${Math.round(
                            volumes085[item.id] * 100
                        )}%

                    </strong>

                </div>

                <input

                    type="range"

                    min="0"

                    max="100"

                    value="${Math.round(
                        volumes085[item.id] * 100
                    )}"

                    aria-label="${item.nome}"

                    oninput="
                        alterarVolume085(
                            '${item.id}',
                            this.value
                        )
                    ">

            </div>

        `).join("")}

        <button
            class="testeAudio085"
            onclick="testarAudio085()">

            TESTAR EFEITOS

        </button>
    `;

    const botoes = painel.querySelector(
        ".botoesMenu083"
    );

    painel.insertBefore(
        controle,
        botoes
    );
};

function testarAudio085() {

    iniciarAudio085();

    criaSound("checkpoint");
}

// ============================================
// PAUSAR AUDIO AO OCULTAR A PAGINA
// ============================================

document.addEventListener(
    "visibilitychange",
    () => {

        if (!audio085) return;

        if (document.hidden) {

            audio085.suspend();

        } else if (audioLiberado085) {

            audio085.resume()
                .catch(console.warn);
        }
    }
);

// ============================================
// INICIALIZACAO
// ============================================

console.log(
    "SUPER CRIA 0.8.5 - OS SONS DO RIO!"
);
// ============================================
// SUPER CRIA 0.10.1 - SONS DO MARACANA
// ============================================

function musicaMaracana010(p, t) {

    // Percussao de arquibancada

    if ([0, 3, 8, 11].includes(p)) {
        bumbo085(t);
    }

    if ([4, 7, 12, 15].includes(p)) {
        caixa085(t);
    }

    chimbal085(t, p % 2 === 0 ? .10 : .045);

    // Tambor

    if ([2, 6, 10, 14].includes(p)) {

        nota085(
            160, .18, .22,
            "sine",
            canalMusica085,
            t,
            75
        );
    }

    // Baixo

    const notas = [
        43, null, 43, 46,
        null, 48, null, 46,
        41, null, 41, 45,
        null, 48, null, 43
    ];

    if (notas[p] !== null) {
        baixo085(notas[p], t, .19);
    }

    // Melodia original de estadio

    const melodia = {
        0: 67,
        3: 70,
        6: 72,
        8: 74,
        11: 72,
        14: 65
    };

    if (melodia[p]) {

        nota085(
            midi085(melodia[p]),
            .22,
            .08,
            "triangle",
            canalMusica085,
            t
        );
    }
}

// ============================================
// TORCIDA E AMBIENTE DO ESTADIO
// ============================================

function ambienteMaracana010(t) {

    // Murmurio da arquibancada

    ruido085(
        3.5, .24, 850,
        "bandpass",
        canalAmbiente085,
        t
    );

    ruido085(
        2.8, .12, 350,
        "lowpass",
        canalAmbiente085,
        t + .3
    );

    // Palmas da torcida

    for (let i = 0; i < 6; i++) {

        ruido085(
            .08, .09, 1800,
            "bandpass",
            canalAmbiente085,
            t + i * .35
        );
    }

    // Apito ocasional

    if (Math.random() < .35) {

        nota085(
            2200, .28, .055,
            "sine",
            canalAmbiente085,
            t + 1,
            2600
        );
    }

    // Vibracao da torcida

    if (Math.random() < .4) {

        ruido085(
            1.8, .22, 1100,
            "bandpass",
            canalAmbiente085,
            t + .8
        );
    }
}

console.log("SUPER CRIA 0.10.1 - AUDIO MARACANA");
// ============================================
// SUPER CRIA - MUSICA DO FESTIVAL DE PIPAS
// ============================================

function musicaPipas011(p, t) {

    const melodia = [

        72, 76, 79, 76,

        74, 77, 81, 77,

        76, 79, 84, 79,

        74, 77, 79, 71
    ];

    nota085(

        midi085(melodia[p]),

        .13,

        .09,

        "triangle",

        canalMusica085,

        t
    );

    if ([0, 4, 8, 12].includes(p)) {

        const baixos = [48, 50, 52, 43];

        baixo085(

            baixos[Math.floor(p / 4)],

            t,

            .24
        );

        bumbo085(t);
    }

    if ([4, 12].includes(p)) {

        caixa085(t);
    }

    chimbal085(

        t,

        p % 2 === 0 ? .06 : .025
    );
}

function ambientePipas011(t) {

    ruido085(

        2.5,

        .10,

        650,

        "lowpass",

        canalAmbiente085,

        t
    );
}

function tocandoFestival011() {

    return (

        typeof festival011 !== "undefined" &&

        festival011.ativo &&

        festival011.estado === "jogando"
    );
}