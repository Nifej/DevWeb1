/**
 * TaskMaster - Sistema CRUD de Tarefas
 * Script principal com funcionalidades básicas
 */

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema TaskMaster carregado com sucesso!');
    
    // Configuração inicial da data/hora para o formulário de nova tarefa
    configurarDataHoraPadrao();
    
    // Configuração dos formulários
    configurarFormularios();
});

/**
 * Configura a data/hora padrão para o campo datetime-local
 */
function configurarDataHoraPadrao() {
    const dataHoraInput = document.getElementById('dataHora');
    const dataHoraEditarInput = document.getElementById('dataHoraEditar');
    
    // Configura para nova tarefa (amanhã às 09:00)
    if (dataHoraInput) {
        const amanha = new Date();
        amanha.setDate(amanha.getDate() + 1);
        amanha.setHours(9, 0, 0, 0);
        
        // Formato YYYY-MM-DDTHH:MM
        const formatoDataHora = amanha.toISOString().slice(0, 16);
        dataHoraInput.value = formatoDataHora;
        dataHoraInput.min = new Date().toISOString().slice(0, 16);
    }
    
    // Configura para edição (mantém o valor atual)
    if (dataHoraEditarInput) {
        dataHoraEditarInput.min = new Date().toISOString().slice(0, 16);
    }
}

/**
 * Configura os event listeners dos formulários
 */
function configurarFormularios() {
    const formTarefa = document.getElementById('formTarefa');
    const formEditarTarefa = document.getElementById('formEditarTarefa');
    
    // Formulário de nova tarefa
    if (formTarefa) {
        formTarefa.addEventListener('submit', function(event) {
            event.preventDefault();
            salvarNovaTarefa();
        });
    }
    
    // Formulário de edição de tarefa
    if (formEditarTarefa) {
        formEditarTarefa.addEventListener('submit', function(event) {
            event.preventDefault();
            salvarEdicaoTarefa();
        });
    }
}

/**
 * Simula o salvamento de uma nova tarefa
 */
function salvarNovaTarefa() {
    const nome = document.getElementById('nome').value;
    const prioridade = document.getElementById('prioridade').value;
    
    // Validação básica
    if (!nome || !prioridade) {
        mostrarMensagem('Por favor, preencha todos os campos obrigatórios.', 'warning');
        return;
    }
    
    // Simulação de salvamento
    console.log('Salvando nova tarefa:', {
        nome: nome,
        descricao: document.getElementById('descricao').value,
        prioridade: prioridade,
        dataHora: document.getElementById('dataHora').value
    });
    
    // Mensagem de sucesso
    mostrarMensagem('Tarefa criada com sucesso!', 'success');
    
    // Redireciona após 1.5 segundos
    setTimeout(function() {
        window.location.href = 'listagem.html';
    }, 1500);
}

/**
 * Simula o salvamento da edição de uma tarefa
 */
function salvarEdicaoTarefa() {
    const nome = document.getElementById('nomeEditar').value;
    const prioridade = document.getElementById('prioridadeEditar').value;
    
    // Validação básica
    if (!nome || !prioridade) {
        mostrarMensagem('Por favor, preencha todos os campos obrigatórios.', 'warning');
        return;
    }
    
    // Simulação de atualização
    console.log('Atualizando tarefa:', {
        nome: nome,
        descricao: document.getElementById('descricaoEditar').value,
        prioridade: prioridade,
        dataHora: document.getElementById('dataHoraEditar').value
    });
    
    // Mensagem de sucesso
    mostrarMensagem('Tarefa atualizada com sucesso!', 'success');
    
    // Redireciona após 1.5 segundos
    setTimeout(function() {
        window.location.href = 'listagem.html';
    }, 1500);
}

/**
 * Simula a exclusão de uma tarefa
 * @param {number} id - ID da tarefa a ser excluída
 */
function excluirTarefa(id) {
    console.log(`Excluindo tarefa com ID: ${id}`);
    
    // Fecha o modal
    const modal = bootstrap.Modal.getInstance(document.querySelector('.modal.show'));
    if (modal) {
        modal.hide();
    }
    
    // Mensagem de sucesso
    mostrarMensagem('Tarefa excluída com sucesso!', 'success');
    
    // Simula atualização da lista
    setTimeout(function() {
        window.location.href = 'listagem.html';
    }, 1500);
}

/**
 * Exibe uma mensagem de alerta temporária
 * @param {string} mensagem - Texto da mensagem
 * @param {string} tipo - Tipo da mensagem (success, warning, danger, info)
 */
function mostrarMensagem(mensagem, tipo = 'info') {
    // Cria o elemento da mensagem
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${tipo} alert-dismissible fade show`;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    alertDiv.innerHTML = `
        <i class="bi ${getIconePorTipo(tipo)} me-2"></i>
        ${mensagem}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Adiciona ao corpo da página
    document.body.appendChild(alertDiv);
    
    // Remove automaticamente após 3 segundos
    setTimeout(function() {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 3000);
}

/**
 * Retorna o ícone apropriado para o tipo de mensagem
 * @param {string} tipo - Tipo da mensagem
 * @returns {string} Classe do ícone Bootstrap
 */
function getIconePorTipo(tipo) {
    switch(tipo) {
        case 'success':
            return 'bi-check-circle-fill';
        case 'warning':
            return 'bi-exclamation-triangle-fill';
        case 'danger':
            return 'bi-x-circle-fill';
        case 'info':
        default:
            return 'bi-info-circle-fill';
    }
}

/**
 * Valida se uma data/hora é futura
 * @param {string} dataHora - Data/hora no formato YYYY-MM-DDTHH:MM
 * @returns {boolean} True se for futura
 */
function validarDataFutura(dataHora) {
    const agora = new Date();
    const dataSelecionada = new Date(dataHora);
    return dataSelecionada > agora;
}