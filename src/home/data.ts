/**
 * Everything the home page says. Edit this file to change the words.
 * Keep sentences short and plain.
 */
import { profile, socials } from '../data/portfolio';

export const me = {
  name: 'Karan Prajapat',
  role: 'Software Engineer',
  title: 'I build apps and websites.',
  intro: 'I work at Maxaix, where I make mobile apps, websites and AI tools. Before that, I worked at Web3creation and NBT (Next Big Technology).',
  email: profile.email,
  resume: profile.resume.file,
  linkedin: socials[1].url,
  github: socials[0].url,
};

export type Art = 'payroll' | 'charts' | 'mail' | 'tenders' | 'stocks' | 'website' | 'care' | 'legal';

export interface Work {
  id: string;
  name: string;
  type: string;
  about: string;
  did: string[];
  tools: string[];
  art: Art;
  /** A real screenshot, used instead of the drawing. */
  image?: string;
  link?: { label: string; url: string };
}

export interface Feature {
  name: string;
  type: string;
  about: string;
  did?: string[];
  tools?: string[];
  apps: { name: string; note: string; icon: string; links: { label: string; url: string }[] }[];
  shots: { src: string; alt: string }[];
}

export const kai: Feature = {
  name: 'Kai',
  type: 'Mobile apps · Live now',
  about: 'Health apps that help people eat well and stay active. You log your food and the app shows if you are on track.',
  did: [
    'Built screens for cycle tracking, GLP-1 support, nearby restaurants and menu scanning',
    'Made home-screen widgets for iPhone and Android',
    'Worked on sign-up screens and a dashboard you can rearrange',
  ],
  tools: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'],
  apps: [
    {
      name: 'Kai',
      note: 'Food and fitness tracker',
      icon: './projects/kai-icon.jpg',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/us/app/kaifit-ai/id6754009626' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaifit.app' },
      ],
    },
    {
      name: 'Kai Her',
      note: 'Nutrition that follows your cycle',
      icon: './projects/kai-her-icon.jpg',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/in/app/kai-her/id6774078232' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaicycle.app' },
      ],
    },
    {
      name: 'Kai Thrive',
      note: 'Fasting and daily plan',
      icon: './projects/kai-icon.jpg',
      links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaifast.app' }],
    },
  ],
  shots: [
    { src: './projects/kai-1.jpg', alt: 'Kai: scan your food with the camera' },
    { src: './projects/kai-her-2.jpg', alt: 'Kai Her: your cycle phase today' },
    { src: './projects/kai-2.jpg', alt: 'Kai: find restaurants near you' },
    { src: './projects/kai-her-3.jpg', alt: 'Kai Her: your period calendar' },
    { src: './projects/kai-4.jpg', alt: 'Kai: GLP-1 support' },
  ],
};

export const sendMePls: Feature = {
  name: 'SendMePls',
  type: 'Mobile apps · Live now',
  about: 'Ask a runner to shop from any store, send a parcel or give you a ride. Runners use their own app to take jobs.',
  apps: [
    {
      name: 'SendMePls',
      note: 'Shopping, parcels and rides',
      icon: './projects/sendmepls-icon.jpg',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/in/app/sendmepls-shopping-rides/id6748528545' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.maxaix.sendmeplscustomerdev' },
      ],
    },
    {
      name: 'SendMePls Runner',
      note: 'For runners and drivers',
      icon: './projects/sendmepls-runner-icon.jpg',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/in/app/sendmepls-runner/id6748528889' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.maxaix.send_me_pls_agent' },
      ],
    },
  ],
  shots: [
    { src: './projects/sendmepls-1.jpg', alt: 'SendMePls: shopping, parcels and rides' },
    { src: './projects/sendmepls-2.jpg', alt: 'SendMePls: choose any store' },
    { src: './projects/sendmepls-3.jpg', alt: 'SendMePls: track a parcel on the map' },
    { src: './projects/sendmepls-4.jpg', alt: 'SendMePls: confirm a ride' },
    { src: './projects/sendmepls-5.jpg', alt: 'SendMePls Runner: job requests' },
  ],
};

