import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/profile';
import { GitHubError, LANGUAGE_COLORS, loadGitHub, relativeTime, type GitHubSnapshot } from '../../lib/github';
import { GitHub } from '../../lib/icons';
import { ExtLink, Reveal, SectionHead } from '../ui';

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
    <section ref={ref} id="github" aria-labelledby="github-title" aria-busy={state.kind === 'idle'} className="border-y border-line bg-surface/60 py-24 sm:py-32">
      <div className="wrap">
        <SectionHead
          id="github-title"
          index="06"
          label="GitHub"
          title="Still shipping, in public."
          blurb="Live from the GitHub API each time you visit (cached for 30 minutes). Nothing on this panel is typed in by hand."
        />
        {state.kind === 'idle' && <Skeleton />}
        {state.kind === 'error' && (
          <div role="alert" className="rounded-2xl border border-line bg-bg p-8">
            <p className="text-lg font-medium">{state.message}</p>
            <p className="mt-2 text-muted">Everything is still there on GitHub itself.</p>
            <ExtLink href={PROFILE.github} className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg">
              <GitHub width={15} height={15} /> Open github.com/{PROFILE.githubUser}
            </ExtLink>
          </div>
        )}
        {state.kind === 'ready' && <Ready data={state.data} />}
      </div>
    </section>
  );
}

function Ready({ data }: { data: GitHubSnapshot }) {
  const total = data.languages.reduce((a, l) => a + l.count, 0) || 1;
  const top = data.languages.slice(0, 6);
  const other = data.languages.slice(6).reduce((a, l) => a + l.count, 0);
  const stats = [
    { v: String(data.publicRepos), l: 'public repositories' },
    { v: String(data.languages.length), l: 'languages across own repos' },
    { v: data.lastPush ? relativeTime(data.lastPush) : '—', l: 'last push' },
    { v: String(data.since), l: 'on GitHub since' },
  ];
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-5">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {stats.map((s) => (
            <div key={s.l} className="flex flex-col-reverse bg-bg p-5">
              <dt className="mt-1 text-sm text-muted">{s.l}</dt>
              <dd className="font-display text-[1.7rem] leading-[1.05] sm:text-4xl sm:leading-none">{s.v}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.16em] text-muted">Languages, by number of repositories</h3>
        <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label={top.map((l) => `${l.name} ${l.count}`).join(', ')}>
          {top.map((l) => (
            <span key={l.name} style={{ width: `${(l.count / total) * 100}%`, background: LANGUAGE_COLORS[l.name] ?? 'var(--muted)' }} />
          ))}
          {other > 0 && <span style={{ width: `${(other / total) * 100}%` }} className="bg-muted/40" />}
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {top.map((l) => (
            <li key={l.name} className="flex items-center gap-2">
              <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: LANGUAGE_COLORS[l.name] ?? 'var(--muted)' }} />
              {l.name} <span className="ml-auto font-mono text-xs text-muted">{l.count}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="lg:col-span-7" delay={80}>
        <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Recently pushed</h3>
        <ul className="mt-4 border-t border-line">
          {data.recent.map((r) => (
            <li key={r.name} className="border-b border-line">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-bg sm:px-3">
                <span className="min-w-0">
                  <span className="block truncate font-medium transition-colors group-hover:text-accent">{r.name}</span>
                  <span className="mt-0.5 flex items-center gap-3 text-sm text-muted">
                    {r.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: LANGUAGE_COLORS[r.language] ?? 'var(--muted)' }} />
                        {r.language}
                      </span>
                    )}
                    <span className="truncate">{r.description ?? 'No description'}</span>
                  </span>
                </span>
                <span className="font-mono text-xs text-muted">{relativeTime(r.pushedAt)}</span>
                <span className="sr-only"> (opens GitHub in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <ExtLink href={data.profileUrl} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
          All {data.publicRepos} repositories on GitHub
        </ExtLink>
      </Reveal>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-12 lg:grid-cols-12" aria-label="Loading GitHub activity">
      <div className="space-y-4 lg:col-span-5">
        <div className="skeleton h-48" />
        <div className="skeleton h-3" />
        <div className="skeleton h-16" />
      </div>
      <div className="space-y-3 lg:col-span-7">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="skeleton h-12" />
        ))}
      </div>
    </div>
  );
}
