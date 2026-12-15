import { House, MapPin, TentTree } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import Reveal, { Line } from '../components/common/Reveal';
import Photo from '../components/common/Photo';
import Button from '../components/common/Button';
import CateringContact from '../components/common/CateringContact';
import { CATERING } from '../data/catering';
import { RESTAURANT, contactActions, formatAddress } from '../data/restaurant';

const EVENT_ICONS = { indoor: House, outdoor: TentTree };

export default function Catering() {
  usePageMeta(routeFor('/catering'));
  const r = RESTAURANT;
  const a = contactActions();
  const address = formatAddress(r.address);

  return (
    <>
      <PageHeader
        kicker={CATERING.kicker}
        title={['We cater', 'indoors & out']}
        lede={CATERING.intro}
        media={
          <div className="arch-outline mx-auto max-w-sm">
            <div className="arch aspect-[4/5]">
              <Photo name="festive-sweets" priority sizes="24rem" className="h-full w-full" />
            </div>
          </div>
        }
      >
        <CateringContact className="mt-8" />
      </PageHeader>

      {/* Indoor & outdoor events */}
      <section aria-labelledby="events-title" className="bg-charcoal py-20 sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
          <Reveal>
            <h2 id="events-title" className="t-section">
              <Line>Events we cater</Line>
            </h2>
          </Reveal>
          <p className="t-lede mt-5 max-w-[40rem]">
            Whether it’s under a roof or under the Texas sky, we bring the food. A few of the occasions we
            cook for:
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {CATERING.events.map((e) => {
              const Icon = EVENT_ICONS[e.id];
              return (
                <article
                  key={e.id}
                  className="rounded-t-[4rem] border border-gold/25 bg-ember/60 p-7 sm:p-10"
                  aria-labelledby={`event-${e.id}`}
                >
                  <Icon aria-hidden="true" className="size-9 text-gold" />
                  <h3 id={`event-${e.id}`} className="mt-5 font-display text-4xl">
                    {e.title}
                  </h3>
                  <p className="mt-2 text-cream/70">{e.text}</p>
                  <ul className="mt-6 space-y-3 text-[1.05rem] text-cream/90">
                    {e.examples.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-gold" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Special orders */}
      <section aria-labelledby="special-title" className="bg-cream py-20 text-charcoal sm:py-28">
        <div className="mx-auto grid max-w-[88rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div className="mx-auto w-full max-w-[28rem]">
            <div className="arch aspect-[4/5] w-full">
              <Photo name="biryani" sizes="(min-width: 1024px) 28rem, 92vw" className="h-full w-full" />
            </div>
          </div>
          <div>
            <Reveal>
              <h2 id="special-title" className="t-section text-maroon">
                <Line>Special orders</Line>
              </h2>
            </Reveal>
            <p className="mt-5 max-w-[36rem] text-lg text-charcoal/80">
              Hosting at home or feeding the office? Order ahead and we’ll have it ready.
            </p>
            <ul className="mt-8 border-t border-charcoal/15">
              {CATERING.specialOrders.map((o, i) => (
                <li
                  key={o.title}
                  className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-charcoal/15 py-5"
                >
                  <span className="font-display text-2xl italic text-burgundy" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.7rem] leading-tight text-maroon">{o.title}</h3>
                    <p className="mt-1 text-charcoal/75">{o.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button to="/menu" className="!bg-burgundy !text-cream hover:!bg-maroon">
                Browse the menu
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="steps-title" className="bg-charcoal py-20 sm:py-28">
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
          <Reveal>
            <h2 id="steps-title" className="t-section">
              <Line>How it works</Line>
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {CATERING.steps.map((s, i) => (
              <li key={s.title} className="border-t border-gold/40 pt-6">
                <p className="font-display text-lg italic text-gold">Step {i + 1}</p>
                <h3 className="mt-1 font-display text-3xl">{s.title}</h3>
                <p className="mt-3 text-cream/80">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Call to action */}
      <section
        aria-labelledby="plan-title"
        className="grain relative overflow-hidden bg-maroon py-20 sm:py-28"
      >
        <div className="relative mx-auto max-w-[60rem] px-5 text-center sm:px-8">
          <h2 id="plan-title" className="t-chapter">
            Planning an event?
          </h2>
          <p className="t-lede mx-auto mt-6 max-w-[36rem]">
            Call or message us on WhatsApp with your date and guest count, and we’ll plan the menu with you.
          </p>
          {a.call && (
            <p className="mt-8 font-display text-[clamp(2rem,5vw,3.4rem)] text-gold-soft">
              <a href={a.call.href} className="link-gold">
                {r.phone}
              </a>
            </p>
          )}
          <CateringContact className="mt-8 justify-center" />
          {address && (
            <p className="mt-10 inline-flex items-center gap-2 text-cream/75">
              <MapPin aria-hidden="true" className="size-4 text-gold" />
              {address}
            </p>
          )}
          <p className="mx-auto mt-6 max-w-[34rem] text-sm text-cream/65">
            {CATERING.notice} Please tell us about any food allergies when you order. See our{' '}
            <Link to="/allergy-information" className="link-gold text-cream/85">
              allergy information
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
