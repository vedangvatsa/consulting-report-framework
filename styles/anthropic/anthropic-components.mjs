/**
 * Anthropic Style Reusable Components
 */

const BRACKET_ART_ICONS = {
  globe: `
    <svg width="340" height="280" viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Left organic curly brace -->
      <path d="M52 24 C36 26, 30 38, 32 68 C34 98, 30 124, 14 138 C30 152, 34 178, 32 208 C30 238, 36 250, 52 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Right organic curly brace -->
      <path d="M288 24 C304 26, 310 38, 308 68 C306 98, 310 124, 326 138 C310 152, 306 178, 308 208 C310 238, 304 250, 288 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Browser/Window card -->
      <rect x="88" y="64" width="164" height="152" rx="2" fill="#FAF9F5"/>
      <path d="M88 64 L252 64 L252 90 L88 90 Z" fill="#CFCDE0" stroke="#141413" stroke-width="6" stroke-linejoin="round"/>
      <!-- Globe inside -->
      <circle cx="170" cy="152" r="38" stroke="#141413" stroke-width="7"/>
      <ellipse cx="170" cy="152" rx="18" ry="38" stroke="#141413" stroke-width="6"/>
      <line x1="132" y1="152" x2="208" y2="152" stroke="#141413" stroke-width="6"/>
    </svg>
  `,
  terminal: `
    <svg width="340" height="280" viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 24 C36 26, 30 38, 32 68 C34 98, 30 124, 14 138 C30 152, 34 178, 32 208 C30 238, 36 250, 52 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M288 24 C304 26, 310 38, 308 68 C306 98, 310 124, 326 138 C310 152, 306 178, 308 208 C310 238, 304 250, 288 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M78 86 L262 80 L258 200 L76 204 Z" fill="#FAF9F5"/>
      <path d="M114 114 L152 142 L114 170" stroke="#141413" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="170" y1="172" x2="230" y2="172" stroke="#141413" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `,
  codeBubble: `
    <svg width="340" height="280" viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 24 C36 26, 30 38, 32 68 C34 98, 30 124, 14 138 C30 152, 34 178, 32 208 C30 238, 36 250, 52 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M288 24 C304 26, 310 38, 308 68 C306 98, 310 124, 326 138 C310 152, 306 178, 308 208 C310 238, 304 250, 288 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M170 66 C222 66, 256 96, 256 136 C256 176, 222 204, 170 204 L112 204 L88 214 L106 184 C94 170, 88 154, 88 136 C88 96, 122 66, 170 66 Z" fill="#FAF9F5"/>
      <path d="M142 118 L120 138 L142 158" stroke="#141413" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="178" y1="112" x2="162" y2="164" stroke="#141413" stroke-width="9" stroke-linecap="round"/>
      <path d="M198 118 L220 138 L198 158" stroke="#141413" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,
  alert: `
    <svg width="340" height="280" viewBox="0 0 340 280" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M52 24 C36 26, 30 38, 32 68 C34 98, 30 124, 14 138 C30 152, 34 178, 32 208 C30 238, 36 250, 52 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M288 24 C304 26, 310 38, 308 68 C306 98, 310 124, 326 138 C310 152, 306 178, 308 208 C310 238, 304 250, 288 252" stroke="#141413" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M170 60 L254 206 L86 206 Z" fill="#FAF9F5"/>
      <line x1="170" y1="114" x2="170" y2="162" stroke="#141413" stroke-width="11" stroke-linecap="round"/>
      <circle cx="170" cy="184" r="6.5" fill="#141413"/>
    </svg>
  `,
};

export function renderCover({ title, subtitle, brandName = 'Hashtag Web3' }) {
  return `
    <div class="anthropic-page anthropic-cover">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 48px; margin: auto 0;">
        <div style="flex: 1.15;">
          <h1 class="anthropic-cover-title">${title}</h1>
          <div class="anthropic-cover-subtitle">${subtitle}</div>
          <div style="display: flex; gap: 28px; margin-top: 36px; padding-top: 20px; border-top: 1px solid rgba(248, 250, 252, 0.18);">
            <div>
              <div style="font-family: var(--font-sans); font-size: 16px; font-weight: 700; color: #F8FAFC;">$1.5T by 2030</div>
              <div style="font-family: var(--font-sans); font-size: 10px; color: #94A3B8; margin-top: 3px;">Agent-influenced commerce</div>
            </div>
            <div>
              <div style="font-family: var(--font-sans); font-size: 16px; font-weight: 700; color: #F8FAFC;">100K Domains</div>
              <div style="font-family: var(--font-sans); font-size: 10px; color: #94A3B8; margin-top: 3px;">Empirical web crawl</div>
            </div>
            <div>
              <div style="font-family: var(--font-sans); font-size: 16px; font-weight: 700; color: #F8FAFC;">86.8% MCP</div>
              <div style="font-family: var(--font-sans); font-size: 10px; color: #94A3B8; margin-top: 3px;">Structured tool accuracy</div>
            </div>
          </div>
        </div>
        <div style="flex: 0.85; display: flex; justify-content: center; align-items: center;">
          <svg width="360" height="320" viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Outer orbit -->
            <circle cx="180" cy="160" r="128" stroke="rgba(248,250,252,0.16)" stroke-width="1.2" stroke-dasharray="5 5"/>
            <circle cx="180" cy="160" r="84" stroke="rgba(248,250,252,0.28)" stroke-width="1.5"/>
            <!-- Center Hub: Mandate & State Machine -->
            <rect x="134" y="122" width="92" height="76" rx="10" fill="#0F172A" stroke="#F8FAFC" stroke-width="1.8"/>
            <text x="180" y="155" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#F8FAFC">MANDATE</text>
            <text x="180" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#94A3B8">ACP · AP2 · MCP</text>
            <!-- Top Node: Autonomous Buyer -->
            <rect x="128" y="20" width="104" height="42" rx="8" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="180" y="45" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#F8FAFC">Autonomous Buyer</text>
            <line x1="180" y1="62" x2="180" y2="122" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Bottom Left Node: Catalog -->
            <rect x="18" y="232" width="112" height="44" rx="8" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="74" y="252" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#F8FAFC">Merchant Catalog</text>
            <text x="74" y="265" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#94A3B8">JSON-LD · llms.txt</text>
            <line x1="100" y1="232" x2="150" y2="198" stroke="#CBD5E1" stroke-width="1.5"/>
            <!-- Bottom Right Node: Settlement -->
            <rect x="230" y="232" width="112" height="44" rx="8" fill="#334155" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="286" y="252" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="600" fill="#F8FAFC">Tokenized Rail</text>
            <text x="286" y="265" text-anchor="middle" font-family="Inter, sans-serif" font-size="7.5" fill="#94A3B8">Visa TAP · SPT</text>
            <line x1="260" y1="232" x2="210" y2="198" stroke="#CBD5E1" stroke-width="1.5"/>
          </svg>
        </div>
      </div>
      <div class="anthropic-cover-brand">
        <span>${brandName}</span>
      </div>
    </div>
  `;
}

export function renderToc({ items = [], pageNum = 2 }) {
  const rows = items
    .map(
      (item) => `
      <div class="anthropic-toc-row">
        <span>${item.title}</span>
        <span>${item.page}</span>
      </div>
    `
    )
    .join('');

  return `
    <div class="anthropic-page">
      <h1 class="anthropic-h1">Table of contents</h1>
      <div class="anthropic-toc-list">
        ${rows}
      </div>
      <div class="anthropic-page-num">${pageNum}</div>
    </div>
  `;
}

export function renderForeword({ title = 'Foreword', paragraphs = [], pageNum = 3 }) {
  const pHtml = paragraphs.map((p) => `<p>${p}</p>`).join('');
  return `
    <div class="anthropic-page">
      <h1 class="anthropic-h1">${title}</h1>
      <div class="anthropic-foreword-body">
        ${pHtml}
      </div>
      <div class="anthropic-page-num">${pageNum}</div>
    </div>
  `;
}

export function renderChapterDivider({
  chapterNum = 1,
  title,
  bgColor = 'var(--anthropic-lavender)',
  iconType = 'globe',
  pageNum,
}) {
  const svg = BRACKET_ART_ICONS[iconType] || BRACKET_ART_ICONS.globe;
  return `
    <div class="anthropic-page anthropic-divider" style="background: ${bgColor};">
      <div class="anthropic-divider-art">
        ${svg}
      </div>
      <div class="anthropic-divider-footer">
        <span class="anthropic-pill">Chapter ${chapterNum}</span>
        <h1 class="anthropic-divider-title">${title}</h1>
      </div>
      <div class="anthropic-page-num">${pageNum}</div>
    </div>
  `;
}

export function renderContentSpread({ chapterNum, title, leftHtml, rightHtml, pageNum }) {
  return `
    <div class="anthropic-page">
      <div class="anthropic-content-header">
        <span class="anthropic-pill">Chapter ${chapterNum}</span>
        <h1 class="anthropic-content-title">${title}</h1>
      </div>
      <div class="anthropic-two-col">
        <div class="anthropic-col">
          ${leftHtml}
        </div>
        <div class="anthropic-col">
          ${rightHtml}
        </div>
      </div>
      <div class="anthropic-page-num">${pageNum}</div>
    </div>
  `;
}

export function renderTable({ kicker, headers = [], rows = [] }) {
  const thHtml = headers.map((h) => `<th>${h}</th>`).join('');
  const trHtml = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');

  return `
    <div class="anthropic-table-group">
      ${kicker ? `<div class="anthropic-table-kicker">${kicker}</div>` : ''}
      <div class="anthropic-table-wrap">
        <table class="anthropic-table">
          <thead><tr>${thHtml}</tr></thead>
          <tbody>${trHtml}</tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderMaturityDiagram({ title = 'The maturity model', steps = [] }) {
  const defaultSteps = steps.length
    ? steps
    : [
        { label: 'Individual tasks', desc: 'Single-turn prompts with personal connectors', bg: '#FFFFFF', height: 68 },
        { label: 'Team workflows', desc: 'Shared skills and plugins across the team', bg: '#DFDDD3', height: 92 },
        { label: 'Department KPIs', desc: 'Workflows rebuilt as managed agents', bg: '#DBEAFE', height: 118 },
        { label: 'Core processes', desc: 'End-to-end execution with exception review', bg: '#1E3A8A', height: 146 },
      ];

  const cards = defaultSteps
    .map(
      (s) => `
      <div style="flex: 1; height: ${s.height}px; background: ${s.bg}; border: 1px solid #5C5B56; border-radius: 6px; padding: 8px; display: flex; flex-direction: column; justify-content: flex-end;">
        <div style="font-family: var(--font-sans); font-size: 7.8px; font-weight: 700; color: #141413; margin-bottom: 3px;">${s.label}</div>
        <div style="font-family: var(--font-sans); font-size: 6.8px; line-height: 1.25; color: #141413;">${s.desc}</div>
      </div>
    `
    )
    .join('');

  return `
    <div class="anthropic-diagram-card">
      <div class="anthropic-diagram-title">${title}</div>
      <div style="display: flex; gap: 8px; align-items: flex-end; padding-top: 6px;">
        ${cards}
      </div>
    </div>
  `;
}
