// Contribute: one file per design, checked before it is sent. The flow, a ready-made brief for an AI assistant, and the categories that need designs most.
import { el, ico, copyText, slug } from '../util.mjs';
import { href } from '../router.mjs';
import { SITE } from '../config.mjs';
import { codeBlock } from '../ui/code.mjs';
import { LAYOUTS, FAMILIES } from '../../src/engine/index.mjs';
import { GROUPS } from '../../src/layouts/families.mjs';
import { contributionBrief } from '../../src/engine/brief.mjs';

const EXAMPLE = `// src/layouts/contrib/hero-ticker.mjs   (npm run new:design -- hero-ticker "Hero with a ticker" writes this file)
import { h } from '../../engine/tree.mjs';
import { T } from '../../engine/copy.mjs';

export default {
  id: 'hero-ticker',                          // starts with its category
  name: 'Hero with a ticker',
  blurb: 'A left aligned headline over a slow ticker of customer names, for products that sell on trust.',
  tags: ['hero', 'ticker', 'social proof'],
  build: (c) => h('section', {},              // one tree: it becomes HTML, React, Svelte, PHP, Leptos...
    h('div.al-container.hero-in', {},
      h('h1.al-h1', {}, T.h1(0)),
      h('p.al-lead', {}, T.lead(0)),
      h('div.hero-actions', {},
        h('a.al-btn.al-btn--primary', { href: '/signup' }, T.cta(0)),
        h('a.al-btn', { href: '#features' }, T.cta(4))))),
  css: \`
    padding-block: var(--al-section-y);       /* tokens only: no hard coded colors */
    .hero-in { display: grid; gap: 1.25rem; justify-items: start; }
    .hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
  \`,
};`;

const FLOW = [
  ['Pick a category', 'Every design belongs to one. npm run new:design -- --list shows them all, and the board below shows where we are thin.'],
  ['Scaffold the file', 'npm run new:design -- hero-ticker "Hero with a ticker" writes one file, src/layouts/contrib/hero-ticker.mjs. It registers itself, so pull requests never collide.'],
  ['Build it', 'Write the tree and the CSS (below), or give the brief on this page to an AI assistant and paste its answer into the file.'],
  ['Check it', 'npm run check -- --layouts hero-ticker lints it, builds every code target and tests four screen widths in every style.'],
  ['Compare it', 'npm run similar -- --id hero-ticker, or paste the HTML and CSS into the design checker. The closest designs we have appear beside yours.'],
  ['Send it', 'Open a pull request. The template asks for the closest matches. Say what is different about yours, in what people see.'],
];

const RULES = [
  'Original work only. Do not copy a brand, a paid kit or another library. No logos or trademarks.',
  'Responsive from 320px up, fluid by default, 44px touch targets, visible focus, 4.5:1 text contrast.',
  'Colors, radius, shadow and fonts come from tokens (--al-*), never hard coded.',
  'Different structure, not different color: styles already handle color, type and shape.',
  'Native elements first (details, dialog, Popover API) and no script unless the interaction needs it.',
  'Animated layouts keep all motion in one block at the end of the CSS and respect reduced motion.',
];

const count = (fid) => LAYOUTS.reduce((n, l) => n + (l.family === fid ? 1 : 0), 0);

