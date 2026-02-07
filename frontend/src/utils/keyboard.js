// src/utils/keyboard.js
import { useEffect } from 'react';

export function useKeyboardShortcut(key, callback, deps = []) {
    useEffect(() => {
        const handler = (event) => {
            if (event.key === key && !event.ctrlKey && !event.metaKey && !event.altKey) {
                // Ignore if typing in input
                if (['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
                callback(event);
            }
        };

        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, deps);
}

export function useCommandKey(key, callback, deps = []) {
    useEffect(() => {
        const handler = (event) => {
            if ((event.metaKey || event.ctrlKey) && event.key === key) {
                event.preventDefault();
                callback(event);
            }
        };

        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, deps);
}
