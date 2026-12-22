import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { closeProject, copyText, openProject, useProjectHash } from '../lib/hooks';
import { getProjectDomain } from '../lib/categories';
import { Check, Copy, GitHub } from '../lib/icons';
import { ProjectVisual } from './ProjectVisual';
import { isRepoLink } from '../lib/links';
import { ExtLink } from './ui';
import { closeDialog, showDialog } from '../lib/dialog';

/** Full case study in an editorial side sheet, deep-linked via #project/<id> with arrow-key navigation. */
export function ProjectDialog() {
  const id = useProjectHash();
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const index = PROJECTS.findIndex((p) => p.id === id);
  const p = index >= 0 ? PROJECTS[index] : null;

  const prev = index > 0 ? PROJECTS[index - 1] : null;
  const next = index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null;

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

  useEffect(() => {
    if (!p) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' && prev) openProject(prev.id);
      if (e.key === 'ArrowRight' && next) openProject(next.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [p, prev, next]);

  const handleCopyLink = async () => {
    if (!p) return;
    const ok = await copyText(`${window.location.origin}${window.location.pathname}#project/${p.id}`);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="sheet-title"
      onClose={closeProject}
      onClick={(e) => e.target === e.currentTarget && closeDialog(ref.current)}
      className="sheet my-0 ml-auto mr-0 h-dvh max-h-dvh w-full max-w-[58rem] border-l border-line bg-bg p-0 text-fg shadow-[0_0_90px_-10px_rgba(0,0,0,0.45)] sm:rounded-l-[28px]"
    >
      {p && (
        <div className="sheet-scroll h-full overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-bg/92 px-6 py-4 backdrop-blur-md sm:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Case study · {String(index + 1).padStart(2, '0')} / {PROJECTS.length}
              </p>
              <span className="hidden rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent sm:inline-block">
                {getProjectDomain(p)}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-fg"
                aria-label="Copy link to this case study"
              >
                {copied ? <Check width={13} height={13} className="text-signal" /> : <Copy width={13} height={13} />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
              </button>
              <span role="status" aria-live="polite" className="sr-only">
                {copied ? 'Case study link copied to clipboard' : ''}
              </span>
              <button
                type="button"
                autoFocus
                onClick={() => closeDialog(ref.current)}
                className="rounded-full border border-line bg-surface-elevated px-4 py-1.5 text-sm font-medium transition-colors hover:border-accent"
              >
                Close <span className="sr-only">case study</span>{' '}
                <kbd aria-hidden className="ml-1 hidden font-mono text-[10px] text-muted sm:inline">
                  Esc
                </kbd>
              </button>
            </div>
          </div>

          <article className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <span>{p.category}</span>
              {p.year && (
                <>
                  <span aria-hidden className="text-muted">·</span>
                  <span className="text-muted">{p.year}</span>
                </>
              )}
              {p.liveUrl && (
                <span className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-signal-soft px-2.5 py-0.5 text-[10px] tracking-wider text-signal">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
                  Live demo
                </span>
              )}
            </div>

            <h2 id="sheet-title" className="mt-3 font-display text-[clamp(2.8rem,7vw,4.8rem)] leading-[0.94] tracking-[-0.02em]">
              {p.title}
            </h2>
            <p className="mt-3 max-w-2xl text-xl leading-snug text-muted">{p.tagline}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {p.githubUrl && (
                <ExtLink href={p.githubUrl} className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-88">
                  <GitHub width={15} height={15} /> {isRepoLink(p.githubUrl) ? 'View source on GitHub' : 'GitHub profile'}
                </ExtLink>
              )}
              {p.liveUrl && (
                <ExtLink href={p.liveUrl} className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal-soft px-5 py-2.5 text-sm font-medium text-signal transition-colors hover:border-signal">
                  Visit the live site
                </ExtLink>
              )}
              {!p.githubUrl && (
                <span className="rounded-full border border-line bg-surface px-4 py-2 text-xs text-muted">
                  Proprietary client work at ProfitStory.ai
                </span>
              )}
            </div>

            <ProjectVisual id={p.id} className="mt-10" />

            {p.metrics && p.metrics.length > 0 && (
              <dl
                className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:[grid-template-columns:repeat(var(--n),minmax(0,1fr))] [&>:last-child:nth-child(odd)]:col-span-2 sm:[&>:last-child:nth-child(odd)]:col-span-1"
                style={{ '--n': Math.min(p.metrics.length, 4) } as CSSProperties}
              >
                {p.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse bg-surface-elevated p-5">
                    <dt className="mt-1.5 text-xs leading-snug text-muted">{m.label}</dt>
                    <dd className="font-display text-3xl leading-none tabular-nums">{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-12 space-y-12">
              {p.problem && <Block title="The problem">{p.problem}</Block>}
              {p.solution && <Block title="What I built">{p.solution}</Block>}
              {!p.problem && !p.solution && <Block title="Overview">{p.description}</Block>}
              {p.impact && (
                <section className="rounded-2xl border border-accent/30 bg-accent-soft/45 p-6 sm:p-7">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">Outcome</h3>
                  <p className="mt-2.5 text-[17px] font-medium leading-relaxed text-fg">{p.impact}</p>
                </section>
              )}

              {p.architecture && p.architecture.length > 0 && (
                <section>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">How it’s built</h3>
                  <ol className="mt-5 space-y-3">
                    {p.architecture.map((a, i) => (
                      <li key={a} className="grid grid-cols-[2.25rem_1fr] items-start gap-3.5 rounded-xl border border-line bg-surface-elevated p-4">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft font-mono text-xs font-medium text-accent">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="pt-1 text-[16px] leading-relaxed">{a}</span>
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
                      <li key={l} className="border-l-2 border-accent pl-5 font-display text-[1.65rem] leading-snug">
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
                    <li key={t} className="rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>

          <nav aria-label="More case studies" className="grid grid-cols-2 border-t border-line bg-surface/60 pb-[env(safe-area-inset-bottom)]">
            <button
              type="button"
              disabled={!prev}
              onClick={() => prev && openProject(prev.id)}
              className="p-6 text-left transition-colors enabled:hover:bg-surface-elevated disabled:opacity-35 sm:p-9"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">← Previous</span>
              <span className="mt-1 block truncate font-display text-2xl">{prev?.title ?? '—'}</span>
            </button>
            <button
              type="button"
              disabled={!next}
              onClick={() => next && openProject(next.id)}
              className="border-l border-line p-6 text-right transition-colors enabled:hover:bg-surface-elevated disabled:opacity-35 sm:p-9"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Next →</span>
              <span className="mt-1 block truncate font-display text-2xl">{next?.title ?? '—'}</span>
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
