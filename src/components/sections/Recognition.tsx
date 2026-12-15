import { AWARDS, PUBLICATIONS } from '../../data/recognition';
import { Reveal, SectionHead } from '../ui';

export function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="wrap py-24 sm:py-32">
      <SectionHead
        id="recognition-title"
        index="05"
        label="Recognition"
        title="Awards & publications."
        blurb="Four hackathon placings between April 2025 and January 2026, and two papers on applied AI."
      />
      <ul className="grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((a, i) => {
          const top = a.rank === 1;
          return (
            <Reveal as="li" key={a.event} delay={i * 60} className={`flex min-h-64 flex-col p-7 ${top ? 'bg-accent text-accent-fg' : 'bg-bg'}`}>
              <p className={`font-mono text-[11px] uppercase tracking-wider ${top ? 'opacity-80' : 'text-muted'}`}>{a.date}</p>
              <p className="mt-auto font-display text-[2.6rem] leading-none">{a.place}</p>
              <p className="mt-4 font-semibold">{a.event}</p>
              <p className={`mt-1 text-sm ${top ? 'opacity-80' : 'text-muted'}`}>{a.host}</p>
            </Reveal>
          );
        })}
      </ul>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Publications</h3>
      </Reveal>
      <ul className="mt-5 border-t border-line">
        {PUBLICATIONS.map((p, i) => (
          <Reveal as="li" key={p.title} delay={i * 60} className="grid gap-3 border-b border-line py-7 md:grid-cols-[10rem_1fr_auto] md:items-baseline md:gap-8">
            <span className="font-mono text-xs text-muted">{p.date}</span>
            <div>
              <p className="font-display text-[clamp(1.5rem,2.4vw,2.2rem)] leading-tight">{p.title}</p>
              <p className="mt-1 text-sm text-muted">{p.venue}</p>
            </div>
            {p.note ? (
              <span className="justify-self-start rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">{p.note}</span>
            ) : (
              <span />
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
