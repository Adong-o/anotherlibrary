#!/usr/bin/env node
// The anotherlibrary command line: browse designs, get code and AI prompts, add a design to your project, generate whole sites.
// Offline by default (the engine is inside the package). --remote uses the hosted API (library.adongo.me), --base <url> any other API.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createClient, endpoints, ApiError } from '../sdk/anotherlibrary.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(here, '../package.json'), 'utf8'));

const HELP = () => {
  const ep = endpoints();
  return `anotherlibrary ${pkg.version}  open source UI designs, code and AI prompts  ${ep.site}

Usage: anotherlibrary <command> [options]       (or: npx anotherlibrary <command>)

Find
  list [--family hero] [--group marketing] [--q "split photo"] [--tag split] [--animated] [--phone] [--limit 20] [--json]
  show <id> [--json]
  open [id]     print the page of a design on the website (and open it when this is a terminal)       url <id>   only print it
  similar       <id> | --file my-design.html [--css my-design.css] [--limit 5] [--report] [--json]
                is it already here? the closest designs in the library and why (the "Design checker" page, in your terminal)
  families | groups | styles | colorways | targets | presets   [--json]

Get
  add <id...>   [--target react] [--dir src/components/anotherlibrary] [--style plain] [--mode light] [--force]   put a design in your project;
                the target is found from your package.json (next, react, svelte), composer.json (php) or Cargo.toml (leptos)
  code <id>     [--target react] [--style aurora] [--mode dark] [--colorway teal] [--accent 0f766e] [--radius 1.2] [--motion] [--copy sample]
                [--file Hero.jsx] [--out ./dir]
  prompt <id>   [--level exact|short] [--target react] [look options as above] [--out prompt.md]
  preview <id>  [look options as above] [--out preview.html]

Build
  site          [--preset saas | --sections nav-simple,hero-centered,footer-minimal | --spec site.json] [--name Lumen] [--target svelte] [--email you@example.com --phone ... --street ... --city ...]
                [--style plain] [--mode light|dark|both] [--colorway teal] [--no-motion] [--copy sample] [--seed 7]
                [--out ./lumen] [--zip lumen.zip] [--prompt [exact|short]] [--force]
  random        [--kind web] [--preset saas] [--seed 7] [--out ./surprise] [--zip surprise.zip]     prints the spec when there is no --out or --zip

Run
  serve         [--port 8787] [--host 127.0.0.1] [--site ./dir]     the HTTP API and the website on your computer
  doctor        check this install and whether ${ep.site} answers

Where the answers come from
  (default)       the engine inside this package: no server, no network, instant
  --remote        the hosted API at ${ep.api}
  --static        the hosted static JSON files (lists and the prompts for the default look)
  --base <url>    any other API, for example http://localhost:8787/api/v1
  ANOTHERLIBRARY_URL=https://staging.example.com   changes the hosted address for --remote, --static, open and doctor

Options for every command: --json (machine readable), --help, --version
Targets: html, react, nextjs, svelte, php, rust, wc. Find ids with "list". The slop style is never available here.`;
};

const BOOL = new Set(['motion', 'no-motion', 'json', 'animated', 'phone', 'all', 'help', 'version', 'force', 'quiet', 'remote', 'static', 'strict', 'print', 'report']);
const LOOK = ['style', 'mode', 'colorway', 'accent', 'radius', 'motion', 'copy', 'brand', 'target', 'level'];

function parse(argv) {
  const pos = [], opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--') { pos.push(...argv.slice(i + 1)); break; }
    if (a === '-h') { opt.help = true; continue; }
    if (a === '-o') { opt.out = argv[++i]; continue; }
    if (!a.startsWith('--')) { pos.push(a); continue; }
    const eq = a.indexOf('=');
    if (eq > 0) { opt[a.slice(2, eq)] = a.slice(eq + 1); continue; }
    const key = a.slice(2), next = argv[i + 1];
    if (BOOL.has(key) || next === undefined || next.startsWith('--')) opt[key] = true;
    else { opt[key] = next; i++; }
  }
  return { pos, opt };
}

class Usage extends Error {}
const die = (msg) => { throw new Usage(msg); };
const need = (pos, what) => pos[0] || die(`Missing ${what}. Run "anotherlibrary --help".`);
const look = (opt) => Object.fromEntries(LOOK.filter((k) => opt[k] !== undefined).map((k) => [k, opt[k]]));
const table = (rows) => {
  const w = rows[0].map((_, i) => Math.max(...rows.map((r) => String(r[i]).length)));
  return rows.map((r) => r.map((c, i) => (i === r.length - 1 ? String(c) : String(c).padEnd(w[i]))).join('  ')).join('\n');
};
const print = (v, opt, fn) => console.log(opt.json ? JSON.stringify(v, null, 2) : fn(v));
const save = (file, content) => { fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true }); fs.writeFileSync(file, content); };

