# Anthropic Style Consulting Report Theme

A publication-grade executive report design system modeled directly on Anthropic's editorial report aesthetic (`11in × 8.5in` US Letter Landscape).

## Design Architecture

- **Geometry**: US Letter Landscape (`11in × 8.5in` / `792pt × 612pt`)
- **Typography**:
  - Display & Body Copy: `Newsreader` (Editorial Serif)
  - Subheadings, Chapter Pills, TOC & Tables: `Inter` (Clean Sans-Serif)
- **Color Palette**:
  - Terracotta Cover & Primary Accent: `#D97757`
  - Soft Terracotta: `#E4C2B3`
  - Warm Ivory Container Fill: `#F5F4EF`
  - Sand Table Header Fill: `#DFDDD3`
  - Primary Ink: `#141413`
  - Chapter Divider Pastels: Lavender (`#CFCDE0`), Periwinkle (`#9592C4`), Sage (`#BCCBC4`), Teal-Sage (`#6A9D8C`), Warm Stone (`#C8C5B8`)
- **Signature Elements**:
  - Full-bleed terracotta cover with starburst mark
  - Pastel chapter dividers with organic hand-drawn `{ ... }` bracket illustrations
  - Pill-shaped `Chapter N` badges (`1px solid #141413; border-radius: 999px;`)
  - Rounded-corner tables (`border-radius: 8px`) with sand headers

## Usage

```bash
# Scaffold a new Anthropic-style report
npm run new:anthropic "My Report Topic"

# Build the sample Anthropic-style report
npm run build:anthropic
```
