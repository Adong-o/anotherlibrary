// The one place to change or check the address the site lives at.
//   npm run domain                           show the address and what is set up
//   npm run domain -- library.adongo.me      use this address everywhere (a bare host name or a full https:// address)
//   npm run domain -- --check                look at the live site: DNS, HTTPS, pages, sitemap, API, CORS, social cards, npm
//
// Changing the address edits site/config.mjs (every canonical link, the sitemap, llms.txt, OpenAPI, the CLI and the SDK read it from there),
// package.json and the places the old address was written in the docs. Then run:  npm run build:site
import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const config = path.join(root, 'site/config.mjs');
const current = () => /url: '([^']*)'/.exec(fs.readFileSync(config, 'utf8'))[1].replace(/\/+$/, '');
const green = (s) => (process.stdout.isTTY ? `\x1b[32m${s}\x1b[0m` : s), red = (s) => (process.stdout.isTTY ? `\x1b[31m${s}\x1b[0m` : s);
const ok = (m) => console.log(`  ${green('ok  ')}  ${m}`);
const no = (m, fix) => { console.log(`  ${red('FAIL')}  ${m}${fix ? `\n        ${fix}` : ''}`); failures++; };
let failures = 0;

const positional = args.find((a) => !a.startsWith('--'));
if (positional) {
  let next = positional.trim();
  if (!/^https?:\/\//i.test(next)) next = `https://${next}`;
  let u;
  try { u = new URL(next); } catch { console.error(`"${positional}" is not an address. Example: npm run domain -- library.adongo.me`); process.exit(2); }
  if (!/^[a-z0-9.-]+$/i.test(u.hostname) || !u.hostname.includes('.') && u.hostname !== 'localhost') { console.error(`"${u.hostname}" does not look like a domain name.`); process.exit(2); }
  const to = `${u.origin}${u.pathname.replace(/\/+$/, '')}`, from = current();
  if (to === from) console.log(`The address is already ${to}.`);
  else {
    const files = ['site/config.mjs', 'package.json', 'README.md', 'docs/API.md', 'docs/DEPLOY.md', 'site/data/docs.mjs', 'deploy/nginx.conf', 'deploy/Caddyfile', 'deploy/vercel.json', 'deploy/netlify.toml'];
    const hostFrom = new URL(from).hostname, hostTo = u.hostname;
    let changed = 0;
    for (const f of files) {
      const p = path.join(root, f);
      if (!fs.existsSync(p)) continue;
      const s = fs.readFileSync(p, 'utf8');
      const t = s.split(from).join(to).split(hostFrom).join(hostTo);
      if (t !== s) { fs.writeFileSync(p, t); changed++; }
    }
    console.log(`Address changed: ${from}  ->  ${to}   (${changed} file${changed === 1 ? '' : 's'} updated)\n`);
  }
  console.log(`Next:\n  1. npm run build:site            writes the site into dist/site with this address in every link\n  2. upload dist/site (or let your host run that command, see docs/DEPLOY.md)\n  3. point ${new URL(to).hostname} at your host: a CNAME record in your DNS settings (docs/DEPLOY.md, step 2)\n  4. npm run domain -- --check     confirm it all works`);
  process.exit(0);
}

const site = process.env.ANOTHERLIBRARY_URL ? process.env.ANOTHERLIBRARY_URL.replace(/\/+$/, '') : current();
console.log(`Address: ${site}\nRepository: ${/repo: '([^']*)'/.exec(fs.readFileSync(config, 'utf8'))[1]}\n`);
if (!args.includes('--check')) {
  const built = fs.existsSync(path.join(root, 'dist/site/sitemap.xml'));
  console.log(`dist/site (the folder to upload): ${built ? 'built' : 'not built yet, run: npm run build:site'}\nTo check the live site: npm run domain -- --check`);
  process.exit(0);
}

// ---------------------------------------------------------------------------- the live check ------------------------------------------------
const host = new URL(site).hostname;
console.log('DNS');
try {
  let target = '';
  try { target = (await dns.resolveCname(host)).join(', '); } catch { /* an apex domain or an A record has no CNAME */ }
  const a = await dns.resolve4(host).catch(() => []);
  if (target || a.length) ok(`${host} ${target ? `is a CNAME for ${target}` : `points at ${a.join(', ')}`}`);
  else no(`${host} does not resolve yet`, `Add a CNAME record named "${host.split('.')[0]}" pointing at your host (for Cloudflare Pages: <project>.pages.dev). It can take a few minutes. See docs/DEPLOY.md, step 2.`);
} catch (e) { no(`DNS lookup failed: ${e.message}`); }

const get = async (p, init = {}) => {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 10000);
  try { const r = await fetch(site + p, { redirect: 'follow', ...init, signal: ctl.signal }); return { r, text: init.method === 'HEAD' ? '' : await r.text() }; } finally { clearTimeout(t); }
};
console.log('\nWebsite');
try {
  const home = await get('/');
  home.r.ok ? ok('home page opens over HTTPS') : no(`home page answers ${home.r.status}`);
  if (home.r.url.startsWith('http://')) no('the site is not served over HTTPS', 'Turn on HTTPS / "Always use HTTPS" at your host.');
  const canon = /<link rel="canonical" href="([^"]*)"/.exec(home.text);
  canon && canon[1].replace(/\/$/, '') === site ? ok(`canonical link is ${canon[1]}`) : no(`canonical link is ${canon ? canon[1] : 'missing'}, expected ${site}/`, 'Run npm run build:site after setting the address, and upload again.');
  const design = await get('/c/hero-centered/');
  design.r.ok && /<h1>/.test(design.text) ? ok('a design page opens directly and has its own content (/c/hero-centered/)') : no(`/c/hero-centered/ answers ${design.r.status}`, 'Upload the whole dist/site folder: every address has its own folder with an index.html.');
  const gone = await get('/c/this-page-does-not-exist/');
  gone.r.status === 404 ? ok('unknown pages answer 404') : console.log(`  note  unknown pages answer ${gone.r.status} (404 is better for search engines; the 404.html file in dist/site does that on most hosts)`);
  const sm = await get('/sitemap.xml');
  sm.r.ok && sm.text.includes(site) ? ok(`sitemap.xml lists ${(sm.text.match(/<loc>/g) || []).length} pages`) : no('sitemap.xml is missing or lists another address');
  const rb = await get('/robots.txt');
  rb.r.ok && rb.text.includes('Sitemap:') ? ok('robots.txt points at the sitemap') : no('robots.txt is missing');
  const og = /property="og:image" content="([^"]*)"/.exec(home.text);
  if (og) { const img = await get(og[1].replace(site, ''), { method: 'HEAD' }); img.r.ok && /image\//.test(img.r.headers.get('content-type') || '') ? ok('social card image loads') : no(`social card ${og[1]} answers ${img.r.status}`, 'Run: node tools/seo.mjs dist/site --og basic'); }
  const llm = await get('/llms.txt');
  llm.r.ok ? ok('llms.txt (for AI assistants)') : no('llms.txt is missing');
} catch (e) { no(`${site} did not answer (${e.name === 'AbortError' ? 'timed out' : e.message})`, 'Not deployed yet, or DNS has not caught up. docs/DEPLOY.md walks through it.'); }

