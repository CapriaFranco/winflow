import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { WPItem } from '../../types/wp';
import { useLang } from '../../hooks/useLang';
import Tag from '../ui/Tag';

interface WPCardProps {
  item: WPItem;
}

const WPCard = ({ item }: WPCardProps) => {
  const lang = useLang();

  return (
    <motion.div
      className="wp-card"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link to={`/${lang}/wp/${item.type}/${item.category}/${item.slug}`}>
        <div className="wp-card__image">
          <picture>
            <source srcSet={item.preview.avif} type="image/avif" />
            <source srcSet={item.preview.webp} type="image/webp" />
            <img src={item.preview.png} alt={item.title} loading="lazy" />
          </picture>
        </div>
        <div className="wp-card__content">
          <h3 className="wp-card__title">{item.title}</h3>
          <div className="wp-card__tags">
            {item.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default WPCard;
