import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { X, TriangleAlert, FileText } from 'lucide-react';
import Img from '../common/Img';
import { ChefSpecialBadge, MustTryBadge, SpiceLevel } from '../common/Badges';
import { MENU_CATEGORIES } from '../../data/menu';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useLenis';
import { useReducedMotion } from '../../hooks/useMediaQuery';

const DIET_LABEL = { veg: 'Vegetarian', nonveg: 'Non-vegetarian' };

export default function DishModal({ dish, onClose, onShowPage }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useFocusTrap(ref, Boolean(dish), onClose);
  useScrollLock(Boolean(dish));
  const category = dish ? MENU_CATEGORIES.find((c) => c.id === dish.categoryId) : null;
  const image = dish?.image || category?.image;

  return (
    <AnimatePresence>
      {dish && (
        <m.div
          className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-title"
            aria-describedby={dish.description ? 'dish-desc' : undefined}
            className="relative max-h-[92svh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] border border-gold/30 bg-ink shadow-2xl sm:rounded-[2rem]"
            initial={reduced ? false : { y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 40, opacity: 0 }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
            data-lenis-prevent
          >
            {image && (
              <div className="arch relative mx-6 mt-6 aspect-[16/10] bg-ember">
                <Img
                  name={image}
                  sizes="(min-width: 640px) 34rem, 90vw"
                  className="h-full w-full object-cover"
                />
                {!dish.image && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-charcoal/75 px-3 py-1 text-xs text-cream/80">
                    {category.name} photograph
                  </span>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              data-autofocus
              className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full border border-cream/25 bg-charcoal/80 text-cream"
              aria-label="Close dish details"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <div className="p-6 pt-5 sm:p-8 sm:pt-6">
              <p className="text-sm text-cream/55">{dish.categoryName}</p>
              <div className="mt-1 flex items-start justify-between gap-6">
                <h2 id="dish-title" className="font-display text-[2.4rem] leading-none">
                  {dish.name}
                </h2>
                {dish.price && (
                  <p className="shrink-0 pt-1 text-right font-display text-3xl text-gold-soft">
                    {dish.price}
                  </p>
                )}
              </div>
              {dish.description && (
                <p id="dish-desc" className="mt-3 text-lg italic text-cream/80">
                  {dish.description}
                </p>
              )}
              {category?.note && <p className="mt-3 text-cream/70">{category.note}</p>}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {dish.chefSpecial && <ChefSpecialBadge />}
                {dish.mustTry && <MustTryBadge />}
                <SpiceLevel level={dish.spice} showLabel />
                {DIET_LABEL[dish.diet] && (
                  <span className="rounded-full border border-cream/20 px-2.5 py-0.5 text-[0.8rem] text-cream/80">
                    {DIET_LABEL[dish.diet]}
                  </span>
                )}
              </div>

              <div className="mt-7 flex gap-3 rounded-2xl border border-saffron/40 bg-maroon/40 p-4 text-[0.95rem]">
                <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-saffron" />
                <p className="text-cream/85">
                  Allergies? Please tell your server before ordering.{' '}
                  <Link to="/allergy-information" className="link-gold text-gold-soft" onClick={onClose}>
                    Read our allergy notice
                  </Link>
                </p>
              </div>
              <button
                type="button"
                className="link-gold mt-5 inline-flex items-center gap-2 text-sm text-cream/75"
                onClick={() => onShowPage(dish)}
              >
                <FileText aria-hidden="true" className="size-4" /> See it on printed menu page{' '}
                {category?.page}
              </button>
              <p className="mt-4 text-xs text-cream/60">
                Photographs are illustrative; presentation may vary.
              </p>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
