import { gsap } from 'gsap';

// Pinned "I build systems": orbit rings draw in, bodies take their places,
// and the statements step through as the section's progress crosses equal parts.
export function initSystems(mm: gsap.MatchMedia) {
  const section = document.querySelector<HTMLElement>('.systems');
  if (!section) return;
  const steps = section.querySelectorAll<HTMLElement>('.systems__steps li');
  const setStep = (n: number) => steps.forEach((li, i) => li.classList.toggle('is-active', i <= n));

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const rings = section.querySelectorAll<SVGCircleElement>('.orrery__ring');
    rings.forEach((r) => {
      const len = 2 * Math.PI * r.r.baseVal.value;
      gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
    });
    setStep(0);

    gsap
      .timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=220%',
          pin: '.systems__pin',
          scrub: 0.8,
          onUpdate: (self) => setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        },
      })
      .from('.orrery__core', { scale: 0, transformOrigin: '50% 50%', duration: 0.4, ease: 'back.out(2)' })
      .to(rings, { strokeDashoffset: 0, duration: 1, stagger: 0.35, ease: 'none' }, 0.2)
      .from('.orrery__body', { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%', stagger: 0.3, duration: 0.4 }, 0.5)
      .to('.orrery', { rotate: 40, duration: 2, ease: 'none' }, 0);
  });
}
