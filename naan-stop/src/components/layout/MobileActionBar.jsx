import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, UtensilsCrossed } from 'lucide-react';
import { contactActions } from '../../data/restaurant';

/** Sticky bottom actions on phones: Explore menu, plus call / directions once configured. */
export default function MobileActionBar() {
  const { pathname } = useLocation();
  const a = contactActions();
  if (pathname === '/menu') return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-charcoal/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
      <div className="flex gap-2">
        <Link to="/menu" className="btn btn-gold flex-1 !min-h-11 !py-2">
          <UtensilsCrossed aria-hidden="true" className="size-4" /> Explore menu
        </Link>
        {a.call && (
          <a href={a.call.href} className="btn btn-ghost !min-h-11 !px-4 !py-2" aria-label={a.call.label}>
            <Phone aria-hidden="true" className="size-4" />
          </a>
        )}
        {a.directions && (
          <a
            href={a.directions.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost !min-h-11 !px-4 !py-2"
            aria-label="Get directions (opens in a new tab)"
          >
            <MapPin aria-hidden="true" className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}
