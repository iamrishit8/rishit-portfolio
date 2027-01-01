import { astronaut } from './astronaut';
import { initCasePanel } from './casePanel';
import { esc, external, logo } from './common';
import { initEyes } from './eyes';
import { rocket, skyline } from './pune';
import { initRuler } from './ruler';
import { satellite } from './satellite';
import { initScroll, sceneTop } from './scroll';
import { initStage, restOffscreen } from './stage';
import { experience, projects, scenes, site, skills, type Project } from './content';

// Absolute, so links and images still resolve while a case study has changed the address bar.
const root = new URL('./', location.href).href;

// The same for the tab icon and the header's resume link, which index.html writes relative.
document.querySelectorAll<HTMLLinkElement | HTMLAnchorElement>('link[rel="icon"], .nav a.btn').forEach((el) => (el.href = el.href));

const fill = (scene: keyof typeof scenes, html: string) =>
  (document.querySelector<HTMLElement>(`[data-slot="${scene}"]`)!.innerHTML = html);

const heading = (scene: keyof typeof scenes, text: string, cls = '') =>
  `<h2 class="${cls}" id="${scene}-h">${esc(text)}</h2>`;

const caseHref = (p: Project) => `${root}work/case.html?p=${p.slug}`;
const of = (group: Project['group']) => projects.filter((p) => p.group === group);

const shot = (p: Project) => `<a class="frame" href="${caseHref(p)}" data-case-link="${p.slug}" tabindex="-1" aria-hidden="true">
  <img src="${root}shots/${p.slug}/${p.shots[0].file}" alt="" width="1440" height="900" loading="lazy" />
</a>`;

const title = (p: Project) =>
  `<h3 class="title">${logo(p.logo, root)}<a href="${caseHref(p)}" data-case-link="${p.slug}">${esc(p.title)}</a></h3>`;

const links = (p: Project) => `<p class="textlinks">
  <a href="${caseHref(p)}" data-case-link="${p.slug}">Case study<span class="sr"> for ${esc(p.title)}</span></a>
  ${p.links.map((l) => external(l.href, l.label)).join('')}
</p>`;

const card = (p: Project) => `<article>
  ${shot(p)}
  ${title(p)}
  <p class="tagline">${esc(p.tagline)}</p>
  ${links(p)}
</article>`;

const profiles = site.links.map((l) => external(l.href, l.label)).join('');
const resume = (label: string) =>
  `<a class="btn" href="${root}resume.pdf" target="_blank" rel="noopener">${esc(label)}</a>`;

const { launch, hello, systems, beliefs, pune, work, clients, log, contact } = scenes;

fill(
  'launch',
  `<h1 id="launch-h">${site.name.split(' ').map(esc).join(' <br />')}</h1>
  <p class="launch__pitch">${esc(launch.pitch)}</p>
  <p class="launch__now">${esc(launch.now)}</p>
  <div class="actions">${resume(launch.resume)}<span class="textlinks">${profiles}</span></div>`,
);

fill(
  'hello',
  `<img class="porthole" src="${root}portrait.jpg" alt="${esc(site.name)}" width="900" height="1200" loading="lazy" />
  <div>
    ${heading('hello', hello.title, 'big')}
    ${hello.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
  </div>`,
);

fill(
  'systems',
  `${heading('systems', systems.title, 'big')}
  <p class="lead">${esc(systems.lead)}</p>
  ${satellite}
  <ol class="pipe">${systems.steps
    .map((s) => `<li data-step><h3>${esc(s.name)}</h3><p>${esc(s.body)}</p></li>`)
    .join('')}</ol>`,
);

const { before, struck, after } = beliefs.first;
fill(
  'beliefs',
  `${heading('beliefs', beliefs.title, 'kicker')}
  <p class="creed creed--first" data-line>${esc(before)}<s>${esc(struck)}</s>. <span>${esc(after)}</span></p>
  ${beliefs.lines.map((l) => `<p class="creed" data-line>${esc(l)}</p>`).join('')}`,
);

fill(
  'pune',
  `${heading('pune', pune.title, 'huge')}
  <p class="lead">${esc(pune.body)}</p>
  ${skyline}
  <p class="place">${esc(site.location)}</p>`,
);

fill(
  'work',
  `${heading('work', work.title, 'big')}
  <div class="features" data-track>${of('work')
    .map(
      (p) => `<article class="feature">
        ${shot(p)}
        <div>
          ${title(p)}
          <p class="tagline">${esc(p.tagline)}</p>
          <ul class="points">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
          <p class="stack">${p.stack.slice(0, 6).map(esc).join(', ')}</p>
          ${links(p)}
        </div>
      </article>`,
    )
    .join('')}</div>`,
);

fill(
  'clients',
  `${heading('clients', clients.title, 'big')}
  <div class="pair">${of('client').map(card).join('')}</div>
  <h2 class="also">${esc(clients.more)}</h2>
  <div class="pair">${of('more').map(card).join('')}</div>`,
);

fill(
  'log',
  `${heading('log', log.title, 'big')}
  <div class="split">
    <h3>${esc(log.experience)}</h3>
    <ol class="timeline">${experience
      .map(
        (e) => `<li>
          <h4>${esc(e.org)}</h4>
          <p class="meta">${esc(e.role)}<span>${esc(e.when)}</span></p>
          <ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </li>`,
      )
      .join('')}</ol>
  </div>
  <div class="split">
    <h3>${esc(log.skills)}</h3>
    <dl class="skills">${skills.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>`,
);

fill(
  'contact',
  `<div class="contact__art" data-art="contact">${astronaut('contact')}</div>
  <div class="contact__text">
  ${heading('contact', contact.title, 'huge')}
  <p class="lead">${esc(contact.body)}</p>
  <p class="email"><a href="mailto:${site.email}">${esc(site.email)}</a></p>
  <p><button type="button" class="btn btn--quiet" data-copy aria-live="polite">${esc(contact.copy)}</button></p>
  <div class="actions">${resume(contact.resume)}<span class="textlinks">${profiles}</span></div>
  </div>`,
);

document.querySelector<HTMLElement>('[data-art="launch"]')!.innerHTML = astronaut('launch');

document.getElementById('pune')!.insertAdjacentHTML('afterbegin', rocket);

const copy = document.querySelector<HTMLButtonElement>('[data-copy]')!;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(site.email);
    copy.textContent = contact.copied;
  } catch {
    copy.textContent = contact.copyFailed;
  }
  setTimeout(() => (copy.textContent = contact.copy), 2500);
});

initStage();
initCasePanel(root);
initRuler(sceneTop);
initScroll();
initEyes();
restOffscreen('[data-astronaut], .rocket');
