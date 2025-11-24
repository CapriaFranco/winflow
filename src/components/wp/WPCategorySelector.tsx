import { useTranslation } from 'react-i18next';
import categories from '../../data/wp/categories.json';

interface WPCategorySelectorProps {
  selected: string;
  onChange: (category: string) => void;
}

const WPCategorySelector = ({ selected, onChange }: WPCategorySelectorProps) => {
  const { t } = useTranslation('wp');

  return (
    <div className="wp__categories">
      <button
        onClick={() => onChange('')}
        className={`tag ${!selected ? 'tag--active' : ''}`}
      >
        {t('allCategories')}
      </button>
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`tag ${selected === cat.id ? 'tag--active' : ''}`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default WPCategorySelector;
