/**
 * Live GitHub data from the public REST API (no token, 60 requests/hour per visitor IP).
 * Results are cached in sessionStorage for 30 minutes so normal browsing costs 2 requests.
 * Nothing here is ever invented: if the API fails, the UI says so and links to GitHub.
 */

export interface RawUser {
  public_repos: number;
  followers: number;
  created_at: string;
  html_url: string;
}

export interface RawRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  homepage: string | null;
  fork: boolean;
  archived?: boolean;
}

export interface RepoSummary {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
  homepage: string | null;
}

export interface GitHubSnapshot {
  profileUrl: string;
  publicRepos: number;
  followers: number;
  since: number;
  ownRepos: number;
  languages: { name: string; count: number }[];
  lastPush: string | null;
  recent: RepoSummary[];
  fetchedAt: number;
}

export class GitHubError extends Error {
  readonly rateLimited: boolean;
  readonly resetAt?: number;
  constructor(message: string, rateLimited = false, resetAt?: number) {
    super(message);
    this.name = 'GitHubError';
    this.rateLimited = rateLimited;
    this.resetAt = resetAt;
  }
}

/** Pure: turns raw API payloads into what the section shows. */
export function summarize(user: RawUser, repos: RawRepo[], username: string, recentCount = 6): GitHubSnapshot {
  const own = repos.filter((r) => !r.fork && !r.archived);
  const counts = new Map<string, number>();
  for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  const languages = [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const byPush = [...own].sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at));
  // The profile README repo (named after the user) is not a project.
  const recent = byPush
    .filter((r) => r.name.toLowerCase() !== username.toLowerCase())
    .slice(0, recentCount)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
      homepage: r.homepage || null,
    }));

  return {
    profileUrl: user.html_url,
    publicRepos: user.public_repos,
    followers: user.followers,
    since: new Date(user.created_at).getUTCFullYear(),
    ownRepos: own.length,
    languages,
    lastPush: byPush[0]?.pushed_at ?? null,
    recent,
    fetchedAt: Date.now(),
  };
}

const TTL = 30 * 60 * 1000;

async function getJSON<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (res.status === 403 || res.status === 429) {
    const reset = Number(res.headers.get('x-ratelimit-reset'));
    throw new GitHubError('GitHub API rate limit reached', true, Number.isFinite(reset) && reset > 0 ? reset * 1000 : undefined);
  }
  if (!res.ok) throw new GitHubError(`GitHub API responded ${res.status}`);
  return res.json() as Promise<T>;
}

export async function loadGitHub(username: string, signal?: AbortSignal): Promise<GitHubSnapshot> {
  const key = `gh:${username}`;
  try {
    const cached = sessionStorage.getItem(key);
    if (cached) {
      const snap = JSON.parse(cached) as GitHubSnapshot;
      if (Date.now() - snap.fetchedAt < TTL) return snap;
    }
  } catch {
    /* storage unavailable or corrupt: fetch fresh */
  }

  const base = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const [user, repos] = await Promise.all([
    getJSON<RawUser>(base, signal),
    getJSON<RawRepo[]>(`${base}/repos?per_page=100&sort=pushed`, signal),
  ]);
  const snap = summarize(user, repos, username);
  try {
    sessionStorage.setItem(key, JSON.stringify(snap));
  } catch {
    /* ignore quota errors */
  }
  return snap;
}

/** GitHub's own language colours for the ones this profile uses; everything else is neutral. */
export const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#663399',
  'Jupyter Notebook': '#DA5B0B',
  R: '#198CE7',
  'C++': '#f34b7d',
};

export function relativeTime(iso: string, now = Date.now()): string {
  const diff = Date.parse(iso) - now;
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const abs = Math.abs(diff);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 365 * 864e5],
    ['month', 30 * 864e5],
    ['week', 7 * 864e5],
    ['day', 864e5],
    ['hour', 36e5],
    ['minute', 6e4],
  ];
  for (const [unit, ms] of units) if (abs >= ms) return rtf.format(Math.round(diff / ms), unit);
  return 'just now';
}
