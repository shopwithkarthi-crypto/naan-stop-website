import { FacebookIcon, InstagramIcon } from './BrandIcons';
import { RESTAURANT } from '../../data/restaurant';

const ICONS = { instagram: InstagramIcon, facebook: FacebookIcon };

/**
 * Social profile links from data/restaurant.js.
 * `variant="icons"`: round icon buttons. `variant="list"`: icon + network + handle.
 */
export default function SocialLinks({ variant = 'icons', className = '' }) {
  const list = RESTAURANT.social;
  if (!list.length) return null;
  return (
    <ul className={`flex flex-wrap ${variant === 'icons' ? 'gap-3' : 'gap-x-6 gap-y-3'} ${className}`}>
      {list.map((s) => {
        const Icon = ICONS[s.network];
        return (
          <li key={s.url}>
            {variant === 'icons' ? (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${RESTAURANT.name} on ${s.label} (opens in a new tab)`}
                title={s.handle ? `${s.label}: ${s.handle}` : s.label}
                className="inline-flex size-11 items-center justify-center rounded-full border border-gold/40 text-gold-soft transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-charcoal"
              >
                {Icon && <Icon className="size-[1.15rem]" />}
              </a>
            ) : (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-gold inline-flex items-center gap-2.5"
              >
                {Icon && <Icon className="size-[1.1rem] shrink-0 text-gold" />}
                <span>
                  {s.label}
                  {s.handle && <span className="text-cream/65"> · {s.handle}</span>}
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
