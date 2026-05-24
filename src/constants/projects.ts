export type ProjectCategory = 'MULTI-AGENT' | 'SPEECH AI' | 'VOICE AI + FULLSTACK' | 'APPLIED ML' | 'BACKEND' | 'LLM + GRAPH' | 'ML' | 'FULLSTACK';

export type BentoSize = 'LARGE' | 'MEDIUM' | 'SMALL';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  tagline: string;
  impactMetric?: string;
  impactLabel?: string;
  stack: string[];
  github?: string;
  live?: string;
  bentoSize: BentoSize;
  color: 'cyan' | 'violet' | 'emerald';
  position: [number, number, number]; // 3D position for neural network
}

export const PROJECTS: Project[] = [
  {
    id: 'mega-ai',
    title: 'MEGA AI',
    category: 'MULTI-AGENT',
    tagline: 'Production multi-agent system — dynamic orchestration, adversarial evaluation, human-gated prompt governance',
    impactMetric: '15',
    impactLabel: 'eval cases',
    stack: ['Python', 'FastAPI', 'LangChain', 'Gemini', 'pgvector', 'Redis', 'Celery', 'Docker'],
    github: 'https://github.com/Manoj-0810/Real-Time-Multi-Agent-LLM-Orchestration-and-Evaluation-System',
    bentoSize: 'LARGE',
    color: 'cyan',
    position: [-3, 2, 0],
  },
  {
    id: 'kannada-asr',
    title: 'Kannada ASR',
    category: 'SPEECH AI',
    tagline: 'End-to-end ASR for a low-resource language — built from scratch on 15GB real-world audio',
    impactMetric: '0.32',
    impactLabel: 'WER',
    stack: ['Python', 'PyTorch', 'HuggingFace', 'Wav2Vec2', 'KenLM'],
    live: 'https://bit.ly/asr-project',
    bentoSize: 'MEDIUM',
    color: 'cyan',
    position: [3, 2, -1],
  },
  {
    id: 'collectiq',
    title: 'CollectIQ',
    category: 'VOICE AI + FULLSTACK',
    tagline: 'Enterprise AI voice collections platform — Bolna AI agents with sub-second real-time telemetry',
    impactMetric: '₹1L',
    impactLabel: '/call',
    stack: ['React 19', 'TypeScript', 'Supabase', 'Vercel', 'Bolna AI'],
    github: 'https://github.com/Manoj-0810/collectiq-dashboard',
    bentoSize: 'MEDIUM',
    color: 'emerald',
    position: [-2, 0, 1],
  },
  {
    id: 'hvac-sentinel',
    title: 'HVAC Sentinel',
    category: 'APPLIED ML',
    tagline: 'Physics-informed anomaly detection — false alarms from ~90% to ~10%',
    impactMetric: '~90%→10%',
    impactLabel: '',
    stack: ['React 19', 'TypeScript', 'Tailwind', 'Recharts'],
    github: 'https://github.com/Manoj-0810/Smart-HVAC-Alert-System',
    bentoSize: 'SMALL',
    color: 'cyan',
    position: [2, 0, -2],
  },
  {
    id: 'notes-api',
    title: 'Notes API',
    category: 'BACKEND',
    tagline: 'Production REST backend — 8-layer security, version history, live deployment',
    impactMetric: '8',
    impactLabel: 'layers',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'JWT'],
    live: 'https://notes-api-uqs5.onrender.com/docs',
    bentoSize: 'SMALL',
    color: 'violet',
    position: [0, -2, 0],
  },
  {
    id: 'erp-graph',
    title: 'ERP Graph Assistant',
    category: 'LLM + GRAPH',
    tagline: 'NL→Graph ERP analytics — FDE assessment for Accel + Google backed startup',
    stack: ['Python', 'Gemini', 'LangChain', 'NetworkX', 'Streamlit'],
    github: 'https://github.com/Manoj-0810/dodge-fde-project',
    bentoSize: 'SMALL',
    color: 'violet',
    position: [-4, -1, -1],
  },
  {
    id: 'researchmind',
    title: 'ResearchMind',
    category: 'MULTI-AGENT',
    tagline: 'Autonomous research pipeline — Discover → Read → Synthesize → Evaluate',
    stack: ['Python', 'LangChain', 'GPT-4o', 'Streamlit', 'Tavily'],
    bentoSize: 'SMALL',
    color: 'cyan',
    position: [4, 1, 1],
  },
  {
    id: 'ev-forecasting',
    title: 'EV Forecasting',
    category: 'ML',
    tagline: 'Recursive 36-month EV adoption forecasting at county level',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    live: 'https://manojev.streamlit.app',
    bentoSize: 'SMALL',
    color: 'cyan',
    position: [1, 3, -1],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    category: 'FULLSTACK',
    tagline: 'Full-stack RBAC task manager — zero npm dependencies, built in 10 hours',
    stack: ['Node.js (zero deps)', 'Vanilla JS', 'Railway'],
    live: 'https://team-task-manager-production-a245.up.railway.app',
    bentoSize: 'SMALL',
    color: 'emerald',
    position: [-1, 3, 2],
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery Prediction',
    category: 'ML',
    tagline: 'End-to-end ML pipeline — real-time delivery time prediction',
    stack: ['Python', 'Scikit-learn', 'Pickle', 'Streamlit'],
    bentoSize: 'SMALL',
    color: 'cyan',
    position: [3, -2, 1],
  },
];

