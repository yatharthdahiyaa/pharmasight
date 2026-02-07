// src/utils/storage.js
const STORAGE_PREFIX = 'pharmasight_';

export const storage = {
    get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(STORAGE_PREFIX + key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Storage get error:', error);
            return defaultValue;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(STORAGE_PREFIX + key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    },

    clear() {
        try {
            Object.keys(localStorage)
                .filter(key => key.startsWith(STORAGE_PREFIX))
                .forEach(key => localStorage.removeItem(key));
            return true;
        } catch (error) {
            console.error('Storage clear error:', error);
            return false;
        }
    },
};

// Specific storage helpers
export const filterStorage = {
    save: (filters) => storage.set('filters', filters),
    load: () => storage.get('filters', {}),
    clear: () => storage.remove('filters'),
};

export const viewPreferences = {
    save: (preferences) => storage.set('view_preferences', preferences),
    load: () => storage.get('view_preferences', { darkMode: false, compactView: false }),
};
