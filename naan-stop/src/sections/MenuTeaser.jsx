import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, TriangleAlert } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useFinePointer, useReducedMotion } from '../hooks/useMediaQuery';
import Reveal, { Line } from '../components/common/Reveal';
import Button from '../components/common/Button';
import Photo from '../components/common/Photo';
import { MENU_CATEGORIES } from '../data/menu';
import { PHOTOS } from '../data/photos';

/** Illustrative photograph shown when hovering a category (only where one fits). */
const CATEGORY_PHOTO = {
  'vegetarian-appetizers': 'samosa',
  'non-vegetarian-appetizers': 'chicken-65',
  'non-vegetarian-tandoori': 'tandoori-chicken',
  'vegetarian-dosa': 'masala-dosa',
  biryani: 'biryani',
  'vegetarian-curries': 'paneer-handi',
  'non-vegetarian-curries': 'chicken-curry',
  'curry-styles': 'curry-cream',
  'naan-roti': 'naan-platter',
  desserts: 'gulab-jamun',
};

/**
 * Chapter 06 — Explore our menu. On a mouse, a small arch of the category
 * follows the pointer across the list; touch and reduced motion get the plain list.
 */
export default function MenuTeaser() {
  const root = useRef(null);
  const follower = useRef(null);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const follow = fine && !reduced;
  const [hovered, setHovered] = useState(null);

  useGsap(
    (el) => {
      if (!follow) return;
      const xTo = gsap.quickTo(follower.current, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(follower.current, 'y', { duration: 0.6, ease: 'power3' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        xTo(e.clientX - r.left);
        yTo(e.clientY - r.top);
      };
      el.addEventListener('pointermove', move);
      return () => el.removeEventListener('pointermove', move);
    },
    root,
    [follow],
  );

  const photoFor = (id) => (PHOTOS[CATEGORY_PHOTO[id]] ? CATEGORY_PHOTO[id] : null);

  return (
    <section
      ref={root}
      aria-labelledby="menu-teaser-title"
      className="relative overflow-hidden bg-cream py-24 text-charcoal sm:py-36"
    >
      {follow && (
        <div
          ref={follower}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 -ml-[8rem] -mt-[11rem] h-[20rem] w-[16rem]"
        >
          {Object.values(CATEGORY_PHOTO)
            .filter((k, i, a) => PHOTOS[k] && a.indexOf(k) === i)
            .map((k) => (
              <div
                key={k}
                className={`absolute inset-0 overflow-hidden rounded-t-full shadow-[0_30px_60px_-25px_rgba(64,5,9,.6)] transition-[opacity,transform] duration-500 ease-[var(--ease-cinema)] ${
                  hovered && photoFor(hovered) === k ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
                }`}
              >
                <Photo name={k} decorative sizes="16rem" className="h-full w-full" />
              </div>
            ))}
        </div>
      )}

      <div className="mx-auto grid max-w-[96rem] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.7fr]">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
          <Reveal>
            <p className="chapter-no mb-6 !text-burgundy">06</p>
            <h2 id="menu-teaser-title" className="t-chapter text-maroon">
              <Line>Explore</Line>
              <Line>our menu</Line>
            </h2>
          </Reveal>
          <p className="mt-6 max-w-[28rem] text-charcoal/80">
            Search every dish, filter by vegetarian, spice level, Chef’s Special or Must Try, and check prices
            before you visit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/menu" className="!bg-burgundy !text-cream hover:!bg-maroon">
              Open the digital menu
            </Button>
          </div>
          <ul className="mt-6 space-y-2 text-[0.95rem]">
            <li>
              <Link
                to="/menu#printed-menu"
                className="link-gold inline-flex items-center gap-2 text-burgundy"
              >
                <FileText aria-hidden="true" className="size-4" /> View the printed menu
              </Link>
            </li>
            <li>
              <Link
                to="/allergy-information"
                className="link-gold inline-flex items-center gap-2 text-burgundy"
              >
                <TriangleAlert aria-hidden="true" className="size-4" /> Allergy information
              </Link>
            </li>
          </ul>
        </div>

        <nav aria-label="Menu categories" onPointerLeave={() => setHovered(null)}>
          <ul className="border-t border-charcoal/15">
            {MENU_CATEGORIES.map((c) => (
              <li key={c.id} className="border-b border-charcoal/15">
                <Link
                  to={`/menu#${c.id}`}
                  onPointerEnter={() => setHovered(c.id)}
                  onFocus={() => setHovered(c.id)}
                  onBlur={() => setHovered(null)}
                  className="group flex items-baseline justify-between gap-4 py-4 transition-colors duration-300 hover:text-burgundy sm:py-5"
                >
                  <span className="font-display text-[clamp(1.7rem,3.2vw,2.75rem)] leading-tight transition-transform duration-500 ease-[var(--ease-cinema)] group-hover:translate-x-3">
                    {c.name}
                  </span>
                  <span className="shrink-0 text-sm text-charcoal/60">
                    {c.items.length} {c.styleList ? 'styles' : c.items.length === 1 ? 'item' : 'items'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
