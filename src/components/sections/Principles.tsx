import { PRINCIPLES } from '../../data/profile';
import { BentoTile, Reveal } from '../ui';

const TICKER_ITEMS = [
  'Multi-Agent Systems',
  'RAG & Evaluation',
  'LangGraph',
  'FastAPI',
  'Google Cloud Run',
  'pgvector',
  'Whisper',
  'MLflow',
  'Databricks',
  'PyTorch',
  'XGBoost',
  'Next.js',
  'React',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'pytest',
];

/** Luminous capabilities ticker + 3-column principles bento row. */
export function Principles() {
  return (
    <section aria-label="Engineering principles" className="relative py-6">
      <div className="overflow-hidden border-y border-line bg-surface/60 py-3.5 backdrop-blur-md" aria-hidden="true">
        <div className="marquee-track flex items-center gap-7">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-7 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-sm bg-accent/80 rotate-45" />
            </span>
          ))}
        </div>
      </div>

      <div className="wrap pt-12">
        <Reveal>
          <ol className="grid gap-4 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <li key={item.index}>
                <BentoTile className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-accent">
                      {item.index}
                    </span>
                    <span className="h-px flex-1 bg-line" aria-hidden />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-fg">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.body}</p>
                  <p className="mt-auto pt-5 font-mono text-[10px] uppercase tracking-wider text-accent/90">
                    {item.evidence}
                  </p>
                </BentoTile>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
