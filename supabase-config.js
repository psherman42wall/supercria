
// ============================================
// SUPER CRIA 0.21.0
// CONEXAO COM SUPABASE
// ============================================

const SUPABASE_URL =
    "https://mqvkeoymcmiojwnamypl.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_-Fz6aDrA2IDxe6-RlHaXCQ_2kBzwpGJ";

const bancoSC = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log(
    "SUPER CRIA - SUPABASE INICIALIZADO!"
);

// TESTE DE COMUNICACAO

async function testarSupabaseSC() {

    const { data, error } =
        await bancoSC.auth.getSession();

    if (error) {

        console.error(
            "ERRO SUPABASE:",
            error.message
        );

        return;
    }

    console.log(
        "SUPER CRIA - SISTEMA DE CONTAS INICIALIZADO!"
    );

    console.log(
        "Sessao atual:",
        data.session ? "Conectado" : "Sem login"
    );
}

testarSupabaseSC();
