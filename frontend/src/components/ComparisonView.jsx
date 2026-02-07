// src/components/ComparisonView.jsx
import { X } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/format';

export default function ComparisonView({ trials, onClose }) {
    if (trials.length === 0) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900">Compare Trials</h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                <div className="flex-1 overflow-auto p-6">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Metric</th>
                                {trials.map(trial => (
                                    <th key={trial.id} className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                        {trial.nct_id}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <ComparisonRow label="Threat Score" values={trials.map(t => `${t.threat_score}/100`)} />
                            <ComparisonRow label="Threat Level" values={trials.map(t => t.threat_level)} />
                            <ComparisonRow label="Sponsor" values={trials.map(t => t.sponsor)} />
                            <ComparisonRow label="Phase" values={trials.map(t => t.phase)} />
                            <ComparisonRow label="Revenue Impact" values={trials.map(t => formatCurrency(t.revenue_impact))} />
                            <ComparisonRow label="Predicted Approval" values={trials.map(t => formatDate(t.estimated_approval_date))} />
                            <ComparisonRow label="Enrollment" values={trials.map(t => t.enrollment_count?.toLocaleString() || 'N/A')} />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function ComparisonRow({ label, values }) {
    return (
        <tr className="border-b border-gray-100 hover:bg-gray-50">
            <td className="py-3 px-4 text-sm font-medium text-gray-700">{label}</td>
            {values.map((value, i) => (
                <td key={i} className="py-3 px-4 text-sm text-gray-900">{value}</td>
            ))}
        </tr>
    );
}
