import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useMagnetic } from '../../hooks/useMagnetic';

/** Pill button / link with a subtle magnetic pull. `to` = internal route, `href` = external. */
export default function Button({
  to,
  href,
  variant = 'gold',
  children,
  className = '',
  magnetic = true,
  ...rest
}) {
  const ref = useRef(null);
  useMagnetic(magnetic ? ref : { current: null }, 0.22);
  const cls = `btn ${variant === 'gold' ? 'btn-gold' : 'btn-ghost'} ${className}`;
  if (to)
    return (
      <Link ref={ref} to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={cls} {...rest}>
      {children}
    </button>
  );
}
