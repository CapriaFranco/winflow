import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import wpList from '../../data/wp/list.json';
import WPCard from '../../components/wp/WPCard';
import WPFilters from '../../components/wp/WPFilters';
import { useFilters } from '../../hooks/useFilters';
import { searchItems } from '../../utils/search';

const WPStatic = () => {
  const { t } = useTranslation('wp');
  const { category, setCategory, search, setSearch } = useFilters();
  
  const staticWPs = wpList.filter((wp) => wp.type === 's');
  const filteredWPs = searchItems(
    category ? staticWPs.filter((wp) => wp.category === category) : staticWPs,
    search
  );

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
    },
  };

  return (
    <div className="wp">
      <motion.div
        className="wp__header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Image {t('static')}</h1>
        <p>Imágenes de alta calidad para tu escritorio</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <WPFilters
          category={category}
          onCategoryChange={setCategory}
          search={search}
          onSearchChange={setSearch}
        />
      </motion.div>

      <motion.div
        className="wp__grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredWPs.map((wp) => (
          <motion.div key={wp.id} variants={itemVariants}>
            <WPCard item={wp} />
          </motion.div>
        ))}
      </motion.div>

      {filteredWPs.length === 0 && (
        <motion.div
          style={{ textAlign: 'center', padding: '4rem 0', color: '#a3a3a3' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p>No se encontraron wallpapers con esos criterios</p>
        </motion.div>
      )}
    </div>
  );
};

export default WPStatic;
