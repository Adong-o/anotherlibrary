// Comparison: us vs typical tools, before and after cards, photo before and after, grouped plan matrix, pros and cons.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { checkList } from '../engine/parts.mjs';

const yes = h('span.cmp-yes', {}, icon('check', { size: 18 }), h('span.al-sr', {}, 'Included'));
const no = h('span.cmp-no', {}, icon('minus', { size: 18 }), h('span.al-sr', {}, 'Not included'));
const mark = (v) => (v ? yes : no);
const head = (i) => h('header.cmp-head', {}, h('h2.al-h2', {}, T.sec('compare', i)), h('p.al-lead', {}, T.secLead('compare', i)));
const HEAD = '.cmp-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .cmp-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .cmp-head > * { margin: 0; }';
const MARKS = '.cmp-yes, .cmp-no { display: inline-grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 50%; } .cmp-yes { background: var(--al-accent-soft); color: var(--al-accent-ink); } .cmp-no { color: var(--al-muted); }';
const ROWS = [['Unlimited projects', 1, 1], ['Real time collaboration', 1, 0], ['Built in automations', 1, 0], ['Single sign-on', 1, 1], ['Audit log and exports', 1, 0], ['Priority support', 1, 0]];
const GROUPS = [['Core', [['Projects', 1, 1, 1], ['Collaboration', 1, 1, 1], ['Automations', 0, 1, 1]]], ['Security', [['Single sign-on', 0, 1, 1], ['Audit log', 0, 0, 1], ['Data residency', 0, 0, 1]]], ['Support', [['Email support', 1, 1, 1], ['Priority queue', 0, 1, 1], ['Named manager', 0, 0, 1]]]];
const PLANS = ['Starter', 'Team', 'Business'];

