# Edit log: World of Sketches (`site/src/content/sketches.ts`)

Written 25 December 2026 against `docs/STYLE.md` and
`docs/case-study-kit/RULES.md`, with `sky.ts` as the reference: a sister
course, credited to two makers. A new study, so no before and after table.

## Sources

The app's repository (private) at commit `e705554`, and the live site on
26 December 2026. First written at `8e5333d`, with 7 modules ready; updated on
26 December 2026, when module A8 was finished.

| Statement | Source |
| --- | --- |
| 8 of 16 modules ready, 40 lessons; paths of 8 and 7 modules and a final project | `content/moduly.json`; the live site's `/plan` |
| 63 instructional drawings | distinct `<schemat data-id>` in `content/moduly/**/*.md` |
| 14 masters, 39 plates (33 public domain, 6 CC0) | `content/mistrzowie.json`, `content/ryciny.json` |
| Checklists end the practical lessons | "Lista kontrolna" in 39 of 40 lessons |
| Six paints, pigment names, subtractive mixing, tone from 1 to 9 | `src/lib/kolor.ts` |
| Pine cone placed by the golden angle, 8 and 13 spirals | `src/lib/filotaksja.ts`, lesson A2.4 |
| Badge needs a photograph; photographs re-encoded, location removed | `src/lib/odznaki.ts`, `src/lib/prace.ts` |
| The assistant is switched off on the live site | `/api/asystent` answered 503, "not switched on yet", on 26 December 2026 |
| Credit: idea, plan, and content mine; design and code with Claude | the app's footer and `/o-projekcie` |
| I am the first student | the app's README: made for my own learning |
| Programme after Illustraciencia; Półtawski Nowy | `/o-projekcie` and the footer |
| Since 18 December 2026 | the repository's first commit |

## Pictures

The app at `8e5333d`, the plan and the herbarium at `e705554`, running locally
at 1440 px and 2x, set in `public/work/frames/macbook.webp`. The herbarium shows sample progress (five
modules marked as finished), and its caption says so. The clip moves the light
slider one step per frame at 30 fps, forward and back.
