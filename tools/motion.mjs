// Does a design really move?   node tools/motion.mjs --family barber      node tools/motion.mjs --layouts barber-hero-pole,gym-timetable-week
// --hidden: instead of screenshots, list animations that sit on elements the static CSS hides.
// Loads each design in Chrome with animation on, takes screenshots at 0.1 s, 2.6 s and 3.5 s and says whether it moves when it appears
// ("entry") and whether it keeps moving afterwards ("loop"). A design that does neither is flagged: it looks static to a visitor.
import puppeteer from 'puppeteer-core';
import * as E from '../src/engine/index.mjs';

const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : d; };
const fam = arg('family', ''), only = arg('layouts', '').split(',').filter(Boolean), key = arg('key', 'noir-dark');
const ids = only.length ? only : E.LAYOUTS.filter((l) => !fam || l.family === fam).map((l) => l.id);
if (!ids.length) { console.error('Nothing to test. Use --family <id> or --layouts <id,id>.'); process.exit(2); }

const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });
await page.setRequestInterception(true);
const GRAY = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#888"/></svg>';
page.on('request', (r) => { const u = r.url(); if (/^https?:/.test(u)) { /unsplash\.com|images\./.test(u) ? r.respond({ status: 200, contentType: 'image/svg+xml', body: GRAY }) : r.abort(); } else r.continue(); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = async () => Buffer.from(await page.screenshot({ type: 'png' }));

// A design's own motion can name an element that a more specific rule in its static CSS hides (display: none on :not(:first-child), say):
// the animation then never runs and the element is simply missing. --hidden looks for that in every rule of the layout's motion string.
const animated = (motion) => {
  const sels = new Set();
  for (const m of String(motion || '').matchAll(/([^{}]+)\{([^{}]*animation(?:-name)?\s*:[^{}]*)\}/g)) {
    for (let sel of m[1].split(',')) { sel = sel.trim(); if (!sel || /[@&]|::|:hover|:focus|:active|:checked|:has\(|\[open\]|\[hidden\]|popover|dialog/.test(sel)) continue; sels.add(sel); }
  }
  return [...sels];
};
const checkHidden = !!arg('hidden', '');
const rows = [];
for (const id of ids) {
  const b = E.build(id, { key, copy: E.defaultCopy(E.getLayout(id)), brand: 'Fade & Blade' });
  await page.setContent(E.previewDoc(b, { fontsHref: 'data:text/css,', script: false, motion: true }), { waitUntil: 'load' });
  if (checkHidden) {
    await sleep(60);
    const hidden = await page.evaluate((sels) => sels.filter((sel) => { try { return [...document.querySelectorAll(sel)].some((e) => getComputedStyle(e).display === 'none' && getComputedStyle(e).animationName !== 'none'); } catch { return false; } }), animated(E.getLayout(id).motion));
    rows.push({ id, entry: true, loop: false, hidden });
    continue;
  }
  await sleep(100); const a = await shot();
  await sleep(2500); const c = await shot();
  await sleep(900); const d = await shot();
  rows.push({ id, entry: !a.equals(c), loop: !c.equals(d) });
}
await browser.close();
if (checkHidden) {
  const bad = rows.filter((r) => r.hidden.length);
  console.log(`${rows.length} designs checked | animation on a hidden element: ${bad.length}`);
  for (const r of bad) console.log(`  ${r.id}: ${r.hidden.join(' | ')}`);
  process.exit(bad.length ? 1 : 0);
}
const strip = (id) => (fam ? id.replace(fam + '-', '') : id);
const none = rows.filter((r) => !r.entry && !r.loop), loops = rows.filter((r) => r.loop);
console.log(`${rows.length} designs | move when they appear: ${rows.filter((r) => r.entry).length} | keep moving (loop): ${loops.length} | no motion: ${none.length}`);
if (none.length) console.log('No motion:', none.map((r) => strip(r.id)).join(', '));
if (arg('verbose', '')) console.log('Loops:', loops.map((r) => strip(r.id)).join(', '));
process.exit(none.length ? 1 : 0);
