/**
 * Single source of truth for every piece of portfolio content.
 * Edit this file to update the site — no component changes required.
 */

export type SectionId = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

export interface Skill {
  name: string;
  detail: string;
  /** Ring the skill orbits on: 0 = inner, 1 = middle, 2 = outer. */
  ring: 0 | 1 | 2;
  accent: string;
}

export interface Project {
  id: string;
  title: string;
  index: string;
  tagline: string;
  description: string;
  detail: string;
  highlights: string[];
  tech: string[];
  accent: string;
  /** Optional screenshot in /public/projects. Falls back to a generated UI mock. */
  image?: string;
  /** Visual template used for the generated mock when no image is supplied. */
  mock: 'app' | 'terminal' | 'canvas' | 'grid';
  github?: string;
  demo?: string;
}

export interface Milestone {
  id: string;
  period: string;
  role: string;
  org: string;
  detail: string;
  tags: string[];
}

export const profile = {
  name: 'KARAN PRAJAPAT',
  firstName: 'Karan',
  role: 'Software Engineer • UI/UX Designer',
  tagline: 'Designing and building products across mobile, web and AI.',
  location: 'India — available worldwide',
  email: 'karans99k@gmail.com',
  resume: {
    /** Drop your PDF at public/resume/karan-prajapat-resume.pdf */
    file: './resume/karan-prajapat-resume.pdf',
    updated: 'Updated 2026',
  },
  about: {
    heading: 'WHO AM I?',
    body: "I'm a software engineer and UI/UX designer. I ship Flutter apps to both stores, build the web platforms behind business workflows, and put AI agents to work.",
    secondary:
      'I care about the small details — motion that feels right, architecture that stays readable, and interfaces that respect the person using them.',
  },
  contact: {
    heading: "LET'S BUILD SOMETHING",
    body: "I'm always interested in interesting products, technology, and challenging problems.",
  },
} as const;

export const stats = [
  { value: '2+', label: 'Years Experience', note: 'Shipping production Flutter' },
  { value: '3', label: 'Apps Published', note: 'Kai family, on the stores' },
  { value: 'UI→API', label: 'End To End', note: 'Design, app, backend' },
  { value: '∞', label: 'Always Learning', note: 'Backend, 3D, systems' },
] as const;

export const navigation: { id: SectionId; label: string; index: string }[] = [
  { id: 'about', label: 'ABOUT', index: '01' },
  { id: 'skills', label: 'SKILLS', index: '02' },
  { id: 'projects', label: 'PROJECTS', index: '03' },
  { id: 'experience', label: 'EXPERIENCE', index: '04' },
  { id: 'contact', label: 'CONTACT', index: '05' },
];

export const skills: Skill[] = [
  { name: 'Flutter', detail: 'Cross-platform apps shipped to both stores', ring: 0, accent: '#66e0c0' },
  { name: 'UI/UX', detail: 'Clear flows, honest states, less on screen', ring: 0, accent: '#ffb46a' },
  { name: 'React', detail: 'Product front ends in TypeScript', ring: 0, accent: '#8ab6ff' },
  { name: 'Laravel', detail: 'APIs, roles and background jobs', ring: 1, accent: '#ffb46a' },
  { name: 'Python', detail: 'FastAPI services, data and trading tools', ring: 1, accent: '#8ab6ff' },
  { name: 'AI Agents', detail: 'LLM workflows with approvals and spend caps', ring: 1, accent: '#66e0c0' },
  { name: 'Riverpod', detail: 'Predictable, testable reactive state', ring: 1, accent: '#ffb46a' },
  { name: 'Swift/Kotlin', detail: 'Home-screen widgets and native bridges', ring: 2, accent: '#8ab6ff' },
  { name: 'Firebase', detail: 'Auth, messaging and remote config', ring: 2, accent: '#66e0c0' },
  { name: 'Three.js', detail: 'Spatial, cinematic interfaces on the web', ring: 2, accent: '#ffb46a' },
];

