import React, { useState } from 'react';
import axios from 'axios';
import './FeedbackForm.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function FeedbackForm({ onFeedbackSubmitted }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
        rating: 5
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value
        }));
        setError('');
        setSuccess('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await axios.post(`${API_URL}/api/feedback`, formData);
            setSuccess('Feedback submitted successfully!');
            setFormData({
                name: '',
                email: '',
                message: '',
                rating: 5
            });

            if (onFeedbackSubmitted) {
                onFeedbackSubmitted();
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to submit feedback');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="feedback-form">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your.email@example.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        placeholder="Share your feedback..."
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="rating">Rating *</label>
                    <div className="rating-container">
                        <input
                            type="range"
                            id="rating"
                            name="rating"
                            min="1"
                            max="5"
                            value={formData.rating}
                            onChange={handleChange}
                            className="rating-slider"
                        />
                        <div className="rating-display">
                            <span className="stars">{'⭐'.repeat(formData.rating)}</span>
                            <span className="rating-number">{formData.rating}/5</span>
                        </div>
                    </div>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <button type="submit" disabled={loading} className="submit-btn">
                    {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
            </form>
        </div>
    );
}

export default FeedbackForm;
