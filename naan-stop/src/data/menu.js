/**
 * NAAN STOP — DIGITAL MENU (single source of truth for the website)
 *
 * Transcribed verbatim from the finalized seven-page menu
 * ("Naan_Stop_Consistent_Menu_7_Pages", front cover + pages 1–5 + allergy notice).
 * Do NOT "fix" spelling or prices here without the restaurant's written approval.
 * Items needing owner verification are listed in docs/menu-verification.md.
 *
 * Field reference
 *   name         Dish name exactly as printed.
 *   description  Description exactly as printed (null when the menu has none).
 *   price        Price string exactly as printed, USD (null when the menu shows none).
 *   spice        Number of chili icons printed next to the dish: 0–3
 *                (1 = Mild, 2 = Medium, 3 = Spicy, per the menu legend).
 *   chefSpecial  Printed "Chef's Special" badge.
 *   mustTry      Printed "Must Try" badge.
 *   diet         'veg' | 'nonveg' | null
 *                Taken from the printed section heading (Vegetarian / Non-Vegetarian).
 *                In sections the menu does not mark, it is taken from an explicit
 *                ingredient in the dish name (chicken, lamb, goat, shrimp, fish, egg
 *                => nonveg; "Veg" or paneer => veg). Otherwise null = not stated:
 *                such dishes never appear under the Vegetarian filter.
 *   image        Key into IMAGES below (optional). Photos are illustrative.
 */

/** Photographs available in /public/assets/images (see scripts/prepare-assets.mjs). */
export const IMAGES = {
  'paneer-curry': { w: [640, 1280], alt: 'Paneer curry in a copper kadai' },
  'tandoor-naan': { w: [640, 1280], alt: 'Tandoori chicken on a banana leaf with naan and saag' },
  'masala-dosa-thali': { w: [640, 1280], alt: 'Masala dosa served with sambar and chutneys' },
  'chicken-dum-biryani': { w: [640, 1280], alt: 'Chicken dum biryani with a bone-in chicken leg' },
  'chicken-tenders': { w: [640, 1280], alt: 'Crispy chicken tenders dipped in a creamy sauce' },
  'paneer-tikka': { w: [640, 1280], alt: 'Grilled paneer tikka with peppers and onion' },
  'chili-chicken': { w: [640, 1280], alt: 'Chili chicken tossed with peppers and onion' },
  'hakka-noodles': { w: [640, 1280], alt: 'Stir-fried Hakka-style noodles' },
  'tomato-soup': { w: [528], alt: 'Tomato soup garnished with herbs and seeds' },
  'veg-samosa': { w: [528], alt: 'Vegetable samosas with tamarind and mint chutneys' },
  'tandoori-chicken': { w: [525], alt: 'Charred tandoori chicken' },
  'chicken-tikka': { w: [527], alt: 'Chicken tikka kebabs grilling over charcoal' },
  'masala-dosa': { w: [528], alt: 'Masala dosa with sambar and chutneys' },
  'idly-vada': { w: [528], alt: 'Idly and vada with sambar and chutneys' },
  'chicken-curry': { w: [472], alt: 'Chicken curry garnished with coriander and green chili' },
  'kadai-paneer': { w: [522], alt: 'Kadai paneer with peppers and fresh basil' },
  'saag-paneer': { w: [520], alt: 'Saag paneer in a white bowl' },
  'ice-cream': { w: [316], alt: 'Ice cream cones with berries' },
  'mango-lassi': { w: [316], alt: 'A glass of mango lassi with fresh mango' },
  'chicken-65': { w: [485], alt: 'Chicken 65 with curry leaves, lemon and mint chutney' },
  'paneer-butter-masala': { w: [296], alt: 'Paneer butter masala in a copper bowl' },
  'curry-sampler': { w: [270], alt: 'Three curries in copper bowls' },
  'garlic-naan': { w: [355], alt: 'Garlic naan with herbs in a bread basket' },
  'biryani-copper': { w: [420], alt: 'Chicken biryani in a hammered copper pot' },
  spices: { w: [640], alt: 'Turmeric, chili, coriander seed, star anise, cinnamon and cardamom' },
  'gulab-jamun-rasmalai': { w: [480], alt: 'Gulab jamun and rasmalai in brass bowls' },
};

export const SPICE_LEVELS = [
  { value: 1, label: 'Mild' },
  { value: 2, label: 'Medium' },
  { value: 3, label: 'Spicy' },
];

