#!/usr/bin/env node
/**
 * Carousels Style CLI
 * Usage:
 *   node styles/carousels/carousels-cli.mjs new "Topic Name"
 *   node styles/carousels/carousels-cli.mjs render reports/my-topic-carousels/report.mjs
 *   node styles/carousels/carousels-cli.mjs test
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCarouselsToPdf } from './carousels-engine.mjs';
import {
  renderCoverSlide,
  renderHubSpokeDiagram,
  renderMarginSlide,
  renderBooktabsTable,
  renderRuleBox,
} from './carousels-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');

const args = process.argv.slice(2);
const command = args[0] || 'help';

if (command === 'new') {
  const topic = args[1] || 'Untitled Carousel Guide';
  const slug =
    topic
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') + '-carousels';
  const targetDir = path.join(ROOT_DIR, 'reports', slug);

  if (fs.existsSync(targetDir)) {
    console.error(`Error: Directory already exists at ${targetDir}`);
    process.exit(1);
  }

  fs.mkdirSync(targetDir, { recursive: true });

  const template = `import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderCarouselsToPdf } from '../../styles/carousels/carousels-engine.mjs';
import {
  renderCoverSlide,
  renderHubSpokeDiagram,
  renderMarginSlide,
  renderSplitSlide,
  renderBooktabsTable,
  renderBarChart,
  renderPipelineDiagram,
  renderRuleBox,
  renderChecklist,
} from '../../styles/carousels/carousels-components.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateReport() {
  const totalSlides = 3;
  const runningTitle = '${topic}';
  const handle = '@vedangvatsa';

  const slides = [
    renderCoverSlide({
      titleHtml: '${topic}<br/>in <span class="hl-yellow">Practice</span>',
      author: 'Vedang Vatsa',
      edition: 'A field guide, 2027 edition',
      diagramHtml: renderHubSpokeDiagram({
        topLabel: 'Inputs',
        topNodes: [
          { label: 'Catalog', bottomBar: true },
          { label: 'Pricing', bottomBar: true },
          { label: 'Identity', bottomBar: true },
          { label: 'Checkout', bottomBar: true },
          { label: 'Tokens', bottomBar: true },
        ],
        centerTitle: 'Core workflow',
        centerSubtitle: 'structured data, verified rules, and software execution',
        bottomNodes: [
          { label: 'Discovery', bottomBar: true },
          { label: 'Comparison', bottomBar: true },
          { label: 'Approval', bottomBar: true },
          { label: 'Settlement', bottomBar: true },
          { label: 'Receipts', bottomBar: true },
        ],
        bottomLabel: 'Outcomes',
        caption: 'Figure 0.1 System structure from raw inputs to settled outcomes.',
      }),
      introParagraphs: [
        'Add your opening observation with concrete facts, dates, and mechanisms.',
        'Second paragraph summarizing what readers learn across this carousel guide.',
      ],
      tocItems: [
        { num: 1, title: 'Core architecture', page: 2 },
        { num: 2, title: 'Checklist and sources', page: 3 },
      ],
      handle,
      totalSlides,
    }),

    renderMarginSlide({
      runningTitle,
      pageNum: 2,
      totalSlides,
      chapterNum: '1',
      titleHtml: 'How the system works',
      mainHtml: \`
        <p class="c-p">Replace this paragraph with specific empirical numbers and observed mechanisms. <mark>Highlight only the sharpest single claim.</mark></p>
        \${renderBooktabsTable({
          captionAbove: 'Table 1.1 Key architectural checkpoints',
          headers: ['Layer', 'Function', 'Verification check'],
          highlightRowIndex: 1,
          rows: [
            ['Discovery', 'Structured feed read', 'Schema coverage'],
            ['Checkout', 'Idempotent state lock', 'RFC 7231 retry key'],
            ['Settlement', 'Spend-capped token', 'Signed receipt hash'],
          ],
        })}
      \`,
      marginNotes: [
        '<strong>Constraint.</strong> Short margin notes define terms or point to real exceptions.',
      ],
      exerciseHtml: 'Audit one workflow end to end and write down where manual steps stall.',
      handle,
    }),

    renderSplitSlide({
      runningTitle,
      pageNum: 3,
      totalSlides,
      eyebrow: 'CHECKLIST',
      titleHtml: 'Implementation Rules',
      leftHtml: renderChecklist([
        'Verify structured inputs before automating action.',
        'Enforce retry keys and hard spending caps.',
      ]),
      rightHtml: renderRuleBox({
        kicker: 'RULE',
        text: 'Design for retries, incomplete inputs, and audit logs from day one.',
      }),
      handle,
    }),
  ];

  const outputPath = path.resolve(__dirname, '${slug}.pdf');
  await renderCarouselsToPdf({
    slidesHtml: slides,
    outputPath,
    generatePreviews: true,
    previewDir: path.resolve(__dirname, 'previews'),
  });
  console.log('✓ Generated Carousels PDF & PNG slides:', outputPath);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateReport().catch(console.error);
}
`;

  fs.writeFileSync(path.join(targetDir, 'report.mjs'), template, 'utf8');
  console.log(`✓ Scaffolded Carousels deck at reports/${slug}/report.mjs`);
} else if (command === 'render') {
  const reportPath = args[1];
  if (!reportPath) {
    console.error('Usage: node styles/carousels/carousels-cli.mjs render <path/to/report.mjs>');
    process.exit(1);
  }
  const mod = await import(path.resolve(reportPath));
  if (typeof mod.generateReport === 'function') {
    await mod.generateReport();
  } else {
    console.error('Error: report.mjs must export generateReport()');
    process.exit(1);
  }
} else if (command === 'test') {
  const testOut = path.join(ROOT_DIR, 'tmp_carousels_test_output.pdf');
  const slides = [
    renderCoverSlide({
      titleHtml: 'Carousels <span class="hl-yellow">Style Test</span>',
      author: 'Verification Suite',
      edition: 'Test edition',
      diagramHtml: renderHubSpokeDiagram({
        topNodes: [{ label: 'A' }, { label: 'B' }, { label: 'C' }, { label: 'D' }, { label: 'E' }],
        centerTitle: 'Engine test',
        centerSubtitle: '3:4 portrait booklet geometry',
        bottomNodes: [{ label: '1' }, { label: '2' }, { label: '3' }, { label: '4' }, { label: '5' }],
      }),
      introParagraphs: ['Verifying 3:4 portrait booklet layout and booktabs typography.'],
      tocItems: [{ num: 1, title: 'Margin grid check', page: 2 }],
      handle: '@test',
      totalSlides: 2,
    }),
    renderMarginSlide({
      runningTitle: 'Carousels Style Test',
      pageNum: 2,
      totalSlides: 2,
      chapterNum: '1',
      titleHtml: 'Layout verification',
      mainHtml: renderBooktabsTable({
        headers: ['Check', 'Status'],
        rows: [
          ['Aspect ratio', '3:4 (750x1000px)'],
          ['Table grammar', 'Booktabs horizontal rules'],
        ],
      }),
      marginNotes: [renderRuleBox({ kicker: 'RULE', text: 'Zero left-accent stripes or gradient chrome.' })],
      exerciseHtml: 'Inspect the generated PDF at 3:4 mobile portrait aspect ratio.',
      handle: '@test',
    }),
  ];

  await renderCarouselsToPdf({ slidesHtml: slides, outputPath: testOut, generatePreviews: false });
  if (fs.existsSync(testOut)) {
    fs.unlinkSync(testOut);
  }
  console.log('✓ Carousels engine test passed.');
} else {
  console.log('Carousels Style CLI');
  console.log('  new "Topic"            Scaffold a new 3:4 X/LinkedIn carousel guide');
  console.log('  render <report.mjs>    Render carousel PDF and 200-DPI PNG slides');
  console.log('  test                   Run Carousels engine smoke test');
}
