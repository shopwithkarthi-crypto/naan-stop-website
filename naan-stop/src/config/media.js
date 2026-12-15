/**
 * CINEMATIC MEDIA REGISTRY
 *
 * Each scene matches docs/cinematic-shotlist.md. Until a generated video is
 * approved, `video` stays null and the site shows the high-resolution `photo`
 * (src/data/photos.js) with a slow CSS camera drift instead. `poster` is the
 * older low-resolution fallback.
 *
 * To add a video: run `npm run videos` (see README → Media replacement), then set
 *   video: {
 *     webm: '/assets/videos/scene-01-grand-opening.webm',
 *     mp4: '/assets/videos/scene-01-grand-opening.mp4',
 *     portraitMp4: '/assets/videos/scene-01-grand-opening-portrait.mp4', // optional
 *   }
 *   poster: '/assets/posters/scene-01-grand-opening.webp'
 */
const poster = (key) => `/assets/images/${key}-poster.webp`;

export const SCENES = {
  /**
   * Home hero, full-bleed: bread cooking over glowing charcoal (1920×1080 plus a
   * 1080×1920 crop for phones, 8.8 s seamless loop). Stock footage, see
   * docs/media-credits.md. The poster frame doubles as the hero image for reduced
   * motion, Save-Data and slow connections.
   */
  grandOpening: {
    id: 'scene-01-grand-opening',
    title: 'Bread over the coals',
    video: {
      webm: '/assets/videos/scene-01-grand-opening.webm',
      mp4: '/assets/videos/scene-01-grand-opening.mp4',
      portraitMp4: '/assets/videos/scene-01-grand-opening-portrait.mp4',
    },
    poster: '/assets/posters/scene-01-grand-opening.webp',
    photo: null,
    alt: 'Flames rising from glowing charcoal as fresh bread cooks and puffs over the fire',
  },
  artOfNaan: {
    id: 'scene-02-art-of-naan',
    title: 'The art of naan',
    video: null,
    poster: poster('tandoor-naan'),
    photo: 'tandoor-coals',
    alt: 'Naan baking on the wall of a tandoor above glowing charcoal',
  },
  magicOfSpices: {
    id: 'scene-03-magic-of-spices',
    title: 'The magic of spices',
    video: null,
    poster: poster('spices'),
    photo: 'spice-dabba',
    alt: 'A masala dabba of ground spices',
  },
  signatureCurries: {
    id: 'scene-04-signature-curries',
    title: 'Signature curries',
    video: null,
    poster: poster('paneer-curry'),
    photo: 'paneer-handi',
    alt: 'Paneer curry in a hammered steel handi',
  },
  biryani: {
    id: 'scene-05-biryani',
    title: 'Biryani experience',
    video: null,
    poster: '/assets/images/biryani-copper-420.webp',
    photo: 'biryani',
    alt: 'Close-up of biryani rice',
  },
  tandooriGrill: {
    id: 'scene-06-tandoori-grill',
    title: 'Tandoori grill',
    video: null,
    poster: poster('chicken-tikka'),
    photo: 'tandoori-chicken',
    alt: 'Charred tandoori chicken on a sizzling platter',
  },
  southIndian: {
    id: 'scene-07-south-indian',
    title: 'South Indian flavors',
    video: null,
    poster: poster('masala-dosa-thali'),
    photo: 'masala-dosa',
    alt: 'Masala dosa with sambar and coconut chutney',
  },
  grandFinale: {
    id: 'scene-08-grand-finale',
    title: 'The grand finale',
    video: null,
    poster: poster('paneer-curry'),
    photo: 'festive-sweets',
    alt: 'Gulab jamun and milk cake with lit diyas and marigold petals',
  },
};
