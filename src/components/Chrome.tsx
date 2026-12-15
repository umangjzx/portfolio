import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { PROFILE } from '../data/profile';
import { copyText, useActiveSection, useReveal } from '../lib/hooks';
import { ArrowUpRight, Check, Copy, Download, GitHub, Instagram, LinkedIn, Moon, Search, Sun } from '../lib/icons';

export const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionHead({ index, title, blurb }: { index: string; title: string; blurb?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{index}</p>
      <h2 className="mt-3 font-display text-5xl leading-[1.02] sm:text-6xl">{title}</h2>
      {blurb && <p className="mt-4 text-lg text-muted">{blurb}</p>}
    </Reveal>
  );
}

export function Header({ theme, onToggleTheme }: { theme: string; onToggleTheme: () => void }) {
  const active = useActiveSection(NAV.map((n) => n.id));
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-xl">
          {PROFILE.name}
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                active === n.id ? 'bg-accent-soft text-accent' : 'text-muted hover:text-fg'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg sm:flex"
            aria-label="Open command menu"
          >
            <Search width={14} height={14} /> <kbd className="font-mono text-xs">Ctrl K</kbd>
          </button>
          <button
            onClick={onToggleTheme}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
          <a
            href={PROFILE.resumeUrl}
            className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Resume <Download width={14} height={14} />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</p>
        <div className="flex items-center gap-4">
          <a href={PROFILE.github} aria-label="GitHub" className="hover:text-fg"><GitHub /></a>
          <a href={PROFILE.linkedin} aria-label="LinkedIn" className="hover:text-fg"><LinkedIn /></a>
          <a href={PROFILE.instagram} aria-label="Instagram" className="hover:text-fg"><Instagram /></a>
        </div>
      </div>
    </footer>
  );
}

interface Action {
  label: string;
  hint: string;
  run: () => void;
}

/** Ctrl/Cmd+K command menu — quick jump for keyboard users. */
export function CommandPalette({ onToggleTheme }: { onToggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(
    () => [
      ...NAV.map((n) => ({
        label: `Go to ${n.label}`,
        hint: 'Navigate',
        run: () => document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' }),
      })),
      { label: 'Download resume', hint: 'Link', run: () => window.open(PROFILE.resumeUrl, '_blank', 'noopener') },
      { label: 'Book a 30-min call', hint: 'Link', run: () => window.open(PROFILE.calendly, '_blank', 'noopener') },
      { label: 'Copy email address', hint: 'Action', run: () => void copyText(PROFILE.email) },
      { label: 'Open GitHub', hint: 'Link', run: () => window.open(PROFILE.github, '_blank', 'noopener') },
      { label: 'Open LinkedIn', hint: 'Link', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
      { label: 'Toggle light / dark theme', hint: 'Action', run: onToggleTheme },
    ],
    [onToggleTheme],
  );
  const results = actions.filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape') setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('open-palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('open-palette', onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  if (!open) return null;
  const run = (a?: Action) => {
    if (!a) return;
    setOpen(false);
    a.run();
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-start bg-black/40 px-4 pt-[18vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div role="dialog" aria-modal="true" aria-label="Command menu" className="mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === 'Enter') run(results[sel]);
          }}
          placeholder="Type a command…"
          className="w-full border-b border-line bg-transparent px-5 py-4 outline-none placeholder:text-muted"
        />
        <ul className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches</li>}
          {results.map((a, i) => (
            <li key={a.label}>
              <button
                onMouseEnter={() => setSel(i)}
                onClick={() => run(a)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm ${i === sel ? 'bg-accent-soft text-accent' : ''}`}
              >
                {a.label}
                <span className="font-mono text-xs text-muted">{a.hint}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CopyEmail({ className = '' }: { className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={async () => {
        if (await copyText(PROFILE.email)) {
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        }
      }}
      className={className}
      aria-label="Copy email address"
    >
      {done ? <Check /> : <Copy />} {done ? 'Copied' : 'Copy email'}
    </button>
  );
}

export function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children} <ArrowUpRight width={14} height={14} />
    </a>
  );
}
