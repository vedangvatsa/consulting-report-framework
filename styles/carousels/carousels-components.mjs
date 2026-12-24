/**
 * Carousels Reusable Textbook/Field-Guide Components
 * Learned from X editorial carousels (@gregisenberg, @ryangrowthh, @shubh19)
 */

export function renderCoverSlide({
  titleHtml,
  author = 'Author',
  edition = 'A field guide, 2027 edition',
  diagramHtml = '',
  introParagraphs = [],
  tocTitle = 'Contents',
  tocItems = [],
  handle = '@handle',
  totalSlides = 10,
}) {
  const introHtml = introParagraphs
    .map((p, idx) => `<p class="c-p ${idx === 0 ? 'c-dropcap' : ''}">${p}</p>`)
    .join('');

  const tocHtml = tocItems
    .map(
      (item, idx) => `
      <div class="c-toc-row">
        <span class="c-toc-num">${item.num ?? idx + 1}</span>
        <span>${item.title}</span>
        <span class="c-toc-pg">${item.page}</span>
      </div>`
    )
    .join('');

  return `
    <div class="carousel-slide">
      <div>
        <h1 class="c-cover-title">${titleHtml}</h1>
        <div class="c-cover-meta">
          <span class="c-cover-author">${author}</span>
          <span class="c-cover-edition">${edition}</span>
        </div>
        ${diagramHtml}
      </div>

      <div class="c-cover-lower">
        <div>${introHtml}</div>
        <div>
          <div class="c-toc-title">${tocTitle}</div>
          ${tocHtml}
        </div>
      </div>

      <div class="c-footer">
        <span>${handle}</span>
        <span class="c-page-fraction">1 / ${totalSlides}</span>
      </div>
    </div>
  `;
}

/**
 * 5-to-1-to-5 Hub & Spoke Architecture Diagram (Greg Isenberg / Ryan cover diagram)
 */
export function renderHubSpokeDiagram({
  topLabel = 'Inputs',
  topNodes = [],
  centerTitle = 'Core system',
  centerSubtitle = '',
  bottomNodes = [],
  bottomLabel = 'Outcomes',
  caption = '',
}) {
  const renderRow = (nodes, arrowsFromTop) => {
    const boxes = nodes
      .map((node, i) => {
        const x = 14 + i * 130;
        const y = arrowsFromTop ? 14 : 138;
        const accentColors = ['#fde047', '#fbcfe8', '#bbf7d0', '#bae6fd', '#fed7aa'];
        const accent = node.accent || accentColors[i % accentColors.length];
        return `
          <rect x="${x}" y="${y}" width="110" height="32" fill="#ffffff" stroke="#111111" stroke-width="1"/>
          ${node.bottomBar ? `<rect x="${x + 0.5}" y="${y + 29}" width="109" height="2.5" fill="${accent}"/>` : ''}
          <text x="${x + 55}" y="${y + 20}" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-size="11" fill="#111111">${node.label}</text>
        `;
      })
      .join('');
    return boxes;
  };

  const renderArrows = (count, isUpper) => {
    let paths = '';
    for (let i = 0; i < count; i++) {
      const cx = 14 + i * 130 + 55;
      if (isUpper) {
        paths += `<line x1="${cx}" y1="46" x2="${cx}" y2="70" stroke="#111111" stroke-width="1"/>
                  <polygon points="${cx},72 ${cx - 3},65 ${cx + 3},65" fill="#111111"/>`;
      } else {
        paths += `<line x1="${cx}" y1="112" x2="${cx}" y2="136" stroke="#111111" stroke-width="1"/>
                  <polygon points="${cx},138 ${cx - 3},131 ${cx + 3},131" fill="#111111"/>`;
      }
    }
    return paths;
  };

  return `
    <div style="margin: 6px 0 8px 0;">
      <svg viewBox="0 0 658 188" width="100%" height="188" xmlns="http://www.w3.org/2000/svg">
        <text x="14" y="10" font-family="Source Serif 4, Georgia, serif" font-style="italic" font-size="10" fill="#57606a">${topLabel}</text>
        ${renderRow(topNodes, true)}
        ${renderArrows(topNodes.length, true)}
        <rect x="66" y="72" width="526" height="40" fill="#fde047" stroke="#111111" stroke-width="1.2"/>
        <text x="329" y="89" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.5" font-weight="700" fill="#111111">${centerTitle}</text>
        <text x="329" y="104" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-size="10.5" fill="#111111">${centerSubtitle}</text>
        ${renderArrows(bottomNodes.length, false)}
        ${renderRow(bottomNodes, false)}
        <text x="14" y="183" font-family="Source Serif 4, Georgia, serif" font-style="italic" font-size="10" fill="#57606a">${bottomLabel}</text>
      </svg>
      ${caption ? `<div class="c-table-caption" style="margin-top: 2px;">${caption}</div>` : ''}
    </div>
  `;
}

