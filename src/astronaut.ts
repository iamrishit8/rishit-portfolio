/*
 * The astronaut: Rishit in a spacesuit, drawn by hand as inline SVG in a 600x700 box.
 * `data-visor` is what the launch zoom flies into, `data-tint` is the dark glass that closes over
 * the face on the way through, and `data-head`, `data-eye` and `data-iris` follow the cursor.
 * `id` keeps gradient and clip names apart when the figure appears twice.
 */

/** A suit limb: a dark edge, the white cloth, then a soft highlight along it. */
const limb = (d: string, width: number, id: string) =>
  `<path d="${d}" fill="none" stroke="#7d8497" stroke-width="${width + 5}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="url(#${id}-cloth)" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-width="${width * 0.28}" stroke-linecap="round" stroke-linejoin="round" opacity="0.5" transform="translate(-7 -8)"/>`;

/** The grey-and-orange band where a sleeve or leg meets a glove or boot. */
const cuff = (x: number, y: number, angle: number, width: number) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">
    <rect x="${-width / 2}" y="-13" width="${width}" height="26" rx="10" fill="#aab0c0" stroke="#6b7184" stroke-width="2.5"/>
    <rect x="${-width / 2 + 3}" y="-4" width="${width - 6}" height="8" rx="4" fill="#f08a4b"/>
  </g>`;

const boot = (x: number, y: number, angle: number, id: string) =>
  `<g transform="translate(${x} ${y}) rotate(${angle})">
    <path d="M-38 -14 H38 C46 6 52 24 50 36 C30 48 -30 48 -50 36 C-52 20 -46 2 -38 -14 Z" fill="url(#${id}-cloth)" stroke="#7d8497" stroke-width="3" stroke-linejoin="round"/>
    <path d="M-50 32 C-30 44 30 44 50 32 L50 42 C36 58 -36 58 -50 42 Z" fill="#596074" stroke="#3d4354" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-28 12 C-10 20 10 20 28 12" fill="none" stroke="#c3c8d6" stroke-width="5" stroke-linecap="round"/>
  </g>`;

const eye = (x: number, id: string, side: string) =>
  `<g class="astro__eye" data-eye style="transform-origin:${x}px 244px">
    <clipPath id="${id}-eye-${side}"><path d="M${x - 15} 245 Q${x} 229 ${x + 15} 245 Q${x} 258 ${x - 15} 245 Z"/></clipPath>
    <path d="M${x - 15} 245 Q${x} 229 ${x + 15} 245 Q${x} 258 ${x - 15} 245 Z" fill="#fbf6f1"/>
    <g clip-path="url(#${id}-eye-${side})">
      <g data-iris>
        <circle cx="${x}" cy="244.5" r="8.2" fill="#42261a"/>
        <circle cx="${x}" cy="244.5" r="4.2" fill="#140a06"/>
        <circle cx="${x + 3}" cy="241.5" r="2.4" fill="#fff"/>
      </g>
    </g>
    <path d="M${x - 16} 244 Q${x} 228 ${x + 16} 244" fill="none" stroke="#2a1710" stroke-width="3" stroke-linecap="round"/>
  </g>`;

/** Glasses: a heavy dark brow bar over a thin, smoky lower rim. */
const lens = (x: number) =>
  `<path d="M${x - 28} 231 Q${x} 224 ${x + 27} 231 C${x + 29} 250 ${x + 24} 266 ${x + 2} 269 C${x - 20} 270 ${x - 29} 256 ${x - 28} 231 Z" fill="#bcd8ff" fill-opacity="0.09" stroke="#6d7891" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M${x - 29} 232 Q${x} 223.5 ${x + 28} 232" fill="none" stroke="#1d2437" stroke-width="7" stroke-linecap="round"/>
  <path d="M${x - 19} 252 L${x - 7} 236" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity="0.28"/>`;

/** The visor opening. */
const VISOR = 'M300 112 C394 112 436 156 436 236 C436 318 388 362 300 362 C212 362 164 318 164 236 C164 156 206 112 300 112 Z';

const face = (id: string) => `
  <g data-head>
  <g transform="translate(300 258) scale(1.04) translate(-300 -252)">
    <!-- Neck and the collar of a white shirt. -->
    <path d="M268 300 H332 V352 Q300 372 268 352 Z" fill="#b9774f"/>
    <path d="M268 318 Q300 352 332 318 V332 Q300 362 268 332 Z" fill="#8f5636" opacity="0.5"/>
    <path d="M204 392 Q218 344 268 336 L300 364 L332 336 Q382 344 396 392 Z" fill="#e9ebf2"/>
    <path d="M268 336 L300 364 L282 378 L252 342 Z M332 336 L300 364 L318 378 L348 342 Z" fill="#fff" stroke="#c4c9d8" stroke-width="2" stroke-linejoin="round"/>

    <!-- Ears -->
    <g fill="#c4835a" stroke="#a96a45" stroke-width="2">
      <ellipse cx="222" cy="252" rx="13" ry="20"/><ellipse cx="378" cy="252" rx="13" ry="20"/>
    </g>
    <path d="M220 244 q-6 8 1 17 M380 244 q6 8 -1 17" fill="none" stroke="#8f5636" stroke-width="2.5" stroke-linecap="round"/>

    <!-- Face -->
    <path d="M226 214 C226 156 262 140 300 140 C338 140 374 156 374 214 L373 254 C371 296 340 338 300 338 C260 338 229 296 227 254 Z" fill="url(#${id}-skin)"/>
    <ellipse cx="256" cy="284" rx="17" ry="10" fill="#d9654f" opacity="0.16"/>
    <ellipse cx="344" cy="284" rx="17" ry="10" fill="#d9654f" opacity="0.16"/>
    <!-- A little stubble -->
    <path d="M240 288 C250 322 276 337 300 337 C324 337 350 322 360 288 C348 308 334 316 320 318 C308 326 292 326 280 318 C266 316 252 308 240 288 Z" fill="#43261c" opacity="0.13"/>
    <path d="M280 296 Q292 289 300 293 Q308 289 320 296 Q300 293 280 296 Z" fill="#43261c" opacity="0.3"/>

    <!-- Hair: short at the sides, full and swept across on top. -->
    <path d="M226 236 C218 208 217 184 224 164 L221 158 L231 153 C236 142 244 135 254 131 L252 123 L266 126 C272 119 280 117 288 118 L292 110 L301 118 C310 114 318 114 324 116 L336 110 L337 120 C348 122 356 126 362 133 L374 132 L370 143 C382 158 385 188 378 214 L374 236 L367 232 C367 214 366 198 358 188 C348 176 338 180 328 176 C312 184 286 186 268 181 C254 177 244 180 240 190 C232 202 233 218 233 232 Z" fill="url(#${id}-hair)"/>
    <path d="M227 234 C224 214 226 198 234 190 L240 192 C233 204 233 220 233 232 Z M374 234 C377 214 374 198 366 190 L360 192 C367 204 367 220 367 232 Z" fill="#3a2c2b" opacity="0.7"/>
    <g fill="none" stroke="#54474d" stroke-width="3.5" stroke-linecap="round" opacity="0.85">
      <path d="M252 158 Q268 134 296 130"/><path d="M280 166 Q298 140 334 132"/><path d="M314 164 Q332 148 356 148"/><path d="M240 176 Q244 160 254 150"/>
    </g>

    <!-- Brows, nose, smile -->
    <path d="M243 220 Q262 207 288 216 L287 221 Q264 216 244 225 Z M357 220 Q338 207 312 216 L313 221 Q336 216 356 225 Z" fill="#24140f" stroke="#24140f" stroke-width="2.5" stroke-linejoin="round"/>
    ${eye(266, id, 'l')}
    ${eye(334, id, 'r')}
    <path d="M303 252 Q304 268 310 278 Q308 284 300 284" fill="none" stroke="#9c5d3c" stroke-width="3" stroke-linecap="round"/>
    <path d="M289 281 q4 4 8 2" fill="none" stroke="#9c5d3c" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M278 303 Q300 313 324 300 Q315 317 299 318 Q287 317 278 303 Z" fill="#a8604e" opacity="0.6"/>
    <path d="M277 303 Q300 314 325 299" fill="none" stroke="#783a30" stroke-width="3" stroke-linecap="round"/>
    <path d="M324 295 q5 3 4 9 M278 299 q-4 3 -3 8" fill="none" stroke="#8f5636" stroke-width="2.5" stroke-linecap="round"/>

    <!-- Glasses -->
    <path d="M238 233 L224 240 M362 233 L376 240" stroke="#1d2437" stroke-width="5" stroke-linecap="round"/>
    <path d="M293 235 Q300 229 307 235" fill="none" stroke="#1d2437" stroke-width="4.5" stroke-linecap="round"/>
    ${lens(265)}
    ${lens(335)}
  </g>
  </g>`;

const helmet = (id: string) => `
  <!-- Antenna -->
  <path d="M408 96 L446 42" stroke="#8c93a6" stroke-width="7" stroke-linecap="round"/>
  <circle cx="450" cy="36" r="13" fill="#f08a4b"/><circle cx="446" cy="32" r="4" fill="#ffd9bd"/>
  <!-- Shell -->
  <ellipse cx="300" cy="230" rx="178" ry="170" fill="url(#${id}-shell)" stroke="#7d8497" stroke-width="3"/>
  <path d="M152 190 C166 116 226 74 300 70" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity="0.85"/>
  <path d="M452 178 C470 220 468 270 450 308" fill="none" stroke="#9cc4ff" stroke-width="6" stroke-linecap="round" opacity="0.65"/>
  <!-- Ear pods -->
  <g stroke="#6b7184" stroke-width="3">
    <rect x="110" y="200" width="36" height="76" rx="17" fill="#b7bdcc"/><rect x="454" y="200" width="36" height="76" rx="17" fill="#b7bdcc"/>
    <circle cx="128" cy="238" r="9" fill="#f08a4b"/><circle cx="472" cy="238" r="9" fill="#6fb2ff"/>
  </g>
  <!-- Visor -->
  <path d="${VISOR}" fill="none" stroke="#6b7184" stroke-width="25"/>
  <path d="${VISOR}" fill="none" stroke="url(#${id}-rim)" stroke-width="18"/>
  <clipPath id="${id}-visor"><path d="${VISOR}"/></clipPath>
  <g clip-path="url(#${id}-visor)">
    <rect x="160" y="108" width="280" height="260" fill="url(#${id}-inside)"/>
    ${face(id)}
    <path d="${VISOR}" fill="none" stroke="#05070d" stroke-width="18" opacity="0.35"/>
    <g data-tint opacity="0">
      <rect x="160" y="108" width="280" height="260" fill="#000"/>
      <g fill="#fff">
        <circle cx="222" cy="184" r="2"/><circle cx="262" cy="300" r="1.4"/><circle cx="352" cy="168" r="1.6"/><circle cx="386" cy="276" r="2.2"/><circle cx="318" cy="222" r="1"/><circle cx="204" cy="262" r="1.2"/><circle cx="330" cy="330" r="1.3"/><circle cx="278" cy="150" r="1"/>
      </g>
    </g>
  </g>
  <path data-visor d="${VISOR}" fill="url(#${id}-glass)"/>
  <path d="M190 206 C196 166 224 140 262 130" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity="0.4"/>
  <path d="M184 238 L185 230" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity="0.4"/>
  <path d="M406 296 C396 316 380 330 362 338" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.22"/>`;

