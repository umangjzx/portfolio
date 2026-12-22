import { useState } from 'react';
import { SKILL_GROUPS } from '../../data/skills';
import { usedIn } from '../../lib/evidence';
import { openProject } from '../../lib/hooks';
import { ArrowUpRight } from '../../lib/icons';
import { BentoTile, Reveal, SectionHead } from '../ui';

interface SkillIcon {
  id: string;
  label: string;
  /** Term(s) matched against project techStack when clicked. */
  match: string[];
}

const CORE_ICONS: SkillIcon[] = [
  // Row 1 — matches the clean 9-icon grid
  { id: 'python', label: 'Python', match: ['Python'] },
  { id: 'js', label: 'JavaScript', match: ['JavaScript'] },
  { id: 'ts', label: 'TypeScript', match: ['TypeScript'] },
  { id: 'pytorch', label: 'PyTorch', match: ['PyTorch'] },
  { id: 'tensorflow', label: 'TensorFlow', match: ['TensorFlow'] },
  { id: 'sklearn', label: 'Scikit-learn', match: ['Scikit-learn'] },
  { id: 'fastapi', label: 'FastAPI', match: ['FastAPI'] },
  { id: 'nextjs', label: 'Next.js', match: ['Next.js'] },
  { id: 'react', label: 'React', match: ['React'] },
  // Row 2
  { id: 'nodejs', label: 'Node.js', match: ['Node.js'] },
  { id: 'postgres', label: 'PostgreSQL', match: ['PostgreSQL'] },
  { id: 'mongodb', label: 'MongoDB', match: ['MongoDB'] },
  { id: 'redis', label: 'Redis', match: ['Redis'] },
  { id: 'docker', label: 'Docker', match: ['Docker'] },
  { id: 'gcp', label: 'Google Cloud', match: ['Cloud Run', 'BigQuery', 'GCP', 'Google Cloud'] },
  { id: 'git', label: 'Git', match: ['Git'] },
  { id: 'github', label: 'GitHub', match: ['GitHub Actions'] },
  { id: 'tailwind', label: 'Tailwind CSS', match: ['Tailwind CSS', 'Tailwind'] },
];

const EXTRA_ICONS: SkillIcon[] = [
  { id: 'cpp', label: 'C++', match: ['C++'] },
  { id: 'r', label: 'R', match: ['R'] },
  { id: 'bash', label: 'Bash', match: ['Bash'] },
  { id: 'flask', label: 'Flask', match: ['Flask'] },
  { id: 'django', label: 'Django', match: ['Django REST', 'Django'] },
  { id: 'sqlite', label: 'SQLite', match: ['SQLite'] },
  { id: 'express', label: 'Express', match: ['Express'] },
  { id: 'firebase', label: 'Firebase', match: ['Firebase'] },
  { id: 'linux', label: 'Linux', match: ['Linux'] },
];

