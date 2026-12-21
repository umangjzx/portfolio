import { PROFILE } from '../../data/profile';
import { ArrowUpRight, Calendar, Download } from '../../lib/icons';
import { MagneticLink } from '../ui';
import SignalField from '../SignalField';

const PROOF = [
  { v: '6 mo', l: 'production AI at ProfitStory.ai' },
  { v: '40→100%', l: 'safety-detection recall, 0% false positives' },
  { v: '4', l: 'hackathon placings, incl. an IIT Madras win' },
  { v: '2', l: 'publications, one Scopus-indexed' },
];

const WORDS: { w: string; em?: boolean }[] = [
  { w: 'I' },
  { w: 'turn' },
  { w: 'messy' },
  { w: 'data' },
  { w: 'into' },
  { w: 'intelligent', em: true },
  { w: 'products.' },
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-20 sm:pt-24">
      <div className="wrap">
        <div className="fade-up flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4" style={{ ['--d' as string]: '0ms' }}>
          <span className="inline-flex items-center gap-2 text-sm">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="motion-safe-only absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="font-mono text-xs text-muted">
            {PROFILE.location} <span aria-hidden>·</span> IST (UTC+5:30)
          </span>
        </div>

        <p className="fade-up mt-6 text-base font-medium sm:text-lg" style={{ ['--d' as string]: '80ms' }}>
          {PROFILE.name} <span className="text-muted">— AI/ML engineer building LLM, data and full-stack products</span>
        </p>

        <h1
          id="hero-title"
          className="mt-3 font-display text-[clamp(3.1rem,10.4vw,11rem)] leading-[0.88] tracking-[-0.025em]"
          aria-label="I turn messy data into intelligent products."
        >
          {WORDS.map(({ w, em }, i) => (
            <span key={w} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
              <span className={`word-rise ${em ? 'italic text-accent' : ''}`} style={{ ['--d' as string]: `${140 + i * 70}ms` }}>
                {w}
              </span>
              {i < WORDS.length - 1 && <span className="inline-block w-[0.22em]" />}
            </span>
          ))}
        </h1>

        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="fade-up max-w-2xl text-lg leading-relaxed text-muted xl:text-xl" style={{ ['--d' as string]: '620ms' }}>
            {PROFILE.oneLiner}
          </p>
          <div className="fade-up flex flex-wrap gap-3" style={{ ['--d' as string]: '720ms' }}>
            <MagneticLink
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-accent-fg shadow-[0_10px_30px_-10px_var(--accent)]"
            >
              See selected work <ArrowUpRight width={16} height={16} className="transition-transform duration-300 group-hover:rotate-45" />
            </MagneticLink>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 font-medium transition-colors hover:border-accent"
            >
              <Download /> Resume
            </a>
            <a
              href={PROFILE.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 font-medium text-muted transition-colors hover:text-fg"
            >
              <Calendar /> Book a call
            </a>
          </div>
        </div>
      </div>

      {/* Signature: the headline's promise, made interactive. */}
      <figure className="fade-up relative mt-4 h-[clamp(190px,30vh,340px)] cursor-crosshair select-none" style={{ ['--d' as string]: '300ms' }}>
        <div className="edge-fade absolute inset-0">
          <SignalField readoutId="noise-readout" />
        </div>
        <figcaption className="wrap pointer-events-none relative flex h-full items-end justify-between pb-3 font-mono text-[11px] text-muted">
          <span>
            <span className="hidden sm:inline">Move your cursor through the data to add noise. It settles back into signal.</span>
            <span className="sm:hidden">Drag across the data to add noise.</span>
          </span>
          <span aria-hidden className="tabular-nums">
            noise <span id="noise-readout" className="text-fg">100%</span>
          </span>
        </figcaption>
      </figure>

      <div className="wrap pb-16 sm:pb-24">
        <dl className="fade-up grid grid-cols-2 border-y border-line lg:grid-cols-4" style={{ ['--d' as string]: '820ms' }}>
          {PROOF.map((s, i) => (
            <div key={s.l} className={`flex flex-col-reverse py-6 pr-4 ${i % 2 === 1 ? 'border-l border-line pl-5' : ''} ${i === 2 ? 'max-lg:border-t lg:border-l lg:pl-5' : ''} ${i === 3 ? 'max-lg:border-t' : ''}`}>
              <dt className="mt-2 text-sm leading-snug text-muted">{s.l}</dt>
              <dd className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-none">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
