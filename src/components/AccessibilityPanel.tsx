import { useEffect, useRef, useState } from 'react';
import { closeDialog, showDialog } from '../lib/dialog';

export type TextScale = 'base' | 'lg' | 'xl';

export interface A11yPrefs {
  textScale: TextScale;
  highContrast: boolean;
  reducedMotion: boolean;
  simplified: boolean;
}

const STORAGE_KEY = 'a11y-prefs';

const DEFAULT_PREFS: A11yPrefs = {
  textScale: 'base',
  highContrast: false,
  reducedMotion: false,
  simplified: false,
};

function loadPrefs(): A11yPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
    return {
      textScale: parsed.textScale === 'lg' || parsed.textScale === 'xl' ? parsed.textScale : 'base',
      highContrast: Boolean(parsed.highContrast),
      reducedMotion: Boolean(parsed.reducedMotion),
      simplified: Boolean(parsed.simplified),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

function applyPrefs(p: A11yPrefs) {
  const root = document.documentElement;
  root.classList.toggle('a11y-text-lg', p.textScale === 'lg');
  root.classList.toggle('a11y-text-xl', p.textScale === 'xl');
  root.classList.toggle('a11y-contrast', p.highContrast);
  root.classList.toggle('a11y-reduced-motion', p.reducedMotion);
  root.classList.toggle('a11y-simplified', p.simplified);
}

/** Accessible preferences drawer triggered from the header or floating control. */
export function AccessibilityPanel() {
  const ref = useRef<HTMLDialogElement>(null);
  const [prefs, setPrefs] = useState<A11yPrefs>(loadPrefs);

  useEffect(() => {
    applyPrefs(prefs);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore storage errors */
    }
  }, [prefs]);

  useEffect(() => {
    const open = () => {
      if (ref.current && !ref.current.open) showDialog(ref.current);
    };
    window.addEventListener('open-a11y', open);
    return () => window.removeEventListener('open-a11y', open);
  }, []);

  const hasChanges =
    prefs.textScale !== 'base' || prefs.highContrast || prefs.reducedMotion || prefs.simplified;

  return (
    <dialog
      ref={ref}
      aria-labelledby="a11y-title"
      onClick={(e) => e.target === e.currentTarget && closeDialog(ref.current)}
      className="palette m-auto mt-[12vh] w-[min(28rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-line bg-surface-elevated p-0 text-fg shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">Universal usability</p>
          <h2 id="a11y-title" className="font-display text-2xl leading-none mt-1">
            Accessibility
          </h2>
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => closeDialog(ref.current)}
          className="rounded-full border border-line px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-accent"
        >
          Done
        </button>
      </div>

      <div className="space-y-6 p-6">
        <fieldset>
          <legend className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Text size
          </legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {(
              [
                ['base', 'Default', 'A'],
                ['lg', 'Large', 'A+'],
                ['xl', 'Extra', 'A++'],
              ] as [TextScale, string, string][]
            ).map(([val, label, sym]) => {
              const active = prefs.textScale === val;
              return (
                <button
                  key={val}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPrefs((p) => ({ ...p, textScale: val }))}
                  className={`flex flex-col items-center justify-center rounded-xl border py-3 text-center transition-colors ${
                    active
                      ? 'border-accent bg-accent-soft text-accent font-medium'
                      : 'border-line bg-surface text-fg hover:border-line-strong'
                  }`}
                >
                  <span className="font-display text-xl leading-none">{sym}</span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider">{label}</span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2.5">
          <ToggleRow
            label="High contrast"
            description="Boosts text, border, and surface contrast for maximum legibility."
            checked={prefs.highContrast}
            onChange={(v) => setPrefs((p) => ({ ...p, highContrast: v }))}
          />
          <ToggleRow
            label="Reduced motion"
            description="Pauses decorative animations, marquee ticker, and scroll reveals."
            checked={prefs.reducedMotion}
            onChange={(v) => setPrefs((p) => ({ ...p, reducedMotion: v }))}
          />
          <ToggleRow
            label="Simplified view"
            description="Hides subtle background grain, gradients, and decorative glows."
            checked={prefs.simplified}
            onChange={(v) => setPrefs((p) => ({ ...p, simplified: v }))}
          />
        </div>

        <div className="flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[10px] text-muted">
            {hasChanges ? 'Custom settings active' : 'Using default settings'}
          </span>
          <button
            type="button"
            disabled={!hasChanges}
            onClick={() => setPrefs(DEFAULT_PREFS)}
            className="text-xs font-medium text-accent transition-opacity disabled:opacity-35 hover:underline"
          >
            Reset all
          </button>
        </div>
      </div>
    </dialog>
  );
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-start justify-between gap-4 rounded-xl border p-3.5 text-left transition-colors ${
        checked ? 'border-accent/50 bg-accent-soft/45' : 'border-line bg-surface hover:border-line-strong'
      }`}
    >
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-fg">{label}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-muted">{description}</span>
      </span>
      <span
        aria-hidden
        className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
          checked ? 'bg-accent' : 'bg-line-strong'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-surface-elevated transition-transform ${
            checked ? 'translate-x-[18px]' : 'translate-x-[3px]'
          }`}
        />
      </span>
    </button>
  );
}
