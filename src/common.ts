import '@fontsource-variable/ibm-plex-sans';
import '@fontsource-variable/martian-mono';
import './style.css';

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const external = (href: string, label: string, cls = '') =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;

export const logo = (file: string | undefined, root: string) =>
  file ? `<img class="logo" src="${root}logos/${file}" alt="" width="40" height="40" />` : '';

export function initTheme() {
  document.querySelector('.theme')!.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private windows can refuse storage. The theme still changes for this visit.
    }
  });
}

/** The page is filled by script, so a #section link has to be applied after rendering. */
export function scrollToHash() {
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}
