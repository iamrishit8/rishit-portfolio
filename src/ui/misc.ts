import { site } from '../data/content';

export function initCopyEmail() {
  document.querySelectorAll<HTMLElement>('[data-email]').forEach((el) => (el.textContent = site.email));
  const btn = document.querySelector<HTMLButtonElement>('.copy-email');
  const hint = btn?.querySelector<HTMLElement>('.copy-email__hint');
  if (!btn || !hint) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      hint.textContent = 'Copied';
    } catch {
      location.href = `mailto:${site.email}`;
    }
    setTimeout(() => (hint.textContent = 'Copy'), 1800);
  });
}

export function initClock() {
  const clock = document.querySelector<HTMLElement>('[data-clock]');
  const light = document.querySelector<HTMLElement>('[data-light]');
  const year = document.querySelector<HTMLElement>('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const start = performance.now();
  const tick = () => {
    if (clock) clock.textContent = fmt.format(new Date());
    if (light) light.textContent = ((performance.now() - start) / 1000).toFixed(3);
  };
  tick();
  setInterval(tick, 97);
}
