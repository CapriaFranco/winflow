import { useParams, Link } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import guidesData from '../../data/guides/guides.json';

const GuideDetail = () => {
  const { slug } = useParams();
  const lang = useLang();
  const guide = guidesData.find((g) => g.slug === slug);

  if (!guide) {
    return <div>Guía no encontrada</div>;
  }

  return (
    <div className="guide-detail">
      <Link to={`/${lang}/guias`}>← Volver a guías</Link>
      <h1>{guide.title}</h1>
      <p className="guide-date">{guide.date}</p>
      <div className="guide-content">{guide.content}</div>
    </div>
  );
};

export default GuideDetail;
