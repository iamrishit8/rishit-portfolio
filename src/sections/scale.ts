import { gsap } from 'gsap';

// The planet row drifts sideways while the section crosses the viewport
// (scrubbed, not pinned), and each planet rises into place as it enters.
export function initScale(mm: gsap.MatchMedia) {
  const section = document.querySelector<HTMLElement>('.scale');
  if (!section) return;
  const track = section.querySelector<HTMLElement>('.scale__track')!;

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(
      track,
      { x: () => innerWidth * 0.15 },
      {
        x: () => -Math.max(0, track.scrollWidth - innerWidth * 0.85),
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.8, invalidateOnRefresh: true },
      },
    );
    gsap.from(track.querySelectorAll('.sp'), {
      y: 80,
      autoAlpha: 0,
      duration: 1.2,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: section, start: 'top 75%' },
    });
    gsap.fromTo('.scale__sun', { scale: 0.85 }, { scale: 1.1, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
