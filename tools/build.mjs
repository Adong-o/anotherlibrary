// Builds the website.
//   node tools/build.mjs                  readable bundle with a source map  -> assets/app.js, assets/site.css
//   node tools/build.mjs --min            minified bundle
//   node tools/build.mjs --out <dir>      build a complete copy into <dir> (index.html, assets/, fonts linked). Use this when several
//                                         people work at the same time: everybody builds and tests in a folder of their own.
// Steps: refresh the generated icons and recipes, bundle site/main.mjs with esbuild as one classic script (works from file://) and
// site/css/index.css into one stylesheet. Family files that fail to load are skipped with a warning, so one broken file never blocks a build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const val = (n) => { const i = args.indexOf('--' + n); return i > -1 ? args[i + 1] : null; };
const min = args.includes('--min');
const out = val('out') ? path.resolve(val('out')) : root;
for (const tool of ['gen-contrib.mjs', 'icons.mjs', 'recipes.mjs', 'icons-data.mjs']) execFileSync('node', [path.join(root, 'tools', tool)], { stdio: ['ignore', 'ignore', 'inherit'] });

const { FAMILIES } = await import(pathToFileURL(path.join(root, 'src/layouts/families.mjs')).href);
const loadable = [];
for (const f of FAMILIES) {
  const file = path.join(root, `src/layouts/${f.id}.mjs`);
  if (!fs.existsSync(file)) continue;
  try { await import(pathToFileURL(file).href + `?t=${Date.now()}`); loadable.push(f); }
  catch (e) { console.warn(`[build] skipping layouts/${f.id}.mjs: ${String(e.message).split('\n')[0]}`); }
}
// The website bundle imports every family file statically (no dynamic import, no file system), through a virtual module.
const virtual = `import { FAMILIES, GROUPS } from './families.mjs';\nimport { collect, mergeContrib } from './registry.mjs';\nimport contrib from './contrib/index.mjs';\n${loadable.map((f, i) => `import f${i} from './${f.id}.mjs';`).join('\n')}\nexport { FAMILIES, GROUPS };\nexport const LAYOUTS = collect(mergeContrib({\n${loadable.map((f, i) => `  ${JSON.stringify(f.id)}: f${i},`).join('\n')}\n}, contrib, (m) => console.warn('[layouts] ' + m)), (m) => console.warn('[layouts] ' + m));\n`;
const staticLayouts = { name: 'static-layouts', setup(b) {
  b.onResolve({ filter: /layouts\/index\.mjs$/ }, () => ({ path: 'layouts-index', namespace: 'static-layouts' }));
  b.onLoad({ filter: /.*/, namespace: 'static-layouts' }, () => ({ contents: virtual, resolveDir: path.join(root, 'src/layouts'), loader: 'js' }));
} };

fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
await esbuild.build({
  entryPoints: [path.join(root, 'site/main.mjs')], bundle: true, format: 'iife', target: 'es2022',
  outfile: path.join(out, 'assets/app.js'), minify: min, sourcemap: !min, legalComments: 'none', plugins: [staticLayouts], logLevel: 'warning',
});
await esbuild.build({
  entryPoints: [path.join(root, 'site/css/index.css')], bundle: true, outfile: path.join(out, 'assets/site.css'), minify: min,
  target: ['chrome100', 'safari15', 'firefox100'], logLevel: 'warning', legalComments: 'none',
});
// A release copy also carries the static API (api/v1/*.json, prompts, openapi.json, llms.txt) and the browser SDK. Dev builds into the project root skip it:
// run `npm run build:api` when you want those files.
if (out !== root && !args.includes('--no-api')) execFileSync('node', [path.join(root, 'tools/build-api.mjs'), '--out', out], { stdio: ['ignore', 'inherit', 'inherit'] });
if (out !== root) {
  fs.copyFileSync(path.join(root, 'index.html'), path.join(out, 'index.html'));
  for (const name of fs.readdirSync(path.join(root, 'assets'))) {
    if (['app.js', 'app.js.map', 'site.css'].includes(name)) continue;
    const dst = path.join(out, 'assets', name);
    if (!fs.existsSync(dst)) fs.symlinkSync(path.join(root, 'assets', name), dst);
  }
}
const kb = (f) => (fs.statSync(path.join(out, f)).size / 1024).toFixed(0);
console.log(`[build] ${path.relative(root, out) || '.'}: app.js ${kb('assets/app.js')} KB, site.css ${kb('assets/site.css')} KB${min ? ' (minified)' : ''}, ${loadable.length} family files`);
