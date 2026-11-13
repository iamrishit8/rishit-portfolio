import { gsap } from 'gsap';

// One-shot fade-up for plain content, plus the element grid stagger.
export function initReveals(mm: gsap.MatchMedia) {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.utils.toArray<HTMLElement>('.reveal, .ph--portrait, .log__item').forEach((el) => {
      gsap.from(el, {
        y: 40,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    gsap.from('.element', {
      y: 30,
      autoAlpha: 0,
      rotateX: -60,
      duration: 0.9,
      ease: 'expo.out',
      stagger: { each: 0.04, from: 'start' },
      scrollTrigger: { trigger: '.elements__grid', start: 'top 85%' },
    });
  });
}
