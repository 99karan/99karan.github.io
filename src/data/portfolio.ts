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
  role: 'Software Engineer',
  tagline: 'I build apps and websites.',
  location: 'India — available worldwide',
  email: 'karans99k@gmail.com',
  resume: {
    /** Drop your PDF at public/resume/karan-prajapat-resume.pdf */
    file: './resume/karan-prajapat-resume.pdf',
    updated: 'Updated 2026',
  },
  about: {
    heading: 'WHO AM I?',
    body: "I'm a software engineer. I work at Maxaix, where I make mobile apps, websites and AI tools. Before that, I worked at Web3creation and Next Big Technology.",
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
  { value: 'UI→API', label: 'End To End', note: 'Screens, app, backend' },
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
  { name: 'Dart', detail: 'The language behind my Flutter apps', ring: 0, accent: '#ffb46a' },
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
    period: 'NOW',
    role: 'Software Engineer',
    org: 'Maxaix',
    detail: 'I make mobile apps, business websites and AI tools.',
    tags: ['Flutter', 'React', 'Laravel'],
  },
  {
    id: 'm2',
    period: 'BEFORE',
    role: 'Software Engineer',
    org: 'Web3creation',
    detail: 'I worked on many apps here, like Black Pen, RD Home Care and CI Car International.',
    tags: ['Apps'],
  },
  {
    id: 'm3',
    period: 'BEFORE',
    role: 'Software Engineer',
    org: 'Next Big Technology',
    detail: 'I worked on PlusOnes and Peschef here.',
    tags: ['Apps'],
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
  headline: 'Software Engineer',
  website: 'https://99karan.github.io',
  summary:
    'Software engineer with 2+ years of experience. I build mobile apps, websites and AI tools. My apps are on the App Store and Google Play.',
  experience: [
    {
      role: 'Software Engineer',
      org: 'Maxaix',
      period: 'Present',
      bullets: [
        'Work on the Kai health apps in Flutter, including home-screen widgets for iPhone and Android.',
        'Build payroll platforms with React and Laravel: file checks, user roles and dashboards.',
        'Build AI tools for sales, finding projects and stock research.',
        'Work on SendMePls, the shopping, parcel and ride apps, and their runner app.',
      ],
    },
    {
      role: 'Software Engineer',
      org: 'Web3creation',
      period: 'Previous',
      bullets: ['Worked on many apps, including Black Pen and Black Pen Advocates, RD Home Care and RD Tech Team, and CI Car International.'],
    },
    {
      role: 'Software Engineer',
      org: 'Next Big Technology (NBT)',
      period: 'Previous',
      bullets: ['Worked on PlusOnes, an activity partner app, and Peschef, a food ordering app.'],
    },
  ] satisfies ResumeRole[],
  projects: [
    {
      name: 'Kai health apps',
      stack: 'Flutter · Swift · Kotlin',
      bullets: ['Cycle tracking, GLP-1 support, restaurant and menu screens, sign-up screens and widgets.'],
    },
    {
      name: 'SendMePls (live)',
      stack: 'Mobile apps',
      bullets: ['Shopping, parcel delivery and ride apps for customers and runners, on both stores.'],
    },
    {
      name: 'Phoenix Bridge (payroll platform)',
      stack: 'Laravel · React · TypeScript',
      bullets: ['File upload and checks, company and user settings, notifications and dashboards.'],
    },
    {
      name: 'AI Workforce (AI sales assistant)',
      stack: 'Laravel · React · AI',
      bullets: ['Built most of the app: finding leads, emails, replies and meeting booking.'],
    },
    {
      name: 'Stock Explorer (live)',
      stack: 'Python · React',
      link: 'stockai.phxintel.com',
      bullets: ['Stock research with Buy, Hold or Sell answers and practice trading, on web and Android.'],
    },
    {
      name: 'Bidmark (project finder)',
      stack: 'Laravel · AI',
      bullets: ['Decision flow, project document upload, user management and AI limits.'],
    },
    {
      name: 'Apex (payroll reports)',
      stack: 'React · Laravel',
      bullets: ['User roles, country access, password screens and linked accounts.'],
    },
  ] satisfies ResumeProject[],
  skills: [
    { group: 'Mobile apps', items: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'] },
    { group: 'Websites', items: ['React', 'TypeScript', 'Tailwind', 'WordPress'] },
    { group: 'Server', items: ['Laravel', 'PHP', 'Python', 'FastAPI', 'SQL'] },
  ],
  /** Add your degree here — the section only renders when this has entries. */
  education: [] as ResumeEducation[],
  strengths: ['I build and test', 'Simple, clear screens', 'I care about small details'],
};