export function renderMarginSlide({
  runningTitle,
  pageNum,
  totalSlides,
  chapterNum = '',
  eyebrow = '',
  titleHtml,
  mainHtml,
  marginNotes = [],
  exerciseHtml = '',
  handle = '@handle',
}) {
  const marginHtml = marginNotes
    .map((n) => `<div class="c-margin-note">${n}</div>`)
    .join('');

  return `
    <div class="carousel-slide">
      <div class="c-top-bar">
        <span class="c-running-title">${runningTitle}</span>
        <span class="c-page-fraction">${pageNum} / ${totalSlides}</span>
      </div>

      ${eyebrow ? `<div class="c-eyebrow">${eyebrow}</div>` : ''}
      <div class="c-h1-row">
        ${chapterNum ? `<span class="c-h1-num">${chapterNum}</span>` : ''}
        <h2 class="c-h1">${titleHtml}</h2>
      </div>

      <div class="c-layout-margin">
        <div class="c-main-col">${mainHtml}</div>
        <div class="c-margin-col">${marginHtml}</div>
      </div>

      <div>
        ${
          exerciseHtml
            ? `<div class="c-exercise">
                 <span class="c-exercise-label">Exercise</span>
                 <div>${exerciseHtml}</div>
               </div>`
            : ''
        }
        <div class="c-footer">
          <span>${handle}</span>
        </div>
      </div>
    </div>
  `;
}

export function renderSplitSlide({
  runningTitle,
  pageNum,
  totalSlides,
  chapterNum = '',
  eyebrow = '',
  titleHtml,
  leftHtml,
  rightHtml,
  handle = '@vedangvatsa',
}) {
  const headerBlock = chapterNum
    ? `<div class="c-h1-row">
         <span class="c-h1-num">${chapterNum}</span>
         <h2 class="c-h1">${titleHtml}</h2>
       </div>`
    : `${eyebrow ? `<div class="c-eyebrow">${eyebrow}</div>` : ''}
       ${titleHtml ? `<h2 class="c-h1" style="margin-bottom: 14px;">${titleHtml}</h2>` : ''}`;

  return `
    <div class="carousel-slide">
      <div class="c-top-bar">
        <span class="c-running-title">${runningTitle}</span>
        <span class="c-page-fraction">${pageNum} / ${totalSlides}</span>
      </div>

      ${headerBlock}

      <div class="c-layout-split">
        <div class="c-split-col">${leftHtml}</div>
        <div class="c-split-col">${rightHtml}</div>
      </div>

      <div class="c-footer" style="justify-content: center;">
        <span>${handle}</span>
      </div>
    </div>
  `;
}

export function renderBooktabsTable({ captionAbove = '', headers = [], rows = [], highlightRowIndex = -1, captionBelow = '' }) {
  const thHtml = headers.map((h) => `<th>${h}</th>`).join('');
  const trHtml = rows
    .map(
      (row, idx) =>
        `<tr class="${idx === highlightRowIndex ? 'is-highlighted' : ''}">${row.map((c) => `<td>${c}</td>`).join('')}</tr>`
    )
    .join('');

  return `
    <div class="c-table-wrap">
      ${captionAbove ? `<div class="c-table-caption" style="margin-bottom: 4px;">${captionAbove}</div>` : ''}
      <table class="c-table">
        <thead><tr>${thHtml}</tr></thead>
        <tbody>${trHtml}</tbody>
      </table>
      ${captionBelow ? `<div class="c-table-caption">${captionBelow}</div>` : ''}
    </div>
  `;
}

