import { useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Photo from '../components/common/Photo';
import CinematicMedia from '../components/cinematic/CinematicMedia';
import { SCENES } from '../config/media';

const SPICES = [
  { name: 'Cumin', note: 'warm, earthy', color: '#a9783e' },
  { name: 'Coriander', note: 'citrus, floral', color: '#c9a86a' },
  { name: 'Turmeric', note: 'golden, bitter-sweet', color: '#e0a526' },
  { name: 'Mustard seed', note: 'sharp, nutty', color: '#5a3a22' },
  { name: 'Red chili', note: 'heat', color: '#c2321c' },
];

/**
 * Chapter 04 — The Soul of Indian Cooking.
 * The round masala dabba is the shape of this chapter: it starts as a small
 * circle behind the headline and opens to fill the screen as you scroll.
 * Uses CSS sticky (no scroll hijacking); reduced motion shows it fully open.
 */
export default function Spices() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGsap(
    (el) => {
      if (reduced) return;
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      });
      tl.fromTo(
        q('[data-circle]'),
        { clipPath: 'circle(17% at 50% 50%)' },
        { clipPath: 'circle(75% at 50% 50%)', duration: 1 },
      )
        .fromTo(q('[data-circle-img]'), { scale: 1.35, rotate: -12 }, { scale: 1, rotate: 0, duration: 1 }, 0)
        .fromTo(q('[data-shade]'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.45)
        .fromTo(
          q('[data-after]'),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, stagger: 0.06, duration: 0.3 },
          0.65,
        )
        .to({}, { duration: 0.25 });
    },
    root,
    [reduced],
  );

  const media = SCENES.magicOfSpices.video ? (
    <CinematicMedia scene={SCENES.magicOfSpices} className="h-full w-full" />
  ) : (
    <Photo name="spice-dabba" sizes="100vw" className="h-full w-full" />
  );

  return (
    <section
      ref={root}
      aria-labelledby="spices-title"
      className={`relative bg-charcoal ${reduced ? '' : 'h-[260svh]'}`}
    >
      <div className={`${reduced ? 'relative' : 'sticky top-0'} h-[100svh] overflow-hidden`}>
        <div data-circle className="absolute inset-0">
          <div data-circle-img className="h-full w-full will-change-transform">
            {media}
          </div>
          <div data-shade className="absolute inset-0 bg-charcoal/70" />
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[96rem] flex-col items-center justify-center px-5 text-center sm:px-8">
          <p className="chapter-no mb-6 justify-center [text-shadow:0_1px_12px_rgba(20,16,13,.9)]">04</p>
          <h2
            id="spices-title"
            className="t-chapter max-w-[14ch] [text-shadow:0_2px_30px_rgba(20,16,13,.85)]"
          >
            The Soul of Indian Cooking.
          </h2>
          <p data-after className="t-lede mx-auto mt-8 max-w-[34rem] !text-cream/90">
            Whole spices are toasted, ground and bloomed in hot oil. Each one adds a layer of flavor, and
            together they give every curry, biryani and tandoori marinade its depth.
          </p>
          <ul className="mt-12 grid w-full max-w-4xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-5">
            {SPICES.map((s) => (
              <li key={s.name} data-after>
                <span
                  className="mx-auto mb-3 block size-3 rounded-full ring-2 ring-cream/30"
                  style={{ background: s.color }}
                  aria-hidden="true"
                />
                <span className="block font-display text-2xl">{s.name}</span>
                <span className="block text-sm italic text-cream/75">{s.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
