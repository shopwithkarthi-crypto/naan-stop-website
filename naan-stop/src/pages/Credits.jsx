import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import Photo from '../components/common/Photo';
import { PHOTOS } from '../data/photos';

/** Attribution for every openly licensed photograph used on the site (required by CC BY / BY-SA). */
export default function Credits() {
  usePageMeta(routeFor('/photo-credits'));
  const entries = Object.entries(PHOTOS);
  return (
    <>
      <PageHeader
        title="Photo credits"
        lede="The food photographs on this site are illustrative. They show the kind of dish, not plates served at Naan Stop. They come from Wikimedia Commons and Pexels and are used under the licences below."
      />
      <section className="bg-charcoal py-16 sm:py-24">
        <ul className="mx-auto grid max-w-[88rem] gap-x-8 gap-y-12 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {entries.map(([key, p]) => (
            <li key={key}>
              <Photo
                name={key}
                sizes="(min-width: 1024px) 28rem, 92vw"
                className="aspect-[4/3] w-full rounded-t-[12rem]"
              />
              <p className="mt-4 text-cream">{p.alt}</p>
              <p className="mt-1 text-sm text-cream/70">
                “{p.credit.file}” by {p.credit.author},{' '}
                <a
                  href={p.credit.licenseUrl}
                  className="link-gold text-gold-soft"
                  rel="license noreferrer"
                  target="_blank"
                >
                  {p.credit.license}
                </a>
                , via{' '}
                <a
                  href={p.credit.source}
                  className="link-gold text-gold-soft"
                  rel="noreferrer"
                  target="_blank"
                >
                  {p.credit.site}
                </a>
                . {p.credit.changes}.
              </p>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-16 max-w-[88rem] border-t border-cream/10 px-5 pt-10 sm:px-8">
          <h2 className="font-display text-3xl">Video</h2>
          <p className="mt-3 max-w-[48rem] text-sm text-cream/70">
            Homepage video: “A person is making bread in a kitchen” by Piyal Gupta, used under the{' '}
            <a
              href="https://www.pexels.com/license/"
              className="link-gold text-gold-soft"
              rel="license noreferrer"
              target="_blank"
            >
              Pexels License
            </a>
            , via{' '}
            <a
              href="https://www.pexels.com/video/a-person-is-making-bread-in-a-kitchen-28040295/"
              className="link-gold text-gold-soft"
              rel="noreferrer"
              target="_blank"
            >
              Pexels
            </a>
            . Trimmed and cropped to a loop, audio removed. Illustrative footage, not filmed at Naan Stop.
          </p>
        </div>
      </section>
    </>
  );
}
