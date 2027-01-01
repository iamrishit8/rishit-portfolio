/*
 * Scroll-driven scene transitions (GSAP ScrollTrigger and Lenis). Only on the stage and only without
 * prefers-reduced-motion; everywhere else the page is an ordinary vertical one. Content must never
 * depend on this: everything it fades or moves ends up fully shown, and focus brings it back.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { calmQuery, stageQuery } from './stage';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const nav = () => document.querySelector<HTMLElement>('.nav')!;
const scenes = () => [...document.querySelectorAll<HTMLElement>('[data-scene]')];

let lenis: Lenis | undefined;
let context: gsap.Context | undefined;
/** Scroll position to jump to for a scene that is pinned. */
let stops = new Map<string, () => number>();
let covered = false;

/** Where the page's content starts, below the sticky header. */
const headerBottom = () => nav().offsetHeight + (parseFloat(getComputedStyle(nav()).top) || 0);
/** Height of the visible stage between the header and the bottom of the frame. */
const available = () => root.clientHeight - headerBottom() - bottomSpace();
const bottomSpace = () => {
  const s = getComputedStyle(root);
  return (parseFloat(s.getPropertyValue('--inset')) || 0) + (parseFloat(s.getPropertyValue('--ruler-h')) || 0);
};

/** The scroll position that shows the start of a scene. */
export function sceneTop(el: HTMLElement) {
  const stop = stops.get(el.id);
  if (stop) return stop();
  return el.getBoundingClientRect().top + scrollY - headerBottom();
}

export function goTo(y: number, immediate = false) {
  const top = Math.max(0, Math.round(y));
  if (lenis) lenis.scrollTo(top, { immediate, force: true });
  else scrollTo({ top, behavior: immediate || calmQuery.matches ? 'instant' : 'smooth' });
}

