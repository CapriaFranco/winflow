import type { WPItem } from '../../types/wp';

interface WPPreviewProps {
  item: WPItem;
}

const WPPreview = ({ item }: WPPreviewProps) => {
  return (
    <div className="wp-preview">
      {item.type === 'a' && item.gif ? (
        <img src={item.gif} alt={item.title} />
      ) : (
        <picture>
          <source srcSet={item.preview.avif} type="image/avif" />
          <source srcSet={item.preview.webp} type="image/webp" />
          <img src={item.preview.png} alt={item.title} />
        </picture>
      )}
    </div>
  );
};

export default WPPreview;
