import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Map from './Map';
import Feedback from './Feedback';
import LanguageSelector from './LanguageSelector';
import { logout } from '../services/authService';
import { useTheme } from '../contexts/ThemeContext';
import { getReviews } from '../services/reviewService';

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [preferences, setPreferences] = useState({
    food: false,
    picnic_spots: false,
    spiritual_places: false,
    shopping: false
  });
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
    } else {
      setUser(JSON.parse(userData));
    }
    
    // Fetch reviews
    const fetchReviews = async () => {
      try {
        const reviewData = await getReviews();
        setReviews(reviewData);
      } catch (err) {
        console.error('Failed to fetch reviews:', err);
      }
    };

    fetchReviews();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('user');
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handlePreferenceChange = (pref) => {
    setPreferences(prev => ({
      ...prev,
      [pref]: !prev[pref]
    }));
  };

  // Function to render star ratings
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} style={{ color: i < rating ? '#f39c12' : '#bdc3c7' }}>
        ★
      </span>
    ));
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>{t('app_title')}</h1>
        <div className="header-controls">
          <LanguageSelector />
          <button onClick={toggleTheme} className="theme-toggle">
            {isDarkMode ? t('light_mode') : t('dark_mode')}
          </button>
          <button onClick={handleLogout} className="logout-btn">
            {t('logout')}
          </button>
        </div>
      </header>
      
      <main>
        <section className="welcome-section">
          <h2>{t('welcome')}, {user.username}!</h2>
          <p>{t('description')}</p>
        </section>
        
        <section className="preferences-section">
          <h2>{t('preferences')}</h2>
          <div className="preferences-grid">
            <div className="preference-item">
              <input
                type="checkbox"
                id="food"
                checked={preferences.food}
                onChange={() => handlePreferenceChange('food')}
              />
              <label htmlFor="food">{t('food')}</label>
            </div>
            <div className="preference-item">
              <input
                type="checkbox"
                id="picnic_spots"
                checked={preferences.picnic_spots}
                onChange={() => handlePreferenceChange('picnic_spots')}
              />
              <label htmlFor="picnic_spots">{t('picnic_spots')}</label>
            </div>
            <div className="preference-item">
              <input
                type="checkbox"
                id="spiritual_places"
                checked={preferences.spiritual_places}
                onChange={() => handlePreferenceChange('spiritual_places')}
              />
              <label htmlFor="spiritual_places">{t('spiritual_places')}</label>
            </div>
            <div className="preference-item">
              <input
                type="checkbox"
                id="shopping"
                checked={preferences.shopping}
                onChange={() => handlePreferenceChange('shopping')}
              />
              <label htmlFor="shopping">{t('shopping')}</label>
            </div>
          </div>
        </section>
        
        <div className="map-feedback-container">
          <section className="map-section">
            <Map preferences={preferences} />
          </section>
          
          <div className="sidebar">
            <section className="reviews-section">
              <h2>{t('user_reviews')}</h2>
              <div className="reviews-container">
                {reviews.map((review) => (
                  <div key={review.id} className="review-item">
                    <div className="review-header">
                      <span className="review-user">{review.userName}</span>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <div className="review-rating">
                      {renderStars(review.rating)}
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
            
            <section className="feedback-section">
              <Feedback />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;