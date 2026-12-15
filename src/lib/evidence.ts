import { PROJECTS } from '../data/projects';
import type { Project } from '../types';

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Whole-word, case-insensitive: "RAG" matches "RAG pipeline" but never "Cloud Storage". */
export const mentions = (text: string, term: string) =>
  new RegExp(`(^|[^a-z0-9])${esc(term)}($|[^a-z0-9])`, 'i').test(text);

/** Projects whose stack names a tool from the list: evidence for a skill, not a self-rating. */
export function usedIn(items: string[], projects: Project[] = PROJECTS) {
  return projects.filter((p) => p.techStack.some((t) => items.some((s) => mentions(t, s) || mentions(s, t))));
}
