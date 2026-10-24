// All placeholder copy lives here so real content can be swapped in without touching layout code.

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
}

export const site = {
  name: 'Rishit',
  fullName: 'Rishit Placeholder',
  role: 'Backend Engineer',
  email: 'hello@example.com',
  location: 'India',
  coords: '20.59° N, 78.96° E',
  links: [
    { label: 'GitHub', href: 'https://github.com/iamrishit8' },
    { label: 'LinkedIn', href: '#' },
    { label: 'Resume', href: '#' },
  ],
};

export const projects: Project[] = [
  {
    slug: 'project-one',
    no: '01',
    title: 'Project One',
    tagline: 'One line on what this project does and who it is for.',
    year: '2026',
    role: 'Backend lead',
    status: 'Shipped',
    stack: ['TypeScript', 'Node', 'MongoDB'],
    summary: 'Placeholder summary. Two sentences on the problem, and one on the result you can measure.',
  },
  {
    slug: 'project-two',
    no: '02',
    title: 'Project Two',
    tagline: 'One line on what this project does and who it is for.',
    year: '2026',
    role: 'Full stack',
    status: 'Live',
    stack: ['React', 'Express', 'Socket.io'],
    summary: 'Placeholder summary. Two sentences on the problem, and one on the result you can measure.',
  },
  {
    slug: 'project-three',
    no: '03',
    title: 'Project Three',
    tagline: 'One line on what this project does and who it is for.',
    year: '2025',
    role: 'Backend',
    status: 'Shipped',
    stack: ['MQTT', 'Node', 'Redis'],
    summary: 'Placeholder summary. Two sentences on the problem, and one on the result you can measure.',
  },
  {
    slug: 'project-four',
    no: '04',
    title: 'Project Four',
    tagline: 'One line on what this project does and who it is for.',
    year: '2025',
    role: 'Solo',
    status: 'Prototype',
    stack: ['Python', 'Postgres', 'Docker'],
    summary: 'Placeholder summary. Two sentences on the problem, and one on the result you can measure.',
  },
  {
    slug: 'project-five',
    no: '05',
    title: 'Project Five',
    tagline: 'One line on what this project does and who it is for.',
    year: '2024',
    role: 'Solo',
    status: 'Archived',
    stack: ['C++', 'Algorithms'],
    summary: 'Placeholder summary. Two sentences on the problem, and one on the result you can measure.',
  },
];

export type LawIcon = 'inertia' | 'force' | 'reaction' | 'entropy' | 'relativity' | 'gravity';

export const laws: { label: string; text: string; icon: LawIcon; formula: string }[] = [
  { label: 'Law 01 · Inertia', icon: 'inertia', formula: 'Σ F = 0 ⇒ v = const', text: 'A system at rest stays at rest. I build the thing that gets it moving.' },
  { label: 'Law 02 · Force', icon: 'force', formula: 'F = m · a', text: 'Load is just force over time. I design for the spike, not the average.' },
  { label: 'Law 03 · Reaction', icon: 'reaction', formula: 'F₁₂ = −F₂₁', text: 'Every request has an equal and opposite response. Mine come back fast.' },
  { label: 'Law 04 · Entropy', icon: 'entropy', formula: 'ΔS ≥ 0', text: 'Code drifts toward disorder. Tests, types and small diffs push back.' },
  { label: 'Law 05 · Relativity', icon: 'relativity', formula: 'Δt′ = γ Δt', text: 'Latency depends on where you stand. I measure it from the user.' },
  { label: 'Law 06 · Gravity', icon: 'gravity', formula: 'F = G m₁m₂ / r²', text: 'Good systems pull people in. Placeholder statement number six.' },
];

export const stats = [
  { value: 12, suffix: '+', label: 'Placeholder projects shipped' },
  { value: 99.9, suffix: '%', label: 'Placeholder uptime', decimals: 1 },
  { value: 40, suffix: 'ms', label: 'Placeholder p95 latency' },
  { value: 3, suffix: '', label: 'Placeholder languages daily' },
];

// Periodic-table style toolkit: [symbol, name, group]
export const elements: [string, string, string][] = [
  ['Ts', 'TypeScript', 'lang'],
  ['Js', 'JavaScript', 'lang'],
  ['Py', 'Python', 'lang'],
  ['C+', 'C++', 'lang'],
  ['Nd', 'Node.js', 'runtime'],
  ['Ex', 'Express', 'runtime'],
  ['Re', 'React', 'ui'],
  ['Mg', 'MongoDB', 'data'],
  ['Pg', 'Postgres', 'data'],
  ['Rd', 'Redis', 'data'],
  ['Mq', 'MQTT', 'infra'],
  ['Dk', 'Docker', 'infra'],
  ['Gt', 'Git', 'infra'],
  ['Ln', 'Linux', 'infra'],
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
