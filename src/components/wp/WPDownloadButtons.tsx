import type { WPItem } from '../../types/wp';
import Button from '../ui/Button';

interface WPDownloadButtonsProps {
  item: WPItem;
}

const WPDownloadButtons = ({ item }: WPDownloadButtonsProps) => {
  return (
    <div className="wp-download-buttons">
      <h3>Descargar</h3>
      <div className="download-options">
        <Button onClick={() => window.open(item.files['4k'], '_blank')}>4K</Button>
        <Button onClick={() => window.open(item.files['2k'], '_blank')}>2K</Button>
        <Button onClick={() => window.open(item.files['1080p'], '_blank')}>1080p</Button>
      </div>
      {item.taskbar && (
        <Button variant="secondary" onClick={() => window.open(item.taskbar, '_blank')}>
          Taskbar JSON
        </Button>
      )}
      {item.menu && (
        <Button variant="secondary" onClick={() => window.open(item.menu, '_blank')}>
          Menu JSON
        </Button>
      )}
      <Button variant="outline">Paquete completo</Button>
    </div>
  );
};

export default WPDownloadButtons;
