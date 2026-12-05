import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { checkList } from '../engine/parts.mjs';
import more from './_pricing-more.mjs';

const base = [
  {
    id: 'pricing-tiers-toggle',
    name: 'Three tiers with billing toggle',
    blurb: 'Three pricing tiers with a monthly and yearly billing toggle, a highlighted plan and a checklist of inclusions.',
    tags: ['tiers', 'toggle', 'highlighted', 'css-only'],
    build: (c) => h('section', {},
      h('div.al-container.price-inner', {},
        h('header.price-head', {},
          h('h2.al-h2', {}, T.sec('pricing', 0)),
          h('p.al-lead', {}, T.secLead('pricing', 0)),
          h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Billing period' },
            h('label', {}, h('input', { type: 'radio', name: c.id('billing'), value: 'monthly', checked: true }), h('span', {}, 'Monthly')),
            h('label', {}, h('input', { type: 'radio', name: c.id('billing'), value: 'yearly' }), h('span', {}, 'Yearly, save 20%')))),
        h('div.price-grid', {}, [0, 1, 2].map((i) => {
          const t = T.tier(i);
          const pop = i === 1;
          return h('article', { class: ['al-card', 'price-card', pop && 'price-card--pop'] },
            h('header.price-card-head', {},
              h('h3.al-h4', {}, t.name),
              pop ? h('span.al-badge.al-badge--solid', {}, 'Most popular') : null),
            h('p.price-amount', {},
              h('span.price-cur', {}, '$'),
              h('span.price-num.price-m', {}, t.price[0]),
              h('span.price-num.price-y', {}, t.price[1]),
              h('span.al-muted.price-per', {}, '/ month')),
            h('p.al-muted', {}, t.blurb),
            h('a', { class: ['al-btn', 'al-btn--block', pop ? 'al-btn--primary' : 'al-btn--secondary'], href: '#start' }, i === 0 ? 'Start for free' : `Choose ${t.name}`),
            h('hr.al-divider'),
            checkList(t.features));
        })))),
    css: `
      padding-block: var(--al-section-y);
      .price-inner { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .price-head { display: grid; justify-items: center; gap: 1rem; text-align: center; }
      .price-head .al-lead { max-width: 36rem; }
      .price-head .al-seg { margin-top: .5rem; }
      .price-grid { display: grid; gap: 1.25rem; align-items: stretch; }
      .price-card { display: grid; align-content: start; gap: 1rem; }
      .price-card--pop { border-color: var(--al-accent); }
      .price-card-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; min-height: 1.75rem; }
      .price-amount { display: flex; align-items: baseline; gap: .15rem; }
      .price-num { font: var(--al-h-weight) clamp(2.5rem, 2rem + 2vw, 3.5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .price-cur { align-self: flex-start; margin-top: .45rem; font-size: 1.25rem; font-weight: 600; }
      .price-per { margin-inline-start: .35rem; font-size: .9375rem; }
      .price-y { display: none; }
      .price-inner:has(input[value="yearly"]:checked) .price-y { display: inline; }
      .price-inner:has(input[value="yearly"]:checked) .price-m { display: none; }
      @media (min-width: 56em) { .price-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
  },
];

export default [...base, ...more];
