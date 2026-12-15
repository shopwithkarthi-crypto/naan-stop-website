import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useLenis';
import { MENU_PDF } from '../../data/menu';

const MIN = 1;
const MAX = 4;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Full-screen viewer for images of the printed menu.
 * Pinch, wheel, double-tap/double-click and buttons zoom; drag pans when zoomed;
 * arrow keys page, +/- zoom, Esc closes.
 */
export default function MenuViewer({ pages, index, onClose, onIndex, title = 'Printed menu' }) {
  const open = index !== null && index !== undefined;
  const ref = useRef(null);
  const stage = useRef(null);
  const [view, setView] = useState({ s: 1, x: 0, y: 0 });
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const lastTap = useRef(0);
  const [dragging, setDragging] = useState(false);

  useFocusTrap(ref, open, onClose);
  useScrollLock(open);

  const reset = useCallback(() => setView({ s: 1, x: 0, y: 0 }), []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => reset(), [index, reset]);

  const go = useCallback(
    (d) => onIndex((i) => (i + d + pages.length) % pages.length),
    [onIndex, pages.length],
  );

  const zoomAt = useCallback((nextScale, cx = 0, cy = 0) => {
    setView((v) => {
      const s = clamp(nextScale, MIN, MAX);
      if (s === 1) return { s: 1, x: 0, y: 0 };
      const k = s / v.s;
      return { s, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k };
    });
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === '+' || e.key === '=') zoomAt(view.s * 1.4);
      else if (e.key === '-') zoomAt(view.s / 1.4);
      else if (e.key === '0') reset();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go, zoomAt, reset, view.s]);

  const center = (e) => {
    const r = stage.current.getBoundingClientRect();
    return [e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)];
  };

  const onPointerDown = (e) => {
    stage.current.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setDragging(true);
    const pts = [...pointers.current.values()];
    if (pts.length === 2) {
      const [a, b] = pts;
      gesture.current = { type: 'pinch', dist: Math.hypot(a.x - b.x, a.y - b.y), start: view };
    } else if (pts.length === 1) {
      const now = Date.now();
      if (now - lastTap.current < 300) {
        const [cx, cy] = center(e);
        zoomAt(view.s > 1 ? 1 : 2.5, cx, cy);
        lastTap.current = 0;
        return;
      }
      lastTap.current = now;
      gesture.current = { type: 'pan', x: e.clientX, y: e.clientY, start: view };
    }
  };

  const onPointerMove = (e) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    if (g.type === 'pinch' && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      const s = clamp((g.start.s * d) / g.dist, MIN, MAX);
      setView(s === 1 ? { s: 1, x: 0, y: 0 } : { ...g.start, s });
    } else if (g.type === 'pan' && view.s > 1) {
      setView({ ...g.start, x: g.start.x + e.clientX - g.x, y: g.start.y + e.clientY - g.y });
    }
  };

  const onPointerUp = (e) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2 && gesture.current?.type === 'pinch') gesture.current = null;
    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
    }
  };

  const onWheel = (e) => {
    const [cx, cy] = center(e);
    zoomAt(view.s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), cx, cy);
  };

  const page = open ? pages[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${title}: ${page.label}`}
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between gap-3 border-b border-gold/20 px-4 py-3 sm:px-6">
            <p className="min-w-0 truncate text-sm text-cream/80">
              <span className="font-display text-lg text-gold-soft">{index + 1}</span> / {pages.length} ·{' '}
              {page.label}
            </p>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                className="viewer-btn"
                onClick={() => zoomAt(view.s / 1.4)}
                aria-label="Zoom out"
              >
                <ZoomOut aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                className="viewer-btn"
                onClick={() => zoomAt(view.s * 1.4)}
                aria-label="Zoom in"
              >
                <ZoomIn aria-hidden="true" className="size-5" />
              </button>
              <button
                type="button"
                className="viewer-btn hidden sm:inline-flex"
                onClick={reset}
                aria-label="Reset zoom"
              >
                <RotateCcw aria-hidden="true" className="size-5" />
              </button>
              <a href={MENU_PDF} download className="viewer-btn" aria-label="Download the full menu as PDF">
                <Download aria-hidden="true" className="size-5" />
              </a>
              <button
                type="button"
                className="viewer-btn"
                onClick={onClose}
                aria-label="Close viewer"
                data-autofocus
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={stage}
            className={`relative flex-1 touch-none select-none overflow-hidden ${view.s > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in'}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
          >
            <img
              key={page.src}
              src={page.src}
              alt={`${page.label} of the Naan Stop printed menu. The full menu is also available as text on this page.`}
              draggable="false"
              className="absolute left-1/2 top-1/2 max-h-[calc(100%-2rem)] max-w-[calc(100%-1rem)] rounded-md shadow-2xl"
              style={{
                transform: `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.s})`,
                transition: dragging ? 'none' : 'transform .25s ease-out',
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-gold/20 px-4 py-3 sm:px-6">
            <button type="button" className="viewer-btn !w-auto gap-2 px-4" onClick={() => go(-1)}>
              <ChevronLeft aria-hidden="true" className="size-5" /> Previous
            </button>
            <p className="hidden text-xs text-cream/55 sm:block">
              Pinch, scroll or double-tap to zoom · drag to move
            </p>
            <button type="button" className="viewer-btn !w-auto gap-2 px-4" onClick={() => go(1)}>
              Next <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
