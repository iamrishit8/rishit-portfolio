import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

// Native scroll stays the source of truth. Lenis only smooths wheel input;
// every effect on the page is a ScrollTrigger reading the scroll position.
export function initScroll(): Lenis | null {
  gsap.registerPlugin(ScrollTrigger);
  if (prefersReducedMotion()) return null;

  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

/** Current scroll velocity in px/frame (0 without Lenis). */
export const scrollVelocity = () => lenis?.velocity ?? 0;

export function scrollToTarget(target: string | HTMLElement | number) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
    return;
  }
  if (typeof target === 'number') return window.scrollTo({ top: target });
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  el?.scrollIntoView();
}

export function lockScroll(locked: boolean) {
  if (lenis) locked ? lenis.stop() : lenis.start();
  document.documentElement.classList.toggle('is-locked', locked);
}
