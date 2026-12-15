import { Download, Maximize2 } from 'lucide-react';
import { MENU_PAGES, MENU_PDF } from '../../data/menu';

/** Thumbnails of the approved printed menu, opening the full-screen viewer. */
export default function PrintedMenu({ onOpen }) {
  return (
    <section
      id="printed-menu"
      aria-labelledby="printed-title"
      className="scroll-mt-[calc(var(--nav-h)+4.25rem)] py-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="printed-title" className="t-section">
            The printed menu
          </h2>
          <p className="mt-3 max-w-[36rem] text-cream/70">
            The same menu you’ll find at the table: front cover, five menu pages and the allergy notice.
          </p>
        </div>
        <a href={MENU_PDF} download className="btn btn-gold">
          <Download aria-hidden="true" className="size-4" /> Download menu (PDF)
        </a>
      </div>
      <ul className="no-scrollbar -mx-5 mt-10 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-7">
        {MENU_PAGES.map((p, i) => (
          <li key={p.src} className="w-40 shrink-0 snap-start sm:w-auto">
            <button
              type="button"
              onClick={() => onOpen(i)}
              className="group block w-full text-left"
              aria-label={`Open ${p.label} full screen`}
            >
              <span className="relative block overflow-hidden rounded-lg border border-gold/25">
                <img
                  src={p.thumb}
                  alt=""
                  width="420"
                  height="543"
                  loading="lazy"
                  className="aspect-[1103/1426] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 opacity-0 transition group-hover:bg-charcoal/40 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 aria-hidden="true" className="size-6 text-cream" />
                </span>
              </span>
              <span className="mt-2 block text-sm text-cream/70">{p.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
