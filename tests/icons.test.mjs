// The icon library: the code generators for every icon, then the /icons page in a real browser.
import path from 'node:path';
import fs from 'node:fs';
import vm from 'node:vm';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { transformSync } from 'esbuild';
import { compile } from 'svelte/compiler';
import { ICON_TARGETS, iconCode, parseNodes, spriteFile, comp } from '../src/engine/icon-export.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---- 1. generators, for every icon
globalThis.window = {};
vm.runInThisContext(fs.readFileSync(path.join(root, 'assets/icons-data.js'), 'utf8').replace('window.__ALIB_ICONS', 'globalThis.window.__ALIB_ICONS'));
const data = globalThis.window.__ALIB_ICONS;
ok(data.icons.length > 1900, `icon data has ${data.icons.length} icons (Lucide ${data.version})`);
const bad = { parse: [], react: [], native: [], svelte: [], wc: [], css: [] };
const warned = new Set();
for (const [name, markup] of data.icons) {
  const nodes = parseNodes(markup);
  if (!nodes.length || nodes.length !== (markup.match(/</g) || []).length) bad.parse.push(name);
  try { transformSync(iconCode('react', name, markup), { loader: 'jsx' }); } catch { bad.react.push(name); }
  try { transformSync(iconCode('react-native', name, markup), { loader: 'jsx' }); } catch { bad.native.push(name); }
  try { const r = compile(iconCode('svelte', name, markup), { generate: 'client', filename: `${comp(name)}.svelte` }); for (const w of r.warnings) warned.add(`${name}: ${w.code}`); } catch { bad.svelte.push(name); }
  try { new vm.Script(iconCode('web-component', name, markup)); } catch { bad.wc.push(name); }
  if (!/mask: url\("data:image\/svg\+xml,%3Csvg/.test(iconCode('css', name, markup))) bad.css.push(name);
}
for (const [k, v] of Object.entries(bad)) ok(!v.length, `every icon: ${k} output is valid${v.length ? ` (${v.length} bad, e.g. ${v.slice(0, 3).join(', ')})` : ''}`);
ok(!warned.size, `no Svelte warnings${warned.size ? `: ${[...warned].slice(0, 3).join('; ')}` : ''}`);
for (const t of ICON_TARGETS) ok(iconCode(t.id, 'shopping-cart', data.icons.find((i) => i[0] === 'shopping-cart')[1]).length > 100, `target ${t.id} produces code`);
const cart = data.icons.find((i) => i[0] === 'shopping-cart')[1];
ok(/<Circle /.test(iconCode('react-native', 'shopping-cart', cart)) && /import Svg, \{ Circle, Path \}/.test(iconCode('react-native', 'shopping-cart', cart)), 'React Native maps tags to react-native-svg components');
ok(/strokeWidth=\{strokeWidth\}/.test(iconCode('react', 'arrow-down', '<path d="M12 5v14"/>')), 'React uses camelCase props');
ok(comp('arrow-down') === 'ArrowDownIcon' && comp('3d-rotate') === 'Icon3dRotate', 'component names are valid identifiers');
ok(/<symbol id="a" /.test(spriteFile([{ name: 'a', markup: '<path d="M1 1"/>' }])), 'sprite holds a symbol per icon');
try { execFileSync('php', ['--version'], { stdio: 'ignore' }); const f = path.join(os.tmpdir(), 'ic.php'); fs.writeFileSync(f, iconCode('php', 'arrow-down', '<path d="M12 5v14"/>')); execFileSync('php', ['-l', f], { stdio: 'pipe' }); ok(true, 'PHP output lints'); } catch (e) { if (e.code !== 'ENOENT') ok(false, 'PHP output lints'); }

// ---- 2. the page
const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--allow-file-access-from-files'] });
const dl = fs.mkdtempSync(path.join(os.tmpdir(), 'icons-dl-'));
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
const errs = []; page.on('pageerror', (e) => errs.push(String(e.message))); page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
const cdp = await page.createCDPSession();
await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dl });
await page.goto('file://' + root + '/index.html#/icons', { waitUntil: 'load' });
await page.waitForSelector('.icons__tile', { timeout: 8000 });
const tiles = () => page.$$eval('.icons__tile', (t) => t.length);
const countText = () => page.$eval('.icons__count', (e) => e.textContent);
ok((await tiles()) === 240, `first page shows 240 tiles (${await tiles()})`);
ok(/2,046 icons/.test(await countText()), `count line: ${await countText()}`);
await page.type('#icon-search', 'cart'); await wait(450);
const names = await page.$$eval('.icons__tile', (t) => t.map((x) => x.dataset.name));
ok(names.length > 3 && names.includes('shopping-cart') && names.indexOf('shopping-cart') < names.indexOf('carton'), `search "cart" ranks cart icons first (${names.slice(0, 4).join(', ')}; ${names.length} found)`);
ok(/found/.test(await countText()), `count line while searching: ${await countText()}`);
ok(new URL(await page.url()).hash.includes('q=cart'), 'the search is kept in the address');
await page.$eval('#icon-search', (e) => { e.value = ''; e.dispatchEvent(new Event('input', { bubbles: true })); }); await wait(400);
await page.$$eval('.icons__cats .chip', (c) => c.find((x) => /Food and drink/.test(x.textContent)).click()); await wait(300);
const foodCount = await tiles();
ok(foodCount > 20 && foodCount < 200, `category filter works (${foodCount} food icons)`);
await page.$$eval('.icons__cats .chip', (c) => c[0].click()); await wait(300);
await page.evaluate(() => document.querySelector('.icons__more').scrollIntoView()); await wait(900);
ok((await tiles()) > 240, `scrolling loads more icons (${await tiles()})`);
await page.evaluate(() => window.scrollTo(0, 0)); await wait(200);
await page.click('.icons__tile[data-name="arrow-down"]'); await wait(400);
ok(await page.$eval('.icons__panel', (p) => p.classList.contains('is-open')), 'clicking an icon opens its details');
ok((await page.$eval('.icons__pname', (e) => e.textContent)) === 'arrow-down', 'details show the icon name');
ok(new URL(await page.url()).hash.includes('i=arrow-down'), 'the open icon is kept in the address');
const tabs = await page.$$eval('.icons__panel .code__tabs button', (b) => b.map((x) => x.textContent));
ok(tabs.length === 10 && tabs.includes('React Native') && tabs.includes('Leptos (Rust)'), `code tabs: ${tabs.join(', ')}`);
const code = () => page.$eval('.code__pre', (e) => e.textContent);
await page.$$eval('.icons__panel .code__tabs button', (b) => b.find((x) => x.textContent === 'React / Next.js').click()); await wait(200);
ok(/export function ArrowDownIcon/.test(await code()), 'React tab shows the component');
await page.$eval('#icon-size', (e) => { e.value = '40'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await wait(200);
ok(/size = 40/.test(await code()), 'the size slider changes the code');
ok((await page.$eval('.icons', (e) => e.style.getPropertyValue('--ic-size'))) === '40px', 'the size slider resizes the grid');
await page.$eval('#icon-stroke', (e) => { e.value = '1.5'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await wait(200);
ok(/strokeWidth = 1\.5/.test(await code()), 'the stroke slider changes the code');
await page.screenshot({ path: process.env.SHOT || path.join(os.tmpdir(), 'icons-desktop.png') });
await page.evaluate(() => [...document.querySelectorAll('.icons__panel .btn')].find((b) => /Add to basket/.test(b.textContent)).click()); await wait(200);
await page.$eval('#icon-search', (e) => { e.value = 'shopping-cart'; e.dispatchEvent(new Event('input', { bubbles: true })); }); await wait(400);
await page.click('.icons__tile[data-name="shopping-cart"]'); await wait(200);
await page.evaluate(() => [...document.querySelectorAll('.icons__panel .btn')].find((b) => /Add to basket/.test(b.textContent)).click()); await wait(200);
ok(await page.$eval('.icons__basket', (b) => !b.hidden) && /2 icons/.test(await page.$eval('.icons__bcount', (e) => e.textContent)), 'the basket counts two icons');
await page.select('.icons__fmt', 'react'); await wait(100);
await page.evaluate(() => [...document.querySelectorAll('.icons__basket .btn')].find((b) => /Download/.test(b.textContent)).click()); await wait(1200);
const zips = fs.readdirSync(dl).filter((f) => f.endsWith('.zip'));
ok(zips.length === 1, `the basket downloads a zip (${zips.join(', ') || 'none'})`);
if (zips.length) {
  const list = execFileSync('unzip', ['-l', path.join(dl, zips[0])]).toString();
  ok(/react\/ArrowDownIcon\.jsx/.test(list) && /react\/ShoppingCartIcon\.jsx/.test(list) && /sprite\.svg/.test(list) && /LICENSE\.txt/.test(list), 'the zip holds React components, a sprite and the license');
}
// phone
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
await page.goto('file://' + root + '/index.html#/icons?i=arrow-down', { waitUntil: 'load' }); await page.reload({ waitUntil: 'load' });
await page.waitForSelector('.icons__tile'); await wait(500);
const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
ok(over <= 0, `no horizontal scroll on a phone (${over}px)`);
ok(await page.$eval('.icons__panel', (p) => p.classList.contains('is-open')), 'a phone opens the details as a bottom sheet');
await page.screenshot({ path: process.env.SHOT2 || path.join(os.tmpdir(), 'icons-phone.png') });
console.log('page errors:', errs.length ? errs.join(' | ') : 'none');
await browser.close();
if (fails || errs.length) process.exit(1);
console.log('icons ok');
