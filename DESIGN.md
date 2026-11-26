---
name: Pablo Fuertes — CV
description: A CV drawn as a numbered engineering sheet set, with redline reserved for Claude and AI work.
colors:
  paper: "#f3f4f1"
  paper-deep: "#e9ebe6"
  grid: "rgba(45, 108, 223, 0.07)"
  grid-major: "rgba(45, 108, 223, 0.12)"
  ink: "#14213d"
  ink-soft: "#3d4a66"
  ink-faint: "#5d6880"
  rule: "rgba(20, 33, 61, 0.22)"
  rule-strong: "#14213d"
  blue: "#2257c4"
  red: "#c7401a"
  red-wash: "rgba(199, 64, 26, 0.07)"
  ink-panel-text: "#d5dae5"
  ink-panel-muted: "#a9b3c9"
  redline-light: "#f0957a"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(4rem, 9vw, 7.25rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "Barlow, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Barlow, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8em"
    fontWeight: 400
    letterSpacing: "0.02em"
    fontFeature: "tnum"
rounded:
  none: "0px"
  bubble: "50%"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  gutter: "clamp(16px, 4vw, 48px)"
  sheet: "clamp(64px, 9vw, 120px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 26px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 26px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "6px 10px"
  nav-link-active:
    textColor: "{colors.ink}"
  nav-link-ai:
    textColor: "{colors.red}"
  ai-tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red}"
    rounded: "{rounded.none}"
    padding: "3px 6px 3px 5px"
  tag:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "3px 8px"
  detail-bubble:
    textColor: "{colors.blue}"
    rounded: "{rounded.bubble}"
    size: "2.1em"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
---

# Design System: Pablo Fuertes — CV

## Overview

**Creative North Star: "The Architecture Sheet"**

The page is a numbered set of engineering drawings. Every section is a sheet with its own ID (A-00 to A-07), a ruled head, and content laid out as the drafting conventions a reviewer already knows: a title block, schedules (ruled tables), detail bubbles, dimension lines, crop marks, and a self-drawing figure. The ground is cool drafting paper with a faint blue construction grid; everything is drawn in one navy ink.

Colour is semantic, not decorative. Navy ink carries type and linework, construction blue marks links and leaders, and redline is a revision mark reserved for Claude and AI work, so the AI thread is visible on every sheet without a dedicated colour story. Density is a working drawing's: hairline rules, square corners, condensed uppercase titles, generous sheet margins.

The world is the replacement of a dark-purple portfolio and rejects what that one was: dark mode by default, gradient hero, stat tiles, equal project cards.

**Key Characteristics:**
- Light drafting paper with a two-scale construction grid (24px minor, 120px major).
- One ink (navy) for type and linework; hairline and 1.5px strokes, no fills for decoration.
- Redline used only to mark AI/Claude content.
- Condensed uppercase display type; mono only for sheet IDs, dates and measurements.
- Square corners everywhere except the circular detail bubble.
- One authored motion: the cover figure draws itself.

## Colors

A paper-and-ink palette with two drafting accents, each bound to a meaning.

### Primary
- **Drafting Navy** (`ink`): all type, linework, strong rules (`rule-strong` is the same value), primary button fill, and the dark contact sheet and footer ground.

### Secondary
- **Construction Blue** (`blue`): links, leaders, detail bubbles on project/education schedules, company names, focus outlines, `:target` highlight, primary button hover.

### Tertiary
- **Redline** (`red`): AI/Claude markup only: the AI tag, the AI nav link, the AI sheet's head and title, AI-flagged list items, the AI stack group, and AI nodes in Fig. 1. `red-wash` is its hover fill on AI figure nodes.
- **Light Redline** (`redline-light`): the redline's counterpart on the navy contact sheet: link hover, caret, invalid field, error hint, focus outline, contact button hover.

