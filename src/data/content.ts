// All site copy lives here, so content changes never touch layout code.
// Source: Rishit's resume (December 2026).

export interface Project {
  slug: string;
  no: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  status: string;
  stack: string[];
  summary: string;
  built: string[];
  metrics: [string, string][];
  links: { label: string; href: string }[];
  /** Cover image, path relative to the site root (e.g. 'shots/amoeba/home.png'). Falls back to the drawn placeholder. */
  image?: string;
  /** Extra screenshots for the case page gallery. */
  screens?: { src: string; caption: string }[];
  /** A short caveat shown under the overview on the case page. */
  note?: string;
}

export const site = {
  name: 'Rishit',
  fullName: 'Rishit Thakur',
  role: 'Software Engineer',
  email: 'iamrishit8@gmail.com',
  location: 'Delhi NCR, India',
  coords: '28.61° N, 77.21° E',
  links: [
    { label: 'GitHub', href: 'https://github.com/iamrishit8' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamrishit8/' },
    { label: 'Resume', href: './resume.pdf' },
  ],
};

export const projects: Project[] = [
  {
    slug: 'crewloop',
    no: '01',
    title: 'Crewloop',
    tagline: 'A self-checking agent crew for Claude Code.',
    year: '2026',
    role: 'Design and build',
    status: 'Published on npm',
    stack: ['TypeScript', 'Node.js', 'Claude Code hooks', 'Commander', 'Vitest', 'GitHub Actions'],
    summary:
      'Crewloop adds a build, test and score loop to Claude Code. Workers build, a tester tries to break the result, an evaluator scores it, and failures go back until the work passes. It runs inside your own Claude Code chat, with no API key and no extra service.',
    built: [
      'An installer CLI (npx crewloop init, plus update, doctor, config, stats, uninstall) that sets up agents, skill and hooks in a project.',
      'Hooks that enforce the order: test only after your gate (type-check, lint, tests) passes, score only after tests. Code computes the score. After 3 failed retries, a human takes over.',
      'File ownership rules. Workers edit only their part, the tester edits only tests, and a git-diff check catches edits made through the shell.',
      'Proof of a fix: a changed test must fail on the starting commit, checked in a temporary copy.',
      'Model routing (Balanced, Economy, Quality) that sends each role to Sonnet, Haiku or Opus. Measured on 10 tasks: 43% cheaper than all-Opus. It costs about 1.85x a plain session with the same pass rate, and the README says so.',
    ],
    metrics: [
      ['4', 'Task tiers'],
      ['43%', 'Cheaper than all-Opus'],
      ['10/10', 'Benchmark tasks accepted'],
    ],
    links: [
      { label: 'npm', href: 'https://www.npmjs.com/package/crewloop' },
      { label: 'Docs', href: 'https://iamrishit8.github.io/crewloop/' },
      { label: 'Source', href: 'https://github.com/iamrishit8/crewloop' },
    ],
    image: 'shots/crewloop/landing.jpg',
    screens: [{ src: 'shots/crewloop/landing.jpg', caption: 'The Crewloop package page: install, the loop, and what is enforced.' }],
  },
  {
    slug: 'invoiceiq',
    no: '02',
    title: 'InvoiceIQ',
    tagline: 'GST invoices in, checked data and a chat about your purchases out.',
    year: '2026',
    role: 'Design, backend and frontend',
    status: 'Live',
    stack: ['Python', 'FastAPI', 'Pydantic', 'PostgreSQL (Neon)', 'OpenRouter', 'Next.js', 'React', 'Vercel AI SDK', 'Tailwind', 'Docker', 'Render', 'Vercel'],
    summary:
      'Upload a GST invoice as a PDF or photo. A language model extracts the fields into Postgres, Python checks the arithmetic, and you ask questions in a streaming chat that uses tool calling.',
    built: [
      'Extraction that must validate against a Pydantic schema. Digital PDFs are read as text locally. Scans and photos go to the model as images.',
      'A code-side check of subtotal, tax and charges against the total (within ₹1). Mismatches and likely duplicates go to human review.',
      'A chat that uses tool calling over 3 fixed read-only queries, with a separate read-only database user.',
      'Duplicate uploads cost no model call. Every attempt logs tokens and latency. A daily quota protects the free models.',
      'An eval harness that rebuilds all accuracy numbers from saved replies, with no model calls.',
    ],
    metrics: [
      ['83.3%', 'Invoices fully correct (25 of 30, held out)'],
      ['4.2 s', 'Median extraction time'],
      ['2 of 5', 'Wrong invoices caught by the arithmetic check, 0 of 25 correct ones flagged'],
    ],
    note: 'Live demo needs an access code because everyone shares 50 model requests a day. Accuracy on real pharmacy invoices was 6 of 10.',
    links: [
      { label: 'Live demo', href: 'https://invoiceiq-gamma.vercel.app' },
      { label: 'Source', href: 'https://github.com/iamrishit8/invoice-iq' },
    ],
  },
  {
    slug: 'factos',
    no: '03',
    title: 'FactOS and Aira',
    tagline: 'Backend services and an AI chatbot for an industrial IoT platform, at Dalnex.',
    year: '2026',
    role: 'Backend developer intern',
    status: 'Ongoing',
    stack: ['TypeScript', 'Node.js', 'MQTT', 'MongoDB', 'Mongoose', 'MCP', 'LLM agents'],
    summary:
      'FactOS collects data from factory machines and turns it into production and operational workflows. I work on the services that take that data in and serve it back out, including Aira, a chatbot built on our MCP server.',
    built: [
      'Backend services that ingest and process machine data over MQTT, in TypeScript and Node.js.',
      'HTTP APIs and MongoDB services using Mongoose and the aggregation framework for production and operational workflows.',
      'A custom MCP server whose tools read, create, update and delete FactOS data through its internal APIs, so LLM clients can work with it.',
      'Aira, an AI chatbot on top of that MCP server. Shop floor owners talk to their own data directly, with no dashboards to learn.',
      'Ongoing work on agent workflows and token efficiency.',
    ],
    metrics: [
      ['MQTT', 'Machine data ingestion'],
      ['MCP', 'Server for LLM clients'],
      ['Aira', 'Chat over live factory data'],
    ],
    links: [],
  },
  {
    slug: 'whispernet',
    no: '04',
    title: 'WhisperNet',
    tagline: 'An anonymous social platform for college campuses.',
    year: '2026',
    role: 'Design, backend and frontend',
    status: 'Live',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'WebRTC', 'Zod', 'Gemini API', 'Jest', 'GitHub Actions', 'Docker'],
    summary:
      'Students post anonymously inside their own campus. The hard part is keeping identities private and campuses sealed off from each other while the feed stays real-time.',
    built: [
      'A layered Express backend with 100+ REST endpoints and Zod validation. Queries and indexes are scoped by campus, so each college\'s data stays isolated.',
      'Real-time DMs and notifications over Socket.io, scaling across server instances with a Redis adapter. Voice and video calls over WebRTC.',
      'Authentication end to end: 15-minute JWT access tokens, bcrypt-hashed refresh tokens rotated atomically in httpOnly cookies, and HMAC-hashed, rate-limited email OTPs.',
      'Identities in a separate collection, an append-only admin audit log, and logs that redact anything shaped like an email.',
      'A Gemini moderation pipeline that fails safe: when the model is down, content is held for review instead of going out.',
      '557 backend tests in 27 suites against a real MongoDB in CI, plus a required isolation suite for tenancy, sockets and the admin boundary.',
    ],
    metrics: [
      ['100+', 'REST endpoints'],
      ['557', 'Backend tests'],
      ['0', 'Ways to link a pseudonym to an email'],
    ],
    links: [
      { label: 'Live site', href: 'https://whispernet-ten.vercel.app/' },
      { label: 'Source', href: 'https://github.com/iamrishit8/whispernet' },
    ],
    image: 'shots/whispernet/landing.jpg',
    screens: [{ src: 'shots/whispernet/landing.jpg', caption: 'The landing and sign-in screen: anonymous by default, campus only.' }],
  },
  {
    slug: 'amoeba',
    no: '05',
    title: 'Amoeba',
    tagline: 'An in-browser codebase explainer. No backend, no uploads.',
    year: '2026',
    role: 'Design and frontend',
    status: 'Live',
    stack: ['React', 'TypeScript', 'Vite', 'Web Workers', 'Tree-sitter (WASM)', 'Cytoscape.js', 'Zustand', 'IndexedDB', 'isomorphic-git', 'Tailwind', 'Playwright'],
    summary:
      'Drop in a codebase and Amoeba turns it into interactive views of its architecture, dependencies, request flows and data models. Everything runs in the browser, so the code never leaves the device.',
    built: [
      'A parallel analysis pipeline on Web Workers, using Tree-sitter (13 languages) and the TypeScript Compiler API.',
      'Detection of 14 frameworks, and data models rebuilt from 11 ORM and SQL sources, drawn as ER diagrams.',
      'Every inferred fact carries a confidence label and a link to its source line.',
      'Git history analysed in the browser: churn, authors, bus factor and co-change.',
      'A strict Content-Security-Policy keeps the code on-device. Works offline through a service worker.',
      'Measured against the TypeScript compiler: 97.7% import precision and 100% recall of files broken by a change.',
    ],
    metrics: [
      ['~7 s', '10,000 files analysed'],
      ['13', 'Languages parsed'],
      ['0', 'Bytes of code leave the device'],
    ],
    links: [
      { label: 'Live site', href: 'https://amoeba-ten.vercel.app/' },
      { label: 'Source', href: 'https://github.com/iamrishit8/amoeba' },
    ],
    image: 'shots/amoeba/orientation.png',
    screens: [
      { src: 'shots/amoeba/home.png', caption: 'Home: drop in a file, folder or ZIP.' },
      { src: 'shots/amoeba/orientation.png', caption: 'Orientation: summary, size and a treemap of the codebase.' },
      { src: 'shots/amoeba/map.png', caption: 'System map: folders, files and the imports between them.' },
      { src: 'shots/amoeba/deps.png', caption: 'Dependencies: import loops and layering in a matrix.' },
      { src: 'shots/amoeba/flows.png', caption: 'Flows: request paths from route to data.' },
      { src: 'shots/amoeba/data-dark.png', caption: 'Data model, in the dark theme.' },
      { src: 'shots/amoeba/decisions.png', caption: 'Decisions found in the code and its docs.' },
    ],
  },
  {
    slug: 'smarrtif',
    no: '06',
    title: 'Smarrtif AI',
    tagline: 'Features for a full-stack AI education platform.',
    year: '2026',
    role: 'Web developer intern',
    status: 'Shipped',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    summary:
      'An AI education platform with courses, live webinars and assessments. I worked across the React frontend and the Express backend.',
    built: [
      'React and TypeScript interfaces covering courses, live webinars and assessments.',
      'A modular Express.js backend with JWT authentication and MongoDB.',
    ],
    metrics: [
      ['3', 'Product areas: courses, webinars, assessments'],
      ['JWT', 'Authentication'],
      ['Express', 'Modular backend'],
    ],
    links: [],
  },
];