export const projects: Project[] = [
  {
    id: 'kai',
    title: 'Kai',
    index: '01',
    tagline: 'Nutrition and wellness, on both stores',
    description:
      'A nutrition, fitness and wellness companion that turns what you eat and how you move into a clear daily direction.',
    detail:
      'One Flutter codebase family shipping as Kai, Kai Her and Kai Thrive. My part: Cycle Sense, GLP-1 support, restaurant and menu-scan screens, onboarding, and home-screen widgets on iOS and Android.',
    highlights: [
      'Three published apps built by one team',
      'Home-screen widgets in Swift and Kotlin, light and dark',
      'Apple Health, Health Connect and subscriptions',
    ],
    tech: ['Flutter', 'Riverpod', 'Swift', 'Kotlin', 'Firebase'],
    accent: '#66e0c0',
    mock: 'app',
    demo: 'https://play.google.com/store/apps/details?id=com.kaifit.app',
  },
  {
    id: 'phoenix-bridge',
    title: 'Phoenix Bridge',
    index: '02',
    tagline: 'International payroll orchestration',
    description: 'Checks payroll data, compares what each provider returns, and requires approval before money moves.',
    detail:
      'A team product. My part: file intake and simulation, variable-pay mapping, company and country management, notifications and control-tower screens.',
    highlights: [
      'XML, CSV and Excel intake with preview',
      'Role-based access across companies and countries',
      'Unavailable values are shown as unavailable, never zero',
    ],
    tech: ['Laravel', 'React', 'TypeScript', 'Vitest'],
    accent: '#ffb46a',
    mock: 'grid',
  },
  {
    id: 'ai-workforce',
    title: 'AI Workforce',
    index: '03',
    tagline: 'Sales agents that book the meeting',
    description: 'Narrow AI agents find leads, research and email them, read replies and arrange meetings.',
    detail:
      'I built most of the application: agent workflows, setup, the pipeline board, meeting scheduling and its feature tests. Model calls are logged and held under a spend cap.',
    highlights: [
      'Approval gate before anything is sent out',
      'Daily spend cap with per-call cost tracking',
      'Gmail and Google Calendar integration',
    ],
    tech: ['Laravel', 'React', 'OpenRouter', 'Pest'],
    accent: '#8ab6ff',
    mock: 'terminal',
  },
  {
    id: 'stock-explorer',
    title: 'Stock Explorer',
    index: '04',
    tagline: 'Many sources, one plain call',
    description: 'Researches a US stock from prices, news and social talk, then gives a Buy, Hold or Sell call.',
    detail:
      'I wrote most of it: React front end, FastAPI back end and the Android build, with paper trading and typo-proof ticker search. It is research, not investment advice.',
    highlights: [
      'A team of AI analysts studies the top three each weekday',
      'Paper trading with per-user positions',
      'One codebase for web and Android',
    ],
    tech: ['Python', 'FastAPI', 'React', 'Capacitor'],
    accent: '#66e0c0',
    mock: 'canvas',
    demo: 'https://stockai.phxintel.com',
  },
];

export const milestones: Milestone[] = [
  {
    id: 'm1',
    period: '2024 — NOW',
    role: 'Software Engineer',
    org: 'Product work',
    detail: 'Flutter apps from design to store release, plus web platforms and AI agent products behind them.',
    tags: ['Flutter', 'React', 'Laravel'],
  },
  {
    id: 'm2',
    period: '2023 — 2024',
    role: 'Software Developer',
    org: 'Applications & APIs',
    detail:
      'Moved from feature work into architecture: MVVM structure, typed API layers, caching strategies and reusable UI systems.',
    tags: ['Dart', 'REST APIs', 'MVVM'],
  },
  {
    id: 'm3',
    period: '2022 — 2023',
    role: 'Foundations',
    org: 'Systems & experiments',
    detail:
      'C++ and Python fundamentals, data structures, and the first mobile projects — where the habit of shipping started.',
    tags: ['C++', 'Python', 'Git'],
  },
  {
    id: 'm4',
    period: 'ONGOING',
    role: 'Always Learning',
    org: 'AI · Design · 3D',
    detail: 'Going deeper into AI agents, interface design and real-time 3D on the web.',
    tags: ['AI Agents', 'UI/UX', 'Three.js'],
  },
];

export const socials = [
  { id: 'github', label: 'GitHub', handle: '@99karan', url: 'https://github.com/99karan' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/karan-prajapat',
    url: 'https://www.linkedin.com/in/karan-prajapat-47a068175',
  },
  { id: 'email', label: 'Email', handle: profile.email, url: `mailto:${profile.email}` },
] as const;

