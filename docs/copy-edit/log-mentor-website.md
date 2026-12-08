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

Screens and numbers of the old site come from its own English version,
https://krzysztofkwiecien.com/en/for-you/ (WordPress), measured on
7 December 2026 with Playwright and Chromium at 1440 by 900 and 390 by 844.
The Polish version has the same layout and faults; where it differs, the row
says so. The new site has no English text yet, so its screens are the
Google Translate view of https://krzysztofkwiecien.vercel.app, deployed from
commit `c41a20c` of `Konstancja-Tanjga/krzysztofkw`, with the Google toolbar
hidden. For the booking panel and the EN panel, the screenshot script
switched off the site's translated-page shortcut, so the panels show as they
do on the Polish page. File names below are in the site repository.

### The old site

| Statement | Source |
| --- | --- |
| Booking button 2 713 px down on a desktop, 4 109 px on a phone | Top of the “Start the conversation” link plus `scrollY`, on `/en/for-you/` |
| 4.9 phone screens; “almost five screens down” | 4 109 px ÷ 844 px = 4.87 screens, shown to one decimal |
| The button opens a contact page with his email address; the contact page has no booking (chapter 07, phone pair) | `/en/contact/` and `/kontakt/`: no `form`, no `input`; the contact link is `mailto:kkwiecienhr@outlook.com` |
| No H1 and no H2; every heading is an H3 | `document.querySelectorAll('h1')` and `('h2')` return 0 |
| Three equal blocks on the first screen | “For You!”, “For your business!”, and the photograph, in three columns of one row at 1440 px |
| The two blocks swap places on a click | At 1440 px, “For You!” starts at x = 100 px on `/en/for-you/` and at x = 533 px on `/en/for-your-business/`; “For your business!” moves from 534 px to 100 px. The Polish pages behave the same |
| Two sub-pages, one for each audience, with the same blocks in a different order | `/en/for-you/` and `/en/for-your-business/`; see the row above |
| Montserrat, Playfair Display, and italic quotes | Computed `font-family` of headings, paragraphs, and quotes |
| Green appears once, on one word | One green word in the benefits heading; no other green text or fill on the page |
| Credentials at the bottom | The last content block before the footer lists the ICF and Hogan credentials |
| Quotes cut short behind “See more” | Each quote ends with “…” and a “See more” link |
| “linkedin” opens linkedin.com | `href` of the footer link: `https://linkedin.com/`, in both languages |
| In the Polish version, “strona główna” opens the About page | `href` of that footer link: `https://krzysztofkwiecien.com/o-mnie/`. In English, “main page” is correct |
| 18 of 21 links and buttons under 44 px on a phone | Visible `a` and `button` elements at 390 by 844 with a width or height under 44 px |
| Green unexplained; no priority between slogans, offer, and credentials; “I did not know where to start”, “what to read first”, “I lost track” | Konstancja's reading of the page as a first-time visitor, 7 December 2026; stated as her experience, not as a measurement |
| No alternative text on either photograph; no meta description | Both `img` elements have an empty `alt`; `meta[name=description]` is absent |

### The new site

| Statement | Source |
| --- | --- |
| 33 years in HR | `index.html`, the facts strip, as corrected by the client in `e5222f3` |
| Five questions rotate | `assets/app.js`, `QUESTIONS`, five entries |
| 45 minutes beside the booking button | `index.html`, the hero; the Calendly event is set to 45 minutes by the client |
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
| “I sent the handover files to the client in December 2026” (earlier wording, replaced by the launch on 8 December 2026) | The package from `f563bad`, rebuilt after `c41a20c`, sent by Konstancja through a Google Drive link in December 2026. The upload by his administrator is not confirmed |

### The launch (chapter 08)

