import { site, projects, laws, stats, elements, planets, experience } from './data/content';
import { lawIcons } from './ui/icons';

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
          <div class="law__side">
            ${lawIcons[l.icon]}
            <p class="law__label mono">${esc(l.label)}</p>
            <p class="law__formula">${esc(l.formula)}</p>
          </div>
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
          <p class="stat__value">${esc(s.prefix ?? '')}<span data-count="${s.value}" data-decimals="${s.decimals ?? 0}">0</span>${esc(s.suffix)}</p>
          <p class="stat__label mono">${esc(s.label)}</p>
        </div>`,
      )
      .join(''),
  );

  fill(
    '[data-missions]',
    projects
      .map(
        (p, i) => `<a class="mission" href="./work/case.html?p=${p.slug}" data-case="Mission ${p.no} · ${esc(p.title)}">
          ${
            p.image
              ? `<img class="mission__cover" src="./${esc(p.image)}" alt="${esc(p.title)} screenshot" width="1440" height="900" decoding="async" />`
              : `<div class="ph ph--card ph--art art-${i % 5}" data-label="Cover 16:10"><i class="art__planet"></i><i class="art__ring"></i><i class="art__moon"></i></div>`
          }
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

  fill(
    '[data-experience]',
    experience
      .map(
        (e, i) => `<li class="log__item">
          <span class="log__dot" aria-hidden="true"></span>
          <p class="log__when mono">T+${String(i).padStart(2, '0')} · ${esc(e.when)}</p>
          <h3 class="log__org">${esc(e.org)}</h3>
          <p class="log__role">${esc(e.role)}</p>
          <ul class="log__points">${e.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
          <ul class="mission__stack mono">${e.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </li>`,
      )
      .join(''),
  );

  fill(
    '[data-planets]',
    planets
      .map(
        ([name, r, au]) => `<figure class="sp sp--${name.toLowerCase()}" style="--r:${r}">
          <i class="sp__ball"></i>
          <figcaption class="mono"><b>${name}</b><span>${au.toFixed(2)} AU</span></figcaption>
        </figure>`,
      )
      .join(''),
  );

  // Each row holds its word list twice so a -50% translate loops seamlessly.
  document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((row) => {
    const words = row.dataset.marquee!.split('|');
    const run = words.map((w, i) => `<span class="${i % 2 ? 'mq-serif' : 'mq-wide'}">${esc(w)}</span><span class="mq-star">✦</span>`).join('');
    row.innerHTML = `<div class="marquee__inner">${run}${run}</div>`;
  });
}
