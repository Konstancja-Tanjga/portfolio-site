import type { MotifName } from "../system/Motif";
import type { ExplodedScreen } from "../system/Exploded";
/* ---------------------------------------------------------------
   The content model.

   A project page is data, never markup. Everything below has a
   component in src/system that renders it, and the set is closed:
   if a wall needs something that isn't here, the answer is a new
   block type plus a new component — not markup in a content file.

   The vocabulary mirrors the Figma walls: cover, personas, steps,
   use cases, system evolution, annotated screens.
   --------------------------------------------------------------- */

/** How wide something sits in the wall. */
export type Width = "column" | "wall" | "bleed";

export type Shot = {
  /** file in public/work/<slug>/, e.g. "/work/applus-analytics/01-home.png" */
  src?: string;
  /** rendered in place of a missing export, so the wall is walkable while empty */
  slot?: string;
  caption?: string;
  /**
   * A MacBook mockup exported from the Figma device frame. The same
   * image is served at 1600 and 2400 px (`<name>-1600.webp`,
   * `<name>-2400.webp`) and the lightbox opens `<name>-full.webp`.
   * Point `src` at the 2400 file; the others are derived from its name.
   */
  frame?: "macbook";
  /**
   * A photograph set small, beside its caption, drifting slowly once it is
   * in view: for a picture that closes a wall rather than proves a claim.
   * Ignored with `folded`.
   */
  inset?: boolean;
  /**
   * A diagram or a board that is reference rather than evidence: shown
   * as a closed drawer with a thumbnail strip and its caption as the
   * title, opened on a click. The reader who wants it gets it; the one
   * skimming is not stopped by it.
   */
  folded?: boolean;
  /**
   * Notes pinned to places on the image, as a percentage of its width and
   * height. They surface as speech bubbles while the cursor is over the
   * image, and as a list under it for keyboard and touch.
   *
   * `side` says where the bubble opens. Without it, the bubble opens to the
   * right, or to the left past 60 % of the width. Set it when pins sit close
   * together, so their bubbles do not cover each other.
   */
  hotspots?: { x: number; y: number; text: string; side?: "left" | "right" | "above" | "below" }[];
};

/* ---------- the repeating content components ---------- */

/** Who made a thing, or where it was copied from — linked when it has a public home. */
export type Attribution = { text: string; href?: string };

/**
 * A video file in public/work/<slug>/, with the source it came from.
 *
 * Self-hosted rather than embedded — see Video.tsx for why a portfolio
 * cannot rent its evidence from someone else's channel.
 */
export type Video = {
  /** "/work/elly-ai-assistant/elly-help.mp4" */
  src: string;
  /** names the player for screen readers, so it cannot be "video" */
  title: string;
  /** a still, shown before play and while the file loads */
  poster?: string;
  caption?: string;
  /**
   * A WebVTT file in public/, and the language it is in. Present when the
   * film is not in the language of the page: this site is in English and
   * the Elly film is in German, so without a track half the evidence is
   * inaudible to the people it is meant to convince.
   */
  subtitles?: { src: string; label: string; srclang: string };
  /** whose film this is, and where it was published */
  credit?: Attribution;
  /**
   * A few seconds of the prototype showing one behaviour a still cannot:
   * muted, looping, playing by itself while in view. Off, the video is a
   * film with sound and controls. See Video.tsx for what each one costs.
   */
  clip?: boolean;
  /** the clip inside a MacBook, like the stills around it */
  frame?: "macbook";
};

/** One of the four-up persona cards. Same slots every time. */
export type Persona = {
  n: string;
  name: string;
  /**
   * A face at the top of the card. Optional, and deliberately so: most
   * personas on this site are composites of several interviewed people, and
   * handing a composite one real person's photograph would be a small lie
   * about the research. Present only when the persona is one individual who
   * can actually be photographed.
   */
  shot?: Shot;
  /** "AUTHOR · IT OR DEPARTMENT POWER USER" */
  badge: string;
  quote: string;
  context: string;
  goals: string[];
  /** where it breaks today */
  breaks: string;
  /** so the product must… */
  must: string;
  /** the one-word job: BUILD / INTERROGATE / MONITOR / CONSUME */
  job?: string;
};

