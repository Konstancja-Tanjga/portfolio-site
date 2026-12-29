import type { CaseStudy } from "./types";

/**
 * The rebuild of krzysztofkwiecien.com, the site of a career mentor for
 * senior leaders. It sits in `website`, the band for client sites, because it
 * is a commercial job, live on his domain since 8 December 2026. At
 * Konstancja's request of 9 December 2026 it moved there from `practice`.
 *
 * The audit, the visual system, and the design direction are mine; Claude,
 * Anthropic's AI model, wrote the code with me in Claude Code. The cover
 * credit and the Role row say both, as on SailRock; change them together.
 *
 * Written for readers whose first language is not English: one idea per
 * sentence, common words, active voice (docs/STYLE.md).
 *
 * Every screen is a flat screenshot of the live site, taken on 7 December
 * 2026 with Playwright at 1440 by 900 and 390 by 844, at 2x. "Before" is
 * https://krzysztofkwiecien.com (WordPress); "after" is
 * https://krzysztofkwiecien.vercel.app, deployed from commit c41a20c of
 * Konstancja-Tanjga/krzysztofkw. Every number has its source in
 * docs/copy-edit/log-mentor-website.md. Nothing about use was measured, so
 * the Outcome row says what was delivered and accepted, and that use is
 * not measured.
 *
 * Chapter 08 shows the launch on his MyDevil hosting on 8 December 2026.
 * Its two images are crops of the hosting's own SSH terminal, taken by
 * Konstancja that day; the account login and the database name are
 * pixelated, nothing else is changed.
 */

