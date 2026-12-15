import { Search, X, ChefHat, Star, Flame, Leaf, Drumstick } from 'lucide-react';
import { SPICE_LEVELS } from '../../data/menu';
import { EMPTY_FILTERS, isFiltering } from './filtering';

function Toggle({ pressed, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm transition-colors ${
        pressed ? 'border-gold bg-gold text-charcoal' : 'border-cream/25 text-cream/85 hover:border-gold/70'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export default function MenuFilters({ filters, setFilters, resultCount }) {
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const toggleSpice = (v) =>
    set({ spice: filters.spice.includes(v) ? filters.spice.filter((s) => s !== v) : [...filters.spice, v] });

  return (
    <div className="space-y-4" role="search">
      <div className="relative">
        <label htmlFor="menu-search" className="sr-only">
          Search the menu
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-gold"
        />
        <input
          id="menu-search"
          type="search"
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
          placeholder="Search: paneer, biryani, dosa…"
          autoComplete="off"
          enterKeyHint="search"
          className="h-14 w-full rounded-full border border-cream/20 bg-charcoal/60 pl-12 pr-12 text-[1.05rem] text-cream placeholder:text-cream/60 focus:border-gold focus:outline-none"
        />
        {filters.query && (
          <button
            type="button"
            onClick={() => set({ query: '' })}
            className="absolute right-3 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-cream/70 hover:text-cream"
            aria-label="Clear search"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <div role="group" aria-label="Diet" className="flex shrink-0 gap-2">
          <Toggle pressed={filters.diet === 'all'} onClick={() => set({ diet: 'all' })}>
            All
          </Toggle>
          <Toggle
            pressed={filters.diet === 'veg'}
            onClick={() => set({ diet: filters.diet === 'veg' ? 'all' : 'veg' })}
          >
            <Leaf aria-hidden="true" className="size-3.5" /> Vegetarian
          </Toggle>
          <Toggle
            pressed={filters.diet === 'nonveg'}
            onClick={() => set({ diet: filters.diet === 'nonveg' ? 'all' : 'nonveg' })}
          >
            <Drumstick aria-hidden="true" className="size-3.5" /> Non-vegetarian
          </Toggle>
        </div>
        <span className="mx-1 hidden w-px shrink-0 bg-cream/15 sm:block" aria-hidden="true" />
        <Toggle pressed={filters.chefSpecial} onClick={() => set({ chefSpecial: !filters.chefSpecial })}>
          <ChefHat aria-hidden="true" className="size-3.5" /> Chef’s Special
        </Toggle>
        <Toggle pressed={filters.mustTry} onClick={() => set({ mustTry: !filters.mustTry })}>
          <Star aria-hidden="true" className="size-3.5" /> Must Try
        </Toggle>
        <span className="mx-1 hidden w-px shrink-0 bg-cream/15 sm:block" aria-hidden="true" />
        <div role="group" aria-label="Spice level" className="flex shrink-0 gap-2">
          {SPICE_LEVELS.map((s) => (
            <Toggle
              key={s.value}
              pressed={filters.spice.includes(s.value)}
              onClick={() => toggleSpice(s.value)}
            >
              <span aria-hidden="true" className="inline-flex">
                {Array.from({ length: s.value }, (_, i) => (
                  <Flame key={i} className="size-3.5" />
                ))}
              </span>
              {s.label}
            </Toggle>
          ))}
        </div>
      </div>

      <div className="flex min-h-6 flex-wrap items-center gap-x-4 gap-y-1 text-sm text-cream/70">
        <p aria-live="polite">
          {isFiltering(filters)
            ? `${resultCount} ${resultCount === 1 ? 'match' : 'matches'}`
            : `${resultCount} dishes and drinks`}
        </p>
        {isFiltering(filters) && (
          <button
            type="button"
            className="link-gold text-gold-soft"
            onClick={() => setFilters(EMPTY_FILTERS)}
          >
            Clear all filters
          </button>
        )}
        {filters.diet === 'veg' && (
          <p className="w-full text-cream/55">
            Showing dishes from sections marked vegetarian on our menu, plus dishes named “Veg” or paneer. Ask
            your server about anything else.
          </p>
        )}
      </div>
    </div>
  );
}
