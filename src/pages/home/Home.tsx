import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Palette, Settings, BookOpen, Globe, Search, Heart } from 'lucide-react';
import { useLang } from '../../hooks/useLang';
import wpList from '../../data/wp/list.json';
import WPCard from '../../components/wp/WPCard';
import type { WPItem } from '../../types/wp';

const Home = () => {
  const { t } = useTranslation('home');
  const lang = useLang();
  
  const featuredWPs = wpList.slice(0, 6) as WPItem[];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const features = [
    {
      icon: Palette,
      title: t('features.items.wallpapers.title'),
      description: t('features.items.wallpapers.description'),
    },
    {
      icon: Settings,
      title: t('features.items.configs.title'),
      description: t('features.items.configs.description'),
    },
    {
      icon: BookOpen,
      title: t('features.items.guides.title'),
      description: t('features.items.guides.description'),
    },
    {
      icon: Globe,
      title: t('features.items.multilang.title'),
      description: t('features.items.multilang.description'),
    },
    {
      icon: Search,
      title: t('features.items.organized.title'),
      description: t('features.items.organized.description'),
    },
    {
      icon: Heart,
      title: t('features.items.free.title'),
      description: t('features.items.free.description'),
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <motion.section
        className="home__hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="home__hero-content">
          <motion.h1
            className="home__title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('hero.title')}
          </motion.h1>
          <motion.p
            className="home__subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {t('hero.subtitle')}
          </motion.p>
          <motion.div
            className="home__cta"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Link to={`/${lang}/wp`} className="btn btn-primary btn-lg">
              {t('hero.cta.primary')}
            </Link>
            <Link to={`/${lang}/guias`} className="btn btn-outline btn-lg">
              {t('hero.cta.secondary')}
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="home__features">
        <motion.h2
          className="home__section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {t('features.title')}
        </motion.h2>
        <motion.div
          className="home__features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                className="home__feature"
                variants={itemVariants}
              >
                <div className="home__feature-icon">
                  <Icon size={32} strokeWidth={2} />
                </div>
                <h3 className="home__feature-title">{feature.title}</h3>
                <p className="home__feature-description">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Showcase Section */}
      {featuredWPs.length > 0 && (
        <section className="home__showcase">
          <motion.h2
            className="home__section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t('showcase.title')}
          </motion.h2>
          <motion.div
            className="home__showcase-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {featuredWPs.map((wp) => (
              <motion.div key={wp.id} variants={itemVariants}>
                <WPCard item={wp} />
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            style={{ textAlign: 'center', marginTop: '3rem' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to={`/${lang}/wp`} className="btn btn-primary">
              {t('showcase.viewAll')}
            </Link>
          </motion.div>
        </section>
      )}

      {/* CTA Section */}
      <section className="home__cta-section">
        <motion.div
          className="home__cta-box"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>{t('cta.title')}</h2>
          <p>{t('cta.description')}</p>
          <Link to={`/${lang}/wp`} className="btn btn-secondary btn-lg">
            {t('cta.button')}
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
