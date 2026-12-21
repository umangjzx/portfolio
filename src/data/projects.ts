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
    githubUrl: 'https://github.com/umangjzx/Mw_StockMarket_Analytics',
    screenshots: [],
  },
  {
    id: 'agrilens',
    title: 'AgriLens',
    tagline: 'AI farming assistant',
    category: 'AgriTech',
    year: '2026',
    description:
      'Full-stack farming platform with a CNN plant-disease classifier (38 PlantVillage classes, ONNX Runtime), crop, soil, irrigation and yield engines, live weather and mandi prices, and an LLM chatbot grounded on the farm’s own data. Every external feature falls back to clearly labelled demo data.',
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
    title: 'Equity Valuation Engine',
    tagline: 'Non-linear modelling for stock forecasting',
    category: 'FinTech / ML',
    year: '2025',
    accent: ['#3f3d8c', '#10B981'],
    description:
      'Stock forecasting system blending XGBoost, Random Forest, SVR and LSTM models over 500+ trading days of market data.',
    problem:
      'Linear models miss the non-linear, regime-shifting behavior of equity markets, producing brittle forecasts.',
    solution:
      'Engineered 15+ technical and fundamental indicators (RSI, MACD, Bollinger Bands) and trained an ensemble of tree-based and sequence models with blending for robustness.',
    architecture: [
      'yFinance ingestion of 500+ trading days',
      '15+ engineered technical/fundamental features',
      'XGBoost + Random Forest + SVR + LSTM ensemble',
      'Weighted blending for final prediction',
    ],
    impact: 'Ensemble blending measurably improved accuracy and stability over any single model.',
    metrics: [
      { label: 'Indicators', value: '15+' },
      { label: 'Trading days', value: '500+' },
      { label: 'Models', value: '4 blended' },
    ],
    lessons: [
      'Feature engineering moved the needle more than model choice.',
      'Ensembles trade a little interpretability for a lot of stability.',
    ],
    techStack: ['Python', 'XGBoost', 'LSTM', 'yFinance', 'Scikit-learn'],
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
      'End-to-end Streamlit app predicting solar irradiance (W/m²) with LightGBM, XGBoost, CatBoost and Random Forest.',
    problem:
      'Grid operators need accurate, real-time solar irradiance forecasts to balance renewable supply, but raw sensor data is noisy and time-dependent.',
    solution:
      'An automated pipeline that cleans data, engineers time-series features, splits with time-awareness, and serves predictions with confidence scoring through an interactive dashboard.',
    architecture: [
      'Automated cleaning + feature engineering',
      'Time-series-aware train/test splitting',
      'LightGBM / XGBoost / CatBoost / RF comparison',
      'Streamlit dashboard with confidence scoring',
    ],
    impact: 'Delivers real-time irradiance predictions with confidence intervals for energy planning.',
    metrics: [
      { label: 'Target', value: 'W/m²' },
      { label: 'Models', value: '4' },
      { label: 'Output', value: 'Confidence-scored' },
    ],
    lessons: ['Time-aware splits are non-negotiable for honest time-series metrics.'],
    techStack: ['Python', 'Streamlit', 'LightGBM', 'XGBoost', 'CatBoost'],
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
      'AI system that predicts probable diseases from reported symptoms with a Flask backend and Tailwind UI.',
    problem: 'People struggle to make sense of symptoms before they can see a doctor.',
    solution:
      'A scikit-learn model loaded from a pre-trained .pkl serves fast predictions through a responsive Flask + Tailwind interface.',
    architecture: [
      'Scikit-learn model (.pkl) loading',
      'Flask prediction API',
      'Responsive Tailwind front end',
    ],
    impact: 'Provides fast, scalable symptom-to-disease predictions with a clean UX.',
    metrics: [
      { label: 'Serving', value: 'Pre-trained .pkl' },
      { label: 'UI', value: 'Responsive' },
    ],
    lessons: ['Loading a pre-trained model keeps inference instant and cheap.'],
    techStack: ['Python', 'Flask', 'Scikit-learn', 'Tailwind CSS', 'JavaScript'],
    thumbnailUrl: '/assets/projects/disease-prediction.webp',
    githubUrl: 'https://github.com/umangjzx/Disease-Prediction-and-Recommendation-System',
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
    tagline: 'Lending Club default prediction pipeline',
    category: 'FinTech / ML',
    year: '2024',
    accent: ['#aeade2', '#8583d0'],
    description:
      'End-to-end ML pipeline predicting loan default risk with Logistic Regression, Random Forest and XGBoost.',
    problem: 'Lenders need to score default risk while handling heavily imbalanced approval data.',
    solution:
      'A pipeline using SMOTE for class imbalance, RandomizedSearchCV tuning, and a Low/Medium/High risk-scoring framework with ROC and feature-importance diagnostics.',
    architecture: [
      'SMOTE for class imbalance',
      'RandomizedSearchCV hyperparameter tuning',
      'Risk-scoring framework (Low/Med/High)',
      'ROC curves + feature importance',
    ],
    impact: 'Produces an interpretable risk tier for each applicant with diagnostic transparency.',
    metrics: [
      { label: 'Risk tiers', value: '3' },
      { label: 'Imbalance', value: 'SMOTE' },
      { label: 'Models', value: '3' },
    ],
    lessons: ['Handling class imbalance correctly mattered more than squeezing model accuracy.'],
    techStack: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE'],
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
    githubUrl: 'https://github.com/umangjzx/ichwebsite',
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
