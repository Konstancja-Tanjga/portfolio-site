import { award } from "./award";
import { bi } from "./bi";
import { bighat } from "./bighat";
import { bph } from "./bph";
import { bydgoszcz } from "./bydgoszcz";
import { chihuahua } from "./chihuahua";
import { dms } from "./dms";
import { elly } from "./elly";
import { flow } from "./flow";
import { flowLogistics } from "./flow-logistics";
import { fox } from "./fox";
import { fsc } from "./fsc";
import { futures } from "./futures";
import { mentorWebsite } from "./mentor-website";
import { ost } from "./ost";
import { possible } from "./possible";
import { pzu } from "./pzu";
import { riyad } from "./riyad";
import { sailrock } from "./sailrock";
import { sketches } from "./sketches";
import { sky } from "./sky";
import { studiobukle } from "./studiobukle";
import { turtles } from "./turtles";
import { volvo } from "./volvo";
import { whispers } from "./whispers";
import { xecta } from "./xecta";
import type { CaseStudy, Group, Process } from "./types";

/**
 * Every wall, in the order they appear within their band.
 *
 * Within `product`, the order is deliberate: Analytics leads, then Elly,
 * Documents and the Best Practice Hub, then Volvo, MojePZU and Flow mode,
 * with the two short pages, Xecta and Riyad Bank, at the end. `identity`
 * holds Ogólnopolska Strefa Talentu. `practice` follows the order
 * Konstancja set on 13 December 2026: World of Raptors first, at full width,
 * then in pairs: its sisters World of Sketches and World of Turtles (added on
 * 25 December 2026, at her request), Big Hat beside FOX, and Tinder for
 * Chihuahua beside Futures Thinking. Client 360 and SailRock are hidden since
 * 25 December 2026, at her request. The mentor website led
 * this band from 7 December 2026; on 9 December it moved to its own band,
 * `website`, at her request, because it is client work. studiobukle, added on
 * 12 December 2026, leads that band as the newest client site.
 * Whispers of the Enchanted Tree, added on 13 December 2026, opens its own
 * band, `books`, at her request: a listing at /books, after Watercolours.
 */
export const cases: CaseStudy[] = [
  // product: newest first, by the end of each period on its strip.
  // Riyad Bank has no period on record; its screens date it to 2022.
  bi, // January to October 2026
  dms, // October 2025 to August 2026
  flowLogistics, // November 2025 to June 2026
  bph, // August 2024 to August 2025
  elly, // 2024 to April 2025
  flow, // late 2023
  volvo, // August 2022 to August 2023
  riyad, // 2022, from the screens
  xecta, // April 2020 to July 2021
  pzu, // 2019
  // identity
  ost,
  // website: client sites, newest first
  studiobukle, // December 2026
  mentorWebsite, // November to December 2026
  // practice, in pairs on the two-column grid under World of Raptors
  sky,
  sketches, // December 2026, in progress
  turtles, // December 2026
  fsc, // hidden
  sailrock, // hidden
  bighat,
  fox,
  chihuahua,
  futures,
  // books
  whispers, // 2024, part two in storyboard
  // recognition
  award,
  bydgoszcz,
  possible,
];

/**
 * What the listings show (Work and Practice) and what gets a link-preview page. A held wall keeps its URL — the reasoning
 * is there and it can be sent to one person — it just isn't advertised
 * until the product it describes is generally available. A hidden wall keeps
 * its URL in the same way, with no date to return.
 */
export const published: CaseStudy[] = cases.filter((c) => c.status.state === "live");

/* A lead accent whose text is missing from the lead would vanish without a
   word (see LeadAccent in types.ts), so development refuses to start with one.
   Guarded like bi.ts: vite.config.ts loads this file in Node, where
   import.meta.env does not exist. */
if ((import.meta as { env?: { DEV?: boolean } }).env?.DEV) {
  for (const c of cases) {
    if (c.leadAccent && !c.lead.includes(c.leadAccent.text)) {
      throw new Error(`${c.slug}: leadAccent.text is not in lead`);
    }
  }
}