const item = (name, description, price, extra = {}) => ({
  name,
  description,
  price,
  spice: 0,
  chefSpecial: false,
  mustTry: false,
  diet: null,
  ...extra,
});

/** Categories in the order requested for the website. `page` = printed menu page. */
const RAW_CATEGORIES = [
  {
    id: 'vegetarian-soups',
    name: 'Vegetarian Soups',
    page: 1,
    diet: 'veg',
    image: 'tomato-soup',
    items: [
      item('Mushroom Soup', 'Creamy soup with fresh mushrooms and herbs.', '$6.99'),
      item('Tomato Soup', 'Rich tangy tomato soup with Indian spices.', '$6.99', { image: 'tomato-soup' }),
      item('Sweet Corn Soup', 'Classic corn soup with a mildly sweet flavor.', '$6.99'),
      item('Lentil Soup', 'Hearty lentil soup with aromatic spices.', '$6.99'),
      item('Veg Manchow Soup', 'Spicy Indo-Chinese soup with crispy noodles.', '$6.99', {
        spice: 2,
        mustTry: true,
      }),
    ],
  },
  {
    id: 'non-vegetarian-soups',
    name: 'Non-Vegetarian Soups',
    page: 1,
    diet: 'nonveg',
    items: [
      item('Chicken Clear Soup', 'Light broth with tender chicken pieces.', '$7.99'),
      item('Chicken Sweet Corn Soup', 'Comforting chicken and sweet corn soup.', '$7.99'),
      item('Cream of Chicken Soup', 'Smooth creamy chicken soup.', '$7.99'),
      item('Chicken Noodles Soup', 'Flavorful soup with chicken and noodles.', '$7.99'),
      item('Chicken Manchow Soup', 'Spicy chicken soup with crispy noodles.', '$7.99', {
        spice: 2,
        mustTry: true,
      }),
    ],
  },
  {
    id: 'kids-menu',
    name: 'Kids Menu',
    page: 1,
    diet: null,
    image: 'chicken-tenders',
    items: [
      item('French Fries', 'Crispy golden fries.', '$4.99'),
      item('Crispy Potato Wedges', 'Seasoned potato wedges.', '$4.99'),
      item('Chicken Nuggets', 'Bite-size crispy chicken pieces.', '$6.99'),
      item('Chicken Tenders', 'Tender fried chicken strips.', '$6.99', { image: 'chicken-tenders' }),
      item('Nutella Dosa', 'Sweet dosa with creamy Nutella spread.', '$7.99'),
      item('Cheese Dosa', 'Crispt dosa with cheesy filling.', '$7.99'),
      item('Butter Toss Noodles', 'Noodles tossed in butter and mild seasoning.', '$7.99'),
      item('Cheese Sticks', 'Crunchy cheesy snack.', '$5.99'),
    ],
  },
  {
    id: 'vegetarian-appetizers',
    name: 'Vegetarian Appetizers',
    page: 1,
    diet: 'veg',
    image: 'veg-samosa',
    items: [
      item('Veg Samosa (2 pc)', 'Crispy pastry stuffed with spiced potatoes.', '$5.99', {
        image: 'veg-samosa',
      }),
      item('Manchurian — Gobi / Baby Corn', 'Crispy gobi or baby corn in Indo-Chinese sauce.', '$12.99'),
      item('Manchurian — Paneer', 'Paneer tossed in tangy Manchurian sauce.', '$13.99'),
      item('Paneer Pakoda', 'Golden-fried paneer fritters.', '$12.99'),
      item('Chili — Gobi / Baby Corn', 'Spicy stir-fried gobi or baby corn.', '$12.99'),
      item('Chili — Paneer', 'Paneer tossed with chili sauce and peppers.', '$13.99'),
      item('KaramPodi — Gobi / Baby Corn', 'Andhra-style spice powder coated starter.', '$12.99'),
      item('KaramPodi — Paneer', 'Paneer coated with karampodi masala.', '$13.99'),
      item(
        'Pepper Fry — Gobi / Baby Corn / Paneer',
        'Peppery stir-fried starter with bold spice.',
        '$12.99 / $13.99',
      ),
      item('Veg 555', 'House special spicy vegetable or paneer starter.', '$12.99 / $13.99'),
      item('Samosa Chaat', 'Crushed samosa topped with chutneys and onion.', '$9.00', { mustTry: true }),
    ],
  },
  {
    id: 'non-vegetarian-appetizers',
    name: 'Non-Vegetarian Appetizers',
    page: 2,
    diet: 'nonveg',
    image: 'chicken-65',
    items: [
      item('Chicken / Lamb Samosa', 'Crispy pastry filled with minced chicken or lamb.', '$6.50 / $6.99'),
      item(
        'Manchurian – Chicken / Shrimp',
        'Crispy chicken or shrimp tossed in Manchurian sauce.',
        '$13.99 / $14.99',
      ),
      item(
        'Chili – Chicken / Shrimp',
        'Spicy stir-fried chicken or shrimp with peppers.',
        '$13.99 / $14.99',
        {
          spice: 1,
          image: 'chili-chicken',
        },
      ),
      item('Karampodi – Chicken', 'Chicken tossed with Andhra spice powder.', '$13.99', { spice: 1 }),
      item(
        'Pepper Fry – Chicken / Lamb / Goat / Shrimp',
        'Peppery stir-fried meat or shrimp.',
        '$13.99 / $14.50 / $14.99 / $14.50',
      ),
      item('Chicken 65', 'Crispy South Indian chicken bites.', '$13.99', {
        mustTry: true,
        image: 'chicken-65',
      }),
      item('Chicken 555', 'House-style spicy chicken starter.', '$13.99'),
      item('Drumstick Chicken Lollipop', 'Frenched winglets fried and tossed in sauce.', '$16.99'),
      item(
        'Sukka – Chicken / Lamb / Goat',
        'Dry roasted South Indian style masala.',
        '$13.99 / $14.50 / $14.99',
      ),
      item('Apollo Fish', 'Boneless fish tossed in spicy masala.', '$13.99'),
    ],
  },
  {
    id: 'vegetarian-tandoori',
    name: 'Vegetarian Tandoori',
    menuHeading: 'Tandoori – Vegetarian',
    page: 2,
    diet: 'veg',
    image: 'paneer-tikka',
    items: [
      item('Paneer Tikka Kebab', 'Char-grilled paneer cubes with spices.', '$18.99', {
        image: 'paneer-tikka',
      }),
      item('Hariyali Paneer Tikka Kebab', 'Green herb-marinated paneer kebab.', '$18.99'),
      item('Malai Cheese Paneer Tikka Kebab', 'Creamy cheesy paneer tikka.', '$18.99'),
    ],
  },
  {
    id: 'non-vegetarian-tandoori',
    name: 'Non-Vegetarian Tandoori',
    menuHeading: 'Tandoori – Non-Vegetarian',
    page: 2,
    diet: 'nonveg',
    image: 'tandoori-chicken',
    items: [
      item('Tandoori Chicken', 'Classic bone-in chicken roasted in tandoor.', '$19.99', {
        chefSpecial: true,
        image: 'tandoori-chicken',
      }),
      item('Chicken Tikka Kebab', 'Boneless chicken kebabs char grilled.', '$19.99', {
        image: 'chicken-tikka',
      }),
      item('Malai Cheese Kebab', 'Creamy mild chicken kebabs.', '$19.99'),
      item('Tandoori Shrimp', 'Tandoor grilled shrimp with bold spices.', '$20.99'),
      item('Tandoori Pomfret (Whole Fish)', 'Whole pomfret marinated and grilled.', '$22.99'),
      item('Hariyali Tikka Kebab', 'Herb-marinated green chicken tikka.', '$19.99'),
      item('Lamb Seekh Kebab', 'Minced lamb skewers grilled in tandoor.', '$20.99'),
      item('Mix Grill', 'Assorted tandoori platter.', '$22.99'),
    ],
  },
  {
    id: 'tiffins',
    name: 'Tiffins',
    page: 3,
    diet: null,
    image: 'idly-vada',
    items: [
      item('Vada', 'Crispy savory lentil fritters.', '$8.99', { image: 'idly-vada' }),
      item('Idly', 'Soft steamed rice cakes.', '$11.99', { image: 'idly-vada' }),
      item('Chole Bhatura', 'Fluffy bhatura served with spicy chickpeas.', '$13.99'),
      item('Poori & Potato Curry', 'Puffed pooris with flavorful potato masala.', '$13.99'),
    ],
  },
  {
    id: 'vegetarian-dosa',
    name: 'Vegetarian Dosa',
    menuHeading: 'Dosa - Vegetarian',
    page: 3,
    diet: 'veg',
    image: 'masala-dosa-thali',
    items: [
      item('Plain Dosa', 'Thin crispy crepe made from rice and lentils.', '$13.99'),
      item('Masala Dosa', 'Crispy dosa filled with potato masala.', '$15.99', {
        chefSpecial: true,
        image: 'masala-dosa',
      }),
      item('Mysore Masala Dosa', 'Spicy Mysore chutney dosa with potato filling.', '$16.99'),
      item('Onion Chili Dosa', 'Dosa topped with onion and green chili.', '$14.99'),
      item('Karapodi Dosa', 'Dosa sprinkled with Andhra spice powder.', '$14.99'),
      item('Ghee Roast Dosa', 'Extra crisp dosa roasted with ghee.', '$15.99'),
      item('Spring Veg Dosa', 'Dosa stuffed with mixed vegetables.', '$16.99'),
      item('Plain Uthappam', 'Thick soft savory pancake.', '$13.99'),
      item('Butter Uthappam', 'Uthappam enriched with butter.', '$14.99'),
      item('Mix Veg Uthappam', 'Uthappam topped with mixed vegetables.', '$15.99'),
      item('Onion & Chili Uthappam', 'Uthappam topped with onion and chili.', '$15.99'),
    ],
  },
  {
    id: 'non-vegetarian-dosa',
    name: 'Non-Vegetarian Dosa',
    menuHeading: 'Dosa - Non-Vegetarian',
    page: 3,
    diet: 'nonveg',
    items: [
      item('Egg Dosa', 'Dosa topped with seasoned egg.', '$16.99'),
      item('Chicken Curry Dosa', 'Dosa served with flavorful chicken curry.', '$18.99'),
      item('Chicken 65 Dosa', 'Dosa topped with spicy chicken 65.', '$18.99', { mustTry: true }),
    ],
  },
  {
    id: 'biryani',
    name: 'Biryani',
    page: 3,
    diet: null,
    image: 'biryani-copper',
    items: [
      item(
        'Chicken Dum Biryani (Bone-In)',
        'Fragrant bone-in chicken biryani slow-cooked with spices.',
        '$18.99',
        {
          image: 'chicken-dum-biryani',
        },
      ),
      item('Vijayawada Chicken Biryani (Boneless)', 'Spicy boneless Vijayawada-style biryani.', '$18.99', {
        chefSpecial: true,
      }),
      item('Pan Fry Lamb Biryani', 'Aromatic biryani with pan-fried lamb.', '$19.50'),
      item('Pan Fry Goat Biryani', 'Spicy biryani with pan-fried goat.', '$19.99'),
      item('Pan Fry Shrimp Biryani', 'Flavorful shrimp biryani with aromatic rice.', '$19.50'),
      item('Masala Egg Biryani', 'Basmati rice with masala-coated eggs.', '$17.99'),
      item('Chicken 65 Biryani', 'Spicy biryani topped with chicken 65.', '$18.99'),
      item('Paneer Biryani', 'Fragrant rice with paneer and spices.', '$17.99'),
      item('Veg Biryani', 'Mixed vegetable biryani.', '$15.99'),
    ],
  },
  {
    id: 'vegetarian-curries',
    name: 'Vegetarian Curries',
    page: 4,
    diet: 'veg',
    image: 'paneer-curry',
    items: [
      item('Paneer Butter Masala', 'Paneer in creamy tomato butter gravy.', '$17.99', {
        chefSpecial: true,
        image: 'paneer-butter-masala',
      }),
      item('Paneer Tikka Masala', 'Tandoori paneer in spiced masala sauce.', '$17.99'),
      item('Saag Paneer', 'Paneer simmered in spinach gravy.', '$17.99', { image: 'saag-paneer' }),
      item('Kadai Paneer', 'Paneer cooked with peppers and onion.', '$17.98', { image: 'kadai-paneer' }),
      item('Aloo Gobi', 'Potato and cauliflower sautéed with spices.', '$14.99'),
      item('Malai Kofta', 'Vegetable dumplings in rich creamy gravy.', '$16.99'),
      item('Okra Masala', 'Tender okra in onion tomato masala.', '$15.99'),
      item('Navratan Veg Korma', 'Mixed vegetables in mildly sweet korma sauce.', '$15.99'),
      item('Chana Masala', 'Chickpeas cooked in tangy spiced gravy.', '$14.99'),
      item('Mushroom Methi', 'Mushrooms flavored with fenugreek and spices.', '$15.99'),
      item('Methi Paneer', 'Paneer with fresh fenugreek in rich gravy.', '$17.99'),
      item('Mutter Paneer', 'Paneer and peas in savory curry.', '$17.99'),
      item('Aloo Mutter', 'Potatoes and green peas in masala.', '$15.99'),
      item('Spinach Dal', 'Lentils simmered with spinach and spices.', '$14.99'),
      item('Veg Chettinad', 'Vegetables in bold Chettinad masala.', '$15.99'),
      item('Dal Makhani', 'Slow cooked black lentils in creamy sauce.', '$15.99', { mustTry: true }),
      item('Dal Tadka', 'Yellow lentils tempered with garlic and spices.', '$14.99', { mustTry: true }),
      item('Veg Tikka Masala', 'Vegetable tikka in creamy masala sauce.', '$15.99'),
    ],
  },
  {
    id: 'non-vegetarian-curries',
    name: 'Non-Vegetarian Curries',
    menuHeading: 'Non-Vegetarian Curry Prices',
    note: 'Choose your protein and any curry style below.',
    page: 4,
    diet: 'nonveg',
    image: 'chicken-curry',
    items: [
      item('Chicken', null, '$17.99', { image: 'chicken-curry' }),
      item('Lamb', null, '$18.50'),
      item('Goat', null, '$18.99'),
      item('Fish', null, '$17.99'),
      item('Shrimp', null, '$18.50'),
    ],
  },
  {
    id: 'curry-styles',
    name: 'Curry Styles',
    menuHeading: 'Curry Styles (Choose a Style)',
    note: 'Pair any style with your choice of protein from the Non-Vegetarian Curries.',
    page: 4,
    diet: null,
    styleList: true,
    items: [
      item('Butter Masala', null, null, { chefSpecial: true }),
      item('Tikka Masala', null, null),
      item('Saag Curry', null, null),
      item('Methi Curry', null, null),
      item('Sweet Mango Curry', null, null),
      item('Korma', null, null),
      item('Kadai Curry', null, null),
      item('Madras Curry', null, null, { spice: 1 }),
      item('Chettinad Curry', null, null, { mustTry: true }),
      item('Vindaloo', null, null),
      item('Andhra Curry', null, null),
    ],
  },
  {
    id: 'naan-roti',
    name: 'Naan & Roti',
    page: 4,
    diet: null,
    image: 'garlic-naan',
    items: [
      item('Plain Naan', 'Soft traditional tandoor-baked flatbread.', '$2.99'),
      item('Butter Naan', 'Naan brushed with butter.', '$3.50'),
      item('Garlic Naan', 'Topped with fresh garlic and herbs.', '$4.99', {
        mustTry: true,
        image: 'garlic-naan',
      }),
      item('Bullet Naan', 'Spicy naan with chili and garlic.', '$4.99'),
      item('Cheese Naan', 'Stuffed with melted cheese.', '$5.99'),
      item('Cheese Chili Garlic Naan', 'Cheese naan with chili and garlic.', '$5.99', { spice: 3 }),
      item('Chili Garlic Naan', 'Spicy garlic naan.', '$4.50'),
      item('Methi Naan', 'Naan flavored with fenugreek.', '$3.99'),
      item('Peshwari Naan', 'Sweet naan stuffed with nuts and dry fruits.', '$5.99'),
      item('Malabar Parotta', 'Layered flaky South Indian flatbread.', '$5.99'),
      item('Chilli Naan', 'Naan with bold green chilies.', '$4.99', { spice: 3 }),
      item('Cheese Chilli Naan', 'Cheese naan with extra chilies.', '$5.99', { spice: 3 }),
    ],
  },
  {
    id: 'indo-chinese',
    name: 'Indo-Chinese',
    page: 5,
    diet: null,
    image: 'hakka-noodles',
    items: [
      item('Veg Akka Noodles', 'House-style noodles tossed with vegetables.', '$16.99'),
      item('Paneer Akka Noodles', 'Stir-fried noodles with paneer and vegetables.', '$16.99'),
      item('Schezwan Veg Noodles', 'Spicy schezwan noodles with vegetables.', '$15.99', {
        spice: 2,
        mustTry: true,
      }),
      item('Egg Noodles or Rice', 'Egg fried noodles or rice with seasonings.', '$16.99'),
      item('Chicken Noodles or Rice', 'Chicken tossed with noodles or fried rice.', '$17.99'),
      item('Shrimp Noodles or Rice', 'Shrimp stir-fried with noodles or rice.', '$18.99'),
    ],
  },
  {
    id: 'sides',
    name: 'Sides',
    page: 5,
    diet: null,
    items: [
      item('Indian Salad', 'Fresh onion, cucumber, tomato & lemon.', '$4.99'),
      item('Plain Papad', 'Crispy roasted lentil wafer.', '$4.99'),
      item('Masala Papad', 'Papad topped with onion, tomato & spices.', '$6.99'),
      item('Raita', 'Cool yogurt with mild seasoning.', '$4.99'),
      item('Mixed Pickles', 'Traditional Indian pickle assortment.', '$3.99'),
      item('Plain Yogurt', 'Simple fresh yogurt.', '$2.99'),
      item('Plain Rice', 'Steamed basmati rice.', '$1.99'),
      item('Onion Chili', 'Sliced onion and chili side.', '$2.99'),
      item('Mango Chutney', 'Sweet tangy mango relish.', '$3.99'),
      item('Mint Chutney', 'Fresh mint and herb chutney.', '$2.00'),
    ],
  },
  {
    id: 'desserts',
    name: 'Desserts',
    page: 5,
    diet: null,
    image: 'gulab-jamun-rasmalai',
    items: [
      item('Gulab Jamun', 'Soft milk dumplings in sugar syrup.', '$5.99', { image: 'gulab-jamun-rasmalai' }),
      item('Rasmalai', 'Cheese patties soaked in sweet milk.', '$6.99', { image: 'gulab-jamun-rasmalai' }),
      item('Rice Pudding', 'Creamy kheer flavored with cardamom.', '$5.99'),
      item('Pineapple Kesari', 'Semolina dessert with pineapple.', '$5.99'),
      item('Mango Ice Cream (Homemade)', 'Creamy homemade mango ice cream.', '$5.99'),
      item('Coconut Ice Cream (Homemade)', 'Homemade coconut flavored ice cream.', '$5.99'),
      item('Berry Ice Cream', 'Sweet berry-flavored ice cream.', '$6.99'),
    ],
  },
  {
    id: 'drinks',
    name: 'Drinks',
    page: 5,
    diet: null,
    image: 'mango-lassi',
    items: [
      item('Mango Lassi', 'Refreshing yogurt drink blended with mango.', '$4.99', { image: 'mango-lassi' }),
      item('Rose Milk', 'Sweet chilled rose-flavored milk.', '$4.99'),
      item('Thums Up', 'Popular Indian cola.', '$2.99'),
      item('Jeera Soda (Tin)', 'Sparkling cumin-flavored soda.', '$2.99'),
      item('Furei', 'Refreshing fruit-flavored beverage.', '$2.99'),
      item('Limca', 'Lemon-lime fizzy drink.', '$2.99'),
      item('Water', 'Bottled drinking water.', '$0.99'),
      item('Coke / Diet Coke / Coke Zero', 'Classic soft drink options.', '$2.49'),
      item('Sprite', 'Crisp lemon-lime soft drink.', '$2.49'),
      item('Dr Pepper / Diet Dr Pepper', 'Classic Dr Pepper options.', '$2.49'),
      item('Sweet Tea / Unsweet Tea', 'Fresh brewed iced tea.', '$2.99'),
      item('Coffee', 'Hot regular coffee.', '$2.99'),
      item('Tea', 'Hot Indian-style tea.', '$2.99'),
      item('Boost', 'Chocolate malt energy drink.', '$3.99'),
      item('Hot Almond Milk', 'Warm milk flavored with almonds.', '$4.99'),
    ],
  },
];

