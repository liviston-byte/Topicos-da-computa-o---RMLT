const formulario = document.querySelector("#form-tarefa");
const campoTarefa = document.querySelector("#nova-tarefa");
const listaTarefas = document.querySelector(".task-list");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const tarefa = document.createElement("li");
    tarefa.className = "task";

    const info = document.createElement("div");
    info.className = "task-info";

    const titulo = document.createElement("h3");
    titulo.textContent = campoTarefa.value.trim();

    const status = document.createElement("span");
    status.className = "status pending";
    status.textContent = "Pendente";

    info.appendChild(titulo);
    tarefa.append(info, status);
    listaTarefas.appendChild(tarefa);

    formulario.reset();
    campoTarefa.focus();
});
