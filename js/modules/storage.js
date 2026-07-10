import { CONFIG } from '../config.js';
import { logger } from './logger.js';

export const storage = {
    save(data) {
        try {
            localStorage.setItem(CONFIG.LOCAL_STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            logger.error('Failed saving data to local storage.');
        }
    },
    load() {
        try {
            const raw = localStorage.getItem(CONFIG.LOCAL_STORAGE_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            logger.error('Invalid JSON structural string encountered during local storage initialization.');
            return null;
        }
    }
};