import { useMemo, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import MasonryGallery from '../components/gallery/MasonryGallery';
import Lightbox from '../components/gallery/Lightbox';
import { GALLERY, GALLERY_CATEGORIES } from '../data/gallery';

export default function Gallery() {
  usePageMeta(routeFor('/gallery'));
  const [category, setCategory] = useState('all');
  const [index, setIndex] = useState(null);
  const items = useMemo(
    () => (category === 'all' ? GALLERY : GALLERY.filter((g) => g.category === category)),
    [category],
  );

  return (
    <>
      <PageHeader
        kicker="Gallery"
        title={['From our', 'kitchen']}
        lede="Breads, grills, curries, biryani, South Indian classics and sweets."
      />
      <div className="mx-auto max-w-[88rem] px-5 py-12 sm:px-8">
        <div
          role="group"
          aria-label="Filter photos"
          className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[{ id: 'all', name: 'All' }, ...GALLERY_CATEGORIES].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={category === c.id}
              onClick={() => setCategory(c.id)}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-sm transition-colors ${
                category === c.id
                  ? 'border-gold bg-gold text-charcoal'
                  : 'border-cream/25 text-cream/80 hover:border-gold/70'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <MasonryGallery key={category} items={items} onOpen={setIndex} />
        <p className="mt-10 text-sm text-cream/55">Photographs are illustrative; presentation may vary.</p>
      </div>
      <Lightbox items={items} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  );
}
