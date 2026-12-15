import { useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Reveal, { Line } from '../components/common/Reveal';
import { visibleTestimonials } from '../data/testimonials';
import { RESTAURANT } from '../data/restaurant';

function Stars({ rating }) {
  if (!rating) return null;
  return (
    <p role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`size-4 ${i < rating ? 'fill-gold text-gold' : 'text-charcoal/25'}`}
        />
      ))}
    </p>
  );
}

/**
 * Chapter 08 — Kind words. Guest reviews from src/data/testimonials.js.
 * Hidden on the live site until real reviews are added; in development it shows
 * labelled samples so the layout can be reviewed.
 */
export default function Testimonials() {
  const root = useRef(null);
  const reduced = useReducedMotion();
  const { items, sample } = visibleTestimonials();
  const shown = items.slice(0, 6);

  useGsap(
    (el) => {
      if (reduced || !shown.length) return;
      gsap.from(el.querySelectorAll('[data-card]'), {
        y: 48,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: 'expo.out',
        scrollTrigger: { trigger: el.querySelector('[data-cards]'), start: 'top 82%', once: true },
      });
    },
    root,
    [reduced, shown.length],
  );

  if (!shown.length) return null;

  return (
    <section
      ref={root}
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-cream py-24 text-charcoal sm:py-36"
    >
      <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_minmax(0,30rem)]">
          <Reveal>
            <p className="chapter-no mb-6 !text-burgundy">08</p>
            <p className="t-kicker mb-3 !text-burgundy">What our guests say</p>
            <h2 id="testimonials-title" className="t-chapter text-maroon">
              <Line>Kind words</Line>
              <Line>from our tables.</Line>
            </h2>
          </Reveal>
          <div className="lg:pb-3">
            <p className="text-charcoal/80">
              In their own words: what guests have told us about the food, the welcome and our catering.
            </p>
            {RESTAURANT.reviewsUrl && (
              <a
                href={RESTAURANT.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold mt-5 inline-flex items-center gap-2 text-burgundy"
              >
                Read more reviews or leave your own
                <ArrowUpRight aria-hidden="true" className="size-4" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>

        {sample && (
          <p className="mt-10 rounded-2xl border border-burgundy/30 bg-burgundy/5 px-5 py-3 text-sm text-burgundy">
            Development preview: these are sample cards, not real reviews. Add real guest reviews in
            src/data/testimonials.js. Until then this section is hidden on the live site.
          </p>
        )}

        <ul data-cards className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              data-card
              className={i === 0 && shown.length % 2 === 1 ? 'md:col-span-2 xl:col-span-1' : ''}
            >
              <figure className="relative flex h-full flex-col rounded-t-[3rem] border border-charcoal/10 bg-white/55 p-7 shadow-[0_30px_60px_-40px_rgba(64,5,9,.45)] sm:p-9">
                <span
                  aria-hidden="true"
                  className="font-display text-[5.5rem] leading-[0.6] text-gold/70 select-none"
                >
                  “
                </span>
                {sample && (
                  <span className="absolute right-7 top-7 rounded-full bg-burgundy px-3 py-1 text-xs font-medium uppercase tracking-wider text-cream">
                    Sample
                  </span>
                )}
                <blockquote className="mt-4 flex-1">
                  <p className="font-display text-[1.55rem] leading-snug text-charcoal">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-charcoal/10 pt-5">
                  <span>
                    <span className="block font-medium text-maroon">{t.name}</span>
                    <span className="block text-sm text-charcoal/65">
                      {[t.source, t.dish].filter(Boolean).join(' · ')}
                    </span>
                  </span>
                  <Stars rating={t.rating} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
