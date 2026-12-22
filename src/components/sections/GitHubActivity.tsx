import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/profile';
import { GitHubError, LANGUAGE_COLORS, loadGitHub, relativeTime, type GitHubSnapshot } from '../../lib/github';
import { ArrowUpRight, GitHub } from '../../lib/icons';
import { BentoTile, ExtLink, Reveal, SectionHead } from '../ui';

type State = { kind: 'idle' } | { kind: 'ready'; data: GitHubSnapshot } | { kind: 'error'; message: string };

/** Live data from the GitHub REST API, fetched only when the section approaches the viewport. */
export function GitHubActivity() {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<State>({ kind: 'idle' });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctrl = new AbortController();
    const load = () =>
      loadGitHub(PROFILE.githubUser, ctrl.signal)
        .then((data) => setState({ kind: 'ready', data }))
        .catch((e: unknown) => {
          if (ctrl.signal.aborted) return;
          const message =
            e instanceof GitHubError && e.rateLimited
              ? `GitHub’s public API limit was reached for your network${e.resetAt ? `; it resets at ${new Date(e.resetAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}.`
              : 'GitHub couldn’t be reached right now.';
          setState({ kind: 'error', message });
        });

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => ctrl.abort();
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ctrl.abort();
    };
  }, []);

  return (
    <section
      ref={ref}
      id="github"
      aria-labelledby="github-title"
      aria-busy={state.kind === 'idle'}
      className="wrap py-20 sm:py-28"
    >
      <SectionHead
        id="github-title"
        index="07"
        label="GitHub live"
        title="Shipping in public."
        blurb="Live from the GitHub API each visit (cached 30 min). Every number and commit timestamp is real."
      />
      {state.kind === 'idle' && <Skeleton />}
      {state.kind === 'error' && (
        <BentoTile className="p-8">
          <div role="alert">
            <p className="font-display text-xl font-semibold">{state.message}</p>
            <p className="mt-2 text-sm text-muted">Everything is still accessible directly on GitHub.</p>
            <ExtLink href={PROFILE.github} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg">
              <GitHub width={15} height={15} /> Open github.com/{PROFILE.githubUser}
            </ExtLink>
          </div>
        </BentoTile>
      )}
      {state.kind === 'ready' && <Ready data={state.data} />}
    </section>
  );
}

function Ready({ data }: { data: GitHubSnapshot }) {
  const total = data.languages.reduce((a, l) => a + l.count, 0) || 1;
  const top = data.languages.slice(0, 6);
  const other = data.languages.slice(6).reduce((a, l) => a + l.count, 0);
  const stats = [
    { v: String(data.publicRepos), l: 'Public repos' },
    { v: String(data.languages.length), l: 'Languages' },
    { v: data.lastPush ? relativeTime(data.lastPush) : '—', l: 'Last push' },
    { v: String(data.since), l: 'Since' },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <Reveal className="flex flex-col gap-4 lg:col-span-5">
        <dl className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <BentoTile key={s.l} className="flex flex-col-reverse p-5">
              <dt className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted">{s.l}</dt>
              <dd className="font-display text-[1.75rem] font-bold leading-none text-accent tabular-nums sm:text-3xl">{s.v}</dd>
            </BentoTile>
          ))}
        </dl>

        <BentoTile className="p-6">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Languages by repo count
          </h3>
          <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-line" role="img" aria-label={top.map((l) => `${l.name} ${l.count}`).join(', ')}>
            {top.map((l) => (
              <span key={l.name} style={{ width: `${(l.count / total) * 100}%`, background: LANGUAGE_COLORS[l.name] ?? 'var(--accent)' }} />
            ))}
            {other > 0 && <span style={{ width: `${(other / total) * 100}%` }} className="bg-muted/40" />}
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {top.map((l) => (
              <li key={l.name} className="flex items-center gap-2">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: LANGUAGE_COLORS[l.name] ?? 'var(--accent)' }} />
                <span className="truncate">{l.name}</span>
                <span className="ml-auto font-mono text-xs text-muted tabular-nums">{l.count}</span>
              </li>
            ))}
          </ul>
        </BentoTile>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={60}>
        <BentoTile className="p-6">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Recently pushed</h3>
            <ExtLink href={data.profileUrl} className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline">
              All {data.publicRepos} repos
            </ExtLink>
          </div>
          <ul className="divide-y divide-line">
            {data.recent.map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 rounded-xl py-3.5 transition-colors hover:bg-accent-soft/40 sm:px-3"
                >
                  <span className="min-w-0">
                    <span className="flex items-center gap-2 font-display font-semibold transition-colors group-hover:text-accent">
                      <span className="truncate">{r.name}</span>
                      <ArrowUpRight width={13} height={13} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 flex items-center gap-3 text-xs text-muted">
                      {r.language && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono">
                          <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: LANGUAGE_COLORS[r.language] ?? 'var(--accent)' }} />
                          {r.language}
                        </span>
                      )}
                      <span className="truncate">{r.description ?? 'No description'}</span>
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-muted">{relativeTime(r.pushedAt)}</span>
                  <span className="sr-only"> (opens GitHub in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </BentoTile>
      </Reveal>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-12" aria-label="Loading GitHub activity">
      <div className="space-y-4 lg:col-span-5">
        <div className="skeleton h-44" />
        <div className="skeleton h-32" />
      </div>
      <BentoTile className="space-y-3 p-6 lg:col-span-7">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton h-12" />
        ))}
      </BentoTile>
    </div>
  );
}
