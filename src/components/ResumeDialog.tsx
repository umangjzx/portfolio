import { useEffect, useRef } from 'react';
import { PROFILE } from '../data/profile';
import { MILESTONES } from '../data/milestones';
import { AWARDS, CERTIFICATIONS, PUBLICATIONS } from '../data/recognition';
import { SKILL_GROUPS } from '../data/skills';
import { PROJECTS } from '../data/projects';
import { closeDialog, showDialog } from '../lib/dialog';
import { ArrowUpRight, Download } from '../lib/icons';

/** Interactive in-page resume preview with direct download of the original PDF. */
export function ResumeDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      if (ref.current && !ref.current.open) showDialog(ref.current);
    };
    window.addEventListener('open-resume', open);
    return () => window.removeEventListener('open-resume', open);
  }, []);

  const experience = MILESTONES.filter((m) => m.type === 'work').sort((a, b) => b.order - a.order);
  const education = MILESTONES.filter((m) => m.type === 'education').sort((a, b) => b.order - a.order);
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 4);

  return (
    <dialog
      ref={ref}
      aria-labelledby="resume-title"
      onClick={(e) => e.target === e.currentTarget && closeDialog(ref.current)}
      className="sheet my-0 ml-auto mr-0 h-dvh max-h-dvh w-full max-w-[54rem] border-l border-line bg-bg p-0 text-fg shadow-[0_0_90px_-10px_rgba(0,0,0,0.45)] sm:rounded-l-[28px]"
    >
      <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/92 px-6 py-4 backdrop-blur-md sm:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Interactive Resume Preview
          </p>
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-1.5 text-xs font-medium text-bg transition-opacity hover:opacity-88"
            >
              <Download width={13} height={13} /> Download PDF
            </a>
            <button
              type="button"
              autoFocus
              onClick={() => closeDialog(ref.current)}
              className="rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-accent"
            >
              Close
            </button>
          </div>
        </div>

        <article className="mx-auto w-full max-w-[46rem] px-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:px-10">
          <header className="border-b border-line pb-6">
            <h2 id="resume-title" className="font-display text-4xl leading-none sm:text-5xl">
              {PROFILE.fullName}
            </h2>
            <p className="mt-2 text-sm font-medium text-accent">
              M.Sc. Decision and Computing Sciences (Integrated) · AI/ML Engineer
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
              <span>{PROFILE.email}</span>
              <span>+91 80984 68572</span>
              <span>{PROFILE.location}</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-fg underline decoration-line underline-offset-2 hover:text-accent"
              >
                LinkedIn <ArrowUpRight width={11} height={11} />
              </a>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{PROFILE.oneLiner}</p>
          </header>

          <section className="mt-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Experience
            </h3>
            <ul className="mt-4 space-y-5">
              {experience.map((m) => (
                <li key={m.id} className="border-l-2 border-line pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-fg">
                      {m.title} · <span className="font-normal text-muted">{m.company}</span>
                    </p>
                    <span className="font-mono text-[11px] text-muted">{m.date}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.description}</p>
                  {m.impact && <p className="mt-1.5 text-sm font-medium text-fg">{m.impact}</p>}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-line pt-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Education
            </h3>
            <ul className="mt-4 space-y-3">
              {education.map((e) => (
                <li key={e.id} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-semibold text-fg">{e.title}</p>
                    <p className="text-sm text-muted">
                      {e.company} {e.impact ? `· ${e.impact}` : ''}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-muted">{e.date}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-line pt-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Key Technical Skills
            </h3>
            <dl className="mt-4 space-y-2.5 text-sm">
              {SKILL_GROUPS.map((g) => (
                <div key={g.label} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-4">
                  <dt className="font-medium text-fg">{g.label}</dt>
                  <dd className="text-muted">{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8 border-t border-line pt-7">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Selected Projects
            </h3>
            <ul className="mt-4 space-y-4">
              {featured.map((p) => (
                <li key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-fg">{p.title}</p>
                    <span className="font-mono text-[11px] text-muted">{p.category} · {p.year}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{p.impact ?? p.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 grid gap-8 border-t border-line pt-7 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Awards
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {AWARDS.map((a) => (
                  <li key={a.event}>
                    <span className="font-medium text-fg">{a.place}</span> — {a.event}{' '}
                    <span className="text-muted">({a.date})</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                Publications &amp; Certs
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {PUBLICATIONS.map((p) => (
                  <li key={p.title}>
                    <span className="font-medium text-fg">{p.venue}</span> ({p.date})
                    {p.note ? ` · ${p.note}` : ''}
                  </li>
                ))}
                <li className="pt-1 text-muted">
                  HackerRank: {CERTIFICATIONS.map((c) => c.name).join(', ')}
                </li>
              </ul>
            </div>
          </section>
        </article>
      </div>
    </dialog>
  );
}
