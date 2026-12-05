// Contact sheet for eyeballing layouts:  node tools/sheet.mjs --layouts a,b --key plain-light --w 1280 --h 720 --scale .5 --cols 2 --out /tmp/x.png [--full]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import './prebuild.mjs';
import puppeteer from 'puppeteer-core';
import { stubPhotos } from './stubs.mjs';
const { build, previewDoc, LAYOUTS } = await import('../src/engine/index.mjs');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const ids = (arg('layouts', '') || '').split(',').filter(Boolean);
const fam = arg('family', '');
const list = ids.length ? ids : LAYOUTS.filter((l) => l.family === fam).map((l) => l.id);
const keys = (arg('key', 'plain-light')).split(',');
const W = +arg('w', 1280), H = +arg('h', 720), S = +arg('scale', 0.5), cols = +arg('cols', 2), full = argv.includes('--full');
const copy = arg('copy', 'sample'), industry = arg('industry', '');
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'] });
const page = await browser.newPage(); await stubPhotos(page);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'al-sheet-'));
const shots = [];
let n = 0;
for (const id of list) for (const key of keys) {
  const b = build(id, { key, copy, industry, brand: arg('brand', 'Northline') });
  const file = path.join(tmp, `s${n++}.html`);
  fs.writeFileSync(file, previewDoc(b, { fontsHref: 'file://' + path.join(root, 'assets/fonts/fonts.css') }));
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await page.goto('file://' + file, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready); await new Promise((r) => setTimeout(r, 250));
  const buf = await page.screenshot({ fullPage: full, type: 'png' });
  shots.push({ id: id + ' · ' + key, data: buf.toString('base64') });
}
const html = `<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(${cols},auto);gap:8px;padding:8px;width:max-content;font:12px system-ui">${shots.map((s) => `<figure style="margin:0"><img style="display:block;width:${Math.round(W * S)}px" src="data:image/png;base64,${s.data}"><figcaption style="color:#fff;padding:2px 0">${s.id}</figcaption></figure>`).join('')}</body>`;
const p2 = await browser.newPage(); await p2.setViewport({ width: Math.round((W * S + 8) * cols + 8), height: 400 });
await p2.setContent(html, { waitUntil: 'load' });
await p2.screenshot({ path: arg('out', '/tmp/sheet.png'), fullPage: true });
await browser.close();
console.log('wrote', arg('out', '/tmp/sheet.png'), shots.length, 'shots');
