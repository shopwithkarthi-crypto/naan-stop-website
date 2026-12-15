import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Logo from '../common/Logo';
import Button from '../common/Button';
import MobileDrawer from './MobileDrawer';
import { ROUTES } from '../../config/routes';
import { contactActions } from '../../data/restaurant';

const PRIMARY = ['/our-story', '/menu', '/signature-dishes', '/catering', '/gallery', '/contact'];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const actions = contactActions();
  const cta = actions.reserve || actions.order;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? 'bg-charcoal/92 shadow-[0_1px_0_rgba(212,160,57,.25)] backdrop-blur-md'
            : 'bg-gradient-to-b from-charcoal/70 to-transparent'
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-[var(--nav-h)] max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8"
        >
          <div className="self-start">
            <Logo size="sm" />
          </div>
          <ul className="hidden items-center gap-7 text-[0.95rem] lg:flex">
            {PRIMARY.map((path) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className="link-gold text-cream/85 hover:text-cream aria-[current=page]:text-gold-soft"
                >
                  {ROUTES.find((r) => r.path === path).nav}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            {cta ? (
              <Button href={cta.href} className="hidden !min-h-10 !px-5 !py-2 sm:inline-flex">
                {cta.label}
              </Button>
            ) : (
              <Button to="/menu" className="hidden !min-h-10 !px-5 !py-2 sm:inline-flex" magnetic={false}>
                View menu
              </Button>
            )}
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-cream/30 text-cream lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen(true)}
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </nav>
      </header>
      <MobileDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
