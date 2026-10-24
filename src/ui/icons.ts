import type { LawIcon } from '../data/content';

// Line diagrams for each law (64×64, stroked, drawn in on scroll via .draw paths).
const svg = (body: string) =>
  `<svg class="law__icon" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

export const lawIcons: Record<LawIcon, string> = {
  inertia: svg(
    `<path class="draw" d="M4 48 H60" stroke="var(--line-strong)"/>
     <circle class="draw" cx="18" cy="38" r="10" stroke="var(--text)"/>
     <path class="draw" d="M32 38 H56 M50 33 L56 38 L50 43" stroke="var(--accent)" stroke-dasharray="3 3"/>`,
  ),
  force: svg(
    `<rect class="draw" x="30" y="22" width="22" height="22" rx="2" stroke="var(--text)"/>
     <path class="draw" d="M6 26 H24 M19 21 L24 26 L19 31" stroke="var(--accent-2)"/>
     <path class="draw" d="M6 40 H24 M19 35 L24 40 L19 45" stroke="var(--accent-2)"/>
     <path class="draw" d="M30 52 H58" stroke="var(--line-strong)"/>`,
  ),
  reaction: svg(
    `<circle class="draw" cx="20" cy="32" r="8" stroke="var(--text)"/>
     <circle class="draw" cx="44" cy="32" r="8" stroke="var(--text)"/>
     <path class="draw" d="M12 32 H2 M7 27 L2 32 L7 37" stroke="var(--accent)"/>
     <path class="draw" d="M52 32 H62 M57 27 L62 32 L57 37" stroke="var(--accent-2)"/>`,
  ),
  entropy: svg(
    `<rect class="draw" x="4" y="14" width="24" height="36" rx="2" stroke="var(--line-strong)"/>
     <rect class="draw" x="36" y="14" width="24" height="36" rx="2" stroke="var(--line-strong)"/>
     <g fill="var(--text)" stroke="none"><circle cx="10" cy="20" r="1.8"/><circle cx="16" cy="20" r="1.8"/><circle cx="22" cy="20" r="1.8"/><circle cx="10" cy="26" r="1.8"/><circle cx="16" cy="26" r="1.8"/><circle cx="22" cy="26" r="1.8"/></g>
     <g fill="var(--accent-3)" stroke="none"><circle cx="41" cy="44" r="1.8"/><circle cx="54" cy="20" r="1.8"/><circle cx="47" cy="31" r="1.8"/><circle cx="56" cy="40" r="1.8"/><circle cx="40" cy="22" r="1.8"/><circle cx="50" cy="46" r="1.8"/></g>`,
  ),
  relativity: svg(
    `<path class="draw" d="M8 8 L56 56 M56 8 L8 56" stroke="var(--text)"/>
     <ellipse class="draw" cx="32" cy="8" rx="24" ry="5" stroke="var(--accent)"/>
     <ellipse class="draw" cx="32" cy="56" rx="24" ry="5" stroke="var(--accent)"/>
     <circle cx="32" cy="32" r="2.5" fill="var(--accent-2)" stroke="none"/>`,
  ),
  gravity: svg(
    `<path class="draw" d="M2 18 C20 18 24 44 32 44 C40 44 44 18 62 18" stroke="var(--line-strong)"/>
     <path class="draw" d="M2 28 C18 28 24 50 32 50 C40 50 46 28 62 28" stroke="var(--line-strong)"/>
     <path class="draw" d="M18 10 C20 30 24 44 26 50 M46 10 C44 30 40 44 38 50 M32 8 V58" stroke="var(--line-strong)"/>
     <circle class="draw" cx="32" cy="38" r="6" stroke="var(--accent-3)"/>`,
  ),
};
