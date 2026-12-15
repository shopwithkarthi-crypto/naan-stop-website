import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import Reveal, { Line } from '../components/common/Reveal';
import Img from '../components/common/Img';
import Button from '../components/common/Button';
import LotusRule from '../components/common/LotusRule';

const CHAPTERS = [
  {
    title: 'The tandoor',
    image: 'tandoor-naan',
    photo: 'tandoor-glow',
    body: 'The clay oven of North India gives us our name. Naan is pressed against its walls and baked in moments; chicken, paneer, lamb and shrimp go in on skewers and come out charred and smoky. Butter naan, garlic naan, tandoori chicken and the mix grill all start here.',
    dishes: ['Garlic Naan', 'Tandoori Chicken', 'Paneer Tikka Kebab', 'Lamb Seekh Kebab'],
  },
  {
    title: 'Andhra heat',
    image: 'biryani-copper',
    photo: 'biryani',
    body: 'From Andhra Pradesh come some of the boldest flavors on our menu: karampodi, a fiery spice powder tossed with gobi, paneer or chicken; dry-roasted sukka; and the spicy, boneless Vijayawada chicken biryani, one of our Chef’s Specials.',
    dishes: ['Vijayawada Chicken Biryani', 'Karampodi – Chicken', 'Sukka', 'Andhra Curry'],
  },
  {
    title: 'The southern table',
    image: 'masala-dosa-thali',
    photo: 'masala-dosa',
    body: 'South Indian tiffin is breakfast, lunch and late-night comfort food all at once. Rice and lentil batter becomes crisp dosa and thick uthappam; idly is steamed soft and vada fried crisp, all served with sambar and chutneys.',
    dishes: ['Masala Dosa', 'Ghee Roast Dosa', 'Idly', 'Vada'],
  },
  {
    title: 'Curries, slow and rich',
    image: 'paneer-curry',
    photo: 'paneer-handi',
    body: 'Our curry kitchen covers paneer classics, dals and vegetable curries, plus eleven curry styles from butter masala to Chettinad and vindaloo that you pair with chicken, lamb, goat, fish or shrimp.',
    dishes: ['Paneer Butter Masala', 'Dal Makhani', 'Dal Tadka', 'Chettinad Curry'],
  },
  {
    title: 'Indo-Chinese',
    image: 'chili-chicken',
    body: 'Indian cooks made Chinese cooking their own, and it became street food across the country. Manchurian, chili paneer, Schezwan noodles and our house Akka noodles bring that street-stall energy to the table.',
    dishes: ['Chili – Chicken / Shrimp', 'Manchurian — Paneer', 'Schezwan Veg Noodles', 'Veg Akka Noodles'],
  },
];

export default function Story() {
  usePageMeta(routeFor('/our-story'));
  return (
    <>
      <PageHeader
        kicker="Our story"
        title={['A journey of', 'Indian flavors']}
        lede="Naan Stop brings the many kitchens of India to one table in Tyler, Texas: tandoor, Andhra spice, South Indian tiffin, slow curries and Indo-Chinese favorites, all freshly made."
        media={
          <div className="arch-outline mx-auto max-w-sm">
            <div className="arch aspect-[4/5]">
              <Img name="spices" photo="spice-tins" variant="poster" className="h-full w-full object-cover" />
            </div>
          </div>
        }
      />
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.title}
            className={`grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-20 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}
          >
            <div className="arch-outline mx-auto w-full max-w-[30rem]">
              <div className="arch aspect-[4/5] bg-ember">
                <Img
                  name={c.image}
                  photo={c.photo}
                  sizes="(min-width: 1024px) 30rem, 92vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div>
              <Reveal>
                <h2 className="t-section">
                  <Line>{c.title}</Line>
                </h2>
              </Reveal>
              <p className="t-lede mt-6 max-w-[34rem]">{c.body}</p>
              <p className="mt-6 text-sm text-cream/55">From the menu</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {c.dishes.map((d) => (
                  <li key={d} className="rounded-full border border-gold/35 px-3 py-1 text-sm text-gold-soft">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
        <LotusRule className="my-16" />
        <div className="text-center">
          <p className="font-display text-4xl italic text-gold-soft">Freshly Made • Always Delicious</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/menu">Explore Our Menu</Button>
            <Button to="/contact" variant="ghost">
              Visit Us
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
