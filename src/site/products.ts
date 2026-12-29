/**
 * Product work and the design decisions behind it. Edit this file to change
 * the "Work" and "Design" sections.
 *
 * Most of these are team products with private code: say which part was yours,
 * and keep client names, internal numbers and server details out.
 */

export type WorkKind = 'mobile' | 'platform' | 'ai' | 'tool';

export const kinds: { id: WorkKind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'platform', label: 'Web platforms' },
  { id: 'ai', label: 'AI products' },
  { id: 'tool', label: 'Tools' },
];

export interface Link {
  label: string;
  url: string;
}

export interface Brief {
  id: string;
  title: string;
  /** A brief can sit under more than one filter. */
  kinds: WorkKind[];
  status: string;
  summary: string;
  /** How the thing works, left to right. */
  flow: string[];
  about: string;
  mine: string[];
  stack: string;
  links?: Link[];
}

export const kai = {
  title: 'Kai',
  kicker: 'Mobile · on the App Store and Google Play',
  lead: 'A nutrition, fitness and wellness companion. Tell it what you eat and how you move, and it shows whether that keeps you on track for your goal.',
  about:
    'One Flutter codebase family ships as three apps: the core tracker, Kai Her for cycle-aware nutrition, and Kai Thrive. It logs food by search, barcode, photo, voice or restaurant menu, and reads steps, sleep and workouts from Apple Health and Health Connect.',
  mine: [
    'Cycle Sense, GLP-1 support, nearby restaurants and menu scanning screens.',
    'Home-screen widgets on iOS (Swift) and Android (Kotlin), in light and dark.',
    'Onboarding, custom dashboard reordering and first-run tutorials.',
  ],
  proof: [
    { value: '3', label: 'apps published' },
    { value: '500+', label: 'commits of mine' },
    { value: '2', label: 'stores: Apple and Google' },
  ],
  stack: 'Flutter, Dart, Riverpod, Swift, Kotlin, Firebase, RevenueCat, AppsFlyer, Shorebird',
  apps: [
    {
      name: 'Kai',
      note: 'Calories, fitness, habits',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/us/app/kaifit-ai/id6754009626' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaifit.app' },
      ],
    },
    {
      name: 'Kai Her',
      note: 'Cycle-aware nutrition',
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/in/app/kai-her/id6774078232' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaicycle.app' },
      ],
    },
    {
      name: 'Kai Thrive',
      note: 'Fasting and daily plan',
      links: [{ label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.kaifast.app' }],
    },
  ],
};

