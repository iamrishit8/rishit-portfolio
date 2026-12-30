import { esc, external, initTheme, scrollToHash } from './common';
import { experience, projects, site, skills, type Project } from './content';

const fill = (selector: string, html: string) =>
  document.querySelectorAll<HTMLElement>(selector).forEach((el) => (el.innerHTML = html));

const caseHref = (p: Project) => `./work/case.html?p=${p.slug}`;

const shot = (p: Project) => `<a class="frame" href="${caseHref(p)}" tabindex="-1" aria-hidden="true">
  <img src="./shots/${p.slug}/${p.shots[0].file}" alt="" width="1440" height="900" loading="lazy" />
</a>`;

const links = (p: Project) => `<p class="textlinks">
  <a href="${caseHref(p)}">Case study<span class="sr"> for ${esc(p.title)}</span></a>
  ${p.links.map((l) => external(l.href, l.label)).join('')}
</p>`;

const of = (group: Project['group']) => projects.filter((p) => p.group === group);

fill('[data-links]', site.links.map((l) => external(l.href, l.label)).join(''));

fill(
  '[data-work]',
  of('work')
    .map(
      (p) => `<article class="feature">
        ${shot(p)}
        <div>
          <h3><a href="${caseHref(p)}">${esc(p.title)}</a></h3>
          <p class="tagline">${esc(p.tagline)}</p>
          <ul class="points">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          <p class="stack">${p.stack.slice(0, 6).map(esc).join(', ')}</p>
          ${links(p)}
        </div>
      </article>`,
    )
    .join(''),
);

fill(
  '[data-clients]',
  of('client')
    .map(
      (p) => `<article>
        ${shot(p)}
        <h3><a href="${caseHref(p)}">${esc(p.title)}</a></h3>
        <p class="tagline">${esc(p.tagline)}</p>
        ${links(p)}
      </article>`,
    )
    .join(''),
);

fill(
  '[data-more]',
  of('more')
    .map(
      (p) => `<article class="also">
        <h3><a href="${caseHref(p)}">${esc(p.title)}</a></h3>
        <p class="tagline">Also built. ${esc(p.tagline)}</p>
        ${links(p)}
      </article>`,
    )
    .join(''),
);

fill(
  '[data-experience]',
  experience
    .map(
      (e) => `<li>
        <h3>${esc(e.org)}</h3>
        <p class="meta">${esc(e.role)}<span>${esc(e.when)}</span></p>
        <ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </li>`,
    )
    .join(''),
);

fill('[data-skills]', skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''));

const email = document.querySelector<HTMLAnchorElement>('[data-email]')!;
email.textContent = site.email;
email.href = `mailto:${site.email}`;

const copy = document.querySelector<HTMLButtonElement>('[data-copy]')!;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(site.email);
    copy.textContent = 'Copied';
  } catch {
    copy.textContent = 'Select the address to copy';
  }
  setTimeout(() => (copy.textContent = 'Copy email'), 2500);
});

initTheme();
scrollToHash();