/** A numbered stage in a flow: the rule, and why it isn't decoration. */
export type Step = {
  n: string;
  title: string;
  /** Two or three words for the rail — the stage, not the sentence. */
  stage?: string;
  /**
   * What the stage receives and what it hands on. A pipeline the reader can
   * follow needs this; a list of rules does not, which is the difference
   * between the two.
   */
  flow?: { from: string; to: string };
  rule: { label: string; body: string };
  /** The second half — why the rule is not decoration. Omit when there
   *  isn't one worth writing; a required field only invites a placeholder. */
  why?: { label: string; body: string };
  /**
   * The rule distilled, against the thing it replaces. Both halves are one
   * line: the pair is for scanning, and the prose above it is for reading.
   */
  contrast?: { does: string; instead: string };
  /**
   * A few lines of the real artefact — a spec, a diff, an import. Only on the
   * stages that carry the argument, because seven of them would be wallpaper.
   */
  artefact?: { caption: string; lines: string[] };
  /** Given the full width and the artefact. Three of seven, at most. */
  feature?: boolean;
  /**
   * Which stages of the process board this rule governs. Hovering the rule
   * lights them; clicking a stage comes back here. The mapping is not one to
   * one and pretending it were would be the dishonest version: the board is
   * eight stages of making a thing, and these are seven rules about how.
   */
  governs?: string[];
};

/**
 * The process board: eight stages from idea to published prototype.
 *
 * It was a PNG. A picture of a diagram cannot be searched, selected, read by a
 * screen reader, or pointed at — and pointing at it is the whole reason this
 * exists, because each stage is governed by one of the rules below it. It is
 * text and boxes, so it is written as text and boxes rather than drawn: an SVG
 * would have solved the pointing and kept the rest of the problems.
 */
export type ProcessStage = {
  n: string;
  title: string;
  /** The small line under the title — who, from what, on what. */
  kicker?: string;
  body: string;
  /** The dashed aside — something running beside the stage, not after it. */
  note?: { label: string; body: string };
};

export type Process = {
  /** Top-left, the board's own title. */
  label: string;
  /** Top-right, the count. It is a claim the stages have to match. */
  count: string;
  stages: ProcessStage[];
  /** What runs underneath every stage rather than at one of them. */
  underneath?: {
    label: string;
    kicker?: string;
    chips: string[];
    body: string;
  };
};

/**
 * A photograph beside the claim — the opening of the About wall.
 *
 * Only that wall has one, and only one of them. A second portrait block
 * would be a person appearing twice, which is not a layout problem.
 */
export type Portrait = {
  shot: Shot;
  kicker?: string;
  /** set large, the claim the rest of the wall earns */
  claim: string;
  /** the paragraph beside the photograph */
  lead: string;
  /** location, availability, languages — a person's meta strip */
  facts?: { label: string; value: string }[];
};

/**
 * One line of a stack: what the stage is, and what does it.
 *
 * `mine` marks a stage that is not in the workflow this pipeline is based on —
 * the distinction the row set exists to draw, so it is data, not a colour
 * chosen in a component.
 */
export type StackRow = { key: string; value: string; mine?: boolean };

/** The use-case template. Every UC on every wall fills the same slots. */
export type UseCase = {
  /** "UC-01" */
  id: string;
  title: string;
  actor: { name: string; body: string; note?: string };
  trigger: { body: string; note?: string };
  precondition: { body: string; note?: string };
  flow: { n: string; text: string; note?: string }[];
  /** Two exits and no third — the shape most of these take. Optional
   *  because a use case may not have had them written yet. */
  exits?: { label: string; text: string }[];
  exitsNote?: string;
  postcondition: { body: string; note?: string };
  /** why this shape, and the rule it sets for the rest of the product */
  why: string;
  rule: string;
  ruleNote?: string;
};

