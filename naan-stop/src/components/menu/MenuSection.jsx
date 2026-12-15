import { forwardRef } from 'react';
import Img from '../common/Img';
import DishRow from './DishRow';
import { ChefSpecialBadge, MustTryBadge, SpiceLevel } from '../common/Badges';

const MenuSection = forwardRef(function MenuSection({ category, onOpen }, ref) {
  const c = category;
  return (
    <section
      ref={ref}
      id={c.id}
      data-section={c.id}
      aria-labelledby={`${c.id}-title`}
      className="scroll-mt-[calc(var(--nav-h)+4.25rem)] py-10"
    >
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-14">
        <header className="lg:sticky lg:top-[calc(var(--nav-h)+5.5rem)] lg:self-start">
          {c.image && (
            <div className="arch mb-5 hidden aspect-[4/5] w-full bg-ember lg:block">
              <Img name={c.image} sizes="18rem" className="h-full w-full object-cover" />
            </div>
          )}
          <div className="flex items-center gap-4 lg:block">
            {c.image && (
              <div className="arch size-16 shrink-0 bg-ember lg:hidden">
                <Img name={c.image} sizes="64px" className="h-full w-full object-cover" />
              </div>
            )}
            <div>
              <h2 id={`${c.id}-title`} className="font-display text-[2.1rem] leading-none">
                {c.name}
              </h2>
              <p className="mt-2 text-sm text-cream/55">Printed menu page {c.page}</p>
            </div>
          </div>
          {c.note && <p className="mt-3 italic text-gold-soft">{c.note}</p>}
        </header>

        {c.styleList ? (
          <ul className="flex flex-wrap content-start gap-3">
            {c.items.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => onOpen(s)}
                  aria-haspopup="dialog"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-cream/20 px-5 text-[1.05rem] hover:border-gold"
                >
                  {s.name}
                  {s.chefSpecial && <ChefSpecialBadge compact />}
                  {s.mustTry && <MustTryBadge />}
                  <SpiceLevel level={s.spice} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="border-t border-cream/10">
            {c.items.map((d) => (
              <DishRow key={d.id} dish={d} onOpen={onOpen} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
});

export default MenuSection;
