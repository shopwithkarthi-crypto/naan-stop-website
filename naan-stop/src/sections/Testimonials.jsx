import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Star } from 'lucide-react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import Reveal, { Line } from '../components/common/Reveal';
import { visibleTestimonials } from '../data/testimonials';
import { RESTAURANT } from '../data/restaurant';

/** How long each review stays before the carousel moves on by itself. */
const AUTOPLAY_MS = 6500;
const MAX_REVIEWS = 12;

const subscribeVisibility = (cb) => {
  document.addEventListener('visibilitychange', cb);
  return () => document.removeEventListener('visibilitychange', cb);
};
const usePageVisible = () =>
  useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible',
    () => true,
  );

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

const roundButton =
  'grid size-12 place-items-center rounded-full border border-maroon/25 text-maroon transition-colors duration-300 hover:border-maroon hover:bg-maroon hover:text-cream';

/**
 * Chapter 08 — Kind words. Guest reviews from src/data/testimonials.js, in a
 * swipeable carousel (scroll-snap) with previous/next buttons, position dots and
 * autoplay. Autoplay never runs with reduced motion, has a pause button, and
 * waits while the pointer or keyboard focus is on the carousel, while it is off
 * screen and while the tab is hidden.
 *
 * Hidden on the live site until real reviews are added; in development it shows
 * labelled samples so the layout can be reviewed.
 */
export default function Testimonials() {
  const root = useRef(null);
  const track = useRef(null);
  const frame = useRef(0);
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const { items, sample } = visibleTestimonials();
  const shown = items.slice(0, MAX_REVIEWS);

  // Scroll positions the track can rest at: one per card, the last ones clamped to the end.
  const [stops, setStops] = useState([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  useGsap(
    (el) => {
      if (reduced || !shown.length) return;
      gsap.from(el.querySelectorAll('[data-card]'), {
        y: 48,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: track.current, start: 'top 82%', once: true },
      });
    },
    root,
    [reduced, shown.length],
  );

  // Measure the stops now and whenever the track changes size.
  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const measure = () => {
      const max = el.scrollWidth - el.clientWidth;
      const slides = [...el.querySelectorAll('[data-slide]')];
      const base = slides[0]?.offsetLeft ?? 0;
      const next = [];
      for (const slide of slides) {
        const x = Math.min(slide.offsetLeft - base, max);
        if (!next.length || x - next[next.length - 1] > 4) next.push(x);
      }
      setStops(next);
      setActive((a) => Math.min(a, next.length - 1));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown.length]);

  // Only autoplay while the carousel is actually on screen.
  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [shown.length]);

  useEffect(() => {
    const raf = frame;
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const onScroll = () => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const x = track.current?.scrollLeft ?? 0;
      let nearest = 0;
      stops.forEach((s, i) => {
        if (Math.abs(s - x) < Math.abs(stops[nearest] - x)) nearest = i;
      });
      setActive(nearest);
    });
  };

  const goTo = useCallback(
    (i) => {
      if (!stops.length || !track.current) return;
      const index = (i + stops.length) % stops.length;
      setActive(index);
      track.current.scrollTo({ left: stops[index], behavior: reduced ? 'auto' : 'smooth' });
    },
    [stops, reduced],
  );

  const canSlide = stops.length > 1;
  const autoplay = canSlide && !reduced && playing && inView && pageVisible && !hovered && !focused;

  // Every change of position (autoplay, a button or a swipe) restarts the countdown.
  useEffect(() => {
    if (!autoplay) return undefined;
    const id = setTimeout(() => goTo(active + 1), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [autoplay, active, goTo]);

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

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Guest reviews"
          className="mt-14"
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
          }}
        >
          {/* Padding around the cards leaves room for their shadow and the focus ring. */}
          <div
            ref={track}
            id="testimonials-track"
            role="group"
            aria-label="Reviews, scroll sideways"
            aria-live={autoplay ? 'off' : 'polite'}
            tabIndex={0}
            onScroll={onScroll}
            className="no-scrollbar relative -mx-2 -mb-10 flex snap-x snap-mandatory scroll-px-2 gap-6 overflow-x-auto overscroll-x-contain rounded-t-[3rem] px-2 pb-14 pt-2"
          >
            {shown.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${shown.length}`}
                data-slide
                data-card
                className="flex w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-3rem)/3)]"
              >
                <figure className="relative flex w-full flex-col rounded-t-[3rem] border border-charcoal/10 bg-white/55 p-7 shadow-[0_30px_60px_-40px_rgba(64,5,9,.45)] sm:p-9">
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
                    <p className="font-display text-[1.4rem] leading-snug text-charcoal sm:text-[1.55rem]">
                      {t.quote}
                    </p>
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
              </div>
            ))}
          </div>

          {canSlide && (
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center">
                {stops.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === active ? 'true' : undefined}
                    aria-controls="testimonials-track"
                    className="group grid h-6 min-w-6 place-items-center"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-1.5 rounded-full transition-all duration-500 ${
                        i === active ? 'w-8 bg-gold' : 'w-1.5 bg-charcoal/25 group-hover:bg-charcoal/50'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {!reduced && (
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? 'Pause automatic scrolling' : 'Play automatic scrolling'}
                    className={roundButton}
                  >
                    {playing ? (
                      <Pause aria-hidden="true" className="size-4" />
                    ) : (
                      <Play aria-hidden="true" className="size-4" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous review"
                  aria-controls="testimonials-track"
                  className={roundButton}
                >
                  <ArrowLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next review"
                  aria-controls="testimonials-track"
                  className={roundButton}
                >
                  <ArrowRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
