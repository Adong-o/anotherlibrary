// Makes a built site findable and shareable. Run it on a built folder (npm run build:site does both steps):
//   node tools/seo.mjs <built-folder> [--og none|basic|all] [--audit] [--quiet]
//
// What it writes into the folder
//   <route>/index.html   a real page for every address (home, /library/, /library/<category>/, /c/<design>/, /docs/<topic>/ ...) with its own
//                        <title>, description, canonical link, Open Graph and Twitter tags, JSON-LD and a plain-HTML copy of the content for
//                        crawlers and for people without JavaScript. The app starts on top of it. No rewrite rules are needed on any host.
//   404.html             the not-found page (hosts serve it with a 404 status)
//   sitemap.xml, robots.txt, manifest.webmanifest, CNAME, .well-known/security.txt
//   assets/og/*.jpg      social cards: default + one per category with --og basic (default), plus one per design with --og all (needs Chrome).
//                        Existing cards are kept, so the slow run is needed once.
//
// --audit checks every page (one h1, title and description lengths, canonical, images that exist, JSON-LD that parses, links that resolve) and
// exits 1 when something is wrong. The address comes from site/config.mjs (npm run domain -- https://your-domain.com changes it).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
const dir = path.resolve(argv.find((a, i) => !a.startsWith('--') && !['--og'].includes(argv[i - 1])) || 'dist/site');
const ogMode = flag('og', 'basic');
const quiet = argv.includes('--quiet');
const only = typeof flag('only') === 'string' ? flag('only').split(',') : null; // --only id,id: build the design cards for these designs only
const say = (m) => { if (!quiet) console.log(m); };

if (!fs.existsSync(path.join(dir, 'index.html'))) { console.error(`[seo] ${dir}/index.html is missing. Build first: node tools/build.mjs --min --out ${path.relative(root, dir) || 'dist/site'}`); process.exit(2); }

const { SITE } = await import(pathToFileURL(path.join(root, 'site/config.mjs')).href);
const seo = await import(pathToFileURL(path.join(root, 'site/seo.mjs')).href);
const core = await import(pathToFileURL(path.join(root, 'src/api/core.mjs')).href);
const { TOPICS } = await import(pathToFileURL(path.join(root, 'site/data/docs.mjs')).href);

const origin = SITE.url.replace(/\/+$/, '');
const basePath = new URL(origin).pathname.replace(/\/?$/, '/'); // "/" on a domain of its own
const host = new URL(origin).hostname;
const info = core.info();
const fams = core.families();
const famById = new Map(fams.map((f) => [f.id, f]));
const nf = new Intl.NumberFormat('en-US');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = new Date().toISOString().slice(0, 10);
const write = (rel, data) => { const f = path.join(dir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
// Social cards are kept in the project (assets/og, committed) so they are drawn once; every build copies them into its output folder.
const ogCache = path.join(root, 'assets/og');
const ogFile = (name) => path.join(ogCache, `${name}.jpg`);
const hasOg = (name) => fs.existsSync(ogFile(name));
const depthBase = (route) => (route === '/' ? '' : '../'.repeat(route.replace(/^\/|\/$/g, '').split('/').length));

// ---------------------------------------------------------------- the pages ------------------------------------------------------------
const template = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');

const person = { '@type': 'Person', name: 'Adongo', url: SITE.links.portfolio.href, sameAs: [SITE.links.x.href, SITE.links.github.href] };
function jsonLd(route, meta) {
  const out = [];
  if (route === '/') {
    out.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: `${origin}/`, description: SITE.description, inLanguage: 'en', publisher: person,
      potentialAction: { '@type': 'SearchAction', target: `${origin}/library/?q={search_term_string}`, 'query-input': 'required name=search_term_string' } });
    out.push({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: SITE.name, applicationCategory: 'DeveloperApplication', operatingSystem: 'Any', url: `${origin}/`,
      description: SITE.description, license: 'https://opensource.org/license/mit', isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' }, author: person, codeRepository: SITE.repo });
  } else if (/^\/c\//.test(route)) {
    out.push({ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: meta.title.split(' · ')[0], description: meta.description, url: meta.canonical, license: 'https://opensource.org/license/mit',
      programmingLanguage: ['HTML', 'CSS', 'JavaScript', 'React', 'Svelte', 'PHP', 'Rust'], codeRepository: SITE.repo, author: person, isAccessibleForFree: true, image: meta.image });
  } else if (/^\/docs\//.test(route)) {
    out.push({ '@context': 'https://schema.org', '@type': 'TechArticle', headline: meta.title.split(' · ')[0], description: meta.description, url: meta.canonical, author: person, inLanguage: 'en' });
  }
  if (meta.breadcrumbs && meta.breadcrumbs.length > 1) {
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: meta.breadcrumbs.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: seo.absolute(b.path) })) });
  }
  return out;
}

