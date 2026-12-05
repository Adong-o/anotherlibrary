import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import more from './_features-more.mjs';

const ICONS = ['zap', 'shield-check', 'workflow', 'chart-line', 'users', 'sliders-horizontal'];

const base = [
  {
    id: 'features-grid',
    name: 'Three column icon grid',
    blurb: 'A three column grid of feature cards, each with an icon tile, a short title and one supporting sentence.',
    tags: ['grid', 'icons', 'cards'],
    build: () => h('section', {},
      h('div.al-container.feat-inner', {},
        h('header.feat-head', {},
          h('h2.al-h2', {}, T.sec('features', 0)),
          h('p.al-lead', {}, T.lead(1))),
        h('ul.feat-grid', {}, ICONS.map((ic, i) => h('li', {},
          h('article.al-card.al-card--interactive.feat-item', {},
            h('span.al-ico', {}, icon(ic)),
            h('h3.al-h4', {}, T.feat(i).title),
            h('p.al-muted', {}, T.feat(i).body))))))),
    css: `
      padding-block: var(--al-section-y);
      .feat-inner { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .feat-head { display: grid; gap: 1rem; max-width: 42rem; }
      .feat-grid { display: grid; gap: clamp(1rem, 2vw, 1.5rem); }
      .feat-grid > li { display: grid; }
      .feat-item { display: grid; align-content: start; gap: .75rem; }
      .feat-item .al-ico { margin-bottom: .5rem; }
      @media (min-width: 40em) { .feat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .feat-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
  },
];

export default [...base, ...more];
