import { esc, external, logo } from './common';
import { projects, type Project } from './content';

// The case study body, shared by work/case.html and the panel that slides over the homepage.

export const findProject = (slug: string | null | undefined) => projects.find((p) => p.slug === slug);

export const caseTitle = (p: Project) => `${p.title}, a case study by Rishit Thakur`;

const lightbox = () => {
  const existing = document.querySelector<HTMLDialogElement>('.lightbox');
  if (existing) return existing;
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Screenshot');
  dialog.innerHTML = '<img alt="" /><p></p><form method="dialog"><button class="btn btn--small">Close</button></form>';
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  document.body.append(dialog);
  return dialog;
};

/** Fills `el` with the case study. `root` is the absolute URL of the site's top folder. */
export function renderCase(el: HTMLElement, p: Project, root: string) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  const figure = (i: number, cls = '') => {
    const s = p.shots[i];
    return `<figure class="${cls}">
      <button type="button" class="frame" data-caption="${esc(s.caption)}">
        <img src="${root}shots/${p.slug}/${s.file}" alt="${esc(s.caption)}" width="1440" height="900" ${i ? 'loading="lazy"' : ''} />
      </button>
      <figcaption>${esc(s.caption)}</figcaption>
    </figure>`;
  };
  const block = (title: string, body: string) =>
    `<section class="split block"><h2>${title}</h2><div>${body}</div></section>`;
  const list = (items: string[]) => `<ul class="points">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

  el.innerHTML = `<article class="wrap">
    <header class="case__head">
      <h1 class="title" id="case-title" tabindex="-1">${logo(p.logo, root)}${esc(p.title)}</h1>
      <p class="case__pitch">${esc(p.tagline)}</p>
      <p class="meta">${esc(p.role)}</p>
      <p class="stack">${p.stack.map(esc).join(', ')}</p>
      <div class="actions">${p.links.map((l, i) => external(l.href, l.label, i ? 'btn btn--quiet' : 'btn')).join('')}</div>
    </header>
    ${figure(0, 'case__cover')}
    ${block('The problem', `<p>${esc(p.problem)}</p>`)}
    ${block('What I built', list(p.built))}
    ${block('One decision', `<h3>${esc(p.decision.title)}</h3><p>${esc(p.decision.body)}</p>`)}
    ${p.results ? block('Results', list(p.results)) : ''}
    ${p.limits ? block('Limits', `<p>${esc(p.limits)}</p>`) : ''}
    <section class="block"><h2>Screens</h2><div class="gallery">${p.shots.map((_, i) => (i ? figure(i) : '')).join('')}</div></section>
    <p class="case__next"><a href="${root}work/case.html?p=${next.slug}" data-case-link="${next.slug}">Next: ${esc(next.title)}</a></p>
  </article>`;

  el.querySelectorAll<HTMLButtonElement>('button.frame').forEach((b) =>
    b.addEventListener('click', () => {
      const dialog = lightbox();
      const img = dialog.querySelector('img')!;
      img.src = b.querySelector('img')!.src;
      img.alt = b.dataset.caption!;
      dialog.querySelector('p')!.textContent = b.dataset.caption!;
      dialog.showModal();
    }),
  );
}
