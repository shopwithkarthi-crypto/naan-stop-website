import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import SignatureCard from '../components/menu/SignatureCard';
import Button from '../components/common/Button';
import { SIGNATURE_DISHES } from '../data/menu';

export default function Signature() {
  usePageMeta(routeFor('/signature-dishes'));
  return (
    <>
      <PageHeader
        kicker="Signature dishes"
        title={['The dishes', 'we’re known for']}
        lede="From the tandoor, the curry pot, the dosa griddle and the biryani handi. Chef’s Special and Must Try marks are exactly as printed on our menu."
      />
      <div className="mx-auto max-w-[88rem] px-5 py-16 sm:px-8">
        <ul className="grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, i) => (
            <li key={dish.id} className={i % 3 === 1 ? 'lg:translate-y-16' : ''}>
              <SignatureCard dish={dish} headingLevel={2} />
            </li>
          ))}
        </ul>
        <div className="mt-32 flex flex-wrap justify-center gap-3">
          <Button to="/menu">See the full menu</Button>
          <Button to="/gallery" variant="ghost">
            Browse the gallery
          </Button>
        </div>
      </div>
    </>
  );
}
