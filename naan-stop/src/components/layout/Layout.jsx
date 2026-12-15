import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { m } from 'motion/react';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';
import MobileActionBar from './MobileActionBar';
import WhatsAppButton from './WhatsAppButton';
import { useLenis } from '../../hooks/useLenis';
import { ScrollTrigger } from '../../animations/gsap';
import { useReducedMotion } from '../../hooks/useMediaQuery';

function PageFallback() {
  return <div className="min-h-[100svh] bg-charcoal" aria-busy="true" />;
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();
  const main = useRef(null);
  const reduced = useReducedMotion();
  const first = useRef(true);

  // Reset scroll and move focus to the new page for keyboard and screen-reader users.
  useEffect(() => {
    if (hash) return;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.focus({ preventScroll: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, hash, lenis]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded bg-gold px-4 py-2 text-charcoal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <m.main
        id="main"
        ref={main}
        tabIndex={-1}
        key={pathname}
        className="outline-none"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </m.main>
      <Footer />
      <MobileActionBar />
      <WhatsAppButton />
    </>
  );
}
