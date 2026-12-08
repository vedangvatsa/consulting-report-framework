# Anthropic + Notion Hybrid Editorial Design System

A 20+ page landscape mini-book and executive research report system combining Anthropic-style editorial typography (`Newsreader` + `Inter`) and pastel chapter dividers with Notion's monochrome body palette.

## Design Rules

- **Geometry**: US Letter Landscape (`11in × 8.5in`), two-column editorial grid (`.anthropic-two-col`).
- **Typography**:
  - `Newsreader` (serif) for cover title, chapter titles, spread headlines, and body prose.
  - `Inter` (sans-serif) for subtitles, pill badges, table headers/cells, diagram labels, and `Sources:` citations.
- **Color System**:
  - **Body Spreads (Notion Monochrome)**: `#FFFFFF` paper, `#FAFAF9` card fill, `#F4F4F5` table headers, `#09090B` primary ink, `#27272A` body prose, `#71717A` muted text, `#D4D4D8` / `#E4E4E7` borders.
  - **Chapter Dividers (Editorial Pastels)**: Lavender (`#CFCDE0`), Periwinkle (`#9592C4`), Sage (`#BCCBC4`), Warm Stone (`#C8C5B8`), Slate Mist (`#CBD5E1`).
- **Layout & Components**:
  - **Cover**: Clean `#FFFFFF` background with `96px` Newsreader title, `24px` Inter subtitle, and `Hashtag Web3` brand footer.
  - **Foreword**: Balanced 2-column prose ending with author sign-off (`authorName`, `authorTitle`).
  - **Chapter Dividers**: `Chapter N` pill and title at top-left; `{ ... }` illustration at bottom-right.
  - **Callout Cards**: Flat `1px` bordered rounded cards (`border-radius: 8px`) — never use a thick `border-left` accent stripe.
  - **Citations**: Subtle underlined `Sources:` links beneath data tables (`.anthropic-sources`).
- **Prose Rules (`veda.ng/noslop.md`)**:
  - Plain, direct English with specific names, numbers, and mechanisms.
  - Zero AI clichés (`shift`, `unlock`, `journey`, `ecosystem`, `From X to Y`, `Bottom Line`, `Key Takeaway`, `* Invariant`, `Final Mandate`) and zero em/en dashes (`—`, `–`).

## Usage

```bash
npm run build:anthropic
```
