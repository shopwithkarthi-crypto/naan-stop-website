import { useRef, useState } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Photo from '../components/common/Photo';
import Reveal, { Line } from '../components/common/Reveal';
import Button from '../components/common/Button';
import { PHOTOS } from '../data/photos';

const REGIONS = [
  {
    name: 'The north',
    text: 'Naan, kebabs and tikka from the clay tandoor, and slow-cooked dal makhani.',
    photo: 'tandoori-chicken',
  },
  {
    name: 'Andhra',
    text: 'Karampodi spice powder, sukka and the fiery Vijayawada chicken biryani.',
    photo: 'biryani',
    fallback: 'spice-market',
  },
  {
    name: 'The south',
    text: 'Crisp dosa, soft idly, vada and uthappam with sambar and chutneys.',
    photo: 'masala-dosa',
    fallback: 'spice-tins',
  },
  {
    name: 'The street',
    text: 'Samosa chaat, Indo-Chinese Manchurian, chili paneer and Akka noodles.',
    photo: 'samosa',
  },
].map((r) => ({ ...r, photo: PHOTOS[r.photo] ? r.photo : r.fallback }));

/**
 * Chapter 02 — Born from Indian tradition.
 * The regions are a real choice: picking one changes the photograph in the arch.
 */
export default function Tradition() {
  const root = useRef(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useGsap(
    (el) => {
      if (reduced) return;
      const q = gsap.utils.selector(el);
      gsap.fromTo(
        q('[data-mask]'),
        { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)',
          duration: 1.8,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: q('[data-mask]')[0], start: 'top 80%', once: true },
        },
      );
      gsap.fromTo(
        q('[data-float]'),
        { yPercent: 25 },
        {
          yPercent: -25,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    },
    root,
    [reduced],
  );

  return (
    <section
      ref={root}
      id="chapter-tradition"
      aria-labelledby="tradition-title"
      className="relative overflow-hidden bg-charcoal py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[96rem] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-[40rem]">
          <div data-mask className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full">
            {REGIONS.map((r, i) => (
              <Photo
                key={r.name}
                name={r.photo}
                sizes="(min-width: 1024px) 45vw, 92vw"
                className={`!absolute inset-0 transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-cinema)] ${
                  i === active ? 'scale-100 opacity-100' : 'scale-[1.08] opacity-0'
                }`}
                decorative={i !== active}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            <p
              className="absolute bottom-5 left-6 font-display text-2xl italic text-cream"
              aria-live="polite"
            >
              {REGIONS[active].name}
            </p>
          </div>
          <div
            data-float
            className="absolute -right-4 bottom-[-6%] hidden w-[38%] overflow-hidden rounded-t-full border-[6px] border-charcoal shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] sm:block lg:-right-14"
          >
            <Photo name="naan-platter" sizes="18vw" className="aspect-[3/4] w-full" />
          </div>
        </div>

        <div>
          <Reveal>
            <p className="chapter-no mb-6">02</p>
            <h2 id="tradition-title" className="t-chapter">
              <Line>Born from</Line>
              <Line>Indian tradition</Line>
            </h2>
          </Reveal>
          <p className="t-lede mt-8 max-w-[36rem]">
            India doesn’t have one cuisine, it has dozens. Our menu travels across them: the tandoor kitchens
            of the north, the spice markets of Andhra, the breakfast tables of the south and the Indo-Chinese
            stalls found in every Indian city. Each dish is freshly made, the way it’s cooked at home.
          </p>

          <ul className="mt-12 border-t border-cream/12" aria-label="Regions on our menu">
            {REGIONS.map((r, i) => (
              <li key={r.name} className="border-b border-cream/12">
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 py-5 text-left"
                >
                  <span
                    className={`font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none transition-colors duration-500 ${
                      i === active ? 'text-gold-soft' : 'text-cream/55 group-hover:text-cream'
                    }`}
                  >
                    {r.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-px w-10 origin-right bg-gold transition-transform duration-500 ${
                      i === active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                  <span
                    className={`col-span-2 grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-cinema)] ${
                      i === active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-3 text-cream/80">{r.text}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button to="/our-story" variant="ghost">
              Read our story
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
