# Reya Lookbook: The Haveli Edit

The Festive 2026 lookbook for Reya by Saloni Agarwal, Jayanagar, Bangalore. A static site with no build step, served by GitHub Pages.

## Changing the lookbook

Everything is set in `catalogue.js`:

- `lookbook.chapters`: the chapters, in order, and which looks go in each (by product `id`).
- `products`: each look's name, colour, fabric, craft, description and photo.
- `store`: contact details. Add a WhatsApp number to `whatsapp` and every "Enquire" link opens WhatsApp. Until then they open Instagram DMs.

Photos go in `images/`. Portrait photos at 4:5 (about 900 × 1125 px) suit the layout best.

To publish a change, commit and push to `main`. GitHub Pages updates the site within a minute or two.