// hrefs are relative to the page's <base>, which always points at the site root
const link = (route, text) => `<a href="${route === '/' ? './' : route.replace(/^\/|\/$/g, '') + '/'}">${esc(text)}</a>`;
const MAIN_NAV = [['/library', 'Library'], ['/generator', 'Website generator'], ['/icons', 'Icons'], ['/auth-kit', 'Auth kit'], ['/docs', 'Docs'], ['/credits', 'Credits'], ['/check', 'Design checker'], ['/contribute', 'Contribute']];

/** A plain HTML copy of the page for crawlers, link previews and people without JavaScript. The app replaces it when it starts. */
function staticBody(route, meta) {
  const nav = `<nav aria-label="Main">${[['/', 'Home'], ...MAIN_NAV].map(([p, t]) => link(p, t)).join(' · ')}</nav>`;
  const foot = `<footer><p>${esc(SITE.name)} is free and MIT licensed. Made by <a href="${SITE.links.portfolio.href}">Adongo</a>. <a href="${SITE.repo}">Source on GitHub</a>.</p></footer>`;
  let h1 = meta.title.split(' · ')[0], body = `<p>${esc(meta.description)}</p>`;
  if (route === '/') {
    h1 = `${SITE.name}: open source UI components, icons and a website generator`;
    body = `<p>${esc(SITE.description)}</p><p>${nf.format(info.counts.designs)} designs from ${info.counts.layouts} layouts in ${info.counts.styles} styles, light and dark. Copy code for HTML, React, Next.js, Svelte, PHP, Rust (Leptos) and Web Components.</p>`
      + `<h2>Categories</h2><ul>${fams.map((f) => `<li>${link(`/library/${f.id}`, f.name)}: ${esc(f.blurb)} (${f.count})</li>`).join('')}</ul>`
      + `<h2>From the terminal</h2><pre>npx ${SITE.npm} add hero-centered\nnpx ${SITE.npm} site --preset saas --out ./my-site</pre>`
      + `<p>Machine readable: <a href="llms.txt">llms.txt</a>, <a href="api/v1/index.json">API</a>, <a href="sitemap.xml">sitemap</a>.</p>`;
  } else if (route === '/library') {
    body += `<ul>${fams.map((f) => `<li>${link(`/library/${f.id}`, f.name)}: ${esc(f.blurb)} (${f.count})</li>`).join('')}</ul>`;
  } else if (/^\/library\//.test(route)) {
    const fam = famById.get(route.split('/')[2]);
    body += `<ul>${core.layouts({ family: fam.id, limit: 200 }).items.map((l) => `<li>${link(`/c/${l.id}`, l.name)}: ${esc(l.blurb)}</li>`).join('')}</ul>`;
  } else if (/^\/c\//.test(route)) {
    const l = core.layout(route.split('/')[2]), fam = famById.get(l.family);
    body = `<p>${esc(l.blurb)}</p><p>Category: ${link(`/library/${fam.id}`, fam.name)}. ${l.designs} designs: ${l.styles.length} styles, light and dark. Tags: ${esc(l.tags.join(', '))}.</p>`
      + `<p>Copy it as ${l.targets.join(', ')}. In a terminal: <code>npx ${SITE.npm} add ${l.id}</code>.</p>`
      + `<h2>Related designs</h2><ul>${l.related.slice(0, 8).map((id) => { const r = core.layout(id); return `<li>${link(`/c/${id}`, r.name)}</li>`; }).join('')}</ul>`;
  } else if (route === '/docs') {
    body += `<ul>${TOPICS.map((t) => `<li>${link(`/docs/${t.slug}`, t.title)}: ${esc(t.description)}</li>`).join('')}</ul>`;
  }
  return `<div class="seo-static" style="max-width:46rem;margin:0 auto;padding:1.5rem 1rem;font:16px/1.6 system-ui,sans-serif">${nav}<main><h1>${esc(h1)}</h1>${body}</main>${foot}</div>`;
}