/** A version of the design system and what changed about its ownership. */
export type Version = {
  version: string;
  claim: string;
  sourceOfTruth: string;
  ships: string;
  costs: string;
  moved?: string;
};

/**
 * One colour in a palette, with the job it does.
 *
 * The hex lives in the content because it is a fact about the project being
 * described, not a styling decision of this site — which is why the component
 * reads it from data and the stylesheet stays colour-free. A swatch without a
 * `role` would be decoration; the role is the reason it is on the page.
 */
export type Swatch = {
  /** "#0033FF" */
  hex: string;
  name: string;
  /** what this colour is allowed to mean, in the system being shown */
  role: string;
  /** the evidence or constraint behind it, when there is one */
  note?: string;
};

/** A screen with the reasoning drawn on it: legend, zones, guardrails. */
export type Annotated = {
  id?: string;
  title?: string;
  standfirst?: string;
  shot: Shot;
  legend?: { swatch?: string; label: string }[];
  /** R1…R7 — the surface rules this screen demonstrates */
  rules?: { id: string; text: string }[];
  notes?: { label: string; body: string }[];
};

/* ---------- blocks ---------- */

export type Block =
  | { kind: "passage"; html: string }
  /**
   * `fold` is the head of a drawer the list sits behind: the reader sees the
   * head and opens the list on demand. For lists a reader asks for rather
   * than reads, such as a bibliography. Authoring rule, not enforced here:
   * the only copy of a fact that matters never lives behind one.
   */
  | { kind: "points"; items: string[]; fold?: string }
  | ({ kind: "shot"; width?: Width } & Shot)
  /**
   * Two shots side by side. `width` defaults to the wall; "column" keeps a
   * pair of photographs at reading measure, for pictures that accompany the
   * text rather than carry the evidence.
   */
  | { kind: "duo"; items: Shot[]; caption?: string; width?: Width }
  /**
   * Several small screens laid out across the wall instead of one per
   * screenful. A 360x800 phone export stretched to the full wall is both
   * unreadable and endless to scroll; in a row of five it is legible and the
   * set can be compared, which is the point of showing five.
   *
   * `size` is what the images are, not how many columns to draw — the grid
   * works that out from the width available.
   */
  | {
      kind: "set";
      items: Shot[];
      /** phone: tall handset · square: an icon or illustration · wide: a screen */
      size?: "phone" | "square" | "wide";
      /**
       * The items read as before-and-after pairs, in order: two pairs share a
       * row, with a wider gap between the pairs than inside a pair, so the
       * reader sees which two screens belong together. On a narrow screen,
       * one pair per row.
       */
      pairs?: boolean;
      caption?: string;
    }
  | ({ kind: "video"; width?: Width } & Video)
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "pull"; text: string }
  | { kind: "thesis"; label?: string; text: string }
  | { kind: "spec"; caption?: string; rows: { key: string; value: string }[] }
  /**
   * The summary a reader with thirty seconds gets: context, problem, role
   * and scope, the decisions, the outcome, the period. Same rows as a
   * spec, laid out across the whole wall. Rows whose key starts with
   * "Decision" are set side by side as the three things to remember.
   */
  | { kind: "brief"; rows: BriefRow[] }
  /**
   * Peer content behind one row of tabs: screens and clips of equal rank
   * that a reader picks between, such as the two screens and two flows of a
   * sign-off. Never for the chapters of the story, which are read in order;
   * tabs hide what is not chosen, and most readers never choose.
   */
  | { kind: "tabs"; label: string; items: { label: string; blocks: Exclude<Block, { kind: "exploded" }>[] }[] }
  /**
   * Material a reader can do without on a first pass, closed under one
   * title: the system's history under the product, a long table, a method.
   * The drawer a folded shot or list uses, so the reader learns one control.
   */
  | { kind: "fold"; title: string; hint?: string; blocks: Exclude<Block, { kind: "exploded" }>[] }
  /**
   * A short chain of stages, read left to right: what goes in, what comes
   * out, in three or four cards. For a process that is the point of a
   * chapter and fits in a sentence each; a longer one is `steps`.
   */
  | { kind: "flow"; stages: { title: string; body: string }[]; note?: string }
  /**
   * A question set large, joined to its answers by a drawn connector,
   * the way a relationship joins two tiles on the data-model canvas.
   * One answer or several; each is a card on the right.
   */
  | { kind: "joint"; question: string; answers: string[] }
  /**
   * Every part of an application, one screen at a time: a carousel the
   * reader steps through, or that steps itself slowly while in view.
   * Each slide is a mockup with the name of the part and one line on
   * what it is for.
   */
  | {
      kind: "carousel";
      /** "portrait" for phone screens and tall boards: a taller stage, slides fit by height */
      shape?: "portrait";
      items: { src: string; title: string; body?: string; frame?: "macbook" }[];
    }
  /**
   * Source code, copied verbatim from where it lives. `source` says where,
   * and is required: a snippet a reader cannot trace is an illustration,
   * not evidence. `href` stays optional for sources with no public home.
   */
  | { kind: "code"; code: string; caption?: string; source: Attribution }
  | { kind: "stack"; rows: StackRow[]; caption?: string }
  | { kind: "portrait"; portrait: Portrait }
  | { kind: "personas"; standfirst?: string; items: Persona[] }
  | { kind: "palette"; standfirst?: string; items: Swatch[]; caption?: string }
  | { kind: "steps"; standfirst?: string; items: Step[] }
  | { kind: "process"; process: Process }
  | { kind: "usecase"; uc: UseCase }
  | { kind: "evolution"; items: Version[] }
  | { kind: "annotated"; items: Annotated[] }
  /**
   * Several use cases behind one row of tiles. A tile names the area and
   * its maxim; opening it unfolds that use case to the right, one panel
   * per block, so the wall stays short and the detail is read sideways.
   */
  | { kind: "dossier"; items: Dossier[] }
  /**
   * Text beside a clip, so the reader can read and watch at once: the
   * prose on the left, a phone-sized recording on the right that stays in
   * view while the text scrolls. For a flow that is best explained while
   * it plays, such as voice mode.
   */
  | {
      kind: "beside";
      html: string;
      /**
       * `mockup` says the clip already contains its phone: a drawn frame on
       * the case ground, as the Flow Logistics clips are. The player then
       * takes the clip's own aspect ratio and draws no frame of its own, so
       * the phone is shown whole instead of cropped to the bare-screen
       * stage that the Elly voice clip fills.
       */
      video: { src: string; poster?: string; title: string; mockup?: boolean };
      caption?: string;
    }
  /**
   * One screen of the product taken apart in 3D on scroll: layout,
   * components, tokens, one pixel (system/Exploded.tsx; screens in
   * content/exploded.ts). Full width and pinned while it plays, so at
   * most one per chapter, and never inside a `dossier` panel: the panel
   * scrolls on its own, so a sticky pin would stick to the panel, not the
   * page. `Dossier.blocks` excludes it.
   */
  | {
      kind: "exploded";
      screen: ExplodedScreen;
      /** Defaults to "One screen, taken apart". */
      title?: string;
    }
  /**
   * A cycle drawn as a ring: three or four stations, each a card, joined
   * by connectors that draw themselves on first sight and keep flowing.
   * For a loop that has no first step, such as file, code and prototype
   * feeding one another. Where an order matters, use `flow`.
   */
  | { kind: "loop"; stations: { title: string; body: string; label?: string }[]; edges: { label: string }[]; centre?: string; caption?: string }
  /**
   * The drawing sheet from the home page, with a project's own stations:
   * one artefact through the tools it passes, as tool windows on a
   * conveyor line drawn by the scroll (home/Sheet.tsx). A station shows
   * either one of the sheet's drawings or a screenshot of the project.
   */
  | { kind: "sheet"; sheet: SheetData }
  /**
   * Two or more routes into code, each a row of tool windows that ends
   * in the build (system/Routes.tsx). `mark` names a mark in
   * home/marks.tsx, or "mcp" for the plug.
   */
  | { kind: "routes"; routes: Route[]; caption?: string };

