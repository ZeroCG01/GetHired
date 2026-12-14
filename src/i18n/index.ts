import i18n, { use as registerPlugin } from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import id from './id.json';
import en from './en.json';

const resources = {
  id: { translation: id },
  en: { translation: en },
};

const deviceLocales = Localization.getLocales();
const deviceLanguageCode = deviceLocales?.[0]?.languageCode;
const defaultLanguage = deviceLanguageCode === 'en' ? 'en' : 'id';

registerPlugin(initReactI18next).init({
  resources,
  lng: defaultLanguage,
  fallbackLng: 'id',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
