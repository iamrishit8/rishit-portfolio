/*
 * The satellite over the pipeline, in five parts that match the five steps. Drawn assembled; with
 * motion on, each `data-part` flies in from its `data-from` offset ("x y degrees") as its step lights.
 */
const cells = (x: number) => {
  let out = `<rect x="${x}" y="78" width="150" height="74" rx="6" fill="#16244a" stroke="#aab0c0" stroke-width="3"/>`;
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 2; r++)
      out += `<rect x="${x + 7 + c * 35}" y="${85 + r * 31}" width="31" height="27" rx="3" fill="url(#sat-cell)"/>`;
  return out;
};

export const satellite = `<svg class="satellite" viewBox="0 0 640 200" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="sat-cell" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6fb2ff"/><stop offset="0.5" stop-color="#2f63b8"/><stop offset="1" stop-color="#1d3a75"/>
    </linearGradient>
    <linearGradient id="sat-foil" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe3a3"/><stop offset="0.45" stop-color="#e3a54c"/><stop offset="1" stop-color="#8a5720"/>
    </linearGradient>
  </defs>
  <!-- 1. The body: where the readings start. -->
  <g data-part data-from="0 60 -14">
    <rect x="276" y="70" width="88" height="96" rx="14" fill="url(#sat-foil)" stroke="#7a4d1c" stroke-width="3"/>
    <path d="M280 94 H360 M280 142 H360" stroke="#fff3d2" stroke-width="3" opacity="0.6"/>
    <path d="M296 72 L288 94 M344 142 L356 164" stroke="#7a4d1c" stroke-width="2" opacity="0.6"/>
    <path d="M300 166 L292 184 H348 L340 166 Z" fill="#7f869b" stroke="#565d72" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <!-- 2 and 3. Solar wings. -->
  <g data-part data-from="-150 -20 -24">
    <path d="M238 115 H278" stroke="#aab0c0" stroke-width="9"/><circle cx="258" cy="115" r="8" fill="#d5d9e4"/>
    ${cells(90)}
  </g>
  <g data-part data-from="150 -20 24">
    <path d="M362 115 H402" stroke="#aab0c0" stroke-width="9"/><circle cx="382" cy="115" r="8" fill="#d5d9e4"/>
    ${cells(400)}
  </g>
  <!-- 4. The dish. -->
  <g data-part data-from="130 -6 40">
    <path d="M320 70 V48" stroke="#aab0c0" stroke-width="7"/>
    <path d="M280 22 C284 62 356 62 360 22 C334 34 306 34 280 22 Z" fill="#e3e6ef" stroke="#7d8497" stroke-width="3" stroke-linejoin="round"/>
    <path d="M320 40 V12" stroke="#7d8497" stroke-width="3"/><circle cx="320" cy="11" r="6" fill="#f08a4b"/>
  </g>
  <!-- 5. Aira: a face on the body, and a signal out. -->
  <g data-part data-from="0 0 0">
    <rect x="292" y="101" width="56" height="34" rx="12" fill="#131a2b" stroke="#fff3d2" stroke-width="2"/>
    <circle cx="308" cy="115" r="4" fill="#63e6a4"/><circle cx="332" cy="115" r="4" fill="#63e6a4"/>
    <path d="M311 123 Q320 129 329 123" fill="none" stroke="#63e6a4" stroke-width="3" stroke-linecap="round"/>
    <g fill="none" stroke="#63e6a4" stroke-width="4" stroke-linecap="round">
      <path d="M372 30 Q382 18 372 4"/><path d="M386 40 Q404 18 386 -4" opacity="0.65"/><path d="M400 50 Q426 18 400 -12" opacity="0.35"/>
    </g>
  </g>
</svg>`;
