import { SKILL_GROUPS } from '../../data/skills';
import { usedIn } from '../../lib/evidence';
import { openProject } from '../../lib/hooks';
import { Reveal, SectionHead } from '../ui';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap py-24 sm:py-32">
      <SectionHead
        id="skills-title"
        index="03"
        label="Skills"
        title="The toolkit, with receipts."
        blurb="No self-rated percentages. Highlighted tools are the ones I reach for first, and each group links to the projects where I actually used it."
      />
      <div className="border-b border-line">
        {SKILL_GROUPS.map((g, i) => {
          const proof = usedIn(g.items).slice(0, 4);
          return (
            <Reveal key={g.label} delay={Math.min(i, 3) * 40} className="grid gap-5 border-t border-line py-7 md:grid-cols-[minmax(10rem,14rem)_1fr] md:gap-10">
              <div>
                <h3 className="text-lg font-semibold">{g.label}</h3>
                <p className="mt-1 font-mono text-[11px] text-muted">{g.items.length} tools</p>
              </div>
              <div>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => {
                    const core = g.core?.includes(s);
                    return (
                      <li key={s} className={`rounded-full px-3.5 py-1.5 text-sm ${core ? 'bg-fg font-medium text-bg' : 'border border-line'}`}>
                        {s}
                      </li>
                    );
                  })}
                </ul>
                {proof.length > 0 && (
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted">
                    <span className="font-mono text-[11px] uppercase tracking-wider">Used in</span>
                    {proof.map((p, j) => (
                      <span key={p.id}>
                        <button type="button" onClick={() => openProject(p.id)} className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                          {p.title}
                        </button>
                        {j < proof.length - 1 && <span aria-hidden>,</span>}
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
