import { useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { X, Phone, MapPin } from 'lucide-react';
import { NAV_ROUTES } from '../../config/routes';
import { RESTAURANT, contactActions } from '../../data/restaurant';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useScrollLock } from '../../hooks/useLenis';
import LotusRule from '../common/LotusRule';
import SocialLinks from '../common/SocialLinks';
import { WhatsAppIcon } from '../common/BrandIcons';

export default function MobileDrawer({ open, onClose }) {
  const ref = useRef(null);
  useFocusTrap(ref, open, onClose);
  useScrollLock(open);
  const actions = contactActions();

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[60] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            className="absolute inset-0 bg-charcoal/70"
            onClick={onClose}
          />
          <m.div
            ref={ref}
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="grain absolute inset-y-0 right-0 flex w-[min(24rem,100%)] flex-col overflow-y-auto bg-maroon px-7 pb-10 pt-6"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: [0.16, 1, 0.3, 1], duration: 0.55 }}
            data-lenis-prevent
          >
            <div className="flex items-center justify-between">
              <p className="t-kicker">{RESTAURANT.tagline}</p>
              <button
                type="button"
                onClick={onClose}
                data-autofocus
                className="inline-flex size-11 items-center justify-center rounded-full border border-cream/30"
                aria-label="Close menu"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-10">
              <ul className="space-y-1">
                {NAV_ROUTES.map((r, i) => (
                  <m.li
                    key={r.path}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.045, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <NavLink
                      to={r.path}
                      end
                      className="block py-2 font-display text-[2.1rem] leading-tight text-cream aria-[current=page]:italic aria-[current=page]:text-gold-soft"
                    >
                      {r.nav}
                    </NavLink>
                  </m.li>
                ))}
              </ul>
            </nav>
            <LotusRule className="my-8" />
            <div className="mt-auto space-y-3">
              {actions.call && (
                <a href={actions.call.href} className="btn btn-ghost w-full">
                  <Phone aria-hidden="true" className="size-4" /> {actions.call.label}
                </a>
              )}
              {actions.whatsapp && (
                <a
                  href={actions.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  <WhatsAppIcon className="size-4" /> {actions.whatsapp.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {actions.directions && (
                <a
                  href={actions.directions.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  <MapPin aria-hidden="true" className="size-4" /> {actions.directions.label}
                </a>
              )}
              <NavLink to="/menu" className="btn btn-gold w-full">
                Explore our menu
              </NavLink>
              <SocialLinks className="justify-center pt-3" />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
