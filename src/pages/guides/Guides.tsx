import { Link } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';
import guidesData from '../../data/guides/guides.json';
import Card from '../../components/ui/Card';

const Guides = () => {
  const lang = useLang();

  return (
    <div className="guides">
      <h1>Guías</h1>
      <div className="guides-grid">
        {guidesData.map((guide) => (
          <Card key={guide.id}>
            <h3>{guide.title}</h3>
            <p>{guide.description}</p>
            <Link to={`/${lang}/guias/${guide.slug}`}>Leer más</Link>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Guides;
