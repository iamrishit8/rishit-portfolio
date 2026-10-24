import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from '../scroll';

const ORBIT_KM = 408; // ISS altitude: the bottom of the page is "in orbit"

// Fixed altitude ruler. Each section gets a label placed at the point in the
// document where it starts (read after ScrollTrigger refresh, so pin spacing counts),
// and a marker follows overall page progress.
export function initRuler() {
  const root = document.querySelector<HTMLElement>('.ruler');
  if (!root) return;
  const labels = root.querySelector<HTMLOListElement>('.ruler__labels')!;
  const marker = root.querySelector<HTMLElement>('.ruler__marker')!;
  const alt = root.querySelector<HTMLElement>('[data-alt]')!;
  const sections = gsap.utils.toArray<HTMLElement>('[data-section]');

  const items = sections.map((section) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = section.dataset.section ?? '';
    btn.addEventListener('click', () => scrollToTarget(section));
    li.append(btn);
    labels.append(li);

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onToggle: (self) => li.classList.toggle('is-active', self.isActive),
    });
    return { li, section, st };
  });

  const place = () => {
    const max = ScrollTrigger.maxScroll(window) || 1;
    for (const { li, section } of items) {
      const top = Math.min(section.getBoundingClientRect().top + window.scrollY, max);
      li.style.top = `${(top / max) * 100}%`;
    }
  };
  ScrollTrigger.addEventListener('refresh', place);

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      marker.style.top = `${self.progress * 100}%`;
      alt.textContent = String(Math.round(self.progress * ORBIT_KM)).padStart(3, '0');
    },
  });
}
