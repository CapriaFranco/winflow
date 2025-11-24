import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
  const { t } = useTranslation('header');
  const lang = useLang();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prevLangRef = useRef(lang);

  // Scroll to top on route change (pero no en cambio de idioma)
  useEffect(() => {
    if (prevLangRef.current !== lang) {
      // Solo cambió el idioma, no hacer scroll
      prevLangRef.current = lang;
    } else {
      // Cambió la ruta, hacer scroll
      window.scrollTo(0, 0);
    }
  }, [location.pathname, lang]);

  const isActive = (path: string) => {
    return location.pathname === `/${lang}${path}`;
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <Link to={`/${lang}`} onClick={closeMobileMenu}>
            <img src="/logos/imagotipo/svg/winflow-imagotipo-white.svg" alt="Winflow" />
          </Link>
        </div>

        <div className="header__right">
          <nav className={`header__nav ${mobileMenuOpen ? 'header__nav--open' : ''}`}>
            <Link
              to={`/${lang}`}
              className={`header__link ${isActive('') ? 'header__link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              {t('home')}
            </Link>
            <Link
              to={`/${lang}/guias`}
              className={`header__link ${isActive('/guias') ? 'header__link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              {t('guides')}
            </Link>
            <Link
              to={`/${lang}/wp`}
              className={`header__link ${location.pathname.includes('/wp') ? 'header__link--active' : ''}`}
              onClick={closeMobileMenu}
            >
              {t('wallpapers')}
            </Link>

            {/* Language switcher en mobile (abajo) */}
            <div className="header__nav-lang-mobile">
              <LanguageSwitcher />
            </div>
          </nav>

          <div className="header__actions">
            {/* Language switcher en desktop/tablet */}
            <div className="header__lang-desktop">
              <LanguageSwitcher />
            </div>

            {/* Mobile menu toggle */}
            <button
              className="header__mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Overlay para cerrar el menú mobile */}
      {mobileMenuOpen && (
        <div className="header__overlay" onClick={closeMobileMenu} />
      )}
    </header>
  );
};

export default Header;
