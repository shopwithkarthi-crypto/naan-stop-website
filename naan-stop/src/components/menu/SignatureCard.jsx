import { Link } from 'react-router-dom';
import Img from '../common/Img';
import Photo from '../common/Photo';
import { PHOTOS } from '../../data/photos';
import { DietMark, DishMarks } from '../common/Badges';

/** Arch-topped dish card used by the homepage showcase and the Signature Dishes page. */
export default function SignatureCard({ dish, index, total, onFocus, headingLevel = 3, compact = false }) {
  const H = `h${headingLevel}`;
  return (
    <article
      className="group relative flex h-full flex-col"
      aria-label={total ? `${dish.name}, ${index + 1} of ${total}` : dish.name}
    >
      <div className="arch-outline">
        <div
          className={`arch relative bg-ember ${compact ? 'aspect-[4/5] lg:aspect-square' : 'aspect-[4/5]'}`}
        >
          {PHOTOS[dish.signaturePhoto] ? (
            <Photo
              name={dish.signaturePhoto}
              alt={`${dish.name} (illustrative photograph)`}
              sizes="(min-width: 1024px) 30rem, 80vw"
              className="h-full w-full transition-transform duration-[1.4s] ease-[var(--ease-cinema)] group-hover:scale-[1.06]"
            />
          ) : (
            <Img
              name={dish.signatureImage}
              alt={`${dish.name} (illustrative photograph)`}
              sizes="(min-width: 1024px) 26rem, 80vw"
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-cinema)] group-hover:scale-[1.06]"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-5 font-display text-4xl text-gold-soft">{dish.price}</span>
        </div>
      </div>
      <div className={`flex flex-1 flex-col ${compact ? 'mt-4' : 'mt-6'}`}>
        <div className="flex items-start gap-3">
          <DietMark diet={dish.diet} />
          <H className="font-display text-[2rem] leading-none">
            <Link
              to={`/menu#${dish.categoryId}`}
              onFocus={onFocus}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {dish.name}
            </Link>
          </H>
        </div>
        <p className="mt-3 text-cream/80">{dish.story}</p>
        <p className="mt-1 text-sm italic text-cream/60">On the menu: “{dish.description}”</p>
        <div className="mt-4">
          <DishMarks dish={dish} />
        </div>
        <p className="mt-2 text-sm text-cream/55">{dish.categoryName}</p>
      </div>
      <span
        className="pointer-events-none absolute -inset-3 rounded-[2rem] ring-2 ring-gold opacity-0 transition-opacity group-has-[:focus-visible]:opacity-100"
        aria-hidden="true"
      />
    </article>
  );
}
