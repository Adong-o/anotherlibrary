// Trees and nested lists: a file explorer, a category picker, a table of contents, a folder picker, an org chart, a nested checklist,
// Miller columns and a page tree. Folders are native details elements, choices are checkboxes and radios, so none of it needs a script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';

const FS = [
  ['Documents', [['Contracts', [['nda-2026.pdf'], ['lease.pdf']]], ['Invoices', [['inv-1041.pdf'], ['inv-1042.pdf'], ['inv-1043.pdf']]], ['notes.txt']]],
  ['Design', [['Logos', [['mark.svg'], ['wordmark.svg']]], ['homepage.fig']]],
  ['Photos', [['team.jpg'], ['office.jpg']]],
  ['readme.md'],
];
const OPEN = new Set(['Documents', 'Invoices']);
const FILE_ICON = { pdf: 'file-text', txt: 'file-text', md: 'file-text', svg: 'image', jpg: 'image', fig: 'pen-tool' };
const fileIcon = (name) => FILE_ICON[name.split('.').pop()] || 'file';
const item = ([name, kids], path = '') => (kids ? folder(name, kids, path) : file(name, path));
const file = (name, path) => h('li', {}, h('a.tree-row', { href: `/files${path}/${name}`, 'aria-current': name === 'inv-1042.pdf' ? 'true' : undefined }, h('span.tree-gap'), icon(fileIcon(name), { size: 18 }), h('span.tree-name', {}, name)));
const folder = (name, kids, path) => h('li', {}, h('details', { open: OPEN.has(name) },
  h('summary.tree-row', {}, icon('chevron-right', { size: 16 }), icon('folder', { size: 18 }), h('span.tree-name', {}, name), h('span.tree-n', {}, String(kids.length))),
  h('ul.tree-sub', {}, kids.map((k) => item(k, `${path}/${slug(name)}`)))));

const CATS = [['Clothing', ['Tops', 'Bottoms', 'Shoes', 'Outerwear']], ['Home', ['Kitchen', 'Decor', 'Lighting']], ['Sport', ['Running', 'Cycling', 'Yoga']]];
const TOC = [['Overview', []], ['Installation', ['Requirements', 'Package managers']], ['Usage', ['Basic example', 'Options', 'Events']], ['Accessibility', []], ['FAQ', []]];
const TASKS = [['Finalize pricing page', ['Review copy', 'Confirm plan limits']], ['Prepare announcement', ['Write the post', 'Schedule social posts', 'Brief support team']], ['Ship the release', []]];
const PAGES = [['Home', '/', 'Published', []], ['Products', '/products', 'Published', [['Shoes', '/products/shoes', 'Published'], ['Bags', '/products/bags', 'Draft']]], ['About', '/about', 'Published', [['Team', '/about/team', 'Draft']]], ['Blog', '/blog', 'Scheduled', []]];
const TONE = { Published: 'al-badge--success', Draft: '', Scheduled: 'al-badge--warning' };

const ROW = `
  .tree-row { display: flex; align-items: center; gap: .5rem; min-height: 2.5rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; list-style: none; cursor: pointer; transition: background-color .15s ease; } .tree-row::-webkit-details-marker { display: none; } .tree-row:hover { background: var(--al-surface-2); } .tree-row:focus-visible { ${FOCUS} }
  .tree-row > .al-icon { flex: none; color: var(--al-muted); } summary.tree-row > .al-icon:first-child { transition: rotate .2s ease; } details[open] > summary > .al-icon:first-child { rotate: 90deg; }
  .tree-sub { display: grid; gap: .05rem; margin: .05rem 0 .05rem 1.1rem; padding: 0 0 0 .5rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); list-style: none; }
  .tree-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }`;

