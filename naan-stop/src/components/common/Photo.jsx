import { useState } from 'react';
import { PHOTOS, photoSrc } from '../../data/photos';

/**
 * High-resolution responsive photograph (640 → 2560 px WebP).
 * Shows the photo's dominant colour until the image has decoded, then fades in.
 */
export default function Photo({
  name,
  alt,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  priority = false,
  decorative = false,
  style,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const meta = PHOTOS[name];
  if (!meta) return null;
  const srcSet = meta.w.map((w) => `${photoSrc(name, w)} ${w}w`).join(', ');
  const fallback = photoSrc(name, meta.w.find((w) => w >= 1280) ?? meta.w.at(-1));
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: meta.color, ...style }}
    >
      <img
        src={fallback}
        srcSet={srcSet}
        sizes={sizes}
        alt={decorative ? '' : (alt ?? meta.alt)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(el) => {
          if (el?.complete && el.naturalWidth && !loaded) setLoaded(true);
        }}
        className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        {...rest}
      />
    </div>
  );
}
