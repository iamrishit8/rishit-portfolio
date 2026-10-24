import { gsap } from 'gsap';
import { scrollVelocity } from '../scroll';

// Two bands of words drifting in opposite directions. Scrolling speeds them up
// and scrolling back up reverses them, so the band feels attached to the page.
export function initMarquee(mm: gsap.MatchMedia) {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const tweens = gsap.utils.toArray<HTMLElement>('.marquee__row').map((row) => {
      const inner = row.querySelector('.marquee__inner')!;
      const rev = row.classList.contains('marquee__row--rev');
      return gsap.fromTo(inner, { xPercent: rev ? -50 : 0 }, { xPercent: rev ? 0 : -50, duration: 38, ease: 'none', repeat: -1 });
    });

    let scale = 1;
    const tick = () => {
      const v = scrollVelocity();
      const target = (v < -0.5 ? -1 : 1) * (1 + Math.min(Math.abs(v) * 0.35, 8));
      scale += (target - scale) * 0.08;
      tweens.forEach((t) => t.timeScale(scale));
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  });
}
