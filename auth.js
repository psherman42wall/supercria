
// ============================================
// SUPER CRIA 0.21.0
// AUTENTICACAO ONLINE
// ============================================

(function () {

    "use strict";

    let usuarioSC = null;
    let perfilSC = null;

    let telaSC = "login";
    let ocupadoSC = false;
    let recuperandoSC = false;

    // ========================================
    // CRIAR INTERFACE
    // ========================================

    const camada = document.createElement("div");

    camada.id = "contaSC";

    camada.innerHTML = `
        <div class="contaPainelSC">

            <div class="contaLogoSC">
                <h1>SUPER CRIA</h1>
                <p>AS AVENTURAS DO RJ</p>
            </div>

            <div id="conteudoContaSC"></div>

            <div class="contaRodapeSC">

                <div class="contaIconesSC">
                    <span>🏆</span>
                    <span>🎮</span>
                    <span>🪙</span>
                </div>

                RANKINGS • AVENTURAS • RECOMPENSAS

            </div>

        </div>
    `;

    document.body.appendChild(camada);

    const barraPerfil = document.createElement("div");

    barraPerfil.id = "perfilContaSC";
    barraPerfil.hidden = true;

    barraPerfil.innerHTML = `
        <span>👤</span>
        <strong id="nicknameContaSC"></strong>
        <button id="sairContaSC">SAIR</button>
    `;

    document.body.appendChild(barraPerfil);

    const conteudo = document.getElementById(
        "conteudoContaSC"
    );

    // ========================================
    // BLOQUEAR JOGO SEM LOGIN
    // ========================================

    function bloquearJogo() {

        camada.hidden = false;
        barraPerfil.hidden = true;

        if (typeof running !== "undefined") {
            running = false;
        }

        if (typeof keys !== "undefined") {

            Object.keys(keys).forEach(k => {
                keys[k] = false;
            });
        }
    }

function protegerTecladoContaSC(e) {

    if (camada.hidden) return;

    e.stopImmediatePropagation();

    if (typeof keys !== "undefined") {

        Object.keys(keys).forEach(k => {
            keys[k] = false;
        });
    }
}

window.addEventListener(
    "keydown",
    protegerTecladoContaSC,
    true
);

window.addEventListener(
    "keyup",
    protegerTecladoContaSC,
    true
);

    // ========================================
    // MENSAGENS
    // ========================================

    function mensagem(texto, tipo = "erro") {

        const elemento = document.getElementById(
            "mensagemContaSC"
        );

        if (!elemento) return;

        elemento.textContent = texto;

        elemento.className =
            "contaMensagemSC " + tipo;
    }

    function traduzirErro(error) {

        const texto = String(
            error?.message || ""
        ).toLowerCase();

        if (texto.includes("invalid login")) {

            return "E-mail ou senha incorretos.";
        }

        if (texto.includes("email not confirmed")) {

            return "Confirme seu e-mail antes de entrar.";
        }

        if (texto.includes("already registered")) {

            return "Este e-mail ja possui uma conta.";
        }

        if (
            texto.includes("rate limit") ||
            error?.status === 429
        ) {

            return "Muitas tentativas. Aguarde alguns minutos.";
        }

        if (
            texto.includes("failed to fetch") ||
            texto.includes("network")
        ) {

            return "Falha na conexao. Verifique sua internet.";
        }

        return error?.message ||
            "Ocorreu um erro. Tente novamente.";
    }

    // ========================================
    // CAMPOS
    // ========================================

    function campoEmail() {

        return `
            <div class="contaCampoSC">
                <label for="emailSC">E-MAIL</label>

                <input
                    id="emailSC"
                    type="email"
                    placeholder="Seu e-mail"
                    autocomplete="email"
                    required
                >
            </div>
        `;
    }

    function campoSenha(nova = false) {

        return `
            <div class="contaCampoSC">
                <label for="senhaSC">
                    ${nova ? "NOVA SENHA" : "SENHA"}
                </label>

                <input
                    id="senhaSC"
                    type="password"
                    placeholder="Sua senha"
                    minlength="8"
                    autocomplete="${
                        nova ? "new-password" :
                        "current-password"
                    }"
                    required
                >
            </div>
        `;
    }

    function campoNickname() {

        return `
            <div class="contaCampoSC">

                <label for="nickSC">VULGO</label>

                <input
                    id="nickSC"
                    type="text"
                    placeholder="Ex: CriaDaPenha"
                    minlength="3"
                    maxlength="20"
                    pattern="[A-Za-z0-9_]{3,20}"
                    autocomplete="off"
                    required
                >

            </div>
        `;
    }

    function areaMensagem() {

        return `
            <div
                id="mensagemContaSC"
                class="contaMensagemSC"
                role="status"
                aria-live="polite"
            ></div>
        `;
    }

    // ========================================
    // ALTERAR TELA
    // ========================================

    function mostrarTela(tela) {

        telaSC = tela;

        bloquearJogo();

        if (tela === "login") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    SALVE, CRIA!
                </h2>

                <p class="contaDescricaoSC">
                    Entre na sua conta e conquiste o Rio.
                </p>

                <form id="formContaSC">

                    ${campoEmail()}
                    ${campoSenha()}
                    ${areaMensagem()}

                    <button
                        class="contaBotaoSC"
                        type="submit"
                    >
                        ENTRAR
                    </button>

                </form>

                <button
                    class="contaLinkSC"
                    data-tela="cadastro"
                >
                    Ainda nao tem conta? Cadastre-se
                </button>

                <button
                    class="contaLinkSC"
                    data-tela="recuperar"
                >
                    Esqueci minha senha
                </button>
            `;
        }

        if (tela === "cadastro") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    CRIE SEU CRIA
                </h2>

                <p class="contaDescricaoSC">
                    Escolha seu nome e faca historia no RJ.
                    Nicknames de 3 a 20 caracteres,
                    sem espacos ou acentos.
                </p>

                <form id="formContaSC">

                    ${campoNickname()}
                    ${campoEmail()}
                    ${campoSenha(true)}
                    ${areaMensagem()}

                    <button
                        class="contaBotaoSC"
                        type="submit"
                    >
                        PARTIU, CRIA!
                    </button>

                </form>

                <button
                    class="contaLinkSC"
                    data-tela="login"
                >
                    Ja tenho uma conta
                </button>
            `;
        }

        if (tela === "recuperar") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    RECUPERAR SENHA
                </h2>

                <p class="contaDescricaoSC">
                    Vamos enviar um link para seu e-mail.
                </p>

                <form id="formContaSC">

                    ${campoEmail()}
                    ${areaMensagem()}

                    <button
                        class="contaBotaoSC"
                        type="submit"
                    >
                        ENVIAR LINK
                    </button>

                </form>

                <button
                    class="contaLinkSC"
                    data-tela="login"
                >
                    Voltar ao login
                </button>
            `;
        }

        if (tela === "novaSenha") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    NOVA SENHA
                </h2>

                <p class="contaDescricaoSC">
                    Escolha uma nova senha com
                    pelo menos 8 caracteres.
                </p>

                <form id="formContaSC">

                    ${campoSenha(true)}
                    ${areaMensagem()}

                    <button
                        class="contaBotaoSC"
                        type="submit"
                    >
                        SALVAR NOVA SENHA
                    </button>

                </form>
            `;
        }

        if (tela === "nickname") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    QUAL E SEU VULGO?
                </h2>

                <p class="contaDescricaoSC">
                    Escolha um nickname exclusivo
                    para aparecer nos rankings.
                </p>

                <form id="formContaSC">

                    ${campoNickname()}
                    ${areaMensagem()}

                    <button
                        class="contaBotaoSC"
                        type="submit"
                    >
                        CONFIRMAR NICKNAME
                    </button>

                </form>

                <button
                    class="contaLinkSC"
                    id="sairPerfilSC"
                >
                    Sair da conta
                </button>
            `;

            document.getElementById(
                "sairPerfilSC"
            ).onclick = sairConta;
        }

        if (tela === "confirmacao") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    CONFIRME SEU E-MAIL
                </h2>

                <p class="contaDescricaoSC">
                    Verifique sua caixa de entrada
                    e a pasta de spam.
                    Clique no link de confirmacao
                    para liberar sua conta.
                </p>

                <button
                    class="contaBotaoSC"
                    data-tela="login"
                >
                    VOLTAR AO LOGIN
                </button>
            `;
        }

        if (tela === "carregando") {

            conteudo.innerHTML = `
                <h2 class="contaTituloSC">
                    CARREGANDO...
                </h2>

                <p class="contaDescricaoSC">
                    Conectando ao mundo do Super Cria.
                </p>
            `;
        }

        conteudo.querySelectorAll(
            "[data-tela]"
        ).forEach(botao => {

            botao.addEventListener("click", () => {

                if (ocupadoSC) return;

                mostrarTela(botao.dataset.tela);
            });
        });

        const form = document.getElementById(
            "formContaSC"
        );

        if (form) {

            form.addEventListener(
                "submit",
                enviarFormulario
            );
        }
    }

    // ========================================
    // CADASTRO
    // ========================================

    async function cadastrar(email, senha, nick) {

        const { data, error } =
            await bancoSC.auth.signUp({

                email,
                password: senha,

                options: {

                    data: {
                        nickname: nick
                    },

                    emailRedirectTo:
                        location.origin +
                        location.pathname
                }
            });

        if (error) throw error;

        if (!data.session) {

            mostrarTela("confirmacao");

            return;
        }

        await carregarPerfil(data.session.user);
    }

    // ========================================
    // LOGIN
    // ========================================

    async function entrar(email, senha) {

        const { data, error } =
            await bancoSC.auth.signInWithPassword({

                email,
                password: senha
            });

        if (error) throw error;

        await carregarPerfil(data.user);
    }

    // ========================================
    // RECUPERAR SENHA
    // ========================================

    async function recuperarSenha(email) {

        const { error } =
            await bancoSC.auth.resetPasswordForEmail(

                email,

                {
                    redirectTo:
                        location.origin +
                        location.pathname
                }
            );

        if (error) throw error;

        mensagem(
            "Se a conta existir, voce recebera um link por e-mail.",
            "sucesso"
        );
    }

    async function salvarNovaSenha(senha) {

        const { data, error } =
            await bancoSC.auth.updateUser({

                password: senha
            });

        if (error) throw error;

        recuperandoSC = false;

        await carregarPerfil(data.user);
    }

    // ========================================
    // CRIAR PERFIL ONLINE
    // ========================================

    async function criarPerfil(nick) {

        if (!usuarioSC) {

            throw new Error(
                "Entre na sua conta novamente."
            );
        }

        if (!/^[A-Za-z0-9_]{3,20}$/.test(nick)) {

            throw new Error(
                "Nickname invalido. Use letras, numeros ou underline."
            );
        }

        const { data, error } =
            await bancoSC
                .from("profiles")
                .insert({

                    id: usuarioSC.id,
                    nickname: nick
                })
                .select("id, nickname, created_at")
                .single();

        if (error) {

            if (error.code === "23505") {

                // Verifica se o proprio perfil
                // ja foi criado anteriormente.

                const resultado = await bancoSC
                    .from("profiles")
                    .select("id, nickname, created_at")
                    .eq("id", usuarioSC.id)
                    .maybeSingle();

                if (resultado.data) {

                   await liberarJogo(resultado.data);

                    return;
                }

                throw new Error(
                    "Esse nickname ja esta ocupado. Escolha outro."
                );
            }

            throw error;
        }

        await liberarJogo(data);
    }

    // ========================================
    // CARREGAR PERFIL
    // ========================================

    async function carregarPerfil(usuario) {

        if (!usuario) {

            mostrarTela("login");

            return;
        }

        usuarioSC = usuario;

        const { data, error } =
            await bancoSC
                .from("profiles")
                .select("id, nickname, created_at")
                .eq("id", usuario.id)
                .maybeSingle();

        if (error) throw error;

        if (data) {

           await liberarJogo(data);

            return;
        }

        // Primeiro acesso depois de confirmar
        // o e-mail.

        const nick = String(
            usuario.user_metadata?.nickname || ""
        );

        if (/^[A-Za-z0-9_]{3,20}$/.test(nick)) {

            try {

                await criarPerfil(nick);

                return;

            } catch (error) {

                mostrarTela("nickname");

                mensagem(traduzirErro(error));

                return;
            }
        }

        mostrarTela("nickname");
    }

    // ========================================
    // LIBERAR ACESSO AO JOGO
    // ========================================

    async function liberarJogo(perfil) {

    await window.progressoOnlineSC.carregar(perfil);

    perfilSC = perfil;

        document.getElementById(
            "nicknameContaSC"
        ).textContent = perfil.nickname;

        camada.hidden = true;

        barraPerfil.hidden = false;

        console.log(
            "SUPER CRIA - JOGADOR CONECTADO:",
            perfil.nickname
        );

        // Exibe o menu existente do jogo.

        if (typeof abrirMenu083 === "function") {

            abrirMenu083();

        } else {

            const menu = document.getElementById(
                "menu"
            );

            if (menu) {

                menu.style.display = "flex";
            }
        }

        window.dispatchEvent(
            new CustomEvent("supercria:login", {

                detail: {

                    id: perfil.id,
                    nickname: perfil.nickname
                }
            })
        );
    }

    // ========================================
    // SAIR DA CONTA
    // ========================================

    async function sairConta() {

        if (ocupadoSC) return;

        if (!confirm("Deseja sair da sua conta?")) {

            return;
        }

        ocupadoSC = true;

        try {

            if (
                typeof salvarAventura083
                === "function"
            ) {

                salvarAventura083(true);
            }

            const salvoOnline =
    await window.progressoOnlineSC.salvar(true);

if (!salvoOnline) {

    throw new Error(
        "Nao foi possivel salvar online. " +
        "Verifique sua internet e tente novamente."
    );
}

window.progressoOnlineSC.desconectar();
            const { error } =
                await bancoSC.auth.signOut({

                    scope: "local"
                });

            if (error) throw error;

            usuarioSC = null;
            perfilSC = null;
            recuperandoSC = false;

            mostrarTela("login");

            window.dispatchEvent(
                new Event("supercria:logout")
            );

        } catch (error) {

            alert(traduzirErro(error));

        } finally {

            ocupadoSC = false;
        }
    }

    document.getElementById(
        "sairContaSC"
    ).onclick = sairConta;

    // ========================================
    // PROCESSAR FORMULARIOS
    // ========================================

    async function enviarFormulario(e) {

        e.preventDefault();

        if (ocupadoSC) return;

        ocupadoSC = true;

        const botao = e.currentTarget.querySelector(
            "button[type='submit']"
        );

        const textoOriginal = botao.textContent;

        botao.disabled = true;
        botao.textContent = "AGUARDE...";

        const email = document.getElementById(
            "emailSC"
        )?.value.trim();

        const senha = document.getElementById(
            "senhaSC"
        )?.value;

        const nick = document.getElementById(
            "nickSC"
        )?.value.trim();

        try {

            if (telaSC === "login") {

                await entrar(email, senha);

            } else if (telaSC === "cadastro") {

                await cadastrar(email, senha, nick);

            } else if (telaSC === "recuperar") {

                await recuperarSenha(email);

            } else if (telaSC === "nickname") {

                await criarPerfil(nick);

            } else if (telaSC === "novaSenha") {

                await salvarNovaSenha(senha);
            }

        } catch (error) {

            mensagem(traduzirErro(error));

            console.error(
                "SUPER CRIA - ERRO DE CONTA:",
                error.code || error.message
            );

        } finally {

            ocupadoSC = false;

            botao.disabled = false;
            botao.textContent = textoOriginal;
        }
    }

    // ========================================
    // API PARA OS PROXIMOS SISTEMAS
    // ========================================

    window.contaOnlineSC = {

        get usuario() {

            return usuarioSC;
        },

        get perfil() {

            return perfilSC;
        },

        get conectado() {

            return Boolean(
                usuarioSC && perfilSC
            );
        },

        sair: sairConta
    };

    // ========================================
    // INICIALIZACAO
    // ========================================

    mostrarTela("carregando");

    // Mantem o jogo bloqueado enquanto
    // a tela de autenticacao estiver aberta.

    setInterval(() => {

        if (!camada.hidden) {

            if (typeof running !== "undefined") {

                running = false;
            }
        }

        if (!camada.hidden || !perfilSC) {

            barraPerfil.hidden = true;

        } else {

            const menu = document.getElementById(
                "menu"
            );

            barraPerfil.hidden = !menu ||

                getComputedStyle(menu).display === "none";
        }

    }, 150);

    bancoSC.auth.onAuthStateChange(

        (evento, sessao) => {

            if (evento === "PASSWORD_RECOVERY") {

                recuperandoSC = true;

                usuarioSC = sessao?.user || null;

                mostrarTela("novaSenha");
            }

            if (evento === "SIGNED_OUT") {

                usuarioSC = null;
                perfilSC = null;

                mostrarTela("login");
            }
        }
    );

    async function iniciarContasSC() {

        try {

            const { data, error } =
                await bancoSC.auth.getSession();

            if (error) throw error;

            if (recuperandoSC) return;

            if (data.session) {

                // Valida a sessao no servidor.

                const resultado =
                    await bancoSC.auth.getUser();

                if (recuperandoSC) return;

                if (resultado.error) {

                    throw resultado.error;
                }

                await carregarPerfil(
                    resultado.data.user
                );

            } else {

                mostrarTela("login");
            }

        } catch (error) {

            mostrarTela("login");

            mensagem(traduzirErro(error));
        }
    }

    iniciarContasSC();

    console.log(
        "SUPER CRIA 0.21.0 - CONTAS ONLINE OK!"
    );

})();
