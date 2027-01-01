# Portfolio rebuild: plan and progress

Read this whole file before working. Update **Progress** at the end of your phase so the next session can resume.

## Goal
A space-themed, scroll-driven portfolio, structured like https://nesilnoble.com/ (full-screen scenes in a rounded frame,
film grain, huge type, a character you zoom into, a position ruler) with **original** art and copy. Copy nothing from it.

## Fixed decisions
- **Black only.** One dark theme, black background in every scene, no light mode or theme toggle. White and grey type.
  Colour comes only from planets, illustrations and screenshots. Each scene differs by composition, not background.
- Vite + plain TypeScript. GSAP (ScrollTrigger) and Lenis are installed. No UI framework.
- All copy lives in `src/content.ts`.
- Location: Pune, India. Character: a cartoon astronaut of Rishit, wearing glasses (photo: `public/portrait.jpg`).

## Scenes
1. Launch: huge name, waving astronaut, eyes follow the cursor. Scrolling zooms through the visor.
2. Hello: short intro, photo in a porthole.
3. I build systems: a satellite assembles: machine data → MQTT → MongoDB → MCP server → Aira.
4. What I believe: a few big lines, e.g. "I don't trust ~~done~~. I trust checks."
5. Based in Pune: city skyline, rocket passing.
6. Selected work (sideways scroll): InvoiceIQ, CrewLoop, WhisperNet, Amoeba.
7. Client work: FRIDA Health, Amulya Builders. Then "also built": RDox.
8. Flight log: Dalnex, Smarrtif AI, education, skills.
9. Contact: astronaut returns; email (with copy), GitHub, LinkedIn, X, resume.

Navigation: bottom ruler shows position and jumps between scenes; header has Work, About, Contact, Resume.
Case studies slide open over the page and keep a shareable URL (`work/case.html?p=<slug>` must still work).
Phones and `prefers-reduced-motion`: a normal vertical page with the same content. No content may depend on animation.

## Links (every project shows its live link; own projects also show GitHub)
| Project | Live | GitHub |
|---|---|---|
| InvoiceIQ | https://invoiceiq-gamma.vercel.app | https://github.com/iamrishit8/invoice-iq |
| CrewLoop | https://iamrishit8.github.io/crewloop/ and https://www.npmjs.com/package/crewloop | https://github.com/iamrishit8/crewloop |
| WhisperNet | https://whispernet-ten.vercel.app | https://github.com/iamrishit8/whispernet (private repo: label "GitHub (private)") |
| Amoeba | https://amoeba-ten.vercel.app | https://github.com/iamrishit8/amoeba |
| RDox | https://rdox-theta.vercel.app | https://github.com/iamrishit8/rdox (private repo: label "GitHub (private)") |
| FRIDA Health | https://fridahealth.org | none (client code is private) |
| Amulya Builders | https://amulyaconstructions.com | none (client code is private) |

## Facts to get right
- Source of truth: `public/resume.pdf`, then each repo's README (read with `gh api`).
- InvoiceIQ demo needs **no sign-up or access code** (current `limits` text is wrong). Free models, 50 requests a day shared.
- CrewLoop: the 43% saving is versus running every agent on Opus. Versus a plain session it costs 1.85x with no better pass rate. Keep both.
- Do not invent numbers, features or quotes.

## Rules
- Work on `main` only. Never create branches. Never force-push.
- Commit after each feature; push to `origin main` at the end of the phase. `main` auto-deploys, so only push when
  `npm run build` passes and the site is complete and usable.
- Commit messages end with: `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`
- Stage files by name. Never commit `2201D5B4-*.PNG` or `Claude outputs/`, and never delete them.
- Verify in a real browser (playwright-core with `channel: 'chrome'`, installed outside the repo). Look at screenshots at
  1280x800 and 390x844. Use `vite preview --host 127.0.0.1`. Stop only servers you started, and keep scripts under ~1 minute.

## Phases (each one leaves a complete, deployable site)
1. **Black foundation and content.** Black-only theme, all nine scenes as ordinary vertical sections with full content
   and links, fact fixes, case-study slide-over.
2. **Scroll experience.** Rounded stage, grain, starfield, pinned scene transitions, sideways work scene, ruler,
   phone and reduced-motion fallback.
3. **Illustrations.** Astronaut (inline SVG), visor zoom, satellite pipeline, Pune skyline and rocket, contact return.
4. **Polish and QA.** Retake outdated screenshots (1440x900 WebP), keyboard and focus, link check, performance,
   social preview tags and image, README.

## Progress
- [x] Phase 0: `main` is the default and only branch; dependencies installed.
- [x] Phase 1: black theme, nine scenes, content fixes, case-study slide-over.
- [x] Phase 2: stage, grain, starfield, scroll transitions, sideways work scene, ruler, fallbacks.
- [x] Phase 3: astronaut and visor zoom, satellite pipeline, Pune skyline and rocket, contact return.
- [x] Phase 4: screenshots retaken where the live sites had changed, keyboard and focus, link check, off-screen
  animations paused, social preview image and tags, README, layout fixes. All phases are done.

