import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLang } from '../../hooks/useLang';

const WPIndex = () => {
  const { t } = useTranslation('wp');
  const lang = useLang();

  return (
    <div className="wp wp-index">
      <motion.div
        className="wp__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{t('title')}</h1>
        <p>Descubre nuestra colección de wallpapers en alta calidad</p>
      </motion.div>

      <div className="wp-index__types">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link to={`/${lang}/wp/a`} className="wp-index__type-card">
            <h2>Film {t('animated')}</h2>
            <p>Wallpapers con movimiento y efectos dinámicos</p>
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to={`/${lang}/wp/s`} className="wp-index__type-card">
            <h2>Image {t('static')}</h2>
            <p>Imágenes de alta calidad para tu escritorio</p>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default WPIndex;
