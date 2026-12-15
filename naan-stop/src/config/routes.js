/** Route table shared by the router, navigation, SEO tags and the sitemap. Plain JS (no JSX). */
export const ROUTES = [
  {
    path: '/',
    nav: 'Home',
    title: 'Naan Stop – Indian Cuisine in Tyler, Texas',
    description:
      'Naan Stop is an Indian restaurant in Tyler, Texas serving tandoor-baked naan, biryani, tandoori grills, curries and South Indian dosa, with catering for indoor and outdoor events.',
  },
  {
    path: '/our-story',
    nav: 'Our Story',
    title: 'Our Story – Naan Stop Indian Cuisine, Tyler, TX',
    description:
      'From the North Indian tandoor to Andhra spice and South Indian dosa: the regional Indian cooking behind Naan Stop in Tyler, Texas.',
  },
  {
    path: '/menu',
    nav: 'Menu',
    title: 'Menu – Naan Stop Indian Restaurant, Tyler, TX',
    description:
      'Browse the full Naan Stop menu: naan and roti, biryani, tandoori, curries, dosa, Indo-Chinese, desserts and drinks, with prices and spice levels.',
  },
  {
    path: '/signature-dishes',
    nav: 'Signature Dishes',
    title: 'Signature Dishes – Naan Stop, Tyler, TX',
    description:
      'Paneer butter masala, tandoori chicken, Chicken 65, masala dosa, Vijayawada chicken biryani, garlic naan and our dals.',
  },
  {
    path: '/catering',
    nav: 'Catering',
    title: 'Catering & Special Orders – Naan Stop, Tyler, TX',
    description:
      'Indian catering for indoor and outdoor events in Tyler, Texas: weddings, birthdays, office lunches, parties and festivals. Party trays, fresh naan and special orders from Naan Stop.',
  },
  {
    path: '/gallery',
    nav: 'Gallery',
    title: 'Gallery – Naan Stop Indian Cuisine',
    description:
      'Naan, tandoori, curries, biryani, South Indian dishes, appetizers, desserts and drinks at Naan Stop.',
  },
  {
    path: '/allergy-information',
    nav: 'Allergy Information',
    title: 'Allergy Information – Naan Stop',
    description:
      'Allergens handled in the Naan Stop kitchen and our cross-contact notice. Please tell your server about any allergy before ordering.',
  },
  {
    path: '/contact',
    nav: 'Contact & Visit',
    title: 'Contact & Visit Us – Naan Stop, Tyler, TX',
    description:
      'Find Naan Stop Indian Cuisine at 7205 S Broadway Ave #300, Tyler, TX 75703. Call or WhatsApp +1 (936) 202-0861.',
  },
  {
    path: '/photo-credits',
    nav: 'Photo credits',
    secondary: true,
    title: 'Photo Credits – Naan Stop',
    description:
      'Photographers and licences for the illustrative food photography used on the Naan Stop website.',
  },
];

/** Routes shown in the main navigation lists. */
export const NAV_ROUTES = ROUTES.filter((r) => !r.secondary);

export const routeFor = (path) => ROUTES.find((r) => r.path === path);