export const sectionOrder: SectionId[] = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'];

/* ------------------------------------------------------------------ */
/* Resume                                                              */
/* ------------------------------------------------------------------ */

export interface ResumeRole {
  role: string;
  org: string;
  period: string;
  location?: string;
  bullets: string[];
}

export interface ResumeProject {
  name: string;
  stack: string;
  link?: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  school: string;
  period: string;
  note?: string;
}

/**
 * Drives /resume.html, the downloadable PDF and the in-site resume preview.
 * Keep it to what fits on one A4 page.
 */
export const resume = {
  headline: 'Software Engineer · UI/UX Designer',
  website: 'https://99karan.github.io',
  summary:
    'Software engineer and UI/UX designer with 2+ years building products end to end. I ship Flutter apps to the App Store and Google Play, build web platforms in React, Laravel and Python, and put AI agents into real workflows. I design the interface and write the code behind it, favouring plain language, honest empty states and less on screen.',
  experience: [
    {
      role: 'Software Engineer',
      org: 'Product work',
      period: '2024 — Present',
      bullets: [
        'Build features across three published Flutter apps (Kai, Kai Her, Kai Thrive), with home-screen widgets in Swift and Kotlin.',
        'Build payroll platforms in React and Laravel: file intake, simulation, roles, multi-company access and notifications.',
        'Build AI products: sales agents with approval gates and spend caps, tender discovery, and stock research.',
        'Design the flows and interface states, then test and release them.',
      ],
    },
    {
      role: 'Software Developer',
      org: 'Applications & APIs',
      period: '2023 — 2024',
      bullets: [
        'Moved from feature work into architecture: introduced MVVM structure, typed API layers and caching strategies.',
        'Built a reusable UI component system and custom motion shared across screens and apps.',
      ],
    },
    {
      role: 'Foundations',
      org: 'Systems & experiments',
      period: '2022 — 2023',
      bullets: ['C++ and Python fundamentals, data structures and algorithms — and the first shipped mobile projects.'],
    },
  ] satisfies ResumeRole[],
  projects: [
    {
      name: 'Kai — nutrition and wellness apps',
      stack: 'Flutter · Riverpod · Swift · Kotlin',
      bullets: ['Cycle Sense, GLP-1, restaurant scanning, onboarding and widgets; 500+ commits in a shared codebase.'],
    },
    {
      name: 'Phoenix Bridge — payroll orchestration',
      stack: 'Laravel · React · TypeScript',
      bullets: ['Validation and simulation of country payroll files, variable-pay mapping and role-based access.'],
    },
    {
      name: 'AI Workforce — sales agents',
      stack: 'Laravel · React · OpenRouter',
      bullets: ['Built most of it: lead search, outreach, reply handling, meeting booking and tests.'],
    },
    {
      name: 'Stock Explorer (live)',
      stack: 'FastAPI · React · Capacitor',
      link: 'stockai.phxintel.com',
      bullets: ['Multi-source stock scoring with an AI analyst team and paper trading, on web and Android.'],
    },
    {
      name: 'Bidmark — tender discovery',
      stack: 'Laravel · Laravel AI',
      bullets: ['Go / No-Go workflow by role, RFP intake from documents, AI usage limits and spend reporting.'],
    },
    {
      name: 'Apex — payroll analytics',
      stack: 'React · TypeScript · Laravel',
      bullets: ['Roles and country access, password flows and account sync with Phoenix Bridge.'],
    },
  ] satisfies ResumeProject[],
  skills: [
    { group: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod', 'Swift', 'Kotlin', 'Firebase'] },
    { group: 'Web & backend', items: ['React', 'TypeScript', 'Laravel', 'PHP', 'Python', 'FastAPI', 'SQL'] },
    { group: 'Design', items: ['UI/UX', 'Design tokens', 'Motion', 'Accessibility'] },
    { group: 'AI & tools', items: ['LLM agents', 'OpenRouter', 'Git', 'Automated tests'] },
  ],
  /** Add your degree here — the section only renders when this has entries. */
  education: [] as ResumeEducation[],
  strengths: [
    'Designs and builds: from the first flow to the store release',
    'Readable, testable code over clever code',
    'Cares about motion and the small details',
  ],
};
