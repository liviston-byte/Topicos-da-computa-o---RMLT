const filtroStatus = document.querySelector("#filtro-status");
const listaDoFiltro = document.querySelector(".task-list");

function aplicarFiltro() {
    const statusEscolhido = filtroStatus.value;

    for (const tarefa of listaDoFiltro.querySelectorAll(".task")) {
        const etiqueta = tarefa.querySelector(".status");
        const deveMostrar =
            statusEscolhido === "todas" ||
            etiqueta.classList.contains(statusEscolhido);

        tarefa.hidden = !deveMostrar;
    }
}

filtroStatus.addEventListener("change", aplicarFiltro);

// Atualiza o filtro quando o formulário adiciona uma tarefa.
const observador = new MutationObserver(aplicarFiltro);
observador.observe(listaDoFiltro, { childList: true });

aplicarFiltro();
