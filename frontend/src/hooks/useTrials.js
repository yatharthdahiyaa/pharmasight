import { useState, useEffect } from 'react';
import { api } from '../api/client';

// Mock data fallback if API fails
const MOCK_TRIALS = [
    { id: 'NCT001', nct_id: 'NCT001', title: 'Phase 3 Cardiology Study', status: 'Recruiting', phase: 'Phase III', threatLevel: 'Low', threatScore: 12, lastUpdated: '2024-03-10' },
    { id: 'NCT002', nct_id: 'NCT002', title: 'Oncology Immunotherapy', status: 'Active', phase: 'Phase II', threatLevel: 'High', threatScore: 85, lastUpdated: '2024-03-09' },
    { id: 'NCT003', nct_id: 'NCT003', title: 'Diabetes Management', status: 'Completed', phase: 'Phase IV', threatLevel: 'Medium', threatScore: 45, lastUpdated: '2024-03-08' },
];

export function useTrials() {
    const [trials, setTrials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [source, setSource] = useState('');

    useEffect(() => {
        const fetchTrials = async () => {
            try {
                setLoading(true);
                // Call real backend API
                const data = await api.getTrials();

                // Transform backend data to match frontend expectations
                const transformedTrials = data.trials.map(trial => {
                    const raw = trial.raw_data || {};
                    return {
                        id: trial.id,
                        nct_id: raw.nct_id || trial.id,
                        title: raw.title || `Trial ${trial.id}`,
                        sponsor: raw.sponsor || 'Unknown Sponsor',
                        phase: raw.phase || 'Unknown Phase',
                        status: raw.status || 'Active', // Default to Active if missing
                        indication: raw.indication || 'Unknown Indication',
                        therapeutic_area: raw.indication || 'General', // Map indication to therapeutic area if missing
                        enrollment: raw.enrollment || 0,
                        lastUpdated: trial.created_at || new Date().toISOString(),

                        // Threat Data
                        threatScore: raw.threat_score || 0,
                        threatLevel: raw.threat_level || (raw.threat_score > 70 ? 'High' : raw.threat_score > 40 ? 'Medium' : 'Low'),
                        confidence: raw.confidence || 0,

                        // Raw Data Access
                        raw_data: raw,
                        source: trial.source,
                    };
                });

                setTrials(transformedTrials);
                setSource(data.source);
            } catch (err) {
                console.error('Failed to fetch trials from API, using mock data:', err);
                setError(err);
                setTrials(MOCK_TRIALS);
                setSource('mock');
            } finally {
                setLoading(false);
            }
        };

        fetchTrials();
    }, []);

    return { trials, loading, error, source };
}

// Hook to get a single trial with prediction
export function useTrial(trialId) {
    const [trial, setTrial] = useState(null);
    const [prediction, setPrediction] = useState(null);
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

                // Fetch trial
                const trialData = await api.getTrial(trialId);
                setTrial({
                    id: trialData.id,
                    ...trialData.raw_data,
                });

                // Fetch/create prediction
                try {
                    const predData = await api.createPrediction(trialId);
                    setPrediction(predData);
                } catch (predErr) {
                    console.warn('Could not get prediction:', predErr);
                }
            } catch (err) {
                console.error('Failed to fetch trial:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTrialData();
    }, [trialId]);

    return { trial, prediction, loading, error };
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
            setInsight(data);
        } catch (err) {
            console.error('Failed to fetch insight:', err);
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return { insight, loading, error, fetchInsight };
}
