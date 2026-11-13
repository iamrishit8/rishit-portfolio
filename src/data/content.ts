// All site copy lives here, so content changes never touch layout code.
// Source: Rishit's resume (November 2026).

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
}

export const site = {
  name: 'Rishit',
  fullName: 'Rishit Thakur',
  role: 'Backend Engineer',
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
    slug: 'whispernet',
    no: '01',
    title: 'WhisperNet',
    tagline: 'An anonymous social platform for college campuses.',
    year: '2026',
    role: 'Design, backend and frontend',
    status: 'Live',
    stack: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'React', 'TypeScript'],
    summary:
      'Students post anonymously inside their own campus. The hard part is keeping identities private and campuses sealed off from each other while the feed stays real-time.',
    built: [
      'A layered Express backend (route, middleware, controller, service, repository) with 105 REST endpoints and a Socket.io real-time layer. Every MongoDB collection, query and index is scoped by campus, and cross-campus reads return 404 instead of 403.',
      'Credentials live in a separate collection that feature code never touches, and a response serializer makes sure raw like, bookmark and vote lists never leave the server. Clients only see counts and per-viewer flags.',
      'Authentication end to end: 15-minute in-memory JWT access tokens, bcrypt-hashed refresh tokens rotated in httpOnly cookies with reuse detection, and HMAC-hashed, rate-limited email OTPs.',
      'A fail-safe moderation pipeline that combines keyword filters with the Gemini API for toxicity scoring, and holds content for review instead of letting it through when the model is slow or down.',
    ],
    metrics: [
      ['105', 'REST endpoints'],
      ['15 min', 'Access-token lifetime'],
      ['404', 'For cross-campus reads, not 403'],
    ],
    links: [
      { label: 'Live site', href: 'https://whispernet-ten.vercel.app/' },
      { label: 'Source', href: 'https://github.com/iamrishit8/whispernet' },
    ],
  },
  {
    slug: 'ricfey',
    no: '02',
    title: 'Ricfey',
    tagline: 'A personalised AI course generator that adapts to how you learn.',
    year: '2026',
    role: 'Design, backend and frontend',
    status: 'In progress',
    stack: ['Bun', 'Fastify', 'TypeScript', 'MongoDB', 'React', 'Razorpay'],
    summary:
      'A learner sets a goal and a deadline, and Ricfey builds a day-by-day course, then rewrites the upcoming days around whatever the quizzes show they are weak at.',
    built: [
      'A provider-agnostic LLM layer with daily call and token caps, schema-validated output, and a second, cheaper model as a review step. I measured the real cost per course-day (about $0.006 to $0.028) and priced credits from it.',
      'An adaptive placement test that uses a staircase difficulty algorithm, and a re-planning engine that rewrites upcoming days around weak topics inside a single MongoDB transaction.',
      'An append-only, double-entry credits ledger on MongoDB transactions with idempotency keys.',
      'Razorpay integration with HMAC-verified checkout and exactly-once webhook handling.',
    ],
    metrics: [
      ['$0.006', 'Lowest measured LLM cost per course-day'],
      ['1', 'Transaction per re-plan'],
      ['2×', 'Entries per credit movement (double-entry)'],
    ],
    links: [{ label: 'Source', href: 'https://github.com/iamrishit8/ricfey' }],
  },
  {
    slug: 'factos',
    no: '03',
    title: 'FactOS',
    tagline: 'Backend services for an industrial IoT platform, at Dalnex.',
    year: '2026',
    role: 'Backend developer intern',
    status: 'Ongoing',
    stack: ['TypeScript', 'Node.js', 'MQTT', 'MongoDB', 'Mongoose', 'MCP'],
    summary:
      'FactOS collects data from factory machines and turns it into production and operational workflows. I work on the services that take that data in and serve it back out.',
    built: [
      'Backend services that ingest and process machine data over MQTT, in TypeScript and Node.js.',
      'HTTP APIs and MongoDB-backed services using Mongoose and the aggregation framework for production and operational workflows.',
      'A custom MCP server that exposes tools to read, create, update and delete data through FactOS internal APIs, so LLM-based clients can work with it.',
    ],
    metrics: [
      ['MQTT', 'Machine data ingestion'],
      ['MCP', 'Server for LLM clients'],
      ['CRUD', 'Tools over internal APIs'],
    ],
    links: [],
  },
  {
    slug: 'smarrtif',
    no: '04',
    title: 'Smarrtif AI',
    tagline: 'Features for a full-stack AI education platform.',
    year: '2026',
    role: 'Web developer intern',
    status: 'Shipped',
    stack: ['React', 'Redux Toolkit', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    summary:
      'An AI education platform with courses, live webinars and assessments. I worked across the React frontend and the Express backend.',
    built: [
      'Features for courses, live webinars and assessments using React and Redux Toolkit.',
      'Feature-sliced React interfaces with Lexical rich-text editing for content workflows.',
      'A modular Express backend with JWT authentication, MongoDB, and Razorpay payments.',
    ],
    metrics: [
      ['3', 'Product areas: courses, webinars, assessments'],
      ['JWT', 'Authentication'],
      ['Razorpay', 'Payments'],
    ],
    links: [],
  },
];

