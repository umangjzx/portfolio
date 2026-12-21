import { useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { NAV } from '../data/nav';
import { PROJECTS } from '../data/projects';
import { copyText, openProject } from '../lib/hooks';
import { Search } from '../lib/icons';
import { closeDialog, showDialog } from '../lib/dialog';

interface Action {
  label: string;
  group: string;
  run: () => void;
}

/** Ctrl/Cmd+K command menu. Native <dialog> gives focus trapping, Esc and focus restore for free. */
export function CommandPalette({ onToggleTheme }: { onToggleTheme: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);

  const actions: Action[] = useMemo(
    () => [
      ...NAV.map((n) => ({ label: `Go to ${n.label}`, group: 'Navigate', run: () => document.getElementById(n.id)?.scrollIntoView() })),
      ...PROJECTS.map((p) => ({ label: `Case study: ${p.title}`, group: 'Projects', run: () => openProject(p.id) })),
      { label: 'Download resume', group: 'Links', run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener') },
      { label: 'Book a 30-minute call', group: 'Links', run: () => window.open(PROFILE.calendly, '_blank', 'noopener') },
      { label: 'Chat on WhatsApp', group: 'Links', run: () => window.open(PROFILE.whatsapp, '_blank', 'noopener') },
      { label: 'Open GitHub', group: 'Links', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', group: 'Links', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
      { label: 'Copy email address', group: 'Actions', run: () => void copyText(PROFILE.email) },
      { label: 'Toggle light / dark theme', group: 'Actions', run: onToggleTheme },
    ],
    [onToggleTheme],
  );
  const results = actions.filter((a) => a.label.toLowerCase().includes(q.trim().toLowerCase()));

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
      className="palette m-auto mt-[16vh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl"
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
          placeholder="Jump to a section, project or link…"
          aria-label="Search commands"
          aria-controls="palette-list"
          aria-activedescendant={results[sel] ? `cmd-${sel}` : undefined}
          role="combobox"
          aria-expanded="true"
          className="w-full bg-transparent py-4 outline-none placeholder:text-muted"
        />
        <kbd className="hidden font-mono text-[10px] text-muted sm:block">Esc</kbd>
      </div>
      <ul id="palette-list" role="listbox" className="max-h-[min(22rem,55vh)] overflow-y-auto p-2">
        {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
        {results.map((a, i) => (
          <li key={a.label} id={`cmd-${i}`} role="option" aria-selected={i === sel}>
            <button
              type="button"
              tabIndex={-1}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(a)}
              className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm ${i === sel ? 'bg-accent-soft text-accent' : ''}`}
            >
              <span className="truncate">{a.label}</span>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">{a.group}</span>
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
