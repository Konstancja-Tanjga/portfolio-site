import type { CaseStudy } from "./types";

/**
 * World of Sketches: a course in scientific illustration. It sits in
 * `practice` because it is a personal project, and beside World of Turtles
 * because the two are sisters of World of Raptors.
 *
 * The idea, the plan, and the content are mine; the design and the code were
 * made with Claude. The credit follows the app's own About page
 * (/o-projekcie); change them together.
 *
 * The screens are the app at commit 8e5333d, the plan and the herbarium at
 * e705554, running locally at 1440 px, in Polish. The herbarium shows sample
 * progress. The clip moves one slider step per frame, so its pace is the
 * film's, not the app's.
 *
 * Every number has its source in docs/copy-edit/log-sketches.md. The
 * repository is private, so the page links the live site only.
 */
const W = "/work/world-of-sketches";
const D = `${W}/device`;

export const sketches: CaseStudy = {
  slug: "world-of-sketches",
  title: "World of Sketches",
  what: "A course in scientific illustration that teaches with drawings you can move, and asks for a drawing back",
  lead: "I am learning to draw nature as scientific illustrators do. This is the course I am building to learn from.",
  status: { state: "live" },
  group: "practice",
  cover: {
    kicker: "PERSONAL PROJECT · LEARNING",
    headline: ["World of", "Sketches"],
    subline: "my course in scientific illustration, from the first leaf to a finished plate",
    stamp: "INSTRUCTIONAL DRAWINGS · PAINT MIXING · OLD MASTERS · HERBARIUM",
    credit: "Idea, plan and content · Built with Claude · 2026",
    org: "Personal project",
    art: { src: `${D}/01-home-2400.webp` },
    shot: { src: `${W}/00-cover.jpg` },
    motif: "leaf",
    layers: [
      { src: `${D}/01-home-2400.webp`, label: "Home" },
      { src: `${D}/03-mixing-2400.webp`, label: "A lesson on mixing" },
      { src: `${D}/05-masters-2400.webp`, label: "The masters" },
      { src: `${D}/07-herbarium-2400.webp`, label: "The herbarium" },
    ],
  },
  meta: [
    { label: "Role", value: "Idea, course plan, and content. Design and code made with Claude" },
    { label: "Made with", value: "Claude, Anthropic's AI model, in Claude Code" },
    { label: "Scope", value: "Course plan, lessons with quizzes, a gallery of my work, an assistant, a herbarium, and a page on the masters" },
    { label: "System", value: "Big Hat 4.9 underneath, with a product layer for type, colour, and the drawings", href: "https://konstancja-tanjga.github.io/bighat-design-system/" },
    { label: "Live", value: "worldofsketches.com", href: "https://www.worldofsketches.com/" },
    { label: "Period", value: "Since 18 December 2026, in progress; figures as of 26 December 2026" },
  ],
  chapters: [
    {
      id: "brief",
      n: "00",
      heading: "In short",
      blocks: [
        {
          kind: "brief",
          rows: [
            {
              key: "What",
              value: "A course in Polish on drawing and painting nature: techniques first, then plants, the sea, birds, insects, and reptiles, then one full plate.",
            },
            {
              key: "Problem",
              value: "Drawing is learned by looking and by hand. A page of text explains neither, and a quiz cannot tell whether a leaf is drawn well.",
            },
            {
              key: "The user",
              value: "I am the first student.",
            },
            {
              key: "My role",
              value: "The idea, the plan, and the content are mine. Claude designed and coded the course with me.",
            },
            {
              key: "Decision 1",
              value: "Show, then tell. A lesson is built from drawings, and the text around them is a sentence or two.",
              shot: { src: `${W}/10-pencil.webp`, alt: "An instructional drawing: a pencil held at arm's length as a measure, then a leaf measured in units of its own stalk", to: "#drawings" },
            },
            {
              key: "Decision 2",
              value: "Where a rule can be tried, the drawing moves: the light goes round the sphere, and two paints mix in any proportion.",
              shot: { src: `${W}/13-mixer.webp`, alt: "The paint mixer: lemon yellow with 35 percent phthalo blue gives a leaf green of tone 4", to: "#colour" },
            },
            {
              key: "Decision 3",
              value: "A module ends with a piece of work on paper. Its badge needs a photograph of that work, not only the finished lessons.",
              shot: { frame: "macbook", src: `${D}/07-herbarium-1600.webp`, alt: "The herbarium: five plants in colour, each still missing the module's piece of work", to: "#work" },
            },
            {
              key: "Outcome",
              value: "Live, with 8 of 16 modules ready, the whole path of techniques: 40 lessons and 63 instructional drawings. Nothing was measured with other learners.",
            },
          ],
        },
      ],
    },
    {
      id: "what-it-is",
      n: "01",
      heading: "What it is",
      blocks: [
        {
          kind: "passage",
          html: "<p>Sixteen modules in two paths and a final project. <strong>The first path teaches techniques</strong>, from measuring with a pencil to texture and the layout of a plate; the second applies them to groups of organisms. A lesson is short: drawings, an exercise on paper, a checklist, and a quiz.</p>",
        },
        {
          kind: "carousel",
          items: [
            { src: `${D}/01-home-2400.webp`, frame: "macbook", title: "Home", body: "The four steps of the course: a lesson, a piece of work, a review, and a plant for the herbarium." },
            { src: `${D}/02-plan-2400.webp`, frame: "macbook", title: "The course plan", body: "Every module names the piece of work it ends with. Modules still to be written stay on the plan, marked as such." },
            { src: `${D}/03-mixing-2400.webp`, frame: "macbook", title: "A lesson", body: "Mixing six paints, each with each. The grid on the screen is the grid to paint." },
            { src: `${D}/04-dark-2400.webp`, frame: "macbook", title: "The studio at night", body: "In the dark theme the drawings keep their paper, so a colour in a lesson stays the colour that was meant." },
            { src: `${D}/05-masters-2400.webp`, frame: "macbook", title: "The masters", body: "Fourteen illustrators, from Dürer on, with what to learn from each." },
          ],
        },
      ],
    },
    {
      id: "drawings",
      n: "02",
      heading: "Show, then tell",
      maxim: "If a drawing can say it, the sentence goes.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>One hand throughout.</strong> The drawings share one botanical style: an ink outline, a green wash, and construction lines in gold.",
            "<strong>Steps instead of paragraphs.</strong> A water drop takes four pictures: outline, shadow, light inside, highlight.",
            "<strong>Drawn in code,</strong> so a line stays sharp at any size and a slider can move it.",
          ],
        },
        {
          kind: "duo",
          items: [
            { src: `${W}/11-drop.webp`, caption: "A drop in four steps. The light inside it lies on the side of the shadow." },
            { src: `${W}/12-cone.webp`, caption: "The underside of a pine cone. The switch traces 8 spirals one way or 13 the other." },
          ],
          caption: "The cone is not traced from a photograph: each scale is placed by the golden angle, and the spirals follow from it.",
        },
        {
          kind: "video",
          clip: true,
          width: "column",
          src: `${W}/20-light.mp4`,
          poster: `${W}/20-light-poster.webp`,
          title: "The light moves round a sphere and the zones of shadow follow",
          caption: "Light on a sphere. The highlight, the halftone, the edge of the shadow, the reflected light, and the cast shadow all follow the slider.",
        },
      ],
    },
    {
      id: "colour",
      n: "03",
      heading: "Paint that mixes like paint",
      standfirst: "On a screen, an average of yellow and blue is grey. On paper it is green.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Six real paints.</strong> A warm and a cool version of each primary, named by pigment, such as PY3 for lemon yellow.",
            "<strong>A subtractive model.</strong> The mixer multiplies what each paint reflects instead of averaging screen colours, so yellow and blue make green.",
            "<strong>Every colour has a tone.</strong> The mixer names it on the scale of nine that the graphite module teaches.",
            "<strong>The screen prepares, the paper decides.</strong> The module ends with the same grid of 36 fields, painted by hand.",
          ],
        },
        {
          kind: "shot",
          width: "column",
          src: `${W}/13-mixer.webp`,
          caption: "Lemon yellow with 35 percent phthalo blue. One slider sets the proportion, the other adds water.",
        },
      ],
    },
    {
      id: "work",
      n: "04",
      heading: "The answer is a drawing",
      standfirst: "A quiz checks what I know. The checklist checks what I drew.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>A checklist ends the practical lessons,</strong> written as things that are visible in good work: the highlight is small, sharp, and on the side of the light.",
            "<strong>The assistant reads the same list.</strong> It is built to look at a photograph, answer point by point, and set one exercise. It is still switched off on the live site.",
            "<strong>A finished module blooms in the herbarium.</strong> The badge for the technique waits until a photograph of the work is in the gallery.",
            "<strong>Photographs stay in the browser.</strong> Each is saved again as a smaller file, which removes the place where it was taken.",
          ],
        },
        {
          kind: "duo",
          items: [
            { src: `${D}/06-assistant-2400.webp`, frame: "macbook", caption: "The assistant with a lesson chosen: its checklist is shown before a photograph is sent." },
            { src: `${D}/07-herbarium-2400.webp`, frame: "macbook", caption: "The herbarium with sample progress: five modules finished, and five badges waiting for their work." },
          ],
        },
      ],
    },
    {
      id: "credits",
      n: "05",
      heading: "How it was made, and by whom",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Two of us.</strong> The idea, the plan, and the content are mine; the design and the code were made with Claude.",
            "<strong>39 historical plates,</strong> in the public domain or under CC0, from Wikimedia Commons. Each names its author, work, and year, and links to its scan.",
            "<strong>The programme follows the courses of Illustraciencia</strong> in its shape: from observation to a plate, with a piece of work in every module.",
            "<strong>Titles in Półtawski Nowy,</strong> a revival of a typeface drawn for Polish.",
          ],
        },
        {
          kind: "joint",
          question: "What is still missing?",
          answers: [
            "<strong>Eight modules.</strong> The seven groups of organisms and the final project.",
            "<strong>The assistant, switched on.</strong> The page and the rules it follows are built; the live site does not run it yet.",
            "<strong>Accounts.</strong> Progress lives in one browser and does not follow me to another.",
          ],
        },
      ],
    },
  ],
};
