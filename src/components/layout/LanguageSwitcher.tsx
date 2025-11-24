import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useRef } from 'react';
import type { Lang } from '../../types/general';

const LanguageSwitcher = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isChanging, setIsChanging] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  // Extraer el idioma actual de la URL
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentLang = (pathParts[0] && ['es', 'en', 'pt'].includes(pathParts[0]) 
    ? pathParts[0] 
    : 'es') as Lang;

  const switchLang = (newLang: Lang) => {
    if (newLang === currentLang || isChanging) return;
    
    setIsChanging(true);
    
    // Limpiar timeout anterior si existe
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    // Obtener el path sin el idioma actual
    const pathWithoutLang = pathParts.length > 1 ? '/' + pathParts.slice(1).join('/') : '';
    
    // Navegar a la nueva ruta
    navigate(`/${newLang}${pathWithoutLang}`, { replace: true });
    
    // Resetear estado después de un breve delay
    timeoutRef.current = setTimeout(() => {
      setIsChanging(false);
    }, 300);
  };

  return (
    <div className="language-switcher">
      <button 
        onClick={() => switchLang('es')} 
        disabled={currentLang === 'es' || isChanging}
        className={currentLang === 'es' ? 'active' : ''}
      >
        ES
      </button>
      <button 
        onClick={() => switchLang('en')} 
        disabled={currentLang === 'en' || isChanging}
        className={currentLang === 'en' ? 'active' : ''}
      >
        EN
      </button>
      <button 
        onClick={() => switchLang('pt')} 
        disabled={currentLang === 'pt' || isChanging}
        className={currentLang === 'pt' ? 'active' : ''}
      >
        PT
      </button>
    </div>
  );
};

export default LanguageSwitcher;