const pageUrl = (id) => `${endpoints().site}/${id ? `c/${id}/` : ''}`;
const tryOpen = (url) => {
  if (!process.stdout.isTTY) return;
  const [cmd, args] = process.platform === 'darwin' ? ['open', [url]] : process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : ['xdg-open', [url]];
  try { spawn(cmd, args, { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); } catch { /* no browser here: the address was printed */ }
};

/** The target for `add`: the one asked for, else the one the project in the current folder uses. */
function detectTarget(cwd = process.cwd()) {
  const read = (f) => { try { return fs.readFileSync(path.join(cwd, f), 'utf8'); } catch { return ''; } };
  const pkgJson = read('package.json');
  if (pkgJson) {
    try {
      const p = JSON.parse(pkgJson), deps = { ...p.dependencies, ...p.devDependencies };
      if (deps.next) return 'nextjs';
      if (deps.svelte || deps['@sveltejs/kit']) return 'svelte';
      if (deps.react) return 'react';
    } catch { /* not valid JSON: fall through */ }
  }
  if (read('composer.json') || fs.existsSync(path.join(cwd, 'index.php'))) return 'php';
  if (/leptos/.test(read('Cargo.toml'))) return 'rust';
  return 'html';
}
const ADD_DIR = { nextjs: 'components/anotherlibrary', react: 'src/components/anotherlibrary', svelte: 'src/lib/anotherlibrary', php: 'partials/anotherlibrary', rust: 'src/components/anotherlibrary', wc: 'anotherlibrary', html: 'anotherlibrary' };
const ADD_SKIP = { nextjs: /^page\.js$/, php: /^index\.php$/, wc: /^usage\.html$/, html: /^index\.html$/ };
const ADD_HINT = {
  react: (n) => `import ${n} from './${n}.jsx';   // the stylesheet is imported by the file (or add the .css file to your page)`,
  nextjs: (n) => `import ${n} from '@/components/anotherlibrary/${n}';`,
  svelte: (n) => `import ${n} from '$lib/anotherlibrary/${n}.svelte';`,
  php: (n) => `<?php include __DIR__ . '/partials/anotherlibrary/${n}.php'; ?>   plus a <link> to the .css file`,
  rust: (n) => `mod ${n};   // then <${n}::Component /> in a view!`,
  wc: (n) => `<script type="module" src="anotherlibrary/${n}"></script>`,
  html: (n) => `paste ${n} into your page and link ${n.replace(/\.html$/, '.css')}`,
};

const commands = {
  async open({ pos, opt }) {
    const url = pageUrl(pos[0]);
    console.log(url);
    if (!opt.print) tryOpen(url);
  },
  async url({ pos }) { console.log(pageUrl(need(pos, 'a design id'))); },
  async add({ pos, opt, al }) {
    const ids = pos.length ? pos : die('Say which designs to add, for example: anotherlibrary add hero-centered pricing-three-tier. Find ids with "anotherlibrary list --q pricing".');
    const target = typeof opt.target === 'string' ? opt.target : detectTarget();
    const dir = path.resolve(typeof opt.dir === 'string' ? opt.dir : (typeof opt.out === 'string' ? opt.out : ADD_DIR[target] || 'anotherlibrary'));
    const skip = ADD_SKIP[target];
    for (const id of ids) {
      const files = (await al.code(id, { ...look(opt), target })).filter((f) => !(skip && skip.test(f.name)));
      const clash = files.filter((f) => fs.existsSync(path.join(dir, f.name)));
      if (clash.length && !opt.force) die(`${clash.map((f) => path.join(dir, f.name)).join(', ')} already exist${clash.length === 1 ? 's' : ''}. Add --force to replace ${clash.length === 1 ? 'it' : 'them'}.`);
      for (const f of files) save(path.join(dir, f.name), f.code);
      const main = files[0].name.split('/').pop().replace(/\.[a-z]+$/, (e) => (target === 'html' || target === 'php' || target === 'wc' ? e : ''));
      console.error(`added ${id} (${target}): ${files.map((f) => f.name).join(', ')}`);
      console.error(`  use it:  ${(ADD_HINT[target] || ADD_HINT.html)(main)}`);
      console.error(`  page:    ${pageUrl(id)}`);
    }
    console.error(`in ${path.relative(process.cwd(), dir) || '.'}${typeof opt.target === 'string' ? '' : `  (target found from this folder: ${target}; choose another with --target)`}`);
  },
  async doctor({ opt }) {
    const ep = endpoints(), lines = [];
    const ok = (m) => lines.push(`  ok    ${m}`), bad = (m, fix) => { lines.push(`  FAIL  ${m}${fix ? `\n        ${fix}` : ''}`); failed++; }, note = (m) => lines.push(`  note  ${m}`);
    let failed = 0, local;
    const major = Number(process.versions.node.split('.')[0]);
    major >= 22 ? ok(`Node ${process.versions.node}`) : bad(`Node ${process.versions.node} is too old`, 'Install Node 22 or newer from https://nodejs.org');
    try { local = await createClient().info(); ok(`engine: ${local.counts.layouts} layouts, ${local.counts.designs} designs, version ${local.version}`); }
    catch (e) { bad(`the engine did not load: ${e.message}`, 'Reinstall: npm install -g anotherlibrary'); }
    const get = async (p, as = 'text') => {
      const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 8000);
      try { const r = await fetch(ep.site + p, { signal: ctl.signal, redirect: 'follow' }); return { r, body: as === 'json' ? await r.json().catch(() => null) : await r.text() }; }
      finally { clearTimeout(t); }
    };
    lines.push(`\nHosted copy: ${ep.site}`);
    try {
      const home = await get('/');
      if (!home.r.ok) throw new Error(`HTTP ${home.r.status}`);
      ok('website answers');
      const idx = await get('/api/v1/index.json', 'json');
      if (idx.r.ok && idx.body && idx.body.counts) {
        ok(`api/v1/index.json: version ${idx.body.version}, ${idx.body.counts.designs} designs`);
        if (local && idx.body.version !== local.version) note(`the website is on ${idx.body.version}, this install is ${local.version}`);
        if (idx.r.headers.get('access-control-allow-origin') !== '*') note('no CORS header on the API files: websites of other domains cannot read them (deploy/ has the header rules)');
      } else bad('api/v1/index.json is missing', 'Run "npm run build" and upload the whole output folder, including api/ and _headers.');
      const probe = await get('/c/hero-centered/');
      probe.r.ok ? ok('design pages open directly (/c/hero-centered/)') : bad(`/c/hero-centered/ answers ${probe.r.status}`, 'Run "npm run build:site": it writes a real page for every address, so no rewrite rules are needed.');
      for (const [p, label] of [['/sitemap.xml', 'sitemap.xml'], ['/robots.txt', 'robots.txt'], ['/llms.txt', 'llms.txt']]) { const x = await get(p); x.r.ok ? ok(label) : bad(`${label} is missing`, 'Run "npm run build:site" and upload the output.'); }
    } catch (e) {
      bad(`${ep.site} did not answer (${e.name === 'AbortError' ? 'timed out' : e.message})`, 'Not deployed yet, or the domain is not pointing at the host. docs/DEPLOY.md lists the steps. Everything else here works without it.');
    }
    console.log(`anotherlibrary doctor\n\n${lines.join('\n')}\n\n${failed ? `${failed} thing${failed === 1 ? '' : 's'} to fix.` : 'All good.'}`);
    if (failed && opt.strict) process.exitCode = 1;
  },
  async similar({ pos, opt }) {
    const [{ LAYOUTS }, fp, rep] = await Promise.all([import('../src/engine/index.mjs'), import('../src/engine/fingerprint.mjs'), import('../src/engine/similar-report.mjs')]);
    const lib = fp.libraryFingerprints(LAYOUTS);
    let me, label, skip = [];
    if (typeof opt.file === 'string') {
      if (!fs.existsSync(opt.file)) die(`${opt.file} does not exist.`);
      const css = typeof opt.css === 'string' ? (fs.existsSync(opt.css) ? fs.readFileSync(opt.css, 'utf8') : die(`${opt.css} does not exist.`)) : '';
      me = fp.fingerprintHtml(fs.readFileSync(opt.file, 'utf8'), css); label = opt.file;
      if (me.size < 12) die('That file has too little markup to compare. Give it one whole section or screen (a heading, some text, a few nested elements).');
    } else {
      const l = lib.find((x) => x.id === need(pos, 'a design id, or --file my-design.html'));
      if (!l) die(`No design with the id "${pos[0]}". Find ids with: anotherlibrary list --q "..."`);
      me = l.fp; label = l.id; skip = [l.id];
    }
    const found = fp.nearest(me, lib, { limit: Math.max(1, Number(opt.limit) || 5), skip });
    const verdict = found.length ? fp.verdictOf(found[0].score) : 'new';
    if (opt.json) return console.log(JSON.stringify({ checked: label, verdict, thresholds: fp.THRESHOLDS, matches: found }, null, 2));
    if (opt.report) return console.log(rep.reportMarkdown({ name: label, verdict, matches: found, siteUrl: endpoints().site, origin: `anotherlibrary ${pkg.version}` }));
    const t = rep.verdictText(verdict, found[0]);
    console.log([`Closest to ${label}:`, '', ...found.flatMap((m) => [rep.matchLine(m), ...m.reasons.map((r) => `        ${r}`)]), '', `${t.title}. ${t.body}`, '', `Compare them side by side: ${endpoints().site}/check/${typeof opt.file === 'string' ? '' : `?id=${label}`}`].join('\n'));
  },
  async list({ opt, al }) {
    const items = await al.layouts({ family: opt.family, group: opt.group, q: opt.q, tag: opt.tag, animated: opt.animated, phone: opt.phone, limit: opt.limit });
    print(items, opt, (list) => (list.length ? table(list.map((x) => [x.id, x.category, x.name])) : 'No designs match.'));
    if (!opt.json) console.error(`${items.length} design${items.length === 1 ? '' : 's'}`);
  },
  async show({ pos, opt, al }) {
    const l = await al.layout(need(pos, 'a design id'));
    print(l, opt, (x) => [`${x.name}  (${x.id})`, x.blurb, '', `category   ${x.category} (${x.family}), group ${x.group}`, `tags       ${x.tags.join(', ')}`,
      `designs    ${x.designs} (${x.styles.length} styles x ${x.modes.length} modes)${x.animated ? ', has an animated copy' : ''}${x.phone ? ', mobile app screen' : ''}`,
      `targets    ${x.targets.join(', ')}`, `page       ${pageUrl(x.id)}`, '', `anotherlibrary add ${x.id}`, `anotherlibrary code ${x.id} --target react --style ${x.styles[0]}`, `anotherlibrary prompt ${x.id}`].join('\n'));
  },
  async families({ opt, al }) { print(await al.families({ group: opt.group }), opt, (l) => table(l.map((f) => [f.id, String(f.count).padStart(3), f.group, f.name]))); },
  async groups({ opt, al }) { print(await al.groups(), opt, (l) => table(l.map((g) => [g.id, String(g.layouts).padStart(4), g.name]))); },
  async styles({ opt, al }) { print(await al.styles(), opt, (l) => table(l.map((s) => [s.id, s.name, `${s.fonts.display} / ${s.fonts.body}`, s.tagline]))); },
  async colorways({ opt, al }) { print(await al.colorways(), opt, (l) => table(l.map((c) => [c.id, c.mood, c.light.accent, c.dark.accent, c.name]))); },
  async targets({ opt, al }) { print(await al.targets(), opt, (l) => table(l.map((t) => [t.id, t.kind, t.available ? 'ready' : 'not yet', t.name]))); },
  async presets({ opt, al }) { print(await al.presets(), opt, (l) => table(l.map((p) => [p.id, p.kind, p.name, p.sections.join(' ')]))); },

  async code({ pos, opt, al }) {
    const id = need(pos, 'a design id'), files = await al.code(id, look(opt));
    if (opt.file) {
      const f = files.find((x) => x.name === opt.file || x.name.split('/').pop() === opt.file);
      if (!f) die(`This target has no file "${opt.file}". Files: ${files.map((x) => x.name).join(', ')}`);
      return opt.out ? (save(opt.out, f.code), console.error(`wrote ${opt.out}`)) : process.stdout.write(f.code);
    }
    if (opt.out) {
      for (const f of files) save(path.join(opt.out, f.name), f.code);
      return console.error(`wrote ${files.length} file${files.length === 1 ? '' : 's'} to ${opt.out}: ${files.map((f) => f.name).join(', ')}`);
    }
    if (opt.json) return console.log(JSON.stringify(files, null, 2));
    if (process.stdout.isTTY || files.length === 1) {
      for (const f of files) { if (files.length > 1) console.log(`\n==> ${f.name} <==`); process.stdout.write(f.code); }
      return undefined;
    }
    process.stdout.write(files[0].code);
    return console.error(`Printed ${files[0].name}. Also: ${files.slice(1).map((f) => f.name).join(', ')} (use --file NAME or --out DIR).`);
  },
  async prompt({ pos, opt, al }) {
    const text = await al.prompt(need(pos, 'a design id'), look(opt));
    return opt.out ? (save(opt.out, text), console.error(`wrote ${opt.out}`)) : process.stdout.write(text.endsWith('\n') ? text : `${text}\n`);
  },
  async preview({ pos, opt, al }) {
    const html = await al.preview(need(pos, 'a design id'), look(opt));
    return opt.out ? (save(opt.out, html), console.error(`wrote ${opt.out}`)) : process.stdout.write(`${html}\n`);
  },

  async site({ opt, al }) { return buildSite(opt, al, await specFrom(opt, al)); },
  async random({ opt, al }) {
    const spec = await al.random({ kind: opt.kind, preset: opt.preset, seed: opt.seed });
    if (!opt.out && !opt.zip) return console.log(JSON.stringify(spec, null, 2));
    return buildSite(opt, al, withFlags(spec, opt));
  },
  async serve({ argv }) {
    const rest = argv.slice(argv.indexOf('serve') + 1);
    await new Promise((resolve) => spawn(process.execPath, [path.join(here, '../api/server.mjs'), ...rest], { stdio: 'inherit' }).on('exit', resolve));
  },
};

