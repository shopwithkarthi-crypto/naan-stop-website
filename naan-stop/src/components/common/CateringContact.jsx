import { Phone } from 'lucide-react';
import Button from './Button';
import { WhatsAppIcon } from './BrandIcons';
import { CATERING } from '../../data/catering';
import { contactActions, whatsappHref } from '../../data/restaurant';

/** "Call" + "WhatsApp" buttons for catering enquiries (only those configured). */
export default function CateringContact({ className = '', children }) {
  const { call } = contactActions();
  const wa = whatsappHref(CATERING.whatsappMessage);
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {call && (
        <Button href={call.href}>
          <Phone aria-hidden="true" className="size-4" />
          {call.label}
        </Button>
      )}
      {wa && (
        <Button href={wa} variant="ghost">
          <WhatsAppIcon className="size-4" />
          WhatsApp us
        </Button>
      )}
      {children}
    </div>
  );
}