| Statement | Source |
| --- | --- |
| Launched on his hosting on 8 December 2026 | MyDevil SSH terminal, 8 December 2026, about 17:37: `public_html` renamed to `public_html_wordpress_stary`, the package unpacked into `public_html`. Recorded in the README of the site repository, `98f702e` |
| 7 105 files and folders, 13 database tables | `tar -tzf … \| wc -l` returned 7105; `grep -c "CREATE TABLE"` on the dump returned 13; the dump ends with “Dump completed on 2026-12-08 17:23:36” |
| Both copies downloaded and checked against the server | `ls -l` on the Mac: 70 442 184 and 2 134 083 bytes, the same as on the server; the same line count and table count |
| One command to go back | The rollback in the site README: two `mv` in one line |
| No changes to the domain and email | Nothing was changed at home.pl or in the DNS zone; MX stays `mail76.mydevil.net`. His email is on Outlook |
| Checks after the switch | `curl` from Konstancja's Mac, 8 December 2026: 200 on `/` and `/polityka-prywatnosci/`; 301 on the three sub-pages, the blog, `/test-3/`, `/tag/…`, and `/author/…`; 302 on `/en/`; 404 on `/wp-admin/` and `/wp-login.php`; http to https 301; certificate for krzysztofkwiecien.com valid to 10 February 2027; `index.html` and `assets/app.js` identical to the repository. Calendly checked by Konstancja in a browser |
| “Finding it took most of a day” | The search for the hosting login on 8 December 2026: the agency, MyDevil support, and the client, from the morning until about 17:00 |
| Screens | Crops of the MyDevil SSH terminal; the account login and the database name pixelated |

## Claims left out on purpose

- Any number about bookings or visits. Nothing was measured before or after.
- “Calendly reads his Outlook calendar”, and “only his free times”. The
  client connected a calendar, but the conflict check was not verified.
- The questions in the hero as “the questions he asks”. They are written
  in his voice and he accepted them; the page says “questions of the kind
  he asks”.
- That his administrator received or uploaded the files. Konstancja did
  the upload herself on 8 December 2026.

## Review, 7 December 2026

Two review passes ran before the pull request (7 December 2026) (rules compliance, and
comments with this log). Fixed: the Outcome row, the order comment in
`index.ts`, the “Period and team” row in “In short”, unsourced numbers,
three overstated claims, two untranslated Polish strings, and four idioms.

## Checklist

- Sentence-style headings; captions end with a period.
- Serial comma; British spelling (colour, centre); no em dashes, arrows, or
  slashes in prose; thin space in 2 713 and 4 109.
- No “there is”, “screenshot of”, hedges, or marketing adjectives.
- `npm run check` and `npm run build` pass. No horizontal scroll at 1440,
  1024, and 390. Every chapter id resolves.

## Tone pass, 8 December 2026

At Konstancja's request, before the client reads the study: it shows how
she works, not a judgement of the old site or of the agency that built it.
Added the “Approach” row; “Problem” became “Starting point”, in the first
person; chapter 01 reads as a first visit; findings renamed without blame
(“Broken links” to “Links that lead elsewhere”, “Missing basics” to “Basics
to add”, “A colour from nowhere” to “An orange the logo does not explain”);
the exclamation-mark count left out; the lesson about text corrections no
longer points at the client.

## Launch chapter, 8 December 2026

Added chapter 08, “Launch on his hosting”, and renumbered “What I would do
differently” to 09. The Outcome row, the Role and My role rows, and the
Live and Before rows now say the site is live on krzysztofkwiecien.com.
The hosting lesson now names the late search for the login.

Checklist pass (docs/STYLE.md, section 6) on chapter 08: idioms replaced
for readers whose first language is not English (“beside the site”, “out
of public view”, “byte for byte”, “dump”); captions and the booking item
given a concrete subject and an active verb.

Metadata strip against “In short”: the strip had repeated the “Period and
team” row word for word, and the launch date appeared three times. The
strip now holds short facts (Role, Client, Made with, Live, Before,
Screens, Period), as on SailRock; the sentences, the team, and the launch
date stay in “In short”.

## EN button, 8 December 2026

At Konstancja's request, the EN button no longer opens a panel that says the
English version is in preparation. It opens the page in Google Translate at
once (site commit `80c04c6`, live on krzysztofkwiecien.com the same day).
The “English” tab in chapter 07 now shows the live page in Google
Translate, with the Google toolbar and the PL button, taken on 8 December
2026 at 1440 by 900, at 2x.