### Neutral
- **Drafting Paper** (`paper`): page ground, card and figure fills, inverse text.
- **Deep Paper** (`paper-deep`): hover fill on figure nodes, table header band, `:target` row fill.
- **Grid Blue** (`grid`, `grid-major`): the construction grid only.
- **Soft Ink** (`ink-soft`): body copy and secondary text.
- **Faint Ink** (`ink-faint`): sheet IDs, dates, table/field labels, dimension lines.
- **Hairline** (`rule`): row dividers, tag borders, caption rules.
- **Panel Text / Panel Muted** (`ink-panel-text`, `ink-panel-muted`): lead text and secondary text on the navy contact sheet and footer.

### Named Rules
**The Redline Rule.** Redline means "AI or Claude". It never marks errors, emphasis, or decoration on the paper sheets; if the content is not about AI, it is not red.

**The One Ink Rule.** Type and linework are drawn in navy. Hierarchy comes from weight, size and the ink-soft/ink-faint steps, not from new hues.

## Typography

**Display Font:** Barlow Condensed (with Arial Narrow, sans-serif)
**Body Font:** Barlow (with -apple-system, Segoe UI, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, monospace)

**Character:** Condensed uppercase caps read as lettering on a drawing; the humanist Barlow body keeps long copy calm. Mono is the drawing's annotation hand.

### Hierarchy
- **Display** (700, clamp 4–7.25rem, 0.86): the cover name only, uppercase.
- **Headline** (700, clamp 2.5–4.25rem, 0.95): sheet titles, uppercase, balanced wrap.
- **Title** (700, 1.35–1.75rem, 1.05–1.1): schedule rows, project details, job roles, legend groups, uppercase. Wide project details scale to clamp 2–2.75rem.
- **Body** (400, 1.0625rem, 1.6; 1rem under 720px): prose in ink-soft, measures capped at 60–72ch.
- **Lead** (400, 1.2–1.35rem): sheet leads and profile lead; one per sheet.
- **Label** (600, 0.85rem, 0.08em, uppercase): title-block keys, schedule headers, form labels. Nav and buttons use the same face at 1–1.125rem, 0.05–0.06em.
- **Mono** (400, 0.8em, 0.02em, tabular figures): sheet IDs, dates, figure numbers, measurements.

### Named Rules
**The Annotation Rule.** JetBrains Mono appears only where a drawing would carry a code or measurement: sheet IDs, dates, figure numbers. Never for prose or headings.

**The Caps Rule.** Every Barlow Condensed role is uppercase; Barlow body is never uppercase.

## Layout

A 1240px sheet frame centred with a fluid gutter (`spacing.gutter`). Each section is a full-width sheet with `spacing.sheet` vertical padding and a strong bottom rule. Sheet heads align the mono ID and the title on one baseline over a 2px rule.

Grids are asymmetric 12-column fractions: cover 5/7, profile 4/8, job 3/9, contact 7/5. Schedules are ruled rows (56px bubble column, then 3/6/3). Project details sit in a bordered 3-column cell grid where a feature detail spans the full row at 5/7. The cover title block is a 5-cell strip of ruled cells.

Breakpoints: at 1080px the nav collapses to a drop-down sheet, the cover stacks, details go to 2 columns and schedules to a bubble-plus-text layout. At 720px everything single-columns, the title block becomes 2 columns and the schedule table re-flows into a bubble grid.

Spacing rhythm is small and tight inside components (6, 12, 16, 24px) and large between sheets.

## Elevation & Depth

