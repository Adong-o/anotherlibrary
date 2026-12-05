// Feature sections: alternating rows, bento, sticky list, tabbed showcase, numbered columns, photo cards, checklist, flanking mock, divider list.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { mock, checkList, avatars } from '../engine/parts.mjs';

const IC = ['zap', 'shield-check', 'workflow', 'chart-line', 'users', 'sliders-horizontal', 'plug', 'bell', 'lock', 'layers'];
const f = (i) => T.feat(i);
const head = (i) => h('header.feat-head', {}, h('h2.al-h2', {}, T.sec('features', i)), h('p.al-lead', {}, T.secLead('features', i)));
const HEAD = '.feat-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } .feat-head { display: grid; gap: 1rem; max-width: 42rem; } .feat-head > * { margin: 0; }';
const SPLIT = '.feat-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; } @media (min-width: 56em) { .feat-split { grid-template-columns: minmax(0, .9fr) minmax(0, 1.3fr); } .feat-intro { position: sticky; top: 2rem; } } .feat-intro { display: grid; justify-items: start; gap: 1.1rem; min-width: 0; } .feat-intro > * { margin: 0; }';
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; } ${sel}:nth-child(5) { animation-delay: .32s; } ${sel}:nth-child(6) { animation-delay: .4s; }`;
const learn = (i) => h('a.al-link', { href: `#feature-${i + 1}` }, 'Learn more', icon('arrow-right', { size: 16 }));

