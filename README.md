# Reya Lookbook: The Haveli Edit

The Festive 2026 lookbook for Reya by Saloni Agarwal, Jayanagar, Bangalore. A static site with no build step, served by GitHub Pages.

## Changing the lookbook

Everything is set in `catalogue.js`:

- `lookbook.chapters`: the chapters, in order, and which looks go in each (by product `id`).
- `products`: each look's name, colour, fabric, craft, description and photo.
- `store`: contact details. Add a WhatsApp number to `whatsapp` and every "Enquire" link opens WhatsApp. Until then they open Instagram DMs.

Photos go in `images/`. Portrait photos at 4:5 (about 900 × 1125 px) suit the layout best.

To publish a change, commit and push to `main`. GitHub Pages updates the site within a minute or two.

## The store site (`store/`)

The red Reya site lives in `store/` and is served at `/store/`: the "Opening Doors" intro film, the collection, crafts, films from the studio and the Jayanagar store. It has its own `store/catalogue.js` (products, hero slides, films, contact details) and its own `store/images/`.

## Design notes and agent skills

`DESIGN.md` describes the lookbook's look (colours, type, layout, components, do's and don'ts) so changes stay consistent.

Claude Code skills for this repo live in `.claude/skills/`:

- `design-taste-frontend` (Taste Skill, from Leonxlnx/taste-skill): design rules and checks for building or polishing pages.
- `web-design-guidelines` (from vercel-labs/agent-skills): reviews a page against Vercel's Web Interface Guidelines.
- `playwright-cli` (from microsoft/playwright-cli): drives a browser to check pages. Needs `npm install -g @playwright/cli`.
