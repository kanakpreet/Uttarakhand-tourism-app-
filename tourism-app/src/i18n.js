import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslation from './locales/en.json';
import esTranslation from './locales/es.json';
import npTranslation from './locales/np.json';
import frTranslation from './locales/fr.json';
import mrTranslation from './locales/mr.json';

const resources = {
  en: {
    translation: enTranslation.translation
  },
  es: {
    translation: esTranslation.translation
  },
  np: {
    translation: npTranslation.translation
  },
  fr: {
    translation: frTranslation.translation
  },
  mr: {
    translation: mrTranslation.translation
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;