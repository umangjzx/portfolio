import { useMemo, useState } from 'react';
import { PROJECTS } from '../../data/projects';
import type { Project } from '../../types';
import { openProject } from '../../lib/hooks';
import { isRepoLink } from '../../lib/links';
import { PROJECT_DOMAINS, getProjectDomain, matchesQuery, type ProjectDomain } from '../../lib/categories';
import { ArrowUpRight, GitHub, Search } from '../../lib/icons';
import { BentoTile, ExtLink, Reveal, SectionHead } from '../ui';
import { ProjectVisual } from '../ProjectVisual';

function FeaturedBentoCard({ p, i }: { p: Project; i: number }) {
  // Asymmetric bento layout: first project spans full 12 cols as flagship spotlight,
  // remaining four pair cleanly into 2-column luminous glass cards.
  const wide = i === 0;
  return (
    <Reveal as="li" className={wide ? 'lg:col-span-12' : 'lg:col-span-6'}>
      <BentoTile className={`group flex h-full flex-col p-6 sm:p-7 ${wide ? 'lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-8 lg:p-8' : ''}`}>
        <div className={wide ? 'lg:col-span-6 lg:order-2' : ''}>
          <button
            type="button"
            onClick={() => openProject(p.id)}
            className="block h-full w-full overflow-hidden rounded-xl border border-line/80 text-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
            aria-label={`Open the ${p.title} case study`}
            tabIndex={-1}
          >
            <ProjectVisual id={p.id} />
          </button>
        </div>

        <div className={`mt-6 flex flex-col ${wide ? 'lg:col-span-6 lg:order-1 lg:mt-0' : ''}`}>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span className="rounded-md bg-accent-soft px-2 py-0.5 font-semibold text-accent">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>{p.category}</span>
            {p.year && (
              <>
                <span aria-hidden>·</span>
                <span>{p.year}</span>
              </>
            )}
            {p.liveUrl && (
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-signal-soft px-2.5 py-0.5 text-signal">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
                Live
              </span>
            )}
          </div>

          <h3 className={`mt-3 font-display font-bold tracking-[-0.03em] text-fg ${wide ? 'text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.0]' : 'text-[clamp(1.75rem,2.8vw,2.3rem)] leading-[1.04]'}`}>
            {p.title}
          </h3>
          <p className="mt-2 text-[15px] leading-snug text-muted">{p.tagline}</p>

          {p.impact && (
            <p className="mt-4 rounded-xl border border-line bg-bg/60 p-3.5 text-sm leading-relaxed text-fg">
              {p.impact}
            </p>
          )}

          {p.metrics && (
            <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {p.metrics.slice(0, 3).map((m, idx) => (
                <div
                  key={m.label}
                  className={`min-w-0 rounded-xl border border-line/80 bg-surface/60 px-3 py-2.5 ${
                    idx === 2 ? 'col-span-2 sm:col-span-1' : ''
                  }`}
                >
                  <dd className="truncate font-display text-xl font-bold leading-none text-accent tabular-nums sm:text-2xl">
                    {m.value}
                  </dd>
                  <dt className="mt-1 truncate text-[10px] text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          )}

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {p.techStack.slice(0, wide ? 6 : 4).map((t) => (
              <li key={t} className="rounded-md border border-line bg-bg/50 px-2 py-0.5 font-mono text-[10px] text-muted">
                {t}
              </li>
            ))}
            {p.techStack.length > (wide ? 6 : 4) && (
              <li className="px-1 py-0.5 font-mono text-[10px] text-muted">
                +{p.techStack.length - (wide ? 6 : 4)}
              </li>
            )}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
            <button
              type="button"
              onClick={() => openProject(p.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg shadow-[0_0_24px_-8px_var(--accent)] transition-opacity hover:opacity-90"
            >
              Case study<span className="sr-only">: {p.title}</span>
              <ArrowUpRight width={14} height={14} />
            </button>
            {p.githubUrl && isRepoLink(p.githubUrl) && (
              <ExtLink href={p.githubUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg">
                <GitHub width={14} height={14} /> Source<span className="sr-only"> code for {p.title}</span>
              </ExtLink>
            )}
            {!p.githubUrl && <span className="font-mono text-[11px] text-muted">ProfitStory.ai (private)</span>}
            {p.liveUrl && (
              <ExtLink href={p.liveUrl} className="inline-flex items-center gap-1.5 text-sm font-medium text-signal transition-opacity hover:opacity-80">
                Live demo<span className="sr-only"> for {p.title}</span>
              </ExtLink>
            )}
          </div>
        </div>
      </BentoTile>
    </Reveal>
  );
}

const INITIAL_ARCHIVE = 12;

export function Work() {
  const featured = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const archive = useMemo(() => PROJECTS.filter((p) => !p.featured), []);

  const [domain, setDomain] = useState<ProjectDomain>('All');
  const [query, setQuery] = useState('');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: archive.length };
    for (const p of archive) {
      const d = getProjectDomain(p);
      map[d] = (map[d] ?? 0) + 1;
    }
    return map;
  }, [archive]);

  const filtered = useMemo(
    () => archive.filter((p) => (domain === 'All' || getProjectDomain(p) === domain) && matchesQuery(p, query)),
    [archive, domain, query],
  );

  const visible = showAll || domain !== 'All' || query.trim() !== '' ? filtered : filtered.slice(0, INITIAL_ARCHIVE);
  const hasMore = visible.length < filtered.length;

  return (
    <section id="work" aria-labelledby="work-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="work-title"
        index="01"
        label="Selected work"
        title={
          <>
            Flagship systems &amp; <span className="text-cyber-gradient">{archive.length} archived builds.</span>
          </>
        }
        blurb="From production AI safety to multi-agent security analysts and baseline-tested ML. Click any module for architecture, metrics, and lessons learned."
      />

      {/* Asymmetric Featured Bento Grid */}
      <ol className="grid gap-4 lg:grid-cols-12">
        {featured.map((p, i) => (
          <FeaturedBentoCard key={p.id} p={p} i={i} />
        ))}
      </ol>

      {/* Filterable Engineering Archive */}
      <Reveal className="mt-20">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-line bg-surface-elevated/80 p-5 backdrop-blur-md lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              Engineering index
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Explore all {archive.length} builds
            </h3>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
            <label className="relative flex w-full items-center sm:w-auto">
              <span className="sr-only">Filter projects by keyword</span>
              <Search width={14} height={14} className="pointer-events-none absolute left-3 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter stack, title, domain…"
                className="w-full rounded-xl border border-line bg-bg/80 py-2.5 pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent sm:w-64 sm:py-2"
              />
            </label>
            <div className="inline-flex w-fit rounded-xl border border-line bg-bg/80 p-0.5" role="group" aria-label="Layout toggle">
              {(['grid', 'list'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setView(mode)}
                  aria-pressed={view === mode}
                  className={`rounded-lg px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    view === mode ? 'bg-accent font-semibold text-accent-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="no-scrollbar -mx-1 mt-4 flex flex-nowrap gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="tablist" aria-label="Filter projects by domain">
          {PROJECT_DOMAINS.filter((d) => (counts[d] ?? 0) > 0).map((d) => {
            const active = domain === d;
            return (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setDomain(d);
                  setShowAll(false);
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-all sm:py-1.5 ${
                  active
                    ? 'border-accent bg-accent font-semibold text-accent-fg'
                    : 'border-line bg-surface/60 text-muted hover:border-line-strong hover:text-fg'
                }`}
              >
                <span>{d}</span>
                <span className={active ? 'opacity-80' : 'text-muted/70'}>{counts[d] ?? 0}</span>
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-line bg-surface/60 p-12 text-center">
            <p className="font-display text-xl font-semibold">No matching projects</p>
            <p className="mt-1 text-sm text-muted">Try clearing your search or switching domains.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDomain('All');
              }}
              className="mt-4 rounded-xl border border-line px-4 py-2 font-mono text-xs uppercase tracking-wider hover:border-accent hover:text-accent"
            >
              Reset filters
            </button>
          </div>
        ) : view === 'grid' ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.id}>
                <BentoTile className="h-full">
                  <button
                    type="button"
                    onClick={() => openProject(p.id)}
                    className="group flex h-full w-full flex-col p-5 text-left"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      <span className="truncate">{p.category}</span>
                      <span className="flex shrink-0 items-center gap-2">
                        {p.liveUrl && <span className="rounded bg-signal-soft px-1.5 py-0.5 text-signal">Live</span>}
                        {p.year && <span>{p.year}</span>}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] transition-colors group-hover:text-accent">
                      {p.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{p.tagline ?? p.description}</p>
                    {p.metrics && p.metrics[0] && (
                      <p className="mt-4 inline-flex items-baseline gap-2 self-start rounded-lg border border-line/80 bg-bg/70 px-2.5 py-1 font-mono text-[11px]">
                        <span className="font-semibold text-accent">{p.metrics[0].value}</span>
                        <span className="text-muted">{p.metrics[0].label}</span>
                      </p>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {p.techStack.slice(0, 3).map((t) => (
                          <span key={t} className="rounded-md border border-line/80 bg-bg/50 px-2 py-0.5 font-mono text-[10px] text-muted">
                            {t}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight
                        width={15}
                        height={15}
                        className="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      />
                    </div>
                  </button>
                </BentoTile>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface-elevated/70 backdrop-blur">
            {visible.map((p) => (
              <li key={p.id} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  onClick={() => openProject(p.id)}
                  className="group grid w-full grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-accent-soft/40 sm:grid-cols-[4rem_1.2fr_1fr_auto]"
                >
                  <span className="hidden font-mono text-xs text-muted sm:block">{p.year ?? '—'}</span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-display text-base font-semibold transition-colors group-hover:text-accent">
                      <span className="truncate">{p.title}</span>
                      {p.liveUrl && (
                        <span className="shrink-0 rounded bg-signal-soft px-1.5 py-0.5 font-mono text-[10px] text-signal">
                          Live
                        </span>
                      )}
                    </span>
                    <span className="block truncate text-xs text-muted">{p.tagline}</span>
                  </span>
                  <span className="hidden truncate font-mono text-[11px] text-muted sm:block">{p.category}</span>
                  <ArrowUpRight
                    width={15}
                    height={15}
                    className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-elevated px-6 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              Show all {filtered.length} archived builds (+{filtered.length - visible.length})
            </button>
          </div>
        )}
        {showAll && domain === 'All' && query.trim() === '' && filtered.length > INITIAL_ARCHIVE && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-fg"
            >
              Collapse back to {INITIAL_ARCHIVE}
            </button>
          </div>
        )}
      </Reveal>
    </section>
  );
}