export function Skills() {
  const [selected, setSelected] = useState<{ label: string; terms: string[] } | null>(null);
  const [showMore, setShowMore] = useState(false);

  const matchingProjects = selected ? usedIn(selected.terms) : [];
  const visibleIcons = showMore ? [...CORE_ICONS, ...EXTRA_ICONS] : CORE_ICONS;

  const toggleSelect = (label: string, terms: string[]) => {
    setSelected((prev) => (prev?.label === label ? null : { label, terms }));
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="skills-title"
        index="03"
        label="Tech ecosystem"
        title={
          <>
            The stack, <span className="text-cyber-gradient">with receipts.</span>
          </>
        }
        blurb="No self-rated percentages. Click any icon or tool chip below to inspect the exact projects built with it."
      />

      {/* Signature rounded-square Tech Icon Wall */}
      <Reveal className="mb-8">
        <BentoTile className="p-6 sm:p-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Core languages, AI frameworks &amp; infrastructure
            </p>
            <button
              type="button"
              onClick={() => setShowMore((v) => !v)}
              className="rounded-lg border border-line bg-bg/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {showMore ? 'Show core 18' : `+${EXTRA_ICONS.length} more tools`}
            </button>
          </div>

          <ul
            className="mx-auto grid max-w-4xl grid-cols-4 gap-2.5 sm:grid-cols-6 sm:gap-4 md:grid-cols-9"
            aria-label="Core technology icons"
          >
            {visibleIcons.map((icon) => {
              const active = selected?.label === icon.label;
              return (
                <li key={icon.id} className="flex justify-center">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSelect(icon.label, icon.match)}
                    title={`Inspect projects using ${icon.label}`}
                    className={`group flex w-full flex-col items-center gap-1.5 rounded-xl p-1 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-accent sm:gap-2 sm:rounded-2xl sm:p-1.5 ${
                      active ? 'bg-accent-soft ring-2 ring-accent' : ''
                    }`}
                  >
                    <span
                      className={`grid aspect-square w-12 place-items-center overflow-hidden rounded-[12px] transition-all duration-300 sm:w-14 sm:rounded-[14px] md:w-16 ${
                        active
                          ? 'shadow-[0_0_24px_-4px_var(--accent)] scale-105'
                          : 'shadow-[0_10px_24px_-12px_rgba(0,0,0,0.65)] group-hover:shadow-[0_14px_30px_-10px_rgba(34,211,238,0.45)]'
                      }`}
                    >
                      <img
                        src={`/skills/${icon.id}.svg`}
                        alt={icon.label}
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </span>
                    <span
                      className={`max-w-full truncate font-mono text-[9.5px] leading-tight transition-colors sm:text-[10px] ${
                        active ? 'font-semibold text-accent' : 'text-muted group-hover:text-fg'
                      }`}
                    >
                      {icon.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {selected && (
            <div className="mt-8 rounded-xl border border-accent/45 bg-accent-soft p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-fg">
                  Projects using{' '}
                  <span className="rounded-md bg-accent px-2 py-0.5 font-mono text-xs font-semibold text-accent-fg">
                    {selected.label}
                  </span>{' '}
                  <span className="ml-1 font-mono text-xs text-muted">({matchingProjects.length})</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-fg"
                >
                  Clear ×
                </button>
              </div>
              {matchingProjects.length === 0 ? (
                <p className="mt-3 text-sm text-muted">
                  Used in coursework, production infrastructure, or foundational practice.
                </p>
              ) : (
                <div className="mt-4 flex flex-wrap gap-2">
                  {matchingProjects.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => openProject(p.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:border-accent hover:text-accent"
                    >
                      {p.title}
                      <ArrowUpRight width={12} height={12} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </BentoTile>
      </Reveal>

      {/* Full domain breakdown for concepts & tools beyond logo icons */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => {
          const proof = usedIn(g.items).slice(0, 3);
          return (
            <Reveal key={g.label} delay={Math.min(i, 5) * 40}>
              <BentoTile className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between gap-3 border-b border-line pb-3.5">
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em]">{g.label}</h3>
                  <span className="rounded bg-bg/80 px-2 py-0.5 font-mono text-[10px] text-accent">
                    {g.items.length}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((s) => {
                    const core = g.core?.includes(s);
                    const active = selected?.label === s;
                    return (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => toggleSelect(s, [s])}
                          aria-pressed={active}
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-all ${
                            active
                              ? 'bg-accent font-semibold text-accent-fg shadow-[0_0_16px_-4px_var(--accent)]'
                              : core
                                ? 'border border-accent/40 bg-accent-soft font-medium text-accent hover:bg-accent hover:text-accent-fg'
                                : 'border border-line bg-bg/50 text-muted hover:border-line-strong hover:text-fg'
                          }`}
                        >
                          {s}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {proof.length > 0 && (
                  <p className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-5 font-mono text-[10px] text-muted">
                    <span className="uppercase tracking-wider text-accent">Proof →</span>
                    {proof.map((p, j) => (
                      <span key={p.id}>
                        <button
                          type="button"
                          onClick={() => openProject(p.id)}
                          className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {p.title}
                        </button>
                        {j < proof.length - 1 && <span aria-hidden>,</span>}
                      </span>
                    ))}
                  </p>
                )}
              </BentoTile>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
