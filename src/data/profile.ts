/** Single source of truth for personal / contact info and narrative copy. */

export const PROFILE = {
  name: 'Umang Jaiswal',
  firstName: 'Umang',
  lastName: 'Jaiswal',
  roles: ['AI & ML Engineer', 'Data Scientist', 'ML Researcher'],
  tagline: 'I turn messy data into intelligent products.',
  oneLiner:
    'I build AI systems that hold up in production: LLM and RAG pipelines, evaluation harnesses, and the FastAPI, cloud and React layers around them. Most recently six months at ProfitStory.ai, taking a safety-detection pipeline from 40% to 100% recall.',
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

/** Narrative blocks for the About section storytelling. */
export const STORY = {
  journey: {
    title: 'Where I come from',
    body: 'I study Decision and Computing Sciences at Coimbatore Institute of Technology, an integrated M.Sc. that sits between statistics, optimisation and computing. The thread through everything I build is the same: take something messy and real (clinical handoffs, market data, civic complaints, tutoring-session audio) and turn it into a product that makes a decision easier.',
  },
  now: {
    title: 'Where I’m going',
    body: 'Six months of production work at ProfitStory.ai pulled me toward the part of ML that happens after the notebook: LLM engineering, RAG, evaluation, automation and MLOps. Shipping a Cloud Run worker, writing the 130-scenario harness that exposed eight scoring defects, keeping a 3,000-test suite green. Since then I have been building agents that cite their evidence and wait for a human to approve: a security-alert analyst, a supply-chain copilot, and CoalMind, document intelligence for Coal India.',
  },
  strengths: {
    title: 'How I work',
    body: 'Measure first. A model is only as good as the decision it changes, so I start with an evaluation set and a metric a person actually cares about, then build the simplest system that moves it, and the tests that keep it moved.',
  },
} as const;
