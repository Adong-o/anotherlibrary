import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { chart } from '../engine/parts.mjs';

const head = (i, cls = '') => h('header.stat-head', { class: cls }, h('h2.al-h2', {}, T.sec('stats', i)), h('p.al-lead', {}, T.secLead('stats', i)));
const BIG = 'font-family: var(--al-font-display); font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); line-height: 1; margin: 0;';

export default [
  {
    id: 'stats-row', name: 'Four numbers in a row',
    blurb: 'A headline over four large figures separated by hairlines; two columns on phones, four on desktop, labels sit under the numbers.',
    tags: ['numbers', 'row', 'hairline'],
    build: () => h('section', {}, h('div.al-container.stat-inner', {}, head(2),
      h('dl.stat-grid', {}, [0, 1, 2, 3].map((i) => { const s = T.stat(i); return h('div.stat-item', {}, h('dt.al-muted', {}, s.l), h('dd.stat-v', {}, s.v)); })))),
    css: `
      padding-block: var(--al-section-y);
      .stat-inner { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .stat-head { display: grid; gap: .75rem; max-width: 40rem; }
      .stat-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0; border-top: var(--al-hair) solid var(--al-border); }
      @media (min-width: 48em) { .stat-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .stat-item { display: flex; flex-direction: column-reverse; gap: .4rem; padding: 1.5rem 1rem 1.5rem 0; border-bottom: var(--al-hair) solid var(--al-border); }
      @media (min-width: 48em) { .stat-item { padding-left: 1.5rem; border-left: var(--al-hair) solid var(--al-border); } .stat-item:first-child { padding-left: 0; border-left: 0; } }
      .stat-v { ${BIG} font-size: clamp(2.25rem, 6vw, 4rem); }
    `,
    motion: `.stat-item { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .stat-item:nth-child(2) { animation-delay: .08s; } .stat-item:nth-child(3) { animation-delay: .16s; } .stat-item:nth-child(4) { animation-delay: .24s; }`,
  },
  {
    id: 'stats-split-cards', name: 'Statement with figure cards',
    blurb: 'A left-aligned statement and link next to a two-by-two grid of figure cards, each with an icon tile, so the proof reads as a second column.',
    tags: ['split', 'cards', 'icons'],
    build: () => h('section', {}, h('div.al-container.stat-inner', {},
      h('div.stat-copy', {}, h('h2.al-h2', {}, T.sec('stats', 1)), h('p.al-lead', {}, T.secLead('stats', 3)), h('a.al-link', { href: '/customers' }, T.cta(2), icon('arrow-right'))),
      h('ul.stat-cards', {}, ['users', 'globe', 'zap', 'shield-check'].map((ic, i) => { const s = T.stat(i); return h('li.al-card.stat-card', {}, h('span.al-ico', {}, icon(ic)), h('strong.stat-v', {}, s.v), h('span.al-muted', {}, s.l)); })))),
    css: `
      padding-block: var(--al-section-y);
      .stat-inner { display: grid; gap: clamp(2rem, 5vw, 3.5rem); align-items: center; }
      @media (min-width: 56em) { .stat-inner { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      .stat-copy { display: grid; gap: 1rem; justify-items: start; }
      .stat-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .stat-card { display: grid; gap: .4rem; align-content: start; padding: clamp(1rem, 3vw, 1.5rem); }
      .stat-v { ${BIG} font-size: clamp(1.75rem, 4.5vw, 2.75rem); }
    `,
  },
  {
    id: 'stats-trend-cards', name: 'Figures with trend sparklines',
    blurb: 'Three product-style stat cards that pair each figure with a delta badge and a small sparkline, for pages that want proof to look like the dashboard.',
    tags: ['trend', 'sparkline', 'cards'],
    build: () => h('section', {}, h('div.al-container.stat-inner', {}, head(5, 'stat-head--center'),
      h('ul.stat-trio', {}, [0, 1, 2].map((i) => { const s = T.stat(i); return h('li.al-card.stat-tile', {},
        h('div.stat-top', {}, h('span.al-muted', {}, s.l), h('span.al-badge.al-badge--success', {}, icon('trending-up', { size: 14 }), `+${8 + i * 5}%`)),
        h('strong.stat-v', {}, s.v), h('div.stat-spark', {}, chart(i + 1))); })))),
    css: `
      padding-block: var(--al-section-y);
      .stat-inner { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .stat-head { display: grid; gap: .75rem; }
      .stat-head--center { justify-items: center; text-align: center; max-width: 40rem; margin-inline: auto; }
      .stat-trio { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
      @media (min-width: 48em) { .stat-trio { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .stat-tile { display: grid; gap: .75rem; padding: 1.25rem; }
      .stat-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
      .stat-v { ${BIG} font-size: clamp(2rem, 5vw, 3rem); }
      .stat-spark { color: var(--al-accent); min-width: 0; }
      .stat-spark svg { display: block; width: 100%; height: auto; }
    `,
    motion: `.stat-tile { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .stat-tile:nth-child(2) { animation-delay: .1s; } .stat-tile:nth-child(3) { animation-delay: .2s; }`,
  },
  {
    id: 'stats-accent-band', name: 'Accent band with three figures',
    blurb: 'A full-width band in the accent color with three oversized figures divided by thin rules: the loudest single moment on a quiet page.',
    tags: ['band', 'accent', 'bold'],
    build: () => h('section', {}, h('div.al-container.stat-inner', {},
      h('h2.al-h2.stat-title', {}, T.sec('stats', 0)),
      h('dl.stat-line', {}, [0, 1, 2].map((i) => { const s = T.stat(i); return h('div.stat-cell', {}, h('dt', {}, s.l), h('dd.stat-v', {}, s.v)); })))),
    css: `
      padding-block: var(--al-section-y);
      background: var(--al-accent); color: var(--al-accent-fg);
      .stat-inner { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .stat-title { margin: 0; max-width: 24ch; }
      .stat-line { display: grid; margin: 0; border-top: var(--al-hair) solid color-mix(in oklab, var(--al-accent-fg) 35%, transparent); }
      @media (min-width: 48em) { .stat-line { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .stat-cell { display: flex; flex-direction: column-reverse; gap: .4rem; padding: 1.5rem 1rem 1.5rem 0; border-bottom: var(--al-hair) solid color-mix(in oklab, var(--al-accent-fg) 35%, transparent); }
      @media (min-width: 48em) { .stat-cell { padding-left: 1.5rem; border-bottom: 0; border-left: var(--al-hair) solid color-mix(in oklab, var(--al-accent-fg) 35%, transparent); } .stat-cell:first-child { padding-left: 0; border-left: 0; } }
      .stat-v { ${BIG} font-size: clamp(2.75rem, 8vw, 5.5rem); }
    `,
    motion: `.stat-cell { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; } .stat-cell:nth-child(2) { animation-delay: .1s; } .stat-cell:nth-child(3) { animation-delay: .2s; }`,
  },
];
