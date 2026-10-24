import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

// Each statement brightens word by word as it scrolls up through the viewport.
// Stats count up once when they first come into view.
export function initLaws(mm: gsap.MatchMedia) {
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const splits = gsap.utils.toArray<HTMLElement>('.law').map((law) => {
      const text = law.querySelector<HTMLElement>('.law__text')!;
      const split = SplitText.create(text, { type: 'words' });
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: law, start: 'top 85%', end: 'top 40%', scrub: true },
        },
      );
      gsap.from(law.querySelector('.law__label'), {
        x: -24,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: law, start: 'top 85%' },
      });
      return split;
    });

    return () => splits.forEach((s) => s.revert());
  });

  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const decimals = Number(el.dataset.decimals);
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = obj.v.toFixed(decimals)),
    });
  });
}
