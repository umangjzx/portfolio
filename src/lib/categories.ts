import type { Project } from '../types';

export type ProjectDomain =
  | 'All'
  | 'GenAI & Agents'
  | 'ML & Forecasting'
  | 'CV & Robotics'
  | 'Security & MLOps'
  | 'Analytics & BI'
  | 'Full-Stack & Web';

export const PROJECT_DOMAINS: ProjectDomain[] = [
  'All',
  'GenAI & Agents',
  'Security & MLOps',
  'ML & Forecasting',
  'CV & Robotics',
  'Analytics & BI',
  'Full-Stack & Web',
];

const DOMAIN_MAP: Record<string, Exclude<ProjectDomain, 'All'>> = {
  // GenAI & Agents
  'melody-wings': 'GenAI & Agents',
  'supply-chain-copilot': 'GenAI & Agents',
  coalmind: 'GenAI & Agents',
  medrelay: 'GenAI & Agents',
  'mw-stock-analytics': 'GenAI & Agents',
  'youtube-mcp': 'GenAI & Agents',
  'rag-eval-harness': 'GenAI & Agents',
  cognisync: 'GenAI & Agents',
  migrantvoice: 'GenAI & Agents',
  'bias-detection': 'GenAI & Agents',
  interviewiq: 'GenAI & Agents',

  // Security & MLOps
  'sentinel-soc': 'Security & MLOps',
  phishguard: 'Security & MLOps',
  'cyber-threat-intel': 'Security & MLOps',
  'mlops-lifecycle': 'Security & MLOps',

  // ML & Forecasting
  'stock-prediction': 'ML & Forecasting',
  'solar-irradiance': 'ML & Forecasting',
  goalwise: 'ML & Forecasting',
  mittimate: 'ML & Forecasting',
  vayucast: 'ML & Forecasting',
  'loan-risk': 'ML & Forecasting',
  'disease-prediction': 'ML & Forecasting',
  pews: 'ML & Forecasting',
  'logistics-optimizer': 'ML & Forecasting',
  'traffic-accident-risk': 'ML & Forecasting',

  // CV & Robotics
  skysweep: 'CV & Robotics',
  handsfree: 'CV & Robotics',
  'sign-language': 'CV & Robotics',
  'driver-drowsiness': 'CV & Robotics',

  // Analytics & BI
  'crime-analytics': 'Analytics & BI',
  'amazon-ads-analytics': 'Analytics & BI',
  'telecom-churn': 'Analytics & BI',
  'hr-analytics': 'Analytics & BI',

  // Full-Stack & Web
  harvestiq: 'Full-Stack & Web',
  agrilens: 'Full-Stack & Web',
  prepvise: 'Full-Stack & Web',
  civicpulse: 'Full-Stack & Web',
  'thuthi-dairy': 'Full-Stack & Web',
  'dsa-visualizer': 'Full-Stack & Web',
  'ich-website': 'Full-Stack & Web',
  'tcl-website': 'Full-Stack & Web',
};

export function getProjectDomain(p: Project): Exclude<ProjectDomain, 'All'> {
  return DOMAIN_MAP[p.id] ?? 'Full-Stack & Web';
}

export function matchesQuery(p: Project, raw: string): boolean {
  const q = raw.trim().toLowerCase();
  if (!q) return true;
  return (
    p.title.toLowerCase().includes(q) ||
    (p.tagline ?? '').toLowerCase().includes(q) ||
    (p.category ?? '').toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.techStack.some((t) => t.toLowerCase().includes(q))
  );
}
