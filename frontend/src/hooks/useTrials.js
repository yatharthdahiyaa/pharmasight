import { useState, useEffect } from 'react';
import { api } from '../api/client';

// Mock data fallback if API fails
const MOCK_TRIALS = [
    { id: 'NCT001', nct_id: 'NCT001', title: 'Phase 3 Cardiology Study', status: 'Recruiting', phase: 'Phase III', threatLevel: 'Low', threatScore: 25, lastUpdated: '2024-03-10' },
    { id: 'NCT002', nct_id: 'NCT002', title: 'Oncology Immunotherapy', status: 'Active', phase: 'Phase II', threatLevel: 'High', threatScore: 85, lastUpdated: '2024-03-09' },
    { id: 'NCT003', nct_id: 'NCT003', title: 'Diabetes Management', status: 'Completed', phase: 'Phase IV', threatLevel: 'Medium', threatScore: 45, lastUpdated: '2024-03-08' },
];

export function useTrials({ pollingInterval = 0 } = {}) {
    const [trials, setTrials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);
    const [source, setSource] = useState('');
    const [nextPageToken, setNextPageToken] = useState(null);

    const transformTrials = (data) => {
        return data.map(trial => {
            const raw = trial.raw_data || {};
            return {
                id: trial.id,
                nct_id: raw.nct_id || trial.id,
                title: raw.title || `Trial ${trial.id}`,
                sponsor: raw.sponsor || 'Unknown Sponsor',
                phase: raw.phase || 'Unknown Phase',
                status: raw.status || 'Active',
                indication: raw.indication || 'Unknown Indication',
                therapeutic_area: raw.indication || 'General',
                enrollment: raw.enrollment || 0,
                lastUpdated: trial.created_at || new Date().toISOString(),
                threatScore: raw.threat_score || 0,
                threatLevel: raw.threat_level || (raw.threat_score > 75 ? 'High' : raw.threat_score > 39 ? 'Medium' : 'Low'),
                confidence: raw.confidence || 0,
                raw_data: raw,
                source: trial.source,
            };
        });
    };

    const fetchTrials = async (isLoadMore = false, isPolling = false) => {
        try {
            if (isLoadMore) {
                setLoadingMore(true);
            } else if (!isPolling) {
                setLoading(true);
            }

            const tokenToUse = isLoadMore ? nextPageToken : null;
            const data = await api.getTrials(tokenToUse);
            const newTrials = transformTrials(data.trials);

            if (isLoadMore) {
                setTrials(prev => [...prev, ...newTrials]);
            } else {
                setTrials(newTrials);
            }

            setSource(data.source);
            setNextPageToken(data.next_page_token || null);
        } catch (err) {
            console.error('Failed to fetch trials:', err);
            setError(err);
            if (!isLoadMore && !isPolling) {
                setTrials(MOCK_TRIALS);
                setSource('mock');
            }
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    };

    useEffect(() => {
        fetchTrials();

        if (pollingInterval > 0) {
            const intervalId = setInterval(() => {
                fetchTrials(false, true);
            }, pollingInterval);
            return () => clearInterval(intervalId);
        }
    }, [pollingInterval]);

    const loadMore = () => {
        if (nextPageToken && !loadingMore) {
            fetchTrials(true);
        }
    };

    return { trials, loading, loadingMore, error, source, loadMore, hasMore: !!nextPageToken, refetch: () => fetchTrials(false) };
}

// Hook to get a single trial with prediction
export function useTrial(trialId) {
    const [trial, setTrial] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!trialId) {
            setLoading(false);
            return;
        }

        const fetchTrialData = async () => {
            try {
                setLoading(true);

                // Fetch trial - threat data is already in raw_data from precached JSON
                const trialData = await api.getTrial(trialId);
                const raw = trialData.raw_data || {};

                setTrial({
                    id: trialData.id,
                    nct_id: raw.nct_id || trialData.id,
                    title: raw.title || `Trial ${trialData.id}`,
                    sponsor: raw.sponsor || 'Unknown Sponsor',
                    phase: raw.phase || 'Unknown Phase',
                    status: raw.status || 'Active',
                    indication: raw.indication || 'Unknown Indication',
                    enrollment: raw.enrollment || 0,
                    // Threat data from precached JSON
                    threat_score: raw.threat_score || 0,
                    threat_level: raw.threat_level || 'Medium',
                    confidence: raw.confidence || 0.85,
                    ...raw,
                });
            } catch (err) {
                console.error('Failed to fetch trial:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTrialData();
    }, [trialId]);

    return { trial, loading, error };
}

// Hook to get AI insight for a trial
export function useInsight(trialId) {
    const [insight, setInsight] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchInsight = async () => {
        if (!trialId) return;

        try {
            setLoading(true);
            const data = await api.getInsight(trialId);
            // Backend returns {id, trial_id, content: {...}, tier_used, created_at}
            // Unwrap the content field and merge with metadata for frontend access
            const insightContent = data.content || {};
            setInsight({
                ...insightContent,
                source: data.tier_used,
                id: data.id,
                trial_id: data.trial_id,
            });
        } catch (err) {
            console.error('Failed to fetch insight:', err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return { insight, loading, error, fetchInsight };
}
