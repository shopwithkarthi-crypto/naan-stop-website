/**
 * RESTAURANT INFORMATION — edit this file to publish contact details.
 *
 * Only enter details the restaurant has verified. Any field left as null (or an
 * empty array) is hidden on the live site, together with the button that uses it
 * (click-to-call, directions, order online, reserve a table, social links).
 */
export const RESTAURANT = {
  name: 'Naan Stop',
  subtitle: 'Indian Cuisine',
  tagline: 'A Journey of Indian Flavors',
  secondaryTagline: 'Freshly Made • Always Delicious',
  city: 'Tyler',
  region: 'Texas',
  regionCode: 'TX',
  country: 'US',

  /** e.g. { street: '123 Example St', locality: 'Tyler', region: 'TX', postalCode: '75703' } */
  address: { street: '7205 S Broadway Ave #300', locality: 'Tyler', region: 'TX', postalCode: '75703' },
  /** Display format, e.g. '+1 (936) 202-0861' */
  phone: '+1 (936) 202-0861',
  /** WhatsApp number (display format). Turns on the floating WhatsApp button. */
  whatsapp: '+1 (936) 202-0861',
  email: null,

  /**
   * Opening hours. Example:
   * [{ days: 'Monday – Thursday', opens: '11:00', closes: '21:30', schemaDays: ['Monday','Tuesday','Wednesday','Thursday'] }]
   * Times are 24-hour HH:MM; they are shown in 12-hour format on the site.
   */
  hours: [],

  /** Link that opens Google Maps directions, e.g. https://maps.google.com/?q=... */
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=7205+S+Broadway+Ave+%23300%2C+Tyler%2C+TX+75703',
  /** Google Maps iframe src (https://www.google.com/maps/embed?pb=... or ...maps?q=...&output=embed) */
  mapEmbedUrl: 'https://www.google.com/maps?q=7205+S+Broadway+Ave+%23300,+Tyler,+TX+75703&output=embed',

  /**
   * Social profiles. `network` picks the icon (instagram, facebook).
   * Facebook: only the page name ("Naanstop India Cuisine") was supplied, so this
   * link opens a Facebook search for it. Replace it with the page's own address
   * (https://www.facebook.com/<page>) when known; search links are left out of
   * the structured data.
   */
  social: [
    {
      network: 'instagram',
      label: 'Instagram',
      handle: '@naanstopindiancuisine2026',
      url: 'https://www.instagram.com/naanstopindiancuisine2026/',
    },
    {
      network: 'facebook',
      label: 'Facebook',
      handle: 'Naanstop India Cuisine',
      url: 'https://www.facebook.com/search/top?q=Naanstop%20India%20Cuisine',
    },
  ],

  /** e.g. { provider: 'Toast', url: 'https://...' } */
  orderOnline: null,
  /** e.g. { provider: 'OpenTable', url: 'https://...' } */
  reservations: null,
  /**
   * Where guests can read and leave reviews, e.g. the Google Business Profile
   * review link (Google Business Profile → "Ask for reviews" → copy link).
   * Shown under the testimonials; null hides the link.
   */
  reviewsUrl: null,
};

const digits = (s) => (s ? s.replace(/[^\d+]/g, '') : '');

/** Opens a WhatsApp chat with the restaurant, optionally with a pre-filled message. */
export const whatsappHref = (message) => {
  const n = digits(RESTAURANT.whatsapp).replace('+', '');
  if (!n) return null;
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
};

export const contactActions = () => {
  const r = RESTAURANT;
  return {
    call: r.phone ? { href: `tel:${digits(r.phone)}`, label: `Call ${r.phone}` } : null,
    whatsapp: r.whatsapp
      ? { href: whatsappHref('Hi Naan Stop! I have a question.'), label: 'WhatsApp us' }
      : null,
    directions: r.mapsUrl ? { href: r.mapsUrl, label: 'Get directions' } : null,
    order: r.orderOnline?.url
      ? { href: r.orderOnline.url, label: 'Order online', provider: r.orderOnline.provider }
      : null,
    reserve: r.reservations?.url
      ? { href: r.reservations.url, label: 'Reserve a table', provider: r.reservations.provider }
      : null,
    email: r.email ? { href: `mailto:${r.email}`, label: r.email } : null,
  };
};

export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hour = h % 12 || 12;
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`;
};

export const formatAddress = (a) =>
  a
    ? [a.street, [a.locality, a.region].filter(Boolean).join(', '), a.postalCode].filter(Boolean).join(' · ')
    : null;
