import { TaskManager } from './classes/TaskManager.js';
import { PersonalTask, OfficeTask } from './classes/Task.js';
import { storage } from './modules/storage.js';
import { ui } from './modules/ui.js';
import { fetchSampleTasks } from './modules/api.js';
import { debounce } from './modules/debounce.js';
import { throttle } from './modules/throttle.js';
import { validateTask } from './modules/validator.js';
import { logger } from './modules/logger.js';

const manager = new TaskManager();

// System States Filters
let currentSearchQuery = '';
let currentPriorityFilter = 'all';

// Session 4: Macro task vs Microtask evaluation loop setup 
function simulateAsynchronousIndicator() {
    ui.toggleLoading(true);
    setTimeout(() => {
        logger.log("Session 4: Macrotask boundary checkpoint passed.");
    }, 0);
    
    Promise.resolve().then(() => {
        logger.log("Session 4: Microtask queue operation evaluated.");
        ui.toggleLoading(false);
    });
}

function updateAppLayout() {
    let filtered = manager.tasks;

    if (currentSearchQuery) {
        filtered = filtered.filter(t => t.title.toLowerCase().includes(currentSearchQuery.toLowerCase()));
    }
    if (currentPriorityFilter !== 'all') {
        filtered = filtered.filter(t => t.priority === currentPriorityFilter);
    }

    ui.renderTaskList(filtered, handleToggle, handleDelete, handleDuplicate);
    const stats = manager.getStats();
    ui.renderStats(stats.total, stats.completed);
}

// Session 3: Binding explicitly context
function handleToggle(id) {
    manager.toggleTask(id);
    storage.save(manager.tasks);
    updateAppLayout();
}

function handleDelete(id) {
    manager.deleteTask(id);
    storage.save(manager.tasks);
    updateAppLayout();
}

// Session 7: Shallow vs Deep structural cloning architecture
function handleDuplicate(targetTask) {
    simulateAsynchronousIndicator();
    const cloned = structuredClone(targetTask);
    cloned.id = `task_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
    cloned.title = `${cloned.title} (Copy)`;
    manager.addTask(cloned);
    storage.save(manager.tasks);
    updateAppLayout();
}

// Form Handlers
document.getElementById('task-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('task-title').value;
    const type = document.getElementById('task-type').value;
    const priority = document.getElementById('task-priority').value;
    const date = document.getElementById('task-date').value;

    if (!validateTask(title, date)) {
        alert('Validation Failed!');
        return;
    }

    const newTask = type === 'Office' ? new OfficeTask(title, priority, date) : new PersonalTask(title, priority, date);
    
    manager.addTask(newTask);
    storage.save(manager.tasks);
    updateAppLayout();
    this.reset();
});

// Session 9: Debounced searching processes
document.getElementById('search-input').addEventListener('input', debounce((e) => {
    currentSearchQuery = e.target.value;
    updateAppLayout();
}, 300));

document.getElementById('filter-priority').addEventListener('change', (e) => {
    currentPriorityFilter = e.target.value;
    updateAppLayout();
});

// Throttled Scroll Listener implementation
document.getElementById('scroll-wrapper').addEventListener('scroll', throttle(() => {
    logger.log('Throttled wrapper list tracking movement detected.');
}, 200));

// Session 5 & 8: Fetching external dynamic files asynchronously
document.getElementById('fetch-sample-btn').addEventListener('click', async () => {
    try {
        simulateAsynchronousIndicator();
        const rawTasks = await fetchSampleTasks();
        rawTasks.forEach(item => {
            const t = item.type === 'Office' ? new OfficeTask(item.title, item.priority, item.dueDate) : new PersonalTask(item.title, item.priority, item.dueDate);
            if (item.completed) t.completed = true;
            manager.addTask(t);
        });
        storage.save(manager.tasks);
        updateAppLayout();
    } catch(err) {
        logger.error(err.message);
    }
});

// Session 8: Exporting elements
document.getElementById('export-json-btn').addEventListener('click', () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(manager.tasks, null, 2));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "tasks_export.json");
    dlAnchorElem.click();
});

// Session 10: Final Features integration (Dark Mode Configuration State)
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme-dark-enabled', isDark);
});

// Initialization Bootstrap Phase
(function init() {
    if (localStorage.getItem('theme-dark-enabled') === 'true') {
        document.body.classList.add('dark-mode');
    }
    const localData = storage.load();
    if (localData && Array.isArray(localData)) {
        localData.forEach(item => {
            const t = item.type === 'Office' ? new OfficeTask(item.title, item.priority, item.dueDate) : new PersonalTask(item.title, item.priority, item.dueDate);
            t.id = item.id;
            t.completed = item.completed;
            manager.addTask(t);
        });
    }
    updateAppLayout();
})();