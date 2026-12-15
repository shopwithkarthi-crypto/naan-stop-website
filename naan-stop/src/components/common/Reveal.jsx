import { useRef } from 'react';
import { gsap } from '../../animations/gsap';
import { useGsap } from '../../hooks/useGsap';
import { useReducedMotion } from '../../hooks/useMediaQuery';

/**
 * Scroll-triggered text reveal: each direct child with [data-line] rises out of
 * a mask. Content is fully visible without JS or with reduced motion.
 */
export default function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  stagger = 0.09,
  start = 'top 82%',
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useGsap(
    (root) => {
      if (reduced) return;
      const lines = root.querySelectorAll('[data-line]');
      if (!lines.length) return;
      gsap.from(lines, {
        yPercent: 110,
        opacity: 0,
        stagger,
        duration: 1.2,
        scrollTrigger: { trigger: root, start, once: true },
      });
    },
    ref,
    [reduced],
  );
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** One masked line for <Reveal>. */
export function Line({ children, className = '' }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <span data-line className="block will-change-transform">
        {children}
      </span>
    </span>
  );
}
