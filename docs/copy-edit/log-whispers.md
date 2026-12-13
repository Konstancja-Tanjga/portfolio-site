# Edit log: Whispers of the Enchanted Tree (`site/src/content/whispers.ts`)

A new case study, 13 December 2026, written against `docs/STYLE.md`, `docs/case-study-kit/RULES.md`, and `docs/case-study-kit/CHECKLIST.md`. Konstancja asked for a separate case study, in English, that tells the story of part one and part two and shows the book in mockups.

## Structure

The RULES stack is applied with the chapters a picture book has facts for: 00 In short, 01 Part one as a book, 02 The cover, 03 Part two the story, 04 From an idea to a storyboard, 05 Layout sketches, 06 How it was made and by whom. No personas, use cases, handoff, evidence, or reflection are on record, so none is written. Chapter numbers were written for this page. The study first closed the `practice` band; it now opens its own, below.

## Sources

| Fact on the page | Source |
| --- | --- |
| Title, "2024 edition", credit line | The typeset title page and her cover file, `Watercolors/book mockup landscape/Whispers/cover.psd` |
| Part one plot and the verbatim story text | Her own story text file for part one, English version |
| Carousel captions | The scanned pages, `Watercolors/Whispers of the Enchanted Tree/` |
| Medium and frames | The scans: watercolour and ink, each page in a ruled frame |
| Part two plot, characters, feather, the bird as only witness | The part two script, agreed with Konstancja in the project thread, December 2026 |
| Hand storyboards up to spread 5b | Konstancja, in the project thread, 13 December 2026 |
| Who did what | The project thread: every story choice is hers; Claude proposed options, wrote the script from her choices, drew the storyboard sheet, layout sketches, and maze, cropped the scans, built the mockups, and typeset the cover |

No number appears on the page except the edition year and the spread numbers of the storyboard.

## Images

- `spread-01` to `spread-07`: her scans, cropped to the frame, set into an open-book mockup. `spread-01` pairs a typeset title page with the first painting; `spread-07` pairs the last painting with the author's text.
- `cover-wrap`: front, spine, and back, typeset from cover.psd (colour, type, layout), with `ptaszek.psd` on the front and `lornetka.psd` on the back. The charcoal is the background of the binoculars file, #404040.
- `cover-photo`: the composite of her own cover.psd mockup.
- `sketch-*` and `storyboard-sheet-01`: pages of the part two layout sketches and storyboard PDF, in Polish, as working documents. The captions say what each one shows.

## Checks

- `npm run check` and `npm run build` pass.
- Grep for em dashes, arrows, "screenshot of", "there is", "e.g.", and American spellings: clean.

## Moved to its own listing

On 13 December 2026 Konstancja asked for a new section, Books, after Watercolours. The study moved from `practice` to a new group, `books`, listed at `/books` (`site/src/pages/Books.tsx`), with a masthead link after Watercolours, a back link to Books, and a link preview page. A book that is alone on its listing offers no "Next project", rather than a link to itself.
