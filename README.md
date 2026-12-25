<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.svg">
  <img src=".github/readme/banner-light.svg" alt="Konstancja Tanjga-Nawrot, Lead Designer, UX Engineer">
</picture>

**[konstancja-tanjga.github.io/portfolio-site](https://konstancja-tanjga.github.io/portfolio-site/)**

[Big Hat, in Storybook](https://konstancja-tanjga.github.io/bighat-design-system/) ·
[LinkedIn](https://linkedin.com/in/konstancja-tanjga) ·
[tanjgakonstancja@gmail.com](mailto:tanjgakonstancja@gmail.com) ·
Warsaw, CET · remote only

---

I design products and lead the implementation of the design system they run on.
Currently Lead Designer, UX Engineer for APplus ERP (**ERP-System des Jahres,
Gold in the User Experience category, 2025 and 2026**), where I designed four
products from zero on a design system I built from nothing and still develop.

Development receives a working prototype alongside the Figma file, built from
the design components in code, not a picture of one.

|  |  |
|---|---|
| **4** | products designed from zero |
| **~80** | components in the design system |
| **6** | products consuming it |

## The redesign, October 2026

The site now has three skins the reader can switch between (Deco, Blueprint,
Aquarelle) and a home page that makes one argument about the work. The
process, the decisions, and the screens are in
[docs/redesign-2026](docs/redesign-2026/README.md).

Every case study is written to [docs/case-study-kit](docs/case-study-kit/RULES.md):
the rules, a template, and the checklist a study passes before it is published.

Every piece of copy is edited against [docs/STYLE.md](docs/STYLE.md), and each
edit is logged in [docs/copy-edit](docs/copy-edit/INVENTORY.md): the inventory,
the settled facts, and one log per piece with before, after, and the rule.

## How the work runs

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/process-dark.svg">
  <img src=".github/readme/process-light.svg" alt="Eight stages from idea to a prototype published on GitHub">
</picture>

Based on the documented [design-to-code workflow](https://github.com/FlorianBruniaux/claude-code-ultimate-guide/blob/main/guide/workflows/design-to-code.md)
with four stages of my own: Storybook as the acceptance contract, Chromatic for
visual regression, my own merge as the only review gate, and Nexus for storing
and versioning the system.

## Skills

Two Claude Code skills govern the stages above, so that the process is enforced by
something written down rather than by whoever is at the keyboard. One states the
rules and lives with the design system that owns them; the other runs them as
gates and lives on its own, because most of what it checks has nothing to do with
any design system.

### Mine

| Skill | What it does |
| --- | --- |
| [`bighat-design-system`](https://github.com/Konstancja-Tanjga/bighat-design-system/blob/main/agent/SKILL.md) | Thirteen rules a correct-looking, type-checking, lint-passing component can still break: primitives, the scale, `StateBlock`, labels, focus, colour, drag. The rules the libraries cannot enforce at the type level. |
| [`handoff-readiness`](https://github.com/Konstancja-Tanjga/claude-skills) | Runs those rules as ten gates over a branch before it becomes a pull request (build, design-system alignment, requirements, a real click-through of the running prototype, states, accessibility, themes, widths, copy, closeout) and returns one verdict per gate with the evidence behind it. It reports: it does not edit code, open the pull request, or declare the work done. |

`handoff-readiness` carries its own
[tests](https://github.com/Konstancja-Tanjga/claude-skills/tree/main/plugins/handoff-readiness/skills/handoff-readiness/tests):
the trigger phrases it has to fire on in both working languages, a branch with
one seeded defect per gate, and the criteria it is measured against. A checker
that is never checked is a claim like any other.

This repository keeps only [`.claude/handoff.json`](.claude/handoff.json), the
config that names what this project is made of. That part cannot live in the
design system because it describes a consumer of it.

### Borrowed

Anthropic's, not mine, linked rather than copied in.

| Skill | Used for |
| --- | --- |
| [`skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) | Drafting, evaluating, and benchmarking the skills above |
| [`mcp-builder`](https://github.com/anthropics/skills/tree/main/skills/mcp-builder) | Building MCP servers |

## What is on the site

| Band | | |
|---|---|---|
| **Products** | 9 walls | APplus Analytics · Elly · APplus Documents · APplus Best Practice Hub · Volvo · MojePZU · APplus Flow mode · Xecta · Riyad Bank |
| **Practice** | 9 walls | World of Raptors · World of Sketches · World of Turtles · Client 360 for wealth advisors (Salesforce FSC) · SailRock · Tinder for Chihuahua · FOX design system · Big Hat design system · Futures Thinking |
| **Recognition** | 3 short pages | ERP of the Year · Bydgoszcz · Possible Reality |

Plus **Watercolours**: architecture, birds, animals, people. Kept off the work
page on purpose.

## The site is the artefact

The point of building this rather than posting to Behance: it is a real consumer
of my own published design system, not a description of one.
[`@bighatpoland/ui`](https://github.com/bighatpoland/bighat-design-system) is
installed as a dependency, its tokens drive every colour, and the footer prints
the installed version, so the claim is checkable rather than asserted.

```
site/src/
  content/    the walls, as data, never markup
  system/     the closed set of components every page renders with
  components/ masthead, chapter renderer, jump bar
  pages/      Home · Case · Watercolours · About
```

A wall is a list of chapters; a chapter is a list of blocks. Adding a section
means adding an object to a content file, not writing a component.

## Run it

```bash
cd site && npm install
npm run dev
```

Build, deploy, image specs and the pre-publish checklist:
**[site/README.md](site/README.md)**.

---

<sub>**FOX** is Asseco Solutions' design system and belongs to them. This
repository contains none of its code and none of its assets. **Big Hat** is
mine, MIT-licensed, and is what this site is built on.</sub>
