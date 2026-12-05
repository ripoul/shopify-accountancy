---
name: Shopify Accountancy
description: An open manual of colour-coded section boards; the work sits on a white leaf above a full-strength hue.
colors:
  stats-teal: "#0F6F6A"
  stats-teal-deep: "#0B5753"
  stats-teal-soft: "#E4F1F0"
  data-amber: "#E8A317"
  data-amber-deep: "#8A5F00"
  data-amber-soft: "#FDF3DC"
  data-amber-on: "#1B1403"
  fiscal-ultramarine: "#3B3FD6"
  fiscal-ultramarine-deep: "#2D31AE"
  fiscal-ultramarine-soft: "#E9E9FB"
  account-violet: "#6A3CC8"
  account-violet-deep: "#522EA3"
  account-violet-soft: "#EEE8FA"
  leaf-white: "#FFFFFF"
  ink: "#14181F"
  ink-muted: "#4F5967"
  hairline: "#DCE1E6"
  field-stroke: "#C3CAD2"
  table-head-wash: "#F6F8F9"
  skeleton: "#EAEEF1"
  errata: "#C93A1F"
  good: "#0A7A46"
typography:
  headline:
    fontFamily: "'Geist Variable', system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Geist Variable', system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Geist Variable', system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Geist Variable', system-ui, -apple-system, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 650
    lineHeight: 1.3
  figure-lead:
    fontFamily: "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "1.65rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
rounded:
  control: "6px"
  menu: "8px"
  leaf: "12px"
  tab: "10px"
  dialog: "10px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  frame-gutter: "24px"
  rail: "132px"
  bottom-bar: "60px"
components:
  button-primary:
    backgroundColor: "{colors.stats-teal}"
    textColor: "{colors.leaf-white}"
    rounded: "{rounded.control}"
    typography: "{typography.label}"
  button-outlined:
    backgroundColor: "{colors.leaf-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
  section-tab-active:
    backgroundColor: "{colors.leaf-white}"
    textColor: "{colors.stats-teal-deep}"
    rounded: "{rounded.tab}"
  section-tab-idle:
    backgroundColor: "{colors.stats-teal}"
    textColor: "{colors.leaf-white}"
    rounded: "{rounded.tab}"
  subpage-tab-hover:
    backgroundColor: "{colors.stats-teal-soft}"
    textColor: "{colors.stats-teal-deep}"
  leaf:
    backgroundColor: "{colors.leaf-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.leaf}"
  lead-figure-card:
    backgroundColor: "{colors.leaf-white}"
    textColor: "{colors.ink}"
    rounded: "6px"
    padding: "24px"
  table-head:
    backgroundColor: "{colors.table-head-wash}"
    textColor: "{colors.ink-muted}"
  input:
    backgroundColor: "{colors.leaf-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
---

# Design System: Shopify Accountancy

## Overview

**Creative North Star: "The Acetate Tab Board"**

The app is an open manual whose section divider boards carry the colour. Each section owns one full-strength hue that floods the frame (header bar, page background, rail tabs), and the work sits on a white leaf laid over it. The merchant learns which section they are in by colour before reading a word: teal for Stats, amber for Saisie (data entry), ultramarine for Fiscal, violet for account, store list and login. The build rejects the grey sidebar plus white cards default; the only chrome that is not a hue is ink and hairline.

Density is that of a ledger, not a dashboard: a white leaf, hairline rules, tabular figures in Geist Mono, restrained 6px corners. Colour is spent on the frame and the rail, so the leaf stays quiet and numbers read first. Depth is one soft cast shadow under the leaf; nothing else floats at rest.

Motion is physical and short. On a section change the leaf hinges in from the left (7 degrees of rotateY, 22px slide, 420ms, exponential ease-out) while the frame background cross-fades over 320ms; below 900px the leaf rises 24px instead. Reduced-motion collapses every duration to near zero.

**Key Characteristics:**
- One hue per section, at full strength, flooding the frame; the leaf stays white.
- Stepped vertical tab rail on the leaf's right edge, tab height proportional to page count; bottom tab bar below 900px.
- Geist for everything, Geist Mono with tabular figures for money and counts.
- Flat leaf with hairline borders; one soft shadow under the leaf, heavier only on menus and dialogs.
- Errata vermilion reserved for errors and negative states.

## Colors

