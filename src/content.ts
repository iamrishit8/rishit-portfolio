// All site copy lives here. The homepage and the case study pages are built from this file.

export interface Link {
  label: string;
  href: string;
}

export interface Shot {
  file: string;
  caption: string;
}

export interface Project {
  slug: string;
  group: 'work' | 'client' | 'more';
  title: string;
  tagline: string;
  /** The project's own logo in public/logos/, if it has one. */
  logo?: string;
  role: string;
  stack: string[];
  /** Short proof points shown on the homepage. */
  highlights: string[];
  problem: string;
  built: string[];
  decision: { title: string; body: string };
  results?: string[];
  limits?: string;
  links: Link[];
  /** The first shot is the cover. Files live in public/shots/<slug>/. */
  shots: Shot[];
}

export const site = {
  name: 'Rishit Thakur',
  email: 'iamrishit8@gmail.com',
  location: 'Pune, India',
  links: [
    { label: 'GitHub', href: 'https://github.com/iamrishit8' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/iamrishit8/' },
    { label: 'X', href: 'https://x.com/iamrishit8' },
  ],
};

export const projects: Project[] = [
  {
    slug: 'invoiceiq',
    group: 'work',
    title: 'InvoiceIQ',
    tagline: 'Reads GST invoices, checks the arithmetic in code, and answers questions about your spending.',
    role: 'Design, backend and frontend',
    stack: ['Python', 'FastAPI', 'Pydantic', 'PostgreSQL', 'Next.js', 'Vercel AI SDK', 'OpenRouter', 'Docker', 'pytest'],
    highlights: [
      '25 of 30 held-out test invoices fully correct (83.3%), at a median 4.2 s each.',
      'Totals that do not add up go to a person, not back to the model.',
      'Chat picks from three fixed read-only queries. It never writes SQL.',
    ],
    problem:
      'Typing invoices into a system by hand is slow, and a language model that reads them can return a wrong number that looks right. The app needs to extract the fields and also know when not to trust them.',
    built: [
      'Extraction for PDFs, scans and photos that must validate against a Pydantic schema.',
      'A check in Python that subtotal, tax and other charges match the total. Likely duplicates are flagged too.',
      'A streaming chat that answers through tool calls, using a read-only database user.',
      'A log of tokens and latency for every model call, a daily quota, and no model call for a repeated upload.',
      'An evaluation harness that rebuilds every accuracy number from saved replies.',
    ],
    decision: {
      title: 'The model never writes SQL',
      body: 'Text on an uploaded invoice is untrusted input. If the model could write queries, a crafted invoice could try to steer it. It can only choose one of three fixed queries and fill in typed arguments, and the connection it uses cannot write.',
    },
    results: [
      'The arithmetic check caught 2 of 5 wrong invoices and flagged none of the 25 correct ones.',
      'On 10 real pharmacy invoices, 6 were fully correct.',
    ],
    limits:
      'A sum can agree with itself and still be wrong, so passing the check does not prove the values match the paper. The live demo needs no sign-up or access code, but everyone shares 50 free model requests a day. Use public or made-up invoices only, because free model hosts may keep what they receive.',
    links: [
      { label: 'Live demo', href: 'https://invoiceiq-gamma.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/iamrishit8/invoice-iq' },
    ],
    shots: [
      { file: 'review.webp', caption: 'An invoice whose total does not add up, held for review.' },
      { file: 'list.webp', caption: 'Extracted invoices and their status.' },
      { file: 'chat.webp', caption: 'Asking about spending in plain language.' },
    ],
  },
  {
    slug: 'crewloop',
    logo: 'crewloop.svg',
    group: 'work',
    title: 'CrewLoop',
    tagline: 'An npm package that makes AI coding agents prove their work before a task counts as done.',
    role: 'Design and build',
    stack: ['TypeScript', 'Node.js', 'Claude Code hooks', 'Vitest', 'GitHub Actions'],
    highlights: [
      'Hooks block a run from finishing until its checks pass, and retry only what failed.',
      'Over 30 live sessions, model routing cost 43% less than running every agent on Opus.',
      'It cost 1.85 times a plain session with no better pass rate, and the README says so.',
    ],
    problem:
      'A coding agent can report that a task is finished when tests were skipped or never run. Instructions in a prompt are requests. The order of build, test and review has to be enforced by something the agent cannot talk its way past.',
    built: [
      'An installer that adds worker, tester and evaluator agents, a skill and hooks to any project.',
      'A gate that runs your own type-check, lint and tests before testing or scoring can start.',
      'A score calculated by code, with a handover to you after three failed retries.',
      'File ownership rules, backed by a Git diff check that also catches edits made through the shell.',
      'Proof of a fix: a changed test must fail on the starting commit.',
    ],
    decision: {
      title: 'Code decides, not the model',
      body: 'Stage order and the pass mark live in hooks and scripts. A model that decides it is done still cannot skip the tester or raise its own score.',
    },
    results: [
      'Routing cost 43% less than running every agent on Opus, with the same pass rate, measured over 30 live sessions.',
      'Against a plain session it cost 1.85 times as much and passed no more tasks.',
    ],
    limits:
      'Early release, tried on small tasks on macOS. Compared with a plain session it costs more and passed no more tasks, so the reason to use it is the enforced checks.',
    links: [
      { label: 'Live docs', href: 'https://iamrishit8.github.io/crewloop/' },
      { label: 'npm', href: 'https://www.npmjs.com/package/crewloop' },
      { label: 'GitHub', href: 'https://github.com/iamrishit8/crewloop' },
    ],
    shots: [
      { file: 'loop.webp', caption: 'The six stages and the task tiers.' },
      { file: 'top.webp', caption: 'Install and quick start.' },
    ],
  },
  {
    slug: 'whispernet',
    logo: 'whispernet.svg',
    group: 'work',
    title: 'WhisperNet',
    tagline: 'An anonymous social network where each college campus is sealed off from the others.',
    role: 'Design, backend and frontend',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Redis', 'WebRTC', 'Zod', 'Gemini API', 'Docker'],
    highlights: [
      '100+ REST endpoints, with queries scoped by campus.',
      'Emails are stored apart from pseudonyms, so in-app admins never see who is behind an account.',
      '901 backend tests, including a required check that one campus cannot read another.',
    ],
    problem:
      'Students will only post honestly if nobody can trace a post back to them, and a campus community only works if outsiders cannot get in. Both have to hold while the feed, messages and calls stay live.',
    built: [
      'A layered Express backend with Zod validation on request bodies.',
      'Real-time messages and notifications over Socket.io, and voice and video calls over WebRTC.',
      '15-minute access tokens, rotating hashed refresh tokens and rate-limited email codes.',
      'An admin audit log, and logs that redact anything shaped like an email address.',
      'Tiered text moderation: block, hold for a moderator, or publish.',
    ],
    decision: {
      title: 'A self-harm post is held, never blocked',
      body: 'Rejecting a post from someone asking for help would hide them. It is saved for a moderator to review, and the author is shown helpline numbers straight away.',
    },
    results: ['901 tests in 56 suites passed against a real MongoDB on 31 December 2026.'],
    limits: 'Text is moderated. Photos, videos, voice notes and direct messages are not checked yet.',
    links: [
      { label: 'Live site', href: 'https://whispernet-ten.vercel.app' },
      { label: 'GitHub (private)', href: 'https://github.com/iamrishit8/whispernet' },
    ],
    shots: [
      { file: 'feed.webp', caption: 'The campus feed, with sample data.' },
      { file: 'posts.webp', caption: 'Posts from students and a verified club.' },
      { file: 'spaces.webp', caption: 'Smaller spaces inside a campus.' },
      { file: 'explore.webp', caption: 'Finding people by pseudonym.' },
      { file: 'landing.webp', caption: 'Sign in.' },
    ],
  },
  {
    slug: 'amoeba',
    logo: 'amoeba.svg',
    group: 'work',
    title: 'Amoeba',
    tagline: 'Drop in an unfamiliar codebase and explore how it works. The code never leaves your browser.',
    role: 'Design and frontend',
    stack: ['React', 'TypeScript', 'Web Workers', 'Tree-sitter (WASM)', 'IndexedDB', 'Cytoscape.js', 'Playwright'],
    highlights: [
      'Analyses a 10,000-file codebase in about 7 seconds.',
      'Parses 13 languages and detects 14 frameworks and 11 ORM and SQL sources.',
      'No backend. A strict Content-Security-Policy keeps the code on the device.',
    ],
    problem:
      'Joining a project means days of reading files to learn how requests and data move. Tools that explain code usually want you to upload it, which many teams cannot do.',
    built: [
      'A parallel analysis pipeline on Web Workers, using Tree-sitter and the TypeScript Compiler API.',
      'Views for architecture, dependencies, request flows, data models and Git history.',
      'A confidence label and a link to the source line on every inferred fact.',
      'Offline support through a service worker.',
    ],
    decision: {
      title: 'No server at all',
      body: 'Running everything in the browser makes the privacy claim something the browser can enforce. The cost is that parsing has to fit in a tab, which is why the work is split across workers.',
    },
    results: ['Against the TypeScript compiler: 97.7% import precision and 100% recall of files broken by a change.'],
    links: [
      { label: 'Live site', href: 'https://amoeba-ten.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/iamrishit8/amoeba' },
    ],
    shots: [
      { file: 'orientation.webp', caption: 'Summary, size and a map of the codebase.' },
      { file: 'map.webp', caption: 'Folders, files and the imports between them.' },
      { file: 'flows.webp', caption: 'Request paths from route to data.' },
      { file: 'data-dark.webp', caption: 'The data model, in the dark theme.' },
      { file: 'deps.webp', caption: 'Dependencies and import loops.' },
      { file: 'decisions.webp', caption: 'Decisions found in the code and its docs.' },
      { file: 'home.webp', caption: 'Start with a file, folder or ZIP.' },
    ],
  },
  {
    slug: 'frida',
    logo: 'frida.webp',
    group: 'client',
    title: 'FRIDA Health',
    tagline: "Website for a New Delhi think tank working on health policy for women and girls.",
    role: 'Client work, design and development',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion'],
    highlights: ['Research library, parliamentary forum, events and media pages.'],
    problem:
      'One public place for FRIDA’s research, advocacy work and events.',
    built: [
      'A multi-page React site with a page for each area of work.',
      'A research library where a short form is filled in before a report downloads.',
      'Event pages with photo galleries.',
    ],
    decision: {
      title: 'No server of its own',
      body: 'The site is static. Download requests and footer sign-ups go to Google Forms, so there is no backend to host.',
    },
    links: [{ label: 'Visit fridahealth.org', href: 'https://fridahealth.org' }],
    shots: [
      { file: 'forum.webp', caption: 'The Parliamentarians’ Forum page.' },
      { file: 'research.webp', caption: 'Research.' },
      { file: 'events.webp', caption: 'Events.' },
    ],
  },
  {
    slug: 'amulya',
    logo: 'amulya.webp',
    group: 'client',
    title: 'Amulya Builders',
    tagline: 'Website for a construction and interior design company in Gurgaon.',
    role: 'Client work, design and development',
    stack: ['Next.js', 'React', 'TypeScript', 'Framer Motion', 'Nodemailer'],
    highlights: ['Services, process and project galleries, with enquiries sent to the client by email.'],
    problem:
      'Show finished projects and the way the company works, and let visitors send an enquiry.',
    built: [
      'Pages for services, process, about and contact.',
      'Project galleries with images and video.',
      'A contact API route that requires a name and phone number and emails the enquiry to the company.',
    ],
    decision: {
      title: 'Enquiries are emailed, not stored',
      body: 'The site has no database. Each enquiry goes to the company’s inbox, with the visitor’s address set as reply-to.',
    },
    links: [{ label: 'Visit amulyaconstructions.com', href: 'https://amulyaconstructions.com' }],
    shots: [
      { file: 'home.webp', caption: 'Home page.' },
      { file: 'services.webp', caption: 'Services.' },
      { file: 'about.webp', caption: 'About the company.' },
    ],
  },
  {
    slug: 'rdox',
    logo: 'rdox.svg',
    group: 'more',
    title: 'RDox',
    tagline: 'Developer notes explained from first principles: 17 topics across 364 pages.',
    role: 'My documentation site, written with Claude',
    stack: ['JavaScript', 'HTML', 'CSS', 'marked', 'highlight.js', 'Vercel'],
    highlights: ['Diagrams, check-yourself questions, assignments and client-side search.'],
    problem:
      'Interview and reference notes are usually scattered, and often state facts without explaining why they are true.',
    built: [
      'Topics split into parts and pages, from C++ and Python to networking and system design.',
      'A single build script that writes static pages, the sidebar and the search index.',
      'Light and dark themes, with a self-hosted font.',
    ],
    decision: {
      title: 'One script instead of a framework',
      body: 'The site is text and diagrams. A small build script keeps the browser free of runtime dependencies.',
    },
    links: [
      { label: 'Live site', href: 'https://rdox-theta.vercel.app' },
      { label: 'GitHub (private)', href: 'https://github.com/iamrishit8/rdox' },
    ],
    shots: [
      { file: 'home.webp', caption: 'Topics.' },
      { file: 'page.webp', caption: 'The networking guide.' },
    ],
  },
];

export const experience = [
  {
    when: 'Aug 2026 to now',
    org: 'Dalnex',
    role: 'Backend developer intern',
    points: [
      'Backend services and REST APIs for FactOS, a shop-floor platform, including MQTT ingestion of live machine data and MongoDB aggregation pipelines for production reports.',
      'An MCP server exposing 40+ FactOS operations as LLM tools, with OAuth authorization that limits every call to the signed-in user’s own resources.',
      'Aira, a chatbot on that server that lets shop-floor owners query and manage production data in plain language.',
      'Now building internal agent workflows designed around token efficiency.',
    ],
  },
  {
    when: 'May to Aug 2026',
    org: 'Smarrtif AI',
    role: 'Web developer intern',
    points: [
      'React and TypeScript interfaces for courses, live webinars and assessments on an AI education platform.',
      'A modular Express.js backend with JWT authentication, Zod request validation and MongoDB.',
    ],
  },
  {
    when: 'Graduated May 2026',
    org: 'Amity University, Noida',
    role: 'B.Tech, Information Technology',
    points: ['CGPA 7.45.'],
  },
];

export const skills: [string, string][] = [
  ['Languages', 'TypeScript, Python, JavaScript, SQL, C++'],
  ['Backend', 'Node.js, Express, FastAPI, Pydantic, REST APIs, Socket.io, MQTT, OAuth, JWT, Zod'],
  ['AI and LLM', 'MCP, tool calling, agent workflows, structured output, LLM evaluation, streaming (SSE), OpenRouter'],
  ['Databases', 'PostgreSQL, MongoDB, Redis'],
  ['Frontend', 'React, Next.js, Vite, Tailwind CSS'],
  ['DevOps and testing', 'Git, Docker, Docker Compose, GitHub Actions, Vercel, Render, pytest, Jest, Vitest, Playwright'],
  ['Fundamentals', 'Operating systems, DBMS, computer networks, OOP'],
];

/** Copy for the homepage scenes, in page order. Each key matches a section id in index.html. */
export const scenes = {
  launch: {
    pitch: 'Software engineer. I build backend systems and AI agents, and test what happens when they fail.',
    now: 'Backend developer intern at Dalnex in Pune. Open to full-time roles.',
    resume: 'Read my resume',
  },
  hello: {
    title: 'Hello, I’m Rishit',
    paragraphs: [
      'I graduated in IT in 2026 and write software for a living. Outside work I build my own tools and take on client websites.',
      'I like the parts of a system that have to be right: authentication, privacy, arithmetic, and what happens when a model or a dependency fails.',
    ],
  },
  systems: {
    title: 'I build systems',
    lead: 'At Dalnex, the path from a machine on the shop floor to a question in plain language.',
    steps: [
      { name: 'Machine data', body: 'Live readings from machines on the shop floor.' },
      { name: 'MQTT', body: 'Takes the readings in as they arrive.' },
      { name: 'MongoDB', body: 'Stores them. Aggregation pipelines build the production reports.' },
      { name: 'MCP server', body: 'Offers 40+ FactOS operations as LLM tools. OAuth limits each call to the signed-in user’s own resources.' },
      { name: 'Aira', body: 'A chatbot on that server. Shop-floor owners query and manage production data in plain language.' },
    ],
  },
  beliefs: {
    title: 'What I believe',
    first: { before: 'I don’t trust ', struck: 'done', after: 'I trust checks.' },
    lines: ['Code decides, not the model.', 'A sum that adds up is not proof.', 'If it costs more, say so.'],
  },
  pune: {
    title: 'Based in Pune',
    body: 'I moved here after graduating from Amity University, Noida in 2026, to work on factory software at Dalnex.',
  },
  work: { title: 'Selected work' },
  clients: { title: 'Client work', more: 'Also built' },
  log: { title: 'Flight log', experience: 'Experience and education', skills: 'Skills' },
  contact: {
    title: 'Get in touch',
    body: 'Open to full-time roles. Email is the quickest way to reach me.',
    copy: 'Copy email',
    copied: 'Copied',
    copyFailed: 'Select the address to copy',
    resume: 'Resume',
  },
};

/** Names on the position ruler, in page order. Each key matches a section id. */
export const ruler: [keyof typeof scenes, string][] = [
  ['launch', 'Launch'],
  ['hello', 'Hello'],
  ['systems', 'Systems'],
  ['beliefs', 'Beliefs'],
  ['pune', 'Pune'],
  ['work', 'Work'],
  ['clients', 'Clients'],
  ['log', 'Log'],
  ['contact', 'Contact'],
];