const NONVEG_WORDS = /\b(chicken|lamb|goat|shrimp|fish|egg|pomfret|mutton)\b/i;
const VEG_WORDS = /\b(veg|paneer)\b/i;

function inferDiet(category, dish) {
  if (category.diet) return category.diet;
  if (NONVEG_WORDS.test(dish.name)) return 'nonveg';
  if (VEG_WORDS.test(dish.name)) return 'veg';
  return null;
}

const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const MENU_CATEGORIES = RAW_CATEGORIES.map((category) => ({
  ...category,
  items: category.items.map((dish) => ({
    ...dish,
    id: `${category.id}--${slug(dish.name)}`,
    categoryId: category.id,
    categoryName: category.name,
    diet: dish.diet ?? inferDiet(category, dish),
  })),
}));

export const ALL_DISHES = MENU_CATEGORIES.flatMap((c) => c.items);

export const findDish = (categoryId, name) =>
  ALL_DISHES.find((d) => d.categoryId === categoryId && d.name === name);

/** Signature dishes requested for the homepage showcase and Signature Dishes page. */
export const SIGNATURE_DISHES = [
  {
    ref: ['vegetarian-curries', 'Paneer Butter Masala'],
    image: 'paneer-butter-masala',
    photo: 'paneer-naan',
    story: 'Soft paneer in a tomato and butter gravy, finished with cream.',
  },
  {
    ref: ['non-vegetarian-tandoori', 'Tandoori Chicken'],
    image: 'tandoori-chicken',
    photo: 'tandoori-leg',
    story: 'Bone-in chicken, marinated and roasted in the clay tandoor.',
  },
  {
    ref: ['non-vegetarian-appetizers', 'Chicken 65'],
    image: 'chicken-65',
    photo: 'chicken-65',
    story: 'The South Indian bar snack: crisp, red and fiery, with curry leaves.',
  },
  {
    ref: ['vegetarian-dosa', 'Masala Dosa'],
    image: 'masala-dosa-thali',
    photo: 'masala-dosa',
    story: 'A thin rice and lentil crepe folded around spiced potato.',
  },
  {
    ref: ['biryani', 'Vijayawada Chicken Biryani (Boneless)'],
    image: 'biryani-copper',
    photo: 'biryani',
    story: 'Boneless chicken and basmati rice cooked the spicy Andhra way.',
  },
  {
    ref: ['naan-roti', 'Garlic Naan'],
    image: 'garlic-naan',
    photo: 'naan-herb',
    story: 'Pulled from the tandoor and topped with fresh garlic and herbs.',
  },
  {
    ref: ['vegetarian-curries', 'Dal Makhani'],
    image: 'curry-sampler',
    photo: 'dal-bucket',
    story: 'Black lentils cooked slowly until rich and creamy.',
  },
  {
    ref: ['vegetarian-curries', 'Dal Tadka'],
    image: 'curry-sampler',
    photo: 'dal-tadka',
    story: 'Yellow lentils finished with a tempering of garlic and spices.',
  },
].map((s) => ({
  ...findDish(...s.ref),
  signatureImage: s.image,
  signaturePhoto: s.photo,
  story: s.story,
}));

