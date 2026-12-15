import { useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useIsDesktop, useReducedMotion } from '../hooks/useMediaQuery';
import { useLenis } from '../hooks/useLenis';
import SignatureCard from '../components/menu/SignatureCard';
import Button from '../components/common/Button';
import { ALL_DISHES, SIGNATURE_DISHES } from '../data/menu';

const PRICED_COUNT = ALL_DISHES.filter((d) => d.price).length;

/**
 * Chapter 05 — Signature flavors. Desktop: vertical scroll drives a horizontal
 * track (pinned). Touch / small screens: native swipe carousel with snap points.
 * Keyboard focus on a card scrolls the page to the matching position.
 */
export default function Signature() {
  const root = useRef(null);
  const track = useRef(null);
  const trigger = useRef(null);
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const horizontal = desktop && !reduced;

  useGsap(
    (el) => {
      if (!horizontal) return;
      const distance = () => track.current.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      trigger.current = tween.scrollTrigger;
      return () => {
        trigger.current = null;
      };
    },
    root,
    [horizontal],
  );

  const focusCard = (i) => () => {
    const st = trigger.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (i / (SIGNATURE_DISHES.length - 1));
    if (lenis) lenis.scrollTo(y, { duration: 0.8 });
    else window.scrollTo({ top: y });
  };

  return (
    <section
      ref={root}
      aria-labelledby="signature-title"
      className="relative overflow-hidden bg-gradient-to-b from-charcoal via-maroon/60 to-charcoal lg:h-[100svh]"
    >
      <div className="flex h-full flex-col justify-center py-24 lg:py-0">
        <div className="mx-auto flex w-full max-w-[88rem] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:pt-[var(--nav-h)]">
          <div>
            <p className="chapter-no mb-5">05</p>
            <h2 id="signature-title" className="t-chapter">
              Signature flavors
            </h2>
          </div>
          <p className="max-w-[26rem] text-cream/75">
            Eight dishes our guests come back for, with the Chef’s Special and Must Try picks marked exactly
            as on our menu.
          </p>
        </div>

        <div
          className={
            horizontal
              ? 'mt-8'
              : 'no-scrollbar mt-12 snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-px-5 sm:scroll-px-8'
          }
        >
          <ul
            ref={track}
            className="flex w-max gap-8 px-5 sm:px-8 lg:gap-12 lg:pl-[max(2rem,calc((100vw-88rem)/2+2rem))]"
            aria-label="Signature dishes"
          >
            {SIGNATURE_DISHES.map((dish, i) => (
              <li
                key={dish.id}
                className="w-[78vw] max-w-[22rem] snap-start sm:w-[20rem] lg:w-[min(25rem,43svh)]"
              >
                <SignatureCard
                  dish={dish}
                  index={i}
                  total={SIGNATURE_DISHES.length}
                  onFocus={focusCard(i)}
                  compact
                />
              </li>
            ))}
            <li className="flex w-[70vw] max-w-[20rem] snap-start flex-col justify-center gap-4 sm:w-[18rem]">
              <p className="font-display text-3xl italic text-gold-soft">Hungry for more?</p>
              <p className="text-cream/75">The full menu lists {PRICED_COUNT} dishes and drinks.</p>
              <div>
                <Button to="/signature-dishes" variant="ghost">
                  All signature dishes
                </Button>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
