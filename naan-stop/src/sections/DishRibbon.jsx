import { Fragment } from 'react';
import { SIGNATURE_DISHES } from '../data/menu';

const ArchMark = () => (
  <svg viewBox="0 0 20 28" className="mx-[0.35em] h-[0.5em] w-auto shrink-0 text-gold" aria-hidden="true">
    <path d="M1 27V10a9 9 0 0 1 18 0v17" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

/**
 * A slow ribbon of the signature dish names, alternating filled and outlined
 * serif. Decorative (the same dishes are listed properly in Chapter 05), so it
 * is hidden from assistive technology. Pauses on hover; still under reduced motion.
 */
export default function DishRibbon() {
  const names = SIGNATURE_DISHES.map((d) => d.name);
  const run = (key) => (
    <div key={key} className="flex shrink-0 items-center">
      {names.map((n, i) => (
        <Fragment key={n}>
          <span className={`whitespace-nowrap ${i % 2 ? 'text-outline italic' : 'text-cream'}`}>{n}</span>
          <ArchMark />
        </Fragment>
      ))}
    </div>
  );
  return (
    <div
      aria-hidden="true"
      className="marquee relative overflow-hidden border-y border-gold/20 bg-charcoal py-6 sm:py-8"
    >
      <div
        className="marquee-track flex w-max font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-none"
        style={{ '--marquee-duration': '70s' }}
      >
        {run('a')}
        {run('b')}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-charcoal" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-charcoal" />
    </div>
  );
}
