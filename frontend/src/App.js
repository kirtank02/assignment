import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import Analytics from './components/Analytics';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [stats, setStats] = useState({
        totalFeedbacks: 0,
        averageRating: 0,
        positiveCount: 0,
        negativeCount: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchFeedbacks = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/feedback`);
            setFeedbacks(response.data.feedbacks);
            setError('');
        } catch (err) {
            setError('Failed to load feedbacks. Please check if the backend is running.');
            console.error('Error fetching feedbacks:', err);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/stats`);
            setStats(response.data);
        } catch (err) {
            console.error('Error fetching stats:', err);
        }
    };

    const loadData = async () => {
        setLoading(true);
        await Promise.all([fetchFeedbacks(), fetchStats()]);
        setLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleFeedbackSubmitted = () => {
        loadData();
    };

    return (
        <div className="app">
            <header className="header">
                <h1>📊 Feedback Management Dashboard</h1>
                <p>Share your thoughts and help us improve</p>
            </header>

            {error && <div className="error">{error}</div>}

            <div className="analytics-section">
                <Analytics stats={stats} />
            </div>

            <div className="main-content">
                <div className="form-section">
                    <h2>Submit Feedback</h2>
                    <FeedbackForm onFeedbackSubmitted={handleFeedbackSubmitted} />
                </div>

                <div className="feedback-section">
                    <h2>Recent Feedbacks</h2>
                    <FeedbackTable feedbacks={feedbacks} loading={loading} />
                </div>
            </div>
        </div>
    );
}

export default App;
