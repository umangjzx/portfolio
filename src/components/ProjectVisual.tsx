/**
 * Code-drawn visuals for the featured case studies (no screenshots exist yet).
 * Anything that is not a measured result is labelled "Illustrative".
 */

function Frame({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-2xl border border-line bg-bg p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(var(--line)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="relative mb-5 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</span>
        {note && <span className="shrink-0 whitespace-nowrap rounded-full border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">{note}</span>}
      </div>
      <div className="relative flex flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function Bar({ label, before, after, max, unit, lowerIsBetter }: { label: string; before: number; after: number; max: number; unit: string; lowerIsBetter?: boolean }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>
        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-muted">{lowerIsBetter ? '↓ better' : '↑ better'}</span>
      </div>
      {[
        { k: 'Before', v: before, cls: 'bg-line' },
        { k: 'After', v: after, cls: 'bg-accent' },
      ].map((r) => (
        <div key={r.k} className="flex items-center gap-3">
          <span className="w-12 font-mono text-[11px] text-muted">{r.k}</span>
          <div className="h-7 flex-1 rounded-md bg-surface">
            <div className={`flex h-full items-center justify-end rounded-md px-2 ${r.cls}`} style={{ width: `${Math.max((r.v / max) * 100, 24)}%` }}>
              <span className={`whitespace-nowrap font-mono text-xs font-medium ${r.k === 'After' ? 'text-accent-fg' : 'text-fg'}`}>{r.v}{unit}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function MelodyWings() {
  return (
    <Frame label="Safety pipeline · measured" note="130-scenario eval">
      <div className="space-y-7">
        <Bar label="Detection recall" before={40} after={100} max={100} unit="%" />
        <Bar label="100k-word transcript analysis" before={7.5} after={1.3} max={7.5} unit=" s" lowerIsBetter />
        <p className="font-mono text-xs text-muted">False positives held at 0% · 8 scoring defects fixed</p>
      </div>
    </Frame>
  );
}

function MedRelay() {
  const steps = ['Voice handoff', 'Transcribe (ASR)', 'Extract clinical entities', 'Score patient risk'];
  return (
    <Frame label="Agent pipeline" note="14 agents · LangGraph">
      <div className="grid items-center gap-5 sm:grid-cols-[1fr_auto]">
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-xs">{i + 1}</span>
              <span className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm">{s}</span>
            </li>
          ))}
        </ol>
        <div className="rounded-xl border border-accent/40 bg-surface p-4 shadow-sm sm:w-44">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-accent">SBAR report</p>
          {['Situation', 'Background', 'Assessment', 'Recommendation'].map((w) => (
            <div key={w} className="flex items-center gap-2 py-1">
              <span className="grid h-5 w-5 place-items-center rounded bg-accent text-[10px] font-bold text-accent-fg">{w[0]}</span>
              <span className="h-1.5 flex-1 rounded-full bg-line" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function CivicPulse() {
  const rows = [
    { t: 'Water main leaking near ward 12', c: 'Water', p: 'High' },
    { t: 'Streetlight out on market road', c: 'Electrical', p: 'Medium' },
    { t: 'Missed garbage pickup, block C', c: 'Sanitation', p: 'Medium' },
    { t: 'Deep pothole at bus stop', c: 'Roads', p: 'High' },
  ];
  return (
    <Frame label="Auto-triage queue" note="Illustrative">
      <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-3 px-4 py-3 text-sm">
            <span className="flex-1 truncate">{r.t}</span>
            <span className="hidden rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted sm:inline">{r.c}</span>
            <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${r.p === 'High' ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400' : 'bg-amber-500/15 text-amber-700 dark:text-amber-400'}`}>{r.p}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-xs text-muted">Category + priority predicted at 75–85% accuracy</p>
    </Frame>
  );
}

function Equity() {
  const n = 48;
  const actual = Array.from({ length: n }, (_, i) => 60 + Math.sin(i / 4) * 14 + Math.sin(i / 1.7) * 6 + i * 0.6);
  const pred = actual.map((v, i) => v + Math.sin(i / 2.3) * 4);
  const pts = (arr: number[]) => arr.map((v, i) => `${(i / (n - 1)) * 300},${150 - v}`).join(' ');
  return (
    <Frame label="Ensemble forecast" note="Illustrative">
      <svg viewBox="0 0 300 120" className="w-full" role="img" aria-label="Illustrative chart of actual price against the ensemble forecast">
        {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="var(--line)" strokeWidth="1" />)}
        <polyline points={pts(actual)} fill="none" stroke="var(--muted)" strokeWidth="1.5" />
        <polyline points={pts(pred)} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
      </svg>
      <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs text-muted">
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-muted" />Actual</span>
        <span className="flex items-center gap-2"><span className="h-0.5 w-4 bg-accent" />XGBoost · RF · SVR · LSTM blend</span>
      </div>
    </Frame>
  );
}

const VISUALS: Record<string, () => React.JSX.Element> = {
  'melody-wings': MelodyWings,
  medrelay: MedRelay,
  civicpulse: CivicPulse,
  'stock-prediction': Equity,
};

export function ProjectVisual({ id }: { id: string }) {
  const V = VISUALS[id];
  return V ? <V /> : null;
}