A four-hue board set against white and ink; hue is identity, never decoration.

### Primary
Primary is whichever section hue is current (the MUI theme is rebuilt per section, so `primary.main` is the hue, `primary.dark` is its deep shade, `primary.contrastText` is its on-hue text).
- **Stats Teal** (`stats-teal`): Stats section frame, tabs, focus ring, selection, lead-card top rule. Deep shade for text on white, soft tint for hover rows.
- **Saisie Amber** (`data-amber`): Data-entry section (orders, products, purchases, bank transactions, cash). On-hue text is near-black ink-brown (`data-amber-on`), never white. Amber is too light for text on white; use `data-amber-deep` for any text or underline-adjacent label.
- **Fiscal Ultramarine** (`fiscal-ultramarine`): Royalties and taxes.
- **Account Violet** (`account-violet`): Store list, login, register, install; the layout outside a store.

### Neutral
- **Leaf White** (`leaf-white`): The working surface and all inputs.
- **Ink** (`ink`): Body text, tooltips, bottom bar background, secondary (neutral) action.
- **Ink Muted** (`ink-muted`): Secondary text, table heads, inactive sub-page tabs.
- **Hairline** (`hairline`): Every border, divider, outlined button and table rule.
- **Field Stroke** (`field-stroke`): Input outline, slightly stronger than hairline.
- **Table Head Wash** (`table-head-wash`) and **Skeleton** (`skeleton`): Table header fill and loading placeholders.

### Semantic
- **Errata** (`errata`): Errors and negative investable amount only.
- **Good** (`good`): Positive trend only.

### Named Rules
**The Hue Floods the Frame Rule.** The section hue appears at full strength on the frame and rail, and as thin accents (2-4px rules, underlines, focus ring) on the leaf. It never fills large areas of the leaf.
**The Deep-For-Text Rule.** Text coloured by a section uses its deep shade on white; the full hue is only for fills that carry its `onHue` text.
**The Errata Is Errors Rule.** Vermilion means something is wrong. A decrease in a figure is ink, not red.

## Typography

**Display / Body Font:** Geist Variable (with system-ui, sans-serif)
**Figure Font:** Geist Mono Variable (with ui-monospace, Menlo)

**Character:** One sans carries everything; mono appears only where digits must align. Headings are tightly tracked at weight 650, buttons are sentence case at 600.

### Hierarchy
- **Headline** (650, 1.5rem, tracking -0.015em): Page titles (h5 as h1).
- **Title** (650, 1.0625rem, tracking -0.01em): Card and dialog headings.
- **Body** (400, 0.875rem): Default text, form text, table cells.
- **Label** (650, 0.9rem): Rail and sub-page tabs (sub-page tab drops to 500 when idle).
- **Figure Lead** (Geist Mono 600, 2.1rem mobile / 2.75rem desktop, tracking -0.035em): Key figures that open the page.
- **Figure** (Geist Mono 600, 1.5-1.65rem, tracking -0.03em): Secondary figures.
- **Table head** (600, 0.75rem, uppercase, tracking 0.04em, ink-muted): Column headers only.

### Named Rules
**The Tabular Figures Rule.** Every table cell, number input and key figure uses tabular numerals so columns align across all three locales.

## Layout

Three stacked layers: a 56-ish px hue header bar (brand mark and name left; language, stores, logout right), a flex row holding the white leaf and the rail, and, on mobile, a fixed 60px bottom tab bar. The leaf runs to the bottom of the viewport with a 12px top-left corner only (top corners on mobile), starts 24px from the left edge on desktop (8px on mobile) and bleeds to the right edge where the 132px rail sits. Inside the leaf: a sub-page underline nav, then content padded 32px (16px mobile), then the footer.

Key figures use an auto-fill grid with 220px minimum column and 24px gaps; loading skeletons mirror the same grid. The only breakpoint with structural effect is 900px: rail becomes bottom bar, header actions collapse to icon buttons, leaf animation switches from hinge to rise. Auth pages use a narrow 480px leaf centered on the violet frame.

Spacing follows the MUI 8px base; common steps are 4, 8, 16, 24, 32.

## Elevation & Depth

Tonal layering: the leaf is lifted off the hue frame by one soft shadow, and everything inside it is flat, separated by 1px hairlines. Cards and papers at rest have no shadow; elevation 1 and 2 render as a hairline border.

