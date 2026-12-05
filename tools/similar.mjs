// Is a design too close to one we already have?   (npm run similar -- ...)
//   node tools/similar.mjs --id hero-ticker                 the closest designs in the library to one of the library's layouts
//   node tools/similar.mjs --file my-hero.html [--css my-hero.css]   a submission: HTML (and CSS) in files, or pasted into the Check page on the website
//   node tools/similar.mjs --all [--min 0.8] [--fail-over 0.92]      every pair of library designs above --min; exit 1 when a pair is above --fail-over (CI)
//   node tools/similar.mjs --contrib [--fail-over 0.95]     every design in src/layouts/contrib against the whole library (what CI runs on pull requests)
//   node tools/similar.mjs --stats                          how alike the library's designs are to each other (used to tune the thresholds)
// Options: --limit 5   --json
// Scores run 0 to 1. 0.85 and up: we already have it. 0.68 to 0.85: close, the difference has to be clear. Below that: new enough.
import fs from 'node:fs';
import { LAYOUTS } from '../src/engine/index.mjs';
import { fingerprintHtml, libraryFingerprints, nearest, similarity, verdictOf, THRESHOLDS } from '../src/engine/fingerprint.mjs';
import { verdictText, matchLine } from '../src/engine/similar-report.mjs';

const argv = process.argv.slice(2);
const val = (n, d) => { const i = argv.indexOf('--' + n); return i < 0 ? d : (argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true); };
const limit = +val('limit', 5), asJson = argv.includes('--json');
const pct = (x) => `${Math.round(x * 100)}%`;
const lib = libraryFingerprints(LAYOUTS);
const say = (s = '') => { if (!asJson) console.log(s); };
const line = matchLine;

if (val('stats')) {
  const best = lib.map((a) => nearest(a.fp, lib, { limit: 1, skip: [a.id] })[0]).filter(Boolean);
  const scores = best.map((b) => b.score).sort((x, y) => x - y), q = (p) => scores[Math.min(scores.length - 1, Math.floor(p * scores.length))];
  const over = (t) => best.filter((b) => b.score >= t).length;
  console.log(`${lib.length} designs. Closest neighbour of each: median ${pct(q(0.5))}, 90th ${pct(q(0.9))}, 99th ${pct(q(0.99))}, max ${pct(scores[scores.length - 1])}\nat or above 0.92: ${over(0.92)}   0.85: ${over(0.85)}   ${THRESHOLDS.duplicate}: ${over(THRESHOLDS.duplicate)}   ${THRESHOLDS.close}: ${over(THRESHOLDS.close)}`);
  process.exit(0);
}

if (val('contrib')) {
  const failOver = +val('fail-over', 0.95);
  const { default: mine } = await import('../src/layouts/contrib/index.mjs');
  let worst = 0;
  for (const l of mine) {
    const me = lib.find((x) => x.id === l.id); if (!me) { console.error(`${l.id} is not registered (does its id start with a category id?)`); process.exit(2); }
    const top = nearest(me.fp, lib, { limit: 3, skip: [l.id] });
    console.log(`${l.id}: ${top.map((m) => `${pct(m.score)} ${m.id}`).join(', ')}`);
    worst = Math.max(worst, top[0] ? top[0].score : 0);
  }
  if (!mine.length) console.log('No designs in src/layouts/contrib yet.');
  if (worst >= failOver) { console.error(`\nA contributed design is ${pct(worst)} alike to an existing one. Make the difference clear, or improve that design instead.`); process.exit(1); }
  process.exit(0);
}

if (val('all')) {
  const min = +val('min', THRESHOLDS.duplicate), failOver = +val('fail-over', 1.01);
  const pairs = [];
  for (let i = 0; i < lib.length; i++) for (let j = i + 1; j < lib.length; j++) { const s = similarity(lib[i].fp, lib[j].fp); if (s.score >= min) pairs.push({ a: lib[i].id, b: lib[j].id, ...s }); }
  pairs.sort((x, y) => y.score - x.score);
  if (asJson) console.log(JSON.stringify(pairs, null, 2));
  else { console.log(`${pairs.length} pair${pairs.length === 1 ? '' : 's'} of designs at ${pct(min)} or more alike (of ${lib.length} designs)`); for (const p of pairs.slice(0, 60)) console.log(`${pct(p.score).padStart(4)}  ${p.a}  <>  ${p.b}`); }
  const bad = pairs.filter((p) => p.score >= failOver);
  if (bad.length) { console.error(`\n${bad.length} pair${bad.length === 1 ? ' is' : 's are'} at ${pct(failOver)} or more. A design this close to another should be merged or made clearly different.`); process.exit(1); }
  process.exit(0);
}

let fp, label, skip = [];
if (typeof val('id') === 'string') {
  const mine = lib.find((l) => l.id === val('id'));
  if (!mine) { console.error(`No design with the id "${val('id')}". Is it registered? (run npm run new:design, or check the id starts with its category)`); process.exit(2); }
  fp = mine.fp; label = mine.id; skip = [mine.id];
} else if (typeof val('file') === 'string') {
  const html = fs.readFileSync(val('file'), 'utf8');
  const css = typeof val('css') === 'string' ? fs.readFileSync(val('css'), 'utf8') : '';
  fp = fingerprintHtml(html, css); label = val('file');
} else { console.error('Say what to check: --id <design>, --file <file.html> [--css <file.css>], --all or --stats. Run with the file header for details.'); process.exit(2); }

const found = nearest(fp, lib, { limit, skip });
const verdict = found.length ? verdictOf(found[0].score) : 'new';
if (asJson) console.log(JSON.stringify({ checked: label, verdict, matches: found }, null, 2));
else {
  console.log(`Closest to ${label}:\n`);
  for (const m of found) { console.log(line(m)); for (const r of m.reasons) console.log(`        ${r}`); }
  console.log(`\n${verdictText(verdict, found[0]).title}. ${verdictText(verdict, found[0]).body}`);
}
process.exit(0);