export const astronaut = (id: string) => `<svg class="astro" data-astronaut viewBox="0 0 600 700" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${id}-cloth" gradientUnits="userSpaceOnUse" x1="160" y1="300" x2="440" y2="680">
      <stop offset="0" stop-color="#f7f8fb"/><stop offset="0.55" stop-color="#dde0ea"/><stop offset="1" stop-color="#b2b8ca"/>
    </linearGradient>
    <radialGradient id="${id}-shell" cx="34%" cy="26%" r="82%">
      <stop offset="0" stop-color="#fff"/><stop offset="0.55" stop-color="#e3e6ef"/><stop offset="1" stop-color="#9aa1b6"/>
    </radialGradient>
    <linearGradient id="${id}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe3a3"/><stop offset="0.5" stop-color="#e3a54c"/><stop offset="1" stop-color="#9a6426"/>
    </linearGradient>
    <radialGradient id="${id}-inside" cx="50%" cy="38%" r="68%">
      <stop offset="0" stop-color="#46577f"/><stop offset="1" stop-color="#121829"/>
    </radialGradient>
    <radialGradient id="${id}-skin" cx="42%" cy="36%" r="72%">
      <stop offset="0" stop-color="#e2a87b"/><stop offset="0.65" stop-color="#cc8c61"/><stop offset="1" stop-color="#ac6e49"/>
    </radialGradient>
    <linearGradient id="${id}-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2328"/><stop offset="1" stop-color="#120d10"/>
    </linearGradient>
    <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#bfe0ff" stop-opacity="0.2"/><stop offset="0.45" stop-color="#bfe0ff" stop-opacity="0.02"/><stop offset="1" stop-color="#ffb978" stop-opacity="0.14"/>
    </linearGradient>
  </defs>
  <g class="astro__float">
    <!-- Tether -->
    <path d="M200 478 C118 478 96 540 122 590 C152 648 92 690 14 662" fill="none" stroke="#565d72" stroke-width="12" stroke-linecap="round"/>
    <path d="M200 478 C118 478 96 540 122 590 C152 648 92 690 14 662" fill="none" stroke="#c9cedd" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 12"/>

    <!-- Life-support pack -->
    <rect x="178" y="338" width="244" height="188" rx="46" fill="#969db2" stroke="#6b7184" stroke-width="3"/>
    <rect x="190" y="350" width="34" height="164" rx="17" fill="#b7bdcc"/><rect x="376" y="350" width="34" height="164" rx="17" fill="#7f869b"/>

    <!-- Legs -->
    ${limb('M262 522 L236 578 L230 616', 70, id)}
    ${limb('M338 522 L372 568 L386 606', 70, id)}
    ${cuff(230, 614, 6, 76)}
    ${cuff(385, 603, -18, 76)}
    ${boot(228, 634, 8, id)}
    ${boot(392, 622, -18, id)}

    <!-- Resting arm -->
    ${limb('M232 420 L178 456 L164 506', 64, id)}
    ${cuff(163, 510, 14, 70)}
    <g transform="translate(157 534) rotate(16)" fill="#aab0c0" stroke="#6b7184" stroke-width="3">
      <rect x="10" y="-14" width="20" height="38" rx="10" transform="rotate(-24 20 0)"/>
      <path d="M-27 -14 H23 C29 6 27 32 14 42 C4 50 -14 48 -23 38 C-32 26 -32 4 -27 -14 Z"/>
      <path d="M-14 24 V40 M0 28 V44" fill="none" stroke-linecap="round"/>
    </g>

    <!-- Waving arm: the forearm swings from the elbow. -->
    ${limb('M366 420 L458 440', 66, id)}
    <g class="astro__wave">
      ${limb('M458 440 L506 356', 62, id)}
      ${cuff(509, 350, 30, 70)}
      <g transform="translate(524 322) rotate(20)" fill="#aab0c0" stroke="#6b7184" stroke-width="3" stroke-linejoin="round">
        <rect x="-44" y="-18" width="19" height="42" rx="9.5" transform="rotate(-40 -34 3)"/>
        <rect x="-26" y="-55" width="17" height="44" rx="8.5" transform="rotate(-9 -17 -10)"/>
        <rect x="-8" y="-61" width="17" height="48" rx="8.5"/>
        <rect x="10" y="-54" width="17" height="44" rx="8.5" transform="rotate(10 18 -10)"/>
        <path d="M-28 -20 C-10 -28 16 -26 28 -17 C32 2 28 22 18 30 H-18 C-30 20 -34 0 -28 -20 Z"/>
        <path d="M-14 4 C-4 12 8 12 18 4" fill="none" stroke="#d9dce6" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>
    <circle cx="458" cy="440" r="30.5" fill="url(#${id}-cloth)"/>
    <path d="M446 432 Q458 444 474 436" fill="none" stroke="#b9bfce" stroke-width="3" stroke-linecap="round"/>

    <!-- Torso -->
    <path d="M234 376 C258 364 342 364 366 376 C394 400 402 466 392 520 C380 552 220 552 208 520 C198 466 206 400 234 376 Z" fill="url(#${id}-cloth)" stroke="#7d8497" stroke-width="3"/>
    <path d="M208 512 C250 532 350 532 392 512 L389 532 C350 554 250 554 211 532 Z" fill="#8c93a6" stroke="#6b7184" stroke-width="2.5"/>
    <rect x="283" y="522" width="34" height="22" rx="6" fill="#e3a54c" stroke="#9a6426" stroke-width="2.5"/>
    <path d="M232 396 C246 430 248 470 240 508 M368 396 C354 430 352 470 360 508" fill="none" stroke="#b9bfce" stroke-width="3" stroke-linecap="round"/>
    <!-- Chest unit -->
    <rect x="252" y="420" width="96" height="70" rx="14" fill="#c7ccd9" stroke="#6b7184" stroke-width="3"/>
    <rect x="262" y="430" width="76" height="28" rx="6" fill="#131a2b"/>
    <path d="M266 445 H283 L289 436 L296 452 L303 441 L308 445 H334" fill="none" stroke="#63e6a4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="272" cy="474" r="7" fill="#f08a4b"/><circle cx="295" cy="474" r="7" fill="#6fb2ff"/><rect x="311" y="469" width="26" height="10" rx="5" fill="#6b7184"/>

    <circle cx="420" cy="432" r="21" fill="#1d2437" stroke="#e3a54c" stroke-width="4"/>
    <text x="420" y="438" text-anchor="middle" font-family="'Martian Mono Variable', monospace" font-size="17" font-weight="700" fill="#fff">RT</text>

    <!-- Neck ring -->
    <ellipse cx="300" cy="386" rx="112" ry="27" fill="#aab0c0" stroke="#6b7184" stroke-width="3"/>
    <ellipse cx="300" cy="380" rx="98" ry="19" fill="#d5d9e4"/>

    ${helmet(id)}
  </g>
</svg>`;