export function renderBarChart({ bars = [], caption = '' }) {
  const rowsHtml = bars
    .map((b) => {
      const cls = b.variant === 'solid' ? 'is-solid' : b.variant === 'yellow' ? 'is-yellow' : '';
      return `
        <div class="c-bar-row">
          <div class="c-bar-label">${b.label}</div>
          <div class="c-bar-track">
            <div class="c-bar-fill ${cls}" style="width: ${b.pct}%;"></div>
          </div>
          <div class="c-bar-val">${b.valueLabel}</div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="c-chart-block">
      ${rowsHtml}
      ${caption ? `<div class="c-table-caption">${caption}</div>` : ''}
    </div>
  `;
}

export function renderPipelineDiagram({ steps = [], caption = '' }) {
  const count = steps.length;
  const boxW = Math.floor((430 - (count - 1) * 20) / count);
  const svgHtml = steps
    .map((s, i) => {
      const x = i * (boxW + 20);
      const bg = s.highlight ? '#fde047' : '#ffffff';
      const arrow =
        i < count - 1
          ? `<line x1="${x + boxW}" y1="30" x2="${x + boxW + 16}" y2="30" stroke="#111111" stroke-width="1"/>
             <polygon points="${x + boxW + 19},30 ${x + boxW + 13},27 ${x + boxW + 13},33" fill="#111111"/>`
          : '';
      return `
        <rect x="${x}" y="8" width="${boxW}" height="44" fill="${bg}" stroke="#111111" stroke-width="1"/>
        <text x="${x + boxW / 2}" y="26" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="700" fill="#111111">${s.title}</text>
        <text x="${x + boxW / 2}" y="40" text-anchor="middle" font-family="Source Serif 4, Georgia, serif" font-size="9" fill="#1f2328">${s.sub}</text>
        ${arrow}
      `;
    })
    .join('');

  return `
    <div style="margin: 8px 0 10px 0;">
      <svg viewBox="0 0 430 58" width="100%" height="58" xmlns="http://www.w3.org/2000/svg">
        ${svgHtml}
      </svg>
      ${caption ? `<div class="c-table-caption">${caption}</div>` : ''}
    </div>
  `;
}

export function renderRuleBox({ kicker = 'RULE', text }) {
  return `
    <div class="c-rule-box">
      <div class="c-rule-kicker">${kicker}</div>
      <div class="c-rule-body">${text}</div>
    </div>
  `;
}

export function renderOutlineBox({ kicker = 'CHECKLIST', items = [] }) {
  const listHtml = items.map((item) => `<div style="margin-bottom: 5px;">-> ${item}</div>`).join('');
  return `
    <div class="c-outline-box">
      <div class="c-rule-kicker">${kicker}</div>
      <div style="font-family: var(--font-serif); font-size: 12.8px; line-height: 1.44; color: var(--c-ink-body);">${listHtml}</div>
    </div>
  `;
}

export function renderCompareDiagram({ leftTitle, leftRows = [], rightTitle, rightRows = [], caption = '' }) {
  const renderRows = (rows, xOffset) =>
    rows
      .map((r, i) => {
        const y = 36 + i * 24;
        return `<rect x="${xOffset}" y="${y}" width="180" height="20" fill="${r.bg || '#ffffff'}" stroke="#111111" stroke-width="0.9"/>
                <text x="${xOffset + 90}" y="${y + 13.5}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="9.5" font-weight="${r.bold ? '700' : '500'}" fill="#111111">${r.text}</text>`;
      })
      .join('');

  return `
    <div style="margin: 8px 0 10px 0;">
      <svg viewBox="0 0 430 118" width="100%" height="118" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="6" width="196" height="106" fill="#fafafa" stroke="#cbd5e1" stroke-width="1"/>
        <text x="102" y="24" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#111111">${leftTitle}</text>
        ${renderRows(leftRows, 12)}

        <text x="215" y="64" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11" font-weight="700" fill="#57606a">vs</text>

        <rect x="230" y="6" width="196" height="106" fill="#fefce8" stroke="#111111" stroke-width="1.1"/>
        <text x="328" y="24" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="10.5" font-weight="700" fill="#111111">${rightTitle}</text>
        ${renderRows(rightRows, 238)}
      </svg>
      ${caption ? `<div class="c-table-caption">${caption}</div>` : ''}
    </div>
  `;
}

export function renderChecklist(items = []) {
  return `
    <ul class="c-check-list">
      ${items
        .map(
          (item) => `
        <li class="c-check-item">
          <span class="c-check-sq"></span>
          <span>${item}</span>
        </li>`
        )
        .join('')}
    </ul>
  `;
}
