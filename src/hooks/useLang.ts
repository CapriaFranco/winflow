import { useParams, useLocation } from 'react-router-dom';
import type { Lang } from '../types/general';

export const useLang = (): Lang => {
  const { lang } = useParams<{ lang: Lang }>();
  const location = useLocation();
  
  // Si useParams no captura el lang, extraerlo de la URL
  if (!lang) {
    const pathLang = location.pathname.split('/')[1];
    if (pathLang && ['es', 'en', 'pt'].includes(pathLang)) {
      return pathLang as Lang;
    }
  }
  
  return (lang || 'es') as Lang;
};
