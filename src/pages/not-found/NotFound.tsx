import { Link } from 'react-router-dom';
import { useLang } from '../../hooks/useLang';

const NotFound = () => {
  const lang = useLang();

  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Página no encontrada</p>
      <Link to={`/${lang}`}>Volver al inicio</Link>
    </div>
  );
};

export default NotFound;
