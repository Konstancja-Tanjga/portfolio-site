# Edit log: World of Turtles (`site/src/content/turtles.ts`)

Written 25 December 2026 against `docs/STYLE.md` and
`docs/case-study-kit/RULES.md`, with `sky.ts` as the reference: a sister
course, credited to two makers. A new study, so no before and after table.

## Sources

The app's repository (private) at commit `2378f1d`.

| Statement | Source |
| --- | --- |
| 14 modules, 31 lessons, 24 species | `content/moduly.json`, `content/gatunki.json` |
| All lessons but one end with a quiz; 99 questions | `content/moduly/**/*.md`; the exception is `skorupa-i-szkielet/03-sprawdzian.md` |
| Every lesson lists its sources | `<zrodla>` in all 31 lesson files |
| 13 large scutes, 24 on the rim, the terrarium as the ground | `src/lib/skorupa.ts`, `src/components/Skorupa.tsx` |
| Pattern redrawn from Teksas | the home page's own text |
| 47 parts, 45 with a Latin name | `content/budowa-zolwia.json` |
| Cut, fade, layers, list of parts, fallback without WebGL, drawing only on change | `src/components/Model3D.tsx`, `src/lib/budowa/scena.ts` |
| Three animals from one shell function | `src/lib/budowa/zolw.ts` |
| Race: ten answers, four seconds, 3:00, 1:50, and 1:05, code of five characters | `src/lib/wyscig.ts` |
| Terrarium advice and its limits | `src/lib/terrarium.ts`, `src/lib/terrarium.test.ts` |
| 37 photographs from Wikimedia Commons, 3 of my own | `content/zdjecia.json` |
| Credit: idea and photographs mine; content, models, and code with Claude | the app's footer and `/o-projekcie` |

## Pictures

The app at `2378f1d`, running locally at 1440 px, set in
`public/work/frames/macbook.webp`. The shell map shows sample progress (seven
modules, twelve species), and its caption says so. The clip moves the model's
head slider one step per frame at 30 fps, forward and back.