/** Pins a scene and scrubs a timeline over `length` screens. Returns nothing if the scene is too tall to pin. */
function pin(el: HTMLElement, length: number, vars: ScrollTrigger.Vars = {}) {
  if (el.offsetHeight > available() + 2) return;
  return gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: el,
      start: () => `top top+=${headerBottom()}`,
      end: () => `+=${Math.round(available() * length)}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      ...vars,
    },
  });
}

/** Scene 1: fly into the visor. Until the astronaut exists, into the middle of the art. */
function launch(el: HTMLElement) {
  const art = el.querySelector<HTMLElement>('[data-art="launch"]')!;
  const focus = art.querySelector<Element>('[data-visor]') ?? art;
  const next = el.nextElementSibling as HTMLElement;
  const tl = pin(el, 1.4);
  if (!tl) return;

  const a = art.getBoundingClientRect();
  const f = focus.getBoundingClientRect();
  const s = el.getBoundingClientRect();
  const dx = f.left + f.width / 2;
  const dy = f.top + f.height / 2;
  gsap.set(art, { transformOrigin: `${dx - a.left}px ${dy - a.top}px` });

  tl.to(el.querySelector('.scene__in'), { opacity: 0, y: -60, duration: 0.22 }, 0)
    .to(art, { x: s.left + s.width / 2 - dx, y: s.top + s.height / 2 - dy, duration: 0.5, ease: 'power1.inOut' }, 0)
    .to(art, { scale: 9, duration: 0.75, ease: 'power2.in' }, 0)
    .to(art, { opacity: 0, duration: 0.3 }, 0.45)
    .set({}, {}, 1);

  // The next scene rises while the zoom finishes, so no empty screen is left behind it.
  gsap.set(next, { marginTop: -available() });
  gsap.fromTo(
    next.querySelector('.scene__in'),
    { opacity: 0 },
    { opacity: 1, ease: 'none', scrollTrigger: { trigger: next, start: 'top 65%', end: 'top 20%', scrub: true } },
  );
}

/** Scenes fade up as they arrive and recede as they leave. */
function fades(el: HTMLElement, index: number, last: number) {
  const inner = el.querySelector<HTMLElement>('.scene__in')!;
  // Scene 1 has the zoom, and scene 2 arrives out of it.
  if (index > 1 || (index === 1 && !stops.has('launch'))) {
    gsap.fromTo(
      inner,
      { opacity: 0, y: 64 },
      { opacity: 1, y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 50%', scrub: true } },
    );
  }
  if (index > 0 && index < last) {
    const box = el.parentElement!.classList.contains('pin-spacer') ? el.parentElement! : el;
    gsap.fromTo(
      inner,
      { opacity: 1, scale: 1 },
      {
        opacity: 0,
        scale: 0.94,
        transformOrigin: '50% 100%',
        ease: 'none',
        immediateRender: false,
        scrollTrigger: { trigger: box, start: 'bottom 40%', end: () => `bottom top+=${headerBottom()}`, scrub: true },
      },
    );
  }
}

/** Lines that light up one after another while the scene holds still. */
function reveal(el: HTMLElement, selector: string, length: number) {
  const items = el.querySelectorAll(selector);
  const tl = pin(el, length);
  if (!tl) return;
  tl.fromTo(items, { opacity: 0.28 }, { opacity: 1, duration: 0.5, stagger: 0.5 }).to({}, { duration: 0.5 });
  const st = tl.scrollTrigger!;
  // A jump lands where every line is lit.
  stops.set(el.id, () => st.end - 1);
}

function build() {
  stops = new Map();
  context = gsap.context(() => {
    const all = scenes();
    // In page order, so each pin's extra height is known to the ones after it.
    all.forEach((el, i) => {
      if (el.id === 'launch') {
        launch(el);
        if (el.parentElement!.classList.contains('pin-spacer')) stops.set('launch', () => 0);
      }
      if (el.id === 'systems') reveal(el, '[data-step]', 0.9);
      if (el.id === 'beliefs') reveal(el, '[data-line]', 0.9);
      fades(el, i, all.length - 1);
    });
  });
  ScrollTrigger.refresh();
}

/** Rebuilds after the window changes size, keeping the reader on the same scene. */
function rebuild() {
  if (!context || covered) return;
  const here = [...scenes()].reverse().find((el) => el.getBoundingClientRect().top <= headerBottom() + 4);
  const offset = here ? scrollY - sceneTop(here) : 0;
  context.revert();
  build();
  if (here) goTo(sceneTop(here) + offset, true);
}

const tick = (seconds: number) => lenis?.raf(seconds * 1000);

function start() {
  root.classList.add('motion');
  lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  build();
}

function stop() {
  context?.revert();
  context = undefined;
  stops = new Map();
  gsap.ticker.remove(tick);
  lenis?.destroy();
  lenis = undefined;
  root.classList.remove('motion');
}

/** Jumps to the scene named by a #hash. Returns the element, or nothing if there is none. */
export function goToHash(hash: string, immediate = false) {
  const el = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
  if (!el) return;
  goTo(el.matches('[data-scene]') ? sceneTop(el) : 0, immediate);
  return el;
}

function links() {
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = goToHash(link.hash);
    if (!el) return;
    e.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    // As a native jump would: the next Tab continues from here.
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });
  addEventListener('hashchange', () => goToHash(location.hash));
}

/** Keyboard focus on something faded or off screen scrolls it into view. */
function followFocus() {
  document.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (!lenis || covered || !el.matches(':focus-visible') || !el.closest('.scene__in')) return;
    // After the browser's own scroll to the focused element.
    requestAnimationFrame(() => {
      const scene = el.closest<HTMLElement>('[data-scene]')!;
      if (scene.id === 'launch') return goTo(0, true);
      const box = el.getBoundingClientRect();
      const visible = box.top >= headerBottom() && box.bottom <= innerHeight - bottomSpace();
      const faded = Number(gsap.getProperty(el.closest('.scene__in')!, 'opacity')) < 0.95;
      if (!visible || faded) goTo(box.top + scrollY - headerBottom() - (available() - box.height) / 2, true);
    });
  });
}

export function initScroll() {
  const wanted = () => stageQuery.matches && !calmQuery.matches;
  const apply = () => {
    if (wanted() === !!context) return;
    if (wanted()) start();
    else stop();
  };
  // The stage class is toggled by the same change event, and was registered first.
  stageQuery.addEventListener('change', apply);
  calmQuery.addEventListener('change', apply);

  let width = innerWidth;
  let height = innerHeight;
  let timer = 0;
  const resized = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (innerWidth === width && innerHeight === height) return;
      width = innerWidth;
      height = innerHeight;
      rebuild();
    }, 200);
  };
  addEventListener('resize', resized);

  window.addEventListener('casepanel:open', () => {
    covered = true;
    lenis?.stop();
  });
  window.addEventListener('casepanel:close', () => {
    covered = false;
    lenis?.start();
    resized();
  });

  apply();
  links();
  followFocus();

  // Fonts and images change heights, so measure again once they are in, then apply the #hash.
  const loaded = new Promise((done) => (document.readyState === 'complete' ? done(0) : addEventListener('load', done)));
  goToHash(location.hash, true);
  Promise.all([document.fonts.ready, loaded]).then(() => {
    if (context) {
      context.revert();
      build();
    }
    // Lenis may not have seen the new height yet.
    lenis?.resize();
    goToHash(location.hash, true);
  });
}
