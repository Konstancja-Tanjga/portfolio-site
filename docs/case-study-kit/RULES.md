# Writing a case study

The rule set for every product case study on the portfolio, taken from the
APplus Analytics study (October 2026). A new study is built against this
file and the template beside it. The language rules live in
`docs/STYLE.md` and apply here unchanged.

## 1. Who reads it, and in what order

Three readers, three passes. The page has to work for each pass on its own.

| Pass | Reader | Time | What they take away |
| --- | --- | --- | --- |
| Skim | Hiring manager, recruiter | 30 seconds | Cover, "In short" (problem, user, how they work today), the three decisions, chapter headings |
| Read | Design lead, product manager | 5 minutes | Bullets, mockups, the three use cases |
| Verify | Engineer, the person who will ask "show me" | 15 minutes | Show more, folded diagrams, code, the prototype, the clips |

The rule that follows: every chapter has a surface a skimmer can read, and
everything below that surface is optional. Nothing that matters only lives
behind a click.

## 2. The section stack

The order is fixed, and it is set for the hiring manager (Konstancja,
20 December 2026): first the user's problem and why it is worth solving,
then the user and how they work today, then the decisions, the screens,
and how I work. Research, the audit, the design system, and the handoff
come after. A chapter may be dropped when the project has nothing to put
in it; a chapter is never renamed to sound bigger.

| N | Chapter | Block | What it must say |
| --- | --- | --- | --- |
| cover | Cover | `cover` with `layers` | What the product is, in one line, over the product's own screens blending through. Credit: role, company, year. |
| meta | Metadata strip | `MetaStrip` | Role, team, period, stack, launch, product context. Facts only, each traceable. No Users row: the user is in 00. |
| 00 | In short | `brief` | The brief card, in this order: What, The problem, Why it is worth solving, The user, How they solve it today, One constraint (business or technical), Where AI helps, The one number to move, My role, Outcome. Each row one or two short sentences in plain English; nothing the metadata strip already says. A row with nothing on record is dropped, not filled (Documents has no AI row). The number to move says whether it is measured. |
| 01 | Who it is for | `personas` | Two to four people, named by role, when the study has them. State of mind before task list. |
| 02 | Three decisions | `brief` | Decision 1 to 3, each with the screen that shows it taken (`shot`, a device export; the card crops the frame away) and a link to the chapter that argues it. |
| 03 | What it is | `passage` + `carousel` | One sentence on what it is, then every part of the application, one screen per slide. |
| 04 | How I work | `sheet` | The project's own drawing sheet: one requirement through the tools it passed, as tool windows on a conveyor line. |
| 05 | Design and sign-off | `tabs` of `shot` and `video` | The screens and flows as signed off, one per tab. A flow best watched is a `beside`: prose beside a phone-sized clip. |
| 06 | Use cases | `dossier` of `usecase` | One tile per area. Each unfolds to the right: screens, the use-case template, the rule it sets. |
| 07 | Discovery and research | `points` + folded `shot` | What was found, as bullets. Diagrams folded, opened on demand. |
| 08 | What the audit asked | `duo` with `hotspots` | The questions, as speech bubbles on the screens that provoked them. |
| 09 | First prototypes | `flow` | The sequence of what was tried, three to five stages, one sentence each. |
| 10 | Design system | `evolution` in a `fold`, or `exploded` | The system under the product. Reference: a first reading passes it by. |
| 11 | Handoff | `loop` + `flow` | What development receives and in what form. |
| 12 | Evidence | `stats` + `video` clips | What was measured, what was recorded. A result that was not measured is not stated. |
| 13 | What I would do differently | `joint` | A question set large, joined to its answers. A second `joint` for "What I will measure". |

Chapters are numbered in reading order, 00 upwards, with no gaps. Below
the use cases, the reference chapters (07 to 12) may follow the order the
project ran in: Documents shows its prototypes before its discovery, and
Elly its study, which is its evidence, before its discovery. The Figma
walls keep their old frame numbers; a study's header comment says so.

### Lead, metadata, and "In short" say different things

The top of a case page stacks three summaries: the lead under the title,
the metadata strip, and "In short". Each fact lives in one of them.

- **Lead:** one or two sentences that make the reader want the rest. No
  dates, team, or tools.
- **Metadata strip:** facts as short labels: role, company, team, period,
  launch, stack. No sentences about decisions.
- **In short:** the sixty-second page. It does not repeat the lead or a
  value from the strip. The Outcome row says what happened, not when; the
  date is in the strip.

A use case's maxim does not repeat its rule, and a dossier standfirst does
not restate the use-case title as a "Goal".

### Scroll, tabs, folds

The study is one scroll, read in order, and the chapters never become
tabs: a tab hides what is not chosen, most readers never choose, and the
chapters are a story whose later parts depend on the earlier ones. What
keeps the scroll short is a shorter story, not a hidden one. Three
controls do the rest, each in its place:

- `brief` in 00 is the problem and the user in one screen, for the reader
  who gives it sixty seconds; the decision shots follow in 02.
- `tabs` holds content of equal rank the reader picks between: the screens
  and clips of a sign-off, variants of one screen, before and after. Never
  a sequence.
- `fold` closes material a first reading can skip: the system's history,
  a long table, a method. The title says what is inside, the hint says how
  much.

