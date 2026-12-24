# Carousels Design Style (X / LinkedIn Editorial Field Guide)

A 3:4 portrait (`750px × 1000px`) field-guide and workbook carousel design system modeled on high-density editorial carousels (`@gregisenberg`, `@ryangrowthh`, `@shubh19`).

## Visual Grammar

- **Aspect Ratio**: Strict 3:4 mobile-friendly portrait sheets (`750px × 1000px` PDF + 200 DPI PNG slides).
- **Typography**: `Source Serif 4` for display headlines, drop caps, italic figure/table captions, and prose; `IBM Plex Sans` for eyebrow kickers (`SECTION 01`, `RULE`), compact tables, and tabular page counters (`2 / 10`).
- **Palette & Marks**: Crisp white paper (`#FFFFFF`), ink (`#111111`), warm yellow marker highlights (`#FDE047` / `#FEF08A`), subtle `#F1F5F9` shaded `RULE` boxes (with zero thick `border-left` stripes), and hairline rules (`#111111`, `#E5E7EB`).
- **Slide Patterns**:
  1. **Cover Sheet (`renderCoverSlide`)**: Massive serif title with highlighter accent, author/edition hairline rule, 5-to-1-to-5 `renderHubSpokeDiagram` (`Figure 0.1`), and lower 2-column split with Drop Cap intro + ruled `Contents`.
  2. **Main + Margin Notes (`renderMarginSlide`)**: Wide primary column paired with right margin notes, booktabs horizontal-rule tables (`renderBooktabsTable`), crisp bar charts (`renderBarChart`), and a bottom `Exercise` prompt.
  3. **Hairline Two-Column Split (`renderSplitSlide`)**: Equal 2-column layout divided by a clean vertical line, ideal for comparison matrices, rule boxes, checklists (`renderChecklist`), and closing `Sources`.

## Usage

```bash
npm run build:carousels
npm run new:carousels "Your Topic"
```
