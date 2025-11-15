import React from 'react';
import './Analytics.css';

function Analytics({ stats }) {
    const { totalFeedbacks, averageRating, positiveCount, negativeCount } = stats;

    return (
        <div className="analytics">
            <div className="stat-card total">
                <h3>Total Feedbacks</h3>
                <div className="value">{totalFeedbacks}</div>
                <p className="subtitle">All time submissions</p>
            </div>

            <div className="stat-card average">
                <h3>Average Rating</h3>
                <div className="value">
                    {averageRating > 0 ? averageRating.toFixed(1) : '0.0'}
                    <span className="stars-small">⭐</span>
                </div>
                <p className="subtitle">Out of 5.0</p>
            </div>

            <div className="stat-card positive">
                <h3>Positive Reviews</h3>
                <div className="value">{positiveCount}</div>
                <p className="subtitle">Ratings 4-5 ⭐</p>
            </div>

            <div className="stat-card negative">
                <h3>Negative Reviews</h3>
                <div className="value">{negativeCount}</div>
                <p className="subtitle">Ratings 1-2 ⭐</p>
            </div>
        </div>
    );
}

export default Analytics;
