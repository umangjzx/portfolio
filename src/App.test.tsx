import { render, screen } from '@testing-library/react';
import App from './App';
import { PROJECTS } from './data/projects';
import { NAV } from './data/nav';

describe('portfolio page', () => {
  it('renders every section the nav links to', () => {
    const { container } = render(<App />);
    for (const n of NAV) expect(container.querySelector(`#${n.id}`)).not.toBeNull();
  });

  it('shows the headline and every featured case study', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('intelligent products');
    for (const p of PROJECTS.filter((x) => x.featured)) {
      expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument();
    }
  });

  it('gives every project a unique id and a link or a private-work note', () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of PROJECTS.filter((x) => !x.featured)) expect(p.liveUrl ?? p.githubUrl).toBeTruthy();
  });
});
