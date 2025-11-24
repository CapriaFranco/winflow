import { useParams, Link } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import wpList from '../../data/wp/list.json';
import WPPreview from '../../components/wp/WPPreview';
import WPDownloadButtons from '../../components/wp/WPDownloadButtons';
import Tag from '../../components/ui/Tag';

const WPDetail = () => {
  const { slug } = useParams();
  const lang = useLang();
  const item = wpList.find((wp) => wp.slug === slug);

  if (!item) {
    return <div>Wallpaper no encontrado</div>;
  }

  return (
    <div className="wp-detail">
      <Link to={`/${lang}/wp/${item.type}`}>← Volver</Link>
      <h1>{item.title}</h1>
      <div className="wp-tags">
        {item.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>
      <WPPreview item={item} />
      <WPDownloadButtons item={item} />
      {item.combo && (
        <div className="wp-combo">
          <h3>Combinación completa</h3>
          <img src={item.combo} alt="Combo preview" />
        </div>
      )}
    </div>
  );
};

export default WPDetail;
