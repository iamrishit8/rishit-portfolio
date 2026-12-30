# rishit-portfolio

The personal site of Rishit Thakur, a software engineer working across backend systems and AI agents.
One long scroll-driven page with a space and physics theme, light and dark modes, and a slide-up case study for every project.

## What is on it

| Section | Content |
|---|---|
| Launch | Name, one-line pitch, animated starfield |
| Hello | Short bio and portrait |
| Systems | What I build at Dalnex: MQTT ingestion, aggregation, an MCP server, and the Aira chatbot |
| Decisions | Six design decisions from the projects, each with the reasoning |
| Missions | Six projects as a horizontal card track, each opening a case study with screenshots |
| Flight log | Experience and education |
| Elements | The toolkit as a periodic table, grouped by languages, runtimes, interface, data, AI and tools |
| Contact | Email, links, resume |

## Stack

- Vite and vanilla TypeScript, as a multi-page build (`index.html` and `work/case.html`)
- GSAP 3 (ScrollTrigger, SplitText, MotionPath) and Lenis for scroll
- Plain CSS with design tokens. Black and white only; the colour comes from the planets
- Monospace type from Google Fonts: Martian Mono, IBM Plex Mono and Space Mono

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, then production build into dist/
npm run preview    # serve dist/
```

## Structure

```
index.html           homepage markup
work/case.html       case study template (work/case.html?p=<slug>)
src/data/content.ts  all copy: site, projects, experience, decisions, stats, toolkit
src/render.ts        builds the lists on the homepage from content.ts
src/case.ts          builds a case study page from content.ts
src/sections/*.ts    one animated section per file
src/ui/*.ts          theme, starfield, ruler, cursor, viewer
src/styles/*.css     tokens, base, sections, case
public/              portrait, favicon, resume.pdf and shots/ (project screenshots)
```

## Add or change a project

Everything on the cards and the case page comes from one object in `src/data/content.ts`:

```ts
{
  slug: 'my-project', no: '07', title: 'My Project', tagline: '...',
  year: '2026', role: '...', status: 'Live',
  stack: ['TypeScript'], summary: '...', built: ['...'],
  metrics: [['100%', 'label']],
  links: [{ label: 'Source', href: 'https://github.com/...' }],
  image: 'shots/my-project/cover.png',          // optional card and case cover
  screens: [{ src: 'shots/my-project/a.png', caption: '...' }], // optional gallery (shown when more than one)
  note: '...',                                   // optional caveat under the overview
}
```

Put images in `public/shots/<project>/`. A project without `image` gets a drawn planet placeholder.
The "/ 06" counter and the stats strip update from the data. Keep screenshots under about 300 KB.

## Deploy

`npm run build` writes a static site to `dist/`. Asset paths are relative (`base: './'`), so it works on any static host or sub-path
(Vercel, Netlify, GitHub Pages).

## Motion and accessibility

With `prefers-reduced-motion`, pinned sections, scrubbed animation and smooth scroll are turned off and the project track becomes a plain swipe row.
