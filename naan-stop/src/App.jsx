import { lazy, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'motion/react';
import Layout from './components/layout/Layout';
import { SmoothScrollProvider } from './hooks/useLenis';
import { useJsonLd } from './hooks/usePageMeta';
import { restaurantSchema } from './utils/schema';

const Home = lazy(() => import('./pages/Home'));
const Story = lazy(() => import('./pages/Story'));
const MenuPage = lazy(() => import('./pages/MenuPage'));
const Signature = lazy(() => import('./pages/Signature'));
const Catering = lazy(() => import('./pages/Catering'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Allergy = lazy(() => import('./pages/Allergy'));
const Contact = lazy(() => import('./pages/Contact'));
const Credits = lazy(() => import('./pages/Credits'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const schema = useMemo(() => restaurantSchema(), []);
  useJsonLd('restaurant', schema);
  return (
    <LazyMotion features={domAnimation} strict>
      <SmoothScrollProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="our-story" element={<Story />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="signature-dishes" element={<Signature />} />
            <Route path="catering" element={<Catering />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="allergy-information" element={<Allergy />} />
            <Route path="contact" element={<Contact />} />
            <Route path="photo-credits" element={<Credits />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </SmoothScrollProvider>
    </LazyMotion>
  );
}
