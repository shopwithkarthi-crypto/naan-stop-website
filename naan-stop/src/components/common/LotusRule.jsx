/** A single gold lotus between two hairlines — the only ornament the site repeats. */
export default function LotusRule({ className = '' }) {
  return (
    <div className={`lotus-rule ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 24" className="h-5 w-10" fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M24 3c3.6 4.2 3.6 11 0 17-3.6-6-3.6-12.8 0-17Z" />
        <path d="M24 20c-2.2-5.6-7-9.2-13.5-9.8 1 5.8 6 9.6 13.5 9.8Z" />
        <path d="M24 20c2.2-5.6 7-9.2 13.5-9.8-1 5.8-6 9.6-13.5 9.8Z" />
        <path d="M24 20.5c-5.4-1.6-11.2-1-16.5 1.5M24 20.5c5.4-1.6 11.2-1 16.5 1.5" />
      </svg>
    </div>
  );
}
