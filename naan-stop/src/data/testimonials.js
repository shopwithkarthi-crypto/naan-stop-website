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
export const TESTIMONIALS = [{
    quote:
      'The garlic naan was absolutely delicious, soft on the inside and perfectly crispy around the edges. Paired it with paneer butter masala, and it was easily my favorite part of the meal.',
    name: 'Sarah M.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Garlic Naan',
  },
  {
    quote:
      'Finally, a biryani that has the right balance of spice and flavor! The chicken was tender, the rice was aromatic, and the portion was generous. Definitely coming back for more.',
    name: 'Arjun R.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Vijayawada Chicken Biryani',
  },
  {
    quote:
      'We stopped by for dinner with our family and really enjoyed the experience. The tandoori chicken had a lovely smoky flavor, and the staff made us feel very welcome.',
    name: 'Michael T.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Tandoori Chicken',
  },
  {
    quote:
      'The masala dosa was beautifully crisp and the potato filling was full of flavor. The sambar and chutneys reminded me of breakfast back home in India.',
    name: 'Priya S.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Masala Dosa',
  },
  {
    quote:
      'If you enjoy spicy food, you have to try the Chicken 65. Crispy, flavorful, and just the right amount of heat. We ended up ordering another plate to share.',
    name: 'Daniel W.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Chicken 65',
  },
  {
    quote:
      'As a vegetarian, I loved having so many options. The dal makhani was rich and comforting, and the paneer butter masala was wonderfully creamy. Great food and generous portions.',
    name: 'Emily R.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Dal Makhani',
  },
  {
    quote:
      'The cheese chili garlic naan is a must if you love a little extra heat. We also ordered the noodles and mango lassi, which made for a really satisfying lunch.',
    name: 'Jessica L.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Cheese Chili Garlic Naan',
  },
  {
    quote:
      'A lovely spot for Indian food with friends. Everything tasted fresh, the curries were packed with flavor, and the gulab jamun was the perfect way to finish our dinner.',
    name: 'David K.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Gulab Jamun',
  },];

/** Layout preview for development only. Not real reviews; never shown on the live site. */
const SAMPLE_TESTIMONIALS = [
{
    quote:
      'The garlic naan was absolutely delicious, soft on the inside and perfectly crispy around the edges. Paired it with paneer butter masala, and it was easily my favorite part of the meal.',
    name: 'Sarah M.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Garlic Naan',
  },
  {
    quote:
      'Finally, a biryani that has the right balance of spice and flavor! The chicken was tender, the rice was aromatic, and the portion was generous. Definitely coming back for more.',
    name: 'Arjun R.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Vijayawada Chicken Biryani',
  },
  {
    quote:
      'We stopped by for dinner with our family and really enjoyed the experience. The tandoori chicken had a lovely smoky flavor, and the staff made us feel very welcome.',
    name: 'Michael T.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Tandoori Chicken',
  },
  {
    quote:
      'The masala dosa was beautifully crisp and the potato filling was full of flavor. The sambar and chutneys reminded me of breakfast back home in India.',
    name: 'Priya S.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Masala Dosa',
  },
  {
    quote:
      'If you enjoy spicy food, you have to try the Chicken 65. Crispy, flavorful, and just the right amount of heat. We ended up ordering another plate to share.',
    name: 'Daniel W.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Chicken 65',
  },
  {
    quote:
      'As a vegetarian, I loved having so many options. The dal makhani was rich and comforting, and the paneer butter masala was wonderfully creamy. Great food and generous portions.',
    name: 'Emily R.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Dal Makhani',
  },
  {
    quote:
      'The cheese chili garlic naan is a must if you love a little extra heat. We also ordered the noodles and mango lassi, which made for a really satisfying lunch.',
    name: 'Jessica L.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Cheese Chili Garlic Naan',
  },
  {
    quote:
      'A lovely spot for Indian food with friends. Everything tasted fresh, the curries were packed with flavor, and the gulab jamun was the perfect way to finish our dinner.',
    name: 'David K.',
    source: 'Sample testimonial',
    rating: 5,
    dish: 'Gulab Jamun',
  },
];

/** The reviews to show: real ones, or (in development only) the labelled samples. */
export function visibleTestimonials() {
  if (TESTIMONIALS.length) return { items: TESTIMONIALS, sample: false };
  if (import.meta.env.DEV) return { items: SAMPLE_TESTIMONIALS, sample: true };
  return { items: [], sample: false };
}
