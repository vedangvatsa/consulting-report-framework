#!/usr/bin/env node
/**
 * Anthropic Style Report CLI
 * Usage:
 *   node styles/anthropic/anthropic-cli.mjs new "Report Topic"
 *   node styles/anthropic/anthropic-cli.mjs render reports/my-report/report.mjs [--preview]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderAnthropicReportToPdf } from './anthropic-engine.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

const args = process.argv.slice(2);
const command = args[0];

if (command === 'new') {
  const topic = args[1] || 'Untitled Strategy Report';
  const slug = topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') + '-anthropic';
  const targetDir = path.join(ROOT_DIR, 'reports', slug);

  if (fs.existsSync(targetDir)) {
    console.error(`Error: Directory already exists at ${targetDir}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  const template = `import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderAnthropicReportToPdf } from '../../styles/anthropic/anthropic-engine.mjs';
import {
  renderCover,
  renderToc,
  renderForeword,
  renderChapterDivider,
  renderContentSpread,
  renderTable,
  renderMaturityDiagram,
} from '../../styles/anthropic/anthropic-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const pages = [
    renderCover({
      title: '${topic}',
      subtitle: 'How leading organizations are rebuilding around autonomous systems',
      brandName: 'Hashtag Web3',
    }),
    renderToc({
      items: [
        { title: 'Foreword', page: 3 },
        { title: 'Advancing operational maturity', page: 4 },
        { title: 'The new operating model', page: 6 },
      ],
      pageNum: 2,
    }),
    renderForeword({
      paragraphs: [
        'This guide outlines practical frameworks for deploying autonomous systems across core workflows.',
        'Organizations that move beyond isolated pilots rebuild how work is divided, verified, and governed.',
      ],
      pageNum: 3,
    }),
    renderChapterDivider({
      chapterNum: 1,
      title: 'Advancing operational maturity',
      bgColor: 'var(--anthropic-lavender)',
      iconType: 'globe',
      pageNum: 4,
    }),
    renderContentSpread({
      chapterNum: 1,
      title: 'Advancing operational maturity',
      leftHtml: \`
        <p class="anthropic-p">Two organizations can deploy identical models and observe different outcomes. Results depend on connected data, codified workflows, and clear human review.</p>
        \${renderMaturityDiagram({ title: 'The maturity model' })}
        <p class="anthropic-p"><strong>Individual tasks.</strong> Staff prompt models on isolated tasks with personal connectors.</p>
        <p class="anthropic-p"><strong>Team workflows.</strong> Domain expertise is codified into shared skills and repeatable pipelines.</p>
      \`,
      rightHtml: \`
        <p class="anthropic-p"><strong>Department KPIs.</strong> Teams rebuild core workflows as managed agents tied to measurable targets.</p>
        <p class="anthropic-p"><strong>Core business processes.</strong> Agents execute end-to-end workflows while humans review exceptions.</p>
        \${renderTable({
          kicker: 'OPERATIONAL BENCHMARK',
          headers: ['Stage', 'Agent Scope', 'Human Oversight'],
          rows: [
            ['Stage 1', 'Single-turn drafting', 'Full manual review'],
            ['Stage 2', 'Shared team skills', 'Output sampling'],
            ['Stage 3', 'Managed department agents', 'Exception approval'],
          ],
        })}
      \`,
      pageNum: 5,
    }),
    renderChapterDivider({
      chapterNum: 2,
      title: 'The new operating model',
      bgColor: 'var(--anthropic-sage)',
      iconType: 'codeBubble',
      pageNum: 6,
    }),
  ];

  const outputPath = path.resolve(__dirname, '${slug}.pdf');
  await renderAnthropicReportToPdf({
    htmlSpreads: pages,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated Anthropic-style report:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
`;

  fs.writeFileSync(path.join(targetDir, 'report.mjs'), template, 'utf8');
  console.log(`✓ Scaffolded new Anthropic-style report at reports/${slug}/report.mjs`);
} else if (command === 'render') {
  const reportPath = args[1];
  const preview = args.includes('--preview');
  if (!reportPath) {
    console.error('Usage: node styles/anthropic/anthropic-cli.mjs render <path/to/report.mjs> [--preview]');
    process.exit(1);
  }
  const mod = await import(path.resolve(reportPath));
  if (typeof mod.generateReport === 'function') {
    await mod.generateReport({ preview });
  } else {
    console.error('Error: report.mjs must export generateReport()');
    process.exit(1);
  }
} else {
  console.log('Anthropic Style CLI');
  console.log('  new "Topic"                 Scaffold a new Anthropic-style report');
  console.log('  render <report.mjs>         Render a report to PDF');
}
