import type { CaseStudy } from "./types";

/**
 * studiobukle: a new name, an identity, and a website for Magda's upholstery
 * studio near Kwidzyn. It sits in `website`, after the mentor website,
 * because it is client work. The repository is private, so the strip has no
 * Source row.
 *
 * The naming, the identity, the brand book, and the design direction are
 * mine; Claude, Anthropic's AI model, wrote the code with me in Claude Code.
 * The cover credit and the Role row say both, as on the mentor website.
 *
 * Written for readers whose first language is not English: one idea per
 * sentence, common words, active voice (docs/STYLE.md). The client's
 * feedback is quoted in English translation, with her consent of
 * 11 December 2026.
 *
 * "Before" is https://nadlesnym.pl (WordPress and Kubio), measured and
 * captured on 12 December 2026 with Playwright at 1440 by 900 and 390 by
 * 844, at 2x. "After" is the site at commit 6d53d40 of
 * Konstancja-Tanjga/studiobukle (18 December 2026, with the client's
 * corrections of 17 December applied), served locally, at the same sizes.
 * Contact, process, and the try-on tool are from commit 909f8df of the
 * earlier private repository, Konstancja-Tanjga/studiobukle-prywatne,
 * because those parts did not change. The fabric clip is from 909f8df too:
 * it shows the earlier set of 22 swatches, and its caption names none of
 * them. The photographs of finished work are the client's own. Every number has its source in
 * docs/copy-edit/log-studiobukle.md.
 * Nothing about use was measured, so the Outcome row says what was
 * delivered, and that use is not measured.
 */

const C = "/work/studiobukle";