export const experience = [
  {
    when: 'Aug 2026 – Present',
    org: 'Dalnex',
    role: 'Backend Developer Intern',
    stack: ['TypeScript', 'Node.js', 'MQTT', 'MongoDB'],
    points: [
      'Backend services for FactOS, an industrial IoT platform: MQTT machine-data ingestion and processing.',
      'HTTP APIs and MongoDB services with Mongoose and the aggregation framework.',
      'A custom MCP server that lets LLM clients read and write FactOS data through its internal APIs.',
    ],
  },
  {
    when: 'May 2026 – Aug 2026',
    org: 'Smarrtif AI',
    role: 'Web Developer Intern',
    stack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'],
    points: [
      'Courses, live webinars and assessments for an AI education platform, in React and Redux Toolkit.',
      'Feature-sliced interfaces with Lexical rich-text editing.',
      'A modular Express backend with JWT auth, MongoDB and Razorpay payments.',
    ],
  },
  {
    when: 'Graduated May 2026',
    org: 'Amity University, Noida',
    role: 'B.Tech, Information Technology',
    stack: ['7.45 CGPA'],
    points: ['Networking, OOP, computer architecture, DBMS and operating systems.'],
  },
];

export type LawIcon = 'inertia' | 'force' | 'reaction' | 'entropy' | 'relativity' | 'gravity';

export const laws: { label: string; text: string; icon: LawIcon; formula: string }[] = [
  { label: 'Law 01 · Inertia', icon: 'inertia', formula: 'Σ F = 0 ⇒ v = const', text: 'Fail safe, not open. If the moderation model is slow or down, posts wait for review instead of sliding through.' },
  { label: 'Law 02 · Force', icon: 'force', formula: 'F = m · a', text: 'Measure, then price. I measured LLM cost per course-day and set credit prices from the real number.' },
  { label: 'Law 03 · Reaction', icon: 'reaction', formula: 'F₁₂ = −F₂₁', text: 'Every payment event lands exactly once. Idempotency keys and HMAC-verified webhooks see to it.' },
  { label: 'Law 04 · Entropy', icon: 'entropy', formula: 'ΔS ≥ 0', text: 'Layers hold disorder back: route, middleware, controller, service, repository. 105 endpoints, one shape.' },
  { label: 'Law 05 · Relativity', icon: 'relativity', formula: 'Δt′ = γ Δt', text: 'What you can see depends on where you stand. A cross-campus read gets a 404, not a 403.' },
  { label: 'Law 06 · Gravity', icon: 'gravity', formula: 'F = G m₁m₂ / r²', text: 'Money is a ledger, never a number. Append-only, double-entry, inside a transaction.' },
];

export const stats: { value: number; prefix?: string; suffix: string; label: string; decimals?: number }[] = [
  { value: 105, suffix: '', label: 'REST endpoints in WhisperNet' },
  { value: 2, suffix: '', label: 'Backend internships' },
  { value: 0.006, prefix: '$', suffix: '', label: 'LLM cost per course-day, at the low end', decimals: 3 },
  { value: 15, suffix: 'm', label: 'Access-token lifetime' },
];

// Periodic-table style toolkit: [symbol, name, group]
export const elements: [string, string, string][] = [
  ['Cp', 'C++', 'lang'],
  ['Js', 'JavaScript', 'lang'],
  ['Ts', 'TypeScript', 'lang'],
  ['Nd', 'Node.js', 'runtime'],
  ['Bn', 'Bun', 'runtime'],
  ['Ex', 'Express', 'runtime'],
  ['Fy', 'Fastify', 'runtime'],
  ['Re', 'React', 'ui'],
  ['Rx', 'Redux Toolkit', 'ui'],
  ['Mg', 'MongoDB', 'data'],
  ['Mo', 'Mongoose', 'data'],
  ['So', 'Socket.io', 'infra'],
  ['Mq', 'MQTT', 'infra'],
  ['Mc', 'MCP', 'infra'],
  ['Jw', 'JWT', 'infra'],
  ['Zd', 'Zod', 'infra'],
  ['Gt', 'Git', 'infra'],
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
