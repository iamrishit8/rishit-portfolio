import { gsap } from 'gsap';
import { scrollVelocity, prefersReducedMotion } from '../scroll';

interface Star {
  x: number;
  y: number;
  z: number;
  pz: number;
}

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
  let rgb = '237,235,227';
  let stars: Star[] = [];
  const reduce = prefersReducedMotion();

  const readColor = () => {
    rgb = getComputedStyle(document.documentElement).getPropertyValue('--star-rgb').trim() || rgb;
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
      const s = { x: 0, y: 0, z: 0, pz: 0 };
      spawn(s);
      return s;
    });
  };

  let speed = 0;

  const draw = () => {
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
      const size = Math.max(0.4, depth * 2.2);
      ctx.strokeStyle = `rgba(${rgb},${0.15 + depth * 0.75})`;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx + 0.01, sy);
      ctx.stroke();
    }
  };

  readColor();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('themechange', readColor);

  if (reduce) draw();
  else gsap.ticker.add(draw);
}
