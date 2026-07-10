export const ui = {
    renderStats(total, completed) {
        document.getElementById('stat-total').textContent = total;
        document.getElementById('stat-completed').textContent = completed;
    },
    
    toggleLoading(show) {
        document.getElementById('loading-indicator').style.display = show ? 'block' : 'none';
    },

    renderTaskList(tasks, onToggle, onDelete, onDuplicate) {
        const listEl = document.getElementById('task-list');
        listEl.innerHTML = '';

        tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <span><strong>[${task.type}]</strong> ${task.title} (${task.priority}) - <small>${task.dueDate}</small></span>
                <div>
                    <button class="toggle-btn">${task.completed ? 'Undo' : 'Done'}</button>
                    <button class="dup-btn">ℹ️ Dup</button>
                    <button class="del-btn" style="background:#dc3545">X</button>
                </div>
            `;

            li.querySelector('.toggle-btn').addEventListener('click', () => onToggle(task.id));
            li.querySelector('.dup-btn').addEventListener('click', () => onDuplicate(task));
            li.querySelector('.del-btn').addEventListener('click', () => onDelete(task.id));

            listEl.appendChild(li);
        });
    }
};