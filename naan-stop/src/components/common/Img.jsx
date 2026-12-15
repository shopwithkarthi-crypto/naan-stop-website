import { IMAGES } from '../../data/menu';
import { PHOTOS } from '../../data/photos';
import Photo from './Photo';

/**
 * Responsive WebP image from the generated set. `variant="poster"` uses the large background crop.
 * Pass `photo` to prefer a high-resolution photograph (src/data/photos.js) when it exists.
 */
export default function Img({
  name,
  photo,
  alt,
  variant,
  sizes = '(min-width: 1024px) 40vw, 92vw',
  className = '',
  loading = 'lazy',
  priority = false,
  ...rest
}) {
  if (photo && PHOTOS[photo]) {
    return (
      <Photo
        name={photo}
        alt={alt}
        sizes={variant === 'poster' ? '100vw' : sizes}
        priority={priority}
        className={className.replace(/\bobject-cover\b/, '')}
        {...rest}
      />
    );
  }
  const meta = IMAGES[name];
  if (!meta) return null;
  const altText = alt ?? meta.alt;
  if (variant === 'poster') {
    return (
      <img
        src={`/assets/images/${name}-poster.webp`}
        alt={altText}
        className={className}
        loading={priority ? 'eager' : loading}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        {...rest}
      />
    );
  }
  const srcSet = meta.w.map((w) => `/assets/images/${name}-${w}.webp ${w}w`).join(', ');
  return (
    <img
      src={`/assets/images/${name}-${meta.w[meta.w.length - 1]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={altText}
      className={className}
      loading={priority ? 'eager' : loading}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      {...rest}
    />
  );
}
