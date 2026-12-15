import { ChefHat, Flame, Leaf, Star, Drumstick } from 'lucide-react';
import { SPICE_LEVELS } from '../../data/menu';

export function ChefSpecialBadge({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-maroon/80 px-2.5 py-0.5 text-[0.78rem] font-medium text-gold-soft">
      <ChefHat aria-hidden="true" className="size-3.5" />
      {compact ? 'Chef’s' : 'Chef’s Special'}
    </span>
  );
}

export function MustTryBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-2.5 py-0.5 text-[0.78rem] font-semibold text-charcoal">
      <Star aria-hidden="true" className="size-3 fill-current" />
      Must Try
    </span>
  );
}

export function SpiceLevel({ level, showLabel = false }) {
  if (!level) return null;
  const label = SPICE_LEVELS.find((s) => s.value === level)?.label;
  return (
    <span className="inline-flex items-center gap-1 text-saffron" title={`Spice level: ${label}`}>
      <span className="sr-only">Spice level: {label}</span>
      <span aria-hidden="true" className="inline-flex">
        {Array.from({ length: level }, (_, i) => (
          <Flame key={i} className="size-3.5 fill-saffron/40" />
        ))}
      </span>
      {showLabel && <span className="text-[0.8rem] text-cream-dim">{label}</span>}
    </span>
  );
}

export function DietMark({ diet }) {
  if (diet === 'veg')
    return (
      <span
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-leaf/70 text-[#7fbf63]"
        title="Vegetarian"
      >
        <Leaf aria-hidden="true" className="size-3" />
        <span className="sr-only">Vegetarian</span>
      </span>
    );
  if (diet === 'nonveg')
    return (
      <span
        className="inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-saffron/60 text-saffron"
        title="Non-vegetarian"
      >
        <Drumstick aria-hidden="true" className="size-3" />
        <span className="sr-only">Non-vegetarian</span>
      </span>
    );
  return null;
}

export function DishMarks({ dish }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {dish.chefSpecial && <ChefSpecialBadge />}
      {dish.mustTry && <MustTryBadge />}
      <SpiceLevel level={dish.spice} />
    </span>
  );
}
