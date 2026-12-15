import { useRef } from 'react';
import { House, TentTree } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Reveal, { Line } from '../components/common/Reveal';
import Photo from '../components/common/Photo';
import Button from '../components/common/Button';
import CateringContact from '../components/common/CateringContact';
import { CATERING } from '../data/catering';

const EVENT_ICONS = { indoor: House, outdoor: TentTree };

/**
 * Chapter 07 — We cater, indoors & out. Catering for indoor and outdoor events
 * plus special orders, with a call / WhatsApp prompt and a link to /catering.
 */
export default function Catering() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGsap(
    (el) => {
      if (reduced) return;
      gsap.fromTo(
        el.querySelector('[data-float]'),
        { yPercent: 20 },
        {
          yPercent: -20,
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
      id="catering"
      aria-labelledby="catering-title"
      className="grain relative overflow-hidden bg-maroon py-24 sm:py-36"
    >
      <div className="mx-auto grid max-w-[96rem] items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <Reveal>
            <p className="chapter-no mb-6">07</p>
            <p className="t-kicker mb-3">{CATERING.kicker}</p>
            <h2 id="catering-title" className="t-chapter">
              <Line>We cater.</Line>
              <Line>Indoors &amp; out.</Line>
            </h2>
          </Reveal>
          <p className="t-lede mt-8 max-w-[38rem]">{CATERING.intro}</p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {CATERING.events.map((e) => {
              const Icon = EVENT_ICONS[e.id];
              return (
                <article
                  key={e.id}
                  className="rounded-t-[3rem] border border-gold/25 bg-charcoal/35 p-6 sm:p-7"
                >
                  <Icon aria-hidden="true" className="size-7 text-gold" />
                  <h3 className="mt-4 font-display text-3xl">{e.title}</h3>
                  <ul className="mt-4 space-y-2 text-cream/80">
                    {e.examples.slice(0, 4).map((x) => (
                      <li key={x} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-gold" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <p className="mt-8 max-w-[38rem] text-cream/85">
            <span className="font-display text-xl italic text-gold-soft">Special orders, too:</span> party
            trays from our menu, fresh naan by the dozen, your spice level, and sweets for the celebration.
          </p>

          <CateringContact className="mt-10">
            <Button to="/catering" variant="ghost" magnetic={false}>
              Catering details
            </Button>
          </CateringContact>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div className="arch-outline">
            <div className="arch relative aspect-[4/5] w-full">
              <Photo name="festive-sweets" sizes="(min-width: 1024px) 40vw, 92vw" className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/70 via-transparent to-transparent" />
            </div>
          </div>
          <div
            data-float
            className="absolute -left-4 bottom-[-6%] hidden w-[42%] overflow-hidden rounded-t-full border-[6px] border-maroon shadow-[0_30px_60px_-20px_rgba(0,0,0,.8)] sm:block lg:-left-14"
          >
            <Photo name="biryani" sizes="18vw" className="aspect-[3/4] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
