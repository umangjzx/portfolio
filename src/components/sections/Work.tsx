import { PROJECTS } from '../../data/projects';
import type { Project } from '../../types';
import { openProject } from '../../lib/hooks';
import { isRepoLink } from '../../lib/links';
import { ArrowUpRight, GitHub } from '../../lib/icons';
import { ExtLink, Reveal, SectionHead } from '../ui';
import { ProjectVisual } from '../ProjectVisual';

function CaseStudy({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <Reveal as="li">
      <article className="group grid items-stretch gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
          <button
            type="button"
            onClick={() => openProject(p.id)}
            className="block h-full w-full overflow-hidden rounded-[24px] text-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
            aria-label={`Open the ${p.title} case study`}
            tabIndex={-1}
          >
            <ProjectVisual id={p.id} />
          </button>
        </div>
        <div className="flex flex-col lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <span className="text-accent">{String(i + 1).padStart(2, '0')}</span> · {p.category} · {p.year}
          </p>
          <h3 className="mt-4 font-display text-[clamp(2.4rem,4.2vw,4rem)] leading-[0.95]">{p.title}</h3>
          <p className="mt-3 text-lg text-muted">{p.tagline}</p>
          {p.impact && <p className="mt-6 border-l-2 border-accent pl-4 text-[17px] font-medium leading-snug">{p.impact}</p>}
          {p.metrics && (
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              {p.metrics.slice(0, 3).map((m) => (
                <div key={m.label}>
                  <dd className="font-display text-3xl leading-none">{m.value}</dd>
                  <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
            <button
              type="button"
              onClick={() => openProject(p.id)}
              className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
            >
              Read the case study<span className="sr-only">: {p.title}</span> <ArrowUpRight width={15} height={15} />
            </button>
            {p.githubUrl && isRepoLink(p.githubUrl) && (
              <ExtLink href={p.githubUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
                <GitHub width={15} height={15} /> Source<span className="sr-only"> code for {p.title}</span>
              </ExtLink>
            )}
            {!p.githubUrl && <span className="text-sm text-muted">Client work at ProfitStory.ai</span>}
            {p.liveUrl && (
              <ExtLink href={p.liveUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
                Live site<span className="sr-only"> for {p.title}</span>
              </ExtLink>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);
  return (
    <section id="work" aria-labelledby="work-title" className="wrap py-24 sm:py-32">
      <SectionHead
        id="work-title"
        index="01"
        label="Selected work"
        title={<>Things that shipped, and the thinking behind them.</>}
        blurb="Five case studies, from production AI safety to agents that cite their evidence and wait for a human to approve. Open any of them for the architecture, the trade-offs and what I learned."
      />
      <ol className="space-y-16 sm:space-y-24">{featured.map((p, i) => <CaseStudy key={p.id} p={p} i={i} />)}</ol>

      <Reveal className="mt-28">
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-4xl sm:text-5xl">Project index</h3>
          <span className="font-mono text-xs text-muted">{rest.length} more · tap any row for details</span>
        </div>
        <ul className="border-t border-line">
          {rest.map((p) => (
            <li key={p.id} className="border-b border-line">
              <button
                type="button"
                onClick={() => openProject(p.id)}
                className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 text-left transition-colors hover:bg-surface sm:grid-cols-[4rem_1.3fr_1fr_auto] sm:px-3"
              >
                <span className="font-mono text-xs text-muted">{p.year}</span>
                <span>
                  <span className="block text-lg font-medium transition-colors group-hover:text-accent">{p.title}</span>
                  <span className="block text-sm text-muted">{p.tagline}</span>
                </span>
                <span className="hidden font-mono text-xs text-muted sm:block">{p.category}</span>
                <ArrowUpRight
                  width={18}
                  height={18}
                  className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </button>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
