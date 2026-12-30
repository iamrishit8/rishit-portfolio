import { esc, external, initTheme, logo } from './common';
import { projects } from './content';

// One template for every case study: work/case.html?p=<slug>.
const root = document.querySelector<HTMLElement>('[data-case]')!;
const slug = new URLSearchParams(location.search).get('p');
const index = Math.max(0, projects.findIndex((p) => p.slug === slug));
const p = projects[index];
const next = projects[(index + 1) % projects.length];
document.title = `${p.title}, a case study by Rishit Thakur`;

const figure = (i: number, cls = '') => {
  const s = p.shots[i];
  return `<figure class="${cls}">
    <button type="button" class="frame" data-caption="${esc(s.caption)}">
      <img src="../shots/${p.slug}/${s.file}" alt="${esc(s.caption)}" width="1440" height="900" ${i ? 'loading="lazy"' : ''} />
    </button>
    <figcaption>${esc(s.caption)}</figcaption>
  </figure>`;
};

const block = (title: string, body: string) => `<section class="split block"><h2>${title}</h2><div>${body}</div></section>`;
const list = (items: string[]) => `<ul class="points">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

root.innerHTML = `<article class="wrap">
  <header class="case__head">
    <h1 class="title">${logo(p.logo, '../')}${esc(p.title)}</h1>
    <p class="hero__pitch">${esc(p.tagline)}</p>
    <p class="meta">${esc(p.role)}</p>
    <p class="stack">${p.stack.map(esc).join(', ')}</p>
    ${p.links.length ? `<div class="actions">${p.links.map((l, i) => external(l.href, l.label, i ? 'btn btn--quiet' : 'btn')).join('')}</div>` : ''}
  </header>
  ${figure(0, 'case__cover')}
  ${block('The problem', `<p>${esc(p.problem)}</p>`)}
  ${block('What I built', list(p.built))}
  ${block('One decision', `<h3>${esc(p.decision.title)}</h3><p>${esc(p.decision.body)}</p>`)}
  ${p.results ? block('Results', list(p.results)) : ''}
  ${p.limits ? block('Limits', `<p>${esc(p.limits)}</p>`) : ''}
  <section class="block"><h2>Screens</h2><div class="gallery">${p.shots.map((_, i) => (i ? figure(i) : '')).join('')}</div></section>
  <p class="case__next"><a href="./case.html?p=${next.slug}">Next: ${esc(next.title)}</a></p>
</article>`;

const dialog = document.querySelector<HTMLDialogElement>('.lightbox')!;
root.querySelectorAll<HTMLButtonElement>('button.frame').forEach((b) =>
  b.addEventListener('click', () => {
    const img = dialog.querySelector('img')!;
    img.src = b.querySelector('img')!.src;
    img.alt = b.dataset.caption!;
    dialog.querySelector('p')!.textContent = b.dataset.caption!;
    dialog.showModal();
  }),
);
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

initTheme();
