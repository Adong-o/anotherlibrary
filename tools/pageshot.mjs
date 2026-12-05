// Full-page screenshot of one route (scrolls first so lazy previews load).  node tools/pageshot.mjs --root .tmp/x --route / --width 1280 --out file.png [--y 0,1400] [--dark]
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const root = path.resolve(arg('root', '.tmp/x')), route = arg('route', '/'), width = +arg('width', 1280), out = arg('out', 'shot.png');
const [y0, y1] = arg('y', '').split(',').map(Number);
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();

// Offline friendly: the sandbox cannot reach the photo CDN, so photo requests get a quiet placeholder instead of hanging until a timeout.
const PLACEHOLDER = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d8579"/><stop offset="1" stop-color="#4b463f"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>');
await page.setRequestInterception(true);
page.on('request', (r) => { const u = r.url(); if (/^https?:/.test(u) && !u.startsWith('file:')) { /unsplash\.com|images\./.test(u) ? r.respond({ status: 200, contentType: 'image/svg+xml', body: PLACEHOLDER }) : r.abort(); } else r.continue(); });
await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, 'index.html')).href + '#' + route, { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 500));
const h = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await new Promise((r) => setTimeout(r, 90)); }
await page.evaluate((v) => window.scrollTo(0, v || 0), Number.isFinite(y0) ? Math.max(0, y0 - 100) : 0);
await new Promise((r) => setTimeout(r, 900));
const total = await page.evaluate(() => document.documentElement.scrollHeight);
const clip = Number.isFinite(y0) ? { x: 0, y: y0, width, height: Math.min(total, y1 || total) - y0 } : undefined;
await page.screenshot(clip ? { path: out, clip, captureBeyondViewport: true } : { path: out, fullPage: true });
console.log('page height', total, '->', out);
await browser.close();
