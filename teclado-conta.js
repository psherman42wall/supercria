// SUPER CRIA 0.21.0
// PROTECAO DO TECLADO

(function () {

    function protegerTeclado(e) {

        const conta = document.getElementById("contaSC");

        if (!conta || conta.hidden) return;

        // Impede que o jogo capture as teclas
        // sem impedir a digitacao normal.

        e.stopImmediatePropagation();
    }

    window.addEventListener(
        "keydown",
        protegerTeclado,
        true
    );

    window.addEventListener(
        "keyup",
        protegerTeclado,
        true
    );

    window.addEventListener(
        "keypress",
        protegerTeclado,
        true
    );

    console.log("SUPER CRIA - TECLADO PROTEGIDO!");

})();