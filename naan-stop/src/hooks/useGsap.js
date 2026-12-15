import { useLayoutEffect } from 'react';
import { gsap } from '../animations/gsap';

/**
 * Runs GSAP setup inside a gsap.context scoped to `scopeRef`, and reverts every
 * tween and ScrollTrigger it created when deps change or the component unmounts.
 */
export function useGsap(setup, scopeRef, deps = []) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const ctx = gsap.context(() => setup(scopeRef.current), scopeRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
