export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://naan-stop.vercel.app').replace(/\/$/, '');
export const OG_IMAGE = '/assets/og-image.jpg';
export const LOGO = {
  png: '/assets/logos/naan-stop-logo.png',
  w640: '/assets/logos/naan-stop-logo-640.webp',
  w320: '/assets/logos/naan-stop-logo-320.webp',
  emblem: '/assets/logos/naan-stop-emblem.webp',
  // Round emblem cut out on transparency, centred in a 640 × 640 square (scripts/emblem-cutout.mjs).
  emblemRound: '/assets/logos/naan-stop-emblem-round.webp',
  alt: 'Naan Stop – Indian Cuisine',
};
