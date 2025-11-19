import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageSelector = () => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'np', name: 'नेपाली' },
    { code: 'fr', name: 'Français' },
    { code: 'mr', name: 'मराठी' }
  ];

  return (
    <div className="language-selector">
      <label htmlFor="language-select">{t('language_selector')}:</label>
      <select 
        id="language-select"
        value={i18n.language} 
        onChange={(e) => changeLanguage(e.target.value)}
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;