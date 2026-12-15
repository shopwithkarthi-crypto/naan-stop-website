/**
 * CATERING & SPECIAL ORDERS — shared by the homepage chapter and /catering.
 * Edit the wording here. Event types are examples of what we cater, not a limit.
 */
export const CATERING = {
  kicker: 'Catering & special orders',
  intro:
    'From family get-togethers to big celebrations, Naan Stop caters indoor and outdoor events and takes special orders, so you can share fresh naan, biryani and curries with everyone you’re hosting.',

  events: [
    {
      id: 'indoor',
      title: 'Indoor events',
      text: 'Banquet halls, offices, places of worship and your own home.',
      examples: [
        'Weddings & receptions',
        'Birthdays & anniversaries',
        'Office lunches & corporate meetings',
        'Poojas, baby showers & family functions',
        'House parties & holiday dinners',
      ],
    },
    {
      id: 'outdoor',
      title: 'Outdoor events',
      text: 'Backyards, parks and open-air venues.',
      examples: [
        'Backyard parties & cookouts',
        'Picnics & park gatherings',
        'Festivals & community events',
        'Graduation & open-house parties',
        'Game-day get-togethers',
      ],
    },
  ],

  specialOrders: [
    { title: 'Party trays', text: 'Biryani, curries, tandoori and appetizers from our menu, by the tray.' },
    { title: 'Fresh naan by the dozen', text: 'Plain, butter and garlic naan, baked in the tandoor.' },
    {
      title: 'Your spice level',
      text: 'Mild for the kids, hot for the spice lovers. Tell us how you like it.',
    },
    { title: 'Vegetarian spreads', text: 'Paneer, dal, dosa and vegetable dishes for vegetarian guests.' },
    { title: 'Sweets for celebrations', text: 'Gulab jamun, rasmalai and desserts to finish the feast.' },
  ],

  steps: [
    {
      title: 'Tell us about your event',
      text: 'Your date, number of guests, indoor or outdoor venue, and any dietary needs or allergies.',
    },
    {
      title: 'Choose your menu',
      text: 'Pick favourites from our menu. We’ll help you balance vegetarian and non-vegetarian dishes and spice levels.',
    },
    {
      title: 'We cook it fresh',
      text: 'Everything is prepared in our kitchen for your day, made the same way we cook it for the restaurant.',
    },
  ],

  notice:
    'Please contact us as early as you can. Larger orders and event dates book up, and we need time to prepare.',

  whatsappMessage: 'Hi Naan Stop! I’d like to ask about catering / a special order.',
};
