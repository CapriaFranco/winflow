import { useTranslation } from 'react-i18next';
import WPCategorySelector from './WPCategorySelector';

interface WPFiltersProps {
  category: string;
  onCategoryChange: (category: string) => void;
  search: string;
  onSearchChange: (search: string) => void;
}

const WPFilters = ({ category, onCategoryChange, search, onSearchChange }: WPFiltersProps) => {
  const { t } = useTranslation('wp');

  return (
    <div className="wp__filters">
      <input
        type="text"
        className="wp__search"
        placeholder={`${t('search')}...`}
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <WPCategorySelector selected={category} onChange={onCategoryChange} />
    </div>
  );
};

export default WPFilters;