The jump bar numbers the chapters, scrolls sideways when they do not fit,
and keeps the current one in view, so the map is there without the page
being cut up.

## 3. The use-case template

Every use case fills the same slots, in this order, and no others.

| Slot | Rule |
| --- | --- |
| id, title | `UC-01`. The title is the goal as a verb phrase: "Question a fragment of an analysis without derailing the analysis". |
| actor | A persona by number and role. The `note` says the state of mind, because the state of mind is the requirement. |
| trigger | What sets it off. Often doubt, success, or growth, not a task. |
| precondition | What must already exist. One sentence. |
| flow | Numbered steps. Each `text` is what happens; each `note` is why it is designed that way. At most seven steps. |
| exits | Two, and no third. A branch that can end ambiguously is not a branch. |
| postcondition | What is true afterwards, and what is deliberately not true. |
| why | The rejected alternative, named, and why it lost. |
| rule | One sentence the rest of the product obeys. The `ruleNote` names where else it applies. |

On the surface: actor, trigger, rule, exits. Behind "Show more":
precondition, flow, postcondition, why. The use case reads in ten seconds
and can still be checked step by step.

## 4. Images

- Every product screen is a MacBook mockup exported from the Figma file at
  2x, keyed and encoded as WebP at 1600, 2400 and full width. Flat
  screenshots are for diagrams and boards only.
- One mockup per claim. A screen that proves nothing is removed.
- A caption says what to look at and which rule it demonstrates, by id:
  "Graph view with the side sheet open (R2)". Never "screenshot of".
- Diagrams that explain rather than show are `folded: true` and open on
  demand. The reader asks for them; they are not imposed.
- Audit screens carry `hotspots`: the question in a speech bubble at the
  place on the screen that provoked it.
- A hero cover is `layers`: four to six screens of the product, cycling
  with opacity, so the cover says what the product is before the title does.

## 5. Motion

- Reveal once, on first scroll into view, then never again. Content is
  visible if the observer never fires.
- `prefers-reduced-motion` turns motion off, not down.
- Route changes animate opacity only. A transform on the route wrapper
  breaks every fixed element inside it.
- One sweeping effect per screen at most. Glow, scan, breathe and tilt are
  reserved for mockups; the text column has none.
- Horizontal overflow is clipped at the root (`overflow-x: clip`, never
  `hidden`, so sticky bars keep working). Tilt, 3D carousel slides and the
  aurora reach past the edge by design.
- Every card elevates on hover: 4px up, sand border, deep shadow. The same
  curve everywhere, `cubic-bezier(0.2, 0.7, 0.2, 1)`.

## 6. Writing

`docs/STYLE.md` governs. The rules that come up on every study:

- A passage over 60 words becomes one lead sentence with the key phrase in
  bold, then `points` of three to five bullets, each led by a bold claim.
- A maxim is one sentence, an assertion the chapter then earns. A
  standfirst says what is on the page, not what the chapter is about.
- A pull quote is at most 15 words. Its facts move to a passage.
- Serial comma. British spelling. No em dashes, no arrows, no slashes in
  prose. Arrows and dashes may appear inside code and rule ids.
- Numbers only when they change what the reader does, and each with a
  source. "Thirteen sessions of 45 minutes" needs the research log.
- Role and team as they were. "Team of two" where it was two. A title is
  the title on the contract.
- Period and team on every study: in the metadata strip, or as the last
  row of "In short" when the strip has no Team row.

## 7. Do

- Lead with the decision. The first bullet in every chapter is the one the
  skimmer must take.
- Name the rejected alternative in every use case and every rule.
- Give every rule an id and reuse the id in captions, folders and hotspots.
- Put the prototype beside the Figma file, and record the four clips from
  it: the branch applied, the side sheet reflow, the refused join, enlarge
  and restore.
- Keep deep links alive: every chapter id and every dossier id is a hash
  target.
- Run `npm run check` and `npm run build` before committing content.
- Commit the process documents and screenshots with the work, so the
  repository tells the story too.

## 8. Do not

- Do not write a chapter to fill a slot. Drop it.
- Do not state a result that was not measured, or a release that did not
  happen.
- Do not put the only copy of a fact behind "Show more".
- Do not use a flat screenshot where a mockup exists, or a mockup where a
  diagram is what explains.
- Do not animate the text column. Do not add a second sweeping effect to
  a screen that has one.
- Do not invent a persona, a quote or a number to make a chapter complete.
  Say what is on record.
- Do not let a chapter exceed one screen of text before the first image.
- Do not restyle a block for one study. If a block is missing, add it to
  the closed set in `types.ts` with a doc comment, and render it in one
  place.
- Do not use generic AI phrasing or generic AI visuals. Plain, specific,
  from the project.

## 9. Before publishing

1. `npm run check` passes: every asset resolves, tokens carry no colour.
2. `npm run build` passes, `tsc --noEmit` is clean.
3. No horizontal scroll at 1440, 1024 and 390.
4. Reduced motion shows every block.
5. Every image has a caption or an empty alt, never a filename.
6. Every chapter id opens from the jump bar and from a hash.
7. Umami events fire for lightbox, video and outbound clicks.
8. A grep for em dashes, arrows, "screenshot of", "there is", and
   American spellings returns nothing in the content file.
