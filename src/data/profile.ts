/** Single source of truth for personal / contact info and narrative copy. */

export const PROFILE = {
  name: 'Umang Jaiswal',
  firstName: 'Umang',
  lastName: 'Jaiswal',
  roles: ['AI & ML Engineer', 'Data Scientist', 'ML Researcher'],
  tagline: 'I turn messy data into intelligent products.',
  oneLiner:
    'AI/ML engineer with 6 months of industry experience shipping on Google Cloud — safety-detection pipelines, clinical AI, fintech models and civic platforms, from the model to the interface.',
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
    title: 'The Journey',
    body: 'I started in statistics and computing, then kept following the same thread: take something messy and real — clinical handoffs, market data, civic complaints — and turn it into a product that makes a decision easier. Fourteen projects, four hackathon placings, two papers and a production internship later, that thread has only gotten stronger.',
  },
  strengths: {
    title: 'Strengths',
    body: 'I work the full stack of intelligence: data engineering, modelling, and the interface people actually touch. I am comfortable orchestrating LLM agents, blending ensembles for forecasting, and shipping the React dashboard on top.',
  },
  philosophy: {
    title: 'Philosophy',
    body: 'A model is only as good as the decision it changes. I optimize for the metric that matters to a human — a faster handoff, a quantified $139K of churn, a routed complaint — not for leaderboard accuracy.',
  },
  impact: {
    title: 'Impact',
    body: 'Real-time SBAR reports for clinicians, 75–85% complaint classification for a city, a $139K revenue-at-risk insight for a business. I build things that ship and get used.',
  },
} as const;
