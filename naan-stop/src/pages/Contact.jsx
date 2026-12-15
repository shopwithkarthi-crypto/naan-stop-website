import { Clock, MapPin, Phone, Mail, ShoppingBag, CalendarCheck, Globe, PartyPopper } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { routeFor } from '../config/routes';
import PageHeader from '../components/common/PageHeader';
import ContactActions from '../components/common/ContactActions';
import Button from '../components/common/Button';
import Img from '../components/common/Img';
import SocialLinks from '../components/common/SocialLinks';
import { WhatsAppIcon } from '../components/common/BrandIcons';
import { RESTAURANT, contactActions, formatAddress, formatTime } from '../data/restaurant';

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-4 border-b border-cream/10 py-5">
      <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-gold" />
      <div>
        <dt className="text-sm text-cream/55">{label}</dt>
        <dd className="mt-1 text-lg">{children}</dd>
      </div>
    </div>
  );
}

export default function Contact() {
  usePageMeta(routeFor('/contact'));
  const r = RESTAURANT;
  const a = contactActions();
  const address = formatAddress(r.address);
  const missing = [
    !r.address && 'address',
    !r.phone && 'phone',
    !r.email && 'email',
    !r.hours.length && 'hours',
    !r.mapsUrl && 'mapsUrl',
    !r.mapEmbedUrl && 'mapEmbedUrl',
    !r.social.length && 'social',
    !r.orderOnline && 'orderOnline',
    !r.reservations && 'reservations',
  ].filter(Boolean);

  return (
    <>
      <PageHeader
        kicker="Contact & visit us"
        title={['Your table', 'awaits']}
        lede={`Naan Stop – Indian Cuisine, ${r.city}, ${r.region}.`}
        media={
          <div className="arch-outline mx-auto max-w-sm">
            <div className="arch aspect-[4/5]">
              <Img
                name="masala-dosa-thali"
                photo="naan-platter"
                sizes="24rem"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        }
      >
        <ContactActions className="mt-8" include={['reserve', 'order', 'call', 'whatsapp', 'directions']} />
      </PageHeader>

      <div className="mx-auto grid max-w-[88rem] gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <section aria-labelledby="details-title">
          <h2 id="details-title" className="t-section">
            Find us
          </h2>
          <dl className="mt-6">
            <Row icon={MapPin} label="Address">
              {address ?? `${r.city}, ${r.region}`}
              {a.directions && (
                <a
                  href={a.directions.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-gold ml-3 text-base text-gold-soft"
                >
                  Get directions<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </Row>
            {a.call && (
              <Row icon={Phone} label="Phone">
                <a href={a.call.href} className="link-gold">
                  {r.phone}
                </a>
              </Row>
            )}
            {a.whatsapp && (
              <Row icon={WhatsAppIcon} label="WhatsApp">
                <a href={a.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link-gold">
                  Message us on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Row>
            )}
            {a.email && (
              <Row icon={Mail} label="Email">
                <a href={a.email.href} className="link-gold">
                  {r.email}
                </a>
              </Row>
            )}
            {r.hours.length > 0 && (
              <Row icon={Clock} label="Opening hours">
                <ul>
                  {r.hours.map((h) => (
                    <li key={h.days} className="flex flex-wrap gap-x-4">
                      <span className="min-w-[11rem]">{h.days}</span>
                      <span className="text-cream/80">
                        {formatTime(h.opens)} – {formatTime(h.closes)}
                      </span>
                    </li>
                  ))}
                </ul>
              </Row>
            )}
            {a.order && (
              <Row icon={ShoppingBag} label="Order online">
                <a href={a.order.href} target="_blank" rel="noopener noreferrer" className="link-gold">
                  {a.order.provider ? `Order on ${a.order.provider}` : 'Order online'}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Row>
            )}
            {a.reserve && (
              <Row icon={CalendarCheck} label="Reservations">
                <a href={a.reserve.href} target="_blank" rel="noopener noreferrer" className="link-gold">
                  {a.reserve.provider ? `Reserve on ${a.reserve.provider}` : 'Reserve a table'}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Row>
            )}
            {r.social.length > 0 && (
              <Row icon={Globe} label="Follow us">
                <SocialLinks variant="list" className="flex-col sm:flex-row" />
              </Row>
            )}
            <Row icon={PartyPopper} label="Catering & special orders">
              We cater indoor and outdoor events.{' '}
              <Link to="/catering" className="link-gold text-gold-soft">
                See catering
              </Link>
            </Row>
          </dl>
          {missing.length === 9 && (
            <p className="mt-8 max-w-[34rem] text-cream/70">
              Our full address, phone number and opening hours will be published here soon. In the meantime,
              you can browse the full menu online.
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/menu">Explore Our Menu</Button>
            <Button to="/allergy-information" variant="ghost">
              Allergy information
            </Button>
          </div>
          {import.meta.env.DEV && missing.length > 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-gold/50 p-5 text-sm text-cream/75">
              <p className="font-medium text-gold-soft">Developer note (hidden in production)</p>
              <p className="mt-1">
                Not yet configured in <code>src/data/restaurant.js</code>: {missing.join(', ')}. These items
                and their buttons stay hidden on the live site until verified details are added.
              </p>
            </div>
          )}
        </section>

        <section aria-label="Map">
          {r.mapEmbedUrl ? (
            <div className="arch-outline">
              <iframe
                title={`Map showing Naan Stop in ${r.city}`}
                src={r.mapEmbedUrl}
                className="arch aspect-[4/5] w-full border-0 grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="arch-outline mx-auto max-w-md">
              <div className="arch aspect-[4/5] bg-ember">
                <Img
                  name="tandoor-naan"
                  photo="tandoor-flame"
                  variant="poster"
                  className="h-full w-full object-cover opacity-80"
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
