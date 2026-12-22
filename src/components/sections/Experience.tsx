import { useState } from 'react';
import { MILESTONES } from '../../data/milestones';
import { BentoTile, Reveal, SectionHead } from '../ui';

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];

type Tab = 'all' | 'work' | 'education';

export function Experience() {
  const [tab, setTab] = useState<Tab>('all');

  const main = MILESTONES.filter((m) => {
    if (tab === 'all') return m.type === 'work' || m.type === 'education';
    return m.type === tab;
  }).sort((a, b) => b.order - a.order);

  const leadership = MILESTONES.filter((m) => m.type === 'leadership').sort((a, b) => b.order - a.order);

  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="experience-title"
        index="04"
        label="Experience & education"
        title="Where I’ve built, shipped & studied."
        blurb="Six months of production AI/ML engineering alongside analytics, outreach, and an Integrated M.Sc. in Decision & Computing Sciences."
      />

      <div className="mb-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter experience timeline">
        {(
          [
            ['all', 'All Milestones'],
            ['work', 'Experience'],
            ['education', 'Education'],
          ] as [Tab, string][]
        ).map(([id, label]) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`rounded-lg border px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-all ${
                active
                  ? 'border-accent bg-accent font-semibold text-accent-fg'
                  : 'border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <ol className="grid gap-4">
        {main.map((m, i) => {
          const spotlight = m.id === 'profitstory-intern';
          return (
            <li key={`${tab}-${m.id}`} className="fade-up" style={{ ['--d' as string]: `${Math.min(i, 4) * 40}ms` }}>
              <BentoTile className={`grid gap-5 p-6 sm:p-7 md:grid-cols-[13.5rem_1fr] md:gap-8 ${spotlight ? 'border-accent/45' : ''}`}>
                <div className="flex flex-col justify-between gap-2 md:border-r md:border-line md:pr-6">
                  <div>
                    <p className="font-mono text-xs text-accent">{m.date}</p>
                    <p className="mt-1 font-display text-lg font-semibold leading-snug text-fg">{m.company}</p>
                  </div>
                  <span
                    className={`w-fit rounded-md px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      m.type === 'education'
                        ? 'bg-accent-soft text-accent'
                        : spotlight
                          ? 'bg-signal-soft text-signal'
                          : 'border border-line text-muted'
                    }`}
                  >
                    {m.type === 'education' ? 'Education' : spotlight ? 'Industry · AI/ML' : m.role ?? 'Work'}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] sm:text-2xl">{m.title}</h3>
                  <p className="mt-2.5 max-w-3xl text-[15px] leading-relaxed text-muted">{m.description}</p>
                  {m.impact && (
                    <p className="mt-4 rounded-xl border border-line bg-bg/60 p-3.5 text-sm font-medium leading-relaxed text-fg">
                      {m.impact}
                    </p>
                  )}
                  {m.achievements && m.achievements.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {m.achievements.map((a) => (
                        <li key={a} className="rounded-md bg-signal-soft px-2.5 py-1 font-mono text-[11px] text-signal">
                          ✓ {a}
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.skills && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                      {m.skills.map((s) => (
                        <li key={s} className="rounded-md border border-line bg-bg/50 px-2 py-0.5 font-mono text-[10px] text-muted">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </BentoTile>
            </li>
          );
        })}
      </ol>

      <Reveal className="mt-16">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            Leadership &amp; Community
          </h3>
          <span className="rounded-md border border-line bg-surface/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
            {leadership.length} roles
          </span>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((m) => (
            <li key={m.id}>
              <BentoTile className="flex h-full flex-col p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{m.date}</p>
                <p className="mt-2 font-display text-lg font-bold leading-snug">{m.title}</p>
                <p className="mt-0.5 font-mono text-[11px] text-accent">{m.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{firstSentence(m.description)}</p>
              </BentoTile>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
