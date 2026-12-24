/**
 * Carousels Style PDF & PNG Carousel Slide Rendering Engine
 * Compiles 3:4 portrait booklet slides (750px x 1000px) into a PDF and high-res PNG slides via Playwright.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function renderCarouselsToPdf({
  slidesHtml = [],
  fullHtml = null,
  outputPath = 'carousel_deck.pdf',
  cssPath = null,
  generatePreviews = true,
  previewDir = null,
}) {
  const finalCssPath = cssPath || path.join(__dirname, 'carousels-design-system.css');
  const cssContent = fs.readFileSync(finalCssPath, 'utf8');

  const completeHtml =
    fullHtml ||
    `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Carousel Field Guide</title>
        <style>${cssContent}</style>
      </head>
      <body>
        ${slidesHtml.join('\n')}
      </body>
      </html>
    `;

  const resolvedOut = path.resolve(outputPath);
  const outDir = path.dirname(resolvedOut);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  let playwright;
  try {
    playwright = await import('playwright');
  } catch (err) {
    const altPath = path.join(__dirname, '../../node_modules/playwright/index.js');
    if (fs.existsSync(altPath)) {
      playwright = await import(altPath);
    }
  }

  if (!playwright) {
    throw new Error('Playwright is required to render Carousels PDFs. Run npm install playwright.');
  }

  const browser = await playwright.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 750, height: 1000 });
    await page.setContent(completeHtml, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    await page.pdf({
      path: resolvedOut,
      width: '750px',
      height: '1000px',
      printBackground: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
      preferCSSPageSize: true,
    });

    if (generatePreviews) {
      const targetPreviewDir = previewDir || path.join(outDir, 'previews');
      if (!fs.existsSync(targetPreviewDir)) {
        fs.mkdirSync(targetPreviewDir, { recursive: true });
      }
      try {
        execSync(`pdftoppm -png -r 200 "${resolvedOut}" "${path.join(targetPreviewDir, 'slide')}"`, {
          stdio: 'ignore',
        });
      } catch (e) {
        console.warn('Warning: pdftoppm not found or failed when generating carousel PNG slides.');
      }
    }
  } finally {
    await browser.close();
  }

  return resolvedOut;
}