export const MENU_PAGES = [
  { src: '/assets/menu/menu-cover.webp', thumb: '/assets/menu/menu-cover-thumb.webp', label: 'Front cover' },
  {
    src: '/assets/menu/menu-page-1.webp',
    thumb: '/assets/menu/menu-page-1-thumb.webp',
    label: 'Page 1 · Soups, Kids, Vegetarian Appetizers',
  },
  {
    src: '/assets/menu/menu-page-2.webp',
    thumb: '/assets/menu/menu-page-2-thumb.webp',
    label: 'Page 2 · Appetizers, Tandoori Grill',
  },
  {
    src: '/assets/menu/menu-page-3.webp',
    thumb: '/assets/menu/menu-page-3-thumb.webp',
    label: 'Page 3 · Tiffins, Dosa, Biryani',
  },
  {
    src: '/assets/menu/menu-page-4.webp',
    thumb: '/assets/menu/menu-page-4-thumb.webp',
    label: 'Page 4 · Curries, Breads',
  },
  {
    src: '/assets/menu/menu-page-5.webp',
    thumb: '/assets/menu/menu-page-5-thumb.webp',
    label: 'Page 5 · Indo-Chinese, Sides, Desserts, Drinks',
  },
  {
    src: '/assets/menu/menu-allergy-notice.webp',
    thumb: '/assets/menu/menu-allergy-notice-thumb.webp',
    label: 'Allergy notice',
  },
];

export const MENU_PDF = '/assets/menu/naan-stop-menu.pdf';