### Shadow Vocabulary
- **Leaf** (`box-shadow: 0 18px 40px -20px rgba(0,0,0,0.5)`; 0.45 alpha on account layout): Under the white leaf only.
- **Raised paper** (`0 10px 30px -12px rgba(20,24,31,0.25)`): Elevation 3 papers.
- **Menu** (`0 16px 40px -16px rgba(20,24,31,0.35)`): Menus.
- **Dialog** (`0 24px 60px -20px rgba(20,24,31,0.45)`): Dialogs.

### Named Rules
**The Flat Leaf Rule.** Nothing inside the leaf casts a shadow at rest. Depth inside is hairline, a top rule, or a tint.
**The Soft Shadow Rule.** Shadows are wide, low-opacity and negatively spread; never hard-offset, never crisp.

## Shapes

Quiet geometry with one signature silhouette. Controls (buttons, inputs, chips, alerts, tooltips, cards) share a 6px corner; menus 8px; dialogs 10px; the leaf 12px on its free corners. The signature is the stepped tab: rail tabs are rectangles rounded only on the outer right (0 10px 10px 0), their heights stepped by page count, mirrored in the brand mark (three left-aligned bars of decreasing length). The active tab turns white and extends 8px left to merge into the leaf. Lead figure cards and the hue-ruled ledger cards are separated by top rules (4px and 2px in the section hue), not full borders. Icons are Material Rounded.

## Components

### Buttons
- **Shape:** 6px corners, sentence case, weight 600, no elevation.
- **Primary:** Contained in the section hue with its on-hue text.
- **Outlined:** Hairline border, ink text, white fill.
- **Hover / Focus / Active:** 150ms exponential ease-out on colour; 1px downward press on active; 2px hue focus ring offset 2px. In the header, hover is a 16% white wash.

### Section Rail (signature)
- Desktop: vertical stack, 6px gap, each tab minimum height 52px + 14px per page in the section. Idle tabs are the section's own hue with on-hue text and nudge 6px right on hover; the active tab is white with deep-hue text, slides 8px left and sits above the leaf edge. Each carries a rounded icon above its label.
- Mobile: fixed 60px bar on ink, three equal cells 2px apart; active cell is white with 10px top corners.

### Sub-page Tabs
Underline nav at the top of the leaf: 0.9rem, idle ink-muted at weight 500, active deep-hue at 650 with a 3px inset underline in the hue; hover is the soft tint. Scrolls horizontally on narrow widths with the scrollbar hidden.

### Cards / Containers
- **Lead figure card:** Outlined paper, 6px corners, 4px hue top rule, 24px padding, lifts 2px on hover; label in deep hue, value in Figure Lead.
- **Ledger card:** Transparent, no side borders, 2px hue top rule, label in deep hue, value in Figure.
- **Store card (home):** Outlined card, action-area, hue-tinted square monogram, title and muted subtitle.

### Inputs / Fields
White fill, 6px corners, Field Stroke outline, hue focus. Number inputs use tabular numerals. Errors via Alert with 6px corners.

### Tables
Header row on Table Head Wash with small uppercase muted labels; hairline row rules; hover row takes the section's soft tint over 120ms.

### Loading
Wave skeletons in the Skeleton grey, shaped like the content they replace (tile grid at 118px or rows at 34-40px).

## Do's and Don'ts

### Do:
- **Do** give each section its own hue and flood the frame and rail with it (`stats-teal`, `data-amber`, `fiscal-ultramarine`, `account-violet`).
- **Do** set money and counts in Geist Mono at weight 600 with tabular figures.
- **Do** use the deep shade for section-coloured text on white and the `onHue` colour on hue fills (dark ink on amber, white elsewhere).
- **Do** keep the leaf flat with 1px hairline `#DCE1E6` separations and a 6px control radius.
- **Do** keep motion under 450ms on `cubic-bezier(0.16, 1, 0.3, 1)` and honour reduced motion.
- **Do** keep tab height proportional to the page count of its section.

### Don't:
- **Don't** revert to a grey sidebar with white cards; colour belongs to the frame.
- **Don't** use gradients or hard-offset shadows; depth is one soft shadow under the leaf.
- **Don't** use the full amber as text on white; it fails contrast.
- **Don't** use errata red for decreases or decoration; it is for errors.
- **Don't** introduce a second text face or add a fifth section hue without a new section.
