// Open routes at given widths; report console errors, horizontal overflow and page height; optionally save screenshots.
//   node tools/probe-routes.mjs --routes /,/docs,/credits --widths 390,1280 [--shots .tmp/r]
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const routes = arg('routes', '/').split(','), widths = arg('widths', '390,1280').split(',').map(Number), shots = arg('shots', '');
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let bad = 0;
for (const w of widths) for (const r of routes) {
  const page = await browser.newPage(); const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 160)); });
  page.on('pageerror', (e) => errs.push(String(e).slice(0, 200)));
  await page.setViewport({ width: w, height: 900 });
  await page.goto(pathToFileURL(path.resolve('index.html')).href + '#' + r, { waitUntil: 'load' });
  await wait(1100);
  const info = await page.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, h: document.documentElement.scrollHeight, failed: !!document.querySelector('.page-error') }));
  if (shots) { const h = info.h; for (let y = 0; y < h; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await wait(60); } await page.evaluate(() => window.scrollTo(0, 0)); await wait(700); await page.screenshot({ path: `${shots}-${r.replace(/[^a-z0-9]+/gi, '_')}-${w}.png`, fullPage: true }); }
  const ok = !errs.length && info.over <= 0 && !info.failed;
  if (!ok) bad++;
  console.log(`${ok ? 'ok ' : 'BAD'} ${String(w).padStart(4)} ${r.padEnd(28)} h=${info.h} overflow=${info.over}${info.failed ? ' PAGE-ERROR' : ''}${errs.length ? ' ' + errs.join(' | ') : ''}`);
  await page.close();
}
await browser.close();
process.exit(bad ? 1 : 0);
