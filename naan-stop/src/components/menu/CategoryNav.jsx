import { useEffect, useRef } from 'react';

/** Sticky, horizontally scrolling category index. Highlights the section in view. */
export default function CategoryNav({ categories, active, onSelect }) {
  const listRef = useRef(null);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-cat="${active}"]`);
    if (!el || !listRef.current) return;
    const list = listRef.current;
    const left = el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2;
    list.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  return (
    <nav
      aria-label="Menu sections"
      className="sticky top-[var(--nav-h)] z-30 border-y border-gold/20 bg-charcoal/95 backdrop-blur-md"
    >
      <ul
        ref={listRef}
        className="no-scrollbar mx-auto flex max-w-[88rem] gap-1 overflow-x-auto px-3 py-2 sm:px-6"
        data-lenis-prevent
      >
        {categories.map((c) => (
          <li key={c.id} className="shrink-0">
            <a
              href={`#${c.id}`}
              data-cat={c.id}
              aria-current={active === c.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelect(c.id);
              }}
              className={`inline-flex min-h-10 items-center rounded-full px-3.5 text-sm transition-colors ${
                active === c.id
                  ? 'bg-burgundy text-cream ring-1 ring-gold/60'
                  : 'text-cream/75 hover:text-cream'
              }`}
            >
              {c.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
