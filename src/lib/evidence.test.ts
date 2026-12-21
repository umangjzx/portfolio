import { mentions, usedIn } from './evidence';
import { SKILL_GROUPS } from '../data/skills';

describe('skill evidence', () => {
  it('matches whole words only', () => {
    expect(mentions('RAG pipeline', 'RAG')).toBe(true);
    expect(mentions('Cloud Storage', 'RAG')).toBe(false);
    expect(mentions('Next.js', 'Next.js')).toBe(true);
    expect(mentions('C++', 'C++')).toBe(true);
    expect(mentions('React Native', 'React')).toBe(true);
    expect(mentions('Reactor', 'React')).toBe(false);
  });

  it('only credits a group with projects whose stack names one of its tools', () => {
    for (const g of SKILL_GROUPS) {
      for (const p of usedIn(g.items)) {
        const hit = p.techStack.some((t) => g.items.some((s) => mentions(t, s) || mentions(s, t)));
        expect(hit, `${g.label} -> ${p.title}`).toBe(true);
      }
    }
  });
});
