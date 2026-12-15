import { useLocation } from 'react-router-dom';
import { WhatsAppIcon } from '../common/BrandIcons';
import { contactActions } from '../../data/restaurant';

/**
 * Floating "chat on WhatsApp" button, shown on every page once `whatsapp` is set
 * in data/restaurant.js. On phones it sits above the sticky action bar
 * (which is hidden on /menu).
 */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  const wa = contactActions().whatsapp;
  if (!wa) return null;
  const aboveActionBar = pathname !== '/menu';
  return (
    <a
      href={wa.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Naan Stop on WhatsApp (opens in a new tab)"
      className={`group fixed right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.6)] ring-1 ring-white/25 transition-transform duration-300 ease-[var(--ease-cinema)] hover:scale-105 focus-visible:scale-105 sm:right-6 md:bottom-8 md:right-8 ${
        aboveActionBar
          ? 'bottom-[calc(5.25rem+env(safe-area-inset-bottom))]'
          : 'bottom-[max(1.25rem,env(safe-area-inset-bottom))]'
      }`}
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-[0.95rem] font-medium transition-[max-width,padding] duration-500 ease-[var(--ease-cinema)] group-hover:max-w-[10rem] group-hover:pr-1.5 group-focus-visible:max-w-[10rem] group-focus-visible:pr-1.5 md:inline">
        Chat with us
      </span>
    </a>
  );
}
