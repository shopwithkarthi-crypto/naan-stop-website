import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import Hero from '../sections/Hero';
import DishRibbon from '../sections/DishRibbon';
import Tradition from '../sections/Tradition';
import Tandoor from '../sections/Tandoor';
import Spices from '../sections/Spices';
import Signature from '../sections/Signature';
import MenuTeaser from '../sections/MenuTeaser';
import Catering from '../sections/Catering';
import Testimonials from '../sections/Testimonials';
import TableAwaits from '../sections/TableAwaits';

export default function Home() {
  usePageMeta(routeFor('/'));
  return (
    <>
      <Hero />
      <DishRibbon />
      <Tradition />
      <Tandoor />
      <Spices />
      <Signature />
      <MenuTeaser />
      <Catering />
      <Testimonials />
      <TableAwaits />
    </>
  );
}
