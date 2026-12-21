import { useState, type ReactNode } from 'react';
import { PROFILE } from '../data/profile';
import { copyText, useMagnetic, useReveal } from '../lib/hooks';
import { ArrowUpRight, Check, Copy } from '../lib/icons';

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }) {
  const ref = useReveal<HTMLDivElement & HTMLLIElement>();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ ['--d' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Editorial section opener: a hairline rule, a running index and the title. */
export function SectionHead({ index, label, title, blurb, id }: { index: string; label: string; title: ReactNode; blurb?: ReactNode; id?: string }) {
  return (
    <Reveal className="mb-14 grid gap-5 border-t border-line pt-6 md:mb-20 md:grid-cols-[minmax(10rem,14rem)_1fr] md:gap-10">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <div>
        <h2 id={id} className="max-w-4xl text-balance font-display text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[0.98] tracking-[-0.01em]">
          {title}
        </h2>
        {blurb && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{blurb}</p>}
      </div>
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
        {done ? <Check /> : <Copy />} {done ? 'Copied' : 'Copy email'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {done ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  );
}

/** A link that drifts toward the pointer. Children render as-is. */
export function MagneticLink({ href, className = '', children, external }: { href: string; className?: string; children: ReactNode; external?: boolean }) {
  const ref = useMagnetic<HTMLAnchorElement>(0.22);
  return (
    <a ref={ref} href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}
