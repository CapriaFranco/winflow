import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translations
import esCommon from './locales/es/common.json';
import esHeader from './locales/es/header.json';
import esFooter from './locales/es/footer.json';
import esHome from './locales/es/home.json';
import esWp from './locales/es/wp.json';
import esGuides from './locales/es/guides.json';

import enCommon from './locales/en/common.json';
import enHeader from './locales/en/header.json';
import enFooter from './locales/en/footer.json';
import enHome from './locales/en/home.json';
import enWp from './locales/en/wp.json';
import enGuides from './locales/en/guides.json';

import ptCommon from './locales/pt/common.json';
import ptHeader from './locales/pt/header.json';
import ptFooter from './locales/pt/footer.json';
import ptHome from './locales/pt/home.json';
import ptWp from './locales/pt/wp.json';
import ptGuides from './locales/pt/guides.json';

export const defaultLang = 'es';
export const supportedLangs = ['es', 'en', 'pt'] as const;

const resources = {
  es: {
    common: esCommon,
    header: esHeader,
    footer: esFooter,
    home: esHome,
    wp: esWp,
    guides: esGuides,
  },
  en: {
    common: enCommon,
    header: enHeader,
    footer: enFooter,
    home: enHome,
    wp: enWp,
    guides: enGuides,
  },
  pt: {
    common: ptCommon,
    header: ptHeader,
    footer: ptFooter,
    home: ptHome,
    wp: ptWp,
    guides: ptGuides,
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: defaultLang,
    fallbackLng: defaultLang,
    defaultNS: 'common',
    ns: ['common', 'header', 'footer', 'home', 'wp', 'guides'],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
