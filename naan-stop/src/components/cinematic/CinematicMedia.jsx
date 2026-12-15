import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import Photo from '../common/Photo';
import { PHOTOS } from '../../data/photos';
import { prefersLiteMedia, useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Background video for a cinematic scene, with graceful fallbacks:
 *  - No approved video yet, reduced motion, or Save-Data / slow connection
 *    → the poster photograph (with a slow CSS camera drift unless reduced motion).
 *  - Otherwise a muted, inline, looping video that only loads and plays while
 *    on screen, and pauses when scrolled away.
 * `scrub` mode never autoplays: the parent drives currentTime (scroll-controlled).
 */
const CinematicMedia = forwardRef(function CinematicMedia(
  { scene, className = '', imgClassName = '', priority = false, drift = true, scrub = false },
  ref,
) {
  const reduced = useReducedMotion();
  const portrait = useMediaQuery('(max-aspect-ratio: 4/5)');
  const [lite] = useState(prefersLiteMedia);
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(priority);

  useImperativeHandle(ref, () => videoRef.current, []);

  const hasVideo = Boolean(scene.video) && !reduced && !lite;

  useEffect(() => {
    if (!hasVideo || !wrapRef.current) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        const v = videoRef.current;
        if (!v || scrub) return;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: '200px 0px' },
    );
    io.observe(wrapRef.current);
    return () => io.disconnect();
  }, [hasVideo, scrub]);

  const poster = scene.poster;

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-ember ${className}`}>
      {hasVideo ? (
        <video
          ref={videoRef}
          className={`h-full w-full object-cover ${imgClassName}`}
          poster={poster}
          muted
          playsInline
          loop={!scrub}
          autoPlay={!scrub && visible}
          preload={visible ? (scrub || priority ? 'auto' : 'metadata') : 'none'}
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        >
          {portrait && scene.video.portraitMp4 && <source src={scene.video.portraitMp4} type="video/mp4" />}
          {scene.video.webm && <source src={scene.video.webm} type="video/webm" />}
          {scene.video.mp4 && <source src={scene.video.mp4} type="video/mp4" />}
        </video>
      ) : scene.photo && PHOTOS[scene.photo] ? (
        <Photo
          name={scene.photo}
          alt={scene.alt}
          priority={priority}
          sizes="100vw"
          className={`h-full w-full ${drift && !reduced ? 'drift' : ''}`}
          imgClassName={imgClassName}
        />
      ) : (
        <img
          src={poster}
          alt={scene.alt}
          className={`h-full w-full object-cover ${drift && !reduced ? 'drift' : ''} ${imgClassName}`}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
        />
      )}
    </div>
  );
});

export default CinematicMedia;