function page(route, { notFound = false } = {}) {
  const meta = notFound ? { ...seo.routeMeta('/404-not-found'), canonical: origin + '/' } : seo.routeMeta(route);
  const slash = route === '/' ? '' : route.replace(/^\/|\/$/g, '');
  let image = meta.image;
  const m = /\/assets\/og\/(.+)\.jpg$/.exec(image);
  if (m && !hasOg(m[1])) { const fam = m[1].startsWith('c-') ? `f-${core.layout(m[1].slice(2)).family}` : null; image = seo.ogImage(fam && hasOg(fam) ? fam : 'default'); }
  meta.image = image;
  const base = notFound ? basePath : depthBase(route);
  const title = esc(meta.title), desc = esc(meta.description), canon = esc(meta.canonical);
  const alt = esc(`${meta.title.split(' · ')[0]} on ${SITE.name}`);
  const head = [
    `<base href="${base}">`,
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}">`,
    `<meta name="robots" content="${notFound ? 'noindex,follow' : meta.robots}">`,
    `<link rel="canonical" href="${canon}">`,
    `<link rel="manifest" href="manifest.webmanifest">`,
    ...(fs.existsSync(path.join(root, 'assets/apple-touch-icon.png')) ? [`<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">`] : []),
    `<link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt">`,
    `<meta property="og:site_name" content="${esc(SITE.name)}">`, `<meta property="og:type" content="${meta.type}">`, `<meta property="og:locale" content="${SITE.locale}">`,
    `<meta property="og:title" content="${title}">`, `<meta property="og:description" content="${desc}">`, `<meta property="og:url" content="${canon}">`,
    `<meta property="og:image" content="${esc(image)}">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`, `<meta property="og:image:alt" content="${alt}">`,
    `<meta name="twitter:card" content="summary_large_image">`, `<meta name="twitter:site" content="${SITE.xHandle}">`, `<meta name="twitter:creator" content="${SITE.xHandle}">`,
    `<meta name="twitter:title" content="${title}">`, `<meta name="twitter:description" content="${desc}">`, `<meta name="twitter:image" content="${esc(image)}">`,
    ...(notFound ? [] : jsonLd(route, meta).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`)),
  ].join('\n  ');
  let html = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace(/(<meta charset="utf-8">)/, `$1\n  ${head}`)
    .replace('<div id="app"></div>', `<div id="app">${staticBody(notFound ? '/' : route, notFound ? { title: 'Page not found', description: 'This page does not exist. Try the library or the home page.' } : meta)}</div>`);
  if (notFound) html = html.replace(/<h1>[\s\S]*?<\/h1>/, '<h1>Page not found</h1>');
  return { html, rel: notFound ? '404.html' : slash ? `${slash}/index.html` : 'index.html', meta, slash };
}

// social cards first: the pages point at the cards that exist
if (ogMode !== 'none') {
  try { const n = await cards(); if (n) say(`[seo] social cards written: ${n}`); syncAssets(); }
  catch (e) { console.warn(`[seo] social cards skipped (${String(e.message).split('\n')[0]}). Set CHROME to a Chrome or Chromium binary and run again; the site works without them.`); }
}

const routes = seo.allRoutes();
let pages = 0;
for (const r of routes) { const p = page(r.path); write(p.rel, p.html); pages++; }
{ const p = page('/404', { notFound: true }); write(p.rel, p.html); }
say(`[seo] ${pages} pages + 404.html in ${path.relative(root, dir) || '.'}`);

// ---------------------------------------------------------------- sitemap, robots, manifest, ... ---------------------------------------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((r) => `  <url><loc>${esc(seo.absolute(r.path))}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq || 'monthly'}</changefreq><priority>${(r.priority ?? 0.5).toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`;
write('sitemap.xml', sitemap);
write('robots.txt', `# ${SITE.name}: everything is public and free to read, index and learn from.\nUser-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n# Plain-text map for AI assistants: ${origin}/llms.txt\n`);
write('manifest.webmanifest', JSON.stringify({ name: SITE.name, short_name: SITE.name, description: SITE.tagline, start_url: './', scope: './', display: 'browser', background_color: '#faf7f2', theme_color: '#faf7f2',
  icons: [{ src: 'assets/favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }, ...(fs.existsSync(path.join(dir, 'assets/icon-512.png')) ? [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' }] : [])] }, null, 2) + '\n');
