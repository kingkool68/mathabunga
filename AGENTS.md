# Mathabunga

Mathabunga is a web app for elementary school kids and their parents to practice core math facts (addition, subtraction, multiplication, and division) via printable worksheets and interactive online flash cards.

## Core Constraints

- **Stack:** HTML, CSS, and vanilla JavaScript. Web Components are encouraged.
- **PWA / Offline:** Installable Progressive Web App that runs offline.
- **Privacy:** No user data is sent back to a server. Voice input should be handled locally by browsers that support it.

## Project Documentation

Read the relevant doc before designing or implementing changes:

- [Product Spec](docs/product.md) — Core math generation rules, Worksheets, and Online Flash Cards specs.
- [Architecture](docs/architecture.md) — Static PWA architecture, Web Speech / Wake Lock strategy, local persistence, and migration from PHP/Twig.
- [Brand & Mascots](docs/brand.md) — Mascot personalities, SVG/audio strategy, and competitor references.
- [Roadmap](docs/roadmap.md) — Phased delivery milestones (Phases 1–4).

## Current Dev Commands (`app/public/`)

- `npm start` — Run default Gulp watch/build task (`gulp`).
- `npm run styles` / `npm run scripts` — Build SCSS and JS assets.
- `npm run prettier` / `npm run prettier:fix` — Check or fix formatting.
- `npm run clean` — Clean built assets.

> Note: `app/public/` currently contains an earlier PHP + Twig + Gulp prototype. Check [docs/architecture.md](docs/architecture.md) for the transition plan to a static offline PWA.
