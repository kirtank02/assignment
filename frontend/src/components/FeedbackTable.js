import React from 'react';
import './FeedbackTable.css';

function FeedbackTable({ feedbacks, loading }) {
    if (loading) {
        return <div className="loading">Loading feedbacks...</div>;
    }

    if (!feedbacks || feedbacks.length === 0) {
        return (
            <div className="no-feedbacks">
                <p>No feedbacks yet. Be the first to share your thoughts!</p>
            </div>
        );
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getRatingColor = (rating) => {
        if (rating >= 4) return '#4facfe';
        if (rating >= 3) return '#fee140';
        return '#fa709a';
    };

    return (
        <div className="feedback-table-container">
            <div className="table-wrapper">
                <table className="feedback-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Rating</th>
                            <th>Message</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {feedbacks.map((feedback) => (
                            <tr key={feedback.id}>
                                <td className="name-cell">{feedback.name}</td>
                                <td className="email-cell">{feedback.email}</td>
                                <td className="rating-cell">
                                    <span
                                        className="rating-badge"
                                        style={{ backgroundColor: getRatingColor(feedback.rating) }}
                                    >
                                        {'⭐'.repeat(feedback.rating)}
                                    </span>
                                    <span className="rating-text">{feedback.rating}/5</span>
                                </td>
                                <td className="message-cell">{feedback.message}</td>
                                <td className="date-cell">{formatDate(feedback.createdAt)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default FeedbackTable;
