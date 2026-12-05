// The design checker has to see through renamed classes and new words, tell different designs apart, hold on the two examples shown on
// the Check page, and give the same answer in the terminal.   node tests/similar.test.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import * as E from '../src/engine/index.mjs';
import { fingerprint, fingerprintHtml, libraryFingerprints, nearest, similarity, verdictOf, THRESHOLDS } from '../src/engine/fingerprint.mjs';
import { toHtml } from '../src/engine/emit-markup.mjs';
import { clone, walk } from '../src/engine/tree.mjs';
import { contributionBrief } from '../src/engine/brief.mjs';
import { verdictText, reportMarkdown } from '../src/engine/similar-report.mjs';
import { EXAMPLES } from '../site/data/check-examples.mjs';
import { FAMILIES } from '../src/layouts/families.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let fails = 0;
const ok = (c, m) => { console.log(`${c ? 'ok   ' : 'FAIL '}${m}`); if (!c) fails++; };
const lib = libraryFingerprints(E.LAYOUTS);

// ---- a design is exactly like itself, and a different kind of design is far away
const hero = lib.find((l) => l.id === 'hero-centered'), foot = lib.find((l) => l.id === 'footer-minimal');
ok(similarity(hero.fp, hero.fp).score > 0.999, 'a design matches itself at 100%');
ok(foot && similarity(hero.fp, foot.fp).score < 0.5, 'a hero and a footer are far apart');
ok(verdictOf(THRESHOLDS.duplicate) === 'duplicate' && verdictOf(THRESHOLDS.close) === 'close' && verdictOf(THRESHOLDS.close - 0.01) === 'new', 'the verdict follows the thresholds');

// ---- renamed classes and new words do not hide a copy (the markup path, which is what the page and the terminal use)
const disguise = (tree) => {
  const t = clone(tree), names = new Map();
  walk(t, (n) => {
    if (n.a.class) n.a.class = n.a.class.split(/\s+/).map((c) => { if (!names.has(c)) names.set(c, `k${names.size}`); return names.get(c); }).join(' ');
    n.c = n.c.map((k) => (typeof k === 'string' ? 'Some other words here' : k));
  });
  return t;
};
let tried = 0, found = 0, scores = [];
for (let i = 0; i < E.LAYOUTS.length; i += 11) {
  const l = E.LAYOUTS[i];
  const tree = l.build({ root: `al-${l.id}`, id: (x) => `al-${l.id}-${x}` });
  const top = nearest(fingerprintHtml(toHtml(disguise(tree)), l.css || ''), lib, { limit: 3 });
  tried++;
  const hit = top.find((m) => m.id === l.id || (l.skeleton && m.skeleton === l.skeleton));
  if (hit && hit.score >= 0.75) { found++; scores.push(hit.score); }
}
scores.sort((a, b) => a - b);
ok(found / tried >= 0.9, `a re-skinned copy is found among the three closest for ${found} of ${tried} designs`);
ok(scores[Math.floor(scores.length / 2)] >= 0.88, `and the median match is ${Math.round(scores[Math.floor(scores.length / 2)] * 100)}%`);

// ---- the two examples on the Check page say what their labels say
const [exHero, exNew] = EXAMPLES.map((e) => nearest(fingerprintHtml(e.html, e.css), lib, { limit: 3 }));
ok(exHero[0].id === 'hero-centered' && exHero[0].verdict !== 'new', `the hero example finds hero-centered (${Math.round(exHero[0].score * 100)}%, ${exHero[0].verdict})`);
ok(exNew[0].verdict === 'new', `the changelog example counts as new (closest ${exNew[0].id}, ${Math.round(exNew[0].score * 100)}%). If the library now has a design like it, change the example.`);
ok(exHero[0].reasons.length >= 2, 'a match comes with plain reasons');

// ---- without CSS the layout rules are left out instead of counted against the match
const bare = nearest(fingerprintHtml(EXAMPLES[0].html, ''), lib, { limit: 1 })[0];
ok(bare.rules === null && bare.id === 'hero-centered' && bare.score > 0.6, `markup without CSS still finds it (${Math.round(bare.score * 100)}%, rules ${bare.rules})`);

