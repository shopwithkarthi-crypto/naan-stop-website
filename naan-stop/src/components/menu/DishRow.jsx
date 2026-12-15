import { DietMark, DishMarks } from '../common/Badges';

/** One menu line. The whole row opens the dish detail modal. */
export default function DishRow({ dish, onOpen }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(dish)}
        className="group grid w-full grid-cols-[1.25rem_1fr_auto] items-start gap-x-3 border-b border-cream/10 py-4 text-left transition-colors hover:bg-cream/[0.03] focus-visible:bg-cream/[0.05]"
        aria-haspopup="dialog"
      >
        <span className="mt-1.5">
          <DietMark diet={dish.diet} />
        </span>
        <span className="min-w-0">
          <span className="block text-[1.08rem] font-medium leading-snug text-cream group-hover:text-gold-soft">
            {dish.name}
          </span>
          {dish.description && (
            <span className="mt-0.5 block text-[0.95rem] italic text-cream/65">{dish.description}</span>
          )}
          {(dish.chefSpecial || dish.mustTry || dish.spice > 0) && (
            <span className="mt-2 block">
              <DishMarks dish={dish} />
            </span>
          )}
        </span>
        <span className="whitespace-nowrap pt-0.5 text-right font-medium tabular-nums text-gold-soft">
          {dish.price && dish.price.includes('/') ? (
            <span className="flex flex-col items-end gap-0.5 text-[0.95rem]">
              <span className="sr-only">{dish.price}</span>
              {dish.price.split(' / ').map((p, i) => (
                <span key={i} aria-hidden="true">
                  {p}
                </span>
              ))}
            </span>
          ) : (
            dish.price
          )}
        </span>
      </button>
    </li>
  );
}
