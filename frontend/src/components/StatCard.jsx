import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

const StatCard = ({ title, value, trend, trendValue, icon: Icon, className }) => {
    const getTrendColor = (t) => {
        if (t === 'up') return 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20';
        if (t === 'down') return 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/20';
        return 'text-muted-foreground bg-muted';
    };

    const getTrendIcon = (t) => {
        if (t === 'up') return ArrowUpRight;
        if (t === 'down') return ArrowDownRight;
        return Minus;
    };

    const TrendIcon = getTrendIcon(trend);

    return (
        <div className={`group relative p-6 rounded-2xl border bg-card text-card-foreground shadow-sm overflow-hidden card-hover ${className}`}>
            {/* Left accent border */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-2">{title}</p>
                    <h2 className="text-4xl font-bold text-foreground tracking-tight">{value}</h2>
                </div>
                {Icon && (
                    <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-7 w-7 text-white" />
                    </div>
                )}
            </div>
            {trend && (
                <div className="mt-5 flex items-center gap-2 pt-4 border-t border-border/50">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${getTrendColor(trend)}`}>
                        <TrendIcon className="h-3.5 w-3.5" />
                        {trendValue}
                    </span>
                    <span className="text-xs text-muted-foreground">vs last month</span>
                </div>
            )}
        </div>
    );
};

export default StatCard;