export default [
  {
    id: 'tree-file-explorer', name: 'File explorer tree',
    blurb: 'A folder tree with native expand and collapse, a chevron that turns, a file count on each folder, a guide line for each level and the open file highlighted. Long names are cut with an ellipsis.',
    tags: ['file-tree', 'folders', 'details', 'explorer'],
    build: () => h('div.al-card', {},
      h('header.tree-head', {}, h('h3.al-h4', {}, 'Files'), h('button.tree-add', { type: 'button', 'aria-label': 'New folder' }, icon('folder-plus', { size: 18 }))),
      h('ul.tree-list', {}, FS.map((n) => item(n)))),
    css: `
      width: min(100%, 22rem); padding: .5rem; ${ROW}
      .tree-head { display: flex; align-items: center; justify-content: space-between; padding: .25rem .25rem .25rem .75rem; } h3 { margin: 0; }
      .tree-add { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .tree-add:hover { background: var(--al-surface-2); color: var(--al-fg); } .tree-add:focus-visible { ${FOCUS} }
      .tree-list { display: grid; gap: .05rem; margin: 0; padding: 0; list-style: none; }
      .tree-row[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; } .tree-row[aria-current='true'] > .al-icon { color: inherit; }
      .tree-n { color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; } .tree-gap { flex: none; width: 1rem; }
    `,
    motion: RISE,
  },
  {
    id: 'tree-category-picker', name: 'Category checkbox tree',
    blurb: 'A two level category picker: collapsible groups of checkboxes, a dot beside any group that has a pick inside (even while it is closed) and a Save button. Every row is a full-width touch target.',
    tags: ['checkbox-tree', 'categories', 'filters', 'details'],
    build: (c) => h('form.al-card', { action: '/preferences/categories', method: 'post' },
      h('h3.al-h4', {}, 'Choose categories'),
      h('div.tree-box', {}, CATS.map(([name, kids], i) => h('details.tree-group', { open: i < 2 },
        h('summary.tree-row', {}, icon('chevron-right', { size: 16 }), h('span.tree-name', {}, name), h('span.tree-dot', { 'aria-hidden': 'true' })),
        h('ul.tree-sub', {}, kids.map((k, j) => h('li', {}, h('label.tree-leaf', {}, h('input', { type: 'checkbox', name: c.id(`c${i}${j}`), checked: (i === 0 && j < 2) || (i === 1 && j === 0) }), h('span', {}, k)))))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save categories')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 24rem); padding: 1.25rem; justify-items: start; h3 { margin: 0; } ${ROW}
      .tree-box { display: grid; gap: .1rem; align-self: stretch; } .tree-dot { width: .5rem; height: .5rem; border-radius: 50%; background: var(--al-accent); opacity: 0; transition: opacity .15s ease; } .tree-group:has(input:checked) .tree-dot { opacity: 1; }
      .tree-leaf { display: flex; align-items: center; gap: .7rem; min-height: 2.5rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .tree-leaf:hover { background: var(--al-surface-2); } .tree-leaf:has(input:checked) { color: var(--al-accent-ink); font-weight: 600; } .tree-leaf:has(input:focus-visible) { ${FOCUS} }
      .tree-leaf input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--al-accent); }
    `,
    motion: RISE,
  },
  {
    id: 'tree-outline-nav', name: 'Table of contents outline',
    blurb: 'An on this page outline: top level headings with indented sub headings, a guide line down the side and the current section marked with an accent bar. Sticky friendly and readable at any width.',
    tags: ['toc', 'outline', 'docs', 'navigation'],
    build: () => h('nav.al-card', { 'aria-label': 'On this page' },
      h('p.tree-title', {}, icon('list', { size: 16 }), 'On this page'),
      h('ol.tree-toc', {}, TOC.map(([t, subs]) => h('li', {},
        h('a.tree-a', { href: `#${slug(t)}` }, t),
        subs.length ? h('ol.tree-toc.tree-toc--sub', {}, subs.map((s) => h('li', {}, h('a.tree-a', { href: `#${slug(s)}`, 'aria-current': s === 'Options' ? 'location' : undefined }, s)))) : null)))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 18rem); padding: 1.25rem;
      .tree-title { display: flex; align-items: center; gap: .5rem; margin: 0; color: var(--al-fg); font-size: .8125rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; } .tree-title .al-icon { color: var(--al-muted); }
      .tree-toc { display: grid; margin: 0; padding: 0; border-inline-start: var(--al-hair) solid var(--al-border-strong); list-style: none; } .tree-toc--sub { margin: 0; padding: 0 0 .25rem .85rem; border-inline-start: 0; }
      .tree-a { display: block; margin-inline-start: -1px; padding: .4rem .85rem; border-inline-start: 2px solid transparent; color: var(--al-muted); font-size: .9375rem; text-decoration: none; transition: color .15s ease, border-color .15s ease; } .tree-toc--sub .tree-a { margin-inline-start: -.85rem; padding-inline-start: 1.7rem; font-size: .875rem; }
      .tree-a:hover { color: var(--al-fg); } .tree-a[aria-current='location'] { border-inline-start-color: var(--al-accent); color: var(--al-accent-ink); font-weight: 600; } .tree-a:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'tree-folder-picker', name: 'Move to folder picker',
    blurb: 'A destination picker for moving files: a breadcrumb path, a list of subfolders as radio rows with file counts and a tick on the chosen one, then Cancel, New folder and Move here actions.',
    tags: ['folder-picker', 'move', 'breadcrumb', 'radio'],
    build: (c) => h('form.al-card', { action: '/files/move', method: 'post' },
      h('header.tree-intro', {}, h('h3.al-h4', {}, 'Move 3 files'), h('p.al-muted.al-small', {}, 'Choose where they should go.')),
      h('nav', { 'aria-label': 'Folder path' }, h('ol.tree-path', {}, h('li', {}, h('a', { href: '/files' }, 'Home')), h('li', {}, icon('chevron-right', { size: 14 }), h('a', { href: '/files/projects' }, 'Projects')), h('li', {}, icon('chevron-right', { size: 14 }), h('span', { 'aria-current': 'page' }, 'Website')))),
      h('fieldset.tree-set', {}, h('legend.al-sr', {}, 'Destination folder'),
        h('ul.tree-opts', {}, [['Wireframes', '12'], ['Final designs', '48'], ['Research', '9'], ['Handoff', '5']].map(([name, n], i) => h('li', {},
          h('label.tree-opt', {}, h('input.al-sr', { type: 'radio', name: c.id('dest'), value: slug(name), checked: i === 1 }), icon('folder', { size: 18 }), h('span.tree-name', {}, name), h('span.tree-n', {}, `${n} files`), icon('check', { size: 16 })))))),
      h('div.tree-actions', {}, h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, icon('folder-plus', { size: 16 }), 'New folder'), h('span.tree-end', {}, h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'reset' }, 'Cancel'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Move here')))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 26rem); padding: 1.25rem;
      .tree-intro { display: grid; gap: .2rem; } .tree-intro > * { margin: 0; }
      .tree-path { display: flex; flex-wrap: wrap; align-items: center; gap: .15rem .4rem; margin: 0; padding: 0; list-style: none; font-size: .9375rem; } .tree-path li { display: inline-flex; align-items: center; gap: .4rem; } .tree-path .al-icon { color: var(--al-muted); } .tree-path a { display: inline-flex; align-items: center; min-height: 2.5rem; color: var(--al-muted); text-decoration: none; } .tree-path a:hover { color: var(--al-fg); text-decoration: underline; } .tree-path a:focus-visible { ${FOCUS} } .tree-path [aria-current='page'] { color: var(--al-fg); font-weight: 600; }
      .tree-set { min-width: 0; margin: 0; padding: 0; border: 0; } .tree-opts { display: grid; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .tree-opt { display: flex; align-items: center; gap: .7rem; min-height: 2.75rem; padding: 0 .85rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius-sm); cursor: pointer; transition: border-color .15s ease, background-color .15s ease; } .tree-opt:hover { border-color: var(--al-border-strong); } .tree-opt:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); } .tree-opt:has(input:focus-visible) { ${FOCUS} }
      .tree-opt > .al-icon:first-of-type { color: var(--al-muted); } .tree-opt > .al-icon:last-child { color: var(--al-accent-ink); opacity: 0; } .tree-opt:has(input:checked) > .al-icon:last-child { opacity: 1; }
      .tree-name { flex: 1; min-width: 0; overflow: hidden; color: var(--al-fg); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .tree-n { color: var(--al-muted); font-size: .8125rem; white-space: nowrap; }
      .tree-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem; } .tree-end { display: inline-flex; gap: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'tree-org-chart', name: 'Organisation chart',
    blurb: 'A three level org chart with connector lines: one lead, three managers and their reports, each as a small person card. From tablet width it draws a true chart; on a phone it folds into an indented list.',
    tags: ['org-chart', 'team', 'hierarchy', 'connectors'],
    build: () => {
      const person = (i, name, role) => h('div.tree-person', {}, avatar(i), h('span', {}, h('b', {}, name), h('small', {}, role)));
      return h('div.al-card', {}, h('ul.tree-org', {},
        h('li', {}, person(1, 'Amina Njoroge', 'Chief executive'),
          h('ul', {},
            h('li', {}, person(2, 'Daniel Kimani', 'Engineering'), h('ul', {}, h('li', {}, person(5, 'Sofia Rossi', 'Frontend')), h('li', {}, person(6, 'Kwame Mensah', 'Platform')))),
            h('li', {}, person(3, 'Leila Hassan', 'Design'), h('ul', {}, h('li', {}, person(7, 'Zara Ahmed', 'Brand')))),
            h('li', {}, person(4, 'Omar Diallo', 'Growth'), h('ul', {}, h('li', {}, person(8, 'Noah Bianchi', 'Marketing'))))))));
    },
    css: `
      width: min(100%, 46rem); padding: 1.25rem;
      .tree-org, .tree-org ul { margin: 0; padding: 0; list-style: none; } .tree-org ul { margin-inline-start: 1.1rem; padding-inline-start: .85rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); } .tree-org li { padding-block: .3rem; }
      .tree-person { display: flex; align-items: center; gap: .65rem; padding: .5rem .75rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); } .tree-person > span { display: grid; min-width: 0; } .tree-person small { color: var(--al-muted); }
      @media (min-width: 48em) {
        .tree-org { display: flex; justify-content: center; overflow-x: auto; } .tree-org ul { position: relative; display: flex; justify-content: center; margin: 0; padding: 1.5rem 0 0; border: 0; }
        .tree-org li { position: relative; display: flex; flex-direction: column; align-items: center; padding: 1.5rem .5rem 0; } .tree-org > li { padding-top: 0; }
        .tree-org li::before, .tree-org li::after { content: ''; position: absolute; inset-block-start: 0; inset-inline-end: 50%; width: 50%; height: 1.5rem; border-top: var(--al-hair) solid var(--al-border-strong); }
        .tree-org li::after { inset-inline-end: auto; inset-inline-start: 50%; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
        .tree-org > li::before, .tree-org > li::after, .tree-org li:only-child::before, .tree-org li:only-child::after { display: none; } .tree-org li:only-child { padding-top: 0; }
        .tree-org li:first-child::before, .tree-org li:last-child::after { border: 0; } .tree-org li:last-child::before { border-inline-end: var(--al-hair) solid var(--al-border-strong); border-start-end-radius: .5rem; } .tree-org li:first-child::after { border-start-start-radius: .5rem; }
        .tree-org ul::before { content: ''; position: absolute; inset-block-start: 0; inset-inline-start: 50%; height: 1.5rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
        .tree-person { flex-direction: column; width: 8.5rem; padding: .75rem .5rem; text-align: center; }
      }
    `,
    motion: RISE,
  },
  {
    id: 'tree-nested-checklist', name: 'Nested task checklist',
    blurb: 'A checklist with subtasks: three tasks, two of them with indented steps. Ticking an item strikes it through and a counter at the bottom shows how many are done, all with CSS counters and :has().',
    tags: ['checklist', 'subtasks', 'nested', 'counter'],
    build: (c) => h('form.al-card', { action: '/launch/checklist', method: 'post' },
      h('h3.al-h4', {}, 'Launch checklist'),
      h('ul.tree-tasks', {}, TASKS.map(([task, subs], i) => h('li', {},
        h('label.tree-task', {}, h('input', { type: 'checkbox', name: c.id(`t${i}`), checked: i === 0 }), h('span', {}, task)),
        subs.length ? h('ul.tree-subtasks', {}, subs.map((s, j) => h('li', {}, h('label.tree-task', {}, h('input', { type: 'checkbox', name: c.id(`t${i}s${j}`), checked: i === 0 }), h('span', {}, s))))) : null))),
      h('p.tree-done', { 'aria-live': 'polite' })),
    css: `
      display: grid; gap: 1rem; width: min(100%, 26rem); padding: 1.25rem; counter-reset: done; h3 { margin: 0; }
      .tree-tasks, .tree-subtasks { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; } .tree-tasks input:checked { counter-increment: done; } .tree-subtasks { margin-inline-start: 1.1rem; padding-inline-start: .85rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
      .tree-task { display: flex; align-items: center; gap: .7rem; min-height: 2.5rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .tree-task:hover { background: var(--al-surface-2); } .tree-task:has(input:focus-visible) { ${FOCUS} }
      .tree-task input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--al-accent); } .tree-task:has(input:checked) > span { color: var(--al-muted); text-decoration: line-through; }
      .tree-done { margin: 0; padding-top: .75rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; } .tree-done::before { content: counter(done) ' of 8 done'; }
    `,
    motion: RISE,
  },
  {
    id: 'tree-miller-columns', name: 'Miller columns browser',
    blurb: 'A column browser in the style of a file manager: folders on the left, projects in the middle and files on the right, with the chosen row tinted in each column. Swipeable columns on a phone, three at once on a wide screen.',
    tags: ['columns', 'browser', 'drill-down', 'finder'],
    build: () => {
      const col = (label, rows, current, folders) => h('div.tree-col', { role: 'group', 'aria-label': label },
        h('ul', {}, rows.map((t) => h('li', {}, h('a.tree-pick', { href: `/browse/${slug(t)}`, 'aria-current': t === current ? 'true' : undefined },
          icon(folders ? 'folder' : 'file-text', { size: 18 }), h('span.tree-name', {}, t), folders ? icon('chevron-right', { size: 16 }) : null)))));
      return h('div.al-card', {}, h('div.tree-cols', {},
        col('Folders', ['Projects', 'Clients', 'Archive', 'Templates'], 'Projects', true),
        col('Projects', ['Website redesign', 'Mobile app', 'Brand refresh', 'Q4 planning'], 'Website redesign', true),
        col('Files', ['Brief.pdf', 'Wireframes.fig', 'Copy deck.docx', 'Sitemap.xlsx'], 'Sitemap.xlsx', false)));
    },
    css: `
      width: min(100%, 44rem); padding: 0; overflow: hidden;
      .tree-cols { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: thin; } @media (min-width: 40em) { .tree-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); overflow: visible; } }
      .tree-col { flex: 0 0 78%; min-width: 0; padding: .5rem; border-inline-end: var(--al-hair) solid var(--al-border); scroll-snap-align: start; } .tree-col:last-child { border-inline-end: 0; } .tree-col ul { display: grid; gap: .05rem; margin: 0; padding: 0; list-style: none; }
      .tree-pick { display: flex; align-items: center; gap: .6rem; min-height: 2.5rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; transition: background-color .15s ease; } .tree-pick:hover { background: var(--al-surface-2); } .tree-pick:focus-visible { ${FOCUS} } .tree-pick > .al-icon { flex: none; color: var(--al-muted); }
      .tree-pick[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; } .tree-pick[aria-current='true'] > .al-icon { color: inherit; }
      .tree-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `,
    motion: RISE,
  },
  {
    id: 'tree-page-tree', name: 'Site page tree',
    blurb: 'A CMS page tree: a drag handle, the page title with its address, a status badge (published, draft or scheduled) and a more button on every row, with child pages indented under their parent.',
    tags: ['sitemap', 'cms', 'pages', 'status'],
    build: () => {
      const row = (title, path, status) => h('div.tree-page', {},
        h('span.tree-grip', { 'aria-hidden': 'true' }, icon('grip-vertical', { size: 16 })),
        h('span.tree-t', {}, h('b', {}, title), h('small', {}, path)),
        h('span', { class: ['al-badge', TONE[status]] }, status),
        h('button.tree-more', { type: 'button', 'aria-label': `More actions for ${title}` }, icon('ellipsis', { size: 18 })));
      return h('div.al-card', {},
        h('header.tree-head', {}, h('h3.al-h4', {}, 'Pages'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, icon('plus', { size: 16 }), 'Add page')),
        h('ul.tree-pages', {}, PAGES.map(([title, path, status, kids]) => h('li', {}, row(title, path, status),
          kids.length ? h('ul.tree-kids', {}, kids.map(([t, p, s]) => h('li', {}, row(t, p, s)))) : null))));
    },
    css: `
      width: min(100%, 36rem); padding: .75rem;
      .tree-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .25rem .5rem .75rem; } h3 { margin: 0; }
      .tree-pages, .tree-kids { display: grid; gap: .35rem; margin: 0; padding: 0; list-style: none; } .tree-kids { margin: .35rem 0 0 1.5rem; padding-inline-start: .75rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
      .tree-page { display: flex; align-items: center; gap: .6rem; min-height: 3.25rem; padding: .35rem .5rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); transition: border-color .15s ease; } .tree-page:hover { border-color: var(--al-border-strong); }
      .tree-grip { flex: none; color: var(--al-muted); cursor: grab; } .tree-t { display: grid; flex: 1; min-width: 0; } .tree-t b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .tree-t small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }
      .tree-more { display: grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .tree-more:hover { background: var(--al-surface-2); color: var(--al-fg); } .tree-more:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
];
