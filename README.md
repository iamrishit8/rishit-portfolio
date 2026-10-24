# rishit-portfolio

Personal portfolio. One long scroll-driven page with a space / physics theme, dark and light themes, and a slide-up case study viewer.
Every piece of copy and every image is a **placeholder** for now.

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
- Plain CSS with design tokens. Fonts: Instrument Serif, Geist, Geist Mono (Google Fonts)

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
| Elements | Staggered periodic-table grid of tools |
| Contact | Event-horizon ring, copy-email button, live IST clock |

Also: a canvas starfield behind everything (speed follows scroll velocity), an altitude ruler on wide screens that
shows progress and jumps to sections, and a trailing cursor ring on mouse devices.
With `prefers-reduced-motion`, pins, scrubs and smooth scroll are turned off and the work track becomes a normal swipe row.

## Where to edit

- **Content**: `src/data/content.ts` (name, email, links, projects, laws, stats, toolkit)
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
