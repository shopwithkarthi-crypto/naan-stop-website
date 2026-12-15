import { usePageMeta } from '../hooks/usePageMeta';
import Button from '../components/common/Button';
import LotusRule from '../components/common/LotusRule';

export default function NotFound() {
  usePageMeta({
    title: 'Page not found – Naan Stop',
    description: 'This page doesn’t exist. Explore the Naan Stop menu instead.',
    path: '/404',
  });
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center px-5 pt-[var(--nav-h)] text-center">
      <p className="t-kicker">Page not found</p>
      <h1 className="t-chapter mt-4">This plate is empty.</h1>
      <p className="t-lede mt-5 max-w-[30rem]">The page you followed doesn’t exist or has moved.</p>
      <LotusRule className="my-10 w-64" />
      <div className="flex flex-wrap justify-center gap-3">
        <Button to="/menu">Explore Our Menu</Button>
        <Button to="/" variant="ghost">
          Back to home
        </Button>
      </div>
    </section>
  );
}