export const briefs: Brief[] = [
  {
    id: 'phoenix-bridge',
    title: 'Phoenix Bridge',
    kinds: ['platform'],
    status: 'Team product · private code',
    summary: 'International payroll orchestration: check the data, compare the provider’s result, approve, fund.',
    flow: ['Upload', 'Check', 'Simulate', 'Compare', 'Approve'],
    about:
      'Sits between a company’s HR system and its payroll providers. It takes employee changes, validates them, converts them into each country’s format, compares what comes back with what was sent, and needs an explicit approval before money moves.',
    mine: [
      'File intake for XML, CSV and Excel, with simulation preview and import history.',
      'Variable-pay mapping, company and country management, and role-based access.',
      'Notifications, payroll calendar and control-tower screens.',
      '“Try your data”: AI-assisted file analysis that keeps none of the upload.',
    ],
    stack: 'Laravel, PHP, React, TypeScript, Vite, Tailwind, Vitest',
  },
  {
    id: 'ai-workforce',
    title: 'AI Workforce',
    kinds: ['ai', 'platform'],
    status: 'Team product · private code',
    summary: 'A team of sales agents that finds leads, emails them, reads replies and books the meeting.',
    flow: ['Find', 'Research', 'Email', 'Reply', 'Meet'],
    about:
      'You describe your company once, then narrow agents do the preparation around selling, inside the hours you choose. Every model call is logged with its cost under a daily spend cap, each organisation’s data is isolated, and the agents never make results up.',
    mine: [
      'Built most of the application: agent workflows, setup, pipeline board and meeting scheduling.',
      'Lead generation and reply handling over OpenRouter, with Gmail and Google Calendar.',
      'Feature tests, and a pass that cut repeated and confusing interface copy.',
    ],
    stack: 'Laravel, React, Inertia, Tailwind, OpenRouter, Google APIs, Pest',
  },
  {
    id: 'bidmark',
    title: 'Bidmark',
    kinds: ['ai', 'platform'],
    status: 'Two-person build · private code',
    summary: 'Finds tenders an agency can bid on, and never presents an AI guess as the buyer’s word.',
    flow: ['Discover', 'Verify', 'Decide', 'Draft'],
    about:
      'Searches public and private tenders and RFPs. Each factual claim traces back to evidence the buyer published, or the screen says it is unconfirmed. A missing value explains why it is missing.',
    mine: [
      'RFP board with role-based Go / No-Go decisions and deadline tracking.',
      'Manual RFP intake from documents, bid forms and proposal images.',
      'AI usage limits and spend reporting, user and company management, Indian tender search.',
    ],
    stack: 'Laravel, PHP, Tailwind, Laravel AI, PDF and Office parsing, PHPUnit',
  },
  {
    id: 'stock-explorer',
    title: 'Stock Explorer',
    kinds: ['ai', 'mobile'],
    status: 'Live · web and Android',
    summary: 'Researches a US stock from many sources and returns one plain Buy, Hold or Sell call.',
    flow: ['Gather', 'Score', 'AI team', 'Trade plan'],
    about:
      'Every weekday it scores 50 large US stocks, picks three and has a team of AI analysts study each one. Prices, news and social talk feed the score. Trades can be practised on paper. It is research, not investment advice.',
    mine: [
      'Wrote most of the app: React front end, FastAPI back end and the Android build.',
      'Ticker search with typo suggestions, paper trading, sign-in and news sentiment.',
      'The deploy path: test, build, release, and roll back if the server is unhealthy.',
    ],
    stack: 'Python, FastAPI, SQLite, React, TypeScript, Capacitor',
    links: [{ label: 'Open the live app', url: 'https://stockai.phxintel.com' }],
  },
  {
    id: 'apex',
    title: 'Apex Payroll Intelligence',
    kinds: ['platform'],
    status: 'Team product · private code',
    summary: 'Payroll analytics across countries: cost, headcount, trends and risk on one set of dashboards.',
    flow: ['Ingest', 'Normalise', 'Analyse', 'Forecast'],
    about:
      'Executive and operational dashboards over multi-country payroll data: spend by country, cost composition, trend and predictive views, and a world heat map.',
    mine: [
      'Roles, company and country access, and password flows.',
      'Account sync with Phoenix Bridge so people move between the two products.',
      'Commands for loading and rolling over monthly payroll data.',
    ],
    stack: 'React, TypeScript, shadcn/ui, Laravel, MySQL, Vitest',
  },
  {
    id: 'phxintel',
    title: 'Phoenix website',
    kinds: ['platform'],
    status: 'Live · team project',
    summary: 'The public site for the Phoenix product suite: fast to load and readable by search engines.',
    flow: ['Prerender', 'Secure', 'Measure'],
    about: 'A React marketing site with product pages and a newsroom of interactive payroll articles.',
    mine: [
      'Prerendering so pages reach crawlers and visitors as real HTML.',
      'Security headers, tracking setup and a product rename across the site.',
    ],
    stack: 'React, TypeScript, Vite, Tailwind',
    links: [{ label: 'phxintel.com', url: 'https://phxintel.com' }],
  },
  {
    id: 'care-sites',
    title: 'Home-care websites',
    kinds: ['platform'],
    status: 'Client work',
    summary: 'WordPress sites for a home-care franchise: speed, search visibility and working enquiry forms.',
    flow: ['Audit', 'Fix', 'Speed up', 'Verify'],
    about: 'A main site and a franchising site that bring in care enquiries and caregiver applications.',
    mine: [
      'SEO audits and fixes, plus improvements for AI search.',
      'Page-speed work, tried locally before it went live.',
      'Enquiry forms and client-ready write-ups in plain language.',
    ],
    stack: 'WordPress, PHP, Oxygen, MySQL, GoHighLevel',
  },
  {
    id: 'trading-terminal',
    title: 'Options Trading Terminal',
    kinds: ['tool'],
    status: 'Private project',
    summary: 'A desktop terminal for index options with live prices, order execution and risk monitors.',
    flow: ['Sign in', 'Stream', 'Execute', 'Protect'],
    about:
      'A Python desktop app that streams market data over WebSockets and watches open positions, so protective actions don’t depend on someone staring at the screen.',
    mine: [
      'One-time-password sign-in, instrument download and caching.',
      'Order execution with partial-fill handling and position reconciliation.',
      'Stop-loss, profit-and-loss and hedge monitors running beside the dashboard.',
    ],
    stack: 'Python, Tkinter, WebSockets, threading',
  },
  {
    id: 'project-forge',
    title: 'Project Forge',
    kinds: ['tool'],
    status: 'Private project',
    summary: 'A guided wizard that hands you a ready-to-start project as a ZIP, built in the browser.',
    flow: ['Choose', 'Configure', 'Generate', 'Download'],
    about: 'Pick a project type, language, framework and architecture. No server is involved.',
    mine: ['Designed and built the wizard and the code generator.'],
    stack: 'Next.js, React, TypeScript, Tailwind, JSZip',
  },
  {
    id: 'lan-api',
    title: 'LAN API Tool',
    kinds: ['tool', 'mobile'],
    status: 'Early stage · open source',
    summary: 'A Flutter desktop API client meant to share requests between machines on one network.',
    flow: ['Request', 'Store', 'Discover', 'Sync'],
    about: 'The app shell and HTTP client are in place. Device discovery and sync are next on the roadmap.',
    mine: ['Designed and built it on my own.'],
    stack: 'Flutter Desktop, Dart, Dio, Riverpod',
    links: [{ label: 'Source on GitHub', url: 'https://github.com/99karan/lan_api_tool' }],
  },
  {
    id: 'portfolio',
    title: 'This portfolio',
    kinds: ['tool'],
    status: 'Open source',
    summary: 'A city built from my repositories, and an island you can drive around.',
    flow: ['GitHub', 'Plan', 'Render', 'Drive'],
    about:
      'The page you are on. Every public repo becomes a building, and the island mode adds five vehicles with their own physics.',
    mine: ['Designed and built it, from the colour tokens to the flight model.'],
    stack: 'React, TypeScript, Three.js, React Three Fiber, Rapier',
    links: [
      { label: 'Drive the island', url: '?drive' },
      { label: 'Source on GitHub', url: 'https://github.com/99karan/99karan.github.io' },
    ],
  },
];

