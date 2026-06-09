const btnAdicionar = document.getElementById('inserir');
const tarefaTexto = document.getElementById('tarefa');
const listaTarefas = document.getElementById('lista');

function adicionarTarefa() {
    const texto = tarefaTexto.value.trim();
    
    if (texto === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }

    const novoItem = document.createElement('li');
    
    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto;
    novoItem.appendChild(spanTexto);

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = '×'; 
    btnExcluir.className = 'btn-excluir'; 
    
    btnExcluir.addEventListener('click', function(evento) {
        evento.stopPropagation(); 
        novoItem.remove();
    });
novoItem.appendChild(btnExcluir);

   novoItem.addEventListener('click', function() {
        novoItem.classList.toggle('concluida');
    });

    listaTarefas.appendChild(novoItem);
    
    tarefaTexto.value = '';
    tarefaTexto.focus();
}

btnAdicionar.addEventListener('click', adicionarTarefa);

tarefaTexto.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        adicionarTarefa();
    }
});