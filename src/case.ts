import { gsap } from 'gsap';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/case.css';
import { projects } from './data/content';

// One template for every case study: work/case.html?p=<slug>, filled from src/data/content.ts.
const root = document.querySelector<HTMLElement>('[data-case-root]')!;
const slug = new URLSearchParams(location.search).get('p');
const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
const p = projects[index];
const next = projects[(index + 1) % projects.length];
const embed = document.documentElement.classList.contains('is-embed');
const theme = document.documentElement.dataset.theme;
document.title = `${p.title} · Rishit Thakur`;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const links = p.links.length
  ? `<div class="case__links">${p.links
      .map((l) => `<a class="link-pill" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
      .join('')}</div>`
  : '';

root.innerHTML = `
  <section class="case__hero wrap">
    <p class="eyebrow">Mission ${p.no} · ${esc(p.status)}</p>
    <h1 class="display case__title">${esc(p.title)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    ${links}
    <dl class="case__meta mono">
      <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
      <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
      <div><dt>Stack</dt><dd>${p.stack.map(esc).join(', ')}</dd></div>
      <div><dt>Status</dt><dd>${esc(p.status)}</dd></div>
    </dl>
  </section>
  <div class="wrap">${
    p.image
      ? `<img class="case__cover case__cover--img" src="../${esc(p.image)}" alt="${esc(p.title)} screenshot" width="1440" height="900" decoding="async" />`
      : `<div class="ph ph--art art-${index % 5} case__cover" data-label="${esc(p.title)}"><i class="art__planet"></i><i class="art__ring"></i><i class="art__moon"></i></div>`
  }</div>
  <div class="wrap case__body">
    <section class="case__block">
      <p class="mono case__no">01</p>
      <div>
        <h2 class="case__h">Overview</h2>
        <p>${esc(p.summary)}</p>
        ${p.note ? `<p class="case__note mono">${esc(p.note)}</p>` : ''}
      </div>
    </section>
    <section class="case__block">
      <p class="mono case__no">02</p>
      <div>
        <h2 class="case__h">What I built</h2>
        <ol class="case__list">${p.built.map((b) => `<li>${esc(b)}</li>`).join('')}</ol>
      </div>
    </section>
    ${
      p.screens && p.screens.length > 1
        ? `<section class="case__block case__block--wide">
      <p class="mono case__no">03</p>
      <div>
        <h2 class="case__h">Screens</h2>
        <div class="case__gallery">${p.screens
          .map((s) => `<figure><img src="../${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy" decoding="async" /><figcaption class="mono">${esc(s.caption)}</figcaption></figure>`)
          .join('')}</div>
      </div>
    </section>`
        : ''
    }
    <div class="case__numbers">
      ${p.metrics.map(([v, l]) => `<div><p class="case__big">${esc(v)}</p><p class="mono">${esc(l)}</p></div>`).join('')}
    </div>
  </div>
  <a class="case__next wrap" href="./case.html?p=${next.slug}${embed ? `&embed=1&theme=${theme}` : ''}">
    <span class="mono">Next mission ${next.no}</span>
    <span class="display">${esc(next.title)} →</span>
  </a>`;

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('.case__hero > *, .case__cover', { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.07, ease: 'expo.out', delay: 0.15 });
}
