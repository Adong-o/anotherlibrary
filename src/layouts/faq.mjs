import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import more from './_faq-more.mjs';

const base = [
  {
    id: 'faq-accordion',
    name: 'Single column accordion',
    blurb: 'A single column of questions that open and close with native details elements, no JavaScript required.',
    tags: ['accordion', 'details', 'centered'],
    build: (c) => h('section', {},
      h('div.al-container.al-container--narrow.faq-inner', {},
        h('header.faq-head', {},
          h('h2.al-h2', {}, T.sec('faq', 0)),
          h('p.al-lead', {}, T.secLead('faq', 0))),
        h('div.faq-list', {}, [0, 1, 2, 3, 4].map((i) =>
          h('details.faq-item', { name: c.id('faq'), open: i === 0 },
            h('summary.faq-q', {}, h('span', {}, T.q(i)), icon('plus')),
            h('div.faq-a', {}, h('p.al-muted', {}, T.a(i)))))))),
    css: `
      padding-block: var(--al-section-y);
      .faq-inner { display: grid; gap: clamp(2rem, 5vw, 3rem); }
      .faq-head { display: grid; gap: 1rem; text-align: center; justify-items: center; }
      .faq-list { border-top: var(--al-hair) solid var(--al-border); }
      .faq-item { border-bottom: var(--al-hair) solid var(--al-border); }
      .faq-q { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 1.25rem; list-style: none; cursor: pointer; font-size: 1.0625rem; font-weight: 600; line-height: 1.4; }
      .faq-q::-webkit-details-marker { display: none; }
      .faq-q .al-icon { color: var(--al-muted); transition: rotate .25s ease, color .25s ease; }
      .faq-q:hover .al-icon { color: var(--al-fg); }
      .faq-item[open] .faq-q .al-icon { rotate: 45deg; color: var(--al-accent-ink); }
      .faq-a { padding-bottom: 1.5rem; max-width: 60ch; }
    `,
  },
];

export default [...base, ...more];
