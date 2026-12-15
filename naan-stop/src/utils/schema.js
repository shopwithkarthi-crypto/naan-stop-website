import { SITE_URL, LOGO, OG_IMAGE } from '../config/site';
import { RESTAURANT } from '../data/restaurant';
import { ALL_DISHES, MENU_CATEGORIES } from '../data/menu';

const price = (p) => (p && /^\$\d+(\.\d+)?$/.test(p) ? p.slice(1) : null);

/** Lowest–highest printed price on the approved menu. */
function priceRange() {
  const all = ALL_DISHES.flatMap((d) => (d.price ? d.price.match(/\d+\.\d{2}/g) : [])).map(Number);
  return `${Math.min(...all).toFixed(2)} – ${Math.max(...all).toFixed(2)}`;
}

/**
 * Restaurant JSON-LD. Only verified facts are included: no ratings, reviews,
 * hours, phone or street address until they are entered in data/restaurant.js.
 */
export function restaurantSchema() {
  const r = RESTAURANT;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}/#restaurant`,
    name: `${r.name} – ${r.subtitle}`,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}${OG_IMAGE}`],
    logo: `${SITE_URL}${LOGO.png}`,
    servesCuisine: ['Indian', 'South Indian', 'North Indian', 'Indo-Chinese'],
    priceRange: priceRange(),
    hasMenu: `${SITE_URL}/menu`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: r.address?.locality || r.city,
      addressRegion: r.address?.region || r.regionCode,
      addressCountry: r.country,
      ...(r.address?.street ? { streetAddress: r.address.street } : {}),
      ...(r.address?.postalCode ? { postalCode: r.address.postalCode } : {}),
    },
  };
  if (r.phone) schema.telephone = r.phone;
  if (r.email) schema.email = r.email;
  if (r.mapsUrl) schema.hasMap = r.mapsUrl;
  // Only real profile pages belong in sameAs, not search links.
  const profiles = r.social.map((s) => s.url).filter((u) => !/\/search\b/.test(u));
  if (profiles.length) schema.sameAs = profiles;
  if (r.reservations?.url) schema.acceptsReservations = r.reservations.url;
  if (r.hours.length)
    schema.openingHoursSpecification = r.hours
      .filter((h) => h.schemaDays?.length)
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.schemaDays,
        opens: h.opens,
        closes: h.closes,
      }));
  return schema;
}

/** schema.org Menu with sections and items. Multi-price items keep their printed text as description. */
export function menuSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: 'Naan Stop Menu',
    inLanguage: 'en-US',
    hasMenuSection: MENU_CATEGORIES.filter((c) => !c.styleList).map((c) => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: c.items.map((d) => {
        const single = price(d.price);
        return {
          '@type': 'MenuItem',
          name: c.id === 'non-vegetarian-curries' ? `${d.name} curry` : d.name,
          ...(d.description ? { description: d.description } : {}),
          ...(single
            ? { offers: { '@type': 'Offer', price: single, priceCurrency: 'USD' } }
            : d.price
              ? { description: [d.description, `Prices: ${d.price}`].filter(Boolean).join(' ') }
              : {}),
          ...(d.diet === 'veg' ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
        };
      }),
    })),
  };
}