/** The site spec: from --spec FILE, from --preset (a random site of that kind), or from --sections, then changed by the flags. */
async function specFrom(opt, al) {
  let spec;
  if (opt.spec) {
    try { spec = JSON.parse(fs.readFileSync(opt.spec === true ? die('--spec needs a file name.') : opt.spec, 'utf8')); } catch (e) { die(`Could not read the spec ${opt.spec}: ${e.message}`); }
  } else if (opt.sections) {
    spec = { sections: String(opt.sections).split(',').map((s) => s.trim()).filter(Boolean).map((layout) => ({ layout })) };
  } else if (opt.preset) {
    spec = await al.random({ preset: opt.preset, seed: opt.seed });
  } else {
    die('Say what to build: --preset <id> (see "anotherlibrary presets"), --sections a,b,c or --spec site.json. Or try "anotherlibrary random --out ./surprise".');
  }
  return withFlags(spec, opt);
}

/** The flags win over whatever the spec says. */
function withFlags(spec, opt) {
  for (const k of ['name', 'target', 'style', 'mode', 'colorway', 'copy', 'industry', 'email', 'phone', 'street', 'city']) if (typeof opt[k] === 'string') spec[k] = opt[k];
  if (opt.motion) spec.motion = true;
  if (opt['no-motion']) spec.motion = false;
  return spec;
}