export const experience = [
  {
    when: 'Aug 2026 – Present',
    org: 'Dalnex',
    role: 'Backend Developer Intern',
    stack: ['TypeScript', 'Node.js', 'MQTT', 'MongoDB', 'MCP'],
    points: [
      'Backend services and APIs in TypeScript and Node.js for FactOS, an Industrial IoT platform used in factory automation, including MQTT ingestion of live machine data.',
      'MongoDB-backed services with Mongoose and multi-stage aggregation pipelines for production and operational reporting.',
      'A custom MCP server that lets LLM clients read and write FactOS data through its internal APIs.',
      'Aira, an AI chatbot on top of the MCP server, for shop floor owners.',
      'Ongoing work on agent workflows and token efficiency.',
    ],
  },
  {
    when: 'May 2026 – Aug 2026',
    org: 'Smarrtif AI',
    role: 'Web Developer Intern',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    points: [
      'React and TypeScript interfaces for a full-stack AI education platform: courses, live webinars and assessments.',
      'A modular Express.js backend with JWT authentication and MongoDB.',
    ],
  },
  {
    when: 'Graduated May 2026',
    org: 'Amity University, Noida',
    role: 'B.Tech, Information Technology',
    stack: ['7.45 CGPA'],
    points: ['Operating Systems, DBMS, Computer Networks and OOP.'],
  },
];