export const decisions = [
  {
    product: 'Kai',
    title: 'The answer before the app opens',
    before: 'Checking water, sleep or a fast meant opening the app and finding the screen.',
    after: 'Home-screen widgets from a small 2×2 up, on iOS and Android, with light, dark and signed-out states.',
  },
  {
    product: 'Kai',
    title: 'Your dashboard, your order',
    before: 'People care about different numbers, but everyone got the same stack of cards.',
    after: 'Drag to rearrange, with a short overlay the first time so the gesture is discoverable.',
  },
  {
    product: 'Stock Explorer',
    title: 'Catch the typo before the cost',
    before: 'A mistyped ticker could start a slow, paid AI research run on a stock that doesn’t exist.',
    after: 'Suggestions while typing, company names resolve to tickers, and nothing runs until the stock is real.',
  },
  {
    product: 'AI Workforce',
    title: 'Say it in the user’s words',
    before: 'Status messages named environment variables, and subtitles repeated the heading above them.',
    after: 'Plain status messages and shorter screens. What didn’t help someone act was removed.',
  },
  {
    product: 'Phoenix Bridge',
    title: 'Missing is not zero',
    before: 'In payroll, a placeholder number looks exactly like a real one.',
    after: 'A value the system doesn’t have reads “not available”. Nothing on screen is invented.',
  },
  {
    product: 'Stock Explorer',
    title: 'Waiting should look like progress',
    before: 'Blank panels while data loaded, and stale picks on days the market was shut.',
    after: 'Shimmer placeholders in the shape of what’s coming, and a clear “market closed” notice.',
  },
];
