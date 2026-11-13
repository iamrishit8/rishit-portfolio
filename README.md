# rishit-portfolio

Personal portfolio. One long scroll-driven page with a space / physics theme, dark and light themes, and a slide-up case study viewer.
Copy comes from Rishit's resume (November 2026). The portrait is still a monogram until a photo is added.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/
```

## Stack

- Vite + vanilla TypeScript (multi-page: `index.html` and `work/case.html`)
- GSAP 3: ScrollTrigger, SplitText, MotionPathPlugin
- Lenis for smooth wheel scrolling
- Plain CSS with design tokens. Strictly black and white ("Ink" dark, "Paper" light); the only colour is on
  celestial bodies, in their real hues (`--body-*` tokens)
- All-monospace type (Google Fonts): Martian Mono (display), IBM Plex Mono (body, italic accents), Space Mono (labels)

## How the scroll works

The page is one tall native-scroll document. Lenis smooths the wheel input and reports each scroll frame to ScrollTrigger.
Each section owns a GSAP timeline whose playhead is tied to how far you have scrolled through that section (`scrub`).
Some sections are **pinned**: they stay fixed on screen while their timeline plays, then release.

| Section | Effect |
|---|---|
| Launch | Reticle locks onto the name on load; on scroll the hero pins, the name zooms past and the starfield warps |
| Hello | Fade-up reveal |
| Systems | Pinned: orbit rings draw in, bodies appear, three statements step through |
| Laws | Each statement brightens word by word as it scrolls up |
| Missions | Pinned: vertical scroll moves the card track horizontally |
| Trajectory | Pinned: a rocket follows an SVG path (vertical curve on portrait screens) |
| Scale | Real-colour solar system to scale beside the Sun's limb; the row drifts sideways with scroll |
| Flight log | Experience and education timeline with a sticky heading |
| Elements | Staggered periodic-table grid of tools |
| Contact | Event-horizon ring, copy-email button, live IST clock |

Between Hello and Systems sits a two-row word marquee whose speed and direction follow scroll velocity.

Illustrations are inline SVG/CSS (no image files): Saturn, Mars and Orion (with a red Betelgeuse) in the hero, orbiting
portrait frame and atom, a Sun-centred orrery, a line diagram per law, a wave function, a real planet on each mission card,
Earth and Moon on the trajectory, a black hole with a spinning accretion disk, and tonight's moon phase in the footer.

Also: a faint dot grid, film grain, a canvas starfield with tinted twinkling stars and the occasional comet (speed follows scroll velocity), an altitude ruler on wide screens that
shows progress and jumps to sections, and a trailing cursor ring on mouse devices.
With `prefers-reduced-motion`, pins, scrubs and smooth scroll are turned off and the work track becomes a normal swipe row.

## Where to edit

- **Content**: `src/data/content.ts` (name, email, links, projects, experience, laws, stats, toolkit)
- **Resume**: `public/resume.pdf` (linked from the nav links, flight log and contact)
- **Colours / type scale**: `src/styles/tokens.css` (dark is the default, light is `[data-theme='light']`)
- **Placeholder images**: elements with class `ph` in `index.html`, `src/render.ts` and `src/case.ts`. Swap them for `<img>`.
- **Case studies**: one template, `work/case.html?p=<slug>`, rendered by `src/case.ts`

```
index.html           homepage markup
work/case.html       case study template
src/main.ts          boot order
src/scroll.ts        Lenis + ScrollTrigger wiring
src/render.ts        builds lists from content.ts
src/sections/*.ts    one file per animated section
src/ui/*.ts          theme, starfield, ruler, cursor, viewer, misc
src/styles/*.css     tokens, base, sections, case
```
