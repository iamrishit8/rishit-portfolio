/*
 * The position ruler along the bottom of the stage. Each name is a plain #section link, and the
 * marker slides between them to show how far through the scenes the reader is.
 */
import { esc } from './common';
import { ruler } from './content';

/** `top` gives the scroll position that shows the start of a scene. */
export function initRuler(top: (el: HTMLElement) => number) {
  const nav = document.createElement('nav');
  nav.className = 'ruler';
  nav.setAttribute('aria-label', 'Sections');
  nav.innerHTML = `<ol>${ruler.map(([id, name]) => `<li><a href="#${id}">${esc(name)}</a></li>`).join('')}</ol>
    <span class="ruler__mark" aria-hidden="true"></span>`;
  document.body.append(nav);

  const links = [...nav.querySelectorAll('a')];
  const mark = nav.querySelector<HTMLElement>('.ruler__mark')!;
  const sections = ruler.map(([id]) => document.getElementById(id)!);
  let current = -1;
  let queued = false;

  const update = () => {
    queued = false;
    if (!nav.getClientRects().length) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    // A scene near the end may not be able to reach the top of the window.
    const starts = sections.map((s) => Math.min(top(s), max));
    let i = 0;
    while (i < starts.length - 1 && scrollY >= starts[i + 1] - 4) i++;
    const span = i < starts.length - 1 ? starts[i + 1] - starts[i] : 0;
    const part = span > 0 ? Math.min(Math.max((scrollY - starts[i]) / span, 0), 1) : 0;
    const position = (i + part + 0.5) / starts.length;
    mark.style.left = `${Math.min(position, 1 - 0.5 / starts.length) * 100}%`;
    if (i === current) return;
    links[current]?.removeAttribute('aria-current');
    links[i].setAttribute('aria-current', 'location');
    current = i;
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  // Scene heights change when the scroll effects are built or fonts and images arrive.
  new ResizeObserver(queue).observe(document.body);
  queue();
}
