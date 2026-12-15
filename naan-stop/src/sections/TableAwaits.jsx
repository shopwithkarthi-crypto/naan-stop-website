import { useRef } from 'react';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useReducedMotion } from '../hooks/useMediaQuery';
import CinematicMedia from '../components/cinematic/CinematicMedia';
import ContactActions from '../components/common/ContactActions';
import Button from '../components/common/Button';
import Logo from '../components/common/Logo';
import { SCENES } from '../config/media';
import { RESTAURANT } from '../data/restaurant';
import { visibleTestimonials } from '../data/testimonials';

/** Final chapter (09, or 08 while the testimonials chapter is hidden) — Your table awaits. The feast pulls back; branding sits on top as HTML. */
export default function TableAwaits() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useGsap(
    (el) => {
      if (reduced) return;
      const q = gsap.utils.selector(el);
      gsap.fromTo(
        q('[data-feast]'),
        { scale: 1.3 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'center center', scrub: true },
        },
      );
      gsap.fromTo(
        q('[data-frame]'),
        { clipPath: 'inset(10% 8% 10% 8% round 32px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top top', scrub: true },
        },
      );
      gsap.from(q('[data-in]'), {
        y: 36,
        opacity: 0,
        stagger: 0.12,
        duration: 1.2,
        scrollTrigger: { trigger: el, start: 'top 45%', once: true },
      });
    },
    root,
    [reduced],
  );

  return (
    <section
      ref={root}
      aria-labelledby="finale-title"
      className="relative min-h-[100svh] overflow-hidden bg-charcoal"
    >
      <div data-frame className="absolute inset-0 overflow-hidden">
        <div data-feast className="absolute inset-0">
          <CinematicMedia scene={SCENES.grandFinale} className="h-full w-full" drift={false} />
        </div>
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent,rgba(20,16,13,.85)_70%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[60rem] flex-col items-center justify-center px-5 py-28 text-center">
        <div data-in>
          <Logo size="md" asLink={false} />
        </div>
        <p data-in className="chapter-no mt-10 justify-center">
          {visibleTestimonials().items.length ? '09' : '08'}
        </p>
        <h2 id="finale-title" data-in className="t-hero mt-4">
          Come Hungry.
          <br />
          Leave Happy.
        </h2>
        <p data-in className="t-lede mt-6 max-w-[32rem]">
          {RESTAURANT.tagline}. {RESTAURANT.secondaryTagline.replace(' • ', ', ')}. Your table at Naan Stop in{' '}
          {RESTAURANT.city} is waiting.
        </p>
        <div data-in className="mt-10">
          <ContactActions
            className="justify-center"
            fallback={
              <div className="flex flex-wrap justify-center gap-3">
                <Button to="/menu">Explore Our Menu</Button>
                <Button to="/contact" variant="ghost">
                  Visit Us
                </Button>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
