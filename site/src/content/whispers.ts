import type { CaseStudy } from "./types";

/**
 * December 2026. A study for Konstancja's wordless picture book,
 * Whispers of the Enchanted Tree, and the second part she is now drawing,
 * working title "Ziarnko do ziarnka..." ("Grain by grain...").
 *
 * It is the first wall in the `books` band, listed at /books, after
 * Watercolours in the masthead, at her request on 13 December 2026.
 *
 * The stack from docs/case-study-kit/RULES.md is applied with the chapters
 * a picture book has facts for. No personas, no use cases, no handoff, and
 * no measured results are on record, so none is written. Chapter numbers
 * were written for this page.
 *
 * Sources (docs/copy-edit/log-whispers.md): the part 1 scans and the
 * cover file (cover.psd, ptaszek.psd, lornetka.psd) from her Watercolors
 * folder; the part 1 story text from her own file, quoted verbatim; the
 * part 2 script, storyboard, and layout sketches made with Claude in one
 * project thread in December 2026. Part 2 is not painted yet: her hand
 * storyboards reach spread 5b, and the page says so.
 *
 * Paths are literal strings so that scripts/check-content.mjs sees them.
 */

export const whispers: CaseStudy = {
  slug: "whispers-of-the-enchanted-tree",
  title: "Whispers of the Enchanted Tree",
  what: "A wordless picture book in watercolour and ink, and the second part in storyboard",
  lead:
    "A picture book with no words in it, so a child can tell the story their own way. Part two is on the drawing board.",
  status: { state: "live" },
  group: "books",
  cover: {
    kicker: "PERSONAL PROJECT · PICTURE BOOK",
    headline: ["Whispers of the", "Enchanted Tree"],
    subline: "a wordless picture book, and its sequel in storyboard",
    stamp: "WATERCOLOUR · INK · STORY · STORYBOARD · LAYOUT · MAZE",
    credit: "Author and illustrator · Personal project · 2024",
    org: "Personal project",
    art: { src: "/work/whispers-of-the-enchanted-tree/cover-book-2400.webp" },
    shot: { src: "/work/whispers-of-the-enchanted-tree/cover-photo-1600.webp" },
  },
  meta: [
    { label: "Role", value: "Author and illustrator: story, characters, design, and every painted page" },
    { label: "Format", value: "Landscape picture book, no text in the pictures, the author's story on the last page" },
    { label: "Medium", value: "Watercolour and ink, each page in its own ruled frame" },
    { label: "Part one", value: "Whispers of the Enchanted Tree, 2024 edition" },
    { label: "Part two", value: "Working title Ziarnko do ziarnka..., in storyboard since December 2026" },
    { label: "Tools", value: "Paper, brush, and pen; Photoshop for the cover; Claude for the part two script, storyboard, and layout sketches" },
  ],
  chapters: [
    {
      id: "opening",
      n: "00",
      heading: "In short",
      blocks: [
        {
          kind: "brief",
          rows: [
            {
              key: "What",
              value: "A picture book about Miko, a mouse who goes looking for the Oldest Tree, told in pictures only.",
            },
            {
              key: "Problem",
              value: "A story with no words has to be readable from the pictures alone, by an adult reading aloud or by a child alone.",
            },
            {
              key: "My role",
              value: "I wrote, designed, and painted part one, and I am drawing part two from a script and storyboard made with Claude.",
            },
            {
              key: "Decision 1",
              value: "No text in the book. My own version of the story sits on the last page, with an invitation to tell it differently.",
              shot: { src: "/work/whispers-of-the-enchanted-tree/spread-07-1600.webp", alt: "The last painted page beside the author's story text", to: "#part-one" },
            },
            {
              key: "Decision 2",
              value: "The reader knows more than the heroes: a watcher, a feather, or a tail at the edge of the page carries the plot.",
              shot: { src: "/work/whispers-of-the-enchanted-tree/spread-04-1600.webp", alt: "Borys watching the friends through binoculars, his eyes in the lake", to: "#part-one" },
            },
            {
              key: "Decision 3",
              value: "Part two changes the point of view on every spread: a beetle under a leaf, a bird on a bookcase, a fish under a dam.",
              shot: { src: "/work/whispers-of-the-enchanted-tree/sketch-spread-02.webp", alt: "Layout sketch of spread 2, the logging sign seen from under a leaf", to: "#layout" },
            },
            {
              key: "Outcome",
              value: "Part one is finished. Part two has a full script, a storyboard of every spread, and hand-drawn storyboards up to spread 5b.",
            },
            {
              key: "Period and team",
              value: "Part one, 2024, on my own. Part two from December 2026, the drawing mine, the script and sketches worked out with Claude.",
            },
          ],
        },
      ],
    },
    {
      id: "part-one",
      n: "01",
      heading: "Part one, as a book",
      standfirst: "Every spread of the 2024 edition, from the title page to the author's text.",
      blocks: [
        {
          kind: "passage",
          html:
            "<p>Miko, a little mouse, sets out with Professor Owl and Fox Psotek to find the Oldest Tree. <strong>Borys, a white bear, follows them with binoculars</strong> and throws a net over them at the tree, until Miko tells him that knowledge grows when it is shared.</p>",
        },
        {
          kind: "carousel",
          items: [
            { src: "/work/whispers-of-the-enchanted-tree/spread-01-2400.webp", title: "Title page", body: "Miko at the window of her hollow in the old oak, on the edge of the Dark Forest." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-02-2400.webp", title: "Setting out", body: "Miko walks into the forest and finds Professor Owl, with Fox Psotek close by." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-03-2400.webp", title: "The map", body: "The little bird with its purple flower flies ahead; Professor Owl's map shows the way to the Oldest Tree." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-04-2400.webp", title: "The watcher", body: "Binoculars in the bushes, and eyes in the lake: the reader sees Borys before the friends do." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-05-2400.webp", title: "The net", body: "At the Oldest Tree, Borys throws the net." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-06-2400.webp", title: "The change of heart", body: "Borys roars, then listens; on the right, he smiles under the moon." },
            { src: "/work/whispers-of-the-enchanted-tree/spread-07-2400.webp", title: "The end, and my story", body: "The last picture, and the story as I tell it." },
          ],
        },
        {
          kind: "fold",
          title: "The author's story from the last page, verbatim",
          hint: "Five paragraphs",
          blocks: [
            {
              kind: "passage",
              html:
                "<p><em>My story of Miko, the brave little mouse, goes like this, but you can tell it in a completely different way...</em></p>" +
                "<p>Miko, a little mouse with a big heart, lived alone in the hollow of an old oak tree on the edge of the Dark Forest. Every night, she dreamed of finding the Oldest Tree, which, according to legend, glowed with magical light once every hundred years. One day, armed with a map from Professor Owl and joined by Fox Psotek, she set off on her journey.</p>" +
                "<p>What they didn’t know was that Borys, a white bear, was secretly following them. He longed to claim the tree’s knowledge for himself. “Let them lead me to it,” he thought, watching them through his binoculars. After many adventures, Miko and her friends finally reached the Oldest Tree, its branches stretching up to the stars. They jumped and laughed with joy, until suddenly Borys threw a net over them. “This light will be mine!” he roared.</p>" +
                "<p>Miko looked at him bravely. “Borys, knowledge belongs to everyone. It grows when it’s shared.” Her words touched the bear’s heart. After a moment, he freed them from the net, and together they climbed the tree. When they reached the top, the light shone even brighter, and the moon, blending into the tree’s crown, completed the magical sight.</p>" +
                "<p>That evening, Miko sat in her hollow, but this time she wasn’t alone. Beside her were Fox Psotek, Professor Owl, and Borys. Together, they gazed at the tree glowing in the distance, enjoying their newly found friendship.</p>" +
                "<p>THE END</p>",
            },
          ],
        },
      ],
    },
    {
      id: "cover",
      n: "02",
      heading: "The cover",
      standfirst: "Front, spine, and back, set in one charcoal from the binoculars painting.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: "/work/whispers-of-the-enchanted-tree/cover-wrap-2400.webp",
          caption: "The cover laid flat. Front: title, rule, the bird with its flower, credit, and edition. Back: Borys' binoculars and the first line of the author's story.",
        },
        {
          kind: "points",
          items: [
            "<strong>The bird is the book's signature.</strong> It flies through part one with its purple flower, so it leads the front cover too.",
            "<strong>The binoculars belong to the back.</strong> They are the first clue a reader finds inside, and the back cover asks the question they raise.",
            "<strong>No painting on the front.</strong> A dark, quiet cover keeps every picture for the inside of the book.",
          ],
        },
      ],
    },
    {
      id: "part-two",
      n: "03",
      heading: "Part two, the story",
      maxim: "The villain plants the forest without meaning to.",
      standfirst: "The plot of Ziarnko do ziarnka..., the working title, which means grain by grain.",
      blocks: [
        {
          kind: "passage",
          html:
            "<p>One morning Miko finds a sign in front of her oak: <strong>the forest is to be cut down.</strong> The friends drive to the library, learn that seeds are best gathered in an old, healthy forest, and set off across fields, rain, and a river to collect them.</p>",
        },
        {
          kind: "points",
          items: [
            "<strong>Beaver the Builder put up the sign.</strong> He wants the trees for a great dam, and his spy, the Collector Magpie, is paid in shiny things.",
            "<strong>The Magpie steals the seed bag, then rides home on the truck bed</strong> and throws the seeds out by the handful, unseen by everyone but the little bird.",
            "<strong>The forest is gone when they return.</strong> Only the Oldest Tree stands, and Miko moves into it.",
            "<strong>At the full moon the tree sheds glowing seeds.</strong> The Magpie comes to steal them, looks down, and sees a green line of sprouts along the road: the seeds she threw away.",
            "<strong>Everyone plants together, the Beaver last,</strong> and the friends drive in a new sign: here a new forest grows.",
          ],
        },
        {
          kind: "points",
          items: [
            "<strong>A new antagonist in each part.</strong> Borys stays in part one.",
            "<strong>A magpie feather replaces the binoculars</strong> as the clue the reader learns to look for.",
            "<strong>The little bird is the only witness,</strong> and the dotted line of its flight from part one returns as the dotted line of seeds.",
          ],
        },
      ],
    },
    {
      id: "process",
      n: "04",
      heading: "From an idea to a storyboard",
      standfirst: "How part two moved from a conversation to pages I can draw from.",
      blocks: [
        {
          kind: "flow",
          stages: [
            { title: "Brainstorm", body: "I described the idea; Claude proposed antagonists, twists, and endings, and I chose: the Beaver, the Magpie as his spy, the seeds thrown from the car." },
            { title: "Script", body: "Every spread written down: what happens, the frame and point of view, and a secret only the reader sees." },
            { title: "Storyboard", body: "A printable sheet of empty frames with the script beside each, so I could draw on paper." },
            { title: "Layout sketches", body: "Flat drawings of each spread, to make terms like 'cut off by the top edge' visible." },
            { title: "My storyboards", body: "I redrew the spreads by hand up to 5b, and the script changed where my drawing did." },
          ],
        },
        {
          kind: "shot",
          width: "wall",
          folded: true,
          src: "/work/whispers-of-the-enchanted-tree/storyboard-sheet-01.webp",
          caption: "The first storyboard sheet: title page and spreads 1, 1a, and 2, each with its scene, frame, and secret, in Polish.",
        },
      ],
    },
    {
      id: "layout",
      n: "05",
      heading: "Layout sketches",
      maxim: "Every spread is seen from somewhere new.",
      standfirst: "Four of the sketches, with the clues numbered as the script lists them.",
      blocks: [
        {
          kind: "tabs",
          label: "Layout sketches",
          items: [
            {
              label: "The sign",
              blocks: [
                {
                  kind: "shot",
                  width: "wall",
                  src: "/work/whispers-of-the-enchanted-tree/sketch-spread-02.webp",
                  caption: "Spread 2 from under a leaf: the sign too big for the page, a post gnawed by teeth, a flat tail leaving the frame, and the first magpie feather.",
                },
              ],
            },
            {
              label: "The library",
              blocks: [
                {
                  kind: "shot",
                  width: "wall",
                  src: "/work/whispers-of-the-enchanted-tree/sketch-library-maze.webp",
                  caption: "Spread 4 from the top of a bookcase: the shelves form a real maze a child can trace from the door to the seed book.",
                },
                {
                  kind: "shot",
                  width: "wall",
                  folded: true,
                  src: "/work/whispers-of-the-enchanted-tree/sketch-maze-solution.webp",
                  caption: "The maze solved, for the author only.",
                },
              ],
            },
            {
              label: "The way home",
              blocks: [
                {
                  kind: "shot",
                  width: "wall",
                  src: "/work/whispers-of-the-enchanted-tree/sketch-return-trip.webp",
                  caption: "Spread 8 from above: the truck drives right to left, home, and a dotted line of seeds trails behind it.",
                },
              ],
            },
            {
              label: "The full moon",
              blocks: [
                {
                  kind: "shot",
                  width: "wall",
                  src: "/work/whispers-of-the-enchanted-tree/sketch-full-moon.webp",
                  caption: "Spread 12: the glowing tree, and the road at night through the Magpie's eyes, lit by the sprouts she planted.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "credits",
      n: "06",
      heading: "How it was made, and by whom",
      standfirst: "Who did what, on both parts.",
      blocks: [
        {
          kind: "points",
          items: [
            "<strong>Part one is mine entirely:</strong> the story, the characters, the paintings, the layout, and the cover file.",
            "<strong>In part two, every choice of story is mine.</strong> Claude proposed options in conversation; I chose the antagonists, the feather, the old forest, and the ending.",
            "<strong>Claude wrote the script from those choices</strong> and drew the storyboard sheet, the layout sketches, and the maze, all as guides for my drawing, not as illustrations.",
            "<strong>Claude prepared this page's images:</strong> it cropped my scans, set them into the book mockups, and typeset the front and back cover from my cover file, bird, and binoculars.",
          ],
        },
      ],
    },
  ],
};
