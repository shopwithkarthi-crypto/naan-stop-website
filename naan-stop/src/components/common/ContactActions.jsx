import { Phone, MapPin, ShoppingBag, CalendarCheck, Mail } from 'lucide-react';
import Button from './Button';
import { WhatsAppIcon } from './BrandIcons';
import { contactActions } from '../../data/restaurant';

const ICONS = {
  call: Phone,
  whatsapp: WhatsAppIcon,
  directions: MapPin,
  order: ShoppingBag,
  reserve: CalendarCheck,
  email: Mail,
};

/**
 * Renders only the contact actions configured in data/restaurant.js.
 * Returns `fallback` when nothing is configured yet.
 */
export default function ContactActions({
  include = ['reserve', 'order', 'call', 'directions'],
  fallback = null,
  className = '',
}) {
  const all = contactActions();
  const list = include.map((k) => [k, all[k]]).filter(([, v]) => v);
  if (!list.length) return fallback;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {list.map(([key, a], i) => {
        const Icon = ICONS[key];
        return (
          <Button key={key} href={a.href} variant={i === 0 ? 'gold' : 'ghost'}>
            <Icon aria-hidden="true" className="size-4" />
            {a.label}
            {a.provider && <span className="sr-only"> via {a.provider}</span>}
          </Button>
        );
      })}
    </div>
  );
}
