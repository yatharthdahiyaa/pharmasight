import React from 'react';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

const ThreatScoreCard = ({ trial, score: propScore, level: propLevel, confidence: propConfidence }) => {
    // Support both: passing trial object OR individual props
    const score = propScore ?? trial?.threat_score ?? 0;
    const level = propLevel ?? trial?.threat_level ?? 'Medium';
    const confidence = propConfidence ?? trial?.confidence ?? 0.85;
    const marketSize = trial?.raw_data?.market_size_billions ?? trial?.market_size_billions ?? 0;

    const getStyles = (s) => {
        if (s >= 80) return {
            ring: 'ring-rose-500/30',
            text: 'text-rose-500',
            bg: 'bg-rose-50 dark:bg-rose-900/20',
            gradient: 'from-rose-500 to-orange-500'
        };
        if (s >= 50) return {
            ring: 'ring-amber-500/30',
            text: 'text-amber-500',
            bg: 'bg-amber-50 dark:bg-amber-900/20',
            gradient: 'from-amber-500 to-yellow-500'
        };
        return {
            ring: 'ring-emerald-500/30',
            text: 'text-emerald-500',
            bg: 'bg-emerald-50 dark:bg-emerald-900/20',
            gradient: 'from-emerald-500 to-teal-500'
        };
    };

    const getIcon = (s) => {
        if (s >= 80) return ShieldAlert;
        if (s >= 50) return Shield;
        return ShieldCheck;
    };

    const styles = getStyles(score);
    const Icon = getIcon(score);

    // Calculate percentage for the ring
    const percentage = Math.min(score || 0, 100);
    const circumference = 2 * Math.PI * 58;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    // Format confidence as percentage
    const confidencePercent = Math.round((confidence || 0) * 100);

    return (
        <div className="p-6 rounded-2xl border bg-card text-card-foreground shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">Threat Score</h3>
                <div className={`p-2 rounded-xl ${styles.bg}`}>
                    <Icon className={`w-5 h-5 ${styles.text}`} />
                </div>
            </div>

            <div className="flex items-center justify-center py-4">
                <div className="relative w-36 h-36">
                    {/* Background ring */}
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="72"
                            cy="72"
                            r="58"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="12"
                            className="text-muted/30"
                        />
                        <circle
                            cx="72"
                            cy="72"
                            r="58"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" className={styles.text} style={{ stopColor: 'currentColor' }} />
                                <stop offset="100%" className={styles.text} style={{ stopColor: 'currentColor', stopOpacity: 0.6 }} />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Center content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-4xl font-bold ${styles.text}`}>{score || 0}</span>
                        <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mt-1">
                            {level}
                        </span>
                    </div>
                </div>
            </div>

            {/* Confidence display */}
            <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">Confidence</span>
                    <span className="font-semibold text-gray-900">{confidencePercent}%</span>
                </div>
                <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-pharma-500 to-pharma-600 rounded-full transition-all duration-700"
                        style={{ width: `${confidencePercent}%` }}
                    />
                </div>
            </div>

            {/* Market Cap display */}
            {marketSize > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">Market Size</span>
                        <span className="font-bold text-lg text-[#006666]">${marketSize.toFixed(1)}B</span>
                    </div>
                </div>
            )}

            <p className="text-xs text-muted-foreground text-center mt-4">
                Based on AI analysis of trial data
            </p>
        </div>
    );
};

export default ThreatScoreCard;
