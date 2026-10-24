import { gsap } from 'gsap';
import { lockScroll } from '../scroll';
import { currentTheme } from './theme';

// Slide-up case study viewer. Cards are real links to work/case.html, so the
// page works without JS; with JS the same page opens in an overlay iframe.
export function initViewer() {
  const root = document.querySelector<HTMLElement>('.viewer');
  if (!root) return;
  const panel = root.querySelector<HTMLElement>('.viewer__panel')!;
  const backdrop = root.querySelector<HTMLElement>('.viewer__backdrop')!;
  const frame = root.querySelector<HTMLIFrameElement>('iframe')!;
  const title = root.querySelector<HTMLElement>('[data-viewer-title]')!;
  const openLink = root.querySelector<HTMLAnchorElement>('[data-viewer-open]')!;
  let isOpen = false;
  let lastFocus: HTMLElement | null = null;

  gsap.set(panel, { yPercent: 100 });
  gsap.set(backdrop, { autoAlpha: 0 });

  const open = (href: string, label: string) => {
    if (isOpen) return;
    isOpen = true;
    lastFocus = document.activeElement as HTMLElement;
    const url = new URL(href, location.href);
    url.searchParams.set('embed', '1');
    url.searchParams.set('theme', currentTheme());
    frame.src = url.toString();
    openLink.href = href;
    title.textContent = label;
    root.setAttribute('aria-hidden', 'false');
    root.classList.add('is-open');
    lockScroll(true);
    gsap.to(backdrop, { autoAlpha: 1, duration: 0.4 });
    gsap.to(panel, { yPercent: 0, duration: 0.9, ease: 'expo.out' });
    root.querySelector<HTMLButtonElement>('button[data-close]')?.focus();
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    gsap.to(backdrop, { autoAlpha: 0, duration: 0.4 });
    gsap.to(panel, {
      yPercent: 100,
      duration: 0.6,
      ease: 'expo.in',
      onComplete: () => {
        root.classList.remove('is-open');
        root.setAttribute('aria-hidden', 'true');
        frame.src = 'about:blank';
        lockScroll(false);
        lastFocus?.focus();
      },
    });
  };

  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-case]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open(a.getAttribute('href')!, a.dataset.case ?? 'Mission');
  });
  root.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
  window.addEventListener('keydown', (e) => e.key === 'Escape' && close());

  // Keep an open case study in the same theme as the page behind it.
  window.addEventListener('themechange', () => {
    const doc = frame.contentDocument;
    if (isOpen && doc) doc.documentElement.dataset.theme = currentTheme();
  });
}
