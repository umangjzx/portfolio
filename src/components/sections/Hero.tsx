import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { openProject } from '../../lib/hooks';
import { ArrowUpRight, Calendar, Download, GitHub, LinkedIn, Mail } from '../../lib/icons';
import { BentoTile, MagneticLink } from '../ui';
import SignalField from '../SignalField';

const PROOF = [
  { v: '6 mo', l: 'Production AI at ProfitStory.ai', tag: 'INDUSTRY' },
  { v: '40→100%', l: 'Safety recall · 0% false positives', tag: 'IMPACT' },
  { v: '4', l: 'Hackathon placings incl. IIT Madras', tag: 'AWARDS' },
  { v: '2', l: 'Papers · 1 Scopus-indexed', tag: 'RESEARCH' },
];

export function Hero() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-24 sm:pb-20 sm:pt-28">
      <div className="wrap">
        {/* Top split-screen Bento Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Identity & Headline Tile (7 cols) */}
          <BentoTile className="fade-up flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal-soft px-3 py-1 font-mono text-[11px] font-medium text-signal">
                  <span className="relative flex h-2 w-2" aria-hidden>
                    <span className="motion-safe-only absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                  </span>
                  {PROFILE.availability}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {PROFILE.location} · IST
                </span>
              </div>

              <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {PROFILE.fullName} — AI/ML Engineer · Data Scientist
              </p>

              <h1
                id="hero-title"
                className="mt-3 font-display text-[clamp(2.55rem,5.4vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.035em]"
                aria-label="I turn messy data into intelligent products."
              >
                <span aria-hidden className="block">I turn messy data</span>
                <span aria-hidden className="block">
                  into <span className="text-cyber-gradient">intelligent</span>
                </span>
                <span aria-hidden className="block">products.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[17px]">
                {PROFILE.oneLiner}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 pt-2 sm:mt-9 sm:gap-3 sm:pt-4">
              <MagneticLink
                href="#work"
                className="group inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-fg shadow-[0_0_32px_-8px_var(--accent)] transition-opacity hover:opacity-92 sm:flex-none"
              >
                Explore work
                <ArrowUpRight width={16} height={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticLink>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event('open-resume'))}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-surface/80 px-4 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent sm:flex-none"
              >
                <Download width={15} height={15} /> Resume
              </button>
              <a
                href={PROFILE.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface/50 px-4 py-3 text-sm font-medium text-muted transition-colors hover:border-line-strong hover:text-fg sm:w-auto"
              >
                <Calendar width={15} height={15} /> Book call
              </a>

              <div className="mt-1 flex w-full items-center justify-center gap-2 sm:ml-auto sm:mt-0 sm:w-auto sm:justify-end sm:gap-1.5">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface/60 text-muted transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9">
                  <GitHub width={15} height={15} />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface/60 text-muted transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9">
                  <LinkedIn width={15} height={15} />
                </a>
                <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface/60 text-muted transition-colors hover:border-accent hover:text-accent sm:h-9 sm:w-9">
                  <Mail width={15} height={15} />
                </a>
              </div>
            </div>
          </BentoTile>

          {/* Right Column: Interactive 3D Neural Lattice + Status Stack (5 cols) */}
          <div className="grid gap-4 lg:col-span-5">
            <BentoTile className="fade-up relative min-h-[250px] sm:min-h-[340px]">
              <SignalField readoutId="lattice-angle" />
              <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="inline-flex items-center gap-2 rounded-md border border-line bg-bg/70 px-2.5 py-1 backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  neural_lattice.3d
                </span>
                <span className="tabular-nums rounded-md border border-line bg-bg/70 px-2 py-1 text-fg backdrop-blur">
                  AZ <span id="lattice-angle">000°</span>
                </span>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span className="rounded-md border border-line bg-bg/70 px-2.5 py-1 backdrop-blur">
                  Move cursor to orbit · 62 nodes
                </span>
                <span className="hidden rounded-md border border-line bg-bg/70 px-2 py-1 text-accent backdrop-blur sm:inline">
                  Canvas 2D
                </span>
              </div>
            </BentoTile>

            {/* Quick-jump Flagship Matrix */}
            <BentoTile className="fade-up p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Flagship systems · {PROJECTS.length} total
                </p>
                <a href="#work" className="font-mono text-[10px] uppercase tracking-wider text-accent hover:underline">
                  View all →
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {featured.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => openProject(p.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface/80 px-3 py-1.5 text-xs font-medium text-fg transition-all hover:border-accent hover:text-accent"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden />
                    {p.title}
                  </button>
                ))}
              </div>
            </BentoTile>
          </div>
        </div>

        {/* Bottom 4-Tile Bento Proof Metrics */}
        <dl className="fade-up mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PROOF.map((s) => (
            <BentoTile key={s.l} className="flex flex-col justify-between p-5 sm:p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                {s.tag}
              </span>
              <div className="mt-4">
                <dd className="font-display text-[clamp(1.9rem,3vw,2.75rem)] font-bold leading-none tracking-[-0.03em] tabular-nums">
                  {s.v}
                </dd>
                <dt className="mt-2 text-xs leading-snug text-muted sm:text-[13px]">{s.l}</dt>
              </div>
            </BentoTile>
          ))}
        </dl>
      </div>
    </section>
  );
}
