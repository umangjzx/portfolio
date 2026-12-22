import { PROFILE, STORY } from '../../data/profile';
import { BentoTile, Reveal, SectionHead } from '../ui';

const SERVICES = [
  { t: 'LLM & RAG systems', d: 'Gemini, LangGraph and retrieval pipelines that turn voice and text into structured, auditable output — with an evaluation set from day one.' },
  { t: 'ML & forecasting', d: 'Classification and forecasting with honest evaluation: time-aware splits, labelled test sets, naive baselines, and a metric tied to a real decision.' },
  { t: 'Production backends', d: 'FastAPI services on Google Cloud Run with CI/CD, auth, caching, async queues, security hardening, and real pytest coverage.' },
  { t: 'Dashboards & web', d: 'Power BI, Streamlit and React/Next.js dashboards that quantify what matters, plus fast, accessible web products.' },
];

const NOW = [
  { k: 'Degree', v: 'Integrated M.Sc. Decision & Computing Sciences, CIT (2023–2028) · CGPA 8.18' },
  { k: 'School', v: 'HSC 84% · SBOA Matric & Higher Secondary School (2022–2023)' },
  { k: 'Focus', v: 'Human-approved agentic AI, RAG evaluation, MLOps & on-prem LLMs' },
  { k: 'Role', v: 'Secretary, Communication · Rotaract Club of Coimbatore Smart City' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="about-title"
        index="02"
        label="About"
        title={
          <>
            Messy inputs in, <span className="text-cyber-gradient">trustworthy decisions</span> out.
          </>
        }
        blurb="Statistics, optimisation, and production software — brought together around systems that hold up after the demo."
      />

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Left: Portrait + Quick Specs */}
        <div className="grid gap-4 lg:col-span-4">
          <Reveal>
            <BentoTile className="p-2.5">
              <figure>
                <picture>
                  <source type="image/webp" srcSet="/profile-480.webp 480w, /profile-800.webp 800w" sizes="(min-width: 1024px) 30vw, 90vw" />
                  <img
                    src="/profile.jpg"
                    alt={`Portrait of ${PROFILE.name} outdoors, with green hills behind him`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full rounded-xl object-cover"
                  />
                </picture>
                <figcaption className="flex items-center justify-between gap-2 px-2.5 py-3 font-mono text-[10px] uppercase tracking-wider text-muted">
                  <span className="text-fg font-medium">{PROFILE.fullName}</span>
                  <span>{PROFILE.location}</span>
                </figcaption>
              </figure>
            </BentoTile>
          </Reveal>

          <Reveal delay={60}>
            <BentoTile className="divide-y divide-line p-5">
              {NOW.map((n) => (
                <div key={n.k} className="grid grid-cols-[4.5rem_1fr] gap-3 py-3 first:pt-0 last:pb-0 text-sm">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-accent pt-0.5">{n.k}</dt>
                  <dd className="leading-snug text-fg">{n.v}</dd>
                </div>
              ))}
            </BentoTile>
          </Reveal>
        </div>

        {/* Right: Narrative Bento + Services */}
        <div className="grid gap-4 lg:col-span-8">
          <div className="grid gap-4 md:grid-cols-2">
            {[STORY.journey, STORY.now].map((b, i) => (
              <Reveal key={b.title} delay={i * 60}>
                <BentoTile className="flex h-full flex-col p-6 sm:p-7">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{b.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{b.body}</p>
                </BentoTile>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <BentoTile className="border-accent/35 p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {STORY.strengths.title}
              </div>
              <p className="mt-3 font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-semibold leading-snug tracking-[-0.02em] text-fg">
                {STORY.strengths.body}
              </p>
            </BentoTile>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <Reveal key={s.t} delay={i * 50}>
                <BentoTile className="flex h-full flex-col p-6">
                  <span className="inline-flex w-fit rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                    0{i + 1} · CAPABILITY
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em]">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
                </BentoTile>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
