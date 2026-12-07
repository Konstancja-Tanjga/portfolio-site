# Edit log: A mentor's website (`site/src/content/mentor-website.ts`)

Written 7 December 2026 against `docs/STYLE.md` and
`docs/case-study-kit/RULES.md`, with `sailrock.ts` as the reference for the
credit to two makers and `futures.ts` for a wall in the practice band. A new
study, so no before and after table. This log records where each number and
claim comes from and what the checklist found.

Written for readers whose first language is not English: one idea per
sentence, common words, active voice, and Polish interface text translated
in parentheses on first use.

## Sources

Before: https://krzysztofkwiecien.com (WordPress), measured on 7 December
2026 with Playwright and Chromium at 1440 by 900 and 390 by 844. After:
https://krzysztofkwiecien.vercel.app, deployed from commit `c41a20c` of
`Konstancja-Tanjga/krzysztofkw`. File names below are in that repository.

### The old site

| Statement | Source |
| --- | --- |
| Booking button 2 783 px down on a desktop, 4 012 px on a phone | Top of the “Zamawiam rozmowę” link plus `scrollY` |
| “Almost five screens down” | 4 012 px ÷ 844 px = 4.75 screens |
| The button opens a contact page with his email address | `/kontakt/` has no `form` and no `input`; its only contact link is `mailto:kkwiecienhr@outlook.com` |
| No H1 and no H2; every heading is an H3 | `document.querySelectorAll('h1')` and `('h2')` return 0 |
| The two blocks swap places on a click | At 1440 px, “Dla Ciebie!” starts at x = 100 px on `/` and at x = 533 px on `/dla-twojego-biznesu/`; “Dla Twojego biznesu!” moves from 534 px to 100 px |
| Green unexplained; no priority between slogans, offer, and credentials | Konstancja's reading of the page as a first-time visitor, 7 December 2026; stated as her experience, not as a measurement |
| Three equal blocks on the first screen | “Dla Ciebie!”, “Dla Twojego biznesu!”, and the photograph, in three columns of one row at 1440 px |
| Nine exclamation marks on the page | Count of `!` in `document.body.innerText` at 1440 px: 9 (10 at 390 px) |
| Three exclamation marks in the navy block on a phone | “Dla Twojego biznesu!”, “…najlepszych liderów!”, “Uwolnij ich potencjał!” |
| Montserrat, Playfair Display, and italic quotes | Computed `font-family` of headings, paragraphs, and quotes |
| Green appears once, on one word | “korzyści” in “Jakie są korzyści dla Ciebie?”; no other green text or fill on the page |
| Thirty-three years, the ICF credential, and the Hogan certification at the bottom | The last content block before the footer: “Coach Erickson College (członek ICF) … Certyfikowany asesor firmy Hogan”, and “ponad 30-letnie doświadczenie” |
| Quotes cut short behind “Zobacz więcej” | Each of the three quotes ends with “…” and a “Zobacz więcej” link |
| “linkedin” opens linkedin.com; “strona główna” opens the About page | `href` of the footer links: `https://linkedin.com/` and `https://krzysztofkwiecien.com/o-mnie/` |
| 18 of 21 links and buttons under 44 px on a phone | Visible `a` and `button` elements at 390 by 844 with a width or height under 44 px |
| No alternative text on either photograph; no meta description | Both `img` elements have an empty `alt`; `meta[name=description]` is absent |

### The new site

| Statement | Source |
| --- | --- |
| 33 years in HR | `index.html`, the facts strip, as corrected by the client in `e5222f3` |
| Five questions rotate | `assets/app.js`, `QUESTIONS`, five entries |
| 45 minutes, no obligation | `index.html`, the hero; the Calendly event is set to 45 minutes by the client |
| Four situations on each side, three bullets each | `assets/app.js`, `PATHS.ja` and `PATHS.firma`, four entries each, three items in each `b` |
| Contrast 13.1:1 and 5.9:1; 4.5:1 or more everywhere | `brand.html`: #23304F 13.1:1, #5B6579 5.9:1, and the lowest text colour #646E82 5.1:1 on white |
| Hanken Grotesk 300, 400, 500, scale 1.25 from 18 px | `assets/style.css`, the token header |
| Sections 96 to 168 px apart | `--section: clamp(96px, 12vw, 168px)` |
| Touch targets of 44 px | `1c25519`, “Mobile: cele dotykowe 44 px” |
| One H1, alternative text on every photograph | `index.html`: one `h1` in the hero; `alt` on `hero.jpg`, `o-mnie.jpg`, and `rozmowa.jpg` |
| Topic passed to Calendly as the first answer | `c3b99e5`; `assets/app.js`, the `a1` parameter |
| Three old addresses redirected; privacy policy moved; fonts from his server | `f563bad`: `.htaccess`, `vercel.json`, `polityka-prywatnosci/index.html`, `assets/fonts/` |
| His LinkedIn profile in the footer | `58ca1be` |
| EN opens Google Translate; in the translation, booking opens Calendly directly | `b41ea8c`, `2688f2c`, and `8855c1e` |

### The project

| Statement | Source |
| --- | --- |
| November to December 2026 | First commit 3 November 2026; handover package `f563bad`, 3 December 2026 |
| The client accepted the design and sent only text corrections | His messages to Konstancja: the decision to go ahead with the proposed direction and a document of text corrections (November 2026, applied in `e5222f3`), and “Mój polski tekst na stronę jest OK … Idziemy w kierunku publikacji tej wersji strony” (December 2026) |
| “I sent the handover files to the client in December 2026” | The package from `f563bad`, rebuilt after `c41a20c`, sent by Konstancja through a Google Drive link in December 2026. The upload by his administrator is not confirmed |

## Claims left out on purpose

- Any number about bookings or visits. Nothing was measured before or after.
- “Calendly reads his Outlook calendar”, and “only his free times”. The
  client connected a calendar, but the conflict check was not verified.
- The questions in the hero as “the questions he asks”. They are written
  in his voice and he accepted them; the page says “questions of the kind
  he asks”.
- That his administrator received or uploaded the files.

## Review, 7 December 2026

Two review passes ran before the pull request (rules compliance, and
comments with this log). Fixed: the Outcome row, the order comment in
`index.ts`, the “Period and team” row in “In short”, unsourced numbers,
three overstated claims, two untranslated Polish strings, and four idioms.

## Checklist

- Sentence-style headings; captions end with a period.
- Serial comma; British spelling (colour, centre); no em dashes, arrows, or
  slashes in prose; thin space in 2 783 and 4 012.
- No “there is”, “screenshot of”, hedges, or marketing adjectives.
- `npm run check` and `npm run build` pass. No horizontal scroll at 1440,
  1024, and 390. Every chapter id resolves.
