/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../animations/gsap';
import { useReducedMotion } from './useMediaQuery';

const LenisContext = createContext(null);

/**
 * Smooth wheel scrolling on desktop. Touch devices keep native scrolling
 * (Lenis' syncTouch is off), and reduced-motion users get no smoothing at all.
 */
export function SmoothScrollProvider({ children }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (reduced) return undefined;
    const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: -96 } });
    instance.on('scroll', ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export const useLenis = () => useContext(LenisContext);

/** Pause smooth scrolling while a modal or drawer is open. */
export function useScrollLock(active) {
  const lenis = useLenis();
  useEffect(() => {
    if (!active) return undefined;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [active, lenis]);
}
