import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { login, signup } from '../services/authService';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSelector from './LanguageSelector';

const AuthPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isLogin, setIsLogin] = useState(true);
  const [legalId, setLegalId] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!isLogin && password !== confirmPassword) {
      setError(t('passwords_do_not_match'));
      return;
    }
    
    setLoading(true);
    
    try {
      if (isLogin) {
        const response = await login(legalId, password);
        if (response.success) {
          // Store user in localStorage for simplicity (in a real app, use secure storage)
          localStorage.setItem('user', JSON.stringify(response.user));
          navigate('/dashboard');
        }
      } else {
        const response = await signup(legalId, username, password);
        if (response.success) {
          // Store user in localStorage for simplicity (in a real app, use secure storage)
          localStorage.setItem('user', JSON.stringify(response.user));
          navigate('/dashboard');
        }
      }
    } catch (err) {
      setError(err.message || (isLogin ? t('login_error') : t('signup_error')));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-background">
        <div className="auth-overlay"></div>
        <div className="auth-content">
          <div className="auth-main">
            <div className="auth-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2>{isLogin ? t('login') : t('signup')}</h2>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <LanguageSelector />
                  <button onClick={toggleTheme} className="theme-toggle" style={{ padding: '5px 10px', fontSize: '14px' }}>
                    {isDarkMode ? t('light_mode') : t('dark_mode')}
                  </button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="legalId">{t('legal_id')}</label>
                  <input
                    type="text"
                    id="legalId"
                    value={legalId}
                    onChange={(e) => setLegalId(e.target.value)}
                    required
                  />
                </div>
                
                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="username">{t('username')}</label>
                    <input
                      type="text"
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                )}
                
                <div className="form-group">
                  <label htmlFor="password">{t('password')}</label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                
                {!isLogin && (
                  <div className="form-group">
                    <label htmlFor="confirmPassword">{t('confirm_password')}</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                )}
                
                {error && <div className="error-message">{error}</div>}
                
                <button type="submit" disabled={loading}>
                  {loading ? t('processing') : (isLogin ? t('login') : t('signup'))}
                </button>
              </form>
              
              <div className="auth-toggle">
                <p>
                  {isLogin ? t('no_account') : t('have_account')}{' '}
                  <button onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? t('signup') : t('login')}
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;