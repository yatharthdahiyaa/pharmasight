// src/utils/format.js
import { format, parseISO, formatDistanceToNow } from 'date-fns';

export function formatCurrency(value, currency = 'USD') {
    if (value === null || value === undefined) return 'N/A';

    if (value >= 1) {
        return `$${value.toFixed(1)}B`;
    }
    return `$${(value * 1000).toFixed(0)}M`;
}

export function formatDate(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
        return format(date, 'MMM dd, yyyy');
    } catch {
        return 'Invalid date';
    }
}

export function formatQuarter(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
        const quarter = Math.ceil((date.getMonth() + 1) / 3);
        return `Q${quarter} ${date.getFullYear()}`;
    } catch {
        return 'N/A';
    }
}

export function formatRelativeTime(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = typeof dateString === 'string' ? parseISO(dateString) : dateString;
        return formatDistanceToNow(date, { addSuffix: true });
    } catch {
        return 'N/A';
    }
}

export function formatNumber(num) {
    if (num === null || num === undefined) return 'N/A';
    return num.toLocaleString();
}

export function formatPercentage(value, decimals = 0) {
    if (value === null || value === undefined) return 'N/A';
    return `${(value * 100).toFixed(decimals)}%`;
}

export function truncateText(text, maxLength = 100) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}
