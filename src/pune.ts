/*
 * Pune, drawn: the Sahyadri behind, Parvati hill and its temple, the Delhi Gate of Shaniwar Wada in
 * the middle, flats and IT towers either side. And the rocket that passes over it.
 */

/** Rows of windows, some lit. The pattern is fixed, not random. */
function windows(x: number, y: number, cols: number, rows: number, seed: number) {
  let out = '';
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      seed = (seed * 16807) % 2147483647;
      const lit = seed % 100 < 34;
      out += `<rect x="${x + c * 14}" y="${y + r * 17}" width="7" height="9" rx="1" fill="${lit ? '#ffc56b' : '#3a4152'}"/>`;
    }
  return out;
}

const block = (x: number, y: number, w: number, fill: string, seed: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${262 - y}" rx="3" fill="${fill}" stroke="#454d62" stroke-width="1.5"/>
  ${windows(x + 9, y + 12, Math.floor((w - 11) / 14), Math.floor((248 - y) / 17), seed)}`;

const tree = (x: number, s: number) =>
  `<g transform="translate(${x} 260) scale(${s})">
    <path d="M-3 0 V-22 M3 0 V-22" stroke="#4a3a2c" stroke-width="4"/>
    <path d="M-30 -24 C-36 -42 -18 -50 -10 -46 C-8 -64 20 -64 18 -46 C34 -50 40 -30 28 -22 C14 -14 -18 -14 -30 -24 Z" fill="#1f4636"/>
    <path d="M-20 -34 C-16 -44 -6 -42 -4 -40 M4 -50 C10 -56 16 -52 16 -46" fill="none" stroke="#3a7257" stroke-width="3" stroke-linecap="round"/>
  </g>`;

/** Merlons: the rounded teeth along a wall top. */
const merlons = (x: number, y: number, n: number, w: number) =>
  Array.from({ length: n }, (_, i) => `<path d="M${x + i * w} ${y} v-7 q${w * 0.35} -9 ${w * 0.7} 0 v7 Z"/>`).join('');

const arch = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y} V${y - h + w / 2} Q${x} ${y - h} ${x + w / 2} ${y - h - w * 0.18} Q${x + w} ${y - h} ${x + w} ${y - h + w / 2} V${y} Z`;

const wada = `
  <!-- Shaniwar Wada: two bastions, the spiked door, and the balcony over it. -->
  <g fill="#7b4f3a" stroke="#b57d5b" stroke-width="1.5" stroke-linejoin="round">
    <path d="M420 260 V196 H680 V260 Z" fill="#5f3d2e"/>
    ${merlons(422, 196, 16, 16)}
    <path d="M440 260 L448 150 H498 L506 260 Z"/>
    <path d="M594 260 L602 150 H652 L660 260 Z"/>
    ${merlons(448, 150, 4, 12.8)}${merlons(602, 150, 4, 12.8)}
    <rect x="498" y="158" width="104" height="102"/>
  </g>
  <path d="M443 214 H503 M597 214 H657" stroke="#b57d5b" stroke-width="2" opacity="0.6"/>
  <path d="${arch(516, 260, 68, 72)}" fill="#a8714f" stroke="#e0ac80" stroke-width="2"/>
  <path d="${arch(526, 260, 48, 60)}" fill="#2a1a14" stroke="#1a100c" stroke-width="2"/>
  <path d="M550 189 V260 M528 228 H572 M528 246 H572" stroke="#5f3d2e" stroke-width="2"/>
  <g fill="#e3a54c">${[534, 542, 558, 566].map((x) => `<circle cx="${x}" cy="228" r="2"/><circle cx="${x}" cy="246" r="2"/>`).join('')}</g>
  <g fill="#ffc56b"><path d="${arch(466, 186, 14, 16)}"/><path d="${arch(620, 186, 14, 16)}"/></g>
  <!-- Balcony -->
  <rect x="492" y="152" width="116" height="9" fill="#b57d5b"/>
  <rect x="504" y="118" width="92" height="34" fill="#6d4534" stroke="#b57d5b" stroke-width="1.5"/>
  <g fill="#ffc56b">${[511, 533, 555, 577].map((x) => `<path d="${arch(x, 148, 12, 18)}"/>`).join('')}</g>
  <path d="M492 118 H608 L586 102 H514 Z" fill="#a8714f" stroke="#e0ac80" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M550 102 V62" stroke="#c9cedd" stroke-width="3"/>
  <path d="M552 63 L586 72 L552 82 Z" fill="#f08a4b"/>`;

export const skyline = `<svg class="skyline" viewBox="0 0 1100 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
  <!-- Hills -->
  <path d="M0 260 V170 L70 138 L130 160 L215 104 L300 156 L380 134 L470 178 L560 150 L660 172 L760 112 L800 112 L850 150 L930 124 L1010 160 L1100 132 V260 Z" fill="#141a29"/>
  <path d="M0 170 L70 138 L130 160 L215 104 L300 156 L380 134 L470 178 L560 150 L660 172 L760 112 L800 112 L850 150 L930 124 L1010 160 L1100 132" fill="none" stroke="#33405f" stroke-width="2"/>
  <!-- Moon -->
  <path d="M884 34 a26 26 0 1 0 30 38 a22 22 0 0 1 -30 -38 Z" fill="#e8e4d6"/>
  <!-- Parvati hill and temple -->
  <path d="M190 260 C230 250 262 172 312 170 C366 172 396 246 440 260 Z" fill="#1d2b2b" stroke="#35514a" stroke-width="1.5"/>
  <g fill="#c9a27a" stroke="#7d5f42" stroke-width="1.5" stroke-linejoin="round">
    <rect x="284" y="156" width="58" height="16"/>
    <path d="M300 156 C300 132 308 120 313 108 C318 120 326 132 326 156 Z"/>
    <path d="M286 156 C286 144 292 140 294 134 C297 140 300 144 300 156 Z"/>
    <path d="M328 156 C328 144 332 140 334 134 C337 140 342 144 342 156 Z"/>
  </g>
  <path d="M313 108 V92 l14 5 l-14 5" fill="#f08a4b" stroke="#f08a4b" stroke-width="1.5"/>
  <path d="M305 172 L292 196 L316 214 L296 244" fill="none" stroke="#c9a27a" stroke-width="2" stroke-dasharray="3 3" opacity="0.6"/>
  <!-- Flats to the left, IT towers to the right -->
  ${block(22, 150, 54, '#232939', 11)}
  ${block(82, 112, 68, '#2b3244', 23)}
  ${block(156, 180, 52, '#232939', 5)}
  ${block(706, 142, 58, '#232939', 41)}
  ${block(772, 166, 70, '#2b3244', 3)}
  <path d="M876 262 V96 L944 74 V262 Z" fill="#1e3350" stroke="#46699a" stroke-width="1.5"/>
  ${windows(886, 108, 4, 8, 19)}
  ${block(952, 128, 60, '#2b3244', 29)}
  ${block(1020, 176, 62, '#232939', 13)}
  <path d="M106 112 V90 M122 112 V98" stroke="#454d62" stroke-width="2"/><circle cx="106" cy="89" r="3" fill="#f06a5b"/>
  ${wada}
  ${tree(58, 0.9)}${tree(232, 0.75)}${tree(398, 1)}${tree(690, 0.95)}${tree(856, 0.7)}${tree(1046, 0.85)}
</svg>`;

// In a box of its own: the flight path needs offsetLeft, which an <svg> does not have.
export const rocket = `<div class="rocket" aria-hidden="true"><svg viewBox="0 0 170 60" focusable="false">
  <g fill="#c9cedd"><circle cx="8" cy="33" r="3" opacity="0.25"/><circle cx="24" cy="28" r="4.5" opacity="0.35"/><circle cx="44" cy="32" r="6" opacity="0.45"/></g>
  <g class="rocket__flame">
    <path d="M82 20 C66 22 52 30 52 30 C52 30 66 38 82 40 Z" fill="#f08a4b"/>
    <path d="M82 24 C72 26 66 30 66 30 C66 30 72 34 82 36 Z" fill="#ffe3a3"/>
  </g>
  <path d="M94 17 L82 2 C96 3 108 8 114 17 Z M94 43 L82 58 C96 57 108 52 114 43 Z" fill="#e0604f" stroke="#a23a30" stroke-width="2" stroke-linejoin="round"/>
  <rect x="80" y="21" width="10" height="18" rx="2" fill="#7f869b"/>
  <path d="M88 16 H132 C148 18 160 24 166 30 C160 36 148 42 132 44 H88 Z" fill="#eef0f6" stroke="#7d8497" stroke-width="2" stroke-linejoin="round"/>
  <path d="M142 20 C154 23 162 27 166 30 C162 33 154 37 142 40 Z" fill="#e0604f"/>
  <circle cx="118" cy="30" r="8.5" fill="#6fb2ff" stroke="#6b7184" stroke-width="3"/>
  <path d="M114 28 q2 -4 6 -4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
</svg></div>`;