/** One route into code: the tools in the order they are used, and where the route was used. */
export type Route = {
  n: string;
  name: string;
  when: string;
  stops: { mark: string; tool: string; title: string; body: string }[];
  back?: string;
  seen: { label: string; to: string }[];
};

/** One of the drawings home/Sheet.tsx can put in a tool window. */
export type SheetDrawing = "options" | "figma" | "code" | "storybook" | "chromatic" | "merge" | "nexus" | "shipped";

export type SheetData = {
  tools: { name: string; mark: string; what: string; glyph?: string }[];
  stations: {
    tool: string;
    mark: string;
    file: string;
    title: string;
    body: string;
    drawing?: SheetDrawing;
    /** The check lines of the "merge" drawing; the home sheet's three by default. */
    lines?: string[];
    image?: { src: string; alt: string };
  }[];
  rhythm?: { every: string; what: string; ticks: number }[];
  block: [string, string][];
};

/** One tile of a dossier: a chapter's worth of blocks, opened sideways. */
export type Dossier = {
  /** used in the URL hash */
  id: string;
  n: string;
  title: string;
  maxim: string;
  standfirst: string;
  cover: { src: string; frame?: "macbook" };
  /** Any block but `exploded`, whose sticky pin cannot work inside a scrolling panel. */
  blocks: Exclude<Block, { kind: "exploded" }>[];
};