export const mentorWebsite: CaseStudy = {
  slug: "mentor-website",
  title: "A mentor's website",
  what: "The website of a career mentor for senior leaders, rebuilt from WordPress as one light page with booking in a real calendar",
  lead:
    "Krzysztof Kwiecień mentors senior leaders. I looked at his WordPress site as a first-time visitor would, wrote down what I noticed, and proposed changes. Then I built a visual system from his logo and designed one page that ends in his calendar. He accepted the design and corrected only the copy.",
  status: { state: "live" },
  group: "website",
  cover: {
    tone: "calendar",
    kicker: "CLIENT WORK · WEBSITE REBUILD",
    headline: ["A mentor's", "website"],
    subline: "from a first visit to one page that ends in a calendar",
    stamp: "UX AUDIT · VISUAL SYSTEM · ONE PAGE · CALENDLY · MOBILE",
    credit: "Audit, design and direction · Built with Claude · 2026",
    org: "Krzysztof Kwiecień",
    art: { src: "/work/mentor-website/new-desk-hero.jpg" },
    shot: { src: "/work/mentor-website/00-cover.jpg" },
  },
  meta: [
    { label: "Role", value: "UX audit, visual system, page design, direction, and launch. Code written with Claude" },
    { label: "Client", value: "Krzysztof Kwiecień, career mentor, ICF coach, and Hogan assessor" },
    { label: "Made with", value: "HTML, CSS, and JavaScript, no framework. Calendly for booking" },
    { label: "Live", value: "krzysztofkwiecien.com", href: "https://krzysztofkwiecien.com" },
    { label: "Before", value: "The WordPress site. Its screens are in chapter 01" },
    { label: "Screens", value: "The old site in its own English version. The new site in Google Translate, until his English text is ready" },
    { label: "Source", value: "Public on GitHub: the code, the redirects, and the README", href: "https://github.com/Konstancja-Tanjga/krzysztofkwiecien.com" },
    { label: "Period", value: "November to December 2026" },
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
              value:
                "The website of a career mentor for senior leaders, rebuilt from a WordPress template as one page.",
            },
            {
              key: "Approach",
              value:
                "This study shows how I work. I look at a site as a first-time visitor, I write down what I notice, and I explain each decision. The notes describe the page, not the people who made it.",
            },
            {
              key: "Starting point",
              value:
                "On a first visit, I had to search for the offer, and booking led to a contact page. On a phone, the only booking button sat almost five screens down.",
            },
            {
              key: "My role",
              value:
                "I audited the old site, set the visual system, designed the page, and directed the build. Then I replaced the old site with the new one on his hosting. Claude wrote the code with me.",
            },
            {
              key: "Decision 1",
              value:
                "The first screen asks a question of the kind he asks leaders, with the booking button next to it.",
              shot: { src: "/work/mentor-website/new-desk-hero.jpg", alt: "The new first screen: a question, his photograph, and the booking button", to: "#first-screen" },
            },
            {
              key: "Decision 2",
              value:
                "Two audiences share one page. A switch shows four situations for a leader or four for a company.",
              shot: { src: "/work/mentor-website/new-desk-paths.jpg", alt: "The switch between a leader and a company, with one situation open", to: "#situations" },
            },
            {
              key: "Decision 3",
              value:
                "The visitor picks a topic on the site and a time in his Calendly calendar. The topic arrives with the booking.",
              shot: { src: "/work/mentor-website/new-desk-booking-2.jpg", alt: "Step 2 of booking, his Calendly calendar inside the page", to: "#booking" },
            },
            {
              key: "Outcome",
              value:
                "The client accepted the design and sent only text corrections. I launched the site on his hosting on 8 December 2026. Use is not measured yet.",
            },
            {
              key: "Period and team",
              value: "November to December 2026. Me and the client, with Claude writing the code.",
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
      maxim: "A visitor must see in five seconds who this is and what to do next.",
      standfirst: "This chapter shows the old WordPress site before my work. The notes record what I noticed as a first-time visitor and the questions it raised for me. Point at a note to read it.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/old-desk-hero.jpg",
          caption: "Before, on a desktop: three blocks of equal weight. As a first-time visitor, I did not know where to start.",
          hotspots: [
            { x: 12, y: 10, text: "The name sits on the left, and the logo repeats it in the centre. The brand appears twice." },
            { x: 49, y: 12, text: "A green triangle in the logo, and later one green word on the page. Nothing explains the green. I saw that it came from the logo only after some time." },
            { x: 6, y: 28, text: "Three equal blocks. None of them is a heading: the page has no H1." },
            { x: 33, y: 52, text: "The two blocks swap places on a click. On the business page, “For your business!” moves to the left and “For You!” to the right. I lost track of which was which." },
            { x: 46, y: 32, text: "Orange carries the text and the lines, but the logo is navy and green." },
            { x: 64, y: 78, text: "Three type styles on one screen: a serif, a bold sans serif, and italics." },
            { x: 8, y: 88, text: "Slogans, the offer, and his credentials all get the same weight. As a visitor, I did not know what to read first." },
          ],
        },
        {
          kind: "set",
          size: "phone",
          items: [
            {
              src: "/work/mentor-website/old-phone-hero.jpg",
              caption: "Before, on a phone: two slogans fill the screen. No photograph and no button.",
              hotspots: [
                { x: 45, y: 21, text: "A slogan, not an offer." },
                { x: 50, y: 50, text: "Orange on navy, in bold type." },
              ],
            },
            {
              src: "/work/mentor-website/old-phone-cta.jpg",
              caption: "Before: the first booking button, 4 109 px down the page. It opens a contact page with his email address.",
              hotspots: [{ x: 33, y: 65, text: "The only call to action. It leads to a contact page, not a calendar." }],
            },
            {
              src: "/work/mentor-website/old-phone-voices.jpg",
              caption: "Before: each recommendation stops in the middle of a sentence.",
              hotspots: [{ x: 37, y: 40, text: "“See more” hides the rest of the quote." }],
            },
            {
              src: "/work/mentor-website/old-phone-footer.jpg",
              caption: "Before: the footer, with a LinkedIn link that does not open his profile.",
              hotspots: [{ x: 15, y: 76, text: "“linkedin” opens linkedin.com, not his profile." }],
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
      standfirst: "I measured the English home page of the old site in a browser, at 1440 and 390 px. The numbers are my starting points for the design, not a grade.",
      blocks: [
        {
          kind: "stats",
          items: [
            { value: "4.9", label: "phone screens of scrolling to the first booking button" },
            { value: "0", label: "H1 headings: every heading is an H3" },
            { value: "2", label: "sub-pages, one for each audience, with the same blocks in a different order" },
            { value: "18", label: "of 21 links and buttons smaller than 44 px on a phone" },
            { value: "3", label: "type styles on one screen" },
            { value: "0", label: "links to his LinkedIn profile" },
          ],
        },
        {
          kind: "fold",
          title: "All eleven findings, one line each",
          hint: "Open: the full list",
          blocks: [
            {
              kind: "points",
              items: [
                "<b>No booking on the first screen.</b> The only button, “Start the conversation”, sits 2 713 px down on a desktop and 4 109 px down on a phone. It opens a contact page.",
                "<b>No outline.</b> The page has no H1 and no H2. Every heading is an H3.",
                "<b>Blocks that swap places.</b> “For You!” and “For your business!” change sides on a click.",
                "<b>One weight for everything.</b> Slogans, the offer, and his credentials get the same weight.",
                "<b>Three type styles on one screen.</b> Montserrat in bold, Playfair Display, and italic quotes.",
                "<b>An orange the logo does not explain.</b> Orange leads the page, but the logo is navy and green.",
                "<b>Slogans before facts.</b> His credentials sit at the bottom of the page.",
                "<b>Recommendations cut short.</b> Each quote stops in the middle of a sentence, behind “See more”.",
                "<b>Links that lead elsewhere.</b> “linkedin” opens linkedin.com. In the Polish version, “strona główna” (home page) opens the About page.",
                "<b>Small targets on a phone.</b> 18 of 21 links and buttons are smaller than 44 px.",
                "<b>Basics to add.</b> No meta description, and no alternative text on either photograph.",
              ],
            },
          ],
        },
        {
          kind: "fold",
          title: "The evidence: recommendations and footer of the old site",
          hint: "Open: two screens with notes",
          blocks: [
            {
              kind: "shot",
              width: "wall",
              src: "/work/mentor-website/old-desk-voices.jpg",
              caption: "Recommendations on the old site: every quote ends with an ellipsis and a link.",
            },
            {
              kind: "shot",
              width: "wall",
              src: "/work/mentor-website/old-desk-footer.jpg",
              caption: "The old footer: the LinkedIn link opens linkedin.com, and his credentials sit just above it.",
              hotspots: [
                { x: 8, y: 83, text: "Opens linkedin.com, not his profile." },
                { x: 30, y: 25, text: "His credentials, at the very bottom of the page." },
              ],
            },
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 03 */
    {
      id: "first-screen",
      n: "03",
      heading: "One question and one button",
      maxim: "A question of the kind he asks on the first call says more than a slogan.",
      standfirst: "Point at the screen to read the notes.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/new-desk-hero.jpg",
          caption: "After, on a desktop: one question, his photograph, and the booking button on the first screen. His facts follow right below it.",
          hotspots: [
            { x: 13, y: 9, text: "The logo in the top-left corner: one brand mark, with his name and role beside it." },
            { x: 84, y: 9, text: "A booking button in the header, on every screen." },
            { x: 52, y: 28, text: "His roles first: leadership career mentor, ICF coach, and Hogan assessor." },
            { x: 51, y: 48, text: "A question as the headline. Five questions of the kind he asks leaders rotate, and the visitor can move to the next one." },
            { x: 26, y: 90, text: "The booking button on the first screen, with the length of the call beside it." },
          ],
        },
        {
          kind: "set",
          size: "phone",
          pairs: true,
          items: [
            { src: "/work/mentor-website/old-phone-hero.jpg", caption: "Before: two slogans, no button." },
            { src: "/work/mentor-website/new-phone-hero.jpg", caption: "After: the question, with the booking button in the header." },
            { src: "/work/mentor-website/old-phone-cta.jpg", caption: "Before: the booking button, 4 109 px down. It opens a contact page." },
            { src: "/work/mentor-website/new-phone-booking-1.jpg", caption: "After: any booking button opens step 1, the topic of the call." },
          ],
          caption: "Two pairs, before and after, on the same phone of 390 by 844 px.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 04 */
    {
      id: "system",
      n: "04",
      heading: "A visual system from the logo",
      maxim: "Every colour on the page comes from the logo, and each one has one job.",
      standfirst: "How I worked on his site, drawn first: one page through the tools it passed, from a first visit to the launch. Then the system itself.",
      blocks: [
        {
          kind: "sheet",
          sheet: {
            tools: [
              { name: "Claude", mark: "claude", what: "Claude Code: the page, the visual system, the screenshots" },
              { name: "GitHub", mark: "github", what: "every change a commit" },
              { name: "Vercel", mark: "", glyph: "▲", what: "the preview he reviewed" },
              { name: "Calendly", mark: "", glyph: "C", what: "his calendar, inside the page" },
              { name: "MyDevil", mark: "", glyph: "SSH", what: "his hosting, the launch" },
            ],
            stations: [
              { tool: "Browser", mark: "", file: "krzysztofkwiecien.com", title: "A first visit, noted", body: "The old site as a visitor sees it, each note pinned where it arose.", image: { src: "/work/mentor-website/old-desk-hero.jpg", alt: "The old first screen, with three blocks of equal weight" } },
              { tool: "Claude Code", mark: "claude", file: "brand.html", title: "A system from the logo", body: "Colours, type, and contrast, checked against WCAG before a page was laid out.", image: { src: "/work/mentor-website/brand.jpg", alt: "The visual system page: the logo, the palette with its contrast ratios, and the type" } },
              { tool: "Vercel", mark: "", file: "preview", title: "Reviewed on a live page", body: "He read the page, not a mock-up, and corrected only the copy. Booking opens his Calendly calendar.", image: { src: "/work/mentor-website/new-desk-hero.jpg", alt: "The new first screen: a question, his photograph, and the booking button" } },
              { tool: "MyDevil", mark: "", file: "public_html", title: "Launched with a way back", body: "Backup, switch, and check; the old site kept on the server.", image: { src: "/work/mentor-website/launch-switch.png", alt: "The terminal after the switch: the old WordPress folder renamed and the new site in its place" } },
            ],
            block: [
              ["Sheet", "How I worked on his website"],
              ["Drawn for", "One page, from a first visit to the launch on his hosting"],
            ],
          },
        },
        {
          kind: "palette",
          standfirst: "I set three constraints: a light page with space, no serif type, and no heavy bold. The palette takes the two colours of his logo and derives the greys from the navy.",
          items: [
            { hex: "#23304F", name: "Navy", role: "Text, buttons, and the logo", note: "13.1:1 on white" },
            { hex: "#5B6579", name: "Navy grey", role: "Body text", note: "5.9:1 on white" },
            { hex: "#E4E8EF", name: "Line", role: "Rules and borders" },
            { hex: "#F4F6F9", name: "Mist", role: "Alternate section background" },
            { hex: "#57CA00", name: "Green", role: "The triangle from the logo only: bullets, the active item, and the photographs", note: "Never text, never a button" },
          ],
        },
        {
          kind: "stats",
          items: [
            { value: "1", label: "typeface, Hanken Grotesk, at weights 300, 400, and 500" },
            { value: "1.25", label: "type scale, from 18 px" },
            { value: "96–168", label: "px between sections" },
            { value: "13.1:1", label: "contrast of the navy text on white" },
          ],
        },
        {
          kind: "points",
          items: [
            "<b>Green only as a mark.</b> The triangle from the logo marks a list item, the active tab, and the edge of each photograph. It never fills a button.",
          ],
        },
      ],
    },

    /* ---------------------------------------------------------------- 05 */
    {
      id: "situations",
      n: "05",
      heading: "Two audiences, one page",
      maxim: "A leader and an HR director come with different situations, so the page asks which one is theirs.",
      standfirst: "Point at the screen to read the notes.",
      blocks: [
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/new-desk-paths.jpg",
          caption: "After: the company side, with the succession situation open and its booking button.",
          hotspots: [
            { x: 78, y: 25, text: "A switch instead of two sub-pages: “For yourself” or “For the company”." },
            { x: 12, y: 45, text: "Situations, not services. Each side lists four situations a visitor recognises." },
            { x: 88, y: 62, text: "Each situation opens what he does about it, in three bullets." },
            { x: 52, y: 83, text: "Each situation ends in booking. “Let's talk about it” opens booking with this topic already chosen." },
          ],
        },
        {
          kind: "set",
          size: "phone",
          pairs: true,
          items: [
            { src: "/work/mentor-website/new-phone-paths-me.jpg", caption: "The switch, after: “For yourself”, four situations of a leader." },
            { src: "/work/mentor-website/new-phone-paths.jpg", caption: "The switch, after: “For the company”, four situations of a company." },
            { src: "/work/mentor-website/old-phone-voices.jpg", caption: "Recommendations, before: each quote stops in the middle of a sentence." },
            { src: "/work/mentor-website/new-phone-voices.jpg", caption: "Recommendations, after: each quote in full, one at a time, with arrows." },
          ],
          caption: "Left pair: the two sides of the switch. Right pair: recommendations, before and after.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 06 */
    {
      id: "booking",
      n: "06",
      heading: "From a contact page to a calendar",
      maxim: "A call is booked when visitors have a time, not when they have an email address.",
      blocks: [
        {
          kind: "flow",
          stages: [
            { title: "Topic, on the site", body: "The visitor chooses a leader or a company, a situation, and an optional note." },
            { title: "Time, in Calendly", body: "His Calendly calendar opens inside the page and shows his free times." },
            { title: "Confirmation, by email", body: "The topic and the note arrive with the booking he receives. Both sides get a confirmation email." },
          ],
          note: "The site stores nothing. The topic travels to Calendly as the answer to its first question, so he reads it before the call.",
        },
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/new-desk-booking-1.jpg",
          caption: "Step 1: the topic comes preselected from the situation the visitor opened.",
        },
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/new-desk-booking-2.jpg",
          caption: "Step 2: his Calendly calendar, inside the same panel.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 07 */
    {
      id: "gaps",
      n: "07",
      heading: "Gaps closed before launch",
      standfirst: "A new page must not break what the old one did. These details keep the old links and features working.",
      blocks: [
        {
          kind: "points",
          items: [
            "<b>His LinkedIn profile.</b> The footer link now opens his profile, not linkedin.com.",
            "<b>Old addresses still work.</b> /o-mnie/, /dla-twojego-biznesu/, and /kontakt/ redirect to the matching section, so search results and bookmarks keep working.",
            "<b>The privacy policy moved with the site.</b> It had lived on a WordPress page that the switch removes.",
            "<b>English until his translation is ready.</b> EN opens the page in Google Translate. Google Translate blocks form fields. So in the translated page, booking opens Calendly directly.",
            "<b>Fonts from his own server.</b> Visitors' IP addresses no longer go to Google Fonts.",
            "<b>Basics.</b> One H1, alternative text on every photograph, contrast of 4.5:1 or more, and touch targets of 44 px.",
          ],
        },
        {
          kind: "tabs",
          label: "The new details",
          items: [
            {
              label: "Footer",
              blocks: [{ kind: "shot", width: "wall", src: "/work/mentor-website/new-desk-footer.jpg", caption: "The contact section and the footer: phone and email to copy, and his LinkedIn profile." }],
            },
            {
              label: "English",
              blocks: [{ kind: "shot", width: "wall", src: "/work/mentor-website/new-desk-lang.jpg", caption: "EN: the page opens in Google Translate until his English text is ready. PL returns to the Polish page." }],
            },
          ],
        },
        {
          kind: "set",
          size: "phone",
          pairs: true,
          items: [
            { src: "/work/mentor-website/old-phone-footer.jpg", caption: "The footer, before: “linkedin” opens linkedin.com." },
            { src: "/work/mentor-website/new-phone-footer.jpg", caption: "The footer, after: “LinkedIn” opens his profile." },
            { src: "/work/mentor-website/old-phone-contact.jpg", caption: "Contact, before: a separate page with his email address and no booking." },
            { src: "/work/mentor-website/new-phone-cta.jpg", caption: "Contact, after: the booking button, with phone and email to copy." },
          ],
          caption: "Left pair: the LinkedIn link. Right pair: contact. Before and after, on a phone.",
        },
      ],
    },

    /* ---------------------------------------------------------------- 08 */
    {
      id: "launch",
      n: "08",
      heading: "Launch on his hosting",
      maxim: "A switch is safe when the way back is one command.",
      standfirst: "I moved the site onto his hosting myself. Each of the four steps could be undone, and the domain and email stayed as they were.",
      blocks: [
        {
          kind: "flow",
          stages: [
            { title: "Back up", body: "I copied every file of the old site and its database. Then I downloaded both copies and checked that they match the server." },
            { title: "Unpack in a separate folder", body: "The new files went into a separate folder. The live site did not change." },
            { title: "Switch", body: "Two renames put the new site in place. The old WordPress stays on the server, but visitors cannot open it." },
            { title: "Check", body: "I checked the certificate, the www address, the old addresses, and booking in Calendly." },
          ],
          note: "The way back is one command that swaps the two folders again. DNS and email were not touched.",
        },
        {
          kind: "stats",
          items: [
            { value: "7 105", label: "files and folders in the backup, with 13 database tables" },
            { value: "1", label: "command to go back to the old site" },
            { value: "0", label: "changes to the domain and email" },
          ],
        },
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/launch-backup.png",
          caption: "The backup on the server: a copy of the database and an archive of the files. The last line shows that the database copy is complete. The login and the database name are blurred.",
        },
        {
          kind: "shot",
          width: "wall",
          src: "/work/mentor-website/launch-switch.png",
          caption: "The switch: I renamed the old WordPress folder and put the new site in its place. The login is blurred.",
        },
        {
          kind: "points",
          fold: "What I checked after the switch",
          items: [
            "<b>Certificate.</b> HTTPS works with and without www, and http redirects to https.",
            "<b>Old addresses.</b> The three sub-pages, the template blog, and /en/ redirect as planned.",
            "<b>The old WordPress is closed.</b> /wp-admin and /wp-login.php return 404.",
            "<b>The accepted version.</b> The page and its script on the server are identical to the repository.",
            "<b>Booking.</b> After a visitor chooses a topic, his Calendly calendar opens.",
          ],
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
          question: "What would make the next rebuild faster and easier to judge?",
          answers: [
            "Measure the old site first. I have no booking numbers from before, so I cannot show a change in bookings.",
            "Ask for the hosting login at the start. Finding it took most of a day at the end of the project.",
            "Set up one shared document for the text at the start, so each correction sits next to its sentence.",
          ],
        },
      ],
    },
  ],
};
