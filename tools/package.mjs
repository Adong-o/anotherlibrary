// Builds the release:  node tools/package.mjs [--no-zip] [--split]
//   dist/anotherlibrary-<version>/   the minified website (index.html + assets/) next to the sources, README, LICENSE and NOTICE
//   dist/anotherlibrary-<version>.zip  the same folder, zipped. Unzip it and open index.html: no install, no server needed.
// node_modules, .tmp, source maps and earlier dist folders are never included.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const name = `anotherlibrary-${pkg.version}`;
const dist = path.join(root, 'dist');
const stage = path.join(dist, name);
fs.rmSync(stage, { recursive: true, force: true });
fs.rmSync(stage + '.zip', { force: true });
fs.mkdirSync(stage, { recursive: true });

// 1. the website, minified, built straight into the stage (build.mjs links the static assets, so replace the links with real files)
execFileSync('node', [path.join(root, 'tools/build.mjs'), '--min', '--out', stage], { stdio: 'inherit' });
const assets = path.join(stage, 'assets');
for (const entry of fs.readdirSync(assets)) {
  const p = path.join(assets, entry);
  if (!fs.lstatSync(p).isSymbolicLink()) continue;
  const target = fs.realpathSync(p);
  fs.rmSync(p);
  fs.cpSync(target, p, { recursive: true });
}
for (const f of fs.readdirSync(assets)) if (f.endsWith('.map')) fs.rmSync(path.join(assets, f));
// a real page, sitemap, robots.txt, 404 and social cards for every address (so the unzipped folder can be uploaded as it is)
execFileSync('node', [path.join(root, 'tools/seo.mjs'), stage, '--og', 'basic', '--audit', '--quiet'], { stdio: 'inherit' });

// 2. the sources, so the project can be rebuilt, extended and contributed to
const skip = (src) => !/(^|[\\/])(node_modules|\.tmp|\.git|dist)([\\/]|$)/.test(path.relative(root, src)) && !src.endsWith('.map');
for (const dir of ['src', 'site', 'tools', 'tests', 'docs', 'sdk', 'bin', 'deploy', 'functions', '.github']) if (fs.existsSync(path.join(root, dir))) fs.cpSync(path.join(root, dir), path.join(stage, dir), { recursive: true, filter: skip });
for (const f of ['package.json', 'package-lock.json', 'README.md', 'LICENSE', 'NOTICE.md', 'CONTRIBUTING.md', '.gitignore']) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(stage, f));
// the API: the Node server and the fetch handler bundle (the static JSON in api/v1 was already written into the stage by the build above)
fs.mkdirSync(path.join(stage, 'api'), { recursive: true });
for (const f of ['api/server.mjs', 'api/handler.js']) fs.copyFileSync(path.join(root, f), path.join(stage, f));

// 3. the zip (the system zip compresses; fall back to the project's own stored writer). --split makes two zips (site, and the AI prompt files) for upload limits.
const split = process.argv.includes('--split');
if (!process.argv.includes('--no-zip')) {
  try {
    if (split) {
      // two zips that each stay under a 30 MiB upload limit: everything but the pre-built AI prompt files, and then those files on their own
      const note = path.join(stage, 'api/v1/prompts/README.txt');
      fs.writeFileSync(note, `AI prompt files, two per design: <id>.md (the exact prompt) and <id>.short.md (the brief).\nThe release is split into two zips to stay under upload limits. These files are in ${name}-prompts.zip:\nunzip it and put its "prompts" folder here (api/v1/prompts), replacing this one.\nThe site and the CLI do not need them (prompts are built in the browser and by the CLI); a static host needs them for /api/v1/prompts/<id>.md.\nnpm run build:api writes them again from the sources.\n`);
      execFileSync('zip', ['-r', '-q', '-9', '-D', '-X', name + '.zip', name, '-x', `${name}/api/v1/prompts/*`], { cwd: dist });
      execFileSync('zip', ['-q', '-9', '-D', '-X', name + '.zip', `${name}/api/v1/prompts/README.txt`], { cwd: dist });
      fs.rmSync(path.join(dist, name + '-prompts.zip'), { force: true });
      execFileSync('zip', ['-r', '-q', '-9', '-D', '-X', path.join(dist, name + '-prompts.zip'), 'prompts'], { cwd: path.join(stage, 'api/v1') });
    } else execFileSync('zip', ['-r', '-q', '-9', '-D', '-X', name + '.zip', name], { cwd: dist });
  }
  catch {
    const { zipFiles } = await import('../src/engine/zip.mjs');
    const files = [];
    const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) walk(p); else files.push({ path: path.relative(dist, p).split(path.sep).join('/'), content: fs.readFileSync(p) }); } };
    walk(stage);
    fs.writeFileSync(stage + '.zip', zipFiles(files));
  }
}
const count = (dir) => { let n = 0; for (const e of fs.readdirSync(dir, { withFileTypes: true })) n += e.isDirectory() ? count(path.join(dir, e.name)) : 1; return n; };
const mb = (f) => (fs.statSync(f).size / 1048576).toFixed(1);
console.log(`[package] ${path.relative(root, stage)}: ${count(stage)} files${fs.existsSync(stage + '.zip') ? `, zip ${mb(stage + '.zip')} MB` : ''}${split && fs.existsSync(stage + '-prompts.zip') ? `, prompts zip ${mb(stage + '-prompts.zip')} MB` : ''}`);
