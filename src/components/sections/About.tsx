import { PROFILE, STORY } from '../../data/profile';
import { Reveal, SectionHead } from '../ui';

const SERVICES = [
  { t: 'LLM & RAG systems', d: 'Gemini, LangGraph and retrieval pipelines that turn voice and text into structured, auditable output, with an evaluation set from day one.' },
  { t: 'ML & forecasting', d: 'Classification and forecasting with honest evaluation: time-aware splits, labelled test sets, and a metric tied to a real decision.' },
  { t: 'Production backends', d: 'FastAPI services on Google Cloud Run with CI/CD, auth, caching, queues and real test coverage.' },
  { t: 'Dashboards & web', d: 'Power BI, Streamlit and React dashboards that quantify what matters, plus fast business websites.' },
];

const NOW = [
  { k: 'Studying', v: 'Integrated M.Sc., CIT · CGPA 8.18 through semester 6' },
  { k: 'Exploring', v: 'Agentic AI with human approval, RAG, LLM evaluation and on-prem LLMs' },
  { k: 'Off-screen', v: 'Secretary, Communication · Rotaract Club of Coimbatore Smart City' },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-surface/60 py-24 sm:py-32">
      <div className="wrap">
        <SectionHead
          id="about-title"
          index="02"
          label="About"
          title={
            <>
              Messy inputs in, <em className="text-accent">decisions</em> people can trust out.
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <figure className="relative">
              <picture>
                <source type="image/webp" srcSet="/profile-480.webp 480w, /profile-800.webp 800w" sizes="(min-width: 1024px) 30vw, 90vw" />
                <img
                  src="/profile.jpg"
                  alt={`Portrait of ${PROFILE.name} outdoors, with green hills behind him`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[24px] object-cover"
                />
              </picture>
              <figcaption className="mt-3 font-mono text-[11px] text-muted">{PROFILE.roles.join(' · ')}</figcaption>
            </figure>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {NOW.map((n) => (
                <div key={n.k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{n.k}</dt>
                  <dd>{n.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="grid gap-10 md:grid-cols-2">
              {[STORY.journey, STORY.now].map((b, i) => (
                <Reveal key={b.title} delay={i * 80}>
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{b.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed">{b.body}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10 border-l-2 border-accent pl-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{STORY.strengths.title}</h3>
              <p className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.1rem)] leading-snug">{STORY.strengths.body}</p>
            </Reveal>

            <Reveal className="mt-16">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">How I can help a team or a client</h3>
            </Reveal>
            <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {SERVICES.map((s, i) => (
                <Reveal as="li" key={s.t} delay={i * 60} className="bg-bg p-6">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <p className="mt-2 text-lg font-semibold">{s.t}</p>
                  <p className="mt-1.5 leading-relaxed text-muted">{s.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
