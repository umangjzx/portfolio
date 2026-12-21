import { MILESTONES } from '../../data/milestones';
import { Reveal, SectionHead } from '../ui';

const firstSentence = (s: string) => s.split(/(?<=\.)\s/)[0];

export function Experience() {
  const main = MILESTONES.filter((m) => m.type === 'work' || m.type === 'education').sort((a, b) => b.order - a.order);
  const leadership = MILESTONES.filter((m) => m.type === 'leadership').sort((a, b) => b.order - a.order);
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-y border-line bg-surface/60 py-24 sm:py-32">
      <div className="wrap">
        <SectionHead id="experience-title" index="04" label="Experience" title="Where I’ve worked and studied." />

        <ol className="relative">
          <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line md:left-[calc(14rem+2.5rem+5px)]" />
          {main.map((m, i) => (
            <Reveal as="li" key={m.id} delay={Math.min(i, 3) * 50} className="relative grid gap-2 pb-12 pl-8 last:pb-0 md:grid-cols-[14rem_1fr] md:gap-10 md:pl-0">
              <div className="md:pt-1 md:text-right">
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{m.date}</p>
                <p className="mt-1 text-sm font-medium">{m.company}</p>
              </div>
              <div className="relative md:pl-10">
                <span
                  aria-hidden
                  className={`absolute -left-8 top-2 h-[11px] w-[11px] rounded-full ring-4 ring-surface md:left-0 ${i === 0 ? 'bg-accent' : 'border border-muted bg-surface'}`}
                />
                {m.type === 'education' && (
                  <span className="mb-2 inline-block rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">Education</span>
                )}
                <h3 className="text-xl font-semibold sm:text-2xl">{m.title}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted">{m.description}</p>
                {m.impact && <p className="mt-3 max-w-3xl font-medium leading-snug">{m.impact}</p>}
                {m.skills && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills used">
                    {m.skills.map((s) => (
                      <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-24">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Leadership & community</h3>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((m) => (
              <li key={m.id} className="bg-bg p-6">
                <p className="font-mono text-[11px] text-muted">{m.date}</p>
                <p className="mt-2 font-semibold">{m.title}</p>
                <p className="text-sm text-accent">{m.company}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{firstSentence(m.description)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
