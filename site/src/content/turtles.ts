import type { CaseStudy } from "./types";

/**
 * World of Turtles: a course on turtles and tortoises, the third in the
 * family after World of Raptors and World of Sketches. It sits in `practice`
 * because it is a personal project.
 *
 * The idea and the photographs of Teksas are mine; the content, the 3D
 * models, and the code were made with Claude. The credit follows the app's
 * own About page (/o-projekcie); change them together. Teksas's sex is
 * unknown, so the text uses the name and no pronoun.
 *
 * The screens are the app at commit 2378f1d, running locally at 1440 px, in
 * Polish. The shell map shows sample progress. The clip moves the model's
 * own slider, one step per frame, so its pace is the film's, not the app's.
 *
 * Every number has its source in docs/copy-edit/log-turtles.md. The
 * repository is private, so the page links the live site only.
 */
const W = "/work/world-of-turtles";
const D = `${W}/device`;

export const turtles: CaseStudy = {
  slug: "world-of-turtles",
  title: "World of Turtles",
  what: "A course on turtles whose map is a shell, with a 3D tortoise to take apart and a real one to race",
  lead: "Teksas is a young leopard tortoise. The course begins with the pattern on that shell.",
  status: { state: "live" },
  group: "practice",
  cover: {
    kicker: "PERSONAL PROJECT · LEARNING AND 3D",
    headline: ["World of", "Turtles"],
    subline: "a course on turtles, mapped on the shell of one tortoise",
    stamp: "SHELL MAP · 3D ANATOMY · RACE · CARE DIARY",
    credit: "Idea and photographs · Built with Claude · 2026",
    org: "Personal project",
    art: { src: `${D}/01-home-2400.webp` },
    shot: { src: `${W}/00-cover.jpg` },
    motif: "shell",
    layers: [
      { src: `${D}/01-home-2400.webp`, label: "The shell map" },
      { src: `${D}/05-organs-2400.webp`, label: "Inside a tortoise" },
      { src: `${D}/09-atlas-2400.webp`, label: "The atlas" },
      { src: `${D}/12-teksas-2400.webp`, label: "Teksas" },
    ],
  },
  meta: [
    { label: "Role", value: "Idea and the photographs of Teksas. Content, 3D models, and code made with Claude" },
    { label: "Made with", value: "Claude, Anthropic's AI model, in Claude Code" },
    { label: "Scope", value: "Course, atlas, 3D models, flashcards, a race, a care diary, and a library of sources" },
    { label: "System", value: "Big Hat 4.9 underneath, with a product layer for type, colour, and the shell", href: "https://konstancja-tanjga.github.io/bighat-design-system/" },
    { label: "Live", value: "world-of-turtles.vercel.app", href: "https://world-of-turtles.vercel.app/" },
    { label: "Period", value: "December 2026" },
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
              value: "A course in Polish on how turtles are built, how they live, and how to care for one: 14 modules, 31 lessons, and an atlas of 24 species.",
            },
            {
              key: "Problem",
              value: "Most of what makes a turtle a turtle is inside the shell, where a photograph does not reach.",
            },
            {
              key: "My role",
              value: "The idea and the photographs of Teksas are mine. Claude wrote the content, modelled the turtles, and coded the course with me.",
            },
            {
              key: "Decision 1",
              value: "The map of the course is a shell. Its scutes are the modules and the species, and what I learn colours them in.",
              shot: { src: `${W}/21-shell-half.webp`, alt: "The shell map half coloured: seven modules and twelve species carry the leopard pattern", to: "#map" },
            },
            {
              key: "Decision 2",
              value: "Anatomy is a model to open, not a diagram to memorise: scutes, bone, organs, and skeleton are layers of one tortoise.",
              shot: { frame: "macbook", src: `${D}/05-organs-1600.webp`, alt: "The 3D tortoise cut open, with the lungs, the liver, and the gut in place", to: "#model" },
            },
            {
              key: "Decision 3",
              value: "Revision is a race against Teksas, who walks at an even pace towards a hibiscus flower.",
              shot: { frame: "macbook", src: `${D}/08-race-1600.webp`, alt: "The race: the player and Teksas on two tracks, with a question under them", to: "#race" },
            },
            {
              key: "Outcome",
              value: "Live on Vercel, with all 14 modules written. Nothing was measured with other learners.",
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
          html: "<p>Three paths: <strong>how a turtle is built and lives</strong>, the turtles of the world, and care and conservation. A lesson takes a few minutes and ends with its sources; all but one also end with a quiz, and the exception is a test on the 3D model.</p>",
        },
        {
          kind: "carousel",
          items: [
            { src: `${D}/09-atlas-2400.webp`, frame: "macbook", title: "The atlas", body: "Twenty-four species, one for each scute on the rim of the shell." },
            { src: `${D}/10-species-2400.webp`, frame: "macbook", title: "A species page", body: "The leatherback: the mark to know it by first, then size, range, food, and conservation status." },
            { src: `${D}/11-flashcards-2400.webp`, frame: "macbook", title: "Flashcards", body: "Species and anatomy, scheduled by FSRS, so that a card returns shortly before it is forgotten." },
            { src: `${D}/12-teksas-2400.webp`, frame: "macbook", title: "Teksas", body: "My photographs and films, and a diary of care and weight under them." },
          ],
        },
      ],
    },
    {
      id: "map",
      n: "02",
      heading: "The map is a shell",
      maxim: "The shell already had the right number of parts.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Thirteen large scutes, thirteen modules.</strong> A tortoise has five scutes along the spine and four pairs beside them.",
            "<strong>Twenty-four scutes on the rim, twenty-four species.</strong> The atlas was cut to fit the animal.",
            "<strong>The fourteenth module is the ground.</strong> It is about the terrarium, so it lies around the shell.",
            "<strong>Progress is a pattern.</strong> A finished module or a known species takes the markings of a leopard tortoise, redrawn from Teksas.",
          ],
        },
        {
          kind: "duo",
          items: [
            { src: `${W}/20-shell-empty.webp`, caption: "The first visit: every scute is a shadow of its pattern." },
            { src: `${W}/21-shell-half.webp`, caption: "Sample progress: seven modules and twelve species." },
          ],
          caption: "Each scute is a link with a name for a screen reader, and the same modules are listed as text under the map.",
        },
      ],
    },
    {
      id: "model",
      n: "03",
      heading: "A tortoise that opens",
      standfirst: "The model is built from numbers in code, on the proportions of a leopard tortoise.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>47 named parts,</strong> each with a description, 45 of them with the Latin name.",
            "<strong>Three ways to look inside.</strong> A slider cuts the body, another fades the skin and scutes, and switches take the layers off.",
            "<strong>No pointer needed.</strong> Every part can be picked from a list, and the camera flies to it. Where 3D is missing, the list and the descriptions still work.",
            "<strong>Quiet when still.</strong> The 3D code loads when the model comes near the screen, and a frame is drawn only when something changes.",
          ],
        },
        {
          kind: "tabs",
          label: "One tortoise, four views",
          items: [
            { label: "Scutes", blocks: [{ kind: "shot", width: "wall", frame: "macbook", src: `${D}/02-scutes-2400.webp`, caption: "The outer layer, made of horn. The pattern is computed: a black seam, an ochre ring, a brown ring, and a pale centre." }] },
            { label: "Bony plates", blocks: [{ kind: "shot", width: "wall", frame: "macbook", src: `${D}/03-plates-2400.webp`, caption: "The layer under it, made of bone. Its seams miss the seams of the scutes, which strengthens the shell." }] },
            { label: "Organs", blocks: [{ kind: "shot", width: "wall", frame: "macbook", src: `${D}/05-organs-2400.webp`, caption: "The body cut lengthwise, with the lungs under the roof of the shell. The app says that the positions are schematic." }] },
            { label: "Self-test", blocks: [{ kind: "shot", width: "wall", frame: "macbook", src: `${D}/07-self-test-2400.webp`, caption: "Ten parts at random. The camera flies to one, lights it, and offers four names." }] },
          ],
        },
        {
          kind: "video",
          clip: true,
          width: "wall",
          src: `${W}/30-neck.mp4`,
          poster: `${W}/30-neck-poster.webp`,
          title: "The skeleton draws its head in and the neck folds into an S",
          caption: "A slider draws the head in, and the neck folds into an S.",
        },
        {
          kind: "shot",
          width: "wall",
          frame: "macbook",
          src: `${D}/06-shapes-2400.webp`,
          caption: "The same shell function with other proportions gives a pond turtle and this sea turtle, for a lesson that compares life on land, in fresh water, and at sea.",
        },
      ],
    },
    {
      id: "race",
      n: "04",
      heading: "A race against Teksas",
      standfirst: "Ten right answers reach the flower. Teksas does not hurry and does not stop.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>A mistake costs four seconds.</strong> The player stands still while the right answer stays on the screen, so the penalty is also the lesson.",
            "<strong>Three paces.</strong> A stroll of 3:00 minutes, a march of 1:50, and hunger, 1:05.",
            "<strong>The questions are the course's own:</strong> 99 from the quizzes, mixed with photographs of the 24 species.",
            "<strong>A code of five characters is a challenge.</strong> It sets the questions and their order, so a friend runs the same course and no server is involved. Letters and digits that look alike are left out.",
          ],
        },
        {
          kind: "shot",
          width: "wall",
          frame: "macbook",
          src: `${D}/08-race-2400.webp`,
          caption: "Three right answers in, with Teksas close behind.",
        },
      ],
    },
    {
      id: "care",
      n: "05",
      heading: "From the lesson to the terrarium",
      standfirst: "The last path is about an animal in the house, so its rules have to be safe to act on.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Three readings, one piece of advice.</strong> The panel takes the temperature under the lamp, the temperature at the cool end, and the humidity, and says what to do first.",
            "<strong>The rules have tests.</strong> Day and night, and a young and an adult tortoise, have different limits.",
            "<strong>The diary stays private.</strong> Weight, length, and daily care are kept in the browser and sent nowhere.",
            "<strong>A vet decides.</strong> The pages on care and illness say so, and list the signs that cannot wait.",
          ],
        },
        {
          kind: "duo",
          items: [
            { src: `${W}/22-terrarium-dry.webp`, caption: "Warm enough, and too dry for a young tortoise: a correction." },
            { src: `${W}/23-terrarium-alarm.webp`, caption: "Cold and damp together: an alarm, with heating before drying." },
          ],
        },
      ],
    },
    {
      id: "credits",
      n: "06",
      heading: "How it was made, and by whom",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Two of us.</strong> The idea and the photographs of Teksas are mine; the content, the models, and the code were made with Claude.",
            "<strong>Every lesson lists its sources,</strong> and the library gathers them with books and films.",
            "<strong>37 photographs from Wikimedia Commons,</strong> each with its author and licence on <a href=\"https://world-of-turtles.vercel.app/gatunki\">the species pages</a> and in the lessons. Teksas and the leatherback from Barbate are my own photographs.",
            "<strong>The third course on one frame.</strong> The lesson page, the quiz, and the way progress is saved come from its sisters; the shell map and the race are new.",
          ],
        },
      ],
    },
  ],
};
