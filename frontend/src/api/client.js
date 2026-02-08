const API_BASE_URL = 'http://localhost:8000'; // Force localhost for dev reliability

class ApiClient {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = `${this.baseURL}${endpoint}${queryString ? `?${queryString}` : ''}`;

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        return response.json();
    }

    async post(endpoint, data = {}) {
        const url = `${this.baseURL}${endpoint}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }

        return response.json();
    }
}

export const client = new ApiClient(API_BASE_URL);

// API helper functions
export const api = {
    // Trials
    getTrials: (pageToken = null) => {
        const params = pageToken ? { next_page_token: pageToken } : {};
        // Convert params to query string
        const queryString = new URLSearchParams(params).toString();
        return client.get(`/trials/${queryString ? `?${queryString}` : ''}`);
    },
    getTrial: (id) => client.get(`/trials/${id}`),

    // Predictions
    createPrediction: (trialId) => client.post(`/predict/?trial_id=${trialId}`),

    // Insights
    getInsight: (trialId) => client.get(`/insights/${trialId}`),

    // Health
    health: () => client.get('/'),
};
