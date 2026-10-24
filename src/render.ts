import { site, projects, laws, stats, elements } from './data/content';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const fill = (selector: string, html: string) =>
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.innerHTML = html));

// Data-driven markup. Static structure stays in index.html; lists come from src/data/content.ts.
export function renderContent() {
  fill(
    '[data-links]',
    site.links
      .map((l) => `<a class="link-pill" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
      .join(''),
  );

  fill(
    '[data-laws]',
    laws
      .map(
        (l) => `<article class="law">
          <p class="law__label mono">${esc(l.label)}</p>
          <p class="law__text">${esc(l.text)}</p>
        </article>`,
      )
      .join(''),
  );

  fill(
    '[data-stats]',
    stats
      .map(
        (s) => `<div class="stat">
          <p class="stat__value"><span data-count="${s.value}" data-decimals="${s.decimals ?? 0}">0</span>${esc(s.suffix)}</p>
          <p class="stat__label mono">${esc(s.label)}</p>
        </div>`,
      )
      .join(''),
  );

  fill(
    '[data-missions]',
    projects
      .map(
        (p) => `<a class="mission" href="./work/case.html?p=${p.slug}" data-case="Mission ${p.no} · ${esc(p.title)}">
          <div class="ph ph--card" data-label="Cover 16:10"></div>
          <div class="mission__meta mono"><span>Mission ${p.no}</span><span>${esc(p.year)} · ${esc(p.status)}</span></div>
          <h3 class="mission__title">${esc(p.title)}</h3>
          <p class="mission__tagline">${esc(p.tagline)}</p>
          <ul class="mission__stack mono">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          <span class="mission__cta mono">Open mission →</span>
        </a>`,
      )
      .join('') +
      `<a class="mission mission--more" href="${esc(site.links[0].href)}" target="_blank" rel="noopener">
        <span class="mono">More on GitHub</span><span class="mission__more-arrow">↗</span>
      </a>`,
  );
  fill('[data-mission-total]', String(projects.length).padStart(2, '0'));

  fill(
    '[data-elements]',
    elements
      .map(
        ([sym, name, group], i) => `<div class="element element--${group}" data-hover>
          <span class="element__no mono">${i + 1}</span>
          <span class="element__sym">${esc(sym)}</span>
          <span class="element__name mono">${esc(name)}</span>
        </div>`,
      )
      .join(''),
  );

  fill('[data-coords]', esc(site.coords));
}
