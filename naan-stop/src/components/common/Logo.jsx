import { Link } from 'react-router-dom';
import { LOGO } from '../../config/site';

/**
 * The approved mascot logo, shown unaltered inside a cream arch badge.
 * (The source file carries a sliver of the printed menu frame in its top
 * corners; the arch crop hides it without editing the artwork.)
 */
export default function Logo({ size = 'md', asLink = true, className = '' }) {
  const dims = {
    sm: 'w-[7.25rem] h-[4.5rem] pt-2',
    md: 'w-[8.75rem] h-[5.25rem] pt-2.5',
    lg: 'w-[18rem] h-[11rem] pt-5',
  }[size];
  const img = (
    <span
      className={`arch inline-flex items-end justify-center bg-cream shadow-[0_8px_30px_-12px_rgba(0,0,0,.7)] ${dims} ${className}`}
    >
      <img
        src={size === 'lg' ? LOGO.w640 : LOGO.w320}
        srcSet={`${LOGO.w320} 320w, ${LOGO.w640} 640w`}
        sizes={size === 'lg' ? '288px' : '140px'}
        alt={LOGO.alt}
        width={size === 'lg' ? 288 : 140}
        height={size === 'lg' ? 167 : 81}
        className="h-full w-full object-contain object-bottom"
        decoding="async"
      />
    </span>
  );
  if (!asLink) return img;
  return (
    <Link to="/" aria-label="Naan Stop – Indian Cuisine, home" className="inline-flex rounded-t-full">
      {img}
    </Link>
  );
}
