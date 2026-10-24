import { gsap } from 'gsap';
import { scrollVelocity, prefersReducedMotion } from '../scroll';

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
  tint: number; // 0 = base star colour, 1..3 = accent tints
  phase: number;
}

interface Comet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const hexToRgb = (hex: string) => {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
};

let warp = 0; // 0..1, driven by the hero timeline

export const setWarp = (v: number) => {
  warp = v;
};

// A classic 3D starfield: stars live in a cube in front of the camera and move
// toward it. Speed = idle drift + hero warp + current scroll velocity, and fast
// stars are drawn as streaks from their previous projected position.
export function initStarfield(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let palette = ['236,235,250', '110,231,242', '255,111,168', '255,196,107'];
  let stars: Star[] = [];
  const comets: Comet[] = [];
  let nextComet = 3;
  const reduce = prefersReducedMotion();

  const readColor = () => {
    const cs = getComputedStyle(document.documentElement);
    palette = [
      cs.getPropertyValue('--star-rgb').trim() || palette[0],
      hexToRgb(cs.getPropertyValue('--accent')),
      hexToRgb(cs.getPropertyValue('--accent-2')),
      hexToRgb(cs.getPropertyValue('--accent-3')),
    ];
  };

  const spawn = (s: Star, far = false) => {
    s.x = (Math.random() * 2 - 1) * w;
    s.y = (Math.random() * 2 - 1) * h;
    s.z = far ? w : Math.random() * w;
    s.pz = s.z;
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(600, (w * h) / 3200));
    stars = Array.from({ length: count }, () => {
      const r = Math.random();
      const s = { x: 0, y: 0, z: 0, pz: 0, tint: r < 0.8 ? 0 : 1 + Math.floor(Math.random() * 3), phase: Math.random() * 6.28 };
      spawn(s);
      return s;
    });
  };

  let speed = 0;

  const drawComets = (dt: number) => {
    nextComet -= dt;
    if (nextComet <= 0 && !reduce) {
      nextComet = 5 + Math.random() * 7;
      const fromLeft = Math.random() < 0.5;
      comets.push({
        x: fromLeft ? Math.random() * w * 0.5 : w * (0.5 + Math.random() * 0.5),
        y: Math.random() * h * 0.4,
        vx: (fromLeft ? 1 : -1) * (520 + Math.random() * 380),
        vy: 220 + Math.random() * 160,
        life: 1,
      });
    }
    for (let i = comets.length - 1; i >= 0; i--) {
      const c = comets[i];
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.life -= dt * 0.9;
      if (c.life <= 0) {
        comets.splice(i, 1);
        continue;
      }
      const tail = 0.16;
      const g = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * tail, c.y - c.vy * tail);
      g.addColorStop(0, `rgba(${palette[0]},${0.9 * c.life})`);
      g.addColorStop(1, `rgba(${palette[1]},0)`);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(c.x - c.vx * tail, c.y - c.vy * tail);
      ctx.stroke();
    }
  };

  let last = performance.now();

  const draw = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = now / 1000;
    const target = 0.6 + warp * 28 + Math.min(Math.abs(scrollVelocity()) * 0.9, 30);
    speed += (target - speed) * 0.08;
    const cx = w / 2;
    const cy = h / 2;
    const fov = w * 0.5;

    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = 'round';

    for (const s of stars) {
      s.pz = s.z;
      s.z -= reduce ? 0 : speed;
      if (s.z < 1) {
        spawn(s, true);
        continue;
      }
      const sx = cx + (s.x / s.z) * fov;
      const sy = cy + (s.y / s.z) * fov;
      if (sx < -50 || sx > w + 50 || sy < -50 || sy > h + 50) {
        spawn(s, true);
        continue;
      }
      const px = cx + (s.x / s.pz) * fov;
      const py = cy + (s.y / s.pz) * fov;
      const depth = 1 - s.z / w;
      const size = Math.max(0.5, depth * (s.tint ? 2.8 : 2.2));
      const twinkle = 0.7 + 0.3 * Math.sin(t * 2 + s.phase);
      ctx.strokeStyle = `rgba(${palette[s.tint]},${(0.15 + depth * 0.8) * twinkle})`;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx + 0.01, sy);
      ctx.stroke();
    }
    drawComets(dt);
  };

  readColor();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('themechange', readColor);

  if (reduce) draw();
  else gsap.ticker.add(draw);
}
