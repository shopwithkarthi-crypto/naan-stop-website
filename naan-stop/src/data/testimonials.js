/**
 * CUSTOMER TESTIMONIALS — real guest reviews only.
 *
 * Add reviews Naan Stop has actually received (Google, Yelp, Facebook, comment
 * cards, messages) and that the guest is happy to see quoted. Copy their words
 * exactly; you may shorten with "…" but never reword. Use the name they posted
 * under (first name and last initial is fine).
 *
 *   {
 *     quote: 'Exactly what the guest wrote…',
 *     name: 'First name L.',
 *     source: 'Google review',   // where it was posted
 *     rating: 5,                 // 1–5 stars, optional
 *     dish: 'Garlic Naan',       // optional: what they ordered
 *   }
 *
 * While TESTIMONIALS is empty, the home page testimonials section is hidden on the
 * live site. In development (`npm run dev`) the SAMPLE_TESTIMONIALS below are
 * shown instead, each labelled "Sample", so the layout can be reviewed. Samples
 * are never included in a production build: made-up reviews would mislead guests.
 */
export const TESTIMONIALS = [];

/** Layout preview for development only. Not real reviews; never shown on the live site. */
const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'Sample review: the garlic naan came to the table still blistered from the tandoor, and the biryani had real heat. A guest’s own words go here.',
    name: 'Guest name',
    source: 'Google review',
    rating: 5,
    dish: 'Garlic Naan',
  },
  {
    quote:
      'Sample review: a short quote about the food, the welcome or the value. Paste the guest’s words exactly as they wrote them.',
    name: 'Guest name',
    source: 'Facebook',
    rating: 5,
    dish: 'Vijayawada Chicken Biryani',
  },
  {
    quote:
      'Sample review: a quote from a catering customer, for example about an office lunch or a family celebration.',
    name: 'Guest name',
    source: 'Catering customer',
    rating: 5,
    dish: 'Catering',
  },
];

/** The reviews to show: real ones, or (in development only) the labelled samples. */
export function visibleTestimonials() {
  if (TESTIMONIALS.length) return { items: TESTIMONIALS, sample: false };
  if (import.meta.env.DEV) return { items: SAMPLE_TESTIMONIALS, sample: true };
  return { items: [], sample: false };
}
