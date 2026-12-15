import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from '../animations/gsap';
import { useGsap } from '../hooks/useGsap';
import { useIsDesktop, useReducedMotion } from '../hooks/useMediaQuery';
import CinematicMedia from '../components/cinematic/CinematicMedia';
import Photo from '../components/common/Photo';
import { MustTryBadge } from '../components/common/Badges';
import { findDish } from '../data/menu';
import { SCENES } from '../config/media';

const garlicNaan = findDish('naan-roti', 'Garlic Naan');

const STAGES = [
  {
    title: 'Into the fire',
    text: 'The dough is pressed onto the hot clay wall of the tandoor, above the glowing charcoal. In moments it puffs, blisters and chars at the edges.',
    photo: 'tandoor-puff',
  },
  {
    title: 'Out on the hook',
    text: 'Pulled out on a long iron rod while it is still blistering hot, then brushed with melted butter.',
    photo: 'bread-basket',
  },
  {
    title: 'Garlic naan',
    text: garlicNaan.description,
    photo: 'garlic-naan-plate',
    dish: garlicNaan,
  },
];

function DishLine({ dish }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      <MustTryBadge />
      <span className="font-display text-3xl text-gold-soft">{dish.price}</span>
      <Link to="/menu#naan-roti" className="link-gold text-cream">
        See all naan & roti
      </Link>
    </div>
  );
}

/**
 * Chapter 03 — Every Naan Has a Story. Full-bleed photographs, pinned and
 * cross-faded by scroll on desktop (scrubbed video once approved). Phones and
 * reduced motion get a plain sequence of images.
 */
export default function Tandoor() {
  const root = useRef(null);
  const video = useRef(null);
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const pinned = desktop && !reduced;
  const hasVideo = Boolean(SCENES.artOfNaan.video);

  useGsap(
    (el) => {
      if (!pinned) return;
      const q = gsap.utils.selector(el);
      const texts = q('[data-stage-text]');
      const images = q('[data-stage-img]');
      const ticks = q('[data-tick]');
      gsap.set([...texts.slice(1), ...images.slice(1)], { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: '+=260%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const v = video.current;
            if (v && v.duration) v.currentTime = v.duration * Math.min(self.progress / 0.75, 0.999);
          },
        },
      });
      tl.fromTo(images[0], { scale: 1.18 }, { scale: 1.04, duration: 1 }, 0);
      for (let i = 1; i < STAGES.length; i += 1) {
        tl.to(texts[i - 1], { autoAlpha: 0, y: -50, duration: 0.35 })
          .fromTo(texts[i], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.4 }, '<0.15')
          .fromTo(
            images[i],
            { autoAlpha: 0, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1.04, duration: 0.7 },
            '<-0.2',
          )
          .fromTo(ticks[i], { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, '<')
          .to({}, { duration: 0.45 });
      }
    },
    root,
    [pinned],
  );

  const Header = (
    <div>
      <p className="chapter-no mb-5">03</p>
      <h2 id="tandoor-title" className="t-chapter max-w-[12ch]">
        Every Naan Has a Story.
      </h2>
    </div>
  );

  if (!pinned) {
    return (
      <section aria-labelledby="tandoor-title" className="relative bg-ember py-24">
        <div className="mx-auto max-w-[96rem] px-5 sm:px-8">
          {Header}
          <ol className="mt-12 space-y-16">
            {STAGES.map((s, i) => (
              <li key={s.title}>
                <Photo name={s.photo} sizes="92vw" className="aspect-[4/3] w-full rounded-t-[50vw]" />
                <p className="mt-6 font-display text-lg italic text-gold">Step {i + 1} of 3</p>
                <h3 className="mt-1 font-display text-4xl">{s.title}</h3>
                <p className="mt-3 max-w-[34rem] text-cream/80">{s.text}</p>
                {s.dish && <DishLine dish={s.dish} />}
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={root}
      aria-labelledby="tandoor-title"
      className="relative h-[100svh] overflow-hidden bg-charcoal"
    >
      <div className="absolute inset-0">
        {hasVideo ? (
          <CinematicMedia ref={video} scene={SCENES.artOfNaan} scrub className="absolute inset-0" />
        ) : (
          STAGES.map((s, i) => (
            <div key={s.title} data-stage-img className="absolute inset-0 will-change-transform">
              <Photo name={s.photo} sizes="100vw" className="h-full w-full" decorative={i > 0} />
            </div>
          ))
        )}
        <div className="absolute inset-0 bg-saffron/25 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/50" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[96rem] flex-col justify-between px-8 pb-14 pt-[calc(var(--nav-h)+3rem)]">
        {Header}

        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,34rem)_1fr]">
          <div className="relative min-h-[16rem]">
            {STAGES.map((s, i) => (
              <div key={s.title} data-stage-text className="absolute inset-x-0 bottom-0">
                <p className="font-display text-lg italic text-gold">Step {i + 1} of 3</p>
                <h3 className="mt-1 font-display text-5xl">{s.title}</h3>
                <p className="mt-4 text-[1.08rem] text-cream/85">{s.text}</p>
                {s.dish && <DishLine dish={s.dish} />}
              </div>
            ))}
          </div>
          <ol className="flex justify-end gap-3" aria-hidden="true">
            {STAGES.map((s, i) => (
              <li key={s.title} className="w-24">
                <span className="block font-display text-sm italic text-cream/70">{s.title}</span>
                <span className="mt-2 block h-px bg-cream/25">
                  <span
                    data-tick
                    className={`block h-full origin-left bg-gold ${i === 0 ? '' : 'scale-x-0'}`}
                  />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
