const formulario = document.querySelector("#form-tarefa");
const campoTarefa = document.querySelector("#nova-tarefa");
const listaTarefas = document.querySelector(".task-list");

function adicionarTarefa(nome) {

    const tarefa = document.createElement("li");
    tarefa.className = "task";

    const info = document.createElement("div");
    info.className = "task-info";

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const status = document.createElement("span");
    status.className = "status pending";
    status.textContent = "Pendente";

    info.appendChild(titulo);
    tarefa.append(info, status);
    listaTarefas.appendChild(tarefa);
}

const chaveTarefas = "tasklist.tarefas";

function carregarTarefas() {
    const salvas = JSON.parse(localStorage.getItem(chaveTarefas) ?? "[]");
    return Array.isArray(salvas) ? salvas.filter(nome => typeof nome === "string") : [];
}

try {
    carregarTarefas().forEach(adicionarTarefa);
} catch {
    window.alert("Não foi possível carregar as tarefas salvas.");
}

const botao = formulario.querySelector("button");

campoTarefa.addEventListener("input", function () {
    campoTarefa.setCustomValidity("");
});

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    if (botao.disabled) return;

    const nome = campoTarefa.value.trim();
    if (!nome) {
        campoTarefa.setCustomValidity("Digite o nome da tarefa.");
        campoTarefa.reportValidity();
        return;
    }

    try {
        const tarefas = carregarTarefas();
        tarefas.push(nome);
        localStorage.setItem(chaveTarefas, JSON.stringify(tarefas));
    } catch {
        window.alert("Não foi possível salvar. O texto continua no campo para tentar novamente.");
        return;
    }

    botao.disabled = true;
    campoTarefa.readOnly = true;
    botao.textContent = "Adicionando…";

    // Breve intervalo para exibir o indicador durante a inclusão local.
    setTimeout(function () {
        adicionarTarefa(nome);
        formulario.reset();
        botao.textContent = "Adicionar";
        botao.disabled = false;
        campoTarefa.readOnly = false;
        campoTarefa.focus();
    }, 350);
});
