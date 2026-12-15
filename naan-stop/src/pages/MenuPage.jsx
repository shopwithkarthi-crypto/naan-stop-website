import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TriangleAlert } from 'lucide-react';
import { usePageMeta, useJsonLd } from '../hooks/usePageMeta';
import { useLenis } from '../hooks/useLenis';
import { routeFor } from '../config/routes';
import { MENU_CATEGORIES, MENU_PAGES } from '../data/menu';
import { menuSchema } from '../utils/schema';
import PageHeader from '../components/common/PageHeader';
import MenuFilters from '../components/menu/MenuFilters';
import CategoryNav from '../components/menu/CategoryNav';
import MenuSection from '../components/menu/MenuSection';
import DishModal from '../components/menu/DishModal';
import MenuViewer from '../components/menu/MenuViewer';
import PrintedMenu from '../components/menu/PrintedMenu';
import { EMPTY_FILTERS, filterMenu } from '../components/menu/filtering';

const NAV_OFFSET = () => {
  const nav = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
  return -(nav + 64);
};

export default function MenuPage() {
  usePageMeta(routeFor('/menu'));
  const schema = useMemo(() => menuSchema(), []);
  useJsonLd('menu', schema);

  const { hash } = useLocation();
  const lenis = useLenis();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const deferred = useDeferredValue(filters);
  const [dish, setDish] = useState(null);
  const [viewerIndex, setViewerIndex] = useState(null);
  const [active, setActive] = useState(MENU_CATEGORIES[0].id);

  const visible = useMemo(() => filterMenu(MENU_CATEGORIES, deferred), [deferred]);
  const resultCount = useMemo(
    () => visible.filter((c) => !c.styleList).reduce((n, c) => n + c.items.length, 0),
    [visible],
  );

  const scrollToId = useCallback(
    (id, immediate = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: NAV_OFFSET(), immediate, duration: 1 });
      else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth', block: 'start' });
    },
    [lenis],
  );

  // Deep links: /menu#biryani, /menu#printed-menu
  useEffect(() => {
    if (!hash) return undefined;
    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    const t = setTimeout(() => scrollToId(id, true), 60);
    // Re-align once web fonts have loaded and shifted the layout.
    document.fonts?.ready.then(() =>
      setTimeout(() => {
        if (!cancelled) scrollToId(id, true);
      }, 250),
    );
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [hash, scrollToId]);

  // Highlight the category currently in view.
  useEffect(() => {
    const sections = document.querySelectorAll('[data-section]');
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.dataset.section);
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  const selectCategory = (id) => {
    setActive(id);
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  };

  const showPage = (d) => {
    const page = MENU_CATEGORIES.find((c) => c.id === d.categoryId)?.page ?? 1;
    setDish(null);
    setViewerIndex(page);
  };

  return (
    <>
      <PageHeader
        kicker="Naan Stop – Indian Cuisine"
        title="Our menu"
        lede="Every dish, price and spice level from our printed menu. Tap any dish for details."
      >
        <Link
          to="/allergy-information"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-saffron/50 bg-maroon/50 px-4 py-2 text-sm text-cream/90 hover:border-saffron"
        >
          <TriangleAlert aria-hidden="true" className="size-4 text-saffron" />
          Allergies? Read our allergy notice before ordering
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-[88rem] px-5 pb-10 sm:px-8">
        <MenuFilters filters={filters} setFilters={setFilters} resultCount={resultCount} />
      </div>

      {visible.length > 0 && <CategoryNav categories={visible} active={active} onSelect={selectCategory} />}

      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        {visible.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-display text-3xl">No dishes match those filters.</p>
            <p className="mt-3 text-cream/70">
              Try a different search word, or clear the filters to see the full menu.
            </p>
            <button type="button" className="btn btn-gold mt-8" onClick={() => setFilters(EMPTY_FILTERS)}>
              Clear all filters
            </button>
          </div>
        ) : (
          visible.map((c) => <MenuSection key={c.id} category={c} onOpen={setDish} />)
        )}

        <p className="border-t border-cream/10 py-8 text-sm text-cream/55">
          Prices in US dollars. Photographs are illustrative; presentation may vary. Please tell your server
          about any food allergies or dietary restrictions before placing your order.
        </p>

        <PrintedMenu onOpen={setViewerIndex} />
      </div>

      <DishModal dish={dish} onClose={() => setDish(null)} onShowPage={showPage} />
      <MenuViewer
        pages={MENU_PAGES}
        index={viewerIndex}
        onIndex={setViewerIndex}
        onClose={() => setViewerIndex(null)}
      />
    </>
  );
}