/**
 * One row of the brief. A decision row may carry the screen that shows the
 * decision taken and the chapter it links to, so the summary is three
 * pictures as well as three sentences. With `frame: "macbook"`, `src` is a
 * MacBook export from public/work/<slug>/device/ (the 1600 file) and the
 * card crops the frame away by its known geometry. Without it, the image
 * is shown as it is, filling the card from its top left.
 */
export type BriefRow = {
  key: string;
  value: string;
  shot?: { src: string; alt: string; to: string; frame?: "macbook" };
};

/** A named stretch of the wall. Chapters drive the jump bar. */
export type Chapter = {
  /** used in the URL hash and the jump bar */
  id: string;
  /** the number on the wall, keeping the Figma numbering: "01", "17" */
  n?: string;
  heading?: string;
  /**
   * The sharp claim, one or two sentences, directly under the heading.
   * Not a summary of the chapter — an assertion the chapter then earns.
   * "A frame without an identifier is an opinion."
   */
  maxim?: string;
  /** The explanatory line: what this chapter actually covers. */
  standfirst?: string;
  blocks: Block[];
};

/** The cover, on the card and at the top of the wall. */
/**
 * The colour of a cover and the small drawing on its tile, one per project
 * on the home page. The colours are in brand.css, the drawings in
 * system/CoverSign.tsx.
 */
export type CoverTone =
  | "analytics" | "documents" | "scan" | "catalogue" | "chat" | "navigation" | "report"
  | "rings" | "wells" | "shield" | "quantifiers" | "thread" | "calendar";

