import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'melody-wings',
    title: 'Melody Wings',
    tagline: 'Production audio-safety pipeline for a nonprofit tutoring platform',
    category: 'Industry · ProfitStory.ai',
    year: '2026',
    featured: true,
    accent: ['#4b45c9', '#10B981'],
    description:
      'Core backend and AI-safety engineering for Melody Wings (web + Android), built during my six-month internship at ProfitStory.ai.',
    problem:
      'Live tutoring sessions with young learners required automated safety checks, but the service ran isolated from the core API, missed 60% of risky scenarios, and choked on long transcripts.',
    impact:
      'Safety recall jumped from 40% to 100% at 0% false positives. Transcript analysis (100k words) dropped from 7.5 s to 1.3 s, caching eliminated 70% of reference-endpoint queries, and retiring Redis cut ~100 MB of memory.',
    solution:
      'Folded the audio-safety service into the main FastAPI backend as an async Cloud Run worker (Cloud Tasks + Cloud Storage), replaced ChromaDB with MongoDB vector search, shipped 24 secured admin APIs (68 tests), and resolved 8 scoring bugs in the Whisper → transformer → Gemini pipeline via a 130-scenario labelled harness. Also removed Redis (~100 MB freed), cut DB reads 70% through caching, and fixed a live Stripe checkout regression.',
    architecture: [
      'FastAPI + MongoDB vector search backend, Next.js front end (web + Android platform)',
      'Cloud Run worker fed by Cloud Tasks and Cloud Storage; 24 secured admin APIs (68 tests)',
      'Whisper transcription → transformer classifier → Gemini summaries (130-scenario eval harness)',
      'Response caching (−70% DB queries), Redis removed (~100 MB saved), Stripe checkout fix',
      'GitHub Actions + Cloud Build CI/CD, 3,000+ pytest tests (RBAC, JWT, field-level PII encryption)',
    ],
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
    tagline: 'Multi-agent security analyst that verifies every citation',
    category: 'Security AI',
    year: '2026',
    featured: true,
    description:
      'A graph of specialised AI agents that triages security alerts end to end — investigating logs in parallel, challenging its own conclusions, proving every cited event ID, and holding containment actions for human sign-off.',
    problem:
      'SOC teams burn out on alert noise, yet naive LLM triage introduces worse risks: hallucinated evidence, prompt injections hidden in log strings, and unchecked destructive actions.',
    solution:
      'Designed a least-privilege agent graph: triage, supervisor, parallel identity/endpoint/network investigators, adjudicator, adversarial citation critic, responder, and reporter. Untrusted log text is redacted for injections, and every containment step outputs a role-gated proposal.',
    architecture: [
      'Python agent graph with least-privilege tools per agent; runs offline with no API key or on any OpenAI-compatible LLM',
      'Programmatic citation check: every event ID must exist and must have been returned by a tool in that case',
      'Read-only SQL firewall over a DuckDB log lake, protected assets and role-gated approvals',
      'SHA-256 hash-chained audit trail and MITRE ATT&CK incident correlation into kill chains',
    ],
    impact:
      'Offline analyst hits 10/10 verdicts with 0 unsafe actions across 18.5k simulated events (10 alerts, 4 benign look-alikes). Claude Sonnet + Haiku scores 9/10 with 100% citation validity and blocks the prompt-injection probe.',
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
    tagline: 'Tool-calling replenishment planner on a Databricks lakehouse',
    category: 'Agentic AI',
    year: '2026',
    featured: true,
    description:
      'End-to-end retail planning copilot: queries medallion Delta tables, forecasts demand, retrieves supplier contract terms, and drafts purchase orders held for human approval.',
    problem:
      'Planners juggle stockouts against overstock daily, stitching together sales, inventory, lead times, and contract clauses by hand before every reorder.',
    solution:
      'Wired six guarded tools (schema lookup, read-only SQL, weekly-seasonal forecasting, contract RAG, and PO drafting) across bronze/silver/gold tables. Every drafted order enforces safety stock, MOQ, and shelf-life rules and lands as PENDING_APPROVAL.',
    architecture: [
      'Medallion pipeline: the same SQL builds DuckDB locally and Delta / Unity Catalog on Databricks',
      'FastAPI streams every tool call over Server-Sent Events to a Next.js dashboard',
      'SQL firewall: one read-only statement, forced row limit, one write per turn',
      'MLflow tracing and evaluation; Mosaic AI Vector Search or BM25 over contracts',
    ],
    impact:
      'Scored 10/10 across accuracy, tool use, safety, and injection evals on both GPT-4.1-mini and Llama 3.3 70B, backed by 39 CI tests and a live deployment.',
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
    tagline: 'Provenance-first document intelligence for Coal India',
    category: 'GenAI / Document Intelligence',
    year: '2026',
    featured: true,
    description:
      'Converts decades of scanned mining registers, reports, and correspondence into a cited, review-gated knowledge base for CMPDI and Coal India.',
    problem:
      'Answering Ministry or Parliamentary queries meant officers manually hunting through scanned PDFs and paper ledgers — slow, fragile, and dependent on institutional memory.',
    solution:
      'Built an ingest pipeline combining SHA-256 dedupe, Tesseract OCR, and rule+NER extraction with bounding-box provenance. Low-confidence values route to human review, while verified facts populate a temporal knowledge graph and pgvector index for refusal-capable RAG Q&A.',
    architecture: [
      'FastAPI + PostgreSQL 16 with pgvector; React 18 + Vite front end',
      'Ollama on-prem LLM by default, with a search-only fallback when it is down',
      'Tesseract OCR and rule + NER extraction with {document, page, bbox} provenance',
      'Role-based access for five personas, hash-chained audit log, PDF / DOCX / HTML export',
    ],
    impact:
      'Every figure traces directly to its source page and box. Unverified low-confidence extractions physically block final report export until a reviewer signs off.',
    metrics: [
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
    tagline: 'Real-time voice-to-SBAR clinical handoff platform',
    category: 'Healthcare AI',
    year: '2026',
    featured: true,
    accent: ['#625fbf', '#3f3d8c'],
    description:
      'Records bedside nurse shift handoffs over WebSockets and runs a 12-agent LangGraph pipeline to produce structured, safety-checked SBAR reports.',
    problem:
      'Verbal shift handoffs drop critical context — allergies, vitals trends, and medication conflicts routinely slip between outgoing and incoming nurses.',
    solution:
      'Streams audio to Whisper transcription and local Flan-T5 SBAR extraction, then fans out parallel specialist agents for vital-sign risks, OpenFDA drug-interaction checks, NPSG/CMS compliance, and a 0–100 handoff quality score.',
    architecture: [
      'FastAPI + WebSockets, JWT auth with four roles (admin, supervisor, charge nurse, nurse)',
      'LangGraph orchestration of 12 agents; specialists run in parallel with asyncio.gather',
      'OpenAI Whisper → HuggingFace Flan-T5 SBAR extraction; all-MiniLM-L6-v2 for ICD-10/CPT and guideline retrieval',
      'Gemini 2.5 Flash executive briefings, SQLite, React 19 + Vite + Tailwind front end',
    ],
    impact:
      'Replaces unrecorded verbal handovers with consistent, auditable SBAR records carrying live risk, medication, and compliance flags.',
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
    problem:
      'Retail researchers spend hours watching long financial commentary videos and cross-checking claims manually against live prices, fundamentals, and technical indicators.',
    solution:
      'Built an automated ingestion pipeline that discovers and transcribes YouTube commentary via Groq Whisper, runs 8 parallel LLM extractors for structured theses, sentiment, tickers, and numeric claims, and indexes everything in pgvector alongside live market data.',
    architecture: [
      'Celery + Redis task queue for async video discovery and transcription (Groq Whisper)',
      '8 parallel LLM extractors (Ollama) producing structured theses, tickers & sentiment',
      'PostgreSQL + pgvector hybrid retrieval powering a grounded RAG chat assistant',
      'FastAPI backend feeding a Next.js research dashboard with live quotes & technicals',
    ],
    techStack: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL', 'pgvector', 'Celery', 'Redis', 'Groq Whisper', 'Ollama'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/stockmarket-intelligence',
    screenshots: [],
  },
  {
    id: 'harvestiq',
    title: 'HarvestIQ',
    tagline: 'Explainable mandi price discovery and market linkage for farmers',
    category: 'AgriTech',
    year: '2026',
    accent: ['#10B981', '#4b45c9'],
    description:
      'Market-linkage platform for smallholder farmers and FPOs. It turns government mandi prices into 7/30/90-day trends, a nearest-market comparison and a sell-now-vs-wait call that shows every number behind it, in English, Hindi and Marathi.',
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
    category: 'AgriTech',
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
    problem:
      'Smallholder farmers need actionable disease diagnosis, weather, soil, and mandi price intelligence in one place, without broken screens when external APIs are unavailable.',
    solution:
      'Combined an ONNX-served 38-class CNN plant-disease classifier with domain engines for crop, soil, irrigation, and yield, backed by a farm-data-grounded LLM agent and explicit demo-mode fallbacks for every external feed.',
    architecture: [
      'React front end with JWT auth and Node.js / Express REST API',
      'MongoDB persistence for farm profiles, diagnostics, and advisory logs',
      'ONNX Runtime CNN inference covering 38 PlantVillage disease classes',
      'Grounded LLM farm agent with local/free-tier routing and offline fallback',
    ],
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
    problem:
      'Generic static question lists waste prep time by repeating mastered topics while failing to adapt difficulty or track recall over time.',
    solution:
      'Curated a 53k-question bank with difficulty-adaptive mock interviews, Leitner spaced-repetition scheduling, optional AI grading and explanations, percentile analytics, and a content-review admin console.',
    architecture: [
      'React front end with percentile analytics and session runner',
      'Node.js / Express API with JWT authentication and admin review console',
      'MongoDB storing the 53k-question bank and spaced-repetition state',
      'Optional AI grading and explanation layer with structured feedback',
    ],
    metrics: [
      { label: 'Question bank', value: '53k' },
      { label: 'Scheduling', value: 'Leitner SR' },
    ],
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
    problem:
      'Working with long YouTube research videos inside Claude requires repetitive manual transcript copying and loses structured search across channels.',
    solution:
      'Built a remote MCP server wrapping the YouTube Data API for direct search, transcript retrieval, and digest generation in Claude, paired with a local CLI and channel-to-DOCX exporter.',
    architecture: [
      'Node.js + Express remote MCP server exposing typed YouTube tools',
      'YouTube Data API integration for search, metadata, and transcripts',
      'Local digest CLI and batch channel-to-Word transcript exporter',
    ],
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
    liveUrl: 'https://civicpulse-umber.vercel.app',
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
    year: '2026',
    accent: ['#625fbf', '#8583d0'],
    description:
      'Chrome extension and local FastAPI service that scores distraction risk from browsing behaviour with a small PyTorch LSTM, falling back to a transparent rule score when no verified model is present.',
    problem:
      'The first version looked like it worked but was not: its model always answered "focused" (67.2% accuracy, no alert ever at the 70% threshold), and the extension crashed on load.',
    solution:
      'Rebuilt the features so training and serving share one code path, trained on synthetic sessions with a held-out test set and baselines, fixed the extension (a temporal-dead-zone crash and a CORS bug), and made the model a checksum-verified file with an honest rule-based fallback.',
    architecture: [
      'Chrome extension behavior capture',
      'PyTorch LSTM for sequence prediction',
      'FastAPI local inference server',
      'SQLite behavioral logging',
    ],
    impact: 'On synthetic data the LSTM reaches AUC 0.98 against 0.94 to 0.97 for logistic baselines. That is not evidence about real users, and the README says so.',
    metrics: [
      { label: 'LSTM AUC (synthetic, held-out)', value: '0.98' },
      { label: 'Old model accuracy (always "focused")', value: '67.2%' },
      { label: 'Tests', value: '18' },
    ],
    lessons: ['On-device inference earns trust for anything that watches behaviour.', 'Compare against the dumbest baseline first: the original model was one.'],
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
    year: '2026',
    accent: ['#3f3d8c', '#625fbf'],
    description:
      'Next.js app that steps through 59 algorithms and data structures one frame at a time: sorting, searching, heaps, hash tables, tries, AVL trees, graph algorithms, dynamic programming, backtracking and string matching.',
    problem: 'Algorithms are hard to internalize from static textbook diagrams.',
    solution:
      'Every algorithm is a pure TypeScript function returning its real result plus explanatory frames, so tests check results against reference implementations while the UI only draws frames. Inputs are validated and capped, and bad input shows a message instead of crashing.',
    architecture: [
      'Next.js / React / TypeScript, no backend',
      'lib/: pure algorithm functions returning result + frames',
      'Registry-driven UI: add an algorithm with one entry',
      'Vitest suite and CI (lint, typecheck, test, build)',
    ],
    impact: 'Quick sort and DFS bugs surfaced by the tests were fixed (O(n²) on equal keys; unbounded frame copying), which is the point of testing against references.',
    metrics: [
      { label: 'Algorithms', value: '59' },
      { label: 'Tests', value: '430' },
      { label: 'Categories', value: '8' },
    ],
    lessons: ['Test results against a reference on random inputs; hand-picked cases miss the bugs.', 'Cap inputs and frames so a run always finishes.'],
    techStack: ['TypeScript', 'Next.js', 'React', 'Vitest', 'Tailwind CSS'],
    thumbnailUrl: '/assets/projects/dsa-visualizer.webp',
    githubUrl: 'https://github.com/umangjzx/Dsa_Visualizer',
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
    id: 'sign-language',
    title: 'Sign Language Translator',
    tagline: 'ASL fingerspelling from a webcam, measured on held-out images',
    category: 'Computer Vision',
    year: '2026',
    accent: ['#625fbf', '#F59E0B'],
    description:
      'Webcam page that recognises the static letters of the ASL alphabet: MediaPipe finds the hand, 21 landmarks are normalised, and a small PyTorch network picks the letter. Held letters are typed into a message you can edit and read aloud.',
    problem:
      'The original demo returned a random letter and never called its own server, so nothing it showed was real.',
    solution:
      'Rebuilt it end to end: trained on a public 10,873-image dataset, normalised landmarks for position and size, compared against kNN and logistic baselines on a held-out split, and added a confidence gate so uncertain frames print nothing.',
    architecture: [
      'Browser webcam sends 320px JPEG frames to a FastAPI /api/detect',
      'MediaPipe Hands then wrist-relative, scale-normalised landmarks',
      'PyTorch MLP 63-128-64-26 with mirror augmentation',
      '21 tests and CI; weights checksum-verified, not committed',
    ],
    impact: 'On 1,275 held-out images the network is right 95.4% of the time (chance 3.8%). Single hand, one letter at a time; J and Z need motion and are only approximated.',
    metrics: [
      { label: 'Held-out accuracy', value: '95.4%' },
      { label: 'kNN baseline', value: '79.7%' },
      { label: 'Tests', value: '21' },
    ],
    lessons: ['Per-frame requests need static-image mode: tracking mode dropped accuracy from 106/110 to 72/104.', 'A confidence gate is worth more than a point of accuracy.'],
    techStack: ['Python', 'PyTorch', 'MediaPipe', 'FastAPI', 'OpenCV', 'JavaScript'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/real-time-sign-language-translator',
    screenshots: [],
  },
  {
    id: 'phishguard',
    title: 'PhishGuard',
    tagline: 'Link checker where the model explains but never decides',
    category: 'Security AI',
    year: '2026',
    accent: ['#8583d0', '#ef4444'],
    description:
      'Browser extension plus FastAPI service that checks a link before you open it. An optional AI investigator picks which checks to run and explains the result; the verdict comes from a deterministic scorer over the evidence.',
    problem:
      'The original kept API keys hard-coded, fetched arbitrary URLs server-side (SSRF risk), reported failures as "safe", and shipped a classifier that scored about 0.5 on everything.',
    solution:
      'Rewrote it on FastAPI: lexical checks, OpenPhish, domain age via RDAP, an SSRF-safe page inspector and optional Safe Browsing / VirusTotal / URLhaus, all feeding a rule scorer. The LLM can only choose tools and write text, so a prompt-injected model cannot call a phishing page safe.',
    architecture: [
      'Extension to FastAPI /analyze',
      'Tools: lexical, reputation feeds, domain age, page inspection',
      'Deterministic scorer: safe / suspicious / dangerous',
      'Free LLM options (Groq, Gemini, OpenRouter, Ollama) with rules fallback',
    ],
    impact: 'Every verdict shows its evidence. Blocklist hits always return dangerous, and the server refuses private, loopback and link-local addresses.',
    metrics: [
      { label: 'Tests (no network)', value: '23' },
      { label: 'Keys needed', value: '0' },
    ],
    lessons: ['Keep the verdict out of the model.', 'Treat fetched page text as untrusted data.'],
    techStack: ['Python', 'FastAPI', 'Chrome Extension', 'LLM tool calling', 'pytest', 'Docker'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/PhishGuardAI-Link-Analyzer',
    screenshots: [],
  },
  {
    id: 'vayucast',
    title: 'VayuCast',
    tagline: '72-hour probabilistic AQI forecast for Delhi NCR',
    category: 'Applied ML',
    year: '2026',
    accent: ['#3f3d8c', '#38bdf8'],
    description:
      'Hourly AQI forecast for Delhi NCR that models the two-way link between temperature inversions and aerosol build-up. A LightGBM emulator serves the live forecast; an offline WRF-Chem run grounds it in the physics.',
    problem:
      'Standard forecasts treat weather and air chemistry separately, but inversions trap pollution and dense pollution deepens the inversion.',
    solution:
      'Engineered coupling features (an Inversion Strength Index and a stubble-plume transport vector) from CPCB, ERA5/GFS and NASA FIRMS data; trained P10/P50/P90 LightGBM models and calibrated the interval with split-conformal prediction.',
    architecture: [
      'Ingest: CPCB, OpenAQ, Open-Meteo, NASA FIRMS',
      '299-feature matrix with AQI, ISI and plume vector',
      'LightGBM quantile models behind a FastAPI service, hourly refresh',
      'React + MapLibre dashboard, optional Postgres mirror',
    ],
    impact: 'Walk-forward backtest on real CPCB winter 2025-26 data (492k forecasts) reports MAE 37.2 against 54.0 for persistence, with positive skill at every horizon from 1 to 72 hours.',
    metrics: [
      { label: 'MAE vs persistence', value: '37.2 vs 54.0' },
      { label: 'Very Poor episode POD', value: '0.96' },
      { label: 'Interval coverage (80% target)', value: '72%' },
    ],
    lessons: ['The interval under-covers (72% vs 80%): report it rather than hide it.', 'Severe episodes (AQI 401+) are still hard: POD 0.39.'],
    techStack: ['Python', 'LightGBM', 'FastAPI', 'React', 'MapLibre', 'Docker'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/vayucast',
    screenshots: [],
  },
  {
    id: 'thuthi-dairy',
    title: 'Thuthi Dairy Platform',
    tagline: 'Dairy storefront with a recommendation engine and BI admin panel',
    category: 'Full-stack · E-commerce',
    year: '2026',
    accent: ['#625fbf', '#0d9488'],
    description:
      'Full-stack storefront and admin panel for a dairy business: catalogue, cart, checkout, order tracking, personalised recommendations, and a market-analysis dashboard with RFM scoring, K-Means customer clusters and a sales forecast.',
    problem:
      'A small dairy brand needs both a customer-facing shop and the analytics to decide what to stock and who to retain.',
    solution:
      'React storefront and admin on a Node/Express API with PostgreSQL (30 Prisma models), JWT auth with refresh and OTP, a hybrid recommender, ABC inventory analysis and PDF/Excel reports.',
    architecture: [
      'React 18 + Vite + TanStack Query',
      'Node/Express REST API with RBAC',
      'PostgreSQL via Prisma, scheduled jobs for segments and affinities',
      'Recommendation and forecast engines, PDFKit / ExcelJS reports',
    ],
    impact: 'End-to-end commerce flow with transactional stock updates and an admin BI layer, deployed on free tiers.',
    metrics: [
      { label: 'Data models', value: '30' },
      { label: 'Forecast', value: 'Regression + seasonality' },
    ],
    lessons: ['Decrement stock in the same transaction as the order.'],
    techStack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'TanStack Query'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/thuthi-dairy-platform',
    liveUrl: 'https://abi-projj.vercel.app',
    screenshots: [],
  },
  {
    id: 'logistics-optimizer',
    title: 'India Logistics Delivery Optimizer',
    tagline: 'Balances 100 city deliveries across agents in under 4 ms',
    category: 'Algorithms / Optimisation',
    year: '2025',
    accent: ['#3f3d8c', '#f59e0b'],
    description:
      'Distributes 100 real Indian city deliveries across agents with a priority-weighted LPT min-heap heuristic, plus a Leaflet and Chart.js dashboard.',
    problem: 'Assigning stops across agents is an NP-hard scheduling problem; brute force over 100 stops and 3 agents is hopeless.',
    solution:
      'Sort by priority then distance (largest first) and always give the next stop to the least-loaded agent, using a min-heap. Distances use the Haversine formula from a New Delhi warehouse.',
    architecture: [
      'Python CLI with zero external dependencies',
      'Two-level sort + min-heap assignment, O(n log k)',
      'CSV and JSON plans, unittest suite',
      'Leaflet map and Chart.js dashboard',
    ],
    impact: 'On the sample data the largest gap between agents is 55.3 km over 102,322 km (0.05%).',
    metrics: [
      { label: 'Load imbalance', value: '0.05%' },
      { label: 'Cities', value: '100' },
    ],
    lessons: ['A good greedy heuristic with a known approximation bound beats an exact solver nobody can run.'],
    techStack: ['Python', 'Leaflet.js', 'Chart.js', 'unittest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/Logistics-and-Optimization-',
    screenshots: [],
  },
  {
    id: 'mlops-lifecycle',
    title: 'Model Lifecycle (MLOps)',
    tagline: 'Train, register, serve, monitor and retrain, with a measured drift detector',
    category: 'MLOps',
    year: '2026',
    accent: ['#3f3d8c', '#22c55e'],
    description:
      'A complete loop around one model: MLflow tracking and registry, a promotion gate, a FastAPI service that logs every request, PSI and KS drift detection, and an automatic retrain that the gate must approve.',
    problem:
      'Most portfolio models stop at a notebook. Production needs versioning, a rule for replacing a model, and a way to notice when the world has changed.',
    solution:
      'A new model becomes champion only if it beats the current one on the same, current validation data. Logged traffic is compared with the training data; when enough features drift the loop retrains on recent labelled rows and lets the gate decide.',
    architecture: [
      'MLflow (SQLite) tracking and registry with a champion alias',
      'FastAPI /predict (validated, logged), /drift, /model, /reload',
      'PSI + KS drift rule, evaluated over 200 trials per severity',
      'Dockerfile, CI (lint, 19 tests, demo, container health check)',
    ],
    impact: 'In a simulated scanner swap the live model dropped from 93% to 58% accuracy while its AUC stayed at 0.989. The drift check flagged it, the retrain recovered 91% accuracy, and a later quiet period triggered nothing.',
    metrics: [
      { label: 'Accuracy: before / shifted / retrained', value: '93% / 58% / 91%' },
      { label: 'False alarms (200 trials)', value: '0%' },
      { label: 'Tests', value: '19' },
    ],
    lessons: ['AUC can hide a broken threshold: watch the inputs, not just the score.', 'The detector misses a +15% shift that already costs about 5 accuracy points, so the threshold is a trade-off to state, not hide.'],
    techStack: ['Python', 'MLflow', 'scikit-learn', 'FastAPI', 'Docker', 'pytest', 'GitHub Actions'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/mlops-model-lifecycle',
    screenshots: [],
  },
  {
    id: 'rag-eval-harness',
    title: 'RAG Evaluation Harness',
    tagline: 'Question answering that refuses, cites verbatim, and measures itself',
    category: 'GenAI / Evaluation',
    year: '2026',
    accent: ['#625fbf', '#38bdf8'],
    description:
      'Question answering over 25 project READMEs with BM25, TF-IDF and fusion retrievers written from scratch, refusal when the question is not covered, and a citation check that rejects any quote not found word for word in its source.',
    problem:
      'RAG demos usually show good answers and never say how often they are wrong, or whether they refuse when they should.',
    solution:
      'Wrote 70 questions (20 deliberately unanswerable) with every gold string checked against the corpus, split them into dev and test, tuned the refusal threshold on dev only, and report test results with 95% confidence intervals. An optional LLM path goes through the same quote verification.',
    architecture: [
      'Markdown chunker, then BM25 / TF-IDF / reciprocal-rank-fusion retrievers',
      'IDF-weighted coverage score drives refusal',
      'Extractive answerer, plus a stub-tested LLM answerer with verbatim-quote verification',
      'Dev/test protocol, Wilson intervals, FastAPI /ask, CI that checks the results reproduce',
    ],
    impact: 'The right chunk is in the top 5 for 82% of answerable questions and every returned quote is verbatim. Refusal cuts hallucinated answers on unanswerable questions from 100% to 40% on test. The threshold overfit dev (100% refused there, 60% on test) and the extractive reader gets only 32% of answers right, both reported in the README.',
    metrics: [
      { label: 'Right chunk in top 5', value: '82%' },
      { label: 'Unanswerable refused (test)', value: '60%' },
      { label: 'Quotes verbatim in source', value: '100%' },
    ],
    lessons: ['A threshold tuned on 10 questions did not carry over: keep a test split.', 'A fix that helped dev (document-name boost) hurt test, so the shipped default is not the best retriever.', 'The LLM path has only been run against a stub, never a live model.'],
    techStack: ['Python', 'BM25', 'FastAPI', 'pytest', 'GitHub Actions', 'LLM tool-agnostic (OpenAI-compatible)'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/rag-eval-harness',
    screenshots: [],
  },
  {
    id: 'skysweep',
    title: 'SkySweep',
    tagline: 'Search-and-rescue drone simulation, measured against a plain sweep',
    category: 'Reinforcement Learning / Robotics',
    year: '2026',
    accent: ['#4b45c9', '#38bdf8'],
    description:
      'A PyBullet quadrotor that looks for victims in a 100 m arena, with PPO policies, a multi-drone WebSocket server and a React dashboard. I wrote the evaluation against baselines, the environment-based config and the tests.',
    problem:
      'The trained policies were shown without any baseline, so nobody knew whether they searched better than a trivial strategy.',
    solution:
      'Wrote a seeded evaluation (20 worlds x 3000 steps) comparing stationary, random, lawnmower-sweep and trained policies with bootstrap intervals. Retrained with a corrected reward. Fixed victim placement that kept every victim within 10 m of the start, moved hard-coded mail credentials to environment variables, and added tests.',
    architecture: [
      'PyBullet SearchDroneEnv (gym) with PPO checkpoints from stable-baselines3',
      'Evaluation harness: seeded worlds, baselines, bootstrap confidence intervals',
      'Multi-drone WebSocket server and a React dashboard',
      'Alert email configured only through environment variables, 12 pytest tests',
    ],
    impact:
      'A simple lawnmower sweep still wins: across the whole arena it finds 50% of victims, against 26% for the retrained policy and 6% for the original one. Near the start the figures are 96%, 47% and 43%, with a random walk at 56%. Fixing the reward helped, but every policy still flies out of the arena.',
    metrics: [
      { label: 'Lawnmower sweep, across arena', value: '50%' },
      { label: 'Retrained PPO, across arena', value: '26%' },
      { label: 'Original PPO, across arena', value: '6%' },
      { label: 'Tests', value: '12' },
    ],
    lessons: [
      'Always run the trivial baseline first: here it beat the learned policy by a wide margin.',
      'A better reward helped, but penalising the boundary was not enough to keep the drone inside it.',
    ],
    techStack: ['Python', 'PyBullet', 'Stable-Baselines3', 'PyTorch', 'WebSockets', 'React', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/SkySweep',
    screenshots: [],
  },
  {
    id: 'handsfree',
    title: 'HandsFree',
    tagline: 'Gesture and voice desktop control that survives a moved hand',
    category: 'Computer Vision / HCI',
    year: '2026',
    accent: ['#625fbf', '#10B981'],
    description:
      'Controls the desktop with hand gestures (MediaPipe landmarks and a random forest), voice commands and an optional local LLM agent, through a FastAPI control panel. I evaluated the model, hardened the app and ported it from Flask to FastAPI.',
    problem:
      'The gesture model reported 99.8% on its own training data, fired a key press on nearly every video frame, and the control panel and agent accepted unvalidated input.',
    solution:
      'Measured with time-blocked cross-validation because frames in a recording are near-duplicates, found the model collapses when the hand sits elsewhere in the frame, and retrained on wrist-centred, scale-normalised landmarks. Added a debounce so an action needs consecutive confident frames, fixed a mislabelled class, validated every route and agent tool, and wrote tests.',
    architecture: [
      'MediaPipe hand landmarks to a normalised-feature random forest',
      'Decider: 4 consecutive confident frames, cooldown per gesture, "none" never acts',
      'FastAPI panel bound to loopback, rejecting cross-site and non-local Host requests',
      'Desktop agent with allow-listed commands and confirmation for risky tools, 70 pytest tests',
    ],
    impact:
      'Held-out accuracy is about 92%, against a 21% majority baseline. A small shift of the hand drops the original model to 40%, while the retrained one keeps 92%. One person and one session of data, so other users may see less.',
    metrics: [
      { label: 'Held-out accuracy (blocked CV)', value: '92%' },
      { label: 'Original model, hand shifted', value: '40%' },
      { label: 'Retrained model, hand shifted', value: '92%' },
      { label: 'Tests', value: '70' },
    ],
    lessons: [
      'Random cross-validation scored 99% on frames from one recording: split by time instead.',
      'Check the labels: 78 of 80 undo samples carried the label none.',
    ],
    techStack: ['Python', 'MediaPipe', 'scikit-learn', 'FastAPI', 'OpenCV', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/HandsFree',
    screenshots: [],
  },
  {
    id: 'interviewiq',
    title: 'InterviewIQ',
    tagline: 'AI interview platform where the browser never sees an API key',
    category: 'GenAI / Full-stack',
    year: '2026',
    accent: ['#4b45c9', '#F59E0B'],
    description:
      'Organizations post interviews, candidates answer in a proctored session, and an LLM scores the answers. Django REST backend, React front end. I fixed its authorization, moved the AI and upload keys server-side and added tests.',
    problem:
      'LLM and Pinata keys were bundled into the public front end, many endpoints had no ownership checks, answers were visible to anyone, and a failed evaluation silently stored a score of 5.',
    solution:
      'Added a token-authenticated, rate-limited backend proxy for LLM calls and uploads, per-view ownership checks, an allow-list for resume URLs, and a provider layer (Groq or OpenRouter free models with fallback). A failed evaluation now stores "unavailable" instead of a made-up score.',
    architecture: [
      'React client calls /api/ai/complete and /api/ai/upload; keys stay on the server',
      'DRF token auth, per-view ownership checks, throttles, prompt and upload size caps',
      'LLM provider layer with free-model fallback; evaluator rejects out-of-range scores',
      'Settings fail closed (no wildcard CORS or hosts, secret required), 26 tests',
    ],
    impact:
      'A key-scan of the production bundle found none of the secrets. The evaluator scored a correct TCP/UDP answer 9.0 and nonsense or prompt-injection answers 1.0 to 1.5 in a small live check (8 calls, a sanity check rather than a benchmark).',
    metrics: [
      { label: 'Tests', value: '26' },
      { label: 'Keys in the public bundle', value: '0' },
      { label: 'Correct answer score (live check)', value: '9.0' },
      { label: 'Injection answers score', value: '1.0-1.5' },
    ],
    lessons: [
      'Vite inlines every VITE_ variable into the public bundle: secrets belong behind a backend.',
      'Do not substitute a default score when the evaluator fails; say it is unavailable.',
    ],
    techStack: ['Django REST', 'React', 'Vite', 'LangChain', 'OpenRouter / Groq', 'Pinata', 'pytest'],
    thumbnailUrl: '',
    githubUrl: 'https://github.com/umangjzx/InterviewIQ',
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
      'Analytics API over NCRB-style crime tables: cleaning, rolling-origin forecast checks against baselines, robust year-on-year anomaly flags and clustering by crime mix, now checked on the real NCRB state series for 2014 to 2023.',
    problem:
      'The first dashboard "predicted" total crime from the columns that add up to it, which is the target computed from its own inputs.',
    solution:
      'Dropped aggregate rows that double-count, trained on earlier years and tested on a later one, compared with last-year and 3-year-mean baselines, flagged anomalies with a median/MAD score (small bases skipped) and clustered states on crime mix instead of size.',
    architecture: [
      'Cleaning that removes TOTAL rows and duplicate keys',
      'Rolling-origin next-year forecast vs naive baselines',
      'Robust anomaly flags and mix-based state clusters',
      'FastAPI /analyze, brief that must keep every number, CI',
      'data.gov.in fetcher (retries, strict column checks) and a committed 33-state, 10-year NCRB snapshot',
    ],
    impact: 'On the real series the gradient-boosting forecast does not beat "same as last year" (16.6% vs 14.7% error), so the baseline is the better forecast. The data also holds a break no model predicts: Tamil Nadu recorded 5.3x its 2019 total in 2020. 2024 data is published as PDFs but not yet on the portal, and the cause of the spike is not yet confirmed.',
    metrics: [
      { label: 'Model error (real, 2018-23)', value: '16.6%' },
      { label: 'Same-as-last-year error', value: '14.7%' },
      { label: 'Tamil Nadu 2020 vs 2019', value: '5.3x' },
    ],
    lessons: ['Real data gave the answer the synthetic check only hinted at: use the simple baseline.', 'Check a series for breaks before forecasting it.'],
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'pandas', 'data.gov.in', 'pytest'],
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
      'FastAPI /risk, /factors and /official/tamilnadu, CI, Docker',
      'Official Tamil Nadu and all-India totals for 2021 to 2024 from data.gov.in (committed snapshot, retrying fetcher, strict checks)',
    ],
    impact: 'The risk signal is weak and every response says so. Official figures show about 26% of recorded Tamil Nadu accidents are fatal, against 1.3% in the bundled spreadsheet, so that spreadsheet probably does not describe Indian roads (not traced) and the model is a method demo, not a Tamil Nadu estimate. 2025 totals were reported in December 2026 but are not on the portal yet.',
    metrics: [
      { label: 'ROC-AUC (honest)', value: '0.594' },
      { label: 'TN accidents 2024', value: '67,526' },
      { label: 'Fatal share: official vs file', value: '26% vs 1.3%' },
    ],
    lessons: ['Accuracy on a skewed target can be worse than a one-line baseline.', 'Compare a dataset with official totals before trusting it.'],
    techStack: ['Python', 'Scikit-learn', 'FastAPI', 'pandas', 'data.gov.in', 'pytest'],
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
      'Interactive Power BI dashboard identifying a 27% churn rate and $139K of monthly recurring revenue at risk across 7,043 customers, with every figure re-verified from the data inside the file.',
    problem: 'The business knew it was losing customers but not who, why, or how much it cost.',
    solution:
      'A Power BI model analyzing tenure, contract type, payment method and services to surface high-risk segments with dynamic KPI cards and slicers.',
    architecture: [
      'DAX measures for churn KPIs',
      'Segment analysis by tenure/contract/payment',
      'Dynamic slicers + KPI cards',
      'Python check that recomputes every KPI from the .pbix data model, with tests and CI',
    ],
    impact: 'Churned customers were paying 30.5% of monthly billing: $139K a month, about $1.67M a year. Churn is 47% in the first year against 9.5% at 4 to 6 years, 43% month-to-month against 2.8% on two-year contracts, and 45% on electronic check. Fiber-optic (42%) and senior-citizen (42%) customers also churn most. These are associations, not causes.',
    metrics: [
      { label: 'Customers', value: '7,043' },
      { label: 'Churn rate', value: '26.5%' },
      { label: 'Revenue at risk', value: '$139K/mo' },
    ],
    lessons: ['"Total revenue" was one month of charges: the label, not the number, was wrong. Re-deriving a KPI found it.'],
    techStack: ['Power BI', 'DAX', 'Python', 'pytest'],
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
      'Interactive Power BI dashboard analyzing candidate job-change behavior with DAX-driven KPIs, with the numbers re-verified from the data inside the file.',
    problem: 'Recruiters lacked a data view of which candidates were likely to switch jobs.',
    solution:
      'A multi-page Power BI dashboard with DAX measures for Total Candidates, Job Switchers, Switch % and Average Training Hours, tied together with synchronized slicers.',
    architecture: [
      'DAX KPI measures',
      'Multi-page synchronized dashboards',
      'Cross-filtering slicers',
      'Python check that recomputes the KPIs and patterns from the .pbix data model, with tests and CI',
    ],
    impact: 'Of 19,158 candidates 24.9% would switch. City development is the strongest signal (49.8% in the least-developed quarter of cities vs 10.4% in the most developed); training hours barely matter. About 35% of rows lack company information and switch at 38% against 17.9% for the rest, which the company charts should be read with in mind.',
    metrics: [
      { label: 'Candidates', value: '19,158' },
      { label: 'Switch rate', value: '24.9%' },
      { label: 'Low vs high city dev', value: '49.8% vs 10.4%' },
    ],
    lessons: ['Missing data can be a signal: check how large the Unknown bucket is before reading a chart.'],
    techStack: ['Power BI', 'DAX', 'Python', 'pytest'],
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
