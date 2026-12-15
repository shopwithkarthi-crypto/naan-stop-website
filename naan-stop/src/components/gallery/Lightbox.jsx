import { useEffect, useRef } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { IMAGES } from '../../data/menu';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useLenis';

export default function Lightbox({ items, index, onIndex, onClose }) {
  const open = index !== null;
  const ref = useRef(null);
  const touch = useRef(null);
  useFocusTrap(ref, open, onClose);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') onIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, items.length, onIndex]);

  const item = open ? items[index] : null;
  const meta = item ? IMAGES[item.image] : null;
  const largest = meta ? meta.w[meta.w.length - 1] : 0;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index + 1} of ${items.length}: ${item.caption}`}
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          data-lenis-prevent
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) onIndex((i) => (i + (dx < 0 ? 1 : -1) + items.length) % items.length);
            touch.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm text-cream/70">
              {index + 1} / {items.length}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="viewer-btn"
              aria-label="Close photo"
              data-autofocus
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 sm:px-20">
            <AnimatePresence mode="wait">
              <m.figure
                key={item.image}
                className="flex max-h-full flex-col items-center"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={`/assets/images/${item.image}-${largest}.webp`}
                  alt={meta.alt}
                  className="max-h-[72svh] w-auto max-w-full rounded-xl object-contain"
                />
                <figcaption className="mt-4 font-display text-2xl italic text-gold-soft">
                  {item.caption}
                </figcaption>
              </m.figure>
            </AnimatePresence>
            <button
              type="button"
              className="viewer-btn absolute left-3 top-1/2 -translate-y-1/2 bg-charcoal/70 sm:left-6"
              onClick={() => onIndex((i) => (i - 1 + items.length) % items.length)}
              aria-label="Previous photo"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              className="viewer-btn absolute right-3 top-1/2 -translate-y-1/2 bg-charcoal/70 sm:right-6"
              onClick={() => onIndex((i) => (i + 1) % items.length)}
              aria-label="Next photo"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <p className="px-4 pb-5 text-center text-xs text-cream/60">
            Photographs are illustrative; presentation may vary.
          </p>
        </m.div>
      )}
    </AnimatePresence>
  );
}
