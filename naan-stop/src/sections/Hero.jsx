import { useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import CinematicMedia from '../components/cinematic/CinematicMedia';
import Button from '../components/common/Button';
import { SCENES } from '../config/media';
import { RESTAURANT } from '../data/restaurant';

/**
 * Chapter 01 — Welcome to Naan Stop.
 * A full-bleed film of bread over glowing charcoal fills the screen. On load,
 * a framed window onto the fire opens out to the edges and the three words of the
 * headline rise into place; on scroll the film drifts and the type parts to either
 * side. Reduced motion, Save-Data and slow connections get the poster frame.
 */
export default function Hero() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGsap(
    (el) => {
      if (reduced) return;
      const q = gsap.utils.selector(el);
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
      tl.fromTo(
        q('[data-media]'),
        { clipPath: 'inset(20% 16% 20% 16% round 28px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 2, ease: 'expo.inOut' },
      )
        .from(q('[data-media-inner]'), { scale: 1.35, duration: 2.6 }, 0)
        .from(q('[data-word]'), { yPercent: 110, duration: 1.4, stagger: 0.14 }, 1.1)
        .from(q('[data-fade]'), { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 1.7);

      const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(q('[data-media-drift]'), { yPercent: 12, scale: 1.1, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-line="0"]'), { xPercent: -12, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-line="1"]'), { xPercent: 12, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-line="2"]'), { xPercent: -7, ease: 'none', scrollTrigger: st });
      gsap.to(q('[data-bottom]'), {
        opacity: 0,
        y: -30,
        ease: 'none',
        scrollTrigger: { ...st, end: '40% top' },
      });
    },
    root,
    [reduced],
  );

  const words = ['Tradition.', 'Taste.', 'Timeless.'];
  const align = ['justify-start', 'justify-end', 'justify-start md:pl-[10%]'];

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-charcoal pt-[var(--nav-h)]"
    >
      {/* Full-bleed film: fire under the bread */}
      <div data-media className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div data-media-drift className="absolute inset-0 will-change-transform">
          <div data-media-inner className="absolute inset-0 will-change-transform">
            <CinematicMedia
              scene={SCENES.grandOpening}
              priority
              drift={false}
              className="h-full w-full"
              imgClassName="object-[50%_55%]"
            />
          </div>
        </div>
        {/* Keep the headline and buttons legible over the bright coals. */}
        <div className="absolute inset-0 bg-charcoal/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/10 via-45% to-charcoal/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,transparent_35%,rgba(20,16,13,.75)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[96rem] flex-1 flex-col justify-between px-5 pb-40 pt-4 sm:px-8 md:pb-10">
        <h1 id="hero-title" className="t-mega flex flex-col" aria-label="Tradition. Taste. Timeless.">
          {words.map((w, i) => (
            <span key={w} data-line={i} className={`flex ${align[i]}`} aria-hidden="true">
              <span className="block overflow-hidden pb-[0.1em]">
                <span data-word className="hero-word block">
                  {w}
                </span>
              </span>
            </span>
          ))}
        </h1>

        <div
          data-bottom
          className="mt-10 grid items-end gap-6 lg:grid-cols-[minmax(0,24rem)_1fr] xl:grid-cols-[minmax(0,24rem)_1fr_auto]"
        >
          <p
            data-fade
            className="text-[1.05rem] leading-relaxed text-cream/90 [text-shadow:0_1px_18px_rgba(20,16,13,.95)]"
          >
            Discover the rich flavors of authentic Indian cuisine, freshly prepared and served with passion.
          </p>
          {/* Phones get the same actions from the sticky bar at the bottom (MobileActionBar). */}
          <div data-fade className="hidden flex-wrap gap-3 md:flex lg:justify-center">
            <Button to="/menu">Explore Our Menu</Button>
            <Button to="/contact" variant="ghost" className="bg-charcoal/50 backdrop-blur-sm">
              Visit Us
            </Button>
          </div>
          <p
            data-fade
            className="hidden text-right font-display text-xl italic leading-snug text-gold-soft [text-shadow:0_1px_18px_rgba(20,16,13,.95)] xl:mr-24 xl:block"
          >
            Indian cuisine
            <br />
            {RESTAURANT.city}, {RESTAURANT.region}
          </p>
        </div>
      </div>
    </section>
  );
}
