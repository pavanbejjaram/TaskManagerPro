// Session 2: Private generator simulation inside a block scope closure environment
const generateId = (() => {
    let count = 0;
    return () => {
        count++;
        return `task_${Date.now()}_${count}`;
    };
})();

export class Task {
    constructor(title, priority, dueDate, type = 'Personal') {
        this.id = generateId();
        this.title = title;
        this.priority = priority;
        this.dueDate = dueDate;
        this.type = type;
        this.completed = false;
        // Session 7: Symbol Used identifier
        this[Symbol.for('internalKey')] = Math.random();
    }
}

export class PersonalTask extends Task {
    constructor(title, priority, dueDate) {
        super(title, priority, dueDate, 'Personal');
    }
}

export class OfficeTask extends Task {
    constructor(title, priority, dueDate) {
        super(title, priority, dueDate, 'Office');
    }
}