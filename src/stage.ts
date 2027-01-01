/*
 * The frame around the page: a rounded stage, film grain and a starfield.
 * The stage appears on screens wide and tall enough for it; phones get the plain page.
 */
export const stageQuery = matchMedia('(min-width: 861px) and (min-height: 560px)');
export const calmQuery = matchMedia('(prefers-reduced-motion: reduce)');

export function initStage() {
  const root = document.documentElement;
  const apply = () => root.classList.toggle('stage', stageQuery.matches);
  apply();
  stageQuery.addEventListener('change', apply);

  const frame = document.createElement('div');
  frame.className = 'frame-edge';
  const grain = document.createElement('div');
  grain.className = 'grain';
  const sky = document.createElement('canvas');
  sky.className = 'stars';
  [frame, grain, sky].forEach((el) => el.setAttribute('aria-hidden', 'true'));
  document.body.prepend(sky);
  document.body.append(grain, frame);
  starfield(sky);
}

/** Stars at fixed pseudo-random places. Nearer ones drift faster as the page scrolls. */
function starfield(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const stars = Array.from({ length: 220 }, () => ({
    x: random(),
    y: random(),
    depth: random(),
  }));

  let queued = false;
  const draw = () => {
    queued = false;
    const { width, height } = canvas;
    const ratio = width / (canvas.clientWidth || 1);
    const drift = calmQuery.matches ? 0 : scrollY * ratio;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#fff';
    for (const s of stars) {
      const y = (((s.y * height - drift * (0.04 + s.depth * 0.14)) % height) + height) % height;
      ctx.globalAlpha = 0.18 + s.depth * 0.5;
      ctx.beginPath();
      ctx.arc(s.x * width, y, (0.4 + s.depth * s.depth * 0.9) * ratio, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(draw);
  };
  const size = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    draw();
  };
  size();
  addEventListener('resize', size);
  addEventListener('scroll', queue, { passive: true });
}

/** The looping drawings rest while they are off screen, so they cost nothing there. */
export function restOffscreen(selector: string) {
  const watch = new IntersectionObserver((entries) => {
    for (const e of entries) e.target.classList.toggle('is-offscreen', !e.isIntersecting);
  });
  document.querySelectorAll(selector).forEach((el) => watch.observe(el));
}
