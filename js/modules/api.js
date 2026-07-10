import { CONFIG } from '../config.js';

export async function fetchSampleTasks() {
    const response = await fetch(CONFIG.SAMPLE_DATA_URL);
    if (!response.ok) throw new Error('Network failed reading sample file.');
    return await response.json();
}