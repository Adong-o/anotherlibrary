#!/usr/bin/env node
// Writes the static API, llms.txt and the fetch handler bundle.
//
//   node tools/build-api.mjs [--out <dir>] [--no-prompts] [--no-bundles]
//
//   <out>/api/v1/index.json, layouts.json, layouts/{id}.json, families.json, groups.json, styles.json, colorways.json, targets.json, presets.json
//   <out>/api/v1/prompts/{id}.md and {id}.short.md   the AI prompts for the default look (HTML, plain, light)
//   <out>/api/v1/openapi.json
//   <out>/llms.txt, <out>/llms-full.txt, <out>/_headers (CORS for Netlify and Cloudflare Pages)
//   <root>/api/handler.js                            src/api/worker.mjs bundled for Workers, Deno, Bun and Vercel
//   <root>/assets/sdk.js                             sdk/browser.mjs bundled for the browser (global `anotherlibrary`)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as core from '../src/api/core.mjs';
import { ROUTES } from '../src/api/routes.mjs';
import { openapi } from '../src/api/openapi.mjs';
import { SITE } from '../site/config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d; };
const out = path.resolve(arg('out', root));
const api = path.join(out, 'api', 'v1');

let files = 0, bytes = 0;
const write = (file, text) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  files++; bytes += Buffer.byteLength(text);
};
const json = (rel, obj, pretty = true) => write(path.join(api, rel), `${JSON.stringify(obj, null, pretty ? 2 : 0)}\n`);

fs.rmSync(api, { recursive: true, force: true });

// ---- JSON ---------------------------------------------------------------------------------------------------------------------------
const STATIC = [
  { path: 'index.json', summary: 'This file: counts, version and every static file' },
  { path: 'layouts.json', summary: 'Every design: id, name, category, blurb, tags, animated, phone' },
  { path: 'layouts/{id}.json', summary: 'One design with its styles, modes, targets and links' },
  { path: 'families.json', summary: 'Categories' }, { path: 'groups.json', summary: 'Category groups' }, { path: 'styles.json', summary: 'Styles with fonts and palettes' },
  { path: 'colorways.json', summary: 'Curated colorways' }, { path: 'targets.json', summary: 'Languages and frameworks' }, { path: 'presets.json', summary: 'Site presets per industry' },
  { path: 'prompts/{id}.md', summary: 'Exact AI prompt for the default look (HTML, plain, light)' },
  { path: 'prompts/{id}.short.md', summary: 'Short AI prompt for the default look' },
  { path: 'openapi.json', summary: 'OpenAPI 3.1 description of the HTTP API' },
];
const all = core.allLayouts();
json('index.json', { ...core.info(), static: true, endpoints: STATIC });
json('layouts.json', { total: all.length, items: all }, false);
for (const it of all) json(`layouts/${it.id}.json`, core.layout(it.id, { static: true }));
json('families.json', core.families());
json('groups.json', core.groups());
json('styles.json', core.styles());
json('colorways.json', core.colorways());
json('targets.json', core.targets());
json('presets.json', core.presets());
json('openapi.json', openapi({ server: '/api/v1' }));
const jsonBytes = bytes;

let promptBytes = 0;
if (!argv.includes('--no-prompts')) {
  for (const it of all) {
    const exact = core.prompt(it.id), short = core.prompt(it.id, { level: 'short' });
    write(path.join(api, 'prompts', `${it.id}.md`), exact);
    write(path.join(api, 'prompts', `${it.id}.short.md`), short);
    promptBytes += Buffer.byteLength(exact) + Buffer.byteLength(short);
  }
}

