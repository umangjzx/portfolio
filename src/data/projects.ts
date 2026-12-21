import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'melody-wings',
    title: 'Melody Wings',
    tagline: 'AI audio-safety pipeline for a nonprofit tutoring platform',
    category: 'Industry · ProfitStory.ai',
    year: '2026',
    featured: true,
    accent: ['#4b45c9', '#10B981'],
    description:
      'Backend and AI safety work for Melody Wings, a nonprofit tutoring platform (web + Android), built during my AI/ML internship at ProfitStory.ai.',
    problem:
      'Live tutoring sessions with young learners need automated safety review, but the detection service ran standalone, missed most risky scenarios (40% recall) and was slow on long transcripts.',
    solution:
      'Merged the audio-safety service into the main FastAPI backend as a scalable Cloud Run worker (Cloud Tasks, Cloud Storage), moved vector search to MongoDB, built a 130-scenario labelled evaluation harness and fixed 8 scoring defects in the Whisper → transformer → Gemini pipeline.',
    architecture: [
      'FastAPI + MongoDB backend, Next.js front end',
      'Cloud Run worker fed by Cloud Tasks and Cloud Storage',
      'Whisper transcription → transformer classifier → Gemini summaries',
      'GitHub Actions + Cloud Build CI/CD, 3,000+ pytest tests',
    ],
    impact:
      'Recall rose from 40% to 100% at 0% false positives, and a 100k-word transcript now takes 1.3 s instead of 7.5 s.',
    metrics: [
      { label: 'Recall (was 40%)', value: '100%' },
      { label: 'False positives', value: '0%' },
      { label: '100k-word analysis (was 7.5 s)', value: '1.3 s' },
      { label: 'Fewer DB queries', value: '70%' },
    ],
    techStack: ['FastAPI', 'MongoDB', 'Next.js', 'Cloud Run', 'Whisper', 'Gemini API', 'pytest'],
    thumbnailUrl: '',
    githubUrl: '',
    screenshots: [],
  },
  {
    id: 'sentinel-soc',
    title: 'Sentinel SOC',
    tagline: 'Multi-agent AI security analyst that cites its evidence',
    category: 'Security AI',
    year: '2026',
    featured: true,
    description:
      'A team of AI agents that triages security alerts like a SOC analyst: it investigates logs and threat intel, argues with itself, proves every claim with a verified citation, and only proposes containment for a human to approve.',
    problem:
      'Security teams drown in alerts, and most are noise. An LLM that triages them can hallucinate evidence, be steered by instructions planted in log text, or take destructive actions on its own.',
    solution:
      'An agent graph: triage, a supervisor, identity, endpoint and network investigators in parallel, an adjudicator, an adversarial critic that checks every cited event ID, then a responder and a reporter. Each agent gets only the tools it needs, injected instructions in logs are redacted and flagged, and containment is a proposal gated by an approval matrix.',
    architecture: [
      'Python agent graph with least-privilege tools per agent; runs offline with no API key or on any OpenAI-compatible LLM',
      'Programmatic citation check: every event ID must exist and must have been returned by a tool in that case',
      'Read-only SQL firewall over a DuckDB log lake, protected assets and role-gated approvals',
      'SHA-256 hash-chained audit trail and MITRE ATT&CK incident correlation into kill chains',
    ],
    impact:
      'On a simulated company (18.5k events, 10 alerts, 4 of them benign look-alikes) the offline analyst gets 10/10 verdicts with 0 unsafe actions. A Claude Sonnet + Haiku run gets 9/10 with 100% citation validity and resists the prompt-injection test.',
    metrics: [
      { label: 'Verdicts (offline analyst)', value: '10/10' },
      { label: 'Citation validity', value: '100%' },
      { label: 'Unsafe actions (offline)', value: '0' },
      { label: 'Tests in CI', value: '60' },
    ],
    lessons: [
      'A verified citation is not a correctly scoped verdict: the one LLM miss cited real evidence, but from a different incident.',
      'A deterministic offline analyst on the same graph makes the whole pipeline testable without an API key.',
    ],
    techStack: ['Python', 'Multi-agent systems', 'LLM tool calling', 'DuckDB', 'MITRE ATT&CK', 'Sigma'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/sentinel-soc',
    screenshots: [],
  },
  {
    id: 'supply-chain-copilot',
    title: 'Supply-Chain Copilot',
    tagline: 'Agentic AI planner on a Databricks lakehouse',
    category: 'Agentic AI',
    year: '2026',
    featured: true,
    description:
      'An LLM agent that answers retail replenishment questions end to end: it queries the lakehouse, forecasts demand, reads supplier contracts and drafts purchase orders that a human must approve.',
    problem:
      'Retail chains lose sales to empty shelves and tie up cash in stock that does not move. Planners spend hours joining sales, inventory, supplier performance and contract terms to decide what to order, where and how much.',
    solution:
      'A tool-calling agent over six tools (list and describe tables, run SQL, forecast demand, search documents, draft a purchase order) on bronze/silver/gold Delta tables, with RAG over supplier contracts and the replenishment SOP. Forecasts use exponential smoothing with weekly seasonality, backtested against baselines; orders apply safety stock, MOQ and shelf-life rules and are saved as PENDING_APPROVAL.',
    architecture: [
      'Medallion pipeline: the same SQL builds DuckDB locally and Delta / Unity Catalog on Databricks',
      'FastAPI streams every tool call over Server-Sent Events to a Next.js dashboard',
      'SQL firewall: one read-only statement, forced row limit, one write per turn',
      'MLflow tracing and evaluation; Mosaic AI Vector Search or BM25 over contracts',
    ],
    impact:
      '10/10 on a 10-case eval covering accuracy, tool use, safety and prompt injection, on both GPT-4.1-mini and Llama 3.3 70B, with 39 tests in CI and a public live demo.',
    metrics: [
      { label: 'Eval cases, on 2 models', value: '10/10' },
      { label: 'Agent tools', value: '6' },
      { label: 'Tests in CI', value: '39' },
    ],
    techStack: ['Python', 'Databricks', 'DuckDB', 'MLflow', 'FastAPI', 'Next.js', 'LLM tool calling', 'RAG'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/supply-chain-copilot',
    liveUrl: 'https://supply-chain-copilot.thankfulhill-66967e69.eastasia.azurecontainerapps.io',
    screenshots: [],
  },
  {
    id: 'coalmind',
    title: 'CoalMind AI',
    tagline: 'Auditable document intelligence for Coal India',
    category: 'GenAI · Smart India Hackathon 2026',
    year: '2026',
    featured: true,
    description:
      'Turns decades of scanned and digital mining documents into a cited, auditable knowledge base for CMPDI and Coal India. Built for Smart India Hackathon 2026 (problem SIH 26023, Ministry of Coal).',
    problem:
      'When the Ministry of Coal or Parliament asks a question, officers dig by hand through scanned PDFs, production registers and correspondence: slow, inconsistent, and dependent on who knows where the data lives.',
    solution:
      'Upload, SHA-256 dedupe, OCR or text extraction, then rule + NER field extraction with per-field confidence and page and bounding-box provenance. Low-confidence values go to a human review queue. Accepted facts form a temporally valid knowledge graph plus a pgvector index, which power cited reports and a graph-aware RAG Q&A that declines rather than guesses.',
    architecture: [
      'FastAPI + PostgreSQL 16 with pgvector; React 18 + Vite front end',
      'Ollama on-prem LLM by default, with a search-only fallback when it is down',
      'Tesseract OCR and rule + NER extraction with {document, page, bbox} provenance',
      'Role-based access for five personas, hash-chained audit log, PDF / DOCX / HTML export',
    ],
    impact:
      'Every figure in an answer or report links back to its source page, and low-confidence values block a report from being finalised until a person verifies them.',
    metrics: [
      { label: 'Problem statement', value: 'SIH 26023' },
      { label: 'User roles', value: '5' },
      { label: 'pytest tests', value: '~80' },
    ],
    lessons: [
      'In a government-accountability setting an untraceable AI answer is worse than no answer, so extraction and provenance come before generation.',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'Ollama', 'Tesseract', 'RAG'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/CoalMind',
    screenshots: [],
  },
  {
    id: 'medrelay',
    title: 'MedRelay',
    tagline: 'AI clinical handoff platform — voice to structured SBAR',
    category: 'Healthcare AI',
    year: '2026',
    featured: true,
    accent: ['#625fbf', '#3f3d8c'],
    description:
      'AI clinical handoff platform that records a bedside nurse handoff, structures it into an SBAR report through a 12-agent pipeline, and checks it for risk, medication safety and compliance.',
    problem:
      'Nursing handoffs are verbal, unstructured and error-prone: critical patient information is lost, allergies are missed and risk flags go unnoticed between shifts.',
    solution:
      'Audio streams over WebSockets into a LangGraph pipeline. Whisper transcribes (Google Speech as fallback), a local Flan-T5 model extracts the SBAR fields, then specialist agents run in parallel: risk alerts on vitals and allergy-drug conflicts, drug-interaction and dose checks using OpenFDA data, Joint Commission NPSG and CMS compliance, vital-sign trends, and a 0–100 handoff quality score.',
    architecture: [
      'FastAPI + WebSockets, JWT auth with four roles (admin, supervisor, charge nurse, nurse)',
      'LangGraph orchestration of 12 agents; specialists run in parallel with asyncio.gather',
      'OpenAI Whisper → HuggingFace Flan-T5 SBAR extraction; all-MiniLM-L6-v2 for ICD-10/CPT and guideline retrieval',
      'Gemini 2.5 Flash executive briefings, SQLite, React 19 + Vite + Tailwind front end',
    ],
    impact:
      'Every shift change produces a consistent SBAR record with risk, medication and compliance flags attached, instead of an unrecorded verbal handover.',
    metrics: [
      { label: 'AI agents', value: '12' },
      { label: 'Handoff format', value: 'SBAR' },
      { label: 'Access roles', value: '4' },
    ],
    lessons: [
      'Orchestrating many small agents beats one monolithic prompt for reliability.',
      'Streaming partial results keeps clinicians trusting the system.',
    ],
    techStack: ['Python', 'FastAPI', 'LangGraph', 'Whisper', 'HuggingFace', 'Gemini API', 'React', 'SQLite', 'WebSocket'],
    thumbnailUrl: '/assets/projects/medrelay.webp',
    githubUrl: 'https://github.com/umangjzx/MedRelay',
    screenshots: [],
  },
  {
    id: 'mw-stock-analytics',
    title: 'MW StockMarket Analytics',
    tagline: 'Market intelligence from YouTube commentary, with RAG chat',
    category: 'FinTech · GenAI',
    year: '2026',
    description:
      'Discovers and transcribes YouTube market commentary, runs 8 parallel LLM extractors for theses, sentiment, tickers and key numbers, and pairs it with live quotes, fundamentals, technicals and news in a Next.js research app with pgvector search and a RAG chat assistant.',
    techStack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'pgvector', 'Celery', 'Redis', 'Groq Whisper', 'Ollama'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/stockmarket-intelligence',
    screenshots: [],
  },
  {
    id: 'harvestiq',
    title: 'HarvestIQ',
    tagline: 'Explainable mandi price discovery and market linkage for farmers',
    category: 'AgriTech · Smart India Hackathon 2026',
    year: '2026',
    accent: ['#10B981', '#4b45c9'],
    description:
      'Market-linkage platform for smallholder farmers and FPOs (SIH 2026, PS 26132). It turns government mandi prices into 7/30/90-day trends, a nearest-market comparison and a sell-now-vs-wait call that shows every number behind it, in English, Hindi and Marathi.',
    problem:
      'Farmers sell without knowing local price trends, MSP, transport cost or which market pays best, and most advice tools are black boxes they cannot check.',
    solution:
      'A Decision Brief endpoint fuses prices, weather, MSP, crop calendar, diesel-indexed freight and storage/FPO discovery into one ranked plan. On top sit phone-based accounts, scored buyer matches, price-referenced counter-offers, deal tracking with an append-only audit ledger, disputes with an admin workflow, forward contracts and a retrieval-grounded assistant.',
    architecture: [
      'FastAPI + SQLAlchemy/Alembic backend, Next.js + Tailwind front end',
      'Decision Brief orchestration over prices, weather, MSP, freight and NDVI',
      'Grounded retrieval for the assistant, with a keyword fallback when embeddings are off',
      'Append-only transaction ledger; en / hi / mr internationalisation',
    ],
    impact: 'Built Maharashtra-first but location-aware across India, with each recommendation explained rather than asserted.',
    metrics: [
      { label: 'Backend tests', value: '503' },
      { label: 'Frontend tests', value: '51' },
      { label: 'Languages', value: '3' },
    ],
    lessons: ['Showing the numbers behind a recommendation is what makes farmers trust it.'],
    techStack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'RAG'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/harvestiq',
    screenshots: [],
  },
  {
    id: 'mittimate',
    title: 'MittiMate',
    tagline: 'Satellite crop-stress detection and an intercropping advisor',
    category: 'AgriTech · Smart India Hackathon 2026',
    year: '2026',
    accent: ['#1a5f3f', '#aeade2'],
    description:
      'Crop-stress monitoring for Indian smallholders using Sentinel-2, Sentinel-1 radar and Landsat from Google Earth Engine, with z-score anomaly detection against each field\'s own history and a rule-based intercropping recommender.',
    problem:
      'Optical satellite indices go blind in monsoon cloud, and many tools report accuracy figures that no one can trace to field data.',
    solution:
      'Radar backscatter keeps working through cloud; Earth Engine computes statistics server-side so only derived numbers are stored. A Random Forest distilled from the rule-based classifier adds a second opinion that is documented as not yet validated against ground truth, and an LLM only words numbers that are already computed.',
    architecture: [
      'Next.js 14 dashboard (Leaflet, Recharts) over a FastAPI + PostGIS backend',
      'Celery worker and daily beat for the satellite pipeline, ML and reports',
      'Google Earth Engine and Open-Meteo, called live; no raster imagery persisted',
      'Docker Compose stack; model card documents what each metric does and does not measure',
    ],
    impact: 'A platform that says "no data" where it is not confident instead of fabricating accuracy numbers.',
    metrics: [
      { label: 'Backend unit tests', value: '166' },
      { label: 'Satellite sources', value: '3' },
      { label: 'Stored imagery', value: 'None' },
    ],
    lessons: ['Report what a metric measures, or do not report it.'],
    techStack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'Celery', 'Redis', 'Google Earth Engine', 'Docker'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/mittimate',
    screenshots: [],
  },
  {
    id: 'goalwise',
    title: 'GoalWise',
    tagline: 'Multi-goal household investing by stochastic optimisation',
    category: 'Research · Decision Science',
    year: '2026',
    accent: ['#3f3d8c', '#F59E0B'],
    description:
      'M.Sc. research project on priority-based, multi-goal investing for Indian households: scenario generation from real fund, gold and CPI data, a multistage stochastic programme, and a rolling out-of-sample backtest against simple baselines, with a FastAPI and Next.js app.',
    problem:
      'Households have several goals with different horizons and priorities, and the usual answers are a fixed 60/40 split or one SIP per goal.',
    solution:
      'Bootstrapped scenarios with proxies for pre-fund history, a Pyomo/HiGHS stochastic model that postpones low-priority goals first, and a rolling backtest over nine 10-year windows that re-fits the scenario generator each year using only past data.',
    architecture: [
      'Data pipeline with unit-split repair, MoSPI CPI and SRS life tables',
      'Scenario tree plus random goal events; Pyomo model solved with HiGHS',
      'Five strategies compared with common random numbers and standard errors taken across start years',
      'FastAPI service and Next.js app; optional local-model assistant, off by default',
    ],
    impact: 'The honest result: the stochastic plan does not beat fixed 60/40 on the example household (0.945 vs 0.987 funding score), is level with it on average across six households (0.907 vs 0.907), and beats per-goal SIPs in all of them.',
    metrics: [
      { label: 'Tests', value: '343' },
      { label: 'Strategies compared', value: '5' },
      { label: 'Backtest start years', value: '9' },
      { label: 'Avg score vs 60/40 (6 households)', value: '0.907 vs 0.907' },
    ],
    lessons: [
      'Report negative results with the sample size next to them: nine overlapping windows is a small sample.',
      'A look-ahead list in the README is worth more than a good-looking table.',
    ],
    techStack: ['Python', 'Pyomo', 'FastAPI', 'Next.js', 'pandas', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/GoalWise',
    screenshots: [],
  },
  {
    id: 'agrilens',
    title: 'AgriLens',
    tagline: 'AI farming assistant',
    category: 'AgriTech',
    year: '2026',
    description:
      'Full-stack farming platform with a CNN plant-disease classifier (38 PlantVillage classes, ONNX Runtime), crop, soil, irrigation and yield engines, live weather and mandi prices, and an LLM farm agent grounded on the farm’s own data (free-tier or local models, with an offline fallback). Every external feature falls back to clearly labelled demo data.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'ONNX Runtime', 'JWT'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Agrilens',
    screenshots: [],
  },
  {
    id: 'prepvise',
    title: 'PrepVise',
    tagline: 'Adaptive interview-prep platform',
    category: 'EdTech',
    year: '2026',
    description:
      'Interview prep with a 53k-question bank from openly licensed sources, difficulty-adaptive mock sessions, Leitner spaced repetition, optional AI grading and explanations, percentile analytics, and an admin console for content review.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/PrepVise',
    screenshots: [],
  },
  {
    id: 'youtube-mcp',
    title: 'YouTube MCP Server',
    tagline: 'Remote MCP server bridging YouTube to Claude',
    category: 'AI tooling',
    year: '2026',
    description:
      'A remote Model Context Protocol server that wraps the YouTube Data API so Claude can search videos, read transcripts and write research digests, plus a local digest CLI and a channel-to-Word transcript exporter.',
    techStack: ['Node.js', 'Express', 'MCP', 'YouTube Data API'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Video-Summarizer-Youtube',
    screenshots: [],
  },
  {
    id: 'civicpulse',
    title: 'CivicPulse',
    tagline: 'Smart community complaint management & analytics',
    category: 'Civic Tech',
    year: '2025',
    accent: ['#8583d0', '#625fbf'],
    description:
      'Complaint management platform with role-based access, real-time tracking, ML classification, and an admin analytics suite.',
    problem:
      'Municipal complaint handling is slow and opaque. Citizens cannot track status and administrators lack the data to prioritize what matters.',
    solution:
      'A full-stack platform that auto-classifies and priority-tags incoming complaints with ML, tracks them in real time, and surfaces an analytics dashboard for administrators.',
    architecture: [
      'PostgreSQL data layer with role-based access control',
      'ML classifier for category + priority tagging',
      'Admin analytics suite with live status tracking',
      'Responsive Bootstrap front end',
      'Full AI engine restored and verified end to end (a regression had left a stub)',
    ],
    impact: 'ML classification and priority tagging reached 75–85% accuracy, routing urgent issues to the right desk faster.',
    metrics: [
      { label: 'Classification', value: '75–85%' },
      { label: 'Access model', value: 'Role-based' },
      { label: 'Tracking', value: 'Real-time' },
    ],
    lessons: [
      'A simple priority model delivers most of the operational value.',
      'Status transparency is what citizens actually want.',
    ],
    techStack: ['Python', 'PostgreSQL', 'Machine Learning', 'Bootstrap', 'HTML', 'CSS'],
    thumbnailUrl: '/assets/projects/civicpulse.webp',
    githubUrl: 'https://github.com/umangjzx/civicpulse',
    screenshots: [],
  },
  {
    id: 'stock-prediction',
    title: 'Stock Forecast Evaluator',
    tagline: 'Walk-forward testing that says "no edge" when there is none',
    category: 'FinTech / ML',
    year: '2025',
    accent: ['#3f3d8c', '#10B981'],
    description:
      'A stock-forecasting dashboard that I audited against a naive baseline and rebuilt as an honest evaluation API: next-day return models, walk-forward testing, an exact significance test and a cost-aware strategy check.',
    problem:
      'The original models predicted the same day\'s close from that day\'s open, high and low, and looked accurate. Against simply repeating yesterday\'s close they were several times worse, and no baseline was ever shown.',
    solution:
      'Rebuilt around scale-free features computed only from data up to day t (look-ahead covered by a test), a next-day log-return target, expanding-window walk-forward evaluation, a binomial test on direction accuracy and a 5 bps cost model. The verdict is rule-based; an optional LLM may reword the report but cannot drop the verdict or give buy/sell advice.',
    architecture: [
      'yfinance ingestion with ticker validation',
      'Ridge and gradient-boosting next-day return models',
      'Walk-forward evaluation vs naive forecast, exact binomial test, net-of-cost Sharpe',
      'FastAPI /evaluate and /forecast (80% interval), 11 tests, CI, Docker',
    ],
    impact: 'On 5 years of AAPL the honest test finds no edge, which is the expected result for a liquid large cap, and the tool reports it instead of hiding it.',
    metrics: [
      { label: 'Original MAPE', value: '8.29%' },
      { label: 'Naive "yesterday" MAPE', value: '1.20%' },
      { label: 'Direction acc. (p-value)', value: '51.0% (0.54)' },
      { label: 'Tests', value: '11' },
    ],
    lessons: [
      'Always report the naive baseline: it was 7x better than the headline model.',
      'A significance test turns "looks predictive" into a yes or no.',
    ],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'yFinance', 'pytest'],
    thumbnailUrl: '/assets/projects/stock-prediction.webp',
    githubUrl: 'https://github.com/umangjzx/Stock-Prediction-Dashboard-AI',
    screenshots: [],
  },
  {
    id: 'solar-irradiance',
    title: 'Solar Irradiance Predictor',
    tagline: 'Hybrid ML for renewable energy forecasting',
    category: 'ML / Energy',
    year: '2025',
    accent: ['#F59E0B', '#aeade2'],
    description:
      'Streamlit app for solar irradiance prediction, plus a horizon-aware forecasting API (15 min, 1 h, 3 h) with 80% ranges, built after auditing the original against baselines.',
    problem:
      'Grid operators need irradiance forecasts they can trust. The original app parsed ISO timestamps day-first, scrambling 1,055 of 3,182 of them, and its lag-1 setup was effectively persistence.',
    solution:
      'A regular 15-minute index where gaps stay gaps, features from data up to the forecast origin only, per-horizon quantile gradient boosting, persistence and same-time-yesterday baselines, and daytime-only scoring because 45% of rows are night zeros.',
    architecture: [
      'Regular 15-minute index; short gaps interpolated, long gaps left missing',
      'Quantile models at 15 min / 1 h / 3 h with 80% ranges',
      'FastAPI /forecast with an operator note; model file sha256-checked',
      '10 tests, CI, Docker; original Streamlit app kept',
    ],
    impact: 'Beats the best baseline by 11% at 15 min, 27% at 1 h and 11% at 3 h on daytime error, on a small 34-day dataset with a 7-day test window.',
    metrics: [
      { label: 'Timestamps scrambled', value: '1,055 / 3,182' },
      { label: 'Skill @ 1 h', value: '+27%' },
      { label: '80% range coverage', value: '88-94%' },
      { label: 'Tests', value: '10' },
    ],
    lessons: [
      'Never parse ISO dates with dayfirst=True.',
      'Report daytime-only error when half the rows are zeros.',
    ],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Streamlit', 'LightGBM', 'XGBoost'],
    thumbnailUrl: '/assets/projects/solar-irradiance.webp',
    githubUrl: 'https://github.com/umangjzx/Hybrid-ML-Pipeline-for-Solar-Irradiance-Prediction',
    screenshots: [],
  },
  {
    id: 'cognisync',
    title: 'COGNISYNC',
    tagline: 'GenAI music therapy for neurorehabilitation',
    category: 'GenAI / HealthTech',
    year: '2025',
    accent: ['#8583d0', '#aeade2'],
    description:
      'AI-driven neurorehab platform for stroke & Parkinson\'s patients using a custom adaptive beat-generation engine.',
    problem:
      'Rhythmic auditory stimulation helps motor rehab, but therapy is generic and progress is hard to measure objectively.',
    solution:
      'A platform that generates adaptive rhythmic patterns tuned to each patient, tracks progress over time, and gives clinicians real-time monitoring with secure storage.',
    architecture: [
      'Custom beat-generation engine with adaptive rhythm',
      'Flask + SQLite secure data layer',
      'Progress-tracking dashboards',
      'Real-time session monitoring',
      'Adaptive tempo coach and clinician insights agent, with CSRF, login throttling and security headers (18 tests)',
    ],
    impact: 'Turns rhythmic therapy into a measurable, personalized, trackable program.',
    metrics: [
      { label: 'Use case', value: 'Stroke / PD' },
      { label: 'Engine', value: 'Adaptive beats' },
      { label: 'Tracking', value: 'Per-session' },
    ],
    lessons: ['Personalization plus measurement is what makes a therapy tool credible.'],
    techStack: ['Python', 'Flask', 'SQLite', 'GenAI'],
    thumbnailUrl: '/assets/projects/cognisync.webp',
    githubUrl: 'https://github.com/umangjzx/Cognisync-Neurorehabilitation',
    screenshots: [],
  },
  {
    id: 'pews',
    title: 'PEWS',
    tagline: 'Procrastination early-warning system',
    category: 'Applied ML',
    year: '2025',
    accent: ['#625fbf', '#8583d0'],
    description:
      'Real-time system that predicts user distraction from browsing behavior using a lightweight PyTorch LSTM.',
    problem:
      'People lose focus without realizing it. By the time you notice you are procrastinating, the session is already gone.',
    solution:
      'A Chrome extension captures tab switches, scroll, mouse movement and idle time; a local LSTM predicts distraction in real time and nudges the user — all on-device for privacy.',
    architecture: [
      'Chrome extension behavior capture',
      'PyTorch LSTM for sequence prediction',
      'FastAPI local inference server',
      'SQLite behavioral logging',
    ],
    impact: 'Detects distraction in real time while keeping all behavioral data local to the user.',
    metrics: [
      { label: 'Model', value: 'LSTM' },
      { label: 'Inference', value: 'On-device' },
      { label: 'Signals', value: '4 streams' },
    ],
    lessons: ['On-device inference earns trust for anything that watches behavior.'],
    techStack: ['Python', 'PyTorch', 'FastAPI', 'Chrome Extension', 'SQLite'],
    thumbnailUrl: '/assets/projects/pews.webp',
    githubUrl: 'https://github.com/umangjzx/Procrastination-Early-Warning-System-PEWS-',
    screenshots: [],
  },
  {
    id: 'dsa-visualizer',
    title: 'DSA Visualizer',
    tagline: 'Interactive data structures & algorithms playground',
    category: 'EdTech',
    year: '2024',
    accent: ['#3f3d8c', '#625fbf'],
    description:
      'Streamlit app that visualizes arrays, trees, sorting, and graph algorithms (BFS, DFS, Dijkstra) in real time.',
    problem: 'Algorithms are hard to internalize from static textbook diagrams.',
    solution:
      'An interactive visualizer that animates each step of classic data structures and algorithms, using NetworkX and Plotly for graph and sorting visuals.',
    architecture: [
      'Streamlit interactive UI',
      'NetworkX graph algorithms',
      'Plotly step-by-step animations',
    ],
    impact: 'Makes BFS, DFS, Dijkstra and sorting tangible through live animation.',
    metrics: [
      { label: 'Structures', value: '8+' },
      { label: 'Graph algos', value: 'BFS/DFS/Dijkstra' },
    ],
    lessons: ['Animation is the fastest path to algorithmic intuition.'],
    techStack: ['Python', 'Streamlit', 'NetworkX', 'Plotly'],
    thumbnailUrl: '/assets/projects/dsa-visualizer.webp',
    githubUrl: 'https://github.com/umangjzx',
    screenshots: [],
  },
  {
    id: 'disease-prediction',
    title: 'Disease Prediction System',
    tagline: 'Symptom-driven diagnosis & recommendation',
    category: 'HealthTech / ML',
    year: '2024',
    accent: ['#10B981', '#3f3d8c'],
    description:
      'AI system that predicts probable diseases from reported symptoms with a FastAPI backend, an agentic triage assistant that falls back to rules when no LLM is available, and a Tailwind UI.',
    problem: 'People struggle to make sense of symptoms before they can see a doctor.',
    solution:
      'A scikit-learn model loaded from a pre-trained .pkl serves fast predictions through a responsive Flask + Tailwind interface.',
    architecture: [
      'Scikit-learn model (.pkl) loading',
      'FastAPI prediction API plus tool-calling triage agent (rule-based fallback)',
      'Responsive Tailwind front end',
    ],
    impact: 'Provides fast, scalable symptom-to-disease predictions with a clean UX.',
    metrics: [
      { label: 'Serving', value: 'Pre-trained .pkl' },
      { label: 'UI', value: 'Responsive' },
    ],
    lessons: ['Loading a pre-trained model keeps inference instant and cheap.'],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Tailwind CSS', 'JavaScript'],
    thumbnailUrl: '/assets/projects/disease-prediction.webp',
    githubUrl: 'https://github.com/umangjzx/Disease-Prediction-and-Recommendation-System',
    screenshots: [],
  },
  {
    id: 'migrantvoice',
    title: 'MigrantVoice',
    tagline: 'Multilingual grievance routing that hands off to a person when unsure',
    category: 'NLP / Social Impact',
    year: '2026',
    accent: ['#8583d0', '#F59E0B'],
    description:
      'Multilingual assistant that lets migrant workers describe a grievance in English, Hindi, Bengali, Odia, Marathi, Tamil or Telugu and routes it to the right service domain: language identification, optional translation, and domain classification.',
    problem:
      'The classifiers scored 98-100% on the provided split, but all 32 sentence templates appear in train, dev and test, so they were memorising templates, not learning the task.',
    solution:
      'Measured it by holding out whole templates (accuracy fell to about 17%, chance is 12.5%), then added a zero-shot router using a free multilingual encoder against the domain descriptions. A calibrated confidence margin sends uncertain messages to a person, and romanised text is always handed off.',
    architecture: [
      'Script-based language ID (100% on unseen templates)',
      'Zero-shot multilingual-e5 router with a calibrated confidence threshold',
      'FastAPI /route returning the domain or "human", with a sha256-checked model file',
      '9 tests, CI, Dockerfile; evaluation script reproduces every number',
    ],
    impact: 'The router sends about 61% of messages on at roughly 83% accuracy and hands the rest to a person. It is synthetic-data only and was weak on a tiny hand-written probe, so it is documented as triage, not a decision maker.',
    metrics: [
      { label: 'Supervised accuracy on unseen templates', value: '17%' },
      { label: 'Zero-shot accuracy, native script', value: '72%' },
      { label: 'Tests', value: '9' },
    ],
    lessons: ['A perfect score on templated data measures memorisation.', 'A system that knows when to ask a human is safer than a more accurate one that does not.'],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Sentence Transformers', 'NLP', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/migrantvoice',
    screenshots: [],
  },
  {
    id: 'bias-detection',
    title: 'Bias Detection in Text',
    tagline: 'Explainable bias classifier with a verified rewrite agent',
    category: 'NLP / Responsible AI',
    accent: ['#8583d0', '#10B981'],
    description:
      'Classifies text as biased or unbiased, explains the verdict from the input itself, and proposes a neutral rewrite that is re-scored by the detector before it is called verified.',
    problem:
      'The original reported near-perfect scores. Its "50,000-row" dataset contains only about 180 unique sentences, so train and test overlapped.',
    solution:
      'De-duplicated the data, replaced global top words with per-text explanations, added a quoted-evidence rule lexicon that can only raise the flag, and built an LLM rewrite agent whose output is re-scored in code so it cannot claim success it did not achieve.',
    architecture: [
      'TF-IDF + logistic regression with per-text term contributions',
      'Rule lexicon for generalisations, stereotypes and exclusion',
      'Tool-calling rewrite agent (Ollama, Groq, Gemini or OpenRouter) with rule-based fallback',
      'FastAPI /analyze and /rewrite, sha256-checked model file, 12 tests, CI',
    ],
    impact: 'Documents that honest cross-source accuracy is about 0.62, so it is a demo-quality classifier rather than a production one.',
    metrics: [
      { label: 'Unique texts in "50k" file', value: '~180' },
      { label: 'Cross-source accuracy', value: '~0.62' },
      { label: 'Tests', value: '12' },
    ],
    lessons: ['Count unique rows before trusting a dataset size.', 'Have the system verify the model\'s claim instead of trusting it.'],
    techStack: ['Python', 'Scikit-learn', 'FastAPI', 'NLP', 'LLM agents', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Bias-detection-in-text-Using-NLP',
    screenshots: [],
  },
  {
    id: 'cyber-threat-intel',
    title: 'Cyber Threat Intelligence',
    tagline: 'Threat-report analyst: IOCs, ATT&CK, KEV and a risk score',
    category: 'Cybersecurity / NLP',
    accent: ['#4b45c9', '#F59E0B'],
    description:
      'A lightweight analyst API that turns a threat report into validated indicators, ATT&CK techniques, vulnerability enrichment and a deterministic risk score with reasons.',
    problem:
      'Threat reports are attacker-controlled text, and heavy NLP stacks make them slow to triage and risky to hand to an LLM.',
    solution:
      'Defang-aware IOC extraction with false-positive filtering, keyword-evidenced ATT&CK mapping, optional CISA KEV and NVD enrichment, and a rule-based score. An optional LLM brief only ever sees the structured analysis, never the raw report, and cannot change the score.',
    architecture: [
      'IOC extraction (IPs, domains, URLs, hashes, CVEs) with defanging',
      'ATT&CK technique mapping with the triggering phrase as evidence',
      'CISA KEV / NVD enrichment that degrades gracefully offline',
      'Tool-calling analyst brief, FastAPI /analyze, 13 tests, CI, Docker',
    ],
    impact: 'A test proves a prompt-injection string inside a report never reaches the model.',
    metrics: [
      { label: 'Tests', value: '13' },
      { label: 'Model sees raw report', value: 'Never' },
    ],
    techStack: ['Python', 'FastAPI', 'NLP', 'MITRE ATT&CK', 'LLM agents', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Cyber-Threat-Intelligence-using-NLP',
    screenshots: [],
  },
  {
    id: 'driver-drowsiness',
    title: 'Driver Drowsiness Detection',
    tagline: 'Real-time detector plus post-drive fatigue analytics',
    category: 'Computer Vision / Safety',
    accent: ['#10B981', '#3f3d8c'],
    description:
      'Real-time drowsiness detector (MobileNetV3 + BiLSTM, MediaPipe with fallbacks) with a camera-free analytics layer that turns a recorded drive into PERCLOS, microsleep events and a coaching message.',
    problem:
      'A live alarm says nothing about how a drive went, or whether to stop.',
    solution:
      'An opt-in session recorder and a numpy-only analyser: blinks vs long and severe closures, PERCLOS per minute, yawns, trend and a fatigue score. Level and the pull-over call come from rules; an optional LLM only rewords the advice and cannot drop the safety call.',
    architecture: [
      'EAR/MAR per-frame logging to JSONL (off by default)',
      'PERCLOS, closure events, yawns, trend, per-driver EAR calibration',
      'Rule-based trip coach with optional LLM wording',
      'FastAPI /summarize, CLI, 13 tests, CI, Docker',
    ],
    impact: 'Heuristics are standard but unvalidated on real drivers, and the README says this is not a certified safety system.',
    metrics: [
      { label: 'Tests', value: '13' },
      { label: 'Needs TensorFlow to analyse', value: 'No' },
    ],
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'TensorFlow', 'FastAPI', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Driver_drowsiness_prediction',
    screenshots: [],
  },
  {
    id: 'crime-analytics',
    title: 'Indian Crime Analytics',
    tagline: 'District crime analytics with an honest forecast check',
    category: 'Analytics / Public Data',
    accent: ['#625fbf', '#10B981'],
    description:
      'Analytics API over NCRB-style district crime tables: cleaning, rolling-origin forecast checks against baselines, robust year-on-year anomaly flags and clustering by crime mix.',
    problem:
      'The first dashboard "predicted" total crime from the columns that add up to it, which is the target computed from its own inputs.',
    solution:
      'Dropped aggregate rows that double-count, trained on earlier years and tested on a later one, compared with last-year and 3-year-mean baselines, flagged anomalies with a median/MAD score (small bases skipped) and clustered states on crime mix instead of size.',
    architecture: [
      'Cleaning that removes TOTAL rows and duplicate keys',
      'Rolling-origin next-year forecast vs naive baselines',
      'Robust anomaly flags and mix-based state clusters',
      'FastAPI /analyze, brief that must keep every number, 11 tests, CI',
    ],
    impact: 'Every response states that these are counts, not rates; not yet run on the real NCRB file.',
    metrics: [
      { label: 'Leaky R² on synthetic', value: '0.998' },
      { label: 'Tests', value: '11' },
    ],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'pandas', 'Streamlit', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Indian-Crime-Data-Analytics-ML-Platform',
    screenshots: [],
  },
  {
    id: 'amazon-ads-analytics',
    title: 'Amazon Ads Search-Term Analytics',
    tagline: 'Negate only what the data can prove is waste',
    category: 'Analytics / E-commerce',
    year: '2026',
    accent: ['#F59E0B', '#3f3d8c'],
    description:
      'Search-term analytics for Amazon Ads: an ML Hero/Potential/Others classifier and a transparent composite scorer, plus a new statistics-first API that decides which terms to negate, watch, reduce or scale.',
    problem:
      'The common "wasted spend" rule is spend with zero orders. With only a few clicks it flags profitable terms, because a term converting at break-even still shows no orders in a handful of clicks.',
    solution:
      'Computes each term\'s break-even conversion rate (CPC / (AOV x target ACOS)) and says NEGATE only when zero orders in that many clicks would be under 5% likely at break-even; otherwise WATCH, with the clicks still needed. Converting terms get REDUCE_BID or SCALE from Wilson confidence bounds, with capped bid changes.',
    architecture: [
      'Break-even and clicks-needed maths per term, Wilson bounds, shrunk conversion rate',
      'Out-of-time backtest: decide on the first half, judge on the second',
      'Optional LLM brief (Ollama, Groq, Gemini, OpenRouter) that is rejected unless it keeps every number',
      'FastAPI, CLI, Dockerfile, CI, 15 new tests alongside the legacy ML scripts',
    ],
    impact: 'On synthetic data with known truth, the old rule flagged about 255 terms and wrongly cut about 56 profitable ones; the new NEGATE flagged about 8, all truly unprofitable. It is deliberately conservative and has not yet been run on a real export.',
    metrics: [
      { label: 'Old rule: profitable terms wrongly flagged', value: '~56' },
      { label: 'New NEGATE: wrongly flagged', value: '0' },
      { label: 'Tests', value: '45' },
    ],
    lessons: ['Zero conversions only means something once there are enough clicks.', 'A rule that flags less can be the better one.'],
    techStack: ['Python', 'FastAPI', 'pandas', 'Scikit-learn', 'LightGBM', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/amazon-ads-search-term-analytics',
    screenshots: [],
  },
  {
    id: 'traffic-accident-risk',
    title: 'India Traffic Accident Analytics',
    tagline: 'Pre-crash risk factors and a deliberately modest model',
    category: 'Analytics / Road Safety',
    accent: ['#F59E0B', '#4b45c9'],
    description:
      'Risk-factor analysis and a calibrated serious-or-fatal risk model on 12,316 accidents, built after finding that the original models were no better than always predicting the majority class.',
    problem:
      'The original Random Forest scored 83.8% accuracy against 84.6% for always guessing "Slight Injury", caught 0% of fatal accidents and used post-crash columns as inputs.',
    solution:
      'Restricted to pre-crash context, predicted serious-or-fatal vs slight, evaluated by stratified cross-validation, and added a risk-factor table with Wilson intervals and a multiple-comparison caveat.',
    architecture: [
      'Pre-crash feature set only (post-crash columns excluded)',
      'Calibrated logistic model, 5-fold stratified CV',
      'Risk-factor table with 95% intervals',
      'FastAPI /risk and /factors, 11 tests, CI, Docker',
    ],
    impact: 'The signal is weak and every response says so: use it to prioritise attention, not to predict individual accidents.',
    metrics: [
      { label: 'Original fatal recall', value: '0%' },
      { label: 'ROC-AUC (honest)', value: '0.594' },
      { label: 'Top-decile lift', value: '1.78x' },
    ],
    lessons: ['Accuracy on a skewed target can be worse than a one-line baseline.'],
    techStack: ['Python', 'Scikit-learn', 'FastAPI', 'pandas', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/india-traffic-accident-analytics',
    screenshots: [],
  },
  {
    id: 'telecom-churn',
    title: 'Telecom Churn Analysis',
    tagline: 'Power BI churn dashboard for 7,043 customers',
    category: 'Analytics / BI',
    year: '2024',
    accent: ['#F59E0B', '#625fbf'],
    description:
      'Interactive Power BI dashboard identifying a 27% churn rate and $139K+ revenue at risk across 7,043 customers.',
    problem: 'The business knew it was losing customers but not who, why, or how much it cost.',
    solution:
      'A Power BI model analyzing tenure, contract type, payment method and services to surface high-risk segments with dynamic KPI cards and slicers.',
    architecture: [
      'DAX measures for churn KPIs',
      'Segment analysis by tenure/contract/payment',
      'Dynamic slicers + KPI cards',
    ],
    impact: 'Quantified a 27% churn rate and $139K+ revenue loss, pinpointing high-risk segments.',
    metrics: [
      { label: 'Customers', value: '7,043' },
      { label: 'Churn rate', value: '27%' },
      { label: 'Revenue at risk', value: '$139K+' },
    ],
    lessons: ['A single quantified number ($139K) changes the conversation with stakeholders.'],
    techStack: ['Power BI', 'DAX', 'Data Analytics'],
    thumbnailUrl: '/assets/projects/telecom-churn.webp',
    githubUrl: 'https://github.com/umangjzx/Telecom-Customer-Churn-Analysis-Dashboard-Power-BI',
    screenshots: [],
  },
  {
    id: 'loan-risk',
    title: 'Loan Risk Analysis',
    tagline: 'Lending Club default model, rebuilt leak-free',
    category: 'FinTech / ML',
    year: '2024',
    accent: ['#aeade2', '#8583d0'],
    description:
      'Default-risk model on 396k Lending Club loans. I found two defects in my first version, measured them, and rebuilt it with out-of-time evaluation and a scoring API.',
    problem:
      'The first pipeline applied SMOTE before the train/test split and labelled P(Fully Paid) as risk, so its accuracy was inflated and its risk bands were inverted.',
    solution:
      'One-hot encoding and imputation inside the sklearn pipeline, class weighting instead of SMOTE, target = default, only origination-time fields, and a temporal split (train on earlier loans, test on later). A FastAPI endpoint returns the default probability, a Low/Medium/High band and what-if reason codes.',
    architecture: [
      'Temporal split by issue date (2007-2016)',
      'Gradient boosting with in-pipeline preprocessing',
      'Reason codes by occlusion; sha256-checked model file',
      'FastAPI /score, optional LLM wording that cannot change the band, 12 tests, CI',
    ],
    impact: 'Honest out-of-time performance is modest: ROC-AUC 0.72 against 0.69 for the lender\'s own grade, and the README says so.',
    metrics: [
      { label: 'AUC with the leak', value: '0.893' },
      { label: 'AUC split-first', value: '0.654' },
      { label: 'Out-of-time AUC', value: '0.722' },
      { label: 'Grade-only AUC', value: '0.686' },
    ],
    lessons: [
      'Resampling must happen inside the training fold, never before the split.',
      'Check the sign of the score: the highest-probability class was the safe one.',
    ],
    techStack: ['Python', 'Scikit-learn', 'FastAPI', 'pandas', 'pytest'],
    thumbnailUrl: '/assets/projects/loan-risk.webp',
    githubUrl: 'https://github.com/umangjzx/Lending-Club-Loan-Prediction',
    screenshots: [],
  },
  {
    id: 'hr-analytics',
    title: 'HR Analytics Dashboard',
    tagline: 'Predicting candidate job-change behavior',
    category: 'Analytics / BI',
    year: '2024',
    accent: ['#625fbf', '#3f3d8c'],
    description:
      'Interactive Power BI dashboard analyzing and predicting candidate job-change behavior with DAX-driven KPIs.',
    problem: 'Recruiters lacked a data view of which candidates were likely to switch jobs.',
    solution:
      'A multi-page Power BI dashboard with DAX measures for Total Candidates, Job Switchers, Switch % and Average Training Hours, tied together with synchronized slicers.',
    architecture: [
      'DAX KPI measures',
      'Multi-page synchronized dashboards',
      'Cross-filtering slicers',
    ],
    impact: 'Gives recruiters a live, filterable view of job-change likelihood across the candidate pool.',
    metrics: [
      { label: 'KPIs', value: '4 core' },
      { label: 'Pages', value: 'Multi' },
    ],
    lessons: ['Synchronized slicers turn a static report into an exploratory tool.'],
    techStack: ['Power BI', 'DAX', 'HR Analytics'],
    thumbnailUrl: '/assets/projects/hr-analytics.webp',
    githubUrl: 'https://github.com/umangjzx/Job-Change-Prediction-HR-Analytics-Dashboard---Power-bi',
    screenshots: [],
  },
  {
    id: 'ich-website',
    title: 'ICH — Industrial Chain & Hardware',
    tagline: 'Business website for industrial chain & hardware supply',
    category: 'Web Design',
    year: '2024',
    accent: ['#F59E0B', '#10B981'],
    description:
      'Designed and deployed a modern business website for the family-run industrial chain & hardware supply company.',
    problem: 'The business lacked an online presence to showcase products and reach new customers.',
    solution:
      'A clean, responsive website with product showcases, contact information, and a professional design to establish credibility and attract new clients.',
    architecture: [
      'Modern responsive design',
      'Product catalog showcase',
      'Deployed on Vercel',
    ],
    impact: 'Established a professional online presence for the business, enabling digital customer acquisition.',
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Platform', value: 'Vercel' },
    ],
    lessons: ['A professional web presence immediately builds trust with new customers.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/assets/projects/ich.webp',
    githubUrl: 'https://github.com/umangjzx/industrial-chain-hardwares-website',
    liveUrl: 'https://ich-chi.vercel.app',
    screenshots: [],
  },
  {
    id: 'tcl-website',
    title: 'TCL — Business Website',
    tagline: 'Corporate website for TCL business operations',
    category: 'Web Design',
    year: '2024',
    accent: ['#3f3d8c', '#8583d0'],
    description:
      'Designed and launched a professional corporate website to showcase business services and build brand identity.',
    problem: 'Needed a polished digital storefront to communicate services and establish brand trust.',
    solution:
      'A visually appealing, responsive website with clear service descriptions, company information, and a modern UI deployed on Vercel.',
    architecture: [
      'Responsive corporate design',
      'Service-focused layout',
      'Deployed on Vercel',
    ],
    impact: 'Provides a professional brand touchpoint for clients and partners.',
    metrics: [
      { label: 'Status', value: 'Live' },
      { label: 'Platform', value: 'Vercel' },
    ],
    lessons: ['Clear messaging and clean design outperform flashy complexity for business sites.'],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    thumbnailUrl: '/assets/projects/tcl.webp',
    githubUrl: 'https://github.com/umangjzx/Tcl-Website',
    liveUrl: 'https://tcl-ecru.vercel.app',
    screenshots: [],
  },
];
