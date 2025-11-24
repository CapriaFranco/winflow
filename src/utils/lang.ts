import type { Lang } from '../types/general';

export const isValidLang = (lang: string): lang is Lang => {
  return ['es', 'en', 'pt'].includes(lang);
};

export const getDefaultLang = (): Lang => 'es';

export const getLangFromPath = (pathname: string): Lang => {
  const lang = pathname.split('/')[1];
  return isValidLang(lang) ? lang : getDefaultLang();
};