Flat. Depth is drawn, not lit: hairline borders, ruled cells, crop marks, and fill changes (paper to deep paper) carry hierarchy. The single shadow in the system is a soft ambient lift under the primary button on hover; the navy contact sheet is a tonal inversion, not a raised plane.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 6px 18px -8px rgba(20, 33, 61, 0.45)`): primary button hover only.

### Named Rules
**The Drawn Depth Rule.** Surfaces separate with rules and fills. A new surface gets a border, not a shadow.

## Shapes

Square corners (0px) on every box: buttons, tags, cells, inputs, figure nodes, photo frame. The only curve is the circular detail bubble (50%), the drafting callout that numbers schedule rows and projects. Borders are 1px for structure, 1.5px for interactive outlines and emphasis, 2px for sheet-head rules; dashed strokes mean "context" (Fig. 1 context node, leader lines) or "AI-flagged" (redline dashed list items). Framed figures carry two L-shaped crop marks at opposite corners. The AI tag carries a solid delta triangle drawn with clip-path, the revision mark.

## Components

### Buttons
- **Shape:** square (0px), 1.5px ink border, 48px minimum height, 26px side padding, Barlow Condensed 600 uppercase at 1.125rem.
- **Primary:** navy fill, paper text. Hover: construction blue fill and border, white text, button lift shadow.
- **Line:** transparent with navy text and border. Hover: inverts to navy fill, paper text.
- **On navy (contact):** primary inverts to paper fill and navy text, full width; hover is light redline fill.
- **Transitions:** 0.2s on colour and shadow with `ease-out` (`cubic-bezier(0.16, 1, 0.3, 1)`).

### Chips
- **Tag:** Barlow 500 at 0.85rem, 3px 8px, hairline border, ink-soft text on paper.
- **AI variant:** redline text with a 45% redline border.
- **AI tag:** condensed 700 caps "AI" with a filled redline delta, 1px redline border on paper. Placed inline before any AI claim.

### Cards / Containers
- **Corner Style:** square.
- **Background:** paper; deep paper on `:target` with a 2px blue outline.
- **Shadow Strategy:** none (see Elevation).
- **Border:** cells share 1px navy rules (a ruled grid, not separate cards).
- **Internal Padding:** 22–28px.

### Inputs / Fields
- **Style:** on the navy contact sheet only. Transparent, bottom border only (55% paper), paper text, light redline caret; condensed uppercase label in panel-muted.
- **Focus:** bottom border goes full paper and a 6% paper wash fills the field.
- **Error:** bottom border and hint text turn light redline.

### Navigation
- **Drawing index:** sticky 56px paper bar with a navy bottom rule. Links are condensed 600 caps at 1rem with a mono sheet number; ink-soft by default, navy plus a 1px navy box on hover/active. The AI link is redline in every state.
- **Mobile (≤1080px):** a 44px square bordered toggle opens a full-width drop-down sheet; links become 1.3rem rows divided by hairlines.

### Figure (signature)
Fig. 1 is an inline SVG diagram inside a crop-marked frame. Nodes are square rectangles: outlined in navy (default), dashed (context), 2px redline (AI), or navy-filled with paper labels (output). Labels are condensed 700 caps; a dimension line with a haloed caps label closes the drawing. Hover/focus fills a node (deep paper, red wash, or blue for outputs) and writes its note into the caption. On load the wires draw in with a stroke-dashoffset animation (1.6s, staggered) and nodes fade in from a 3px blur; with reduced motion the figure is static.

### Title Block
A strip of ruled cells under the cover, each a condensed label key over a condensed 600 caps value. Re-flows 5 → 3 → 2 columns.

### Schedule
Ruled tables and row lists: a bubble number column, a condensed caps title, ink-soft description and tags. Header rows use the label style in ink-faint above a strong rule.

## Do's and Don'ts

### Do:
- **Do** start every section as a sheet: mono sheet ID plus condensed caps title on one baseline over a 2px navy rule.
- **Do** mark every AI/Claude claim with the AI tag or redline, and nothing else with redline.
- **Do** keep the construction grid on paper sheets (24px minor, 120px major) and a single 24px grid on the navy contact sheet.
- **Do** separate content with ruled cells and hairlines, and number list-like content with detail bubbles.
- **Do** give every interactive element the 2px blue focus outline (light redline on the navy sheet).
- **Do** guard any entrance motion with `prefers-reduced-motion` and render the static drawing without it.

### Don't:
- **Don't** round box corners; the only curve is the detail bubble.
- **Don't** add shadows to surfaces; depth is drawn with rules and fills.
- **Don't** use redline for errors or emphasis on paper sheets.
- **Don't** set prose, headings or buttons in JetBrains Mono.
- **Don't** reintroduce the replaced world: dark-mode-by-default pages, gradient heroes, stat tiles, or equal project cards.
