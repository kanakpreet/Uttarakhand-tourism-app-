import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { submitFeedback } from '../services/mapService';

const Feedback = () => {
  const { t } = useTranslation();
  const [feedback, setFeedback] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      await submitFeedback(feedback);
      setMessage(t('feedback_success'));
      setFeedback('');
    } catch (err) {
      setError(t('feedback_error'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="feedback-container">
      <h2>{t('feedback_title')}</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder={t('feedback_placeholder')}
          rows={4}
          disabled={submitting}
        />
        <button type="submit" disabled={submitting || !feedback.trim()}>
          {submitting ? t('submitting') : t('submit_feedback')}
        </button>
      </form>
      {message && <div className="feedback-message success">{message}</div>}
      {error && <div className="feedback-message error">{error}</div>}
    </div>
  );
};

export default Feedback;