// ---- llms.txt ------------------------------------------------------------------------------------------------------------------------
const siteUrl = /\.example$/.test(SITE.url) ? '' : `${SITE.url.replace(/\/+$/, '')}/`;
const A = `${siteUrl}api/v1/`;
const info = core.info(), fams = core.families();
const nf = new Intl.NumberFormat('en-US');
const head = [
  `# ${SITE.name}`, '',
  `> ${nf.format(info.counts.designs)} responsive UI designs (${info.counts.layouts} layouts in ${info.counts.styles} styles, light and dark) with copyable code for HTML, React, Next.js, Svelte, PHP, Rust (Leptos) and Web Components, an AI prompt for every design, and a website generator. Open source, MIT.`, '',
  `Each design has a stable id such as \`hero-centered\`. Ask for its code in any language, or for the prompt that tells an AI assistant how to rebuild it exactly.`, '',
  '## How to use it from an AI assistant', '',
  `- Find a design: [${A}layouts.json](${A}layouts.json) lists every design with its id, name, category, description and tags. The HTTP API adds search: \`GET /api/v1/layouts?q=pricing&family=pricing&limit=20\`.`,
  `- Rebuild a design exactly: fetch \`${A}prompts/{id}.md\` (every value, for a faithful rebuild) or \`${A}prompts/{id}.short.md\` (the brief). With the HTTP API the prompt follows your choices: \`GET /api/v1/layouts/{id}/prompt?level=exact&target=react&style=aurora&mode=dark\`.`,
  `- Get the code: \`GET /api/v1/layouts/{id}/code?target=react&style=aurora&mode=dark\` (HTTP API, JavaScript SDK or CLI). Targets: html, react, nextjs, svelte, php, rust, wc.`,
  `- Build a whole site: \`POST /api/v1/sites\` with \`{ "name": "Lumen", "target": "react", "sections": [{ "layout": "hero-centered" }] }\` returns a zip with the project and a prompt for the whole page.`,
  '- Every design is responsive from 320px up, keyboard accessible, and uses CSS variables for color, type and shape, so the look can change without touching the markup.', '',
  '## Reference', '',
  `- [Styles](${A}styles.json), [colorways](${A}colorways.json), [targets](${A}targets.json), [categories](${A}families.json), [site presets](${A}presets.json)`,
  `- [OpenAPI description](${A}openapi.json)`, '',
  '## Documentation', '',
  `- [HTTP API and static JSON](${siteUrl}docs/api/)`, `- [JavaScript SDK and CLI](${siteUrl}docs/sdk/)`, `- [Credits and declaration](${siteUrl}credits/)`, '',
];
const cats = ['## Categories', '', ...fams.map((f) => `- ${f.name} (\`${f.id}\`, ${f.count}): ${f.blurb}`), ''];
write(path.join(out, 'llms.txt'), [...head, ...cats].join('\n'));
const byFam = new Map();
for (const it of all) (byFam.get(it.family) || byFam.set(it.family, []).get(it.family)).push(it);
const full = [...head, '## Every design', ''];
for (const f of fams) {
  full.push(`### ${f.name} (\`${f.id}\`)`, '');
  for (const it of byFam.get(f.id) || []) full.push(`- \`${it.id}\`: ${it.name}. ${it.blurb} Tags: ${it.tags.join(', ')}.`);
  full.push('');
}
write(path.join(out, 'llms-full.txt'), full.join('\n'));

// ---- _headers (Netlify and Cloudflare Pages read this file; other static hosts ignore it) -------------------------------------------
const MARK = '# anotherlibrary api';
const headers = `${MARK}\n/api/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=3600\n/api/v1/prompts/*\n  Content-Type: text/markdown; charset=utf-8\n/llms.txt\n  Content-Type: text/plain; charset=utf-8\n/llms-full.txt\n  Content-Type: text/plain; charset=utf-8\n`;
const hf = path.join(out, '_headers');
if (!fs.existsSync(hf)) write(hf, headers);
else if (!fs.readFileSync(hf, 'utf8').includes(MARK)) fs.appendFileSync(hf, `\n${headers}`);

// ---- the bundles: the fetch handler (api/handler.js) and the browser client (assets/sdk.js). Both are written next to the sources. ------
let handlerKb = 0, sdkKb = 0;
if (!argv.includes('--no-handler') && !argv.includes('--no-bundles')) {
  const { build } = await import('esbuild');
  const outfile = path.join(root, 'api', 'handler.js');
  await build({
    entryPoints: [path.join(root, 'src/api/worker.mjs')], outfile, bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', minify: true, legalComments: 'none', logLevel: 'warning',
    banner: { js: '// anotherlibrary API handler (MIT). Generated by tools/build-api.mjs from src/api/. Do not edit. Usage: docs/API.md' },
  });
  handlerKb = Math.round(fs.statSync(outfile).size / 1024);
  const sdk = path.join(root, 'assets', 'sdk.js');
  fs.mkdirSync(path.dirname(sdk), { recursive: true });
  await build({
    entryPoints: [path.join(root, 'sdk/browser.mjs')], outfile: sdk, bundle: true, format: 'iife', globalName: 'anotherlibrary', platform: 'browser', target: 'es2020', minify: true, legalComments: 'none', logLevel: 'warning',
    banner: { js: '/* anotherlibrary SDK (MIT). Browser client for the HTTP API and the static JSON. Generated by tools/build-api.mjs from sdk/. Do not edit. */' },
  });
  sdkKb = Math.round(fs.statSync(sdk).size / 1024);
}

const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;
console.log(`api: ${all.length} designs -> ${files} files in ${path.relative(root, out) || '.'}/api/v1 (${mb(jsonBytes)} JSON, ${mb(promptBytes)} prompts)${handlerKb ? `, api/handler.js ${handlerKb} KB, assets/sdk.js ${sdkKb} KB` : ''}`);
