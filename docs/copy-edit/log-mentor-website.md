# Edit log: A mentor's website (`site/src/content/mentor-website.ts`)

Written 7 December 2026 against `docs/STYLE.md` and
`docs/case-study-kit/RULES.md`, with `sailrock.ts` and `futures.ts` as the
references: a practice wall credited to two makers, with flat screenshots
and no MacBook mockup. A new study, so no before and after table. This log
records where each number comes from and what the checklist found.

Written for readers whose first language is not English: one idea per
sentence, common words, active voice, Polish interface text translated in
parentheses on first use.

## Sources

Before: https://krzysztofkwiecien.com (WordPress), measured on 7 December
2026 with Playwright and Chromium. After: https://krzysztofkwiecien.vercel.app,
from the repository `Konstancja-Tanjga/krzysztofkw`, branch
`claude/peaceful-brahmagupta-hmytmw`.

| Statement | Source |
| --- | --- |
| Booking button 2 783 px down on a desktop, 4 012 px on a phone | Top of the "Zamawiam rozmowę" link plus `scrollY`, at 1440 by 900 and 390 by 844 |
| "Almost five screens down" | 4 012 px ÷ 844 px = 4.75 screens |
| No H1 and no H2 | `document.querySelectorAll('h1')` and `('h2')` both return 0; every heading is an H3 |
| Nine exclamation marks on the page | Count of `!` in `document.body.innerText` at 1440 px: 9 (10 at 390 px, where one block repeats) |
| 18 of 21 links and buttons under 44 px on a phone | Visible `a` and `button` elements at 390 by 844 with a width or height under 44 px |
| No alternative text on either photograph | Both `img` elements on the home page have an empty `alt` |
| No meta description | `meta[name=description]` absent |
| Montserrat, Playfair Display, italics | Computed `font-family` of headings, paragraphs, and links; the quotes are set in italic Playfair |
| "linkedin" opens linkedin.com; "strona główna" opens the About page | `href` of the footer links: `https://linkedin.com/` and `https://krzysztofkwiecien.com/o-mnie/` |
| Credentials at the bottom | Order of sections in the full-page screenshot, `old-desk-full` in the scratch set |
| Contrast 13.1:1 and 5.9:1 | `brand.html` in the site repository: #23304F and #5B6579 on white |
| Hanken Grotesk 300, 400, 500, scale 1.25 from 18 px | `assets/style.css`, the token header |
| Sections 96 to 168 px apart | `--section: clamp(96px, 12vw, 168px)` |
| Touch targets of 44 px | Commit `1c25519`, "Mobile: cele dotykowe 44 px" |
| Three redirected addresses | `.htaccess` and `vercel.json` in the site repository |
| November to December 2026 | First commit 3 November 2026; handover package 3 December 2026 |
| "His administrator received the files in December 2026" | The package was sent to the client on the day of writing for his administrator; the upload itself is not confirmed |

## Claims left out on purpose

- Any number about bookings or visits. Nothing was measured before or after.
- "Calendly reads his Outlook calendar." The client connected a calendar,
  but the conflict check was not verified, so the page says only that
  Calendly shows his free times.
- The questions in the hero as "the questions he asks". They are written
  in his voice and he accepted them; the page says "questions of the kind
  he asks".

## Checklist

- Sentence-style headings; captions end with a period.
- Serial comma; British spelling (colour, centre); no em dashes, arrows, or
  slashes in prose; thin space in 2 783 and 4 012.
- No "there is", "screenshot of", hedges, or marketing adjectives.
- `npm run check` and `npm run build` pass. No horizontal scroll at 1440,
  1024, and 390. Every chapter id resolves.
