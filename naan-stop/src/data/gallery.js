/** Editorial gallery. `image` keys refer to IMAGES in ./menu.js. `span` hints the masonry shape. */
export const GALLERY_CATEGORIES = [
  { id: 'breads', name: 'Naan and breads' },
  { id: 'tandoori', name: 'Tandoori specialties' },
  { id: 'curries', name: 'Curries' },
  { id: 'biryani', name: 'Biryani' },
  { id: 'south-indian', name: 'South Indian dishes' },
  { id: 'appetizers', name: 'Appetizers' },
  { id: 'desserts-drinks', name: 'Desserts and drinks' },
];

export const GALLERY = [
  {
    image: 'tandoor-naan',
    category: 'breads',
    caption: 'Naan from the tandoor, with tandoori chicken and saag',
  },
  { image: 'garlic-naan', category: 'breads', caption: 'Garlic naan' },
  { image: 'tandoori-chicken', category: 'tandoori', caption: 'Tandoori chicken' },
  { image: 'chicken-tikka', category: 'tandoori', caption: 'Chicken tikka over charcoal' },
  { image: 'paneer-tikka', category: 'tandoori', caption: 'Paneer tikka kebab' },
  { image: 'paneer-curry', category: 'curries', caption: 'Paneer curry' },
  { image: 'paneer-butter-masala', category: 'curries', caption: 'Paneer butter masala' },
  { image: 'kadai-paneer', category: 'curries', caption: 'Kadai paneer' },
  { image: 'saag-paneer', category: 'curries', caption: 'Saag paneer' },
  { image: 'chicken-curry', category: 'curries', caption: 'Chicken curry' },
  { image: 'curry-sampler', category: 'curries', caption: 'A trio of curries' },
  { image: 'chicken-dum-biryani', category: 'biryani', caption: 'Chicken dum biryani' },
  { image: 'biryani-copper', category: 'biryani', caption: 'Biryani in a copper handi' },
  { image: 'masala-dosa-thali', category: 'south-indian', caption: 'Masala dosa with sambar and chutneys' },
  { image: 'idly-vada', category: 'south-indian', caption: 'Idly and vada' },
  { image: 'masala-dosa', category: 'south-indian', caption: 'Masala dosa' },
  { image: 'chicken-65', category: 'appetizers', caption: 'Chicken 65' },
  { image: 'chili-chicken', category: 'appetizers', caption: 'Chili chicken' },
  { image: 'veg-samosa', category: 'appetizers', caption: 'Veg samosa' },
  { image: 'gulab-jamun-rasmalai', category: 'desserts-drinks', caption: 'Gulab jamun and rasmalai' },
  { image: 'mango-lassi', category: 'desserts-drinks', caption: 'Mango lassi' },
  { image: 'ice-cream', category: 'desserts-drinks', caption: 'Ice cream' },
];
