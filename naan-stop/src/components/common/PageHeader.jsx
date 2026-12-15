import Reveal, { Line } from './Reveal';
import LotusRule from './LotusRule';

/** Inner-page header: dark stage, arch-framed image on the right, big italic title. */
export default function PageHeader({ kicker, title, lede, children, media }) {
  return (
    <header className="grain relative overflow-hidden bg-gradient-to-b from-maroon via-charcoal to-charcoal pb-10 pt-[calc(var(--nav-h)+3rem)] sm:pb-20 sm:pt-[calc(var(--nav-h)+4rem)]">
      <div className="mx-auto grid max-w-[88rem] items-end gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          {kicker && <p className="t-kicker mb-4">{kicker}</p>}
          <h1 className="t-chapter">
            {(Array.isArray(title) ? title : [title]).map((t) => (
              <Line key={t}>{t}</Line>
            ))}
          </h1>
          {lede && <p className="t-lede mt-6 max-w-[38rem]">{lede}</p>}
          {children}
        </Reveal>
        {media && <div className="hidden lg:block">{media}</div>}
      </div>
      <LotusRule className="mx-auto mt-10 max-w-[88rem] sm:mt-14 px-5 sm:px-8" />
    </header>
  );
}