export type LawIcon = 'inertia' | 'force' | 'reaction' | 'entropy' | 'relativity' | 'gravity';

export const laws: { label: string; text: string; icon: LawIcon; formula: string }[] = [
  { label: 'WhisperNet · Moderation', icon: 'inertia', formula: 'Gemini API · fail-safe', text: 'Fail safe, not open. If the Gemini moderation pipeline is down, content is held for review instead of going out.' },
  { label: 'WhisperNet · Privacy', icon: 'relativity', formula: 'Separate identity store', text: 'Identities live in their own collection, so a pseudonym cannot be linked back to an email, even by an admin.' },
  { label: 'Amoeba · Trust', icon: 'gravity', formula: 'Strict CSP · on-device', text: 'Code never leaves the browser, enforced by a strict Content-Security-Policy. Every inference links to its source line.' },
  { label: 'InvoiceIQ · Arithmetic', icon: 'entropy', formula: 'Pydantic · code checks', text: 'Code, not the model, checks that subtotal plus tax plus charges equals the total. A mismatch goes to a human. The model is not asked again.' },
  { label: 'InvoiceIQ · Chat safety', icon: 'force', formula: 'Read-only · fixed queries', text: 'The chat model picks from 3 fixed read-only queries. It never writes SQL, and it connects as a read-only database user.' },
  { label: 'Crewloop · Enforcement', icon: 'reaction', formula: 'Hooks · code-scored', text: 'The pass score and the stage order are computed by code in hooks, not requested in a prompt. Agents cannot skip the tester.' },
];

