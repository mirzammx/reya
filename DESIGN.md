---
version: alpha
name: Reya-lookbook
description: A fashion-magazine lookbook on the web. Warm paper and blush pages, one large photograph per spread, giant Reya-red letters scattered round each chapter's opening photo, chapter titles set sideways, bold Jost look names, and italic Cormorant for quotes and numerals. Square-edged and thin-lined.

colors:
  paper: "#FAF8F4"
  stone: "#F0EBE3"
  ink: "#1C1915"
  muted: "#6F675D"
  line: "#E4DDD2"
  gold: "#9A7A3E"
  white: "#FFFFFF"
  red: "#7C1416"
  blush: "#F4E1DA"

typography:
  display:
    fontFamily: "Cormorant Garamond, Garamond, Times New Roman, serif"
    fontStyle: italic
    fontWeight: 300
    fontSize: clamp(52px, 9vw, 128px)
    lineHeight: 0.95
  numeral:
    fontFamily: "Cormorant Garamond, serif"
    fontStyle: italic
    fontWeight: 300
    fontSize: 44px to 104px
    color: "{colors.gold}"
  quote:
    fontFamily: "Cormorant Garamond, serif"
    fontStyle: italic
    fontWeight: 300
    fontSize: clamp(26px, 3.4vw, 44px)
    lineHeight: 1.2
  heading-caps:
    fontFamily: "Jost, Futura, Century Gothic, sans-serif"
    fontWeight: 400
    fontSize: 17px to 24px
    letterSpacing: 0.2em to 0.32em
    textTransform: uppercase
  label-caps:
    fontFamily: "Jost, sans-serif"
    fontSize: 10px to 12px
    letterSpacing: 0.22em to 0.3em
    textTransform: uppercase
  body:
    fontFamily: "Jost, sans-serif"
    fontWeight: 400
    fontSize: 15px
    lineHeight: 1.65

rounded:
  none: 0px

spacing:
  gutter: max(18px, safe-area inset)
  max-width: 1240px
  section: 72px to 140px
---

## Overview

Reya's site is the Festive 2026 lookbook, **The Haveli Edit**, for a Jaipur-craft couture boutique in Jayanagar, Bangalore. It reads like a printed lookbook: a full-height cover photograph, an introduction with a table of chapters, then chapters of looks laid out as alternating **spreads** (one large photograph beside its story) and **pairs** (two looks side by side, the second set lower, like a magazine page). One full-bleed **interlude** about the craft breaks the chapters, and the book closes with **Book a private viewing**.

