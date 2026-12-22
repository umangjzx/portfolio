import { AWARDS, CERTIFICATIONS, PUBLICATIONS } from '../../data/recognition';
import { BentoTile, Reveal, SectionHead } from '../ui';

export function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="recognition-title"
        index="06"
        label="Recognition"
        title="Awards & publications."
        blurb="Four hackathon placings between April 2025 and January 2026, two applied AI papers, and verified foundational credentials."
      />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((a, i) => {
          const top = a.rank === 1;
          return (
            <Reveal as="li" key={a.event} delay={i * 50}>
              <BentoTile
                className={`flex min-h-[15.5rem] flex-col p-6 ${
                  top ? 'border-accent/60 bg-accent/12 shadow-[0_0_40px_-18px_var(--accent)]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{a.date}</p>
                  {top && (
                    <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-fg">
                      1st Place
                    </span>
                  )}
                </div>
                <p className={`mt-auto font-display text-[2.2rem] font-bold leading-none tracking-[-0.03em] ${top ? 'text-accent' : 'text-fg'}`}>
                  {a.place}
                </p>
                <p className="mt-3 font-display text-lg font-semibold leading-snug">{a.event}</p>
                <p className="mt-1 text-xs text-muted">{a.host}</p>
              </BentoTile>
            </Reveal>
          );
        })}
      </ul>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {PUBLICATIONS.map((p, i) => (
          <Reveal key={p.title} delay={i * 55}>
            <BentoTile className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-muted">{p.date}</span>
                {p.note && (
                  <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    p.note.includes('Scopus') ? 'bg-accent-soft text-accent' : 'bg-signal-soft text-signal'
                  }`}>
                    {p.note}
                  </span>
                )}
              </div>
              <p className="mt-4 font-display text-[clamp(1.35rem,2vw,1.7rem)] font-bold leading-tight tracking-[-0.02em] text-fg">
                {p.title}
              </p>
              <p className="mt-auto pt-4 font-mono text-xs text-muted">{p.venue}</p>
            </BentoTile>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-4">
        <BentoTile className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Foundational certifications</span>
          <ul className="flex flex-wrap gap-2">
            {CERTIFICATIONS.map((c) => (
              <li key={c.name} className="rounded-lg border border-line bg-bg/60 px-3 py-1 font-mono text-[11px] text-muted">
                <span className="font-medium text-fg">{c.name}</span> · {c.issuer}
              </li>
            ))}
          </ul>
        </BentoTile>
      </Reveal>
    </section>
  );
}