console.log('\nAPI and CLI');
try {
  const idx = await get('/api/v1/index.json');
  const body = idx.r.ok ? JSON.parse(idx.text) : null;
  body ? ok(`api/v1/index.json: version ${body.version}, ${body.counts.designs} designs`) : no('api/v1/index.json is missing', 'Upload the api/ folder from dist/site.');
  idx.r.headers.get('access-control-allow-origin') === '*' ? ok('CORS is open on the API files (other websites can read them)') : no('no Access-Control-Allow-Origin header on /api/', 'Upload the _headers file (Cloudflare Pages, Netlify) or use the config in deploy/ for your host.');
  const live = await get('/api/v1/layouts?limit=1');
  live.r.ok && /"items"/.test(live.text) ? ok('the live HTTP API answers (search, code, zips)') : console.log('  note  the live HTTP API is not running here. That is fine: the website, the CLI and npm all work without it; the static JSON in /api/v1/*.json is there.\n        Turn it on with the function in functions/ (docs/DEPLOY.md, step 4).');
} catch (e) { no(`API check failed: ${e.message}`); }

console.log('\nnpm');
try {
  const name = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).name;
  const r = await fetch(`https://registry.npmjs.org/${name}`, { signal: AbortSignal.timeout(10000) });
  if (r.ok) { const j = await r.json(); ok(`${name} is on npm, latest ${j['dist-tags'].latest}`); } else if (r.status === 404) no(`${name} is not published on npm yet`, 'npm login, then npm publish (docs/DEPLOY.md, step 5).');
  else no(`npm registry answered ${r.status}`);
} catch (e) { no(`could not reach npm: ${e.message}`); }

console.log(`\n${failures ? `${failures} thing${failures === 1 ? '' : 's'} to fix. The lines above say how.` : 'Everything checks out.'}`);
void pathToFileURL;
process.exitCode = failures ? 1 : 0;