## Notes for Phase 2 (from Phase 1)
- `index.html` has one `section.scene#<id>` per scene: `launch, hello, systems, beliefs, pune, work, clients, log, contact`.
  `src/home.ts` fills `[data-slot="<id>"]` inside each from `src/content.ts`, so set up ScrollTrigger after that runs,
  and refresh it after fonts and images load (`scrollToHash()` also needs to respect pinning).
- Hooks: `[data-track]` (the four work panels, `article.feature`), `.pipe li[data-step]`, `.creed[data-line]`,
  `.porthole`, `[data-art="launch"]` (holds the temporary Saturn; the astronaut replaces it in Phase 3).
- Case studies: `src/casePanel.ts` is a modal `<dialog class="panel">` with `data-lenis-prevent`. Stop Lenis on the
  `casepanel:open` window event and restart it on `casepanel:close`. It uses `history` state, so any ruler or scene
  navigation should use `replaceState` or plain hash links, and not overwrite the state while the panel is open.
- URLs built in scripts are absolute (`root` in `home.ts`) because the panel changes the address. Keep that for new assets.
- Scene min-heights subtract the sticky header: 65px, or 101px at 640px and below. Change them with the rounded stage.
- The header has Work, About (`#hello`), Contact and Resume.
- Deploys: Vercel's production branch is `main`, confirmed working on 1 Jan 2027. A push to `main` updates
  https://rishit-portfolio-psi.vercel.app.

## Notes for Phase 3 (from Phase 2)
- `src/stage.ts` (frame, grain, stars), `src/scroll.ts` (GSAP and Lenis), `src/ruler.ts`. `html.stage` is set at
  861x560 and up; `html.motion` only when that holds and reduced motion is off. Style illustrations for all three
  cases: plain page, stage without motion, stage with motion.
- Visor zoom: put the astronaut in `[data-art="launch"]` and mark the visor `data-visor`. `launch()` in `scroll.ts`
  scales the art around that element's centre to 9x and fades it. It measures once per build, so the visor must
  have its size at build time (inline SVG with a `viewBox`). Keep pointer-driven eye movement on inner elements,
  not on the art box that GSAP transforms.
- A scene is pinned only if it fits between the header and the ruler. Keep every full scene within that at 1280x650
  (517px tall), or it silently loses its pin. Check `.pin-spacer > [data-scene]` lists launch, systems, beliefs, work.
- Satellite pipeline: `reveal()` already pins `#systems` and steps through `[data-step]`. Extend that timeline.
  A ruler jump lands at the end of the pin, so the end state must be the assembled one. Without motion, draw it assembled.
- Pune and contact are not pinned; they only fade. The rocket and astronaut must not be needed to read them.
- Anything built inside `build()` is reverted and rebuilt on resize. Never fade with `autoAlpha` or `visibility`,
  which would take links out of the tab order.

## Notes for Phase 4 (from Phase 3)
- Art is inline SVG from TypeScript: `src/astronaut.ts` (used twice, `launch` and `contact`, ids prefixed),
  `src/satellite.ts`, `src/pune.ts` (skyline and rocket). `src/eyes.ts` turns the eyes and head to the cursor
  (not on touch, not with reduced motion). CSS animations (float, wave, blink, flame) sit inside
  `prefers-reduced-motion: no-preference`.
- `initScroll` runs after the art is in the page. The launch zoom needs `[data-visor]` and `[data-tint]`.
- Social preview image: a screenshot of the launch scene at 1200x630 would work; there is no `og:image` yet.
- Performance: the looping SVG animations also run off screen. Measure before changing them.
- On very short stage windows (620px high and under) the satellite is hidden so the pipeline can still pin.
  At 861x560 the sideways work scene does not pin and stays stacked.
- Not yet checked: Safari, Firefox and a real phone. Checks so far were in Chrome.
- Rishit has not reviewed the likeness yet; the face is in `face()` in `src/astronaut.ts`.

## Notes after Phase 4
- Retaken from the live sites: InvoiceIQ (all three, its design changed), RDox (both), CrewLoop `top`, Amoeba `home`.
  Kept: WhisperNet (all but the sign-in page need a login), FRIDA, Amulya, and the shots that had not changed.
- Checked in Chrome, and in Playwright's WebKit and Firefox builds (which predate the current Playwright, so use a
  matching `playwright-core`). Not checked: Safari itself or a real phone.
- Link check: all live. LinkedIn (999) and npmjs.com (403) refuse scripts. The two "GitHub (private)" links give
  GitHub's 404 to visitors who are not signed in with access.
- Looping drawings pause off screen (`restOffscreen()` in `src/stage.ts`). Add any new looping one to its selector.
- Closing a case study relies on `history.scrollRestoration` and returns focus to the link (`src/casePanel.ts`).
- Rishit has still to review the astronaut's likeness (`face()` in `src/astronaut.ts`).