export const NEURAL_EDGES: [number, number][] = [
  [0, 1], // MEGA AI → Kannada ASR
  [0, 2], // MEGA AI → CollectIQ
  [0, 6], // MEGA AI → ResearchMind
  [1, 3], // Kannada ASR → HVAC Sentinel
  [2, 3], // CollectIQ → HVAC Sentinel
  [2, 8], // CollectIQ → TaskFlow
  [4, 5], // Notes API → ERP Graph
  [5, 6], // ERP Graph → ResearchMind
  [7, 9], // EV Forecasting → Food Delivery
  [3, 7], // HVAC → EV
  [0, 5], // MEGA AI → ERP Graph
  [1, 7], // Kannada ASR → EV
  [6, 9], // ResearchMind → Food Delivery
];

export const SKILLS_DATA = [
  {
    category: 'Languages',
    color: 'cyan' as const,
    skills: ['Python', 'C++', 'SQL', 'Kotlin', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'ML / DL / NLP',
    color: 'cyan' as const,
    skills: ['PyTorch', 'HuggingFace', 'Transformers', 'Wav2Vec2', 'Scikit-learn', 'Fine-tuning', 'RAG', 'Prompt Engineering', 'Evaluation Harnesses', 'MLOps'],
  },
  {
    category: 'LLM & Agents',
    color: 'violet' as const,
    skills: ['LangChain', 'Multi-agent Orchestration', 'pgvector', 'Gemini', 'Groq', 'Llama', 'Adversarial Evaluation', 'Structured Output Parsing'],
  },
  {
    category: 'Voice & Real-time',
    color: 'violet' as const,
    skills: ['Bolna AI Voice Agents', 'Speech Models', 'Supabase Realtime', 'WebSockets', 'Event-Driven Architecture', 'Webhook Integration'],
  },
  {
    category: 'Backend & Infra',
    color: 'emerald' as const,
    skills: ['FastAPI', 'Node.js', 'Docker', 'PostgreSQL', 'Redis', 'Celery', 'SQLAlchemy (async)', 'Vercel Serverless', 'JWT', 'REST API Design', 'SSE Streaming'],
  },
  {
    category: 'Frontend',
    color: 'emerald' as const,
    skills: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion', 'Recharts', 'PWA', 'Streamlit'],
  },
];

export const EXPERIENCE_DATA = [
  {
    title: 'Android Development Intern',
    company: 'MindMatrix',
    location: 'Bengaluru',
    period: 'Jan 2026 – Present',
    isCurrent: true,
    bullets: [
      'Owned full API layer between Kotlin mobile frontend and backend GenAI services under live production traffic',
      'Integrated LLM streaming, structured output parsing, prompt engineering into app serving real users',
      'Resolved concurrency and stability bugs; wrote root-cause analyses adopted by the engineering team',
    ],
  },
  {
    title: 'B.E. Electronics & Communication',
    company: 'Vidyavardhaka College of Engineering',
    location: 'Mysuru',
    period: '2022 – 2026',
    isCurrent: false,
    bullets: ['CGPA: 8.0'],
  },
];

export const CERTIFICATIONS = [
  { provider: 'Coursera', items: ['AI & ML', 'Operating Systems', 'Data Structures'] },
  { provider: 'Cisco', items: ['Computer Networks', 'Python Essentials'] },
];

export const STATS = [
  { value: 10, label: 'Production Systems Shipped' },
  { value: 15, suffix: 'GB+', label: 'Audio Processed' },
  { value: 0.32, decimals: 2, label: 'WER Achieved' },
  { value: 6, label: 'Agent Scoring Dimensions Built' },
];

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/Manoj-0810', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/manoj-r-s-644560275/', icon: 'linkedin' },
  { name: 'LeetCode', url: 'https://leetcode.com/u/Manoj__RS/', icon: 'leetcode' },
  { name: 'Email', url: 'mailto:manojshyva123@gmail.com', icon: 'email' },
];
