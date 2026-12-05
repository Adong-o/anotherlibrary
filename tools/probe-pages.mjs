// Opens exported static projects (html, wc, and built react/svelte/next dist) in headless Chrome: checks console errors and horizontal overflow, saves screenshots.
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const base = path.resolve('.tmp/export2'), out = process.argv[2];
const targets = [['html-both/test-site/index.html', 'html'], ['wc-both/test-site/index.html', 'wc'], ['react-both/test-site/dist/index.html', 'react'], ['svelte-both/test-site/dist/index.html', 'svelte']];
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files'] });
for (const [rel, name] of targets) {
  const page = await browser.newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errs.push('console: ' + m.text()); });
  for (const w of [390, 1280]) {
    await page.setViewport({ width: w, height: 900 });
    await page.goto((rel.includes('dist') ? 'http://127.0.0.1:8123/' + rel.replace('index.html','') : pathToFileURL(path.join(base, rel)).href), { waitUntil: 'load' }).catch(() => {});
    await new Promise((r) => setTimeout(r, 700));
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, h: document.documentElement.scrollHeight, secs: document.querySelectorAll('section,header,footer,nav,main').length, dark: document.documentElement.getAttribute('data-theme') }));
    console.log(`${name.padEnd(7)} ${String(w).padStart(4)}  overflow=${m.sw - m.cw}  height=${m.h}  landmarks=${m.secs}  errors=${errs.length ? errs.join(' | ').slice(0, 200) : 'none'}`);
    if (out && w === 1280) await page.screenshot({ path: path.join(out, `export-${name}.png`) });
  }
  await page.close();
}
await browser.close();
