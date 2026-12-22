import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

const THEME_KEY = 'theme';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  (document.documentElement.classList.contains('a11y-reduced-motion') ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/**
 * Dark-first Obsidian & Electric Cyan theme toggle with View Transitions circular reveal.
 * The initial class is set by an inline script in index.html so SSR and hydration match.
 */
export function useTheme() {
  const toggle = useCallback((x?: number, y?: number) => {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    const apply = () => {
      root.classList.toggle('dark', next === 'dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#05070b' : '#f1f5f9');
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* storage unavailable (private mode) */
      }
    };
    if (!document.startViewTransition || prefersReducedMotion()) return apply();

    const cx = x ?? window.innerWidth / 2;
    const cy = y ?? window.innerHeight / 2;
    const r = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
    const t = document.startViewTransition(apply);
    t.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${r}px at ${cx}px ${cy}px)`] },
          { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
        ),
      )
      .catch(() => {});
  }, []);
  return { toggle };
}

/** Adds the `in` class once the element scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Id of the last section whose top has passed 40% of the viewport ('' while in the hero). */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('');
  const key = ids.join('|');
  useEffect(() => {
    const list = key.split('|');
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = '';
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = list[list.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [key]);
  return active;
}

/** Pulls an element a few pixels toward the pointer (fine pointers only, motion allowed). */
export function useMagnetic<T extends HTMLElement>(strength = 0.22) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia?.('(pointer: fine)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
    };
    const leave = () => {
      el.style.transform = '';
    };
    el.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return ref;
}

/** Tracks cursor position relative to a tile for the luminous radial spotlight border. */
export function useSpotlight<T extends HTMLElement>() {
  const onPointerMove = useCallback((e: React.PointerEvent<T>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  }, []);
  return { onPointerMove };
}

/* ── Deep-linkable case studies: #project/<id> ── */
const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  window.addEventListener('popstate', cb);
  return () => {
    window.removeEventListener('hashchange', cb);
    window.removeEventListener('popstate', cb);
  };
};

export function useProjectHash(): string | null {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash, () => '');
  const m = hash.match(/^#project\/([\w-]+)$/);
  return m ? m[1] : null;
}

export function openProject(id: string) {
  window.location.hash = `project/${id}`;
}

export function closeProject() {
  if (!window.location.hash.startsWith('#project/')) return;
  history.replaceState(history.state, '', window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}

/** Copy text to the clipboard; resolves true on success. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
