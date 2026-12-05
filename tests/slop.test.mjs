// Slop is a view-only look. It has to be convincing, it has to be robust on every layout, and it must stay locked in.
//   node tests/slop.test.mjs
import * as E from '../src/engine/index.mjs';
import * as core from '../src/api/core.mjs';
import { SLOP_COPY } from '../src/engine/slop.mjs';
import { walk } from '../src/engine/tree.mjs';

let fails = 0;
const ok = (c, m) => { console.log(`${c ? 'ok   ' : 'FAIL '}${m}`); if (!c) fails++; };
const textOf = (tree) => { const out = []; walk(tree, (n) => n.c.forEach((k) => { if (typeof k === 'string') out.push(k); })); return out.join(' | '); };

// ---- every layout builds in slop, in both modes, with nothing broken in the words
let bad = [], noTells = [], loremLeft = [];
for (const l of E.LAYOUTS) {
  for (const mode of ['light', 'dark']) {
    try {
      const b = E.build(l.id, { key: `slop-${mode}` });
      const t = textOf(b.tree);
      if (/undefined|NaN|\[object/.test(t)) bad.push(l.id);
      if (!b.slop || !b.slopTells || b.slopTells.length < 5) noTells.push(l.id);
      if (mode === 'light' && /\b(lorem|ipsum|dolor|consectetur)\b/i.test(t)) loremLeft.push(l.id);
    } catch (e) { bad.push(`${l.id}: ${e.message}`); }
  }
}
ok(!bad.length, `all ${E.LAYOUTS.length} layouts build in slop with clean text${bad.length ? ' (' + bad.slice(0, 4).join(', ') + ')' : ''}`);
ok(!noTells.length, 'every slop build lists its tells');
ok(!loremLeft.length, `no Latin filler left in slop copy${loremLeft.length ? ' (' + loremLeft.slice(0, 4).join(', ') + ')' : ''}`);

// ---- it reads as slop
const hero = E.build('hero-centered', { key: 'slop-light' });
const heroText = textOf(hero.tree);
ok(SLOP_COPY.h1.some((h) => heroText.includes(h)), 'the hero headline is a buzzword headline');
ok(/Introducing/.test(heroText), 'the hero has the "Introducing" pill');
ok(hero.slopTells.includes('intro-pill') && hero.slopTells.includes('gradient-text'), 'the hero lists the pill and the gradient text as tells');
const feat = E.build('features-grid', { key: 'slop-light' });
ok(feat.slopTells.includes('emoji-icons') && feat.slopTells.includes('feature-trio'), 'the feature grid uses emoji icons and the feature trio');
ok(/Lightning Fast/.test(textOf(feat.tree)), 'the feature grid says "Lightning Fast"');
const quotes = E.build('testimonials-three-cards', { key: 'slop-dark' });
ok(quotes.slopTells.includes('fake-people') && /Sarah Johnson/.test(textOf(quotes.tree)), 'testimonials come from invented people');
ok(/rgb\(236 72 153/.test(hero.css) && /background-clip: text/.test(hero.css), 'the slop style has the glow and the gradient text');
const price = E.build('pricing-three-plain', { key: 'slop-light' });
ok(/\.al-card\.al-card--accent :is\(h1/.test(price.css), 'headings on a filled card stay readable');

// ---- nothing else can use slop
const plain = E.build('hero-centered', { key: 'plain-light', copy: 'slop' });
ok(!plain.slop && !/Supercharge|Introducing/.test(textOf(plain.tree)), 'asking for slop copy on a normal style gives normal copy');
ok(!E.STYLES.some((s) => s.id === 'slop' || s.slop), 'slop is not in the styles list');
ok(E.totalDesigns() === E.LAYOUTS.length * E.STYLES.length * 2, 'slop is not in the design count');
const refuse = (fn, m) => { try { fn(); ok(false, m + ' (was allowed)'); } catch (e) { ok(true, m); } };
refuse(() => E.makeProject({ name: 'x', kind: 'web', target: 'html', style: 'slop', mode: 'light', sections: [{ layout: 'hero-centered' }] }), 'a site project in slop is refused');
refuse(() => E.promptFor(hero, {}), 'a prompt for a slop build is refused');
refuse(() => core.code('hero-centered', { style: 'slop' }), 'the API refuses style=slop');
refuse(() => core.code('hero-centered', { copy: 'slop' }), 'the API refuses copy=slop');
refuse(() => core.prompt('hero-centered', { style: 'slop' }), 'prompts refuse slop');
ok(!JSON.stringify(core.layouts({ limit: 200 })).includes('Supercharge'), 'no slop in the catalog JSON');

console.log(fails ? `\n${fails} failed` : '\nall slop tests passed');
process.exit(fails ? 1 : 0);