export const maxaix: Work[] = [
  {
    id: 'phoenix-bridge',
    name: 'Phoenix Bridge',
    type: 'Payroll platform',
    about: 'Helps companies run payroll in many countries. It checks the data before anyone gets paid.',
    did: ['File upload and checks', 'Company, country and user settings', 'Notifications and dashboards'],
    tools: ['Laravel', 'React', 'TypeScript'],
    art: 'payroll',
  },
  {
    id: 'apex',
    name: 'Apex',
    type: 'Payroll reports',
    about: 'Shows payroll cost and headcount for every country in clear charts.',
    did: ['User roles and country access', 'Password screens', 'Linked accounts with Phoenix Bridge'],
    tools: ['React', 'TypeScript', 'Laravel'],
    art: 'charts',
  },
  {
    id: 'ai-workforce',
    name: 'AI Workforce',
    type: 'AI sales assistant',
    about: 'AI helpers that find customers, send emails, read replies and book meetings.',
    did: ['Built most of the app', 'Email, calendar and lead search', 'Simpler screens and messages'],
    tools: ['Laravel', 'React', 'AI'],
    art: 'mail',
  },
  {
    id: 'bidmark',
    name: 'Bidmark',
    type: 'Project finder',
    about: 'Finds projects that an agency can apply for, and shows where each fact came from.',
    did: ['Yes or no decision flow', 'Upload and read project documents', 'User management and AI limits'],
    tools: ['Laravel', 'PHP', 'AI'],
    art: 'tenders',
  },
  {
    id: 'stock-explorer',
    name: 'Stock Explorer',
    type: 'Stock research app',
    about: 'Studies US stocks and gives a simple Buy, Hold or Sell answer. It is research, not financial advice.',
    did: ['Built most of the website and server', 'Android app', 'Practice trading with fake money'],
    tools: ['Python', 'React', 'TypeScript'],
    art: 'stocks',
    link: { label: 'Visit website', url: 'https://stockai.phxintel.com' },
  },
  {
    id: 'phoenix-website',
    name: 'Phoenix Website',
    type: 'Company website',
    about: 'The website for the Phoenix products.',
    did: ['Faster pages that search engines can read', 'Better security settings', 'Product name updates'],
    tools: ['React', 'Tailwind'],
    art: 'website',
    image: './projects/phoenix-website.jpg',
    link: { label: 'Visit website', url: 'https://phxintel.com' },
  },
  {
    id: 'care',
    name: 'Home Care Websites',
    type: 'Client websites',
    about: 'Websites for a home care business, where families can ask for help.',
    did: ['Made the pages load faster', 'Fixed search (SEO) problems', 'Fixed contact forms'],
    tools: ['WordPress', 'PHP'],
    art: 'care',
  },
];

export const web3creation = {
  role: 'Software Engineer',
  about: 'I worked on many apps here, including Black Pen, RD Home Care and CI Car International.',
};

export interface Client {
  id: string;
  name: string;
  type: string;
  about: string;
  /** Store screenshots. Without them the drawing in `art` shows. */
  shots?: { src: string; alt: string }[];
  art?: Art;
  apps: { name: string; note: string; icon: string; links: { label: string; url: string }[] }[];
}

const play = (id: string) => ({ label: 'Google Play', url: `https://play.google.com/store/apps/details?id=${id}` });
const appStore = (path: string) => ({ label: 'App Store', url: `https://apps.apple.com/in/app/${path}` });

