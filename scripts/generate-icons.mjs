// Regenerates PWA icons and favicon.ico from public/favicon.svg.
// Requires Playwright (Chromium) to be available: `node scripts/generate-icons.mjs`
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

// Playwright is not a project dependency; resolve it from the environment (global install / NODE_PATH).
const { chromium } = createRequire(import.meta.url)('playwright');

const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');

/** Render the logo at `size` px. `pad` (0-1) shrinks the glyph for maskable icons. */
async function render(page, size, { maskable = false } = {}) {
  const inner = maskable
    ? `<div style="width:${size}px;height:${size}px;background:linear-gradient(135deg,#14b8a6,#6366f1);display:grid;place-items:center">
         <div style="width:${size * 0.62}px;height:${size * 0.62}px">${svg.replace('<rect width="64" height="64" rx="15" fill="url(#g)"/>', '')}</div>
       </div>`
    : `<div style="width:${size}px;height:${size}px">${svg}</div>`;
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${inner.replace('<svg ', `<svg width="100%" height="100%" `)}</body></html>`,
  );
  return page.screenshot({ omitBackground: !maskable, clip: { x: 0, y: 0, width: size, height: size } });
}

function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const browser = await chromium.launch();
const page = await browser.newPage();
const out = (name) => new URL(`../public/${name}`, import.meta.url);
writeFileSync(out('pwa-192x192.png'), await render(page, 192));
writeFileSync(out('pwa-512x512.png'), await render(page, 512));
writeFileSync(out('maskable-512x512.png'), await render(page, 512, { maskable: true }));
writeFileSync(out('apple-touch-icon.png'), await render(page, 180, { maskable: true }));
const ico = [];
for (const size of [16, 32, 48]) ico.push({ size, data: await render(page, size) });
writeFileSync(out('favicon.ico'), toIco(ico));
await browser.close();
console.log('Icons written to public/');
