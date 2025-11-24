import { useParams } from 'react-router-dom';
import wpList from '../../data/wp/list.json';
import WPCard from '../../components/wp/WPCard';

const WPCategory = () => {
  const { type, category } = useParams();
  
  const filteredWPs = wpList.filter(
    (wp) => wp.type === type && wp.category === category
  );

  return (
    <div className="wp-category">
      <h1>
        {type === 'a' ? 'Animados' : 'Estáticos'} - {category}
      </h1>
      <div className="wp-grid">
        {filteredWPs.map((wp) => (
          <WPCard key={wp.id} item={wp} />
        ))}
      </div>
    </div>
  );
};

export default WPCategory;
