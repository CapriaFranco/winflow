import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLang } from '../../hooks/useLang';
import LanguageSwitcher from './LanguageSwitcher';
import categories from '../../data/wp/categories.json';

const Footer = () => {
  const { t } = useTranslation('footer');
  const lang = useLang();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__brand">
            <img src="/logos/imagotipo/svg/winflow-imagotipo-white.svg" alt="Winflow" />
            <p className="footer__brand-extra">
              Winflow es un proyecto open source dedicado a proporcionar recursos de personalización 
              de alta calidad para Windows. Todos nuestros wallpapers, configuraciones y guías son 
              completamente gratuitos y están disponibles para toda la comunidad.
            </p>
          </div>

          <div className="footer__section">
            <h4>{t('quickLinks')}</h4>
            <Link to={`/${lang}`}>Inicio</Link>
            <Link to={`/${lang}/guias`}>Guías</Link>
            <Link to={`/${lang}/wp`}>Wallpapers</Link>
            <Link to={`/${lang}/wp/a`}>Animados</Link>
            <Link to={`/${lang}/wp/s`}>Estáticos</Link>
          </div>

          <div className="footer__section">
            <h4>{t('categories')}</h4>
            {categories.slice(0, 6).map((cat) => (
              <Link key={cat.id} to={`/${lang}/wp/a/${cat.slug}`}>
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="footer__section">
            <h4>{t('social')}</h4>
            <a href="https://github.com/yusfix" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__actions">
          <div className="footer__lang">
            <LanguageSwitcher />
          </div>
          <a 
            href="https://paypal.me/yusfix" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer__donate"
          >
            💖 {t('donate')}
          </a>
        </div>

        <div className="footer__divider"></div>

        <div className="footer__bottom">
          <p>{t('copyright')}</p>
          <div className="footer__legal">
            <Link to={`/${lang}/licencia`}>{t('license')}</Link>
            <Link to={`/${lang}/terminos`}>{t('terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
