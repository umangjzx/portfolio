import { act, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { render as renderToHtml } from './entry-server';
import { PROJECTS } from './data/projects';
import { NAV } from './data/nav';
import { isRepoLink } from './lib/links';

const ghUser = { public_repos: 48, followers: 2, created_at: '2024-02-07T10:11:31Z', html_url: 'https://github.com/umangjzx' };
const ghRepos = [
  { name: 'MedRealy', html_url: 'https://github.com/umangjzx/MedRelay', description: null, language: 'Python', stargazers_count: 0, pushed_at: '2026-03-07T00:00:00Z', homepage: null, fork: false },
  { name: 'portfolio', html_url: 'https://github.com/umangjzx/portfolio', description: 'This site', language: 'TypeScript', stargazers_count: 0, pushed_at: '2026-12-15T00:00:00Z', homepage: null, fork: false },
];

function mockFetch(impl: (url: string) => Response) {
  const fn = vi.fn((input: RequestInfo | URL) => Promise.resolve(impl(String(input))));
  vi.stubGlobal('fetch', fn);
  return fn;
}
const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

beforeEach(() => {
  sessionStorage.clear();
  history.replaceState(null, '', '/');
  mockFetch((url) => (url.includes('/repos') ? json(ghRepos) : json(ghUser)));
});
afterEach(() => vi.unstubAllGlobals());

describe('page structure', () => {
  it('renders every section the nav links to, once', () => {
    const { container } = render(<App />);
    for (const n of NAV) expect(container.querySelectorAll(`#${n.id}`)).toHaveLength(1);
  });

  it('has exactly one h1 carrying the full headline', () => {
    render(<App />);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveAccessibleName('I turn messy data into intelligent products.');
  });

  it('shows every featured case study', () => {
    render(<App />);
    for (const p of PROJECTS.filter((x) => x.featured)) {
      expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument();
    }
  });
});

describe('prerendering', () => {
  it('renders to static HTML without touching browser-only APIs', () => {
    const html = renderToHtml();
    expect(html).toContain('id="hero-title"');
    expect(html).toContain('Loading GitHub activity');
    for (const n of NAV) expect(html).toContain(`id="${n.id}"`);
  });
});

describe('case studies', () => {
  it('opens from the URL hash and closes back to the page', async () => {
    window.location.hash = '#project/medrelay';
    render(<App />);
    const dialog = await screen.findByRole('dialog', { name: 'MedRelay' });
    expect(within(dialog).getByText('How it’s built')).toBeInTheDocument();
    expect(within(dialog).getByRole('link', { name: /View source on GitHub/ })).toHaveAttribute('href', 'https://github.com/umangjzx/MedRelay');

    act(() => within(dialog).getByRole('button', { name: /Close/ }).click());
    await waitFor(() => expect(window.location.hash).toBe(''));
  });

  it('ignores unknown project ids', () => {
    window.location.hash = '#project/does-not-exist';
    render(<App />);
    expect(screen.queryByRole('dialog', { name: /case study/i })).not.toBeInTheDocument();
  });
});

describe('GitHub section', () => {
  it('shows live numbers from the API', async () => {
    render(<App />);
    const section = document.getElementById('github')!;
    expect(await within(section).findByText('48')).toBeInTheDocument();
    expect(within(section).getByText('portfolio')).toBeInTheDocument();
    expect(within(section).getByText('No description')).toBeInTheDocument();
  });

  it('explains a rate limit instead of showing numbers', async () => {
    mockFetch(() => json({ message: 'API rate limit exceeded' }, 403, { 'x-ratelimit-reset': '0' }));
    render(<App />);
    const alert = await within(document.getElementById('github')!).findByRole('alert');
    expect(alert).toHaveTextContent(/rate|limit/i);
    expect(within(alert).getByRole('link')).toHaveAttribute('href', 'https://github.com/umangjzx');
  });

  it('handles the network being down', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))));
    render(<App />);
    const alert = await within(document.getElementById('github')!).findByRole('alert');
    expect(alert).toHaveTextContent('couldn’t be reached');
  });
});

describe('project data', () => {
  it('gives every project a unique id', () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('links every repo-backed project to a specific repository, never a fake one', () => {
    for (const p of PROJECTS) {
      if (!p.githubUrl) continue;
      expect(p.githubUrl.startsWith('https://github.com/umangjzx')).toBe(true);
    }
    expect(PROJECTS.filter((p) => isRepoLink(p.githubUrl)).length).toBeGreaterThanOrEqual(12);
  });

  it('includes interactive research, resume preview, and accessibility controls', () => {
    render(<App />);
    expect(document.getElementById('research')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Open accessibility settings/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Open email draft/i })).toBeInTheDocument();
  });

  it('preserves all 41 projects including verified live URLs', () => {
    expect(PROJECTS.length).toBe(41);
    const byId = new Map(PROJECTS.map((p) => [p.id, p]));
    expect(byId.get('civicpulse')?.liveUrl).toBe('https://civicpulse-umber.vercel.app');
    expect(byId.get('thuthi-dairy')?.liveUrl).toBe('https://abi-projj.vercel.app');
    expect(byId.get('supply-chain-copilot')?.liveUrl).toContain('azurecontainerapps.io');
    expect(byId.get('ich-website')?.liveUrl).toBe('https://ich-chi.vercel.app');
    expect(byId.get('tcl-website')?.liveUrl).toBe('https://tcl-ecru.vercel.app');
  });
});