export const stats: { value: number; prefix?: string; suffix: string; label: string; decimals?: number }[] = [
  { value: 6, suffix: '', label: 'Projects shipped' },
  { value: 1, suffix: '', label: 'npm package' },
  { value: 557, suffix: '', label: 'Tests in one project' },
  { value: 83.3, suffix: '%', label: 'Invoice accuracy, measured on held-out data', decimals: 1 },
];

// Periodic-table style toolkit: [symbol, name, group]
export const elements: [string, string, string][] = [
  ['Cp', 'C++', 'lang'],
  ['Js', 'JavaScript', 'lang'],
  ['Ts', 'TypeScript', 'lang'],
  ['Py', 'Python', 'lang'],
  ['Sq', 'SQL', 'lang'],
  ['Nd', 'Node.js', 'runtime'],
  ['Ex', 'Express', 'runtime'],
  ['Fy', 'Fastify', 'runtime'],
  ['Fa', 'FastAPI', 'runtime'],
  ['Re', 'React', 'ui'],
  ['Nx', 'Next.js', 'ui'],
  ['Tw', 'Tailwind', 'ui'],
  ['Zu', 'Zustand', 'ui'],
  ['Cy', 'Cytoscape.js', 'ui'],
  ['Mg', 'MongoDB', 'data'],
  ['Mo', 'Mongoose', 'data'],
  ['Pg', 'PostgreSQL', 'data'],
  ['Ne', 'Neon', 'data'],
  ['Rd', 'Redis', 'data'],
  ['Ib', 'IndexedDB', 'data'],
  ['Mc', 'MCP', 'ai'],
  ['Cc', 'Claude Code', 'ai'],
  ['Ai', 'Vercel AI SDK', 'ai'],
  ['Or', 'OpenRouter', 'ai'],
  ['Gm', 'Gemini API', 'ai'],
  ['So', 'Socket.io', 'infra'],
  ['Mq', 'MQTT', 'infra'],
  ['Wr', 'WebRTC', 'infra'],
  ['Jw', 'JWT', 'infra'],
  ['Zd', 'Zod', 'infra'],
  ['Pd', 'Pydantic', 'infra'],
  ['Tr', 'Tree-sitter', 'infra'],
  ['Gt', 'Git', 'infra'],
  ['Ga', 'GitHub Actions', 'infra'],
  ['Dk', 'Docker', 'infra'],
  ['Nr', 'Node-RED', 'infra'],
  ['Np', 'npm', 'infra'],
  ['Vt', 'Vitest', 'infra'],
  ['Je', 'Jest', 'infra'],
  ['Pw', 'Playwright', 'infra'],
  ['Vc', 'Vercel', 'infra'],
  ['Rn', 'Render', 'infra'],
];

// Scale-model planets: [name, radius in model units (≈ true relative size, Jupiter/Saturn compressed), distance from the Sun in AU]
export const planets: [string, number, number][] = [
  ['Mercury', 6, 0.39],
  ['Venus', 13, 0.72],
  ['Earth', 14, 1.0],
  ['Mars', 8, 1.52],
  ['Jupiter', 62, 5.2],
  ['Saturn', 52, 9.54],
  ['Uranus', 26, 19.2],
  ['Neptune', 25, 30.1],
];
