import { Link } from 'react-router-dom';
import { LOGO } from '../../config/site';
import { NAV_ROUTES } from '../../config/routes';
import { MENU_PDF } from '../../data/menu';
import { RESTAURANT, contactActions, formatAddress, formatTime } from '../../data/restaurant';
import LotusRule from '../common/LotusRule';
import SocialLinks from '../common/SocialLinks';

export default function Footer() {
  const a = contactActions();
  const r = RESTAURANT;
  const address = formatAddress(r.address);
  return (
    <footer className="relative border-t border-gold/20 bg-maroon pb-40 pt-16 md:pb-12">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div className="max-w-sm">
          <img
            src={LOGO.emblemRound}
            alt="Naan Stop – Indian Cuisine emblem"
            width="640"
            height="640"
            loading="lazy"
            className="-ml-2 block size-40 drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)] sm:size-44"
          />
          <p className="mt-6 font-display text-2xl italic text-gold-soft">{r.tagline}</p>
          <p className="mt-1 text-cream/75">{r.secondaryTagline}</p>
          <p className="mt-5 text-cream/75">
            <Link to="/catering" className="link-gold text-cream">
              Catering &amp; special orders
            </Link>{' '}
            for indoor and outdoor events.
          </p>
          <SocialLinks className="mt-6" />
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-xl text-gold-soft">Explore</h2>
          <ul className="mt-4 grid gap-2 text-cream/80">
            {NAV_ROUTES.map((route) => (
              <li key={route.path}>
                <Link to={route.path} className="link-gold hover:text-cream">
                  {route.nav}
                </Link>
              </li>
            ))}
            <li>
              <a href={MENU_PDF} download className="link-gold hover:text-cream">
                Download the menu (PDF)
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xl text-gold-soft">Visit</h2>
          <address className="mt-4 space-y-2 not-italic text-cream/80">
            <p>{address ?? `${r.city}, ${r.region}`}</p>
            {a.call && (
              <p>
                <a href={a.call.href} className="link-gold">
                  {r.phone}
                </a>
              </p>
            )}
            {a.whatsapp && (
              <p>
                <a href={a.whatsapp.href} target="_blank" rel="noopener noreferrer" className="link-gold">
                  WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
            {a.directions && (
              <p>
                <a href={a.directions.href} target="_blank" rel="noopener noreferrer" className="link-gold">
                  Get directions<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
            {a.email && (
              <p>
                <a href={a.email.href} className="link-gold">
                  {r.email}
                </a>
              </p>
            )}
          </address>
          {r.hours.length > 0 && (
            <dl className="mt-4 space-y-1 text-cream/80">
              {r.hours.map((h) => (
                <div key={h.days} className="flex gap-3">
                  <dt>{h.days}</dt>
                  <dd>
                    {formatTime(h.opens)} – {formatTime(h.closes)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      <LotusRule className="mx-auto mt-14 max-w-[88rem] px-5 sm:px-8" />
      <div className="mx-auto mt-6 flex max-w-[88rem] flex-col gap-2 px-5 text-sm text-cream/60 sm:flex-row sm:justify-between sm:px-8 md:pr-28">
        <p>
          © {new Date().getFullYear()} Naan Stop – Indian Cuisine. {r.city}, {r.region}.
        </p>
        <p>
          Food photographs are illustrative; presentation may vary.{' '}
          <Link to="/photo-credits" className="link-gold text-cream/80">
            Photo credits
          </Link>{' '}
          <Link to="/allergy-information" className="link-gold ml-3 text-cream/80">
            Allergy information
          </Link>
        </p>
      </div>
    </footer>
  );
}
