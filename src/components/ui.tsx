import { useState, type ReactNode } from 'react';
import { PROFILE } from '../data/profile';
import { copyText, useMagnetic, useReveal, useSpotlight } from '../lib/hooks';
import { ArrowUpRight, Check, Copy } from '../lib/icons';

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }) {
  const ref = useReveal<HTMLDivElement & HTMLLIElement>();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Frosted glass bento card with cursor-reactive cyan spotlight border. */
export function BentoTile({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { onPointerMove } = useSpotlight<HTMLDivElement>();
  return (
    <div onPointerMove={onPointerMove} className={`bento-tile rounded-2xl ${className}`}>
      {children}
    </div>
  );
}

/** Sleek AI-lab section opener with monospace pill badge and sharp Space Grotesk title. */
export function SectionHead({ index, label, title, blurb, id }: { index: string; label: string; title: ReactNode; blurb?: ReactNode; id?: string }) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-line pb-8 lg:mb-14 lg:flex-row lg:items-end">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          <span className="text-accent">{index}</span>
          <span>{label}</span>
        </div>
        <h2
          id={id}
          className="mt-4 max-w-3xl text-balance font-display text-[clamp(2.2rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
        >
          {title}
        </h2>
      </div>
      {blurb && <p className="max-w-md text-[15px] leading-relaxed text-muted lg:text-right">{blurb}</p>}
    </Reveal>
  );
}

export function ExtLink({ href, children, className = '', label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
      {children}
      <ArrowUpRight width={14} height={14} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function CopyEmail({ className = '' }: { className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={async () => {
          if (await copyText(PROFILE.email)) {
            setDone(true);
            setTimeout(() => setDone(false), 2000);
          }
        }}
        className={className}
      >
        {done ? <Check width={15} height={15} /> : <Copy width={15} height={15} />} {done ? 'Copied' : 'Copy email'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {done ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  );
}

/** Magnetic anchor button for primary CTAs. */
export function MagneticLink({ href, className = '', children, external }: { href: string; className?: string; children: ReactNode; external?: boolean }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.2);
  return (
    <a ref={ref} href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}