export default function page() {
  const code = codeBlock({ files: [{ name: 'src/layouts/contrib/hero-ticker.mjs', lang: 'js', code: EXAMPLE }] });

  // ---- brief generator
  const sel = el('select.select', { id: 'ct-cat', onchange: draw },
    GROUPS.map((g) => el('optgroup', { label: g.name }, FAMILIES.filter((f) => f.group === g.id).map((f) => el('option', { value: f.id }, `${f.name} (${count(f.id)} now)`)))));
  const idea = el('input.input', { id: 'ct-idea', type: 'text', maxlength: '120', placeholder: 'A hero with a slow ticker of customer names', oninput: draw });
  const out = el('textarea.textarea.ct__brief', { readonly: true, rows: 10, 'aria-label': 'Brief for an AI assistant', onfocus: (e) => e.target.select() });
  function draw() {
    const family = FAMILIES.find((f) => f.id === sel.value) || FAMILIES[0];
    const words = idea.value.trim();
    const tail = slug(words).split('-').slice(0, 3).join('-') || 'new-idea';
    const id = `${family.id}-${tail}`;
    const name = words ? words.replace(/^(a|an|the)\s+/i, '').split(/\s+/).slice(0, 4).join(' ').replace(/^./, (c) => c.toUpperCase()) : 'New idea';
    out.value = contributionBrief({ family, id, name, idea: words, existing: LAYOUTS.filter((l) => l.family === family.id) });
  }
  const pickCategory = (fid) => { sel.value = fid; draw(); document.getElementById('ct-brief').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); idea.focus({ preventScroll: true }); };

  // ---- the board of categories that need designs
  const thin = FAMILIES.map((f) => ({ f, n: count(f.id) })).filter((x) => x.n <= 3);
  const board = GROUPS.map((g) => ({ g, items: thin.filter((x) => x.f.group === g.id).sort((a, b) => a.n - b.n || a.f.name.localeCompare(b.f.name)) })).filter((x) => x.items.length);
  const wanted = el('div.ct__wanted', board.map(({ g, items }) => el('div.ct__grp',
    el('h3.h5', g.name, el('span.muted', ` · ${items.length}`)),
    el('div.chips', items.slice(0, 40).map(({ f, n }) => el('button.chip', { type: 'button', title: n ? `${n} so far` : 'No designs yet', onclick: () => pickCategory(f.id) }, f.name, el('span.count', n ? String(n) : 'new')))),
    items.length > 40 && el('p.muted', `and ${items.length - 40} more. Run npm run new:design -- --list for all of them.`))));

  draw();
  return {
    title: 'Contribute',
    el: el('div.container.page',
      el('header.page__head', el('p.eyebrow', 'Contribute'), el('h1.h1', 'Add a design in an afternoon.'),
        el('p.lead', 'A design is one file: a tree of elements and a CSS string. The engine turns it into every language, the checks test it, and the design checker tells you whether we already have something like it.')),
      el('div.contrib',
        el('div.contrib__main',
          el('section.page__sec', el('h2.h3', 'Six steps'), el('ol.steps', FLOW.map(([t, d]) => el('li', el('b', t), el('p', d))))),
          el('section.page__sec#ct-brief', el('h2.h3', 'A brief for your AI assistant'),
            el('p.muted', 'Pick a category and say what you want. We write the brief: the rules, the file format and every design already in that category, so the assistant builds something new. Paste the answer into the scaffolded file.'),
            el('div.ct__form',
              el('div.field', el('label', { for: 'ct-cat' }, 'Category'), sel),
              el('div.field', el('label', { for: 'ct-idea' }, 'What to design (optional)'), idea)),
            out,
            el('div.page__btns',
              el('button.btn.btn--primary', { type: 'button', onclick: () => copyText(out.value, 'Brief copied. Paste it into your AI assistant.') }, ico('copy', 16), 'Copy the brief'),
              el('a.btn.btn--ghost', { href: href('/check') }, ico('scan-search', 16), 'Check a design'))),
          el('section.page__sec', el('h2.h3', 'Where we need designs'), el('p.muted', 'Categories with three designs or fewer. Pick one and the brief above fills itself in.'), wanted),
          el('section.page__sec', el('h2.h3', 'A whole design'), el('p.muted', 'This is a complete, working design file.'), code.el)),
        el('aside.contrib__side',
          el('section.card', el('h2.h4', 'Do we already have it?'),
            el('p.muted', 'Paste your HTML and CSS and see the closest designs in the library beside yours, with a live preview of each.'),
            el('div.page__btns', el('a.btn.btn--primary', { href: href('/check') }, ico('scan-search', 16), 'Open the design checker'))),
          el('section.card', el('h2.h4', 'What every design must meet'), el('ul.ticks', RULES.map((r) => el('li', ico('check', 16), el('span', r))))),
          el('section.card', el('h2.h4', 'Other ways to help'), el('ul.ticks',
            ['A new style (surfaces, type and shape) with a palette that passes npm run audit', 'A curated colorway', 'A fix, a better prompt or a clearer doc', 'A new export target'].map((r) => el('li', ico('plus', 16), el('span', r))))),
          el('section.card', el('h2.h4', 'Talk to us'),
            el('p.muted', 'Questions, bugs and ideas are welcome.'),
            el('div.page__btns', el('a.btn.btn--primary', { href: SITE.repo, target: '_blank', rel: 'noopener' }, ico('code-xml', 16), 'GitHub'), el('a.btn.btn--ghost', { href: SITE.links.email.href }, ico('mail', 16), 'Email')),
            el('p.muted', el('a', { href: href('/docs/responsive') }, 'Responsive rules'), ' · ', el('a', { href: href('/credits') }, 'Declaration')))))),
  };
}
