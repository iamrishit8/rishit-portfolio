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
  // [cx, cy, r] for Earth and Moon, matched to where each path starts and ends.
  const landscape = { box: '0 0 1200 600', d: path.getAttribute('d')!, earth: [40, 620, 260], moon: [1130, 120, 46] };
  // Portrait screens would crop most of a wide curve, so phones get a vertical one.
  const portrait = {
    box: '0 0 600 1200',
    d: 'M 300 1000 C 80 860 560 760 470 560 S 90 330 440 150',
    earth: [300, 1300, 330],
    moon: [470, 110, 48],
  };

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', tall: '(max-aspect-ratio: 1/1)' }, (ctx) => {
    const { motion, tall } = ctx.conditions as { motion: boolean; tall: boolean };
    const shape = tall ? portrait : landscape;
    svg.setAttribute('viewBox', shape.box);
    paths.forEach((p) => p.setAttribute('d', shape.d));
    section.querySelectorAll<SVGCircleElement>('[data-body]').forEach((c) => {
      const [cx, cy, r] = c.dataset.body === 'earth' ? shape.earth : shape.moon;
      const atmo = c.classList.contains('earth__atmo') ? 1.06 : 1;
      c.setAttribute('cx', String(cx));
      c.setAttribute('cy', String(cy));
      c.setAttribute('r', String(r * atmo));
    });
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
      .fromTo('.moon', { scale: 0.6, transformOrigin: '50% 50%' }, { scale: 1, ease: 'none', duration: 1 }, 0)
      .from('.trajectory__copy > *', { autoAlpha: 0, y: 30, stagger: 0.05, duration: 0.3 }, 0.55);
  });
}