export const web3Work: Client[] = [
  {
    id: 'black-pen',
    name: 'Black Pen',
    type: 'Legal help apps',
    about: 'Helps people find and contact advocates. Advocates have their own app to meet new clients.',
    art: 'legal',
    apps: [
      {
        name: 'Black Pen',
        note: 'For people who need legal help',
        icon: './projects/blackpen-logo.png',
        links: [{ label: 'Website', url: 'https://www.blackpen.co.in' }],
      },
      { name: 'Black Pen Advocates', note: 'For advocates', icon: './projects/blackpen-logo.png', links: [] },
    ],
  },
  {
    id: 'rd-home-care',
    name: 'RD Home Care',
    type: 'Home service apps',
    about: 'Book help at home, like AC repair, painting or plumbing. Workers get the jobs in their own app.',
    shots: [{ src: './projects/rd-screens.jpg', alt: 'RD Home Care: service list and support screens' }],
    apps: [
      {
        name: 'RD Home Care',
        note: 'Book a home service',
        icon: './projects/rd-icon.jpg',
        links: [appStore('rd-home-care/id6748529940'), play('com.iossmartservices')],
      },
      {
        name: 'RD Tech Team',
        note: 'For the workers who do the jobs',
        icon: './projects/rd-tech-icon.jpg',
        links: [play('com.iossmartservices_vendor')],
      },
    ],
  },
  {
    id: 'ci-car',
    name: 'CI Car International',
    type: 'Car parts app',
    about: 'A catalogue of car parts with pictures and prices. You can save parts and compare them.',
    shots: [
      { src: './projects/car-1.jpg', alt: 'Car International: parts by category' },
      { src: './projects/car-2.jpg', alt: 'Car International: compare two parts' },
    ],
    apps: [
      {
        name: 'CI Car International',
        note: 'Find and compare car parts',
        icon: './projects/car-icon.jpg',
        links: [appStore('car-international/id6751438166'), play('com.automotive_solution.app')],
      },
    ],
  },
];

export const nbt = {
  role: 'Software Engineer',
  about: 'I worked on PlusOnes and Peschef here.',
};

export const nbtWork: Client[] = [
  {
    id: 'plusones',
    name: 'PlusOnes',
    type: 'Social app',
    about: 'Find people to join you for an activity, like a workout, a show or a coffee. You can chat before you meet.',
    shots: [
      { src: './projects/plusones-1.jpg', alt: 'PlusOnes: activities near you' },
      { src: './projects/plusones-2.jpg', alt: 'PlusOnes: ask to join an activity' },
    ],
    apps: [
      {
        name: 'PlusOnes',
        note: 'Find activity partners',
        icon: './projects/plusones-icon.jpg',
        links: [play('com.app.plusones'), { label: 'Website', url: 'https://www.plusonesapp.com' }],
      },
    ],
  },
  {
    id: 'peschef',
    name: 'Peschef',
    type: 'Food ordering app',
    about: 'Order seafood from a restaurant in Italy, for delivery or pick-up. You can follow your rider on the map.',
    shots: [
      { src: './projects/peschef-1.jpg', alt: 'Peschef: home screen' },
      { src: './projects/peschef-2.jpg', alt: 'Peschef: the menu' },
    ],
    apps: [
      {
        name: 'Peschef',
        note: 'Seafood to your door',
        icon: './projects/peschef-icon.jpg',
        links: [{ label: 'App Store', url: 'https://apps.apple.com/it/app/peschef/id6477377418' }, { label: 'Website', url: 'https://peschef.it' }],
      },
    ],
  },
];

export const own: { name: string; about: string; tool: string; link?: { label: string; url: string } }[] = [
  {
    name: 'Shot Tracing',
    about: 'Point your phone at a golf shot and see the path of the ball.',
    tool: 'Flutter',
    link: { label: 'Code', url: 'https://github.com/99karan/shot_tracing' },
  },
  {
    name: 'Ludo Multiplayer',
    about: 'Play Ludo with friends inside VS Code, on the same Wi-Fi.',
    tool: 'JavaScript',
    link: { label: 'Code', url: 'https://github.com/99karan/ludo-multiplayer' },
  },
  {
    name: 'Options Trading Terminal',
    about: 'A desktop app for trading with live prices and safety checks.',
    tool: 'Python',
  },
  {
    name: 'Project Forge',
    about: 'Answer a few questions and download a ready-made starter project.',
    tool: 'Next.js',
  },
  {
    name: 'LAN API Tool',
    about: 'A desktop app for testing APIs. Still early.',
    tool: 'Flutter',
    link: { label: 'Code', url: 'https://github.com/99karan/lan_api_tool' },
  },
  {
    name: '3D Portfolio',
    about: 'Drive a car or fly a plane around an island made from my work.',
    tool: 'Three.js',
    link: { label: 'Play', url: '?drive' },
  },
];

export const skills = [
  { group: 'Mobile apps', items: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Firebase'] },
  { group: 'Websites', items: ['React', 'TypeScript', 'Tailwind', 'WordPress'] },
  { group: 'Server', items: ['Laravel', 'PHP', 'Python', 'FastAPI', 'SQL'] },
];
