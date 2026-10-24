import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import { initScroll, scrollToTarget } from './scroll';
import { renderContent } from './render';
import { initThemeToggle } from './ui/theme';
import { initStarfield } from './ui/starfield';
import { initCursor } from './ui/cursor';
import { initRuler } from './ui/ruler';
import { initViewer } from './ui/viewer';
import { initCopyEmail, initClock, initMoonPhases } from './ui/misc';
import { initHero } from './sections/hero';
import { initSystems } from './sections/systems';
import { initLaws } from './sections/laws';
import { initMissions } from './sections/missions';
import { initTrajectory } from './sections/trajectory';
import { initReveals } from './sections/reveals';
import { initMarquee } from './sections/marquee';
import { initScale } from './sections/scale';

gsap.registerPlugin(ScrollTrigger, SplitText);

renderContent();
initScroll();
initThemeToggle();
initStarfield(document.querySelector<HTMLCanvasElement>('.starfield')!);
initCursor();
initViewer();
initCopyEmail();
initClock();
initMoonPhases();

document.querySelectorAll<HTMLAnchorElement>('a[data-scroll-to]').forEach((a) =>
  a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToTarget(a.getAttribute('href')!);
  }),
);

// Wait for fonts before measuring: SplitText and pin spacing depend on final text metrics.
document.fonts.ready.then(() => {
  const mm = gsap.matchMedia();
  // Order matters: pinned sections must be created top to bottom so later
  // triggers account for the pin spacing added above them.
  initHero(mm);
  initMarquee(mm);
  initSystems(mm);
  initLaws(mm);
  initScale(mm);
  initMissions(mm);
  initTrajectory(mm);
  initReveals(mm);
  initRuler();
  ScrollTrigger.refresh();
  document.documentElement.classList.add('is-ready');
});
