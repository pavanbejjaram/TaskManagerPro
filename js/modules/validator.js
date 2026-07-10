export function validateTask(title, dueDate) {
    if (!title || title.trim() === '') return false;
    if (!dueDate) return false;
    return true;
}