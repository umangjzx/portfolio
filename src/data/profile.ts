/** Single source of truth for personal / contact info and narrative copy. */

export const PROFILE = {
  name: 'Umang Jaiswal',
  fullName: 'Umang Jaiswal N',
  firstName: 'Umang',
  lastName: 'Jaiswal',
  roles: ['AI/ML Engineer', 'Applied Data Scientist', 'GenAI Systems Builder'],
  tagline: 'I turn messy data into intelligent products.',
  oneLiner:
    'I build AI systems meant to survive production — cited RAG pipelines, multi-agent workflows, rigorous evals, and the FastAPI, Cloud Run, and React stack around them. Recently spent 6 months at ProfitStory.ai pushing audio-safety recall from 40% to 100%.',
  location: 'Coimbatore, India',
  availability: 'Open to AI/ML roles & internships',
  email: 'umang2468jaiswal@gmail.com',
  phone: '+918098468572',
  whatsapp: 'https://wa.me/918098468572?text=' + encodeURIComponent('Hi Umang, I came across your portfolio and would like to connect.'),
  github: 'https://github.com/umangjzx',
  githubUser: 'umangjzx',
  linkedin: 'https://www.linkedin.com/in/umang-jaiswal-n',
  instagram: 'https://www.instagram.com/umangjaiswal16._/',
  instagramUser: 'umangjaiswal16._',
  calendly: 'https://calendly.com/71762333052-cit/30min',
  resumeUrl: '/Umang_Jaiswal_Resume.pdf',
  photoUrl: '/profile.jpg',
} as const;

/** Core engineering principles drawn directly from the project case studies. */
export const PRINCIPLES = [
  {
    index: '01',
    title: 'Proof before claims',
    body: 'No model ships without a naive baseline, a leak-free split, and a real test. If the signal isn’t there, I publish the negative result instead of tuning until it looks good.',
    evidence: 'Stock Forecast · SkySweep · Loan Risk · MigrantVoice',
  },
  {
    index: '02',
    title: 'Trace every answer',
    body: 'Outputs link back to verbatim source spans, page coordinates, or tool-returned event IDs. Anything the system can’t verify stops short of the user.',
    evidence: 'Sentinel SOC · CoalMind AI · RAG Eval Harness',
  },
  {
    index: '03',
    title: 'Humans hold the keys',
    body: 'Agents investigate, draft, and reason — deterministic guardrails decide. Containment actions, purchase orders, and safety flags wait for explicit approval.',
    evidence: 'Supply-Chain Copilot · PhishGuard · Melody Wings',
  },
] as const;

/** Narrative blocks for the About section storytelling. */
export const STORY = {
  journey: {
    title: 'The foundation',
    body: 'I’m pursuing an Integrated M.Sc. in Decision and Computing Sciences at Coimbatore Institute of Technology — equal parts statistics, optimisation, and software engineering. Whether it’s bedside handoffs, civic complaints, market chatter, or live classroom audio, I like problems where the data starts noisy and the stakes are real.',
  },
  now: {
    title: 'What I focus on now',
    body: 'Six months at ProfitStory.ai shifted my obsession from training notebooks to everything after: evaluation harnesses, Cloud Run workers, security checks, and reliable LLM orchestration. Today I build evidence-citing agents, grounded RAG systems, and full-stack AI tools designed for human oversight.',
  },
  strengths: {
    title: 'Operating principle',
    body: 'Define the failure mode before writing the first prompt. Build the evaluation set, beat the dumb baseline, ship the simplest architecture that clears the bar, and lock it down with tests.',
  },
} as const;
