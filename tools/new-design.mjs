// Starts a new design in one file.   npm run new:design -- hero-ticker "Hero with a ticker"
//   <id>     kebab-case, and it starts with the category it belongs to (hero-, pricing-, features-, dash-analytics-, ...). Categories: npm run new:design -- --list
//   "Name"   what people read in the library (optional; made from the id when left out)
// It writes src/layouts/contrib/<id>.mjs (one file per design, so pull requests never collide), registers it, then runs the checks that matter.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
execFileSync('node', [path.join(root, 'tools/gen-contrib.mjs'), '--quiet'], { stdio: 'inherit' });
const { FAMILIES, GROUPS } = await import('../src/layouts/families.mjs');
const { familyOf } = await import('../src/layouts/registry.mjs');
const argv = process.argv.slice(2);

if (argv.includes('--list')) {
  for (const g of GROUPS) { console.log(`\n${g.name}`); for (const f of FAMILIES.filter((x) => x.group === g.id)) console.log(`  ${f.id.padEnd(22)} ${f.name}`); }
  console.log('\nExample: npm run new:design -- hero-ticker "Hero with a ticker"');
  process.exit(0);
}
const bi = argv.indexOf('--brief');
if (bi > -1) {
  const bid = argv[bi + 1];
  if (!bid || bid.startsWith('--')) { console.error('Usage: npm run new:design -- --brief <id> ["what to design"]'); process.exit(2); }
  const bf = familyOf(bid);
  if (!bf) { console.error(`"${bid}" does not start with a category id. See: npm run new:design -- --list`); process.exit(2); }
  const { LAYOUTS: ALL } = await import('../src/engine/index.mjs');
  const { contributionBrief } = await import('../src/engine/brief.mjs');
  const family = FAMILIES.find((f) => f.id === bf);
  const nm = bid.slice(bf.length + 1).split('-').map((w, i) => (i ? w : w[0].toUpperCase() + w.slice(1))).join(' ');
  console.log(contributionBrief({ family, id: bid, name: nm, idea: argv[bi + 2] && !argv[bi + 2].startsWith('--') ? argv[bi + 2] : '', existing: ALL.filter((l) => l.family === bf) }));
  process.exit(0);
}
const [id, ...rest] = argv.filter((a) => !a.startsWith('--'));
const die = (m) => { console.error(m); process.exit(2); };
if (!id) die('Say the id of the design, for example:  npm run new:design -- hero-ticker "Hero with a ticker"\nSee the categories with:  npm run new:design -- --list');
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(id)) die(`"${id}" is not a good id. Use lowercase words joined by hyphens, starting with the category: hero-ticker, pricing-calculator.`);
const fam = familyOf(id);
if (!fam) die(`"${id}" does not start with a category. Categories: ${FAMILIES.map((f) => f.id).join(', ')}\n(npm run new:design -- --list shows them with names.)`);
const family = FAMILIES.find((f) => f.id === fam);
const file = path.join(root, 'src/layouts/contrib', `${id}.mjs`);
if (fs.existsSync(file)) die(`src/layouts/contrib/${id}.mjs already exists.`);
const { LAYOUTS } = await import('../src/engine/index.mjs');
if (LAYOUTS.some((l) => l.id === id)) die(`A design with the id "${id}" already exists.`);
const name = rest.join(' ').trim() || id.slice(fam.length + 1).split('-').map((w, i) => (i ? w : w[0].toUpperCase() + w.slice(1))).join(' ');
const P = family.prefix;
const content = `// ${name}  (category: ${family.name})
// One design, one file. When it is ready:
//   npm run check -- --layouts ${id}      lint, every code target, four screen widths
//   npm run similar -- --id ${id}         is it too close to a design we already have?
// Open the page to see it:  npm run build && open index.html#/c/${id}   (or reload the dev page)
// The rules in short (the full guide is src/layouts/AUTHORING.md):
//   colors, fonts, radii and spacing come from --al-* tokens, never raw values, so all 24 styles and both modes work
//   mobile first: write the phone layout, then widen with @media (min-width: 48em)
//   use the shared pieces (al-btn, al-card, al-badge, al-container...) and text from T, so the copy can switch to sample text
//   local classes start with "${P}-"; the root element carries none (style it with the declarations at the top of css)
import { h } from '../../engine/tree.mjs';
import { T } from '../../engine/copy.mjs';

export default {
  id: '${id}',
  name: ${JSON.stringify(name)},
  blurb: 'One sentence, 40 to 240 characters: what it looks like and what it is for. It becomes the search text and the description of the page.',
  tags: ['replace', 'these', 'tags'],
  // author: { name: 'Your name', url: 'https://github.com/you' },   // optional: shown with the design, on the Credits page and in CONTRIBUTORS.md
  build: (c) => h('section', {},
    h('div.al-container.${P}-in', {},
      h('p.al-kicker', {}, 'Kicker'),
      h('h2.al-h2', {}, T.h2(0)),
      h('p.al-lead', {}, T.lead(0)),
      h('div.${P}-actions', {}, h('a.al-btn.al-btn--primary', { href: '/signup' }, T.cta(0)), h('a.al-btn', { href: '#features' }, T.cta(4))))),
  css: \`
    padding-block: var(--al-section-y);
    .${P}-in { display: grid; gap: 1.25rem; justify-items: start; }
    .${P}-in > * { margin: 0; }
    .${P}-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
  \`,
};
`;
fs.writeFileSync(file, content);
execFileSync('node', [path.join(root, 'tools/gen-contrib.mjs')], { stdio: 'inherit' });
console.log(`\nCreated src/layouts/contrib/${id}.mjs in "${family.name}".\n\nNext:\n  1. Edit the file: change the markup and the css, write a real blurb and tags.\n  2. npm run check -- --layouts ${id}\n  3. npm run similar -- --id ${id}\n  4. Open a pull request (the template asks for the output of step 3).\n\nHelp for an AI assistant: npm run new:design -- --brief ${id}  prints a ready-made brief.`);