async function buildSite(opt, al, spec) {
  if (opt.prompt) {
    const text = await al.sitePrompt(spec, { level: typeof opt.prompt === 'string' ? opt.prompt : 'short' });
    return process.stdout.write(text.endsWith('\n') ? text : `${text}\n`);
  }
  const site = await al.site(spec), notes = [];
  if (opt.zip) {
    const file = typeof opt.zip === 'string' ? opt.zip : `${site.folder}.zip`;
    save(file, al.zip(site));
    notes.push(`zip     ${file}`);
  }
  if (opt.out || !opt.zip) {
    const dir = typeof opt.out === 'string' ? opt.out : `./${site.folder}`;
    if (fs.existsSync(dir) && fs.readdirSync(dir).length && !opt.force) die(`${dir} is not empty. Choose another --out, or add --force to write into it.`);
    const r = await al.write(site, dir);
    notes.push(`folder  ${dir} (${r.files} files)`);
  }
  console.error(`Built "${site.name}": ${spec.sections.length} sections, ${site.target}, ${spec.style || 'plain'}, ${spec.mode || 'light'}.`);
  console.error(notes.join('\n'));
  console.error('The AI prompts are in PROMPT.md (short) and PROMPT.exact.md; photo credits in CREDITS.md.');
  return undefined;
}

async function main(argv) {
  const { pos, opt } = parse(argv);
  if (opt.version) return console.log(pkg.version);
  const cmd = pos.shift();
  if (!cmd || opt.help || cmd === 'help') return console.log(HELP());
  if (!commands[cmd]) die(`Unknown command "${cmd}". Run "anotherlibrary --help".`);
  const hosted = opt.base || opt.remote || opt.static;
  const al = createClient(hosted ? { baseUrl: typeof opt.base === 'string' ? opt.base : endpoints().api, static: !!opt.static } : {});
  return commands[cmd]({ pos, opt, al, argv });
}

main(process.argv.slice(2)).catch((e) => {
  if (e instanceof Usage) { console.error(`error: ${e.message}`); process.exitCode = 2; return; }
  if (e instanceof ApiError || (e && e.name === 'ApiError')) {
    console.error(`error: ${e.message}`);
    const valid = e.extra && (e.extra.valid || e.extra.files);
    if (valid) console.error(`valid: ${valid.join(', ')}`);
    process.exitCode = 1;
    return;
  }
  console.error(e);
  process.exitCode = 1;
});
