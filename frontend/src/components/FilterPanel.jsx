import React from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';

const FilterPanel = ({ filters, onFilterChange }) => {
    const handleChange = (key, value) => {
        onFilterChange({ ...filters, [key]: value });
    };

    const hasActiveFilters = filters.search || filters.status || filters.phase;

    return (
        <div className="p-5 bg-card border rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                        <SlidersHorizontal className="w-4 h-4 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground">Filters</h3>
                </div>
                {hasActiveFilters && (
                    <button
                        onClick={() => onFilterChange({ search: '', status: '', phase: '' })}
                        className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-muted transition-colors"
                    >
                        <X className="w-3 h-3" /> Clear all
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search trials..."
                        value={filters.search || ''}
                        onChange={(e) => handleChange('search', e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                </div>

                <select
                    value={filters.status || ''}
                    onChange={(e) => handleChange('status', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none cursor-pointer"
                >
                    <option value="">All Statuses</option>
                    <option value="Recruiting">Recruiting</option>
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                    <option value="Suspended">Suspended</option>
                </select>

                <select
                    value={filters.phase || ''}
                    onChange={(e) => handleChange('phase', e.target.value)}
                    className="w-full px-4 py-2.5 text-sm border rounded-xl bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none cursor-pointer"
                >
                    <option value="">All Phases</option>
                    <option value="Phase 1">Phase 1</option>
                    <option value="Phase 2">Phase 2</option>
                    <option value="Phase 3">Phase 3</option>
                    <option value="Phase 4">Phase 4</option>
                </select>
            </div>
        </div>
    );
};

export default FilterPanel;