export const byGroup = (group: Group): CaseStudy[] =>
  published.filter((c) => c.group === group);

export const findCase = (slug?: string): CaseStudy | undefined =>
  cases.find((c) => c.slug === slug);

/**
 * The listing a wall belongs to: practice walls and books have their own
 * pages, and everything else is listed on the home page. Back links and the
 * masthead read this, so a reader leaving a practice wall returns to Practice
 * and a reader leaving a book returns to Books. An
 * unknown wall (undefined) belongs to Work.
 */
export const listingFor = (study?: CaseStudy): { to: string; label: string; all: string } =>
  study?.group === "practice"
    ? { to: "/practice", label: "Practice", all: "All practice work" }
    : study?.group === "books"
      ? { to: "/books", label: "Books", all: "All books" }
      : { to: "/", label: "Work", all: "All work" };

/**
 * Previous and next, for the foot of a wall. Stays inside the band when the
 * band has two or more walls, so a product case study never hands the reader
 * a competition entry. A band of one, such as `identity`, draws from the walls
 * on the same listing instead (product, identity, and website share Work), so the
 * reader is never moved from Work to Practice.
 */
export function neighbours(slug: string) {
  const current = findCase(slug);
  const list = current ? byGroup(current.group) : published;
  // a band of one would hand the reader the page they are on
  const pool =
    list.length > 1
      ? list
      : published.filter((c) => c.group !== "recognition" && listingFor(c).to === listingFor(current).to);
  const i = pool.findIndex((c) => c.slug === slug);
  if (i === -1) return { previous: undefined, next: pool[0] };
  // the only wall on its listing, as the first book is: no next project to offer
  if (pool.length === 1) return { previous: undefined, next: undefined };
  return {
    previous: pool[(i - 1 + pool.length) % pool.length],
    next: pool[(i + 1) % pool.length],
  };
}

export type EarlierEntry = { client: string; what: string; when: string };

/** Work that doesn't get a wall. Text carries these. */
export const earlier: EarlierEntry[] = [
  {
    client: "Wolters Kluwer",
    what:
      "Growth features for wolterskluwer-online.de, a legal and regulatory information platform: user flows, visual patterns, and development of the core design system.",
    when: "2021–2022",
  },
  {
    client: "Deloitte",
    what:
      "Employee health and wellbeing platform, web and mobile. Awarded HR Dream Team for best wellbeing service. Redesign of the career site, kariera.deloitte.pl, in September–November 2019, based on 12 in-depth interviews with employees, online surveys and a competitive analysis of the EY, PwC and KPMG career sites.",
    when: "2017–2021",
  },
  {
    client: "Other",
    what:
      "A next-generation banking concept; a real-estate investment platform; a brand system for a digital agency.",
    when: "—",
  },
];

/**
 * How I work, on the home page: the same four steps as the CV, and the one
 * thing underneath all of them. Drawn by the same board as the About
 * pipeline, so it is text a reader can select, not a picture of it.
 */
export const howIWork: Process = {
  label: "From the first interview to the shipped screen",
  count: "Four steps",
  stages: [
    {
      n: "01",
      title: "Discovery",
      body: "Interviews, observation of real work and an audit of what already exists, until the problem is stated in the users' own words.",
    },
    {
      n: "02",
      title: "Design in Figma",
      body: "Flows, information architecture and screens, built from the design system's components and tied to the requirement each one answers.",
    },
    {
      n: "03",
      title: "Prototype and validation",
      body: "A clickable prototype on the same components, walked end to end with users and subject-matter experts before anything is signed off.",
    },
    {
      n: "04",
      title: "Handoff",
      body: "Engineers build from component code and a spec frozen with it. I review the build against the acceptance criteria before it ships.",
    },
  ],
  underneath: {
    label: "The foundation",
    chips: ["Design system in code", "Storybook", "Chromatic"],
    body: "Every step stands on one design system in code. Storybook on Chromatic is the reference design and engineering both check against.",
  },
};