export const studiobukle: CaseStudy = {
  slug: "studiobukle",
  title: "An upholstery studio",
  what: "A new name, identity, and website for an upholstery studio that works for interior designers, with fabrics shown on furniture in 3D",
  lead:
    "Magda restores antique furniture and sews curtains in a studio near Kwidzyn, mostly for interior designers. She did not like her studio's name or its site. We found a new name together, and I designed an identity and a site where a fabric swatch upholsters a chair in the browser.",
  status: { state: "live" },
  group: "website",
  cover: {
    tone: "thread",
    kicker: "CLIENT WORK · NAME, IDENTITY, AND WEBSITE",
    headline: ["An upholstery", "studio"],
    subline: "from four rounds of directions to a fabric on a chair in 3D",
    stamp: "NAMING · BRAND BOOK · FIVE PAGES · FABRICS IN 3D · LABELS",
    credit: "Name, identity, design, and direction · Built with Claude · 2026",
    org: "studiobukle",
    art: { src: `${C}/00-cover.jpg` },
    shot: { src: `${C}/00-cover.jpg` },
  },
  meta: [
    { label: "Role", value: "Naming with the client, identity and brand book, page design, and direction. Code written with Claude" },
    { label: "Client", value: "Magda, an upholsterer trained in London, with a studio near Kwidzyn, Poland" },
    { label: "Made with", value: "HTML, CSS, and JavaScript, no framework. three.js for the fabrics in 3D" },
    { label: "Live", value: "studiobukle.pl", href: "https://studiobukle.pl" },
    { label: "Before", value: "nadlesnym.pl, a WordPress site. Its screens are in chapter 01" },
    { label: "Screens", value: "In Polish, as on the site. The photographs of finished work are the client's own" },
    { label: "Period", value: "December 2026" },
  ],
  chapters: [
    /* ---------------------------------------------------------------- 00 */
    {
      id: "in-short",
      n: "00",
      heading: "In short",
      blocks: [
        {
          kind: "brief",
          rows: [
            {
              key: "What",
              value: "A new name, an identity, and a website for an upholstery studio that works mostly for interior designers.",
            },
            {
              key: "Approach",
              value: "I showed working directions side by side, not single mock-ups. Then I turned each piece of feedback into a decision with a date.",
            },
            {
              key: "Starting point",
              value: "The old site loaded 13 font families and a 12.7 MB video. Its contact page repeated the services page.",
            },
            {
              key: "My role",
              value: "I found the name with the client, designed the identity and the site, and directed the build. Claude wrote the code with me.",
            },
            {
              key: "Decision 1",
              value: "The page is one scroll. The right half always shows the work that the visitor is reading about.",
              shot: { src: `${C}/new-desk-areas.jpg`, alt: "Restoration on the left, a green upholstered bench from her finished work on the right", to: "#full-height" },
            },
            {
              key: "Decision 2",
              value: "A click on a fabric swatch upholsters an armchair, a sofa, or a Roman blind in 3D.",
              shot: { src: `${C}/new-desk-fabrics-pattern.jpg`, alt: "Swatches on the left, an armchair in the chosen pattern on the right", to: "#fabrics" },
            },
            {
              key: "Decision 3",
              value: "One brass thread with a loop runs from the logo to the label sewn into each curtain.",
              shot: { src: `${C}/brand-woven-label.jpg`, alt: "The brand book page of the woven label, with the thread under the name", to: "#identity" },
            },
            {
              key: "Outcome",
              value: "The client chose the name and the direction. The site is online, with her photographs, her texts, and two reviews from her clients. Use is not measured yet.",
            },
            {
              key: "Period and team",
              value: "December 2026. Me and the client, with Claude writing the code.",
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 01 */
    {
      id: "old-site",
      n: "01",
      heading: "Before: the site on a first visit",
      maxim: "An interior designer must see in five seconds what the studio makes and how to start.",
      standfirst: "This chapter shows the old site before my work. The notes record what I noticed as a first-time visitor. Point at a note to read it.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: `${C}/old-desk-hero.jpg`,
          caption: "Before, on a desktop: the old name over a video, and one button that starts a phone call.",
          hotspots: [
            { x: 24, y: 4, text: "The header repeats a description, “Pracownia tapicerska i tekstyliów wnętrzarskich” (upholstery and interior textiles studio). The page has no logo." },
            { x: 3, y: 50, text: "The video is square, so grey bands show at its sides on a wide screen." },
            { x: 50, y: 35, text: "The old name, Pracownia Nad Leśnym, in capitals. The client did not like it." },
            { x: 76, y: 55, text: "The only button says “Zadzwoń” (Call). Nothing leads to a consultation or to finished work.", side: "left" },
            { x: 91, y: 95, text: "A chat bubble and a phone button cover the page on every screen.", side: "left" },
          ],
        },
        {
          kind: "shot",
          width: "wall",
          src: `${C}/old-desk-examples.jpg`,
          caption: "Before: three services in small capitals, then a broken image in the first example.",
          hotspots: [
            { x: 64, y: 4, text: "Two items in the menu, Services and Contact. Restoration, the main service, has no page of its own." },
            { x: 21, y: 39, text: "Headings in spaced capitals, in a serif. Body text in a second typeface." },
            { x: 10, y: 93, text: "The first example, “Traditional upholstery and antique restoration”, shows a broken image." },
          ],
        },
        {
          kind: "set",
          size: "phone",
          items: [
            { src: `${C}/old-phone-hero.jpg`, caption: "Before, on a phone: the old name and the call button over the video." },
            { src: `${C}/old-phone-services.jpg`, caption: "Before: services as long cards, one after another." },
            {
              src: `${C}/old-phone-form.jpg`,
              caption: "Before: the contact form. The phone field starts with +34, the code for Spain.",
              hotspots: [{ x: 30, y: 12, text: "+34 and a Spanish flag, on a Polish site." }],
            },
          ],
          caption: "Before, on a phone, 390 by 844 px.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 02 */
    {
      id: "audit",
      n: "02",
      heading: "What the audit found",
      standfirst: "I measured the home page of the old site in a browser, at 1440 and 390 px. The numbers are my starting points, not a grade.",
      blocks: [
        {
          kind: "stats",
          items: [
            { value: "13", label: "font families declared on one page" },
            { value: "12.7 MB", label: "one video file in the first screen, on a phone too" },
            { value: "6", label: "H1 headings, one on every section" },
            { value: "22 of 33", label: "images with alternative text made from a file name" },
            { value: "1", label: "text shared by the Contact and the Services page" },
            { value: "+34", label: "the default phone code in the form, for Spain" },
          ],
        },
        {
          kind: "points",
          fold: "All the findings, one line each",
          items: [
            "<b>No way to start a project.</b> The only button in the first screen starts a phone call. The page offers no consultation and no booking.",
            "<b>No page for restoration.</b> The menu has Services and Contact, and the main service has no address of its own.",
            "<b>Contact repeats Services.</b> /contact/ and /services/ show the same text under different titles.",
            "<b>Generic titles.</b> The home page title starts with “Home -”, and the description is the first lines of the page, cut off.",
            "<b>Thirteen font families.</b> Seven of them load on the home page, which also loads a 12.7 MB video.",
            "<b>Alternative text from file names.</b> 22 of 33 images describe themselves as strings such as “d847e230 1ec2 44ee”.",
            "<b>A broken image</b> in the first example of finished work.",
            "<b>The wrong country</b> in the phone field of the form.",
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      id: "rounds",
      n: "03",
      heading: "Four rounds, side by side",
      maxim: "A client says more about two working options than about one picture.",
      standfirst: "Each round was one page with working versions in tabs, motion included. The client compared them and told me which one and why.",
      blocks: [
        {
          kind: "flow",
          stages: [
            { title: "Round 1: three directions", body: "An English workshop, a gallery of fabrics, and the studio from the inside. Each as a working first screen." },
            { title: "Round 2: one system", body: "The type and colours she liked, joined into one system, with three first screens." },
            { title: "Round 3: her video", body: "Her own video in every version, and a palette of five colours." },
            { title: "Round 4: two layouts", body: "A framed video, and a full-height page where the picture follows the text. She chose the second." },
          ],
          note: "Every decision went into one file with its date and its reason, so a closed question stayed closed.",
        },
        {
          kind: "tabs",
          label: "The rounds",
          items: [
            { label: "Round 1", blocks: [{ kind: "shot", width: "wall", src: `${C}/round-1.jpg`, caption: "Round 1, the English workshop: green, brass studs, and a drawn armchair. She liked the green and the booking card, and nothing else." }] },
            { label: "Round 2", blocks: [{ kind: "shot", width: "wall", src: `${C}/round-2.jpg`, caption: "Round 2: a section of a seat, built layer by layer. She rejected it." }] },
            { label: "Round 3", blocks: [{ kind: "shot", width: "wall", src: `${C}/round-3.jpg`, caption: "Round 3: her video, revealed like a Roman blind going up. The palette is down to five colours." }] },
            { label: "Round 4", blocks: [{ kind: "shot", width: "wall", src: `${C}/round-4.jpg`, caption: "Round 4: the framed layout. The full-height layout won and is in chapter 05." }] },
          ],
        },
        {
          kind: "points",
          items: [
            "<b>“It looks like the 1990s, and the gold studs are too much.”</b> No literal decoration: no studs and no drawn furniture.",
            "<b>“Too many similar colours.”</b> The palette went from seven colours to five.",
            "<b>“The font and the colours are good, delicate.”</b> Archivo stayed, and the headings became lighter.",
            "<b>“The card is pretentious.”</b> The booking card in the first screen went.",
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 04 */
    {
      id: "identity",
      n: "04",
      heading: "A name and a thread",
      maxim: "A studio name should sound like the craft and be easy to say on the phone.",
      standfirst: "The client asked for ideas for a new name. We looked in Polish idioms and in the words of the craft.",
      blocks: [
        {
          kind: "points",
          items: [
            "<b>Idioms first.</b> Grubymi nićmi (with coarse thread), Na zakładkę (with an overlap), and Na sprężynach (on springs) each got a logo and a detail of its own.",
            "<b>The client chose bukle.</b> Bouclé is a fabric of small loops, and in Polish bukle also means curls. bukle.pl was taken, so the name became studiobukle, one word, in lowercase.",
            "<b>One thread with one loop.</b> A brass line runs under the name. On the site, the same line draws itself over each section.",
            "<b>A brand book of 20 pages</b> for the client, her printer, and her embroiderer: the logotype in curves, colours, type, photography, motion, and tone of voice.",
          ],
        },
        {
          kind: "shot",
          width: "wall",
          src: `${C}/round-names.jpg`,
          caption: "The naming round: each name in a logo, with its own detail under the name, and a preview on a desktop and a phone.",
        },
        {
          kind: "palette",
          standfirst: "Five colours, each with one job. Paper is the only background, and brass is never text.",
          items: [
            { hex: "#F7F6F2", name: "Paper", role: "The only background" },
            { hex: "#24231F", name: "Graphite", role: "Text and the logo", note: "14.5:1 on paper" },
            { hex: "#1F3B2E", name: "Workshop green", role: "Buttons only", note: "11.3:1 with paper text" },
            { hex: "#B08D3E", name: "Brass", role: "Lines of 1 px and the thread", note: "Never text" },
            { hex: "#3F6694", name: "Tailor's chalk", role: "Links and markers", note: "5.5:1 on paper" },
          ],
        },
        {
          kind: "set",
          size: "wide",
          items: [
            { src: `${C}/brand-cover.jpg`, caption: "The cover of the brand book, A4 landscape." },
            { src: `${C}/brand-logotype.jpg`, caption: "The logotype: “studio” lighter, “bukle” heavier, and the thread with its loop." },
            { src: `${C}/brand-colour.jpg`, caption: "Colour, with HEX, RGB, CMYK, and an approximate Pantone value for each." },
            { src: `${C}/brand-key-visuals.jpg`, caption: "Key visuals: the thread through a photograph, before and after, and a swatch book." },
          ],
          caption: "Four of the 20 pages of the brand book.",
        },
        {
          kind: "duo",
          items: [
            { src: `${C}/brand-price-tag.jpg`, caption: "A price tag for furniture, 60 by 100 mm, folded from a strip. Three print on one A4 sheet." },
            { src: `${C}/brand-woven-label.jpg`, caption: "A woven label, 50 by 20 mm, sewn into curtains, Roman blinds, and cushions." },
          ],
          caption: "The identity off the screen: a tag and a label she can order.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 05 */
    {
      id: "full-height",
      n: "05",
      heading: "The picture follows the reading",
      maxim: "The right half of the screen always shows what the left half is talking about.",
      standfirst: "Point at the screen to read the notes.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: `${C}/new-desk-areas.jpg`,
          caption: "After, on a desktop: the visitor reads about restoration, and the right half shows the studio's finished work.",
          hotspots: [
            { x: 20, y: 57, text: "Three areas of work, one at a time: restoration, furniture to order, and window and interior dressing. Each leads to a page of its own." },
            { x: 72, y: 45, text: "When the next area scrolls in, its picture rolls down like a Roman blind, with a brass line on the edge.", side: "left" },
          ],
        },
        {
          kind: "shot",
          width: "wall",
          src: `${C}/new-desk-cases.jpg`,
          caption: "Finished work in the client's own photographs: five projects on the home page, one at a time.",
          hotspots: [
            { x: 52, y: 6, text: "Her own photograph. The counter shows one of five." },
            { x: 20, y: 42, text: "Each project names the scope and the fabric." },
          ],
        },
        {
          kind: "points",
          items: [
            "<b>A phone has its own layout.</b> On a phone, a fixed picture took half the screen from the text. The client said that it did not work, so the phone shows the video at the top and carousels below it.",
            "<b>Before and after waits for pairs.</b> The slider and the switch are built, and they stay off until the client has photographs from before the work.",
          ],
        },
        {
          kind: "set",
          size: "phone",
          items: [
            { src: `${C}/new-phone-hero.jpg`, caption: "After, on a phone: her video at the top, then one sentence and the button." },
            { src: `${C}/new-phone-areas.jpg`, caption: "The areas as a carousel with a counter." },
            { src: `${C}/new-phone-cases.jpg`, caption: "Finished work as a carousel, with the scope and the fabric under each photograph." },
            { src: `${C}/new-phone-contact.jpg`, caption: "Contact: WhatsApp first, then a free 30-minute consultation." },
          ],
          caption: "After, on a phone, 390 by 844 px.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 06 */
    {
      id: "fabrics",
      n: "06",
      heading: "The fabric on the furniture, before it exists",
      maxim: "A swatch the size of a hand does not show what a whole armchair will look like.",
      blocks: [
        {
          kind: "video",
          width: "wall",
          src: `${C}/fabric-on-furniture.mp4`,
          poster: `${C}/fabric-on-furniture-poster.jpg`,
          title: "A swatch click upholsters an armchair, a sofa, and a Roman blind in 3D",
          caption: "A click on a swatch changes the fabric. The old fabric rolls away like a blind. The tabs move the same fabric to a sofa and a Roman blind.",
        },
        {
          kind: "points",
          items: [
            "<b>Three models of my own.</b> An armchair, a sofa with a floor lamp, and a window with a Roman blind, built in three.js beside a white wall.",
            "<b>Patterns at their real scale.</b> A pattern repeats at about 55 cm, as on a roll of fabric. Plain fabrics take the colour of the swatch, with grain, and velour gets a sheen.",
            "<b>Filters that a designer uses.</b> 76 swatches, filtered by kind, colour, and pattern. Most are from the collections of the producers the client works with. Los caballos is my own watercolour pattern, credited on the swatch.",
            "<b>Nothing breaks without WebGL.</b> The tabs disappear, and the photograph of the swatch stays.",
          ],
        },
        {
          kind: "duo",
          items: [
            { src: `${C}/new-desk-fabrics-sofa.jpg`, caption: "The same pattern on a sofa, with a brass floor lamp." },
            { src: `${C}/new-desk-fabrics-blind.jpg`, caption: "The same pattern on a Roman blind." },
          ],
        },
        {
          kind: "set",
          size: "phone",
          items: [
            { src: `${C}/new-phone-fabrics.jpg`, caption: "On a phone, the armchair sits above the filters." },
            { src: `${C}/new-phone-try-on.jpg`, caption: "A tool for phones: photograph your armchair, tap the upholstery, and choose a fabric. The photograph never leaves the phone." },
          ],
          caption: "The fabrics on a phone, and the try-on tool.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 07 */
    {
      id: "designers",
      n: "07",
      heading: "Written for interior designers",
      standfirst: "The studio works mostly for interior designers, so the page answers their questions before the first call.",
      blocks: [
        {
          kind: "points",
          items: [
            "<b>WhatsApp first.</b> The main button opens WhatsApp, where the client answers fastest. The form builds the same message and asks for a phone number.",
            "<b>A free consultation of 30 minutes,</b> ready for her Calendly calendar inside the page.",
            "<b>All finished work on one page.</b> Filters by area, furniture, interior, fabric, colour, and style. The filters live in the address, so a designer can send a link.",
            "<b>Questions designers ask:</b> reach, lead times, quotes, their client's own fabric, invoices, and samples.",
            "<b>Found by search and by AI agents.</b> A title and a description for each page, LocalBusiness and FAQPage data, and an llms.txt file.",
            "<b>Honest states.</b> A review before launch found a form that said “sent” and sent nothing. It now opens WhatsApp or email with the message ready.",
          ],
        },
        {
          kind: "tabs",
          label: "For designers",
          items: [
            { label: "Finished work", blocks: [{ kind: "shot", width: "wall", src: `${C}/new-desk-all-cases.jpg`, caption: "All finished work, 36 projects, with filters and their counts." }] },
            { label: "Contact", blocks: [{ kind: "shot", width: "wall", src: `${C}/new-desk-contact.jpg`, caption: "Contact: WhatsApp, the form, and the place for her calendar." }] },
            { label: "Process", blocks: [{ kind: "shot", width: "wall", src: `${C}/new-desk-process.jpg`, caption: "How the work goes, in two versions: the studio makes the designer's project, or designs it with them." }] },
          ],
        },
        {
          kind: "set",
          size: "phone",
          items: [{ src: `${C}/new-phone-all-cases.jpg`, caption: "Finished work on a phone: two columns, and filters in a sheet from the bottom." }],
        },
      ],
    },

    /* ---------------------------------------------------------------- 08 */
    {
      id: "corrections",
      n: "08",
      heading: "Her corrections, applied",
      maxim: "A site for a craft is finished when the craft is on it: her photographs, her words, her fabrics.",
      standfirst: "On 17 December 2026 the client sent her photographs, her texts, and a list of corrections. Each one became a change of its own, merged on 17 and 18 December.",
      blocks: [
        {
          kind: "points",
          items: [
            "<b>Her own work.</b> 58 of her photographs became 36 projects, and the stand-ins are gone. The home page shows five of them.",
            "<b>A page for each area.</b> Restoration, furniture to order, and window and interior dressing each got a page, with her categories and her photographs. Where she had no photographs yet, simple drawings show the shapes, and nothing pretends to be finished work.",
            "<b>Her words.</b> Her own text in About me, her portrait, and two reviews from her clients in place of the empty quotes. The scan of her diploma stays off the page.",
            "<b>Her fabrics.</b> Velour in place of velvet, and new kinds for wool and for abstract patterns. The swatches went from 22 to 76, and the new ones come from the collections of the producers she works with.",
            "<b>No notes to fill in.</b> I removed every “to be completed” and “coming soon” note. An empty field is now hidden.",
            "<b>Two small fixes.</b> The loop under the logo now lies on the progress line, and the Roman blind in 3D lost a bracket that it does not have.",
          ],
        },
        {
          kind: "set",
          size: "wide",
          items: [
            { src: `${C}/new-desk-renovation.jpg`, caption: "Restoration: modern and mid-century furniture, in her photographs." },
            { src: `${C}/new-desk-to-order.jpg`, caption: "Furniture to order, one category after another." },
            { src: `${C}/new-desk-decor.jpg`, caption: "Window and interior dressing: five curtain headings, each drawn." },
          ],
          caption: "The three area pages added after her corrections, on a desktop.",
        },
        {
          kind: "shot",
          src: `${C}/new-desk-reviews.jpg`,
          caption: "Reviews from two of her clients, in English, as they wrote them.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 09 */
    {
      id: "differently",
      n: "09",
      heading: "What I would do differently",
      blocks: [
        {
          kind: "joint",
          question: "What would make the next project faster and easier to judge?",
          answers: [
            "Ask for the client's own photographs and texts before the design. They arrived after the layout was set, and 58 photographs had to be sorted into 36 projects.",
            "Ask for photographs from before the work, too. The before and after slider is built and waits for them.",
            "Count the enquiries from the old site first, so that the new site can show a change.",
            "Check the domain before the name is final. Our first choice, bukle.pl, was taken.",
          ],
        },
      ],
    },
  ],
};