**Key characteristics:**
- Photography first. Every look is a 4:5 portrait on a stone ground. Nothing sits on top of a photograph except the small "Made to measure" tag.
- Two typefaces with strict jobs. Cormorant Garamond italic for anything expressive (titles, numerals, quotes); Jost capitals with wide tracking for anything functional (headings, labels, buttons).
- Two accents with different jobs. Reya red (the logo's red) is for the big statements: the giant chapter letters, chapter numerals, the opening quote, the craft ribbon. Antique gold stays small: look numbers, kickers, the reading-progress hairline, focus rings and hovers.
- Blush pages. A pink panel sits behind each spread's photograph and bleeds off the screen edge, the way a printed lookbook alternates tinted and white pages.
- Square corners and 1px hairlines throughout. No shadows, gradients or rounded cards (the one gradient is the dark scrim at the foot of the cover, there for legible white type).
- Light, like paper, with one exception: the craft interlude is a single ink band for contrast. There is no dark mode.
- Motion with a few big moments (see Motion below), always ending in a still, finished page.

## Colors

- **Paper** (`{colors.paper}` #FAF8F4): the page ground, header, drawer and viewer.
- **Stone** (`{colors.stone}` #F0EBE3): the ground behind photographs, the interlude and the footer.
- **Ink** (`{colors.ink}` #1C1915): text and solid buttons.
- **Muted** (`{colors.muted}` #6F675D): descriptions, notes, chapter notes.
- **Line** (`{colors.line}` #E4DDD2): every hairline and divider.
- **Gold** (`{colors.gold}` #9A7A3E): numerals, kickers, hover and focus. Never a background fill.
- **Gold dark** (#7A5F2E): the sweep fill on the solid button (paper text stays readable on it).
- **Gold light** (#C9AB72): the kicker on the ink interlude band.
- **Reya red** (`{colors.red}` #7C1416): the logo's red. Giant chapter letters, chapter numerals, the opening quote, the ribbon's outline words and stars.
- **Blush** (`{colors.blush}` #F4E1DA): the tinted pages behind spreads and pairs, and the opening quote's page.

## Typography

- The cover title, chapter numerals (I, II, III), look numbers (01, 02) and quotes are Cormorant italic at weight 300.
- Look names are bold Jost (600), title case, tight tracking, 26 to 38px.
- Chapter titles, labels and buttons are Jost capitals tracked 0.2em to 0.32em. A tracked heading that is centred gets a matching negative right margin so it looks centred.
- Giant chapter letters are Jost 600 at 64 to 132px in Reya red.
- Body copy is Jost 15px / 1.65, kept to about 44 to 48 characters a line.
- Headings and quotes use `text-wrap: balance` so no word is left alone on a line.

## Layout

- The content edge is a single gutter, `max(18px, safe-area inset)`, with content held to 1240px.
- Spreads are 7:5 columns and swap sides each time; pairs are 1:1. Both stack to one column below about 820px.
- Sections breathe: 72px to 140px between spreads, and around 120px above the introduction.
- The header is sticky (about 84px, 74px on phones). Anything an anchor link can land on gets `scroll-margin-top` so it lands below the header.

## Components

- **Header:** Index button (left), logo (centre), Contact and Instagram (right). Paper at 92% with a blur, and a hairline underneath.
- **Look:** gold italic number with a small "Look" label, the name in bold Jost, a description, a Colour / Fabric / Craft note list (colour with its swatch dots from `swatches` in `catalogue.js`), then "Enquire about this look →".
- **Chapter opening spread:** the chapter's `mark` word (SHAADI, SAREE, RANG, ROZ; up to 7 letters) in giant red letters scattered round the photo, some over its edge, and the chapter title set sideways beside it on the blush page (hidden on phones).
- **Pair:** the second look is a print matted in white, laid on a blush page.
- **Enquire link (`.enq`):** small tracked capitals with a 1px underline. On hover the gap grows and it turns gold. Enquiries open WhatsApp when `store.whatsapp` is set in `catalogue.js`, otherwise Instagram DMs.
- **Buttons (`.btn`):** square, 1px border, tracked capitals. `solid` (ink) is the main action and `line` is the second one. On hover each takes the other's fill.
- **Craft ribbon:** under the introduction, the book's crafts set huge in Cormorant italic (alternate words in outline), with a small tracked line beneath. Set in `lookbook.crafts` and `lookbook.ribbon` in `catalogue.js`.
- **Index drawer:** slides in from the left and lists every look by chapter.
- **Viewer:** a full-screen paper overlay with a count, the chapter name, prev/next (arrows, keys and swipe) and the enquire link.

## Motion

All motion lives in the "motion layer" at the end of the stylesheet and only runs when the visitor has not asked for reduced motion. Easing is `cubic-bezier(.16,1,.3,1)`: fast out, long soft settle.

- **Opening (first visit only):** a paper curtain with the logo and a gold rule, lifted upward; the cover photograph settles from 1.32× while the title rises letter by letter through a mask, then the subtitles and "Begin".
- **Cover on scroll:** the photograph sinks slower than the page and the title lifts and fades.
- **Statement:** the introduction's quote lights up word by word as it moves up the screen.
- **Craft ribbon:** the two rows slide in opposite directions with the scroll (never on a timer).
- **Looks:** each photograph uncovers from its foot while easing out from 1.3×; the look number rises through a slot and the words follow line by line.
- **Magazine layer:** the blush page slides in from the screen edge; the chapter's letters drop in one after another with a small overshoot; the sideways title rises in.
- **Chapter openings:** the hairline draws out, the numeral comes into focus from a blur, the title's tracking closes up.
- **Interlude:** the craft photograph eases out from close up as the band passes.
- **Pointer (mouse only):** a paper "View" disc follows the pointer over photographs. Buttons sweep a fill across on hover and press in on click.
- **Viewer:** each look slides in from the side you moved toward.

Rules: animate transform, opacity and clip-path only; every moment ends in the finished layout; nothing loops on a timer except the small "Begin" cue.

## Do's and Don'ts

### Do
- Add or change looks in `catalogue.js` only. The page builds itself from it.
- Shoot or crop photographs at 4:5 portrait, about 900 × 1125px, as WebP.
- Keep red for big statements, gold for small accents, and Cormorant italic for quotes and numerals.
- Give every small control a 44px tap area, as the header icons have.

### Don't
- Add rounded corners, drop shadows, gradients or a second accent colour.
- Put captions or text over the look photographs.
- Add a dark theme or more dark bands. The paper look is the brand; the interlude is the one ink band.
- Add motion that loops on a timer, or a fade on every element. Keep motion to the moments listed above.
- Use red for small text, links or buttons. It is for the big statements only.
- Put giant letters anywhere but a chapter's opening spread, or more than one word per chapter.

## Responsive Behavior

- Below 880px the introduction stacks; below 860px the interlude and the viewing section stack; below 820px spreads and pairs become one column.
- Below 760px the header labels hide (icons only) and the logo shrinks to 48px.
- Below 600px the viewer's arrows shrink onto paper discs over the photograph, and swiping still works.
- Under `prefers-reduced-motion` the opening curtain, cover zoom, scroll moments, reveals and pointer disc are all off, and everything shows in place.
