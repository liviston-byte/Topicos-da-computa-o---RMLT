const botaoTema = document.querySelector("#alternar-tema");
const chaveTema = "tasklist.tema";

function aplicarTema(escuro) {
    document.body.classList.toggle("tema-escuro", escuro);
    botaoTema.setAttribute("aria-pressed", String(escuro));
}

try {
    aplicarTema(localStorage.getItem(chaveTema) === "escuro");
} catch {
    aplicarTema(false);
}

botaoTema.addEventListener("click", function () {
    const escuro = !document.body.classList.contains("tema-escuro");
    aplicarTema(escuro);
    try {
        localStorage.setItem(chaveTema, escuro ? "escuro" : "claro");
    } catch {
        // O tema continua ativo nesta página quando o armazenamento está indisponível.
    }
});