// ---- the words and the report
const t = verdictText('duplicate', exHero[0]);
ok(/already have/i.test(t.title) && t.body.includes(exHero[0].name), 'the "already have" message names the design');
const rep = reportMarkdown({ name: 'Test', verdict: 'close', matches: exHero, siteUrl: 'https://library.adongo.me', origin: 'a test' });
ok(rep.includes('https://library.adongo.me/c/hero-centered/') && rep.includes('| Closest designs |'), 'the report links to the matches');

// ---- the AI brief
const fam = FAMILIES.find((f) => f.id === 'hero');
const brief = contributionBrief({ family: fam, id: 'hero-ticker', name: 'Hero with a ticker', idea: 'a slow ticker of customer names', existing: E.LAYOUTS.filter((l) => l.family === 'hero') });
ok(brief.includes('src/layouts/contrib/hero-ticker.mjs') && brief.includes(`"${fam.prefix}-"`) && brief.includes('AUTHORING.md') && brief.includes('a slow ticker of customer names') && brief.includes(E.LAYOUTS.find((l) => l.family === 'hero').name), 'the brief carries the file, the class prefix, the guide, the idea and the designs already there');
ok(/no href="#"/.test(brief), 'the brief forbids dead links');

// ---- the terminal
const cli = (...a) => execFileSync('node', [path.join(root, 'bin/anotherlibrary.mjs'), ...a], { encoding: 'utf8', cwd: root });
const j = JSON.parse(cli('similar', 'hero-split-photo', '--json', '--limit', '3'));
ok(j.matches.length === 3 && j.matches.every((m) => m.id !== 'hero-split-photo') && j.thresholds.duplicate === THRESHOLDS.duplicate, 'anotherlibrary similar <id> lists the closest designs, not itself');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'al-sim-'));
fs.writeFileSync(path.join(tmp, 'mine.html'), EXAMPLES[0].html); fs.writeFileSync(path.join(tmp, 'mine.css'), EXAMPLES[0].css);
const jf = JSON.parse(cli('similar', '--file', path.join(tmp, 'mine.html'), '--css', path.join(tmp, 'mine.css'), '--json'));
ok(jf.matches[0].id === 'hero-centered' && jf.verdict !== 'new', 'anotherlibrary similar --file finds the same design as the page does');
fs.rmSync(tmp, { recursive: true, force: true });

// ---- the scaffold writes a design that is clean and registered, and removing it leaves the library as it was
const id = 'hero-scaffold-test', file = path.join(root, 'src/layouts/contrib', `${id}.mjs`);
try {
  execFileSync('node', [path.join(root, 'tools/new-design.mjs'), id, 'Scaffold test'], { cwd: root, stdio: 'pipe' });
  ok(fs.existsSync(file) && /export default \{/.test(fs.readFileSync(file, 'utf8')), 'new:design writes the design file');
  let clean = true; try { execFileSync('node', [path.join(root, 'tools/check.mjs'), '--layouts', id, '--quick'], { cwd: root, stdio: 'pipe' }); } catch { clean = false; }
  ok(clean, 'the scaffolded design passes the lint with 0 errors');
  const b = execFileSync('node', [path.join(root, 'tools/new-design.mjs'), '--brief', id], { cwd: root, encoding: 'utf8' });
  ok(b.includes(id) && b.includes('Already in this category'), 'new:design --brief prints the brief');
} finally {
  fs.rmSync(file, { force: true });
  execFileSync('node', [path.join(root, 'tools/gen-contrib.mjs'), '--quiet'], { cwd: root });
}
ok(!fs.readFileSync(path.join(root, 'src/layouts/contrib/index.mjs'), 'utf8').includes(id), 'the registry is clean again afterwards');

console.log(fails ? `\n${fails} check${fails === 1 ? '' : 's'} failed` : '\nAll design checker tests passed.');
process.exit(fails ? 1 : 0);
