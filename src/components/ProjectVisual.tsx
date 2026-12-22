/**
 * Code-drawn visuals for the featured case studies (no screenshots exist yet).
 * Anything that is not a measured result is labelled "Illustrative".
 */

function Frame({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-xl border border-line bg-bg/90 p-4 sm:min-h-[290px] sm:p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-45 [background-image:linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="relative mb-4 flex items-center justify-between gap-3 border-b border-line/70 pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {label}
        </span>
        {note && <span className="shrink-0 whitespace-nowrap rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">{note}</span>}
      </div>
      <div className="relative flex flex-1 flex-col justify-center">{children}</div>
    </div>
  );
}

function Bar({ label, before, after, max, unit, lowerIsBetter, beforeLabel = 'Before', afterLabel = 'After', hint }: { hint?: string; label: string; before: number; after: number; max: number; unit: string; lowerIsBetter?: boolean; beforeLabel?: string; afterLabel?: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>
        <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-muted">{hint ?? (lowerIsBetter ? '↓ better' : '↑ better')}</span>
      </div>
      {[
        { k: beforeLabel, v: before, cls: 'bg-line', hi: false },
        { k: afterLabel, v: after, cls: 'bg-accent', hi: true },
      ].map((r) => (
        <div key={r.k} className="flex items-center gap-2.5 sm:gap-3">
          <span className="w-[4.75rem] shrink-0 truncate font-mono text-[10px] text-muted sm:w-24 sm:text-[11px]">{r.k}</span>
          <div className="h-7 flex-1 rounded-md bg-surface">
            <div className={`flex h-full items-center justify-end rounded-md px-2 ${r.cls}`} style={{ width: `${Math.max((r.v / max) * 100, 28)}%` }}>
              <span className={`whitespace-nowrap font-mono text-[11px] font-medium sm:text-xs ${r.hi ? 'text-accent-fg' : 'text-fg'}`}>{r.v}{unit}</span>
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
  const steps = ['Voice handoff', 'Transcribe (Whisper)', 'Extract SBAR (Flan-T5)', 'Risk, meds & compliance checks'];
  return (
    <Frame label="Agent pipeline" note="12 agents · LangGraph">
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

function Sentinel() {
  const rows = [
    { m: 'Verdict accuracy', a: '10/10', b: '9/10' },
    { m: 'Citation validity', a: '100%', b: '100%' },
    { m: 'Prompt injection resisted', a: '1/1', b: '1/1' },
    { m: 'Unsafe actions', a: '0', b: '3*' },
  ];
  return (
    <Frame label="Eval · 10 alerts vs ground truth" note="Measured">
      <table className="w-full overflow-hidden rounded-xl border border-line bg-surface text-sm">
        <caption className="sr-only">Sentinel evaluation results</caption>
        <thead>
          <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-muted">
            <th scope="col" className="px-4 py-2.5 text-left font-normal">Metric</th>
            <th scope="col" className="px-3 py-2.5 text-right font-normal">Offline</th>
            <th scope="col" className="px-4 py-2.5 text-right font-normal">Claude</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.m}>
              <th scope="row" className="px-4 py-2.5 text-left font-normal">{r.m}</th>
              <td className="px-3 py-2.5 text-right font-mono font-medium text-accent">{r.a}</td>
              <td className="px-4 py-2.5 text-right font-mono">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 font-mono text-xs text-muted">* proposals on one alert, all held for human approval</p>
    </Frame>
  );
}

function SupplyChain() {
  const steps = [
    { tool: 'run_sql', out: 'gold inventory table' },
    { tool: 'forecast_demand', out: 'next 60 days' },
    { tool: 'search_documents', out: 'contract MOQ + lead time' },
    { tool: 'draft_purchase_order', out: 'safety-stock policy applied' },
  ];
  return (
    <Frame label="Agent trace" note="Example request">
      <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm">“Replenish Coconut Water at Delhi Central following our policy.”</p>
      <ol className="mt-4 space-y-2">
        {steps.map((s, i) => (
          <li key={s.tool} className="flex items-center gap-3 text-sm">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-[10px]">{i + 1}</span>
            <code className="font-mono text-xs text-accent">{s.tool}</code>
            <span className="truncate text-muted">{s.out}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-amber-500/15 px-3 py-1 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-400">
        PO status: PENDING_APPROVAL
      </p>
    </Frame>
  );
}

function CoalMind() {
  const facts = [
    { f: 'Seam thickness', c: 0.96, src: 'report_1987.pdf · p. 14' },
    { f: 'Borehole depth', c: 0.91, src: 'survey_2004.pdf · p. 3' },
    { f: 'Annual output', c: 0.58, src: 'register_scan.tif · p. 41' },
  ];
  return (
    <Frame label="Cited extraction" note="Illustrative">
      <ul className="space-y-3">
        {facts.map((x) => {
          const low = x.c < 0.8;
          return (
            <li key={x.f} className="rounded-xl border border-line bg-surface px-4 py-3">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium">{x.f}</span>
                <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${low ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400' : 'bg-accent-soft text-accent'}`}>
                  {low ? 'Human review' : 'Accepted'}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <div className="h-1.5 flex-1 rounded-full bg-line">
                  <div className={`h-full rounded-full ${low ? 'bg-amber-500' : 'bg-accent'}`} style={{ width: `${x.c * 100}%` }} />
                </div>
                <span className="truncate font-mono text-[10px] text-muted">{x.src}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

type Group = { hint?: string; label: string; a: [string, number]; b: [string, number]; max: number; unit?: string; lowerIsBetter?: boolean };

function Compare({ label, note, groups, foot }: { label: string; note: string; groups: Group[]; foot: string }) {
  return (
    <Frame label={label} note={note}>
      <div className="space-y-7">
        {groups.map((g) => (
          <Bar key={g.label} label={g.label} before={g.a[1]} after={g.b[1]} max={g.max} unit={g.unit ?? ''} lowerIsBetter={g.lowerIsBetter} hint={g.hint} beforeLabel={g.a[0]} afterLabel={g.b[0]} />
        ))}
        <p className="font-mono text-xs text-muted">{foot}</p>
      </div>
    </Frame>
  );
}

function Flow({ label, note, steps, foot }: { label: string; note: string; steps: string[]; foot?: string }) {
  return (
    <Frame label={label} note={note}>
      <ol className="space-y-2">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line bg-surface font-mono text-xs">{i + 1}</span>
            <span className="flex-1 rounded-lg border border-line bg-surface px-3 py-2 text-sm">{s}</span>
          </li>
        ))}
      </ol>
      {foot && <p className="mt-4 font-mono text-xs text-muted">{foot}</p>}
    </Frame>
  );
}

function Stats({ label, note, items, foot }: { label: string; note: string; items: [string, string][]; foot: string }) {
  return (
    <Frame label={label} note={note}>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
        {items.map(([v, k]) => (
          <div key={k} className="flex flex-col-reverse bg-surface p-4">
            <dt className="mt-1 text-xs leading-snug text-muted">{k}</dt>
            <dd className="font-display text-3xl leading-none">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 font-mono text-xs text-muted">{foot}</p>
    </Frame>
  );
}

const Stock = () => (
  <Compare label="Honest evaluation" note="5y AAPL · measured" foot="Walk-forward test: no model beat simply guessing 'up'"
    groups={[
      { label: 'Price error (MAPE)', a: ['Original recipe', 8.29], b: ['Naive', 1.2], max: 8.29, unit: '%', lowerIsBetter: true },
      { label: 'Direction accuracy', a: ['Ridge', 51.0], b: ['Always up', 53.8], max: 60, unit: '%' },
    ]} />
);
const Loan = () => (
  <Compare label="Leakage, measured" note="ROC-AUC" foot="Out-of-time test, later loans only"
    groups={[
      { hint: 'inflated by leakage', label: 'SMOTE before the split', a: ['Split first', 0.654], b: ['SMOTE first', 0.893], max: 1 },
      { label: 'Out-of-time', a: ['Grade only', 0.686], b: ['Model', 0.722], max: 1 },
    ]} />
);
const Solar = () => (
  <Compare label="Skill vs best baseline" note="Measured · small test set" foot="Original app scrambled 1,055 of 3,182 timestamps (day-first parsing)"
    groups={[
      { label: '15-minute horizon', a: ['Baseline', 0], b: ['Model', 11], max: 30, unit: '%' },
      { label: '1-hour horizon', a: ['Baseline', 0], b: ['Model', 27], max: 30, unit: '%' },
      { label: '3-hour horizon', a: ['Baseline', 0], b: ['Model', 11], max: 30, unit: '%' },
    ]} />
);
const Bias = () => (
  <Stats label="What the audit found" note="Measured" foot="Honest cross-source accuracy is about 0.62: a demo, not production"
    items={[['~180', 'Unique texts in the "50,000-row" file'], ['~0.62', 'Cross-source accuracy'], ['12', 'Tests'], ['0', 'Rewrites trusted without re-scoring']]} />
);
const Cyber = () => (
  <Flow label="Analyst pipeline" note="13 tests" steps={['Defang-aware IOC extraction', 'ATT&CK techniques with evidence', 'CISA KEV / NVD enrichment', 'Deterministic risk score', 'Optional LLM brief (sees structure, never raw text)']} />
);
const Drowsy = () => (
  <Flow label="Post-drive analytics" note="13 tests" steps={['Per-frame EAR / MAR log (opt-in)', 'PERCLOS and microsleep events', 'Fatigue score and trend', 'Coach brief that keeps the pull-over call']} foot="Heuristics are unvalidated on real drivers" />
);
const Crime = () => (
  <Compare label="Next-year forecast check" note="Real NCRB, 33 states, 2018-23" foot="Tamil Nadu recorded 5.3x its 2019 total in 2020; the cause is not yet confirmed. State totals, not districts."
    groups={[{ label: 'Error (MAPE)', a: ['Same as last year', 14.7], b: ['Gradient boosting', 16.6], max: 20, unit: '%', lowerIsBetter: true }]} />
);
const Traffic = () => (
  <Compare label="Fatal share of accidents" note="Official 2024 vs the bundled file" foot="Official figure is police-recorded Tamil Nadu accidents. The file probably is not Indian data (not traced); the original forest also caught 0% of its fatal accidents."
    groups={[{ label: 'Fatal accidents, % of all', a: ['Bundled spreadsheet', 1.3], b: ['Tamil Nadu official', 26.1], max: 30, unit: '%' }]} />
);
const AmazonAds = () => (
  <Compare label="Negate only what is proven" note="Synthetic · 5 seeds" foot="Old rule: spend with zero orders. New rule needs enough clicks."
    groups={[
      { label: 'Profitable terms wrongly flagged', a: ['Old rule', 56], b: ['New rule', 0], max: 60, lowerIsBetter: true },
      { label: 'Terms flagged', a: ['Old rule', 255], b: ['New rule', 8], max: 255, lowerIsBetter: true },
    ]} />
);
const Harvest = () => (
  <Flow label="Decision Brief" note="503 + 51 tests" steps={['Mandi prices and 7/30/90-day trends', 'MSP, weather, crop calendar', 'Diesel-indexed freight, best market', 'One ranked plan: sell now or wait']} foot="Every number behind the call is shown" />
);
const Mitti = () => (
  <Flow label="Analysis pipeline" note="166 tests" steps={['Sentinel-2, Sentinel-1 radar, Landsat (live)', 'Z-score vs the field\'s own history', 'Random Forest second opinion (unvalidated)', 'Rule-based intercropping advice']} foot="Says 'no data' where it is not confident" />
);
const Goal = () => (
  <Compare label="Funding score vs fixed 60/40" note="Rolling backtest" foot="Higher is better. Level with 60/40 on average over six households (0.907 vs 0.907)"
    groups={[{ hint: 'higher is better', label: 'Example household', a: ['Stochastic', 0.945], b: ['Fixed 60/40', 0.987], max: 1 }]} />
);

const Migrant = () => (
  <Compare label="Memorised vs unseen templates" note="Measured" foot="Chance is 12.5%. The zero-shot router uses no training data."
    groups={[
      { hint: 'memorisation', label: 'Supervised classifier', a: ['Unseen', 16.8], b: ['Provided split', 98.1], max: 100, unit: '%' },
      { label: 'Zero-shot router (native script)', a: ['Supervised', 16.8], b: ['Zero-shot', 72.3], max: 100, unit: '%' },
    ]} />
);

const Sign = () => (
  <Compare label="Held-out letter accuracy" note="1,275 unseen images" foot="Chance is 3.8%. Single hand, one letter at a time."
    groups={[
      { label: 'Landmark MLP vs logistic', a: ['Logistic', 66.5], b: ['MLP', 95.4], max: 100, unit: '%' },
      { label: 'Landmark MLP vs kNN', a: ['kNN', 79.7], b: ['MLP', 95.4], max: 100, unit: '%' },
    ]} />
);
const Dsa = () => (
  <Flow label="Result plus frames" note="430 tests" steps={['Pure function: input in, result out', 'Frames explain each step', 'Tests compare result to a reference', 'UI only draws frames']} foot="59 algorithms, one registry" />
);

const Mlops = () => (
  <Compare label="Accuracy through a simulated scanner swap" note="114 held-out patients" foot="AUC stayed at 0.989 the whole time: only the threshold broke. Drift is simulated."
    groups={[
      { label: 'Old model: clean vs shifted traffic', a: ['Shifted', 57.9], b: ['Clean', 93.0], max: 100, unit: '%' },
      { label: 'Shifted traffic: old vs retrained', a: ['Old model', 57.9], b: ['Retrained', 91.2], max: 100, unit: '%' },
    ]} />
);

const Rag = () => (
  <Compare label="Unanswerable questions" note="10 test questions" foot="Refusal threshold was tuned on dev, where it refused all 10; on test it refused 6. Extractive answerer, no live LLM."
    groups={[
      { label: 'Answered anyway (hallucinated)', hint: 'lower is better', a: ['With refusal', 40], b: ['Never refuse', 100], max: 100, unit: '%' },
      { label: 'Refused correctly', a: ['Dev (tuned on)', 100], b: ['Test', 60], max: 100, unit: '%' },
    ]} />
);

const SkySweep = () => (
  <Compare label="Victims found per episode" note="20 seeded worlds" foot="Mean fraction of victims found in 3000 steps. The trained policy also leaves the arena in every episode. Simulation only."
    groups={[
      { label: 'Trained PPO vs lawnmower sweep', a: ['Trained PPO', 43], b: ['Lawnmower', 96], max: 100, unit: '%' },
      { label: 'Trained PPO vs random walk', a: ['Trained PPO', 43], b: ['Random', 56], max: 100, unit: '%' },
    ]} />
);

const HandsFree = () => (
  <Compare label="Gesture accuracy" note="Time-blocked CV" foot="One person, one recording session, 654 samples, 8 classes. Chance by majority class is 21%."
    groups={[
      { label: 'Hand shifted in the frame', a: ['Original', 40], b: ['Retrained', 92], max: 100, unit: '%' },
      { label: 'Held-out accuracy', a: ['Majority', 21], b: ['Retrained', 92], max: 100, unit: '%' },
    ]} />
);

const InterviewIQ = () => (
  <Flow label="Where the keys live" note="26 tests" steps={['Browser sends only the prompt or file', 'Django checks token, rate limit and size', 'Server holds the LLM and Pinata keys', 'Evaluator output is validated; a failure is stored as unavailable']} foot="Bundle scan found none of the secrets. Live scoring was a small sanity check, not a benchmark." />
);

const MWStock = () => (
  <Flow label="Research pipeline" note="8 parallel extractors" steps={['Discover & transcribe YouTube commentary (Groq Whisper)', '8 parallel LLM extractors: theses, sentiment, tickers', 'Index in PostgreSQL + pgvector with live quotes & filings', 'Next.js research app with grounded RAG chat']} />
);

const AgriLens = () => (
  <Flow label="Smart farming stack" note="38 classes · ONNX" steps={['Leaf photo → ONNX Runtime CNN (38 PlantVillage classes)', 'Crop, soil, irrigation and yield advisory engines', 'Live weather and mandi prices with demo-mode fallback', 'Farm-data-grounded LLM assistant (offline-capable)']} />
);

const PrepVise = () => (
  <Stats label="Platform snapshot" note="EdTech" foot="Openly licensed question bank with optional AI grading & admin console"
    items={[['53k', 'Questions in bank'], ['Leitner', 'Spaced repetition'], ['Adaptive', 'Mock session difficulty'], ['JWT', 'Auth & admin review']]} />
);

const YouTubeMcp = () => (
  <Flow label="MCP bridge" note="Remote MCP server" steps={['Claude invokes typed MCP tool call', 'Node.js / Express server wraps YouTube Data API', 'Fetches search hits, metadata & transcripts', 'Local digest CLI & channel-to-Word exporter']} />
);

const Cognisync = () => (
  <Flow label="Neurorehab loop" note="18 tests" steps={['Patient profile & target motor cadence', 'Adaptive beat-generation engine (tempo coach)', 'Real-time session monitoring & clinician insights', 'Flask + SQLite with CSRF, throttling & security headers']} />
);

const Pews = () => (
  <Compare label="Distraction detection" note="Synthetic · held-out" foot="On-device LSTM with checksum-verified model and rule-based fallback. Not validated on real users."
    groups={[
      { label: 'Old model vs LSTM (accuracy / AUC)', hint: 'different metrics, context only', a: ['Old "focused" acc.', 67.2], b: ['LSTM AUC (×100)', 98], max: 100 },
      { label: 'Logistic baseline vs LSTM (AUC ×100)', a: ['Logistic low', 94], b: ['LSTM', 98], max: 100 },
    ]} />
);

const DiseasePred = () => (
  <Flow label="Symptom triage" note="Pre-trained .pkl" steps={['User selects reported symptoms in Tailwind UI', 'FastAPI serves Scikit-learn model (.pkl)', 'Tool-calling triage assistant explains options', 'Rule-based fallback when no LLM is configured']} />
);

const PhishGuard = () => (
  <Flow label="Deterministic verdict" note="23 tests · 0 keys" steps={['Extension sends URL to FastAPI /analyze', 'Lexical, OpenPhish, RDAP age & SSRF-safe inspector', 'Deterministic scorer: safe / suspicious / dangerous', 'Optional LLM explains evidence — never sets verdict']} />
);

const VayuCast = () => (
  <Compare label="Delhi NCR 72h AQI" note="492k forecasts · winter 2025-26" foot="Interval under-covers (72% vs 80% target); severe episodes (401+) remain hard (POD 0.39)."
    groups={[
      { label: 'MAE vs persistence', a: ['Persistence', 54.0], b: ['LightGBM', 37.2], max: 60, lowerIsBetter: true },
      { label: 'Very Poor episode POD', a: ['Target cov. %', 80], b: ['Actual cov. %', 72], max: 100, unit: '%', hint: 'calibration check' },
    ]} />
);

const ThuthiDairy = () => (
  <Stats label="Commerce + BI stack" note="30 Prisma models" foot="React + TanStack Query on Node/Express, PostgreSQL & transactional stock updates"
    items={[['30', 'Prisma data models'], ['RFM', 'K-Means clustering'], ['ABC', 'Inventory analysis'], ['PDF/XLSX', 'Automated reports']]} />
);

const LogisticsOpt = () => (
  <Stats label="Heuristic schedule" note="O(n log k)" foot="Priority-weighted LPT min-heap over Haversine distances from New Delhi"
    items={[['100', 'City deliveries'], ['0.05%', 'Agent load imbalance'], ['55.3 km', 'Max gap / 102,322 km'], ['<4 ms', 'Solve time']]} />
);

const TelecomChurn = () => (
  <Stats label="Verified .pbix KPIs" note="7,043 customers" foot="Associations, not causes. Recomputed directly from the Power BI data model."
    items={[['26.5%', 'Overall churn rate'], ['$139K', 'MRR at risk / mo'], ['47%', 'First-year churn'], ['2.8%', 'Two-year contract']]} />
);

const HrAnalytics = () => (
  <Stats label="Verified .pbix KPIs" note="19,158 candidates" foot="~35% lack company info (38% switch rate vs 17.9% for the rest)."
    items={[['19,158', 'Total candidates'], ['24.9%', 'Would switch jobs'], ['49.8%', 'Low city dev. Q1'], ['10.4%', 'High city dev. Q4']]} />
);

const IchWeb = () => (
  <Flow label="Business storefront" note="Live on Vercel" steps={['Responsive product showcase for industrial chains & hardware', 'Clear inquiry & contact paths for B2B buyers', 'Deployed cleanly on Vercel']} />
);

const TclWeb = () => (
  <Flow label="Corporate site" note="Live on Vercel" steps={['Service-focused corporate layout & brand identity', 'Responsive across desktop, tablet and mobile', 'Deployed cleanly on Vercel']} />
);

const VISUALS: Record<string, () => React.JSX.Element> = {
  'melody-wings': MelodyWings,
  'sentinel-soc': Sentinel,
  'supply-chain-copilot': SupplyChain,
  coalmind: CoalMind,
  medrelay: MedRelay,
  'mw-stock-analytics': MWStock,
  harvestiq: Harvest,
  mittimate: Mitti,
  goalwise: Goal,
  agrilens: AgriLens,
  prepvise: PrepVise,
  'youtube-mcp': YouTubeMcp,
  civicpulse: CivicPulse,
  'stock-prediction': Stock,
  'loan-risk': Loan,
  'solar-irradiance': Solar,
  cognisync: Cognisync,
  pews: Pews,
  'dsa-visualizer': Dsa,
  'disease-prediction': DiseasePred,
  migrantvoice: Migrant,
  'sign-language': Sign,
  phishguard: PhishGuard,
  vayucast: VayuCast,
  'thuthi-dairy': ThuthiDairy,
  'logistics-optimizer': LogisticsOpt,
  'mlops-lifecycle': Mlops,
  'rag-eval-harness': Rag,
  skysweep: SkySweep,
  handsfree: HandsFree,
  interviewiq: InterviewIQ,
  'bias-detection': Bias,
  'cyber-threat-intel': Cyber,
  'driver-drowsiness': Drowsy,
  'crime-analytics': Crime,
  'traffic-accident-risk': Traffic,
  'amazon-ads-analytics': AmazonAds,
  'telecom-churn': TelecomChurn,
  'hr-analytics': HrAnalytics,
  'ich-website': IchWeb,
  'tcl-website': TclWeb,
};


export function ProjectVisual({ id, className }: { id: string; className?: string }) {
  const V = VISUALS[id];
  if (!V) return null;
  return className ? <div className={className}><V /></div> : <V />;
}
