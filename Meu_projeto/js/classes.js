export class Task {
    constructor(title) {
        this.title = title;
        this.completed = false;
        this.id = Date.now();
    }

    toggle() {
        this.completed = !this.completed;
    }
}

export class TaskManager {
    constructor() {
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
        this.saveToLocalStorage();
    }

    removeTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveToLocalStorage();
    }

    getTaskById(id) {
        return this.tasks.find(task => task.id === id);
    }

    toggleTask(id) {
        const task = this.getTaskById(id);
        if (task) task.toggle();
        this.saveToLocalStorage();
    }

    getCompletedTasks() {
        return this.tasks.filter(task => task.completed);
    }

    getPendingTasks() {
        return this.tasks.filter(task => !task.completed);
    }

    saveToLocalStorage() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadFromLocalStorage() {
        const tasks = JSON.parse(localStorage.getItem('tasks'));
        if (tasks) {
            this.tasks = tasks.map(t => Object.assign(new Task(), t));
        }
    }
}
