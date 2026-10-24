import { gsap } from 'gsap';
import './styles/tokens.css';
import './styles/base.css';
import './styles/case.css';
import { projects } from './data/content';

// One template for every case study: work/case.html?p=<slug>.
// Copy is placeholder; replace it per project in src/data/content.ts (or give each project its own page later).
const root = document.querySelector<HTMLElement>('[data-case-root]')!;
const slug = new URLSearchParams(location.search).get('p');
const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
const p = projects[index];
const next = projects[(index + 1) % projects.length];
const embed = document.documentElement.classList.contains('is-embed');
const theme = document.documentElement.dataset.theme;
document.title = `${p.title} · Rishit`;

const para =
  'Placeholder paragraph. Describe the situation in plain words: who had the problem, what it cost them, and what constraints you were working under. Keep it to three or four sentences.';

const block = (n: string, heading: string) => `
  <section class="case__block">
    <p class="mono case__no">${n}</p>
    <div>
      <h2 class="case__h">${heading}</h2>
      <p>${para}</p>
      <p>${para}</p>
    </div>
  </section>`;

root.innerHTML = `
  <section class="case__hero wrap">
    <p class="eyebrow">Mission ${p.no} · ${p.status}</p>
    <h1 class="display case__title">${p.title}</h1>
    <p class="lead">${p.tagline}</p>
    <dl class="case__meta mono">
      <div><dt>Role</dt><dd>${p.role}</dd></div>
      <div><dt>Year</dt><dd>${p.year}</dd></div>
      <div><dt>Stack</dt><dd>${p.stack.join(', ')}</dd></div>
      <div><dt>Status</dt><dd>${p.status}</dd></div>
    </dl>
  </section>
  <div class="wrap"><div class="ph case__cover" data-label="Cover image 16:9"></div></div>
  <div class="wrap case__body">
    ${block('01', 'Context')}
    ${block('02', 'The problem')}
    <div class="case__gallery">
      <div class="ph" data-label="Diagram"></div>
      <div class="ph" data-label="Screenshot"></div>
    </div>
    ${block('03', 'Approach')}
    ${block('04', 'Outcome')}
    <div class="case__numbers">
      <div><p class="case__big">00×</p><p class="mono">Placeholder metric</p></div>
      <div><p class="case__big">00ms</p><p class="mono">Placeholder metric</p></div>
      <div><p class="case__big">00%</p><p class="mono">Placeholder metric</p></div>
    </div>
    ${block('05', 'What I would change')}
  </div>
  <a class="case__next wrap" href="./case.html?p=${next.slug}${embed ? `&embed=1&theme=${theme}` : ''}">
    <span class="mono">Next mission ${next.no}</span>
    <span class="display">${next.title} →</span>
  </a>`;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('.case__hero > *, .case__cover', { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', delay: 0.15 });
}
