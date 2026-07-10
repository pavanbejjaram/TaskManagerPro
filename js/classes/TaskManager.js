export class TaskManager {
    constructor() {
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push(task);
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) task.completed = !task.completed;
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        return { total, completed };
    }

    // Session 7: Custom iterator implementation
    [Symbol.iterator]() {
        let index = 0;
        const tasks = this.tasks;
        return {
            next() {
                if (index < tasks.length) {
                    return { value: tasks[index++], done: false };
                }
                return { done: true };
            }
        };
    }
}