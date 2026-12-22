import { useState } from 'react';
import { openProject } from '../../lib/hooks';
import { ArrowUpRight } from '../../lib/icons';
import { BentoTile, Reveal, SectionHead } from '../ui';

interface ResearchNode {
  id: string;
  tag: string;
  title: string;
  status: 'Published' | 'Applied research' | 'Exploratory';
  summary: string;
  details: string[];
  linkedProject?: string;
}

const RESEARCH_AREAS: ResearchNode[] = [
  {
    id: 'multi-agent-rag',
    tag: '01 · LLM Systems',
    title: 'Multi-Agent Orchestration & Cited RAG',
    status: 'Applied research',
    summary:
      'Graph-based agent teams with least-privilege tool access, programmatic citation verification, refusal thresholds, and human-in-the-loop approval gates.',
    details: [
      'Adversarial critics verifying every cited event ID or verbatim source quote',
      'Prompt-injection redaction and read-only SQL firewalls over data lakes',
      'Dev/test evaluation protocols reporting confidence intervals and failure modes',
    ],
    linkedProject: 'sentinel-soc',
  },
  {
    id: 'stochastic-opt',
    tag: '02 · Decision Science',
    title: 'Stochastic Optimisation & Portfolio Control',
    status: 'Applied research',
    summary:
      'M.Sc. research applying multistage stochastic programming (Pyomo/HiGHS) to priority-based household investing with rolling out-of-sample backtests.',
    details: [
      'Bootstrapped scenario trees with real Indian fund, gold, and MoSPI CPI series',
      'Five strategies evaluated with common random numbers across nine 10-year windows',
      'Transparent reporting of where stochastic plans match or trail simple 60/40 baselines',
    ],
    linkedProject: 'goalwise',
  },
  {
    id: 'hybrid-cyber',
    tag: '03 · Cybersecurity AI',
    title: 'Hybrid AI for Real-Time Threat Analysis',
    status: 'Published',
    summary:
      'Published in IJRMSET (Sep 2025): combining deterministic lexical/reputation signals with AI-assisted investigation for phishing detection and threat triage.',
    details: [
      'Deterministic risk scoring kept strictly separate from LLM explanation layers',
      'Defang-aware IOC extraction, MITRE ATT&CK mapping, and CISA KEV enrichment',
      'SSRF-safe inspection and offline testability with zero required API keys',
    ],
    linkedProject: 'phishguard',
  },
  {
    id: 'ai-leadership',
    tag: '04 · Human-AI Systems',
    title: 'AI & the Managerial Mindset',
    status: 'Published',
    summary:
      'Scopus-indexed paper in Journal on Communications (Jan 2026) examining how intelligent systems reshape leadership, governance, and decision accountability.',
    details: [
      'Human supervision as a structural design choice rather than an afterthought',
      'Balancing automation speed with provenance, audit trails, and escalation paths',
      'Translating model outputs into metrics decision-makers can actually defend',
    ],
    linkedProject: 'coalmind',
  },
  {
    id: 'scientific-ml',
    tag: '05 · Next Frontiers',
    title: 'Scientific ML & Physics-Aware Modelling',
    status: 'Exploratory',
    summary:
      'Active technical interest in combining domain physics with neural architectures — building on my satellite radar, solar irradiance, and coupled AQI modelling work.',
    details: [
      'Exploring Physics-Informed Neural Networks (PINNs) & neural operators',
      'Studying Graph Neural Networks (GNNs) for structured relational & spatial data',
      'Interest in Fourier Neural Operators (FNO) and DeepONet for surrogate modelling',
    ],
    linkedProject: 'vayucast',
  },
];

export function Research() {
  const [activeId, setActiveId] = useState<string>(RESEARCH_AREAS[0].id);
  const current = RESEARCH_AREAS.find((r) => r.id === activeId) ?? RESEARCH_AREAS[0];

  return (
    <section id="research" aria-labelledby="research-title" className="wrap py-20 sm:py-28">
      <SectionHead
        id="research-title"
        index="05"
        label="Research & innovation"
        title={
          <>
            Exploring how systems <span className="text-cyber-gradient">reason &amp; generalize.</span>
          </>
        }
        blurb="Two published papers, M.Sc. stochastic optimisation research, and the scientific ML frontiers I am actively studying."
      />

      <div className="grid gap-4 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-3 lg:col-span-5">
          {RESEARCH_AREAS.map((area) => {
            const active = area.id === current.id;
            return (
              <button
                key={area.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveId(area.id)}
                className={`group flex flex-col rounded-2xl border p-5 text-left backdrop-blur transition-all ${
                  active
                    ? 'border-accent bg-accent-soft shadow-[0_0_28px_-12px_var(--accent)]'
                    : 'border-line bg-surface-elevated/70 hover:border-line-strong'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${active ? 'text-accent' : 'text-muted'}`}>
                    {area.tag}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      area.status === 'Published'
                        ? 'bg-signal-soft text-signal'
                        : area.status === 'Applied research'
                          ? 'bg-accent-soft text-accent'
                          : 'border border-line text-muted'
                    }`}
                  >
                    {area.status}
                  </span>
                </div>
                <span className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-fg">
                  {area.title}
                </span>
              </button>
            );
          })}
        </Reveal>

        <Reveal className="lg:col-span-7" delay={60}>
          <BentoTile className="flex h-full flex-col p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {current.tag}
              </span>
              <span className="rounded-md border border-line bg-bg/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {current.status}
              </span>
            </div>

            <h3 className="mt-6 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              {current.title}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{current.summary}</p>

            <ul className="mt-7 space-y-3">
              {current.details.map((d, i) => (
                <li key={d} className="grid grid-cols-[2rem_1fr] items-start gap-3 rounded-xl border border-line bg-bg/60 p-4">
                  <span className="font-mono text-xs font-semibold text-accent pt-0.5">
                    0{i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-fg">{d}</span>
                </li>
              ))}
            </ul>

            {current.linkedProject && (
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                <p className="font-mono text-[11px] text-muted">Related implementation</p>
                <button
                  type="button"
                  onClick={() => openProject(current.linkedProject!)}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg shadow-[0_0_24px_-8px_var(--accent)] transition-opacity hover:opacity-90"
                >
                  Open case study <ArrowUpRight width={14} height={14} />
                </button>
              </div>
            )}
          </BentoTile>
        </Reveal>
      </div>
    </section>
  );
}
