// A full-page screenshot of a generated kit site.   node tools/sitepreview.mjs --preset kit-barber --style noir --mode dark --width 1280 --out site.png [--seed 3] [--motion 0]
import puppeteer from 'puppeteer-core';
import * as E from '../src/engine/index.mjs';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const preset = E.getPreset(arg('preset', 'kit-barber'));
if (!preset) { console.error('Unknown preset.'); process.exit(2); }
let seed = +arg('seed', 1); const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const look = preset.look || {};
const spec = { name: arg('name', preset.brands[0]), kind: 'web', target: 'html', style: arg('style', look.style || 'plain'), mode: arg('mode', look.mode || 'light'), motion: arg('motion', '1') !== '0', copy: 'sample', industry: preset.industry,
  sections: E.resolveSections(preset, rnd), email: 'hello@example.org' };
const width = +arg('width', 1280), out = arg('out', 'site.png');
const html = E.siteDoc(spec, { fontsHref: 'data:text/css,' });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
await page.setRequestInterception(true);
const GRAY = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d8579"/><stop offset="1" stop-color="#5d574d"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>';
page.on('request', (r) => { const u = r.url(); if (/^https?:/.test(u)) { /unsplash\.com|images\./.test(u) ? r.respond({ status: 200, contentType: 'image/svg+xml', body: GRAY }) : r.abort(); } else r.continue(); });
await page.setContent(html, { waitUntil: 'load' });
// Scroll-driven reveals only show what has been scrolled to: make the viewport as tall as the page so every section counts as seen.
await new Promise((r) => setTimeout(r, 600));
await page.setViewport({ width, height: await page.evaluate(() => document.documentElement.scrollHeight), deviceScaleFactor: 1 });
await new Promise((r) => setTimeout(r, 2200));
const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight }));
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`${spec.sections.map((s) => s.layout.replace(preset.family + '-', '')).join(' > ')}\npage ${overflow.cw}x${overflow.h}${overflow.sw > overflow.cw ? '  HORIZONTAL OVERFLOW ' + overflow.sw : ''} -> ${out}`);
