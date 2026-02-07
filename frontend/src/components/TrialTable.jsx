import React from 'react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { formatDate } from '../utils/format';

const StatusBadge = ({ status }) => {
    const styles = {
        Recruiting: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 ring-1 ring-emerald-500/30',
        Active: 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary ring-1 ring-primary/30',
        Completed: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 ring-1 ring-slate-500/20',
        Suspended: 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 ring-1 ring-rose-500/30',
    };

    return (
        <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold ${styles[status] || styles.Completed}`}>
            <span className={`w-1.5 h-1.5 rounded-full mr-2 ${status === 'Recruiting' ? 'bg-emerald-500' :
                    status === 'Active' ? 'bg-primary animate-pulse' :
                        status === 'Suspended' ? 'bg-rose-500' : 'bg-slate-400'
                }`} />
            {status}
        </span>
    );
};

const ThreatLevel = ({ level, score }) => {
    const styles = {
        High: 'text-rose-600 dark:text-rose-400',
        Medium: 'text-amber-600 dark:text-amber-400',
        Low: 'text-emerald-600 dark:text-emerald-400',
    };

    const bgStyles = {
        High: 'bg-gradient-to-r from-rose-500 to-rose-600',
        Medium: 'bg-gradient-to-r from-amber-500 to-amber-600',
        Low: 'bg-gradient-to-r from-emerald-500 to-emerald-600',
    };

    return (
        <div className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-lg ${bgStyles[level]} flex items-center justify-center text-white text-xs font-bold shadow-sm`}>
                {score}
            </div>
            <span className={`text-xs font-medium ${styles[level]}`}>{level}</span>
        </div>
    );
};

const TrialTable = ({ trials, onRowClick }) => {
    return (
        <div className="rounded-2xl border bg-card overflow-hidden shadow-sm">
            {/* Header */}
            <div className="px-6 py-4 border-b bg-muted/30 flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-foreground">Clinical Trials</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{trials.length} trials found</p>
                </div>
                <button className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                    View All <ExternalLink size={14} />
                </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-muted/20 border-b">
                        <tr>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Trial ID</th>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Title</th>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phase</th>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Risk</th>
                            <th className="h-12 px-6 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Updated</th>
                            <th className="h-12 px-6 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {trials.map((trial) => (
                            <tr
                                key={trial.id}
                                onClick={() => onRowClick && onRowClick(trial.id)}
                                className="group hover:bg-primary/5 cursor-pointer transition-colors relative"
                            >
                                {/* Hover accent */}
                                <td className="relative">
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <span className="block p-6 font-mono font-medium text-primary">{trial.id}</span>
                                </td>
                                <td className="p-6 max-w-[280px]">
                                    <span className="font-medium text-foreground truncate block" title={trial.title}>
                                        {trial.title}
                                    </span>
                                </td>
                                <td className="p-6"><StatusBadge status={trial.status} /></td>
                                <td className="p-6">
                                    <span className="px-3 py-1.5 bg-secondary rounded-lg text-xs font-semibold">
                                        {trial.phase}
                                    </span>
                                </td>
                                <td className="p-6"><ThreatLevel level={trial.threatLevel} score={trial.threatScore} /></td>
                                <td className="p-6 text-muted-foreground">{formatDate(trial.lastUpdated)}</td>
                                <td className="p-6 text-right">
                                    <button className="p-2.5 rounded-xl bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white">
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TrialTable;