if (!/\.example$|^localhost$/.test(host)) write('CNAME', `${host}\n`); // GitHub Pages reads this; other hosts ignore it
const expires = new Date(Date.now() + 365 * 864e5).toISOString().replace(/\.\d+Z$/, '.000Z');
write('.well-known/security.txt', `Contact: ${SITE.links.email.href}\nExpires: ${expires}\nPreferred-Languages: en\nCanonical: ${origin}/.well-known/security.txt\n`);
say('[seo] sitemap.xml, robots.txt, manifest.webmanifest, CNAME, security.txt');

// ---------------------------------------------------------------- social cards ---------------------------------------------------------
/** Copy what is in the project's assets (social cards, app icons) into the output folder when it is not there already. */
function syncAssets() {
  const same = (a, b) => { try { return fs.realpathSync(a) === fs.realpathSync(b); } catch { return false; } };
  const copyMissing = (src, dst) => {
    if (!fs.existsSync(src) || same(src, dst)) return;
    fs.mkdirSync(dst, { recursive: true });
    for (const e of fs.readdirSync(src, { withFileTypes: true })) {
      const from = path.join(src, e.name), to = path.join(dst, e.name);
      if (e.isDirectory()) copyMissing(from, to); else if (!fs.existsSync(to) || fs.statSync(to).size !== fs.statSync(from).size) fs.copyFileSync(from, to);
    }
  };
  copyMissing(ogCache, path.join(dir, 'assets/og'));
  for (const f of ['apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) if (fs.existsSync(path.join(root, 'assets', f)) && !fs.existsSync(path.join(dir, 'assets', f))) fs.copyFileSync(path.join(root, 'assets', f), path.join(dir, 'assets', f));
}

async function cards() {
  const wanted = [];
  const add = (name, make) => { if (!hasOg(name)) wanted.push({ name, make }); };
  const mosaic = (seed) => Array.from({ length: 9 }, (_, i) => { const v = (seed * 7 + i * 13) % 5; return `<i class="t t${v}"></i>`; }).join('');
  const card = ({ eyebrow, title, line, big, bigLabel, foot, seed }) => `<!doctype html><meta charset=utf-8><link rel=stylesheet href="file://${path.join(dir, 'assets/fonts/fonts.css')}"><style>
    *{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#faf7f2;color:#16120e;font-family:"Geist",system-ui,sans-serif;display:grid;grid-template-columns:1fr 360px;gap:48px;padding:64px 72px;overflow:hidden}
    .l{display:flex;flex-direction:column;justify-content:space-between;min-width:0}.e{font:500 22px "Geist Mono",monospace;letter-spacing:.09em;text-transform:uppercase;color:#b82e05}
    h1{margin:18px 0 0;font:650 ${title.length > 34 ? 66 : 82}px/.98 "Bricolage Grotesque",sans-serif;letter-spacing:-.045em;text-wrap:balance}
    p{margin:22px 0 0;font-size:28px;line-height:1.4;color:#4a4339;max-width:30ch}.f{display:flex;align-items:center;gap:14px;font:500 24px "Geist Mono",monospace;color:#766d5e}
    .dot{width:16px;height:16px;border-radius:50%;background:#d63a0a}.r{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-content:start;padding-top:8px}
    .t{display:block;aspect-ratio:1;border-radius:18px;border:2px solid #16120e;background:#fff;position:relative}.t0{background:#d63a0a}.t1{background:#16120e}.t2{background:#eae4d8}.t3{background:#fff}.t4{background:repeating-linear-gradient(135deg,#faf7f2 0 8px,#eae4d8 8px 10px)}
    .big{position:absolute;right:72px;bottom:56px;text-align:right;font:650 64px "Bricolage Grotesque",sans-serif;letter-spacing:-.04em}.big small{display:block;font:500 20px "Geist Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#766d5e}
  </style><div class=l><div><div class=e>${esc(eyebrow)}</div><h1>${esc(title)}</h1>${line ? `<p>${esc(line)}</p>` : ''}</div><div class=f><span class=dot></span>${esc(foot)}</div></div><div class=r>${mosaic(seed)}</div>${big ? `<div class=big>${esc(big)}<small>${esc(bigLabel)}</small></div>` : ''}`;
  add('default', () => card({ eyebrow: 'Open source · MIT', title: 'Components, icons and a website generator', line: 'Responsive designs you copy as HTML, React, Svelte, PHP and more.', foot: host, seed: 3 }));
  fams.forEach((f, i) => add(`f-${f.id}`, () => card({ eyebrow: `${SITE.name} · category`, title: f.name, line: f.blurb, big: `${f.count}`, bigLabel: 'layouts', foot: `${host}/library/${f.id}`, seed: i + 1 })));
  if (!wanted.length && ogMode !== 'all' && fs.existsSync(path.join(root, 'assets/icon-512.png'))) return 0;
  const puppeteer = (await import('puppeteer-core')).default;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files'] });
  const pg = await browser.newPage();
  await pg.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  const tmp = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TMPDIR || '/tmp'), 'al-og-'));
  fs.mkdirSync(ogCache, { recursive: true });
  let n = 0;
  const shoot = async (name, html, quality = 80) => {
    const f = path.join(tmp, 'card.html'); fs.writeFileSync(f, html);
    await pg.goto('file://' + f, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    fs.writeFileSync(ogFile(name), await pg.screenshot({ type: 'jpeg', quality }));
    n++;
  };
  for (const w of wanted) await shoot(w.name, w.make());
  if (ogMode === 'all') {
    const { LAYOUTS, build, previewDoc } = await import(pathToFileURL(path.join(root, 'src/engine/index.mjs')).href);
    const fontsHref = 'file://' + path.join(dir, 'assets/fonts/fonts.css');
    for (const l of LAYOUTS) {
      if (only ? !only.includes(l.id) : hasOg(`c-${l.id}`)) continue;
      const b = build(l.id, { key: 'plain-light', copy: 'lorem' });
      const inner = path.join(tmp, 'design.html');
      fs.writeFileSync(inner, previewDoc(b, { fontsHref }));
      const fam = famById.get(l.family);
      // short designs (a navigation bar) get a window that fits them; tall ones show their top 430px. The group is centered.
      await pg.setViewport({ width: 1080, height: 430, deviceScaleFactor: 1 });
      await pg.goto('file://' + inner, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      const wh = Math.min(430, Math.max(150, await pg.evaluate(() => Math.ceil(Math.max(0, ...[...document.body.children].filter((e) => !/^(SCRIPT|STYLE|LINK)$/.test(e.tagName)).map((e) => e.getBoundingClientRect().bottom + scrollY))))));
      const top = Math.round((630 - (wh + 120)) / 2);
      const outer = `<!doctype html><meta charset=utf-8><link rel=stylesheet href="${fontsHref}"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#faf7f2;font-family:"Geist",sans-serif;overflow:hidden}
        .w{position:absolute;left:60px;top:${top}px;width:1080px;height:${wh}px;border-radius:18px;border:2px solid #16120e;overflow:hidden;background:#fff;box-shadow:10px 10px 0 #16120e}iframe{border:0;width:1080px;height:${wh}px;display:block}
        .b{position:absolute;left:60px;right:60px;top:${top + wh + 34}px;display:flex;justify-content:space-between;align-items:flex-end;gap:32px}.n{font:650 44px/1.05 "Bricolage Grotesque",sans-serif;letter-spacing:-.035em;max-width:760px}.n small{display:block;margin-top:8px;font:500 20px "Geist Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#b82e05}
        .u{font:500 21px "Geist Mono",monospace;color:#766d5e;text-align:right;white-space:nowrap}</style><div class=w><iframe src="file://${inner}"></iframe></div>
        <div class=b><div class=n><small>${esc(fam.name)}</small>${esc(l.name)}</div><div class=u>${esc(host)}<br>${l.id.length > 30 ? '' : `/c/${esc(l.id)}`}</div></div>`;
      await pg.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
      const f = path.join(tmp, 'card.html'); fs.writeFileSync(f, outer);
      await pg.goto('file://' + f, { waitUntil: 'load' });
      await pg.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 120));
      fs.writeFileSync(ogFile(`c-${l.id}`), await pg.screenshot({ type: 'jpeg', quality: 62 }));
      if (++n % 50 === 0) say(`[seo] social cards: ${n}`);
    }
  }
  // app icons for phones and the web manifest
  if (!fs.existsSync(path.join(root, 'assets/icon-512.png')) && fs.existsSync(path.join(root, 'assets/favicon.svg'))) {
    for (const size of [180, 192, 512]) {
      await pg.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
      await pg.setContent(`<body style="margin:0;background:#faf7f2;display:grid;place-items:center;height:100vh"><img src="data:image/svg+xml;base64,${fs.readFileSync(path.join(root, 'assets/favicon.svg')).toString('base64')}" style="width:62%;height:62%">`);
      fs.writeFileSync(path.join(root, size === 180 ? 'assets/apple-touch-icon.png' : `assets/icon-${size}.png`), await pg.screenshot({ type: 'png' }));
    }
  }
  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  return n;
}
// ---------------------------------------------------------------- audit ----------------------------------------------------------------
function audit() {
  const bad = [];
  const files = [...routes.map((r) => (r.path === '/' ? 'index.html' : `${r.path.replace(/^\//, '')}/index.html`)), '404.html'];
  const titles = new Map();
  for (const rel of files) {
    const f = path.join(dir, rel);
    if (!fs.existsSync(f)) { bad.push(`${rel}: missing`); continue; }
    const html = fs.readFileSync(f, 'utf8');
    const one = (re) => (re.exec(html) || [])[1];
    const title = one(/<title>([^<]*)<\/title>/), desc = one(/<meta name="description" content="([^"]*)"/), canon = one(/<link rel="canonical" href="([^"]*)"/), img = one(/<meta property="og:image" content="([^"]*)"/);
    if (!title) bad.push(`${rel}: no <title>`); else { if (title.length > 70) bad.push(`${rel}: title is ${title.length} characters (keep it under 70)`); if (rel !== '404.html' && titles.has(title)) bad.push(`${rel}: same title as ${titles.get(title)}`); titles.set(title, rel); }
    if (rel !== '404.html' && (!desc || desc.length < 50 || desc.length > 170)) bad.push(`${rel}: description is ${desc ? desc.length : 0} characters (aim for 70 to 160)`);
    if (!canon || !canon.startsWith(origin)) bad.push(`${rel}: canonical link missing or not on ${origin}`);
    if ((html.match(/<h1[ >]/g) || []).length !== 1) bad.push(`${rel}: needs exactly one <h1>`);
    if (img && img.startsWith(origin) && !fs.existsSync(path.join(dir, img.slice(origin.length)))) bad.push(`${rel}: og:image ${img} does not exist in the folder`);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { bad.push(`${rel}: JSON-LD does not parse`); } }
    for (const m of html.matchAll(/<a href="([^"#:]+)"/g)) {
      const t = path.join(dir, m[1].split('?')[0]);
      if (!fs.existsSync(t) && !fs.existsSync(path.join(t, 'index.html'))) bad.push(`${rel}: link ${m[1]} goes nowhere`);
    }
  }
  return { bad, count: files.length };
}
if (argv.includes('--audit')) {
  const { bad, count } = audit();
  if (bad.length) { console.error(`[seo] audit: ${bad.length} problem${bad.length === 1 ? '' : 's'} in ${count} pages\n  ${bad.slice(0, 40).join('\n  ')}`); process.exit(1); }
  say(`[seo] audit: ${count} pages ok`);
}
