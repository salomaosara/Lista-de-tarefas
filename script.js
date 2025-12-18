//Utilize este array para trabalhar com a lista de tarefas
let tarefas = [];

//Selecionando os elementos da página html input
function adicionarLista() {
    const campoTarefa = document.getElementById("inputTarefa");

//Limpando e colocando em maíusculas
    let textoTarefa = campoTarefa.value.trim().toUpperCase();

 // ***** Inclua o comando para tratar o texto aqui 
    if (textoTarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

//Verifique se a tarefa já foi criada!!!    
    if (tarefas.includes(textoTarefa)) {
        alert("Essa tarefa já foi adicionada!");
        campoTarefa.value = "";
        return;
    }

//Adicionando no array tarefas    
    tarefas.push(textoTarefa);
    incluirTarefaLista(textoTarefa);

//Limpando o campo de entrada da Tarefa após a inclusão na lista    
    campoTarefa.value = "";
}

//Chamando a função incluir tarefa
function incluirTarefaLista(textoTarefa) {

 //Selecionando os elementos da página html input e lista    
    const listaTarefas = document.getElementById("listaTarefas");

 //Criando um novo elemento item-lista    
    const novaTarefa = document.createElement("li");
    novaTarefa.classList.add("item-tarefa");
    novaTarefa.innerHTML = `
        <span>${textoTarefa}</span>
        <div class="divLixeira">
            <img class="btnLixeira" onclick="excluirTarefa(this)" src="lixeira.png" alt="Excluir tarefa">
        </div>`;

 //Incluindo o novo elemento na lista        
    listaTarefas.appendChild(novaTarefa);
}

 //Incluindo o texto e botão de excluir no novo item da lista
function excluirTarefa(tarefa) {
    const tarefaClicada = tarefa.closest("li");
    const textoTarefa = tarefaClicada.textContent.trim();    
    tarefas = tarefas.filter(t => t !== textoTarefa);
    tarefaClicada.remove();
}

// 🔹 Função para limpar a lista
function limparLista() {
    tarefas = [];
    document.getElementById("listaTarefas").innerHTML = "";
}

// 🔹 Função para ordenar a lista
function ordenarLista() {
    tarefas.sort();
    document.getElementById("listaTarefas").innerHTML = "";
    tarefas.forEach(tarefa => {
        incluirTarefaLista(tarefa);
    });
}