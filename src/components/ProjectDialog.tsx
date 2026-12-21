import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { PROJECTS } from '../data/projects';
import { closeProject, openProject, useProjectHash } from '../lib/hooks';
import { GitHub } from '../lib/icons';
import { ProjectVisual } from './ProjectVisual';
import { isRepoLink } from '../lib/links';
import { ExtLink } from './ui';
import { closeDialog, showDialog } from '../lib/dialog';

/** Full case study in a side sheet, driven by the URL hash (#project/<id>) so it can be shared. */
export function ProjectDialog() {
  const id = useProjectHash();
  const ref = useRef<HTMLDialogElement>(null);
  const index = PROJECTS.findIndex((p) => p.id === id);
  const p = index >= 0 ? PROJECTS[index] : null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p) showDialog(d);
    else closeDialog(d);
    const scroller = d.querySelector<HTMLElement>('.sheet-scroll');
    if (p && scroller) scroller.scrollTop = 0;
  }, [p]);

  useEffect(() => {
    if (p) document.title = `${p.title} — case study · Umang Jaiswal`;
    else document.title = 'Umang Jaiswal — AI/ML Engineer';
  }, [p]);

  const prev = index > 0 ? PROJECTS[index - 1] : null;
  const next = index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

  return (
    <dialog
      ref={ref}
      aria-labelledby="sheet-title"
      onClose={closeProject}
      onClick={(e) => e.target === e.currentTarget && closeDialog(ref.current)}
      className="sheet ml-auto mr-0 my-0 h-dvh max-h-dvh w-full max-w-[56rem] bg-bg p-0 text-fg shadow-2xl sm:rounded-l-[28px]"
    >
      {p && (
        <div className="sheet-scroll h-full overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/90 px-6 py-4 backdrop-blur sm:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Case study · {index + 1} of {PROJECTS.length}</p>
            <button
              type="button"
              autoFocus
              onClick={() => closeDialog(ref.current)}
              className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-accent"
            >
              Close <span className="sr-only">case study</span> <kbd aria-hidden className="ml-1 font-mono text-[10px] text-muted">Esc</kbd>
            </button>
          </div>

          <article className="px-6 py-10 sm:px-10 sm:py-14">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              {p.category} · {p.year}
            </p>
            <h2 id="sheet-title" className="mt-3 font-display text-[clamp(2.8rem,7vw,5rem)] leading-[0.95]">
              {p.title}
            </h2>
            <p className="mt-3 text-xl text-muted">{p.tagline}</p>

            {p.featured && (
              <div className="mt-10">
                <ProjectVisual id={p.id} />
              </div>
            )}

            {p.metrics && (
              <dl
                className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] [&>:last-child:nth-child(odd)]:col-span-2 sm:[&>:last-child:nth-child(odd)]:col-span-1"
                style={{ '--n': Math.min(p.metrics.length, 4) } as CSSProperties}
              >
                {p.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse bg-surface p-4">
                    <dt className="mt-1 text-xs leading-snug text-muted">{m.label}</dt>
                    <dd className="font-display text-3xl leading-none">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-12 space-y-12">
              {p.problem && <Block title="The problem">{p.problem}</Block>}
              {p.solution && <Block title="What I built">{p.solution}</Block>}
              {!p.problem && !p.solution && <Block title="Overview">{p.description}</Block>}
              {p.impact && (
                <Block title="Outcome">
                  <span className="font-medium text-fg">{p.impact}</span>
                </Block>
              )}

              {p.architecture && p.architecture.length > 0 && (
                <section>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">How it’s built</h3>
                  <ol className="mt-5 space-y-3">
                    {p.architecture.map((a, i) => (
                      <li key={a} className="grid grid-cols-[2.25rem_1fr] items-start gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-full border border-line font-mono text-xs">{i + 1}</span>
                        <span className="pt-1 text-[17px] leading-relaxed">{a}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {p.lessons && p.lessons.length > 0 && (
                <section>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">What I learned</h3>
                  <ul className="mt-5 space-y-4">
                    {p.lessons.map((l) => (
                      <li key={l} className="border-l-2 border-accent pl-4 font-display text-2xl leading-snug">
                        {l}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <section>
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Stack</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.techStack.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex flex-wrap gap-3">
                {p.githubUrl && (
                  <ExtLink href={p.githubUrl} className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg">
                    <GitHub width={16} height={16} /> {isRepoLink(p.githubUrl) ? 'View source on GitHub' : 'GitHub profile'}
                  </ExtLink>
                )}
                {!p.githubUrl && <p className="text-sm text-muted">Built as an intern at ProfitStory.ai, so the code isn’t linked here.</p>}
                {p.liveUrl && (
                  <ExtLink href={p.liveUrl} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium">
                    Visit the live site
                  </ExtLink>
                )}
              </div>
            </div>
          </article>

          <nav aria-label="More case studies" className="grid grid-cols-2 border-t border-line">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && openProject(prev.id)}
              className="p-6 text-left transition-colors enabled:hover:bg-surface disabled:opacity-40 sm:p-10"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">← Previous</span>
              <span className="mt-1 block font-display text-2xl">{prev?.title ?? '—'}</span>
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && openProject(next.id)}
              className="border-l border-line p-6 text-right transition-colors enabled:hover:bg-surface disabled:opacity-40 sm:p-10"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Next →</span>
              <span className="mt-1 block font-display text-2xl">{next?.title ?? '—'}</span>
            </button>
          </nav>
        </div>
      )}
    </dialog>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 md:grid-cols-[10rem_1fr] md:gap-8">
      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted md:pt-1.5">{title}</h3>
      <p className="text-[17px] leading-relaxed text-muted">{children}</p>
    </section>
  );
}

