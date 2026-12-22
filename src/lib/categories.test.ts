import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/projects';
import { getProjectDomain, matchesQuery, PROJECT_DOMAINS } from './categories';

describe('project categories and search', () => {
  it('assigns every project to a valid filterable domain', () => {
    const valid = new Set(PROJECT_DOMAINS.filter((d) => d !== 'All'));
    for (const p of PROJECTS) {
      expect(valid.has(getProjectDomain(p))).toBe(true);
    }
  });

  it('matches titles, categories, and tech stack case-insensitively', () => {
    const medrelay = PROJECTS.find((p) => p.id === 'medrelay')!;
    expect(matchesQuery(medrelay, 'langgraph')).toBe(true);
    expect(matchesQuery(medrelay, 'SBAR')).toBe(true);
    expect(matchesQuery(medrelay, 'definitely-not-a-tool')).toBe(false);
    expect(matchesQuery(medrelay, '')).toBe(true);
  });
});
