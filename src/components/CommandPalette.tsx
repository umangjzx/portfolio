import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { NAV } from '../data/nav';
import { PROJECTS } from '../data/projects';
import { copyText, openProject } from '../lib/hooks';
import { Search } from '../lib/icons';
import { closeDialog, showDialog } from '../lib/dialog';

interface Action {
  label: string;
  sub?: string;
  group: string;
  run: () => void;
}

/** Ctrl/Cmd+K command palette. Native <dialog> provides focus trapping, Escape and focus restore. */
export function CommandPalette({ onToggleTheme }: { onToggleTheme: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);

  const actions: Action[] = useMemo(
    () => [
      ...NAV.map((n) => ({ label: `Go to ${n.label}`, sub: `#${n.id}`, group: 'Navigate', run: () => document.getElementById(n.id)?.scrollIntoView() })),
      ...PROJECTS.map((p) => ({
        label: `Case study: ${p.title}`,
        sub: p.tagline ?? p.category,
        group: 'Projects',
        run: () => openProject(p.id),
      })),
      { label: 'Preview interactive resume', sub: 'Summary, experience, skills & PDF', group: 'Links', run: () => window.dispatchEvent(new Event('open-resume')) },
      { label: 'Download resume (PDF)', sub: 'Umang_Jaiswal_Resume.pdf', group: 'Links', run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener') },
      { label: 'Open accessibility settings', sub: 'Text size, contrast, reduced motion', group: 'Actions', run: () => window.dispatchEvent(new Event('open-a11y')) },
      { label: 'Book a 30-minute call', sub: 'Calendly', group: 'Links', run: () => window.open(PROFILE.calendly, '_blank', 'noopener') },
      { label: 'Chat on WhatsApp', sub: '+91 80984 68572', group: 'Links', run: () => window.open(PROFILE.whatsapp, '_blank', 'noopener') },
      { label: 'Open GitHub', sub: `github.com/${PROFILE.githubUser}`, group: 'Links', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', sub: 'umang-jaiswal-n', group: 'Links', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
      { label: 'Copy email address', sub: PROFILE.email, group: 'Actions', run: () => void copyText(PROFILE.email) },
      { label: 'Toggle light / dark theme', sub: 'Switch appearance', group: 'Actions', run: onToggleTheme },
    ],
    [onToggleTheme],
  );

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return actions;
    return actions.filter((a) => a.label.toLowerCase().includes(query) || (a.sub ?? '').toLowerCase().includes(query) || a.group.toLowerCase().includes(query));
  }, [actions, q]);

  useEffect(() => {
    const show = () => {
      const d = ref.current;
      if (!d || d.open) return;
      setQ('');
      setSel(0);
      showDialog(d);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (ref.current?.open) closeDialog(ref.current);
        else show();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', show);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', show);
    };
  }, []);

  const run = (a?: Action) => {
    if (!a) return;
    closeDialog(ref.current);
    a.run();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Command menu"
      className="palette m-auto mt-[14vh] w-[min(38rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface-elevated p-0 text-fg shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)]"
      onClick={(e) => e.target === e.currentTarget && closeDialog(ref.current)}
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search className="text-muted" />
        <input
          value={q}
          autoFocus
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSel((s) => Math.min(s + 1, results.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSel((s) => Math.max(s - 1, 0));
            }
            if (e.key === 'Enter') run(results[sel]);
          }}
          placeholder="Search 41 projects, sections, or quick actions…"
          aria-label="Search commands"
          aria-controls="palette-list"
          aria-activedescendant={results[sel] ? `cmd-${sel}` : undefined}
          role="combobox"
          aria-expanded="true"
          className="w-full bg-transparent py-4 text-[15px] outline-none placeholder:text-muted"
        />
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">Esc</kbd>
      </div>
      <ul id="palette-list" role="listbox" className="max-h-[min(24rem,56vh)] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No matches for “{q}”</li>}
        {results.map((a, i) => (
          <li key={a.label} id={`cmd-${i}`} role="option" aria-selected={i === sel}>
            <button
              type="button"
              tabIndex={-1}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(a)}
              className={`flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                i === sel ? 'bg-accent-soft text-accent' : ''
              }`}
            >
              <span className="min-w-0">
                <span className="block truncate font-medium">{a.label}</span>
                {a.sub && <span className={`block truncate text-xs ${i === sel ? 'text-accent/80' : 'text-muted'}`}>{a.sub}</span>}
              </span>
              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {a.group}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-2.5 font-mono text-[10px] text-muted">
        <span>↑↓ navigate · ↵ select</span>
        <span>{results.length} results</span>
      </div>
    </dialog>
  );
}
