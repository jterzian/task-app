import { Task, TaskManager } from './classes.js';
import { createTaskElement, updateTaskCounts } from './utils.js';

const taskManager = new TaskManager();
taskManager.loadFromLocalStorage();

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function renderTasks() {
    taskList.innerHTML = '';
    taskManager.tasks.forEach(task => {
        const li = createTaskElement(task);
        taskList.appendChild(li);
    });
    updateTaskCounts(taskManager);
}

// Adicionar tarefa
addTaskBtn.addEventListener('click', () => {
    const title = taskInput.value.trim();
    if (title) {
        const task = new Task(title);
        taskManager.addTask(task);
        renderTasks();
        taskInput.value = '';
    } else {
        alert('Digite uma tarefa!');
    }
});

// Remover tarefa
document.addEventListener('removeTask', e => {
    taskManager.removeTask(e.detail);
    renderTasks();
});

// Alternar concluído
document.addEventListener('toggleTask', e => {
    taskManager.toggleTask(e.detail);
    renderTasks();
});

// Render inicial
renderTasks();
