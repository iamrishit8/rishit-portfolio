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
function pin(el: HTMLElement, length: number) {
  if (el.offsetHeight > available() + 2) return;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: el,
      start: () => `top top+=${headerBottom()}`,
      end: () => `+=${Math.round(available() * length)}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  // A pinned scene's own box moves with the scroll, so jumps use where its pin starts.
  stops.set(el.id, () => tl.scrollTrigger!.start);
  return tl;
}

/** Scene 1: fly into the visor, which closes to dark glass over the face on the way in. */
function launch(el: HTMLElement) {
  const art = el.querySelector<HTMLElement>('[data-art="launch"]')!;
  const focus = art.querySelector<Element>('[data-visor]')!;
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
    .to(art.querySelector('[data-tint]'), { opacity: 1, duration: 0.3 }, 0.2)
    .set({}, {}, 1);

  // The next scene rises while the zoom finishes, so no empty screen is left behind it.
  gsap.set(next, { marginTop: -available() });
  gsap.fromTo(
    next.querySelector('.scene__in'),
    { opacity: 0 },
    { opacity: 1, ease: 'none', scrollTrigger: { trigger: next, start: 'top 65%', end: 'top 20%', scrub: true } },
  );
}

/*
 * Selected work travels sideways, one project to a screen, resting on each. If a panel is too tall
 * for the window, the four stay stacked.
 */
function sideways(el: HTMLElement) {
  const track = el.querySelector<HTMLElement>('[data-track]')!;
  const panels = [...track.children] as HTMLElement[];
  el.classList.add('is-sideways');
  const room = track.clientHeight;
  if (panels.some((p) => (p.lastElementChild as HTMLElement).offsetHeight > room)) {
    el.classList.remove('is-sideways');
    return;
  }

  const rest = 0.5;
  const total = (panels.length - 1) * (1 + rest) + rest;
  const tl = pin(el, total * 0.8);
  if (!tl) {
    el.classList.remove('is-sideways');
    return;
  }
  const step = () => panels[1].offsetLeft - panels[0].offsetLeft;
  panels.slice(1).forEach((_, i) => tl.to(track, { x: () => -(i + 1) * step(), duration: 1 }, `+=${rest}`));
  tl.to({}, { duration: rest });

  const st = tl.scrollTrigger!;
  /** The scroll position that rests on a panel. */
  const at = (i: number) => st.start + (i ? (i * (1 + rest) + rest / 2) / total : 0) * (st.end - st.start);

  // A focused link in a panel off to the side brings its panel in.
  const onFocus = (e: FocusEvent) => {
    const i = panels.findIndex((p) => p.contains(e.target as Node));
    if (i >= 0 && (e.target as Element).matches(':focus-visible')) requestAnimationFrame(() => goTo(at(i), true));
  };
  track.addEventListener('focusin', onFocus);

  // Runs when the context is reverted.
  return () => {
    track.removeEventListener('focusin', onFocus);
    el.classList.remove('is-sideways');
  };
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

/** The rocket crosses the sky over Pune as the scene scrolls past. Nothing waits on it. */
function flyby(el: HTMLElement) {
  const ship = el.querySelector<HTMLElement>('.rocket')!;
  gsap.fromTo(
    ship,
    { x: () => -(ship.offsetLeft + ship.offsetWidth), y: 70 },
    {
      x: () => el.clientWidth - ship.offsetLeft,
      y: -10,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 30%', scrub: true, invalidateOnRefresh: true },
    },
  );
}

/** The astronaut drifts back in as Contact arrives, and is at rest by the end of the page. */
function homecoming(el: HTMLElement) {
  gsap.fromTo(
    el.querySelector('[data-art="contact"] svg'),
    { xPercent: 45, yPercent: -35, rotation: 28, transformOrigin: '50% 40%' },
    {
      xPercent: 0,
      yPercent: 0,
      rotation: 0,
      ease: 'power1.out',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 30%', scrub: true },
    },
  );
}

/** Lines that light up one after another while the scene holds still. */
function reveal(el: HTMLElement, selector: string, length: number) {
  const items = el.querySelectorAll(selector);
  const tl = pin(el, length);
  if (!tl) return;
  tl.fromTo(items, { opacity: 0.28 }, { opacity: 1, duration: 0.5, stagger: 0.5 }, 0).to({}, { duration: 0.5 });
  // Any drawing in the scene assembles in step: part n arrives as line n lights.
  el.querySelectorAll<SVGGElement>('[data-part]').forEach((part, i) => {
    const [x, y, rotation] = part.dataset.from!.split(' ').map(Number);
    tl.fromTo(
      part,
      { x, y, rotation, transformOrigin: '50% 50%', opacity: 0.16 },
      { x: 0, y: 0, rotation: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
      i * 0.5,
    );
  });
  const st = tl.scrollTrigger!;
  // A jump lands where every line is lit.
  stops.set(el.id, () => st.end - 1);
}

let undo: (() => void) | undefined;

function clear() {
  context?.revert();
  context = undefined;
  undo?.();
  undo = undefined;
  stops = new Map();
}

function build() {
  context = gsap.context(() => {
    const all = scenes();
    // In page order, so each pin's extra height is known to the ones after it.
    all.forEach((el, i) => {
      if (el.id === 'launch') {
        launch(el);
      }
      if (el.id === 'systems') reveal(el, '[data-step]', 0.9);
      if (el.id === 'beliefs') reveal(el, '[data-line]', 0.9);
      if (el.id === 'pune') flyby(el);
      if (el.id === 'contact') homecoming(el);
      if (el.id === 'work') undo = sideways(el);
      fades(el, i, all.length - 1);
    });
  });
  ScrollTrigger.refresh();
}

/*
 * The scene being read and how far into it. Noted on every scroll, because by the time a resize can
 * be handled the layout has already changed. Frozen while the page is being rearranged.
 */
let place: { el: HTMLElement; offset: number } | undefined;
let moving = false;

function note() {
  if (moving || covered) return;
  const here = [...scenes()].reverse().find((el) => sceneTop(el) <= scrollY + 4);
  place = here && { el: here, offset: scrollY - sceneTop(here) };
}

function restore() {
  lenis?.resize();
  if (place) goTo(sceneTop(place.el) + place.offset, true);
  moving = false;
}

/** Rebuilds after the window changes size, keeping the reader on the same scene. */
function rebuild() {
  if (context) {
    clear();
    build();
  }
  restore();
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
  clear();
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
  // As a native jump would: the next Tab continues from here.
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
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
  });
  addEventListener('hashchange', (e) => {
    // Closing a case study steps back from its own URL to the homepage. The reader is already in place.
    if (new URL(e.oldURL).pathname === new URL(e.newURL).pathname) goToHash(location.hash);
  });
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
      if (scene.classList.contains('is-sideways')) return;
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
    moving = true;
    if (wanted()) start();
    else stop();
    restore();
  };
  // The stage class is toggled by the same change event, and was registered first.
  stageQuery.addEventListener('change', apply);
  calmQuery.addEventListener('change', apply);

  let width = innerWidth;
  let height = innerHeight;
  let timer = 0;
  const resized = () => {
    clearTimeout(timer);
    if (innerWidth !== width || innerHeight !== height) moving = true;
    timer = setTimeout(() => {
      // While a case study is open this waits for it to close.
      if (covered) return;
      if (innerWidth === width && innerHeight === height) {
        moving = false;
        return;
      }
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

  addEventListener('scroll', note, { passive: true });
  if (wanted()) start();
  links();
  followFocus();

  // Fonts and images change heights, so measure again once they are in, then apply the #hash.
  const loaded = new Promise((done) => (document.readyState === 'complete' ? done(0) : addEventListener('load', done)));
  goToHash(location.hash, true);
  Promise.all([document.fonts.ready, loaded]).then(() => {
    if (context) {
      clear();
      build();
    }
    // Lenis may not have seen the new height yet.
    lenis?.resize();
    goToHash(location.hash, true);
  });
}
