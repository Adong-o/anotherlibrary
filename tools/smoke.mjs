// Opens the built site from file:// in headless Chrome, visits routes and reports errors / overflow / screenshots.
//   node tools/smoke.mjs [--routes /,/library] [--widths 390,1280] [--shots dir] [--dark] [--root dir] [--http]
//   default opens <root>/index.html from file:// (hash routes); --http serves <root> on localhost and tests real URLs (path routes)
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { serve } from './serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const routes = arg('routes', '/,/library,/generator,/auth-kit,/docs,/credits,/contribute,/nope').split(',');
const widths = arg('widths', '390,1280').split(',').map(Number);
const shots = arg('shots', '');
const dark = process.argv.includes('--dark');
const siteRoot = path.resolve(arg('root', root));
const http = process.argv.includes('--http') ? await serve({ root: siteRoot }) : null;
if (shots) fs.mkdirSync(shots, { recursive: true });
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'] });
let bad = 0;
for (const w of widths) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 900, deviceScaleFactor: 1 });
  if (dark) await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  page.on('requestfailed', (r) => errs.push('request failed: ' + r.url().slice(-80)));
  for (const r of routes) {
    errs.length = 0;
    await page.goto(http ? http.url + (r === '/' ? '/' : r.replace(/\/?$/, '/')) : pathToFileURL(path.join(siteRoot, 'index.html')).href + '#' + r, { waitUntil: 'load' });
    if (!http) await page.reload({ waitUntil: 'load' });
    await new Promise((res) => setTimeout(res, 900));
    const info = await page.evaluate(() => ({
      title: document.title, h1: (document.querySelector('h1') || {}).textContent || '', overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      failed: !!document.querySelector('.page-error'), height: document.documentElement.scrollHeight, frames: document.querySelectorAll('iframe').length,
    }));
    const flag = errs.length || info.failed || info.overflow > 0;
    if (flag) bad++;
    console.log(`${flag ? 'FAIL' : 'ok  '} ${String(w).padStart(4)} ${r.padEnd(14)} h1="${info.h1.slice(0, 40)}" overflow=${info.overflow} height=${info.height} frames=${info.frames}${errs.length ? '\n     ' + errs.slice(0, 4).join('\n     ') : ''}`);
    if (shots) await page.screenshot({ path: path.join(shots, `${r.replace(/[^a-z0-9]+/gi, '_') || 'home'}-${w}${dark ? '-dark' : ''}.png`), fullPage: false });
  }
  await page.close();
}
await browser.close();
if (http) await http.close();
process.exit(bad ? 1 : 0);
