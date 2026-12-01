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
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'Gemini API'],
    summary:
      'Students post anonymously inside their own campus. The hard part is keeping identities private and campuses sealed off from each other while the feed stays real-time.',
    built: [
      'A layered Express backend with 100+ REST endpoints and Zod request validation. MongoDB queries and indexes are scoped by campus, so each college\'s data stays isolated.',
      'Real-time DMs and notifications over Socket.io, scaling across server instances with a Redis adapter.',
      'Authentication end to end: 15-minute JWT access tokens, bcrypt-hashed refresh tokens rotated atomically in httpOnly cookies, and HMAC-hashed, rate-limited email OTPs.',
      'User identities live in a separate collection, so a pseudonym cannot be linked back to an email, even by admins.',
      'A Gemini-based moderation pipeline that fails safe: when the model is down, content is held for review instead of going out.',
    ],
    metrics: [
      ['100+', 'REST endpoints'],
      ['15 min', 'Access-token lifetime'],
      ['0', 'Ways to link a pseudonym to an email'],
    ],
    links: [
      { label: 'Live site', href: 'https://whispernet-ten.vercel.app/' },
      { label: 'Source', href: 'https://github.com/iamrishit8/whispernet' },
    ],
  },
  {
    slug: 'amoeba',
    no: '02',
    title: 'Amoeba',
    tagline: 'An in-browser codebase explainer. No backend, no uploads.',
    year: '2026',
    role: 'Design and frontend',
    status: 'Live',
    stack: ['React', 'TypeScript', 'Vite', 'Web Workers', 'Tree-sitter (WASM)', 'IndexedDB', 'Cytoscape.js'],
    summary:
      'Drop in a codebase and Amoeba turns it into interactive views of its architecture, dependencies, request flows and data models. Everything runs in the browser, so the code never leaves the device.',
    built: [
      'A static web app that turns an uploaded codebase into interactive views of architecture, dependencies, request flows and data models, with no backend.',
      'A parallel analysis pipeline on Web Workers using Tree-sitter (13 languages) and the TypeScript Compiler API. It analyses a 10,000-file codebase in about 7 seconds.',
      'Detection of 14 frameworks, and data models reconstructed from 11 ORM and SQL sources. Every inference links to its source line with a confidence label.',
      'Code stays fully on-device, enforced by a strict Content-Security-Policy. Git history is analysed in the browser with isomorphic-git.',
    ],
    metrics: [
      ['~7 s', '10,000 files analysed'],
      ['13', 'Languages parsed'],
      ['0', 'Bytes of code leave the device'],
    ],
    links: [{ label: 'Live site', href: 'https://amoeba-ten.vercel.app/' }],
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
    stack: ['TypeScript', 'Node.js', 'MQTT', 'MongoDB'],
    points: [
      'Backend services and APIs in TypeScript and Node.js for FactOS, an Industrial IoT platform used in factory automation, including MQTT ingestion of live machine data.',
      'MongoDB-backed services with Mongoose and multi-stage aggregation pipelines for production and operational reporting.',
      'A custom MCP server that lets LLM clients read and write FactOS data through its internal APIs.',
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
  { label: 'WhisperNet · Auth', icon: 'force', formula: 'JWT · bcrypt · HMAC', text: '15-minute access tokens, refresh tokens rotated atomically in httpOnly cookies, and email OTPs that are hashed and rate-limited.' },
  { label: 'WhisperNet · Privacy', icon: 'relativity', formula: 'Separate identity store', text: 'Identities live in their own collection, so a pseudonym cannot be linked back to an email, even by an admin.' },
  { label: 'WhisperNet · Real-time', icon: 'reaction', formula: 'Socket.io · Redis adapter', text: 'DMs and notifications keep working when the app scales across server instances, through a Redis adapter.' },
  { label: 'Amoeba · Speed', icon: 'entropy', formula: 'Web Workers · Tree-sitter', text: 'Analysis runs in parallel on Web Workers: 10,000 files across 13 languages in about 7 seconds.' },
  { label: 'Amoeba · Trust', icon: 'gravity', formula: 'Strict CSP · on-device', text: 'Code never leaves the browser, enforced by a strict Content-Security-Policy. Every inference links to its source line.' },
];

export const stats: { value: number; prefix?: string; suffix: string; label: string; decimals?: number }[] = [
  { value: 100, suffix: '+', label: 'REST endpoints in WhisperNet' },
  { value: 2, suffix: '', label: 'Backend internships' },
  { value: 7, prefix: '~', suffix: 's', label: 'To analyse 10,000 files in Amoeba' },
  { value: 15, suffix: 'm', label: 'Access-token lifetime' },
];

// Periodic-table style toolkit: [symbol, name, group]
export const elements: [string, string, string][] = [
  ['Cp', 'C++', 'lang'],
  ['Js', 'JavaScript', 'lang'],
  ['Ts', 'TypeScript', 'lang'],
  ['Nd', 'Node.js', 'runtime'],
  ['Ex', 'Express', 'runtime'],
  ['Fy', 'Fastify', 'runtime'],
  ['Re', 'React', 'ui'],
  ['Mg', 'MongoDB', 'data'],
  ['Mo', 'Mongoose', 'data'],
  ['Sq', 'SQL', 'data'],
  ['Rd', 'Redis', 'data'],
  ['So', 'Socket.io', 'infra'],
  ['Mq', 'MQTT', 'infra'],
  ['Mc', 'MCP', 'infra'],
  ['Jw', 'JWT', 'infra'],
  ['Zd', 'Zod', 'infra'],
  ['Gt', 'Git', 'infra'],
  ['Dk', 'Docker', 'infra'],
  ['Nr', 'Node-RED', 'infra'],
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