export type Cover = {
  /** Without a tone the cover keeps the page's own warm grey. */
  tone?: CoverTone;
  /** "PRODUCT DESIGN · ENTERPRISE SOFTWARE" */
  kicker: string;
  /** two lines, set large */
  headline: string[];
  subline: string;
  /** "DASHBOARDS · QUERIES · DATA MODELS · AI ANALYST" */
  stamp: string;
  /** "Lead designer · Asseco Solutions · 2026" */
  credit: string;
  /**
   * Whose project it is, for the typeset cover on the grid: "Volvo Group",
   * "Personal project". Without it the middle segment of a three-part
   * credit is used, which is the company on every product study.
   */
  org?: string;
  /**
   * The picture on the typeset cover, when the study's first mockup is not
   * the right one: a keyed export of the product on a device, or a screen
   * with its own frame. `portrait` lays a phone against the right edge
   * instead of a laptop across the bottom.
   */
  art?: { src: string; portrait?: boolean };
  /**
   * The thumbnail on the next-case link and the listing bands. The Work
   * grid on the home page draws a typeset cover instead (TypeCover). Not
   * drawn on the intro — see Cover.tsx for why sixteen projects share one
   * typeset frame instead.
   */
  shot: Shot;
  /**
   * The art at the top of the wall, when it is not the thumbnail: several
   * screens of the product that blend into one another, so the intro says
   * what the product is before a word is read. Each layer is a mockup; the
   * intro stacks them in depth, cycles their opacity, and draws a chart in
   * sand over the top. Without it, the intro shows the typeset cover.
   */
  layers?: { src: string; label: string }[];
  /**
   * What is drawn over the layers, matched to the subject (system/Motif.tsx);
   * ignored without `layers`. Default: the chart, which suits a data product.
   * "quantifiers" is one fixed mark, the Ogólnopolska Strefa Talentu ∀∃ in
   * outline with its coral bar, for that wall only: a bar chart over a visual
   * identity would say the study is about numbers.
   */
  motif?: MotifName;
};

/**
 * live — listed (on Work or Practice) and in the build
 * held — finished, published on `until`. Excluded from the production
 *        bundle; visible locally with `npm run dev`.
 * hidden — taken off the listings with no date to return. The page still
 *        opens at its own address, with no notice; `live` brings it back.
 */
export type Status =
  { state: "live" } | { state: "held"; until: string; why: string } | { state: "hidden" };

/**
 * Which band a wall sits in, and so which listing: product, identity, and website are
 * listed on the home (Work) page, practice as compact tiles on Home and in
 * full at /practice, and recognition has no band (Home links the ERP award
 * from its opening text). Back links follow `listingFor`.
 *
 * product      — the shipped products. The main grid.
 * practice     — how I work: design systems, methods, and personal projects that test them.
 * recognition  — awards and competition entries. Short, not case studies.
 * identity     — visual identities: a mark, its brand book and its applications.
 *                Listed on the home (Work) page under its own heading.
 * website      — websites made for clients, from the audit to the launch.
 *                Listed on the home (Work) page under its own heading, after identity.
 * books        — picture books I wrote and illustrated. Listed at /books, after
 *                Watercolours in the masthead.
 */
export type Group = "product" | "practice" | "recognition" | "identity" | "website" | "books";

/**
 * One phrase of the lead set in the project's own accent colour, when the
 * project's identity is the subject: the hex is a fact about that project,
 * like a palette swatch, so it lives in the content and not in the
 * stylesheet. `text` must occur in `lead` verbatim; content/index.ts throws in
 * development when it does not, and only the first occurrence is coloured.
 * The lead sits on --kt-ground (#0f0f0e), which has no light variant, so the
 * colour must pass 4.5:1 on that ground.
 */
export type LeadAccent = { text: string; hex: `#${string}` };

export type CaseStudy = {
  slug: string;
  title: string;
  /** one line, on the card */
  what: string;
  lead: string;
  /** One phrase of the lead in the project's own colour. See `LeadAccent`. */
  leadAccent?: LeadAccent;
  status: Status;
  group: Group;
  cover: Cover;
  /** the strip under the title */
  meta: {
    label: string;
    value: string;
    /** turns the value into a link — for a system or product with a public home */
    href?: string;
  }[];
  chapters: Chapter[];
};
