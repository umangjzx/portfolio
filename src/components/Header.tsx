import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import { NAV } from '../data/nav';
import { useActiveSection } from '../lib/hooks';
import { ArrowUpRight, Download, Moon, Search, Sun } from '../lib/icons';

export function Header({ onToggleTheme }: { onToggleTheme: (x?: number, y?: number) => void }) {
  const active = useActiveSection(NAV.map((n) => n.id));
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Show a backdrop once scrolled; tuck the bar away while reading downwards, bring it back on any upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 640 && y > last + 4);
      if (y < last - 4 || y < 640) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Slide the active pill under the current item (direct DOM write, no re-render).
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
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden && !menu ? '-translate-y-full' : ''
      } ${menu ? 'border-b border-line/70 bg-bg' : scrolled ? 'border-b border-line/70 bg-bg/85 backdrop-blur-md' : 'border-b border-transparent'}`}
    >
      <div aria-hidden className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-accent" />
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-2.5" aria-label={`${PROFILE.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-fg pt-0.5 font-display text-lg leading-none text-bg">U</span>
          <span className="font-display text-xl">{PROFILE.name}</span>
        </a>

        <nav ref={navRef} aria-label="Primary" className="relative hidden items-center rounded-full border border-line bg-surface/70 p-1 lg:flex">
          <span
            ref={indicatorRef}
            aria-hidden
            className="absolute left-0 top-1 bottom-1 rounded-full bg-fg opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
          {NAV.map((n) => (
            <a
              key={n.id}
              data-id={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'location' : undefined}
              className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 ${active === n.id ? 'text-bg' : 'text-muted hover:text-fg'}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            className="hidden items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:text-fg xl:flex"
            aria-label="Open command menu (Control K)"
          >
            <Search width={14} height={14} /> <kbd className="font-mono text-xs">Ctrl K</kbd>
          </button>
          <button
            type="button"
            onClick={(e) => onToggleTheme(e.clientX, e.clientY)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-fg"
            aria-label="Toggle light and dark theme"
          >
            <Moon className="dark:hidden" />
            <Sun className="hidden dark:block" />
          </button>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85 sm:inline-flex"
          >
            Resume <Download width={14} height={14} />
          </a>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            className="grid h-9 w-9 place-items-center rounded-full border border-line lg:hidden"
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
        <nav id="mobile-menu" aria-label="Mobile" className="wrap h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line pb-6 lg:hidden">
          <ul className="divide-y divide-line">
            {NAV.map((n, i) => (
              <li key={n.id} className="fade-up" style={{ ['--d' as string]: `${i * 35}ms` }}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setMenu(false)}
                  className={`flex items-center justify-between py-3.5 font-display text-[2rem] leading-none ${active === n.id ? 'text-accent' : ''}`}
                >
                  {n.label}
                  <ArrowUpRight width={18} height={18} className="text-muted" />
                </a>
              </li>
            ))}
          </ul>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-full bg-fg py-3 font-medium text-bg">
            Download resume <Download width={16} height={16} />
          </a>
        </nav>
      )}
    </header>
  );
}
