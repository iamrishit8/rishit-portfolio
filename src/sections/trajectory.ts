import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

// A rocket flies along an SVG curve, its position tied to scroll progress
// (MotionPathPlugin, autoRotate so it noses along the tangent). The trail draws behind it.
export function initTrajectory(mm: gsap.MatchMedia) {
  gsap.registerPlugin(MotionPathPlugin);
  const section = document.querySelector<HTMLElement>('.trajectory');
  if (!section) return;
  const path = section.querySelector<SVGPathElement>('#flight-path')!;
  const trail = section.querySelector<SVGPathElement>('.trajectory__trail')!;
  const rocket = section.querySelector<HTMLElement>('.rocket')!;

  const svg = section.querySelector<SVGSVGElement>('.trajectory__svg')!;
  const paths = [path, trail];
  const landscape = { box: '0 0 1200 600', d: path.getAttribute('d')! };
  // Portrait screens would crop most of a wide curve, so phones get a vertical one.
  const portrait = { box: '0 0 600 1200', d: 'M 90 -40 C 90 320 520 260 500 600 S 100 880 150 1240' };

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', tall: '(max-aspect-ratio: 1/1)' }, (ctx) => {
    const { motion, tall } = ctx.conditions as { motion: boolean; tall: boolean };
    const shape = tall ? portrait : landscape;
    svg.setAttribute('viewBox', shape.box);
    paths.forEach((p) => p.setAttribute('d', shape.d));
    if (!motion) return;

    const len = trail.getTotalLength();
    gsap.set(trail, { strokeDasharray: len, strokeDashoffset: len });
    gsap.set(rocket, { xPercent: -50, yPercent: -50, transformOrigin: '50% 50%' });

    gsap
      .timeline({
        scrollTrigger: { trigger: section, start: 'top top', end: '+=180%', pin: '.trajectory__pin', scrub: 0.8 },
      })
      .to(rocket, { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true }, ease: 'none', duration: 1 }, 0)
      .to(trail, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
      .from('.trajectory__copy > *', { autoAlpha: 0, y: 30, stagger: 0.05, duration: 0.3 }, 0.55);
  });
}
