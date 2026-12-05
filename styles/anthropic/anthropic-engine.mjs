/**
 * Anthropic Style Report PDF Rendering Engine
 * Compiles modular Anthropic-style spreads into US Letter Landscape (11in x 8.5in) PDFs via Playwright.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function renderAnthropicReportToPdf({
  htmlSpreads = [],
  fullHtml = null,
  outputPath = 'anthropic_report.pdf',
  cssPath = null,
  generatePreviews = false,
  previewDir = null,
}) {
  const finalCssPath = cssPath || path.join(__dirname, 'anthropic-design-system.css');
  const cssContent = fs.readFileSync(finalCssPath, 'utf8');

  let completeHtml = '';
  if (fullHtml) {
    completeHtml = fullHtml;
  } else {
    completeHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Anthropic Style Report</title>
        <style>
          ${cssContent}
        </style>
      </head>
      <body>
        ${htmlSpreads.join('\n')}
      </body>
      </html>
    `;
  }

  const resolvedOut = path.resolve(outputPath);
  const outDir = path.dirname(resolvedOut);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let playwright;
  try {
    playwright = await import('playwright');
  } catch (err) {
    const altPaths = [
      path.join(__dirname, '../../node_modules/playwright/index.js'),
      path.join(__dirname, '../../../research-paper-framework/node_modules/playwright/index.js'),
    ];
    for (const alt of altPaths) {
      if (fs.existsSync(alt)) {
        playwright = await import(alt);
        break;
      }
    }
  }

  if (!playwright) {
    throw new Error('Playwright is required to render Anthropic-style PDFs. Run npm install playwright.');
  }

  const browser = await playwright.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1056, height: 816 }); // 11in x 8.5in at 96dpi
    await page.setContent(completeHtml, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    await page.pdf({
      path: resolvedOut,
      width: '11in',
      height: '8.5in',
      printBackground: true,
      margin: { top: '0in', right: '0in', bottom: '0in', left: '0in' },
      preferCSSPageSize: true,
    });

    if (generatePreviews) {
      const targetPreviewDir = previewDir || path.join(outDir, 'previews');
      if (!fs.existsSync(targetPreviewDir)) {
        fs.mkdirSync(targetPreviewDir, { recursive: true });
      }
      try {
        execSync(`pdftoppm -png -r 150 "${resolvedOut}" "${path.join(targetPreviewDir, 'page')}"`, {
          stdio: 'ignore',
        });
      } catch (e) {
        console.warn('Warning: pdftoppm not found or failed when generating previews.');
      }
    }
  } finally {
    await browser.close();
  }

  return resolvedOut;
}
