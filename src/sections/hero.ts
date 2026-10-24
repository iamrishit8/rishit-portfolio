import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { setWarp } from '../ui/starfield';

// Intro: the reticle corners open out from the centre like a selection box,
// the name rises in, and the readout switches from "Acquiring" to "Locked".
// Scroll: the hero pins while the name zooms past the camera and the starfield warps.
export function initHero(mm: gsap.MatchMedia) {
  const hero = document.querySelector<HTMLElement>('.hero');
  if (!hero) return;
  const title = hero.querySelector<HTMLElement>('.hero__title')!;
  const reticle = hero.querySelector<HTMLElement>('.reticle')!;
  const lock = hero.querySelector<HTMLElement>('[data-lock]')!;
  const ra = hero.querySelector<HTMLElement>('[data-ra]')!;
  const dec = hero.querySelector<HTMLElement>('[data-dec]')!;

  // Right ascension / declination follow the pointer, as if the telescope were tracking it.
  window.addEventListener('pointermove', (e) => {
    const h = (e.clientX / innerWidth) * 24;
    const d = (0.5 - e.clientY / innerHeight) * 180;
    ra.textContent = `${String(Math.floor(h)).padStart(2, '0')}h ${String(Math.floor((h % 1) * 60)).padStart(2, '0')}m`;
    dec.textContent = `${d >= 0 ? '+' : '−'}${String(Math.abs(Math.round(d))).padStart(2, '0')}°`;
  });

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 899px)' }, (ctx) => {
    const { motion, mobile } = ctx.conditions as { motion: boolean; mobile: boolean };
    if (!motion) {
      lock.textContent = 'Locked';
      return;
    }

    const split = SplitText.create(title, { type: 'chars', mask: 'chars' });
    const corners = reticle.querySelectorAll('.reticle__corner');
    const rw = reticle.offsetWidth / 2;
    const rh = reticle.offsetHeight / 2;

    gsap
      .timeline({ delay: 0.2, defaults: { ease: 'expo.out' } })
      .from(corners, {
        x: (i) => (i % 2 === 0 ? rw : -rw),
        y: (i) => (i < 2 ? rh : -rh),
        autoAlpha: 0,
        duration: 1.3,
        stagger: 0.04,
      })
      .from(split.chars, { yPercent: 110, duration: 1.2, stagger: 0.05 }, 0.35)
      .from('.hero .eyebrow, .hero__sub, .hero__cue, .reticle__label', { autoAlpha: 0, y: 16, duration: 1, stagger: 0.08 }, 0.7)
      .add(() => {
        lock.textContent = 'Locked';
        reticle.classList.add('is-locked');
      }, 1.4);

    gsap
      .timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: mobile ? '+=70%' : '+=100%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setWarp(self.progress),
          onLeave: () => setWarp(0),
        },
      })
      .to(title, { scale: mobile ? 3 : 5, autoAlpha: 0, ease: 'power2.in' }, 0)
      .to(corners, { x: (i) => (i % 2 === 0 ? -innerWidth / 3 : innerWidth / 3), y: (i) => (i < 2 ? -innerHeight / 3 : innerHeight / 3), autoAlpha: 0, ease: 'power2.in' }, 0)
      .to('.hero .eyebrow, .hero__sub, .hero__cue, .reticle__label', { autoAlpha: 0, y: -30, ease: 'none', duration: 0.4 }, 0);

    return () => split.revert();
  });
}
