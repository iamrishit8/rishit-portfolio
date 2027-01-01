# rishit-portfolio

Personal site of Rishit Thakur: one homepage and a case study page for each project.
Vite and plain TypeScript, no UI framework.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck, then build into dist/
```

| File | What it holds |
|---|---|
| `src/content.ts` | All copy: projects, experience, skills, links |
| `src/home.ts`, `src/case.ts` | Build the pages from that copy |
| `src/style.css` | The black theme and all layout |
| `public/shots/<slug>/` | Screenshots at 1440×900 WebP. The first one listed is the cover |
| `public/logos/` | Project logos, copied from each project’s own repo |

To add a project, add an object to `projects` and put its screenshots in `public/shots/<slug>/`.
