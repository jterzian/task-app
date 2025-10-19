export function createTaskElement(task) {
    const li = document.createElement('li');
    li.textContent = task.title;
    li.dataset.id = task.id;

    if (task.completed) li.classList.add('completed');

    // Botão de remover
    const btn = document.createElement('button');
    btn.textContent = '❌';
    btn.style.marginLeft = '10px';
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // evita disparar o toggle
        document.dispatchEvent(new CustomEvent('removeTask', { detail: task.id }));
    });

    li.appendChild(btn);

    // Clique para alternar concluído
    li.addEventListener('click', () => {
        document.dispatchEvent(new CustomEvent('toggleTask', { detail: task.id }));
    });

    return li;
}

export function updateTaskCounts(taskManager) {
    document.getElementById('pendingCount').textContent = taskManager.getPendingTasks().length;
    document.getElementById('completedCount').textContent = taskManager.getCompletedTasks().length;
}