const ROWS = [['dashboard', 'Insights'], ['board', 'Planning'], ['chart', 'Reporting']];
const TABS = [['dashboard', 'chart-line'], ['chart', 'bell'], ['board', 'workflow'], ['calendar', 'calendar-check']];
const TAB_CSS = TABS.map((_, i) => { const n = i + 1; return `
      .feat-show:has(.feat-r${n}:checked) .feat-pane--${n} { display: block; }
      .feat-show:has(.feat-r${n}:checked) .feat-pick:nth-child(${n}) { border-color: var(--al-accent); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
      .feat-show:has(.feat-r${n}:focus-visible) .feat-pick:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');
const PHOTOS = [['workspace', 1], ['coworking', 2], ['office', 4]];
const ALL = ['Unlimited projects', 'Real time collaboration', 'Roles and permissions', 'Audit log and exports', 'Single sign-on', 'Priority support', 'API and webhooks', 'Version history', 'Two-factor sign-in', 'Custom domains', 'Automations', 'Data residency options'];

export default [
  {
    id: 'features-alternating', name: 'Alternating rows with product views',
    blurb: 'Three feature rows that swap sides: kicker, headline, short copy, three checks and a link on one side, a product view on the other. The product view comes first on phones.',
    tags: ['alternating', 'product', 'checklist', 'rows'],
    build: () => h('section', {}, h('div.al-container.feat-stack', {}, ROWS.map(([kind, kicker], i) => h('article.feat-row', {},
      h('div.feat-copy', {}, h('p.al-kicker', {}, kicker), h('h3.al-h2', {}, f(i).title), h('p.al-lead', {}, f(i).body), checkList([f(i + 3).title, f(i + 4).title, f(i + 5).title]), learn(i)),
      h('div.feat-media', {}, mock(kind, { title: 'app.example.com', seed: i })))))),
    css: `
      padding-block: var(--al-section-y);
      .feat-stack { display: grid; gap: clamp(3.5rem, 9vw, 6.5rem); }
      .feat-row { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: center; }
      .feat-copy { display: grid; justify-items: start; gap: 1rem; min-width: 0; } .feat-copy > * { margin: 0; }
      .feat-copy .al-h2 { font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2.25rem); }
      .feat-media { order: -1; min-width: 0; }
      @media (min-width: 56em) { .feat-row { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(3rem, 7vw, 6rem); } .feat-media { order: 0; } .feat-row:nth-child(even) .feat-media { order: -1; } }
    `,
    motion: '.feat-media { animation: rise .9s .1s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'features-bento', name: 'Bento grid',
    blurb: 'Six tiles of different sizes in one grid: a chart tile, an uptime stat, two icon tiles, a collaboration tile and a list view. Four columns on desktop, two on tablets, one on phones.',
    tags: ['bento', 'tiles', 'mixed-size', 'product'],
    build: () => h('section', {}, h('div.al-container.feat-wrap', {}, head(1),
      h('div.feat-bento', {},
        h('article.al-card.feat-tile.feat-tile--a', {}, h('div.feat-shot', {}, mock('chart', { bare: true, seed: 2 })), h('h3.al-h4', {}, f(3).title), h('p.al-muted', {}, f(3).body)),
        h('article.al-card.feat-tile.feat-tile--b', {}, h('p.feat-big', {}, '99.99%'), h('p.al-small.al-muted', {}, 'uptime across the last twelve months')),
        h('article.al-card.feat-tile', {}, h('span.al-ico', {}, icon('shield-check')), h('h3.al-h4', {}, f(1).title), h('p.al-muted', {}, f(1).body)),
        h('article.al-card.feat-tile.feat-tile--d', {}, avatars(4, 1), h('h3.al-h4', {}, f(5).title), h('p.al-muted', {}, f(5).body)),
        h('article.al-card.feat-tile.feat-tile--e', {}, h('span.al-ico', {}, icon('plug')), h('h3.al-h4', {}, f(2).title), h('p.al-muted', {}, f(2).body)),
        h('article.al-card.feat-tile.feat-tile--f', {}, h('div.feat-shot', {}, mock('list', { bare: true, seed: 1 })), h('h3.al-h4', {}, f(4).title), h('p.al-muted', {}, f(4).body))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-bento { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; }
      .feat-tile { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .7rem; min-width: 0; } .feat-tile > * { margin: 0; }
      .feat-tile .al-ico { margin-bottom: .35rem; }
      .feat-shot { max-height: 15rem; margin-bottom: .6rem; overflow: hidden; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); }
      .feat-big { color: var(--al-accent-ink); font: var(--al-h-weight) clamp(2rem, 15cqw, 3.5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .feat-tile--b { align-content: center; container-type: inline-size; }
      @media (min-width: 40em) { .feat-bento { grid-template-columns: repeat(2, minmax(0, 1fr)); } .feat-tile--a, .feat-tile--d { grid-column: span 2; } }
      @media (min-width: 64em) {
        .feat-bento { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        .feat-tile--a { grid-column: 1 / span 2; grid-row: 1 / span 2; } .feat-tile--d { grid-column: 3 / span 2; } .feat-tile--e { grid-column: span 2; } .feat-tile--f { grid-column: span 2; }
        .feat-tile--a .feat-shot { max-height: 18rem; }
      }
    `,
    motion: RISE('.feat-tile'),
  },
  {
    id: 'features-sticky-list', name: 'Sticky intro with feature list',
    blurb: 'A pinned heading, lead and primary action on the left while six features with icon tiles scroll in a hairline-divided list on the right. Becomes one column on phones.',
    tags: ['two-column', 'sticky', 'list', 'icons'],
    build: () => h('section', {}, h('div.al-container.feat-split', {},
      h('div.feat-intro', {}, h('h2.al-h2', {}, T.sec('features', 1)), h('p.al-lead', {}, T.secLead('features', 2)), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0), icon('arrow-right'))),
      h('ul.feat-list', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.feat-li', {}, h('span.al-ico', {}, icon(IC[i])), h('div.feat-li__text', {}, h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body))))))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT}
      .feat-list { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); min-width: 0; }
      .feat-li { display: flex; gap: 1.1rem; padding-block: 1.5rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .feat-li .al-ico { flex: none; } .feat-li__text { display: grid; gap: .4rem; min-width: 0; } .feat-li__text > * { margin: 0; }
    `,
    motion: RISE('.feat-li'),
  },
  {
    id: 'features-tabs-showcase', name: 'Tabbed product showcase',
    blurb: 'Four selectable features on the left; picking one swaps the product view on the right. Pure CSS with radio inputs, so it works without a script and by keyboard. Stacks on phones.',
    tags: ['tabs', 'showcase', 'radio', 'product'],
    build: (c) => h('section', {}, h('div.al-container.feat-wrap.feat-show', {},
      TABS.map((_, i) => h(`input.al-sr.feat-r${i + 1}`, { type: 'radio', name: c.id('show'), id: c.id(`s${i}`), checked: i === 0 })),
      head(0),
      h('div.feat-show__grid', {},
        h('div.feat-picks', { role: 'group', 'aria-label': 'Features' }, TABS.map(([, ic], i) => h('label.feat-pick', { for: c.id(`s${i}`) },
          h('span.al-ico', {}, icon(ic)), h('span.feat-pick__text', {}, h('b', {}, f(i).title), h('span.al-small.al-muted', {}, f(i).body))))),
        h('div.feat-stage', {}, TABS.map(([kind], i) => h(`div.feat-pane.feat-pane--${i + 1}`, {}, mock(kind, { title: 'app.example.com', seed: i }))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-show { position: relative; }
      .feat-show__grid { display: grid; gap: 1.25rem; align-items: start; } @media (min-width: 56em) { .feat-show__grid { grid-template-columns: minmax(0, .8fr) minmax(0, 1.35fr); gap: 2rem; } }
      .feat-picks { display: grid; gap: .6rem; min-width: 0; }
      .feat-pick { display: flex; gap: 1rem; align-items: flex-start; min-height: 3.5rem; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); cursor: pointer; transition: border-color .15s ease, background-color .15s ease; }
      .feat-pick:hover { border-color: var(--al-border-strong); } .feat-pick .al-ico { flex: none; }
      .feat-pick__text { display: grid; gap: .25rem; min-width: 0; }
      .feat-stage { min-width: 0; } .feat-pane { display: none; }
      ${TAB_CSS}
    `,
    motion: '.feat-pane { animation: fade .35s ease both; }',
  },
  {
    id: 'features-numbered', name: 'Numbered columns',
    blurb: 'Four short columns, each under a thick rule with a large display numeral, a title and a sentence. Editorial and quiet; four columns on desktop, two on tablets, one on phones.',
    tags: ['numbered', 'columns', 'editorial', 'minimal'],
    build: () => h('section', {}, h('div.al-container.feat-wrap', {}, head(2),
      h('ol.feat-num', {}, [0, 1, 2, 3].map((i) => h('li', {}, h('span.feat-n', {}, `0${i + 1}`), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-num { display: grid; gap: 2.25rem 2rem; margin: 0; padding: 0; list-style: none; }
      @media (min-width: 40em) { .feat-num { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .feat-num { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .feat-num > li { display: grid; align-content: start; gap: .65rem; min-width: 0; padding-top: 1.25rem; border-top: calc(var(--al-hair) * 2) solid var(--al-fg); } .feat-num p { margin: 0; }
      .feat-n { color: var(--al-accent-ink); font: var(--al-h-weight) clamp(2rem, 1.5rem + 2vw, 3rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); font-variant-numeric: tabular-nums; }
    `,
    motion: RISE('.feat-num > li'),
  },
  {
    id: 'features-photo-cards', name: 'Photo cards',
    blurb: 'Three cards that each lead with a photograph, then a title, one sentence and a learn-more link. Good when the features are about people and places, not screens.',
    tags: ['photo', 'cards', 'three-up', 'links'],
    build: () => h('section', {}, h('div.al-container.feat-wrap', {}, head(1),
      h('div.feat-pcs', {}, PHOTOS.map(([theme, n], i) => h('article.al-card.feat-pc', {},
        photo({ theme, n, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 56em) 30vw, 100vw' }),
        h('div.feat-pc__body', {}, h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body), learn(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-pcs { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .feat-pcs { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .feat-pc { display: grid; grid-template-rows: auto 1fr; min-width: 0; padding: 0; overflow: hidden; }
      .feat-pc__body { display: grid; align-content: start; justify-items: start; gap: .75rem; padding: 1.35rem 1.5rem 1.6rem; } .feat-pc__body > * { margin: 0; }
    `,
    motion: RISE('.feat-pc'),
  },
  {
    id: 'features-checklist-card', name: 'Everything included checklist',
    blurb: 'A pinned pitch with a plans link on the left and one card holding twelve included features as a two-column checklist on the right. Answers what do I get without a pricing table.',
    tags: ['checklist', 'included', 'two-column', 'card'],
    build: () => h('section', {}, h('div.al-container.feat-split', {},
      h('div.feat-intro', {}, h('h2.al-h2', {}, 'Everything is included'), h('p.al-lead', {}, T.lead(1)), h('a.al-btn.al-btn--primary', { href: '#plans' }, 'Compare plans', icon('arrow-right'))),
      h('div.al-card.feat-all', {}, checkList(ALL, { class: 'feat-all__list' })))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT}
      .feat-all { min-width: 0; padding: clamp(1.5rem, 4vw, 2.5rem); }
      .feat-all__list { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem 2rem; margin: 0; }
      @media (min-width: 40em) { .feat-all__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    `,
  },
  {
    id: 'features-flanking-phone', name: 'Phone between two columns',
    blurb: 'A phone view in the middle with three features either side: right-aligned on the left, left-aligned on the right. The phone moves above and the columns pair up on smaller screens.',
    tags: ['symmetric', 'phone', 'mobile-app', 'three-column'],
    build: () => h('section', {}, h('div.al-container.feat-wrap', {}, head(0),
      h('div.feat-fl', {},
        h('ul.feat-fl__col', {}, [0, 1, 2].map((i) => h('li', {}, h('span.al-ico', {}, icon(IC[i])), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body)))),
        h('div.feat-fl__media', {}, mock('phone', { seed: 1 })),
        h('ul.feat-fl__col', {}, [3, 4, 5].map((i) => h('li', {}, h('span.al-ico', {}, icon(IC[i])), h('h3.al-h4', {}, f(i).title), h('p.al-muted', {}, f(i).body))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-head { justify-items: center; margin-inline: auto; text-align: center; }
      .feat-fl { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2.25rem; align-items: center; }
      .feat-fl__media { order: -1; width: min(100%, 17rem); justify-self: center; min-width: 0; }
      .feat-fl__col { display: grid; gap: 2rem; margin: 0; padding: 0; list-style: none; min-width: 0; }
      .feat-fl__col > li { display: grid; justify-items: start; gap: .6rem; } .feat-fl__col p { margin: 0; }
      @media (min-width: 40em) { .feat-fl { grid-template-columns: repeat(2, minmax(0, 1fr)); } .feat-fl__media { grid-column: 1 / -1; } }
      @media (min-width: 64em) {
        .feat-fl { grid-template-columns: minmax(0, 1fr) 17rem minmax(0, 1fr); gap: clamp(2rem, 5vw, 4.5rem); } .feat-fl__media { grid-column: auto; order: 0; }
        .feat-fl__col:first-child > li { justify-items: end; text-align: end; }
      }
    `,
    motion: '.feat-fl__media { animation: float 6s ease-in-out infinite; }',
  },
  {
    id: 'features-divider-list', name: 'Spec list with dividers',
    blurb: 'Six features as plain rows between hairlines: title with a small icon, a description and a quiet link, set in three columns. No cards or tiles, so it suits dense, technical products.',
    tags: ['list', 'dividers', 'minimal', 'technical'],
    build: () => h('section', {}, h('div.al-container.feat-wrap', {}, head(5),
      h('ul.feat-lines', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.feat-line', {}, h('h3.feat-line__t', {}, icon(IC[i], { size: 20 }), f(i).title), h('p.al-muted', {}, f(i).body), learn(i)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .feat-lines { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .feat-line { display: grid; gap: .6rem; padding-block: 1.4rem; border-bottom: var(--al-hair) solid var(--al-border); } .feat-line p { margin: 0; }
      @media (min-width: 48em) { .feat-line { grid-template-columns: minmax(0, .9fr) minmax(0, 1.5fr) auto; align-items: baseline; gap: 2rem; } }
      .feat-line__t { display: flex; align-items: center; gap: .75rem; margin: 0; font: 600 1.0625rem var(--al-font-body); } .feat-line__t .al-icon { flex: none; color: var(--al-accent-ink); }
    `,
    motion: RISE('.feat-line'),
  },
];
