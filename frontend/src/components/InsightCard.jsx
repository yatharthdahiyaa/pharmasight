// src/components/InsightCard.jsx
import { Star } from 'lucide-react';
import { useState } from 'react';

export default function InsightCard({ insight }) {
    const [starred, setStarred] = useState(false);

    const priorityConfig = {
        HIGH: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' },
        MEDIUM: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
        LOW: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' }
    };

    const config = priorityConfig[insight.priority] || priorityConfig.LOW;

    return (
        <div className={`p-4 rounded-lg border-2 ${config.border} ${config.bg} hover:shadow-md transition-shadow`}>
            <div className="flex items-start justify-between mb-2">
                <span className={`px-2 py-1 rounded text-xs font-bold ${config.text}`}>
                    {insight.priority}
                </span>
                <button
                    onClick={() => setStarred(!starred)}
                    className="p-1 hover:bg-white/50 rounded"
                >
                    <Star className={`w-4 h-4 ${starred ? 'fill-yellow-500 text-yellow-500' : 'text-gray-400'}`} />
                </button>
            </div>
            <p className="text-sm font-semibold text-gray-900 mb-2">{insight.action}</p>
            <p className="text-xs text-gray-600 leading-relaxed">{insight.rationale}</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <span className="px-2 py-0.5 bg-white rounded">{insight.category}</span>
            </div>
        </div>
    );
}
