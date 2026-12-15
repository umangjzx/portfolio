import { relativeTime, summarize, type RawRepo, type RawUser } from './github';

const user: RawUser = { public_repos: 5, followers: 2, created_at: '2024-02-07T10:11:31Z', html_url: 'https://github.com/someone' };
const repo = (over: Partial<RawRepo>): RawRepo => ({
  name: 'r',
  html_url: 'https://github.com/someone/r',
  description: null,
  language: 'Python',
  stargazers_count: 0,
  pushed_at: '2026-01-01T00:00:00Z',
  homepage: null,
  fork: false,
  ...over,
});

describe('summarize', () => {
  const repos = [
    repo({ name: 'someone', language: null, pushed_at: '2026-12-15T00:00:00Z' }),
    repo({ name: 'a', language: 'Python', pushed_at: '2026-10-01T00:00:00Z' }),
    repo({ name: 'b', language: 'TypeScript', pushed_at: '2026-11-01T00:00:00Z', homepage: '' }),
    repo({ name: 'c', language: 'Python', pushed_at: '2026-09-01T00:00:00Z' }),
    repo({ name: 'forked', language: 'Go', fork: true, pushed_at: '2026-12-14T00:00:00Z' }),
    repo({ name: 'old', language: 'Rust', archived: true }),
  ];
  const snap = summarize(user, repos, 'someone');

  it('ignores forks and archived repos', () => {
    expect(snap.ownRepos).toBe(4);
    expect(snap.languages.map((l) => l.name)).not.toContain('Go');
    expect(snap.languages.map((l) => l.name)).not.toContain('Rust');
  });

  it('counts languages by repository, most used first', () => {
    expect(snap.languages).toEqual([
      { name: 'Python', count: 2 },
      { name: 'TypeScript', count: 1 },
    ]);
  });

  it('lists recent repos by push date and skips the profile README repo', () => {
    expect(snap.recent.map((r) => r.name)).toEqual(['b', 'a', 'c']);
    expect(snap.lastPush).toBe('2026-12-15T00:00:00Z');
    expect(snap.recent[0].homepage).toBeNull();
  });

  it('reads the account year and counts straight from the API', () => {
    expect(snap.since).toBe(2024);
    expect(snap.publicRepos).toBe(5);
    expect(snap.followers).toBe(2);
  });
});

describe('relativeTime', () => {
  const now = Date.parse('2026-12-15T12:00:00Z');
  it('formats past dates in natural units', () => {
    expect(relativeTime('2026-12-14T12:00:00Z', now)).toBe('yesterday');
    expect(relativeTime('2026-12-01T12:00:00Z', now)).toBe('2 weeks ago');
    expect(relativeTime('2026-12-15T11:59:50Z', now)).toBe('just now');
  });
});
