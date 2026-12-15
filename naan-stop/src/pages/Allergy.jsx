import {
  TriangleAlert,
  Milk,
  Egg,
  Nut,
  TreeDeciduous,
  Wheat,
  Bean,
  Fish,
  Shrimp,
  Sprout,
  Maximize2,
} from 'lucide-react';
import { useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import MenuViewer from '../components/menu/MenuViewer';
import { ALLERGENS, ALLERGY_NOTICE } from '../data/allergens';
import { MENU_PAGES } from '../data/menu';

const ICONS = { Milk, Egg, Nut, TreeDeciduous, Wheat, Bean, Fish, Shrimp, Sprout };
const NOTICE_PAGE = MENU_PAGES.length - 1;

export default function Allergy() {
  usePageMeta(routeFor('/allergy-information'));
  const [viewer, setViewer] = useState(null);
  const n = ALLERGY_NOTICE;
  return (
    <>
      <PageHeader kicker={n.heading} title={n.priority} lede={n.instruction} />
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <section aria-labelledby="allergens-title">
            <h2 id="allergens-title" className="t-section">
              {n.listIntro}
            </h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ALLERGENS.map((a) => {
                const Icon = ICONS[a.icon];
                return (
                  <li
                    key={a.name}
                    className="flex items-center gap-4 rounded-2xl border border-gold/25 bg-ink px-5 py-4"
                  >
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-burgundy text-gold-soft ring-1 ring-gold/50">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <span className="font-display text-2xl">{a.name}</span>
                  </li>
                );
              })}
            </ul>

            <div
              role="note"
              className="mt-12 flex gap-4 rounded-3xl border-2 border-saffron/60 bg-maroon/60 p-6 sm:p-8"
            >
              <TriangleAlert aria-hidden="true" className="mt-1 size-7 shrink-0 text-saffron" />
              <div>
                <h2 className="font-display text-3xl text-gold-soft">Important:</h2>
                <p className="mt-2 text-lg text-cream">{n.important}</p>
              </div>
            </div>

            <p className="mt-10 max-w-[40rem] text-cream/70">
              We don’t publish dish-by-dish allergen information online. Ingredients and preparation can
              change, so please speak with your server, who can check with the kitchen before you order.
            </p>
            <p className="mt-6 font-display text-3xl italic text-gold-soft">{n.closing}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/menu">Back to the menu</Button>
            </div>
          </section>

          <aside aria-label="Printed allergy notice">
            <button
              type="button"
              className="group block w-full text-left"
              onClick={() => setViewer(NOTICE_PAGE)}
            >
              <span className="relative block overflow-hidden rounded-xl border border-gold/30">
                <img
                  src={MENU_PAGES[NOTICE_PAGE].src}
                  alt="The printed Naan Stop allergy notice, as it appears in the menu"
                  width="1103"
                  height="1426"
                  loading="lazy"
                  className="w-full"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-charcoal/85 px-3 py-1.5 text-sm">
                  <Maximize2 aria-hidden="true" className="size-4" /> View full screen
                </span>
              </span>
            </button>
          </aside>
        </div>
      </div>
      <MenuViewer pages={MENU_PAGES} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} />
    </>
  );
}
