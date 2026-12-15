import { useState } from 'react';
import { PROFILE, STORY } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { MILESTONES } from '../data/milestones';
import { SKILLS, SKILL_CLUSTERS } from '../data/skills';
import type { Project, TimelineMilestone } from '../types';
import { Calendar, Chevron, Download, GitHub, Mail } from '../lib/icons';
import { CopyEmail, ExtLink, Reveal, SectionHead } from './Chrome';

/* ───────────── Hero ───────────── */
export function Hero() {
  const stats = [
    { v: `${PROJECTS.length}`, l: 'projects shipped' },
    { v: '4', l: 'hackathon podiums' },
    { v: '2', l: 'research papers' },
    { v: '8.01', l: 'CGPA, M.Sc.' },
  ];
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> {PROFILE.availability} · open to opportunities
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 font-display text-6xl leading-[0.98] sm:text-7xl lg:text-8xl">
              I turn messy data into <em className="text-accent">intelligent</em> products.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {PROFILE.oneLiner} Based in {PROFILE.location}.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-accent px-6 py-3 font-medium text-accent-fg transition-opacity hover:opacity-90">
              See selected work
            </a>
            <a href={PROFILE.resumeUrl} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-medium transition-colors hover:border-accent">
              <Download /> Resume
            </a>
            <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-medium transition-colors hover:border-accent">
              <Calendar /> Book a call
            </a>
          </Reveal>
        </div>
        <Reveal delay={200} className="mx-auto w-full max-w-xs">
          <div className="rotate-2 rounded-3xl border border-line bg-surface p-3 shadow-xl">
            <img src={PROFILE.photoUrl} alt={`Portrait of ${PROFILE.name}`} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <p className="px-2 pt-3 pb-1 font-mono text-xs text-muted">{PROFILE.roles.join(' · ')}</p>
          </div>
        </Reveal>
      </div>
      <Reveal delay={300} className="relative mx-auto mt-16 max-w-6xl px-5">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="bg-surface px-6 py-5">
              <dt className="sr-only">{s.l}</dt>
              <dd className="font-display text-4xl">{s.v}</dd>
              <dd className="text-sm text-muted">{s.l}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ───────────── Work ───────────── */
function FeaturedProject({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal>
      <article className="overflow-hidden rounded-3xl border border-line bg-surface">
        <div className="h-1.5" style={{ background: `linear-gradient(90deg, ${p.accent?.[0] ?? 'var(--accent)'}, ${p.accent?.[1] ?? 'var(--accent)'})` }} />
        <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {String(i + 1).padStart(2, '0')} · {p.category} · {p.year}
            </p>
            <h3 className="mt-3 font-display text-4xl sm:text-5xl">{p.title}</h3>
            <p className="mt-2 text-lg text-muted">{p.tagline}</p>
            {p.problem && (
              <div className="mt-6 space-y-4 text-[15px] leading-relaxed">
                <p><strong className="font-semibold">Problem. </strong>{p.problem}</p>
                <p><strong className="font-semibold">Solution. </strong>{p.solution}</p>
                {p.impact && <p className="rounded-xl bg-accent-soft p-4 text-accent"><strong className="font-semibold">Impact. </strong>{p.impact}</p>}
              </div>
            )}
          </div>
          <div className="flex flex-col justify-between gap-6">
            {p.metrics && (
              <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1">
                {p.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-line p-4">
                    <dd className="font-display text-3xl">{m.value}</dd>
                    <dt className="text-sm text-muted">{m.label}</dt>
                  </div>
                ))}
              </dl>
            )}
            <div>
              <ul className="flex flex-wrap gap-2">
                {p.techStack.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{t}</li>
                ))}
              </ul>
              <div className="mt-4 flex gap-4 text-sm font-medium">
                <ExtLink href={p.githubUrl} className="inline-flex items-center gap-1.5 text-accent hover:underline"><GitHub width={15} height={15} />Code</ExtLink>
                {p.liveUrl && <ExtLink href={p.liveUrl} className="inline-flex items-center gap-1.5 text-accent hover:underline">Live</ExtLink>}
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead index="01 — Selected work" title="Things that shipped and got used." blurb="Three flagship case studies, then the rest of the lab." />
      <div className="space-y-8">{featured.map((p, i) => <FeaturedProject key={p.id} p={p} i={i} />)}</div>
      <h3 className="mt-20 mb-6 font-display text-3xl">More projects</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 70}>
            <details className="group h-full rounded-2xl border border-line bg-surface open:shadow-lg">
              <summary className="flex cursor-pointer items-start justify-between gap-3 p-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">{p.category} · {p.year}</p>
                  <h4 className="mt-1 text-lg font-semibold">{p.title}</h4>
                  <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                </div>
                <Chevron className="chev mt-1 shrink-0 text-muted transition-transform" />
              </summary>
              <div className="space-y-3 border-t border-line p-5 text-sm leading-relaxed">
                <p>{p.description}</p>
                {p.impact && <p className="text-accent">{p.impact}</p>}
                <ul className="flex flex-wrap gap-1.5">
                  {p.techStack.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">{t}</li>)}
                </ul>
                <ExtLink href={p.liveUrl ?? p.githubUrl} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">{p.liveUrl ? 'Visit site' : 'View code'}</ExtLink>
              </div>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Services (about + how to work together) ───────────── */
const SERVICES = [
  { t: 'ML & forecasting models', d: 'Classification, forecasting and ensembles with honest evaluation: time-aware splits, calibrated confidence and a metric tied to a real decision.' },
  { t: 'LLM & agent workflows', d: 'Multi-agent pipelines (LangGraph, HuggingFace) that turn unstructured input such as voice and text into structured, auditable output.' },
  { t: 'Dashboards & analytics', d: 'Power BI, Streamlit and React dashboards that quantify what matters, from churn risk to HR attrition.' },
  { t: 'Full-stack web apps', d: 'FastAPI/Flask back ends with React front ends. Also fast, clean business websites, as built for two family businesses.' },
];

export function Services() {
  return (
    <section id="services" className="border-y border-line bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead index="02 — Services" title="How I can help." blurb={STORY.philosophy.body} />
        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 70}>
              <div className="h-full rounded-2xl border border-line bg-bg p-6">
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-muted">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 grid gap-6 md:grid-cols-3">
          {[STORY.journey, STORY.strengths, STORY.impact].map((b) => (
            <div key={b.title}>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{b.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────── Experience ───────────── */
type Filter = 'all' | NonNullable<TimelineMilestone['type']>;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'work', label: 'Work' },
  { id: 'award', label: 'Awards' },
  { id: 'research', label: 'Research' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'education', label: 'Education' },
];

export function Experience() {
  const [f, setF] = useState<Filter>('all');
  const items = [...MILESTONES].sort((a, b) => a.order - b.order).filter((m) => f === 'all' || m.type === f);
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHead index="03 — Experience" title="Work, wins and leadership." />
      <div role="tablist" aria-label="Filter timeline" className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={f === x.id}
            onClick={() => setF(x.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${f === x.id ? 'border-accent bg-accent text-accent-fg' : 'border-line text-muted hover:text-fg'}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      <ol className="relative space-y-8 border-l border-line pl-8">
        {items.length === 0 && <li className="text-muted">Nothing here yet.</li>}
        {items.map((m) => (
          <li key={m.id} className="relative">
            <span className="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg" />
            <p className="font-mono text-xs uppercase tracking-wider text-muted">{m.date}{m.company ? ` · ${m.company}` : ''}</p>
            <h3 className="mt-1 text-xl font-semibold">{m.title}</h3>
            <p className="mt-2 max-w-3xl text-muted">{m.description}</p>
            {m.impact && <p className="mt-2 max-w-3xl text-accent">{m.impact}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────────── Skills ───────────── */
export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-surface/60 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead index="04 — Skills" title="The toolkit." blurb="Grouped by what I use them for, with years of hands-on experience." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CLUSTERS.map((c, i) => {
            const skills = SKILLS.filter((s) => s.cluster === c.id);
            return (
              <Reveal key={c.id} delay={(i % 3) * 70}>
                <div className="h-full rounded-2xl border border-line bg-bg p-6">
                  <h3 className="text-lg font-semibold">{c.label}</h3>
                  <p className="mt-1 text-sm text-muted">{c.description}</p>
                  <ul className="mt-4 space-y-2">
                    {skills.map((s) => (
                      <li key={s.id} className="flex items-baseline justify-between gap-3 border-t border-line pt-2 text-sm">
                        <span>{s.name}</span>
                        <span className="font-mono text-xs text-muted">{s.years}y{s.tools?.length ? ` · ${s.tools.slice(0, 2).join(', ')}` : ''}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Contact ───────────── */
export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-28 text-center">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">05 — Contact</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-6xl leading-none sm:text-7xl">
          Hiring, a project, or just a hello?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">I reply within a day or two. A short note about the problem is the best way to start.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium text-accent-fg hover:opacity-90"><Mail /> {PROFILE.email}</a>
          <CopyEmail className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 font-medium hover:border-accent" />
          <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 font-medium hover:border-accent"><Calendar /> Book 30 min</a>
        </div>
      </Reveal>
    </section>
  );
}
