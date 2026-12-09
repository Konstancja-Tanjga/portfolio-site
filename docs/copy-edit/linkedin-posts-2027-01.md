# LinkedIn posts, January 2027: a mentor's website

Four posts about the rebuild of krzysztofkwiecien.com, one each Tuesday in
January 2027. Written against [STYLE.md](../STYLE.md). Every number comes
from the case study and its sources in
[log-mentor-website.md](log-mentor-website.md). Krzysztof Kwiecień agreed in
December 2026 that the case study can be published in full.

Readers are recruiters and hiring managers, many outside Poland. So the
posts are in English, with one idea per sentence. The first two lines of
each post carry the hook, because LinkedIn cuts the text after them
("…see more").

Each post shows one skill a hiring manager looks for:

| Date | Post | Skill it shows |
| --- | --- | --- |
| Tue 5 Jan | 1. From 4.9 screens to the first screen | End to end: audit, design, build, launch |
| Tue 12 Jan | 2. Measure before you design | UX audit with evidence |
| Tue 19 Jan | 3. Every colour has one job | Visual system and accessibility |
| Tue 26 Jan | 4. A launch with a way back | Shipping, risk, and AI in the workflow |

Link in every post: https://konstancja-tanjga.github.io/portfolio-site/work/mentor-website

Before posting:

- Tag Krzysztof (@Krzysztof Kwiecień) in post 1 only. Ask him first if he
  wants to be tagged.
- Put the link in the post, not in the first comment. Test both if reach
  matters; LinkedIn's handling of links changes often.
- Use the image named under each post. All are in
  `site/public/work/mentor-website/`.

---

## Post 1 · Tuesday 5 January · From 4.9 screens to the first screen

**Image:** `new-desk-hero.jpg`, or a before and after of
`old-phone-hero.jpg` and `new-phone-hero.jpg` side by side.

```text
On his old site, the booking button sat 4.9 phone screens down. It led to an email address.

Now it sits on the first screen, and it opens his calendar.

Krzysztof Kwiecień mentors senior leaders. In November I looked at his website as a first-time visitor would. Five weeks later, the new site went live on his own hosting.

What I did, end to end:
→ Audited the old site and measured it in a browser
→ Built a visual system from his logo, checked against WCAG
→ Designed one page for two audiences: leaders and companies
→ Connected booking to his Calendly, with the topic passed along
→ Launched it on his server, with a backup and a one-command way back

He accepted the design and corrected only the copy.

I lead product design for an enterprise ERP. This project used the same habits at a smaller scale: evidence first, one decision per problem, and work that ships.

The full case study, with every before and after:
https://konstancja-tanjga.github.io/portfolio-site/work/mentor-website

#ProductDesign #UXDesign #WebDesign
```

(about 1 030 characters)

---

## Post 2 · Tuesday 12 January · Measure before you design

**Image:** `old-desk-hero.jpg` with its notes (a screenshot of chapter 01
of the case study, with the dots visible).

```text
"The site feels confusing" is an opinion. "18 of 21 buttons are too small to tap" is a finding.

Before I designed anything for Krzysztof Kwiecień's new website, I measured the old one in a browser, at desktop and phone width.

What the numbers showed:
• 4.9 phone screens of scrolling to the first booking button
• 0 H1 headings: every heading on the page was an H3
• 18 of 21 links and buttons smaller than 44 px on a phone
• 3 type styles on one screen
• A "linkedin" link that opened linkedin.com, not his profile

Eleven findings in total. Each one became a design decision, and each decision has a before and after in the case study.

The notes describe the page, not the people who built it. An audit is a starting point, not a grade.

This is how I work on enterprise products too: I measure first, so the team argues about evidence instead of taste.

https://konstancja-tanjga.github.io/portfolio-site/work/mentor-website

#UXAudit #UXDesign #Accessibility
```

(about 970 characters)

---

## Post 3 · Tuesday 19 January · Every colour has one job

**Image:** `brand.jpg` (the visual system page: logo, palette with
contrast ratios, type).

```text
Every colour on this website comes from the client's logo. Each one has one job.

His logo is navy and green. His old site was led by orange. Nothing on the page explained it.

So before I laid out a single section, I set three constraints:
1. A light page with space
2. No serif type
3. No heavy bold

Then the system:
• Navy for text and buttons: 13.1:1 contrast on white
• A navy grey for body text: 5.9:1
• Green from the logo's triangle, used only as a mark: bullets, the active tab, the edge of each photograph. Never text, never a button
• One typeface, Hanken Grotesk, at three weights, on a 1.25 scale
• Every text colour at 4.5:1 or more

A system like this is small. But it lets every later decision be quick, because the rules already say what a colour is for.

I run the same discipline at a larger scale: I own a design system in code used by six product teams.

https://konstancja-tanjga.github.io/portfolio-site/work/mentor-website

#DesignSystems #VisualDesign #Accessibility
```

(about 990 characters)

---

## Post 4 · Tuesday 26 January · A launch with a way back

**Image:** `launch-switch.png` (the terminal after the switch; the login is
already blurred).

```text
The riskiest moment of a website project is not the design. It is the switch.

For Krzysztof Kwiecień's new site, I did the launch myself, on his own hosting, in four steps:

1. Back up: 7,105 files and folders and 13 database tables, downloaded and checked against the server
2. Unpack the new site in a separate folder, so the live site does not change
3. Switch with two renames. The old site stays on the server, closed to visitors
4. Check: the certificate, the www address, the old links, and booking

The way back is one command. The domain and email were not touched.

I directed the build with Claude Code. The audit, the visual system, and every design decision are mine; Claude wrote the code with me. The repository is public, so you can see how I work: https://github.com/Konstancja-Tanjga/krzysztofkwiecien.com

What I would do differently: measure bookings on the old site first. Without that number, I cannot show a change in bookings yet.

If you are hiring a lead product designer who can take work from audit to production, the case study is here:
https://konstancja-tanjga.github.io/portfolio-site/work/mentor-website

And if you know someone who needs a website like this, I take on client sites too.

#ProductDesign #AIinDesign #UXEngineering
```

(about 1 270 characters)

---

## Hooks: why each one works for a recruiter

| Post | First line | What a recruiter reads |
| --- | --- | --- |
| 1 | "On his old site, the booking button sat 4.9 phone screens down." | A concrete problem, and a designer who solved it end to end |
| 2 | "'The site feels confusing' is an opinion. '18 of 21 buttons are too small to tap' is a finding." | Works from evidence, not taste |
| 3 | "Every colour on this website comes from the client's logo. Each one has one job." | Systems thinking, accessibility built in |
| 4 | "The riskiest moment of a website project is not the design. It is the switch." | Ships to production and manages risk; uses AI with judgement |

Each post ends with one sentence that links the small project to her lead
role (an enterprise ERP, a design system for six teams), so a recruiter sees
the scale of her day job, not only a single website.

## Claims left out on purpose

- No effect on bookings or traffic: use was not measured (case study,
  chapter 09).
- No "the client was delighted": his only recorded reaction is that he
  accepted the design and corrected the copy.
- The old site's makers are not named or criticised.
