// Proves the npm package works the way a stranger gets it: packs it, installs the tarball into an empty folder and runs the CLI and the SDK there.
//   node tools/pack-smoke.mjs            (npm run smoke:pack, and automatically before npm publish)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'al-pack-'));
const run = (cmd, args, cwd, env = {}) => execFileSync(cmd, args, { cwd, encoding: 'utf8', env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
let failed = 0;
const check = (name, fn) => { try { const note = fn(); console.log(`  ok    ${name}${note ? `  (${note})` : ''}`); } catch (e) { failed++; console.log(`  FAIL  ${name}\n        ${String(e.stderr || e.message).trim().split('\n').slice(0, 4).join('\n        ')}`); } };

// make sure the generated files the package ships are fresh
run('node', [path.join(root, 'tools/build-api.mjs'), '--out', path.join(tmp, 'api-out'), '--no-prompts'], root);

const packed = JSON.parse(run('npm', ['pack', '--json', '--pack-destination', tmp], root))[0];
console.log(`${packed.name}@${packed.version}: ${packed.entryCount} files, ${(packed.size / 1048576).toFixed(1)} MB packed, ${(packed.unpackedSize / 1048576).toFixed(1)} MB unpacked`);
check('the package holds only what it should', () => {
  const bad = packed.files.map((f) => f.path).filter((p) => /(^|\/)(node_modules|\.tmp|\.git|dist|tests)\//.test(p) || /\.map$/.test(p) || /\.(zip|log)$/.test(p));
  if (bad.length) throw new Error(`unexpected files: ${bad.slice(0, 5).join(', ')}`);
  for (const need of ['bin/anotherlibrary.mjs', 'sdk/anotherlibrary.mjs', 'src/api/core.mjs', 'site/config.mjs', 'api/handler.js', 'LICENSE', 'README.md']) if (!packed.files.some((f) => f.path === need)) throw new Error(`${need} is missing`);
  if (packed.unpackedSize > 25 * 1048576) throw new Error('the package is larger than 25 MB unpacked');
  return `${Math.round(packed.unpackedSize / 1024)} KB`;
});

const proj = path.join(tmp, 'project');
fs.mkdirSync(proj);
fs.writeFileSync(path.join(proj, 'package.json'), JSON.stringify({ name: 'smoke', version: '0.0.0', private: true, type: 'module', dependencies: { react: '19' } }));
const tgz = path.join(tmp, packed.filename);
run('npm', ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--prefer-offline', '--no-save', tgz], proj);
const bin = path.join(proj, 'node_modules/.bin/anotherlibrary');
const cli = (...a) => run(bin, a, proj, { ANOTHERLIBRARY_URL: '' });

check('anotherlibrary --version', () => { const v = cli('--version').trim(); if (v !== packed.version) throw new Error(`prints ${v}`); return v; });
check('list', () => { const l = JSON.parse(cli('list', '--limit', '3', '--json')); if (l.length !== 3) throw new Error('expected 3 designs'); return l.map((x) => x.id).join(', '); });
check('code (React)', () => { const c = cli('code', 'hero-centered', '--target', 'react', '--file', 'HeroCentered.jsx'); if (!/export default function HeroCentered/.test(c)) throw new Error('unexpected output'); });
check('prompt', () => { if (cli('prompt', 'hero-centered', '--level', 'short').length < 200) throw new Error('prompt is too short'); });
check('add (detects React from package.json)', () => { cli('add', 'hero-centered'); if (!fs.existsSync(path.join(proj, 'src/components/anotherlibrary/HeroCentered.jsx'))) throw new Error('file not written'); });
check('site --preset saas', () => { cli('site', '--preset', 'saas', '--out', path.join(proj, 'site-out')); if (!fs.existsSync(path.join(proj, 'site-out/README.md'))) throw new Error('no README in the generated site'); });
check('slop is never available', () => { try { cli('code', 'hero-centered', '--style', 'slop'); } catch { return 'refused'; } throw new Error('the slop style was served'); });
check('url / open point at the hosted site', () => { const u = cli('url', 'hero-centered').trim(); if (!/^https:\/\/library\.adongo\.me\/c\/hero-centered\/$/.test(u)) throw new Error(u); return u; });
check('SDK import', () => {
  const out = run('node', ['--input-type=module', '-e', "import { createClient, endpoints } from 'anotherlibrary'; const al = createClient(); const i = await al.info(); console.log(i.counts.layouts, endpoints().api)"], proj, { ANOTHERLIBRARY_URL: '' }).trim();
  if (!/^\d+ https:\/\/library\.adongo\.me\/api\/v1$/.test(out)) throw new Error(out);
  return out;
});
check('fetch handler import', () => { const out = run('node', ['--input-type=module', '-e', "import h from 'anotherlibrary/handler'; const r = await h.fetch(new Request('https://x.test/api/v1/layouts?limit=1')); console.log(r.status)"], proj).trim(); if (out !== '200') throw new Error(`status ${out}`); });

fs.rmSync(tmp, { recursive: true, force: true });
console.log(failed ? `\n${failed} check${failed === 1 ? '' : 's'} failed. Do not publish yet.` : '\nThe package installs and runs from a clean folder.');
process.exit(failed ? 1 : 0);