export default [
  {
    id: 'compare-us-vs-them', name: 'Us versus typical tools',
    blurb: 'A two-column table where our column is tinted and the other is generic, with check and minus marks for six capabilities. Scrolls inside its frame on narrow screens, never the page.',
    tags: ['table', 'versus', 'checks', 'highlight'],
    build: () => h('section', {}, h('div.al-container.cmp-wrap', {}, head(1),
      h('div.cmp-scroll', {}, h('table.cmp-table', {}, h('caption.al-sr', {}, 'Feature comparison'),
        h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Capability'), h('th.cmp-us', { scope: 'col' }, T.brand), h('th', { scope: 'col' }, 'Typical tools'))),
        h('tbody', {}, ROWS.map(([t, a, b]) => h('tr', {}, h('th', { scope: 'row' }, t), h('td.cmp-us', {}, mark(a)), h('td', {}, mark(b))))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${MARKS}
      .cmp-scroll { position: relative; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .cmp-table { width: 100%; min-width: 30rem; border-collapse: collapse; text-align: center; }
      .cmp-table th, .cmp-table td { padding: 1rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .cmp-table tbody tr:last-child > * { border-bottom: 0; }
      .cmp-table thead th { color: var(--al-muted); font-size: .875rem; font-weight: 600; } .cmp-table tbody th { text-align: start; font-weight: 500; }
      .cmp-us { background: var(--al-accent-soft); } .cmp-table thead th.cmp-us { color: var(--al-accent-ink); }
    `,
  },
  {
    id: 'compare-before-after-cards', name: 'Before and after cards',
    blurb: 'Two cards side by side: the old way with muted crosses and the new way with accent checks and a stronger border. Makes the switch obvious without a table; stacks on phones.',
    tags: ['before-after', 'cards', 'lists', 'two-column'],
    build: () => h('section', {}, h('div.al-container.cmp-wrap', {}, head(0),
      h('div.cmp-pair', {},
        h('article.al-card.cmp-old', {}, h('h3.al-h4', {}, 'Without us'), h('ul.cmp-list', {}, ['Updates scattered across five tools', 'Status meetings every Monday', 'Reports built by hand', 'Nobody sure what is shipping'].map((t) => h('li', {}, h('span.cmp-no', {}, icon('x', { size: 16 })), t)))),
        h('article.al-card.al-card--outline.cmp-new', {}, h('h3.al-h4', {}, `With ${T.brand}`), h('ul.cmp-list', {}, ['One place for every project', 'Live status for everyone', 'Reports that write themselves', 'Clear owners and dates'].map((t) => h('li', {}, h('span.cmp-yes', {}, icon('check', { size: 16 })), t))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${MARKS}
      .cmp-pair { display: grid; gap: 1.25rem; } @media (min-width: 48em) { .cmp-pair { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .cmp-old, .cmp-new { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 1.25rem; min-width: 0; padding: clamp(1.5rem, 4vw, 2.25rem); } .cmp-old h3, .cmp-new h3 { margin: 0; }
      .cmp-old { background: var(--al-surface-2); color: var(--al-muted); } .cmp-new { border: 2px solid var(--al-accent); }
      .cmp-list { display: grid; gap: .9rem; margin: 0; padding: 0; list-style: none; } .cmp-list li { display: flex; align-items: center; gap: .75rem; }
      .cmp-list .cmp-yes, .cmp-list .cmp-no { flex: none; width: 1.5rem; height: 1.5rem; }
    `,
  },
  {
    id: 'compare-photo-before-after', name: 'Before and after photos',
    blurb: 'Two photographs of the same kind of space, labelled Before and After, with a short caption and an action underneath. For renovation, cleaning, landscaping and other visual work.',
    tags: ['photo', 'before-after', 'renovation', 'portfolio'],
    build: () => h('section', {}, h('div.al-container.cmp-wrap', {}, head(2),
      h('div.cmp-photos', {}, [['renovation', 1, 'Before'], ['interior', 2, 'After']].map(([theme, n, label]) => h('figure.cmp-fig', {}, photo({ theme, n, ratio: '4 / 3', sizes: '(min-width: 48em) 46vw, 100vw' }), h('figcaption.al-badge', { class: label === 'After' ? 'al-badge--solid' : undefined }, label)))),
      h('div.cmp-foot', {}, h('p.al-muted', {}, T.p(1)), h('a.al-btn.al-btn--primary', { href: '#quote' }, T.cta(2), icon('arrow-right'))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .cmp-photos { display: grid; gap: 1rem; } @media (min-width: 48em) { .cmp-photos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; } }
      .cmp-fig { position: relative; min-width: 0; margin: 0; } .cmp-fig .al-badge { position: absolute; inset: .85rem auto auto .85rem; z-index: 4; }
      .cmp-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1rem 1.5rem; } .cmp-foot p { margin: 0; max-width: 34rem; text-align: center; }
    `,
    motion: '.cmp-fig { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; } .cmp-fig:nth-child(2) { animation-delay: .12s; }',
  },
  {
    id: 'compare-grouped-matrix', name: 'Grouped plan matrix',
    blurb: 'Three plans across the top and capabilities grouped under Core, Security and Support, with a sticky first column so labels stay visible while the table scrolls sideways on phones.',
    tags: ['matrix', 'grouped', 'sticky-column', 'plans'],
    build: () => h('section', {}, h('div.al-container.cmp-wrap', {}, head(2),
      h('div.cmp-scroll', {}, h('table.cmp-table', {}, h('caption.al-sr', {}, 'Plan comparison'),
        h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, h('span.al-sr', {}, 'Capability')), PLANS.map((p, i) => h('th', { scope: 'col', class: i === 1 ? 'cmp-pop' : undefined }, p)))),
        GROUPS.map(([g, rows]) => h('tbody', {}, h('tr.cmp-group', {}, h('th', { scope: 'colgroup', colspan: '4' }, g)),
          rows.map(([t, a, b, c]) => h('tr', {}, h('th', { scope: 'row' }, t), [a, b, c].map((v, i) => h('td', { class: i === 1 ? 'cmp-pop' : undefined }, mark(v))))))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${MARKS}
      .cmp-scroll { position: relative; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .cmp-table { width: 100%; min-width: 34rem; border-collapse: separate; border-spacing: 0; text-align: center; }
      .cmp-table th, .cmp-table td { padding: .9rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .cmp-table thead th { font-size: .9375rem; font-weight: 700; } .cmp-table tbody th[scope=row] { position: sticky; inset-inline-start: 0; z-index: 2; background: var(--al-bg); text-align: start; font-weight: 500; white-space: nowrap; }
      .cmp-group th { background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; letter-spacing: .06em; text-align: start; text-transform: uppercase; }
      .cmp-pop { background: var(--al-accent-soft); }
    `,
  },
  {
    id: 'compare-pros-cons', name: 'Honest pros and cons',
    blurb: 'Two plain lists, what you get and what to know, with a verdict card beneath that says who it suits and who should look elsewhere. Builds trust by admitting limits.',
    tags: ['pros-cons', 'honest', 'verdict', 'lists'],
    build: () => h('section', {}, h('div.al-container.cmp-wrap', {}, head(3),
      h('div.cmp-pair', {},
        h('div.cmp-col', {}, h('h3.al-h4', {}, icon('circle-check', { size: 22 }), 'What you get'), checkList([T.feat(0).title, T.feat(1).title, T.feat(2).title, T.feat(3).title])),
        h('div.cmp-col', {}, h('h3.al-h4', {}, icon('circle-alert', { size: 22 }), 'Worth knowing'), h('ul.cmp-list', {}, ['No on-premise option yet', 'Advanced reports need the Business plan', 'Mobile app is read and comment only'].map((t) => h('li', {}, icon('minus', { size: 16 }), t))))),
      h('div.al-card.al-card--flat.cmp-verdict', {}, h('b', {}, 'Our honest take'), h('p.al-muted', {}, T.p(2))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .cmp-pair { display: grid; gap: clamp(1.5rem, 4vw, 3rem); } @media (min-width: 48em) { .cmp-pair { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .cmp-col { display: grid; align-content: start; gap: 1.1rem; min-width: 0; padding-top: 1.25rem; border-top: calc(var(--al-hair) * 2) solid var(--al-fg); }
      .cmp-col h3 { display: flex; align-items: center; gap: .6rem; margin: 0; } .cmp-col:first-child h3 .al-icon { color: var(--al-accent-ink); } .cmp-col:last-child h3 .al-icon { color: var(--al-muted); }
      .cmp-list { display: grid; gap: .9rem; margin: 0; padding: 0; list-style: none; } .cmp-list li { display: flex; align-items: center; gap: .75rem; color: var(--al-muted); } .cmp-list .al-icon { flex: none; }
      .cmp-verdict { display: grid; gap: .5rem; max-width: 46rem; margin-inline: auto; text-align: center; } .cmp-verdict p { margin: 0; }
    `,
  },
];
