// src/pages/TrialDetail.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Activity, Users, Sparkles, Clock, AlertTriangle, Shield, TrendingUp } from 'lucide-react';
import ThreatScoreCard from '../components/ThreatScoreCard';
import InsightCard from '../components/InsightCard';
import { formatDate } from '../utils/format';
import { useTrial, useInsight } from '../hooks/useTrials';

export default function TrialDetail() {
    const { id: nctId } = useParams(); // Note: this is actually the ID from the route /trials/:id
    const navigate = useNavigate();

    // Use the hooks we created
    const { trial, loading: trialLoading, error: trialError } = useTrial(nctId);

    // We only fetch insight when user requests it, or check if we already have it
    const { insight, loading: insightLoading, error: insightError, fetchInsight } = useInsight(nctId);

    if (trialLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin w-8 h-8 border-2 border-pharma-600 border-t-transparent rounded-full"></div>
            </div>
        );
    }

    if (trialError || !trial) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Failed to load trial</h2>
                <p className="text-gray-600 mb-6 max-w-md text-center">
                    {trialError?.message || "Trial not found or connection error."}
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-2 bg-pharma-600 text-white rounded-lg hover:bg-pharma-700 transition-colors"
                >
                    Return to Dashboard
                </button>
            </div>
        );
    }

    // Normalize data for display
    const displayTrial = {
        nct_id: trial.nct_id || trial.id,
        title: trial.title || `Trial ${trial.id}`,
        sponsor: trial.sponsor || 'Unknown Sponsor',
        phase: trial.phase || 'Unknown Phase',
        therapeutic_area: trial.indication || 'General', // Indication often maps to TA
        indication: trial.indication || 'Unknown Indication',
        enrollment_count: trial.enrollment || 0,
        status: trial.status || 'Active',
        // Threat data from ML prediction
        threat_score: trial.threat_score || 0,
        threat_level: trial.threat_level || 'Low',
        confidence: trial.confidence || 0,
        estimated_approval_date: trial.estimated_approval_date || new Date().toISOString(), // Placeholder if not in data
        market_size_billions: trial.raw_data?.market_size_billions ?? trial.market_size_billions ?? 0,
        raw_data: trial.raw_data || {}
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Dashboard
                    </button>
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${displayTrial.threat_level === 'High'
                                    ? 'bg-red-50 text-red-700 border-red-200'
                                    : displayTrial.threat_level === 'Medium'
                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                        : 'bg-green-50 text-green-700 border-green-200'
                                    }`}>
                                    {displayTrial.threat_level} Risk
                                </span>
                                <h1 className="text-xl font-bold text-gray-900">{displayTrial.nct_id}</h1>
                            </div>
                            <p className="text-gray-700 text-lg mb-4 leading-relaxed max-w-4xl">{displayTrial.title}</p>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                                <span className="flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-gray-400" />
                                    {displayTrial.sponsor}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Activity className="w-4 h-4 text-gray-400" />
                                    {displayTrial.phase}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-gray-400" />
                                    {displayTrial.enrollment_count.toLocaleString()} patients
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Threat Analysis */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Threat Score Card - Pass normalized data */}
                        <ThreatScoreCard trial={displayTrial} />

                        {/* Trial Details Card */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <Shield className="w-5 h-5 text-pharma-600" />
                                Trial Details
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Therapeutic Area</p>
                                    <p className="text-sm font-semibold text-gray-900">{displayTrial.therapeutic_area}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Indication</p>
                                    <p className="text-sm font-semibold text-gray-900">{displayTrial.indication}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Status</p>
                                    <p className="text-sm font-semibold text-gray-900">{displayTrial.status}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Last Updated</p>
                                    <p className="text-sm font-semibold text-gray-900">{formatDate(new Date())}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - AI Insights */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-pharma-600" />
                                    AI Strategy
                                </h2>
                                {insight && (
                                    <span className="flex items-center gap-1 text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded">
                                        <Clock className="w-3 h-3" />
                                        Ready
                                    </span>
                                )}
                            </div>

                            {!insight ? (
                                <div className="text-center py-10">
                                    <div className="w-16 h-16 bg-gradient-to-br from-pharma-500 to-pharma-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-pharma-900/20">
                                        <Sparkles className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="font-semibold text-gray-900 mb-2">Generate Strategic Insights</h3>
                                    <p className="text-sm text-gray-600 mb-6 px-4">
                                        Use our LLM-powered engine to analyze risks and generate actionable recommendations.
                                    </p>
                                    <button
                                        onClick={fetchInsight}
                                        disabled={insightLoading}
                                        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-pharma-600 text-white font-medium rounded-xl hover:bg-pharma-700 transition-all shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {insightLoading ? (
                                            <>
                                                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                <Sparkles className="w-4 h-4" />
                                                Generate Strategy
                                            </>
                                        )}
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    {/* Executive Summary */}
                                    <div className="bg-pharma-50 rounded-lg p-4 border border-pharma-100">
                                        <h4 className="text-sm font-bold text-pharma-900 mb-2">Executive Summary</h4>
                                        <p className="text-sm text-pharma-800 leading-relaxed">
                                            {insight.executive_summary}
                                        </p>
                                    </div>

                                    {/* Recommendations List */}
                                    <div className="space-y-3">
                                        <h4 className="text-sm font-semibold text-gray-900">Recommended Actions</h4>
                                        {insight.recommended_actions?.map((action, idx) => (
                                            <div key={idx} className="flex gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-pharma-200 transition-colors">
                                                <div className="flex-shrink-0 mt-0.5">
                                                    <div className="w-5 h-5 rounded-full bg-white border border-pharma-200 flex items-center justify-center text-xs font-bold text-pharma-700 shadow-sm">
                                                        {idx + 1}
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-700">{action}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4 border-t border-gray-100">
                                        <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
                                            <span>Source: {insight.source || 'AI Model'}</span>
                                            <div className="flex gap-3">
                                                <span>Score: {insight.threat_score || 0}</span>
                                                <span>Confidence: {Math.round((insight.quantitative_backing?.confidence || insight.confidence || 0) * 100)}%</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={fetchInsight}
                                            disabled={insightLoading}
                                            className="w-full px-4 py-2 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 transition-colors text-sm"
                                        >
                                            {insightLoading ? 'Refreshing...' : 'Regenerate Analysis'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
