import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { NAV } from '../data/nav';
import { useActiveSection } from '../lib/hooks';
import { ArrowUpRight, Download, Moon, Search, Sun } from '../lib/icons';

export function Header({ onToggleTheme }: { onToggleTheme: (x?: number, y?: number) => void }) {
  const active = useActiveSection(NAV.map((n) => n.id));
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ind = indicatorRef.current;
    const el = navRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!ind) return;
    if (!el) {
      ind.style.opacity = '0';
      return;
    }
    ind.style.opacity = '1';
    ind.style.width = `${el.offsetWidth}px`;
    ind.style.transform = `translateX(${el.offsetLeft}px)`;
  }, [active]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`wrap flex h-14 items-center justify-between gap-3 rounded-2xl border transition-all duration-300 ${
          menu || scrolled
            ? 'border-line bg-surface-elevated/92 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-line/70 bg-surface-elevated/65 backdrop-blur-md'
        }`}
        style={{ paddingInline: '1rem' }}
      >
        {/* Scroll progress bar tucked inside the floating bar */}
        <div aria-hidden className="scroll-progress pointer-events-none absolute inset-x-6 bottom-0 h-[1.5px] rounded-full" />

        <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label={`${PROFILE.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-xs font-bold tracking-tight text-accent-fg shadow-[0_0_20px_-4px_var(--accent)] transition-transform duration-300 group-hover:scale-105">
            UJ
          </span>
          <span className="font-display text-base font-semibold tracking-[-0.02em] sm:text-[1.05rem]">
            {PROFILE.name}
          </span>
        </a>

        <nav ref={navRef} aria-label="Primary" className="relative hidden items-center rounded-xl border border-line/80 bg-bg/60 p-1 lg:flex">
          <span
            ref={indicatorRef}
            aria-hidden
            className="absolute bottom-1 left-0 top-1 rounded-lg bg-accent opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
          {NAV.map((n) => (
            <a
              key={n.id}
              data-id={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'location' : undefined}
              className={`relative rounded-lg px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors duration-300 ${
                active === n.id ? 'font-semibold text-accent-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            className="hidden items-center gap-2 rounded-lg border border-line bg-bg/60 px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-fg xl:flex"
            aria-label="Open command menu (Control K)"
          >
            <Search width={13} height={13} />
            <span>⌘K</span>
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-a11y'))}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-bg/60 font-mono text-[11px] font-semibold text-muted transition-colors hover:border-line-strong hover:text-fg"
            aria-label="Open accessibility settings"
            title="Accessibility settings"
          >
            Aa
          </button>
          <button
            type="button"
            onClick={(e) => onToggleTheme(e.clientX, e.clientY)}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-bg/60 text-muted transition-colors hover:border-line-strong hover:text-fg"
            aria-label="Toggle light and dark theme"
          >
            <Moon width={15} height={15} className="dark:hidden" />
            <Sun width={15} height={15} className="hidden dark:block" />
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-resume'))}
            className="hidden items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent-fg shadow-[0_0_24px_-8px_var(--accent)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Resume <Download width={12} height={12} />
          </button>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-bg/60 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label={menu ? 'Close menu' : 'Open menu'}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-all duration-300 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-0.5 w-4 bg-current transition-all duration-300 ${menu ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
            </span>
          </button>
        </div>
      </div>

      {menu && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="wrap mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface/96 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl lg:hidden"
        >
          <ul className="divide-y divide-line">
            {NAV.map((n, i) => (
              <li key={n.id} className="fade-up" style={{ ['--d' as string]: `${i * 30}ms` }}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setMenu(false)}
                  className={`flex items-center justify-between py-3.5 leading-none ${active === n.id ? 'text-accent' : ''}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                    <span className="font-display text-2xl font-semibold tracking-[-0.02em]">{n.label}</span>
                  </span>
                  <ArrowUpRight width={16} height={16} className="text-muted" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                window.dispatchEvent(new Event('open-resume'));
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent py-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent-fg"
            >
              Resume <Download width={14} height={14} />
            </button>
            <button
              type="button"
              onClick={() => {
                setMenu(false);
                window.dispatchEvent(new Event('open-palette'));
              }}
              className="flex items-center justify-center gap-2 rounded-xl border border-line bg-bg/70 py-3 font-mono text-xs uppercase tracking-wider"
            >
              <Search width={14} height={14} /> Search
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              window.dispatchEvent(new Event('open-a11y'));
            }}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-bg/50 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted"
          >
            <span className="font-semibold text-fg">Aa</span> Accessibility controls
          </button>
        </nav>
      )}
    </header>
  );
}
