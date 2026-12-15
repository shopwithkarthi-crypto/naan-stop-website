import { useEffect, useRef } from 'react';
import Img from '../common/Img';
import { useReducedMotion } from '../../hooks/useMediaQuery';

const ASPECTS = [
  'aspect-[4/5]',
  'aspect-[1/1]',
  'aspect-[3/4]',
  'aspect-[5/4]',
  'aspect-[4/5]',
  'aspect-[3/2]',
];

/** Asymmetric masonry (CSS columns). Each tile unveils with a clip-path reveal as it enters. */
export default function MasonryGallery({ items, onOpen }) {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !root.current) return undefined;
    const tiles = root.current.querySelectorAll('[data-tile]');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.dataset.shown = 'true';
            io.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    tiles.forEach((t) => {
      if (t.dataset.shown !== 'true') t.dataset.shown = 'false';
      io.observe(t);
    });
    return () => io.disconnect();
  }, [items, reduced]);

  return (
    <ul ref={root} className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
      {items.map((item, i) => (
        <li key={item.image} className="break-inside-avoid">
          <button
            type="button"
            data-tile
            onClick={() => onOpen(i)}
            className="group relative block w-full overflow-hidden rounded-2xl text-left transition-[clip-path,opacity] duration-[1.2s] ease-[var(--ease-cinema)] data-[shown=false]:opacity-0 data-[shown=false]:[clip-path:inset(18%_0_0_0_round_1rem)] data-[shown=true]:[clip-path:inset(0_0_0_0_round_1rem)]"
            aria-label={`Open photo: ${item.caption}`}
          >
            <Img
              name={item.image}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
              className={`${ASPECTS[i % ASPECTS.length]} w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-cinema)] group-hover:scale-[1.06]`}
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent px-5 pb-4 pt-12 font-display text-xl italic text-cream opacity-90">
              {item.caption}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
