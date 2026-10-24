import { gsap } from 'gsap';

// A trailing ring on fine pointers only. The native cursor stays visible,
// so nothing about clicking or text selection changes.
export function initCursor() {
  const el = document.querySelector<HTMLElement>('.cursor');
  if (!el || !matchMedia('(pointer: fine)').matches) return;

  const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
  const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

  window.addEventListener('pointermove', (e) => {
    el.classList.add('is-visible');
    x(e.clientX);
    y(e.clientY);
    const hit = (e.target as HTMLElement).closest('a, button, [data-hover]');
    el.classList.toggle('is-hover', !!hit);
  });
  document.addEventListener('pointerleave', () => el.classList.remove('is-visible'));
}
