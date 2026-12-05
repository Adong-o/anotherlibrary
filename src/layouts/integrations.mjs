// Integrations: logo grid, categorized tabs, hub diagram, searchable directory. App names are invented placeholders.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';

const APPS = [['Mailroom', 'mail', 'Email'], ['Chatterbox', 'message-circle', 'Messaging'], ['Vaultly', 'hard-drive', 'Storage'], ['Ledgerly', 'receipt', 'Finance'], ['Pulse', 'chart-line', 'Analytics'], ['Daybook', 'calendar', 'Calendar'],
  ['Paygate', 'credit-card', 'Payments'], ['Formly', 'clipboard-list', 'Forms'], ['Boardroom', 'kanban', 'Projects'], ['Linkup', 'link', 'Automation'], ['Shipyard', 'truck', 'Logistics'], ['Codebase', 'git-branch', 'Developer']];
const DESC = ['Send and track messages from any record.', 'Post updates to the channels your team uses.', 'Attach files without leaving the page.', 'Sync invoices and payments automatically.'];
const TABS = [['Communication', [0, 1, 5]], ['Storage', [2, 7, 9]], ['Finance', [3, 6, 10]], ['Analytics', [4, 8, 11]]];
const head = (i) => h('header.int-head', {}, h('h2.al-h2', {}, T.sec('integrations', i)), h('p.al-lead', {}, T.secLead('integrations', i)));
const HEAD = '.int-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .int-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .int-head > * { margin: 0; }';
const tile = (i) => h('span.int-tile', {}, h('span.al-ico', {}, icon(APPS[i][1])), h('span.int-name', {}, APPS[i][0]));
const card = (i, j) => h('article.al-card.int-card', {}, h('span.al-ico', {}, icon(APPS[i][1])), h('div.int-card__text', {}, h('b', {}, APPS[i][0]), h('span.al-small.al-muted', {}, DESC[j % 4])), h('a.al-btn.al-btn--secondary.al-btn--sm', { href: `#connect-${APPS[i][0].toLowerCase()}` }, 'Connect', h('span.al-sr', {}, ` ${APPS[i][0]}`)));
const TAB_CSS = TABS.map((_, i) => { const n = i + 1; return `
      .int-tabs:has(.int-r${n}:checked) .int-pane--${n} { display: grid; }
      .int-tabs:has(.int-r${n}:checked) .int-tab:nth-child(${n}) { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      .int-tabs:has(.int-r${n}:focus-visible) .int-tab:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');
const DIR = [[0, true], [4, false], [2, true], [3, false], [6, false]];

export default [
  {
    id: 'integrations-logo-grid', name: 'App grid with browse link',
    blurb: 'Twelve app tiles in a bordered four-by-three grid, each with an icon and name, followed by an and-more line and a browse-all action. Shows breadth fast; three columns on tablets, two on phones.',
    tags: ['grid', 'apps', 'bordered', 'directory-teaser'],
    build: () => h('section', {}, h('div.al-container.int-wrap', {}, head(2),
      h('ul.int-grid', {}, APPS.map((_, i) => h('li', {}, tile(i)))),
      h('div.int-foot', {}, h('p.al-muted', {}, 'and more than 200 other apps'), h('a.al-btn.al-btn--secondary', { href: '#all' }, 'Browse all integrations', icon('arrow-right'))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .int-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--al-hair); margin: 0; padding: 0; overflow: hidden; list-style: none; background: var(--al-border); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      @media (min-width: 40em) { .int-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } } @media (min-width: 64em) { .int-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .int-grid > li { background: var(--al-bg); } .int-tile { display: flex; align-items: center; gap: .85rem; min-height: 5.5rem; padding: 1rem 1.25rem; transition: background-color .15s ease; } .int-tile:hover { background: var(--al-surface-2); } .int-name { min-width: 0; font-weight: 600; }
      .int-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .75rem 1.5rem; } .int-foot p { margin: 0; }
    `,
    motion: '.int-grid > li { animation: fade .6s ease both; } .int-grid > li:nth-child(3n + 2) { animation-delay: .08s; } .int-grid > li:nth-child(3n) { animation-delay: .16s; }',
  },
  {
    id: 'integrations-category-tabs', name: 'Categories with connect cards',
    blurb: 'Four category tabs (communication, storage, finance, analytics) each revealing three app cards with a one-line benefit and a Connect button. CSS-only, keyboard friendly; tabs scroll on narrow screens.',
    tags: ['tabs', 'categories', 'cards', 'radio'],
    build: (c) => h('section', {}, h('div.al-container.int-wrap.int-tabs', {},
      TABS.map((_, i) => h(`input.al-sr.int-r${i + 1}`, { type: 'radio', name: c.id('cat'), id: c.id(`c${i}`), checked: i === 0 })), head(2),
      h('div.int-tablist', { role: 'group', 'aria-label': 'Categories' }, TABS.map(([t], i) => h('label.int-tab', { for: c.id(`c${i}`) }, t))),
      TABS.map(([, ids], i) => h(`div.int-pane.int-pane--${i + 1}`, {}, ids.map((a, j) => card(a, j)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .int-tabs { position: relative; }
      .int-tablist { display: flex; justify-self: center; gap: .25rem; max-width: 100%; padding: .25rem; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); scrollbar-width: none; }
      .int-tab { display: inline-flex; flex: none; align-items: center; min-height: 2.75rem; padding-inline: 1.1rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, color .15s ease; } .int-tab:hover { color: var(--al-fg); }
      .int-pane { display: none; gap: 1rem; } @media (min-width: 56em) { .int-pane { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .int-card { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: .9rem 1rem; min-width: 0; } .int-card__text { display: grid; gap: .25rem; min-width: 0; } .int-card .al-btn { grid-column: 1 / -1; justify-self: start; }
      ${TAB_CSS}
    `,
    motion: '.int-pane { animation: fade .35s ease both; }',
  },
  {
    id: 'integrations-hub', name: 'Hub and spokes',
    blurb: 'Your product mark in the middle with three apps on each side joined by dashed connectors, showing data flowing both ways. The hub moves on top and the apps form a grid on phones.',
    tags: ['diagram', 'hub', 'connectors', 'visual'],
    build: () => h('section', {}, h('div.al-container.int-wrap', {}, head(2),
      h('div.int-hub', {}, h('ul.int-side', {}, [0, 1, 2].map((i) => h('li', {}, tile(i)))),
        h('div.int-core', { 'aria-hidden': 'true' }, icon('layers', { size: 32 })),
        h('ul.int-side', {}, [3, 4, 5].map((i) => h('li', {}, tile(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .int-hub { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; align-items: center; }
      .int-core { order: -1; grid-column: 1 / -1; display: grid; place-items: center; justify-self: center; width: 5.5rem; height: 5.5rem; border: 2px solid var(--al-accent); border-radius: calc(var(--al-radius) * 1.5); background: var(--al-surface); box-shadow: 0 0 0 8px var(--al-accent-soft); }
      .int-side { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; } .int-side .int-tile { display: flex; align-items: center; gap: .75rem; min-height: 4rem; padding: .75rem 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); } .int-name { min-width: 0; font-size: .9375rem; font-weight: 600; }
      @media (min-width: 56em) {
        .int-hub { grid-template-columns: minmax(0, 1fr) 7rem minmax(0, 1fr); gap: 0; } .int-core { order: 0; grid-column: auto; position: relative; }
        .int-side { position: relative; gap: 1rem; } .int-side li { position: relative; }
        .int-side:first-child li::after, .int-side:last-child li::before { content: ""; position: absolute; top: 50%; width: 3.5rem; border-top: 2px dashed var(--al-border-strong); }
        .int-side:first-child li::after { inset-inline-start: 100%; } .int-side:last-child li::before { inset-inline-end: 100%; }
      }
    `,
    motion: '.int-core { animation: pulse 3s ease-in-out infinite; }',
  },
  {
    id: 'integrations-directory', name: 'Searchable directory list',
    blurb: 'A directory with a search field, category filters shown as chips and rows that carry an icon, name, category, short description and a Connect button or Connected badge. Built for catalogs with many entries.',
    tags: ['directory', 'search', 'list', 'chips'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.int-wrap', {}, head(2),
      h('div.int-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search integrations'), h('input.al-input', { type: 'search', id: c.id('q'), placeholder: 'Search 200+ integrations', autocomplete: 'off' })),
      h('ul.int-chips', {}, ['All', 'Messaging', 'Storage', 'Finance', 'Analytics'].map((t, i) => h('li', {}, h('a', { class: ['al-chip', i === 0 && 'al-chip--on'], href: `#${t.toLowerCase()}` }, t)))),
      h('ul.int-list', {}, DIR.map(([i, on], j) => h('li.int-row', {}, h('span.al-ico', {}, icon(APPS[i][1])), h('div.int-row__text', {}, h('b', {}, APPS[i][0], h('span.al-badge.int-cat', {}, APPS[i][2])), h('span.al-small.al-muted', {}, DESC[j % 4])),
        on ? h('span.al-badge.al-badge--accent', {}, icon('check', { size: 14 }), 'Connected') : h('a.al-btn.al-btn--secondary.al-btn--sm', { href: `#connect-${APPS[i][0].toLowerCase()}` }, 'Connect', h('span.al-sr', {}, ` ${APPS[i][0]}`))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .int-search { position: relative; } .int-search > .al-icon { position: absolute; inset-block: 0; inset-inline-start: .9rem; margin-block: auto; color: var(--al-muted); pointer-events: none; } .int-search .al-input { width: 100%; height: 3.25rem; padding-inline-start: 2.75rem; }
      .int-chips { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; } .int-chips a { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: .9rem; }
      .int-list { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .int-row { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .75rem 1rem; padding-block: 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); } .int-row > :last-child { grid-column: 1 / -1; justify-self: start; }
      .int-row__text { display: grid; gap: .25rem; min-width: 0; } .int-row__text b { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; } .int-cat { font-weight: 500; }
      @media (min-width: 40em) { .int-row { grid-template-columns: auto minmax(0, 1fr) auto; } .int-row > :last-child { grid-column: auto; } }
    `,
  },
];
