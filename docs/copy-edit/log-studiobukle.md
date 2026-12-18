# Edit log: An upholstery studio (`site/src/content/studiobukle.ts`)

Written 12 December 2026 against `docs/STYLE.md` and
`docs/case-study-kit/RULES.md`, with `mentor-website.ts` as the reference for
a client site built with Claude. A new study, so no before and after table.
This log records where each number and claim comes from.

Written for readers whose first language is not English: one idea per
sentence, common words, active voice, and Polish interface text translated
in parentheses on first use. The client's feedback is quoted in English
translation, with her consent of 11 December 2026.

## Sources

The old site is https://nadlesnym.pl (WordPress with the Kubio theme),
measured on 12 December 2026 with Playwright and Chromium at 1440 by 900 and
390 by 844, at 2x. The new site is the prototype in the private repository
`Konstancja-Tanjga/nadlesnym` at commit `909f8df`, served locally at the
same sizes, and deployed at https://studiobukle.vercel.app, now served at
https://studiobukle.pl (DNS at OVH changed 12.12.2026). The fabric clip
is a screen recording of the same page, cut to 19 seconds. From 19 December
2026 most "after" screens come from a later commit; see the update at the
end.

### The old site

| Statement | Source |
| --- | --- |
| 13 font families declared | `[...document.fonts]`, distinct `family`: Aboreto, Actor, Cardo, Cormorant, Cormorant Garamond, Inter, Lato, Manrope, Noto Serif, Open Sans, PT Serif, Poppins, Geist |
| Seven of them load | The same list filtered by `status === 'loaded'` |
| 12.7 MB video | `content-length: 12726145` of `wp-content/uploads/2026/11/Untitled-design-2.mp4`, the only `video` source, on desktop and phone |
| Grey bands at the sides of the video | The 1440 by 900 screenshot; the video is 1440 by 1440 with white bars in its vertical shots |
| 6 H1 headings | `document.querySelectorAll('h1')`: the name, Nasze usługi, Przykłady, O mnie, Realizacje, Porozmawiajmy o Twoim projekcie |
| 22 of 33 images with alternative text from a file name | `document.images`, `alt` matching a UUID fragment, a long number, or “Default Image” |
| Contact repeats Services | The text of `/contact/` and `/services/` is identical; only the titles differ |
| Title “Home - …”, description cut off | `document.title`; `meta[name=description]` ends in the middle of a sentence |
| Only button “Zadzwoń” | The first screen at 1440 by 900 and 390 by 844 |
| +34 in the phone field | The contact form, at both sizes |
| Broken image in the first example | The “Przykłady” section, first card |
| The client disliked the old name and style | The client's brief of 7 December 2026 |

### The new site and the identity

| Statement | Source |
| --- | --- |
| Four rounds, contents of each | `kierunki.html`, `kierunki-2.html`, `kierunki-3.html`, `kierunki-4.html`, and the decision notes of 7 to 8 December 2026 |
| Feedback quotes and what changed | The decision notes after each round; palette of round 2 has seven colours (linen, paper, graphite, chalk, jute, green, brass), round 3 has five |
| Full height chosen | Decision note of 8 December 2026 |
| Names tried, bukle chosen, bukle.pl taken | `nazwy.html`; WHOIS of bukle.pl on 9 December 2026; decision of 10 December 2026 |
| Brand book of 20 pages | `ksiega-znaku.html`, 20 `section.sheet` elements |
| Price tag 60 by 100 mm, three on A4; woven label 50 by 20 mm | `etykiety.html`; `assets/brand/metka-tkana-70x20mm.svg` (the label on 70 mm tape) |
| Contrast 14.5:1, 11.3:1, 5.5:1 | WCAG 2.1 relative luminance of #24231F, #1F3B2E, and #3F6694 against #F7F6F2 |
| 22 swatches (until 17 December; 76 since, see the update), pattern repeat of about 55 cm | `prototyp-bukle.html`: 22 `.sw` buttons; `chairTexture`, default repeat `.55` m |
| Phone layout changed after the client's feedback | Decision note of 9 December 2026 |
| The form that said “sent” | Review before PR #1 of the repository, fixed in commit `5d33c6f` |
| Photographs of finished work are stand-ins (until 17 December; see the update) | `realizacje.html` and the carousel used photographs from Pexels until the client sent her own |

## Checklist

Run against `docs/STYLE.md` section 6 and `RULES.md` section 9: no em
dashes, arrows, “screenshot of”, “there is”, or American spellings in the
content file; captions end with a period; `npm run check` and
`npm run build` pass; no horizontal scroll at 1440 and 390.

## Update, 19 December 2026: the client's corrections

The client sent her photographs, texts, and corrections on 17 December
2026. They are PRs #1 to #11 of `Konstancja-Tanjga/studiobukle`, merged on
17 and 18 December. The "after" screens are retaken at commit `6d53d40`,
served locally, with Playwright and Chromium (SwiftShader for WebGL) at
1440 by 900 and 390 by 844, at 2x: the cover, the areas, finished work on
the home page, all finished work, the fabrics on the armchair, the sofa,
and the Roman blind, the phone screens except contact and the try-on tool,
the three new area pages on a desktop, and the reviews.

Kept from `909f8df` of `Konstancja-Tanjga/studiobukle-prywatne`: contact,
process, and the try-on tool, which did not change, and the fabric clip,
which shows the earlier set of 22 swatches. Its caption names no count and
no swatch.

The stamp says five pages: the home page, all finished work, and the three
area pages. The sitemap also lists the try-on tool, which chapter 06 shows,
and the privacy policy; they are not counted as content pages.

| Statement | Source |
| --- | --- |
| 58 photographs, 36 projects | PR #4 description; `realizacje.html` shows "36 realizacji" |
| Five projects on the home page | PR #4; the home carousel counter "1 z 5" |
| A page for each area | PRs #5, #6, #7: `renowacja.html`, `meble-na-zamowienie.html`, `dekoracje.html` |
| Drawings where she had no photographs | PR #5 (materials), PR #6 (headboard shapes) |
| Five curtain headings | PR #7; `dekoracje.html`, "Wykończenia zasłon" |
| Her text, portrait, two reviews | PR #1 |
| No diploma scan | PR #9 |
| Velour, wool, abstract; 22 to 76 swatches from producers | PR #3; `prototyp-bukle.html`: 76 `[data-rodzaj]` swatches, "76 tkanin" |
| No "to be completed" or "coming soon"; empty fields hidden | PR #8 |
| Loop on the progress line; blind without a bracket | PR #2 |
| Before and after off until pairs exist | PR #4: the sliders are off, and the “Tylko przed i po” switch hides, until there are pairs |
| Each project names the scope and the fabric | PR #8: the project dialog shows Scope, Fabric, and Interior; Project and Year went |
