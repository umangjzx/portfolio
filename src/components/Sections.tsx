import { PROFILE, STORY } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { MILESTONES } from '../data/milestones';
import { SKILL_GROUPS } from '../data/skills';
import { AWARDS, PUBLICATIONS } from '../data/recognition';
import type { Project } from '../types';
import { ArrowUpRight, Calendar, Download, GitHub, LinkedIn, Mail, WhatsApp } from '../lib/icons';
import { CopyEmail, ExtLink, Reveal, SectionHead } from './Chrome';
import { ProjectVisual } from './ProjectVisual';

/* ───────────── Hero ───────────── */
const PROOF = [
  { v: '6 mo', l: 'industry experience at ProfitStory.ai' },
  { v: '40→100%', l: 'safety-detection recall in production work' },
  { v: '4', l: 'hackathon placings, incl. an IIT Madras win' },
  { v: '2', l: 'publications, one Scopus-indexed' },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1600px] items-center gap-14 px-5 sm:px-8 lg:px-12 lg:grid-cols-[1.55fr_1fr] xl:gap-20">
        <div>
          <Reveal className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability}
            </span>
            <span className="font-mono text-xs text-muted">{PROFILE.location} · IST</span>
          </Reveal>
          <Reveal delay={60}>
            <p className="mt-8 text-lg font-medium">
              {PROFILE.name} <span className="text-muted">— AI/ML Engineer</span>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-3 font-display text-[3.4rem] leading-[0.95] tracking-tight sm:text-7xl lg:text-[5.6rem] 2xl:text-[6.6rem]">
              I turn messy data into <em className="text-accent">intelligent</em> products.
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted xl:text-xl">{PROFILE.oneLiner}</p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-accent-fg shadow-[0_8px_24px_-8px_var(--accent)] transition-transform hover:-translate-y-0.5">
              See selected work <ArrowUpRight width={16} height={16} className="transition-transform group-hover:rotate-45" />
            </a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-medium transition-colors hover:border-accent">
              <Download /> Resume
            </a>
            <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-medium text-muted transition-colors hover:text-fg">
              <Calendar /> Book a call
            </a>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-[340px] xl:max-w-[400px]">
          <div className="rotate-[2.5deg] rounded-[28px] border border-line bg-surface p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:rotate-0">
            <img src={PROFILE.photoUrl} alt={`Portrait of ${PROFILE.name}`} width={320} height={400} className="aspect-[4/5] w-full rounded-[20px] object-cover" />
          </div>
          <a href="#work" className="absolute -bottom-6 -left-4 max-w-[230px] rounded-2xl border border-line bg-surface p-4 shadow-xl transition-transform hover:-translate-y-1 sm:-left-12">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">Latest work</p>
            <p className="mt-1 text-sm font-semibold">Melody Wings safety pipeline</p>
            <p className="mt-1 text-xs text-muted">Recall 40% → 100%, 0% false positives</p>
          </a>
        </Reveal>
      </div>

      <Reveal delay={320} className="relative mx-auto mt-20 max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {PROOF.map((s) => (
            <div key={s.l} className="flex flex-col-reverse bg-surface px-6 py-5">
              <dt className="mt-1 text-sm leading-snug text-muted">{s.l}</dt>
              <dd className="font-display text-4xl">{s.v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

/* ───────────── Work ───────────── */
function CaseStudy({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  return (
    <Reveal>
      <article className="grid items-stretch gap-8 rounded-[28px] border border-line bg-surface p-4 sm:p-6 lg:grid-cols-2 lg:gap-10">
        <div className={flip ? 'lg:order-2' : ''}>
          <ProjectVisual id={p.id} />
        </div>
        <div className="flex flex-col p-2 sm:p-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            {String(i + 1).padStart(2, '0')} · {p.category} · {p.year}
          </p>
          <h3 className="mt-3 font-display text-4xl leading-none sm:text-5xl">{p.title}</h3>
          <p className="mt-2 text-lg text-muted">{p.tagline}</p>
          {p.impact && <p className="mt-6 border-l-2 border-accent pl-4 text-[17px] font-medium leading-snug">{p.impact}</p>}
          <dl className="mt-6 grid gap-4 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
            <div><dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-fg">Problem</dt><dd>{p.problem}</dd></div>
            <div><dt className="mb-1 font-mono text-[11px] uppercase tracking-wider text-fg">Approach</dt><dd>{p.solution}</dd></div>
          </dl>
          <div className="mt-auto pt-6">
            <ul className="flex flex-wrap gap-1.5">
              {p.techStack.map((t) => <li key={t} className="rounded-full bg-bg px-2.5 py-1 font-mono text-[11px] text-muted">{t}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap gap-5 text-sm font-medium">
              {p.githubUrl ? (
                <ExtLink href={p.githubUrl} className="inline-flex items-center gap-1.5 text-accent hover:underline"><GitHub width={15} height={15} /> Code</ExtLink>
              ) : (
                <span className="text-muted">Client work · code is private</span>
              )}
              {p.liveUrl && <ExtLink href={p.liveUrl} className="inline-flex items-center gap-1.5 text-accent hover:underline">Live site</ExtLink>}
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
    <section id="work" className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
      <SectionHead index="01 — Selected work" title="Things that shipped and got used." blurb="Four case studies, from production AI safety to clinical agents, then an index of everything else." />
      <div className="space-y-8">{featured.map((p, i) => <CaseStudy key={p.id} p={p} i={i} />)}</div>

      <Reveal className="mt-24">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-display text-3xl sm:text-4xl">Project index</h3>
          <span className="font-mono text-xs text-muted">{rest.length} more</span>
        </div>
        <ul className="border-t border-line">
          {rest.map((p) => (
            <li key={p.id}>
              <a
                href={p.liveUrl ?? p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[3.5rem_1fr_auto] items-center gap-4 border-b border-line py-5 transition-colors hover:bg-surface sm:grid-cols-[4rem_1.2fr_1fr_auto] sm:px-3"
              >
                <span className="font-mono text-xs text-muted">{p.year}</span>
                <span>
                  <span className="block font-medium transition-colors group-hover:text-accent">{p.title}</span>
                  <span className="block text-sm text-muted">{p.tagline}</span>
                </span>
                <span className="hidden font-mono text-xs text-muted sm:block">{p.category}</span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <span className="hidden sm:inline">{p.liveUrl ? 'Site' : 'Code'}</span>
                  <ArrowUpRight width={16} height={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ───────────── About & services ───────────── */
const SERVICES = [
  { t: 'ML & forecasting models', d: 'Classification and forecasting with honest evaluation: time-aware splits, labelled test sets and a metric tied to a real decision.' },
  { t: 'LLM & agent workflows', d: 'Gemini, LangGraph and RAG pipelines that turn voice and text into structured, auditable output.' },
  { t: 'Production backends', d: 'FastAPI services on Google Cloud Run with CI/CD, auth, caching and real test coverage.' },
  { t: 'Dashboards & websites', d: 'Power BI, Streamlit and React dashboards, plus fast business websites.' },
];

export function About() {
  return (
    <section id="about" className="border-y border-line bg-surface/70 py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 sm:px-8 lg:px-12 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 — About</p>
          <blockquote className="mt-5 font-display text-4xl leading-[1.08] sm:text-5xl">
            “A model is only as good as the <em className="text-accent">decision</em> it changes.”
          </blockquote>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{STORY.journey.body}</p>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">{STORY.strengths.body}</p>
        </Reveal>
        <div>
          <Reveal>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">How I can help</h3>
          </Reveal>
          <ol className="mt-5 divide-y divide-line border-y border-line">
            {SERVICES.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 60} className="grid grid-cols-[2.5rem_1fr] gap-2 py-6">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <p className="text-lg font-semibold">{s.t}</p>
                    <p className="mt-1 text-muted">{s.d}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Experience ───────────── */
export function Experience() {
  const main = MILESTONES.filter((m) => m.type === 'work' || m.type === 'education').sort((a, b) => b.order - a.order);
  const leadership = MILESTONES.filter((m) => m.type === 'leadership').sort((a, b) => b.order - a.order);
  return (
    <section id="experience" className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
      <SectionHead index="03 — Experience" title="Where I’ve worked and studied." />
      <ol className="border-t border-line">
        {main.map((m, i) => (
          <li key={m.id} className="border-b border-line">
            <Reveal delay={Math.min(i, 3) * 50} className="grid gap-3 py-8 md:grid-cols-[13rem_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted">{m.date}</p>
                <p className="mt-1 text-sm font-medium">{m.company}</p>
                {m.type === 'education' && <span className="mt-2 inline-block rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">Education</span>}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted">{m.description}</p>
                {m.impact && <p className="mt-3 max-w-3xl font-medium leading-snug">{m.impact}</p>}
                {m.skills && (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {m.skills.map((s) => <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">{s}</li>)}
                  </ul>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-16">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Leadership & community</h3>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.map((m) => (
            <li key={m.id} className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-semibold">{m.title}</p>
              <p className="mt-1 text-sm text-muted">{m.company}</p>
              <p className="mt-3 font-mono text-[11px] text-muted">{m.date}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ───────────── Recognition ───────────── */
export function Recognition() {
  return (
    <section id="recognition" className="border-y border-line bg-surface/70 py-24 sm:py-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <SectionHead index="04 — Recognition" title="Awards & publications." />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AWARDS.map((a, i) => (
            <li key={a.event}>
              <Reveal delay={i * 60} className={`flex h-full flex-col rounded-2xl border p-6 ${a.rank === 1 ? 'border-accent bg-accent text-accent-fg' : 'border-line bg-bg'}`}>
                <p className={`font-mono text-[11px] uppercase tracking-wider ${a.rank === 1 ? 'opacity-80' : 'text-muted'}`}>{a.date}</p>
                <p className="mt-6 font-display text-3xl leading-none">{a.place}</p>
                <p className="mt-3 font-semibold">{a.event}</p>
                <p className={`mt-1 text-sm ${a.rank === 1 ? 'opacity-80' : 'text-muted'}`}>{a.host}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <ul className="mt-10 space-y-3">
          {PUBLICATIONS.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 60} className="flex flex-col gap-3 rounded-2xl border border-line bg-bg p-6 sm:flex-row sm:items-center sm:gap-8">
                <span className="font-mono text-xs text-muted sm:w-20">{p.date}</span>
                <div className="flex-1">
                  <p className="font-display text-2xl leading-tight">{p.title}</p>
                  <p className="mt-1 text-sm text-muted">{p.venue}</p>
                </div>
                {p.note && <span className="self-start rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent sm:self-center">{p.note}</span>}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────── Skills ───────────── */
export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
      <SectionHead index="05 — Skills" title="The toolkit." blurb="Highlighted tools are the ones I reach for first." />
      <div className="divide-y divide-line border-y border-line">
        {SKILL_GROUPS.map((g, i) => (
          <Reveal key={g.label} delay={Math.min(i, 3) * 40} className="grid gap-4 py-6 md:grid-cols-[14rem_1fr]">
            <h3 className="font-medium">{g.label}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => {
                const core = g.core?.includes(s);
                return (
                  <li key={s} className={`rounded-full px-3 py-1 text-sm ${core ? 'bg-accent-soft font-medium text-accent' : 'border border-line text-muted'}`}>{s}</li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ───────────── Contact ───────────── */
export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-fg px-6 py-16 text-bg sm:px-14 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent opacity-40 blur-3xl" />
          <p className="relative font-mono text-xs uppercase tracking-[0.18em] opacity-70">06 — Contact</p>
          <h2 className="relative mt-4 max-w-3xl font-display text-5xl leading-[0.98] sm:text-7xl">
            Hiring, a project, or just a hello?
          </h2>
          <p className="relative mt-5 max-w-xl text-lg opacity-75">
            I reply within a day or two. A short note about the role or the problem is the best way to start.
          </p>
          <div className="relative mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3.5 font-medium text-fg transition-transform hover:-translate-y-0.5">
              <Mail /> Email me
            </a>
            <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-medium text-[#0b2e17] transition-transform hover:-translate-y-0.5">
              <WhatsApp /> WhatsApp
            </a>
            <CopyEmail className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-6 py-3.5 font-medium transition-colors hover:border-bg/60" />
            <a href={PROFILE.calendly} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-bg/25 px-6 py-3.5 font-medium transition-colors hover:border-bg/60">
              <Calendar /> Book 30 min
            </a>
          </div>
          <div className="relative mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-bg/15 pt-6 text-sm opacity-80">
            <span>{PROFILE.email}</span>
            <a href={`tel:${PROFILE.phone}`} className="hover:opacity-100">+91 80984 68572</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-100"><LinkedIn width={15} height={15} /> LinkedIn</a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:opacity-100"><GitHub width={15} height={15} /> GitHub</a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
