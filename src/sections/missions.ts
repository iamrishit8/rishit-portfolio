import { gsap } from 'gsap';

// Vertical scroll becomes horizontal travel: the section pins, and the track
// moves left by exactly its overflow, so the last card ends flush with the edge.
export function initMissions(mm: gsap.MatchMedia) {
  const section = document.querySelector<HTMLElement>('.missions');
  if (!section) return;
  const track = section.querySelector<HTMLElement>('.missions__track')!;
  const bar = section.querySelector<HTMLElement>('.missions__bar i')!;
  const count = section.querySelector<HTMLElement>('[data-mission-count]')!;
  const total = section.querySelectorAll('.mission:not(.mission--more)').length;

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);

    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: '.missions__pin',
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          bar.style.transform = `scaleX(${self.progress})`;
          count.textContent = String(Math.min(total, Math.floor(self.progress * total) + 1)).padStart(2, '0');
        },
      },
    });

    gsap.from(track.children, {
      y: 60,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.08,
      ease: 'expo.out',
      scrollTrigger: { trigger: section, start: 'top 70%' },
    });
  });
}
