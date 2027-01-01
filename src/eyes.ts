/*
 * The astronaut's eyes, and a little of its head, follow the cursor. Mouse and pen only, and not
 * with prefers-reduced-motion; otherwise it looks straight ahead.
 */
import { calmQuery } from './stage';

export function initEyes() {
  let x = 0;
  let y = 0;
  let queued = false;

  /** Moves an element towards the cursor by at most (mx, my) in drawing units. */
  const lean = (el: SVGGElement, from: Element, mx: number, my: number) => {
    const box = from.getBoundingClientRect();
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height / 2);
    const distance = Math.hypot(dx, dy) || 1;
    const reach = Math.min(distance / 220, 1) / distance;
    el.setAttribute('transform', `translate(${(dx * reach * mx).toFixed(2)} ${(dy * reach * my).toFixed(2)})`);
  };

  const look = () => {
    queued = false;
    document.querySelectorAll<SVGSVGElement>('[data-astronaut]').forEach((figure) => {
      const box = figure.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > innerHeight) return;
      lean(figure.querySelector<SVGGElement>('[data-head]')!, figure, 5, 3.5);
      figure.querySelectorAll('[data-eye]').forEach((eye) => lean(eye.querySelector<SVGGElement>('[data-iris]')!, eye, 7, 4.5));
    });
  };

  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || calmQuery.matches) return;
      x = e.clientX;
      y = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(look);
    },
    { passive: true },
  );
  calmQuery.addEventListener('change', () => {
    if (calmQuery.matches) document.querySelectorAll('[data-head], [data-iris]').forEach((el) => el.removeAttribute('transform'));
  });
}
