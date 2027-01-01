# rishit-portfolio

The personal site of Rishit Thakur, a software engineer in Pune: a space-themed homepage that you
scroll through, and a case study page for each project.

Live: https://rishit-portfolio-psi.vercel.app

Vite and plain TypeScript, with GSAP (ScrollTrigger) and Lenis for the scroll effects. No UI framework.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck, then build into dist/
npm run preview  # serve the build
```

Pushing to `main` deploys to Vercel.

## Where things are

| File | What it holds |
|---|---|
| `src/content.ts` | All copy: projects, experience, skills, links, scene text |
| `index.html`, `src/home.ts` | The homepage: one section per scene, and the social preview tags |
| `src/scroll.ts` | Pinned and scrubbed scenes, the sideways work scene, `#hash` jumps |
| `src/stage.ts`, `src/ruler.ts` | The frame, grain and stars, and the position ruler |
| `src/astronaut.ts`, `src/satellite.ts`, `src/pune.ts`, `src/eyes.ts` | The drawings (inline SVG) |
| `src/caseView.ts`, `src/case.ts`, `src/casePanel.ts` | A case study, as its own page or slid over the homepage |
| `src/style.css` | The black theme and all layout |
| `public/shots/<slug>/` | Screenshots at 1440×900 WebP. The first one listed is the cover |
| `public/logos/` | Project logos, copied from each project’s own repo |
| `public/og.jpg` | The 1200×630 image shown when the site is shared |

## How it behaves

- Windows of 861×560 and up get the framed stage and the ruler. With motion allowed, some scenes pin
  and the work scene travels sideways.
- Phones and `prefers-reduced-motion` get an ordinary vertical page with the same content.
- Case studies keep their own address: `work/case.html?p=<slug>`.

## Changing things

- **Add a project:** add an object to `projects` in `src/content.ts` and put its screenshots in
  `public/shots/<slug>/`.
- **Move to another domain:** update the absolute URLs in the `<head>` of `index.html` and
  `work/case.html`. Link previews do not accept relative ones.
