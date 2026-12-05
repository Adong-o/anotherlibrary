import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

const TABLE = `
  .tbl-scroll { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: .9375rem; }
  th { padding: .75rem 1rem; text-align: start; font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); background: var(--al-surface-2); border-bottom: var(--al-border-w) solid var(--al-border); white-space: nowrap; }
  td { padding: .85rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); vertical-align: middle; }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover { background: var(--al-surface-2); }
  .tbl-num { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .tbl-strong { font-weight: 600; }
  .al-badge .al-dot { background: currentColor; }`;
const badge = (k, t) => h('span', { class: `al-badge al-badge--${k}` }, h('span.al-dot'), t);
const INV = [['INV-2041', 'Northgate Studio', 'Nov 3', '$2,400.00', ['success', 'Paid']], ['INV-2040', 'Lumen Labs', 'Nov 1', '$890.00', ['success', 'Paid']], ['INV-2039', 'Harbor & Co', 'Oct 28', '$1,250.00', ['warning', 'Pending']], ['INV-2038', 'Fieldnote', 'Oct 24', '$480.00', ['danger', 'Overdue']], ['INV-2037', 'Brightpath', 'Oct 19', '$3,100.00', ['success', 'Paid']], ['INV-2036', 'Kite & Quill', 'Oct 15', '$760.00', ['quiet', 'Draft']]];
const scroller = (label, tbl) => h('div.tbl-scroll', { role: 'region', 'aria-label': label, tabindex: '0' }, tbl);

export default [
  {
    id: 'tables-basic', name: 'Clean data table',
    blurb: 'A calm invoice table with uppercase column labels, right-aligned tabular numbers and colored status badges, scrolling sideways inside its card on small screens.',
    tags: ['basic', 'invoices', 'badges'],
    build: () => h('div.al-card', {}, scroller('Invoices', h('table', {}, h('caption.al-sr', {}, 'Recent invoices'),
      h('thead', {}, h('tr', {}, ['Invoice', 'Customer', 'Date'].map((t) => h('th', { scope: 'col' }, t)), h('th.tbl-num', { scope: 'col' }, 'Amount'), h('th', { scope: 'col' }, 'Status'))),
      h('tbody', {}, INV.map(([id, who, d, amt, [k, s]]) => h('tr', {}, h('td.tbl-strong', {}, id), h('td', {}, who), h('td.tbl-muted', {}, d), h('td.tbl-num', {}, amt), h('td', {}, badge(k, s)))))))),
    css: `
      width: min(100%, 46rem); padding: 0; overflow: clip;
      ${TABLE}
      .tbl-muted { color: var(--al-muted); }`,
  },
  {
    id: 'tables-people', name: 'People table with actions',
    blurb: 'A team directory table: portrait with name and email, role, status badge, last active and a row action button, with the secondary columns dropping away on phones.',
    tags: ['people', 'avatars', 'actions'],
    build: () => h('div.al-card', {}, scroller('Team members', h('table', {}, h('caption.al-sr', {}, 'Team members'),
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Member'), h('th.tbl-hide', { scope: 'col' }, 'Role'), h('th', { scope: 'col' }, 'Status'), h('th.tbl-hide', { scope: 'col' }, 'Last active'), h('th', { scope: 'col' }, h('span.al-sr', {}, 'Actions')))),
      h('tbody', {}, [[0, 'Owner', ['success', 'Active'], '2 minutes ago'], [1, 'Admin', ['success', 'Active'], '1 hour ago'], [2, 'Editor', ['warning', 'Invited'], 'Never'], [3, 'Viewer', ['quiet', 'Inactive'], '3 weeks ago'], [4, 'Editor', ['success', 'Active'], 'Yesterday']].map(([i, role, [k, s], seen]) =>
        h('tr', {}, h('td', {}, h('div.tbl-who', {}, avatar(i), h('div', {}, h('p.tbl-strong', {}, T.person(i).name), h('p.tbl-muted.tbl-sub', {}, `${T.person(i).name.split(' ')[0].toLowerCase()}@company.com`)))),
          h('td.tbl-hide', {}, role), h('td', {}, badge(k, s)), h('td.tbl-hide.tbl-muted', {}, seen),
          h('td.tbl-num', {}, h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { type: 'button', 'aria-label': `Actions for ${T.person(i).name}` }, icon('ellipsis', { size: 18 }))))))))),
    css: `
      width: min(100%, 48rem); padding: 0; overflow: clip;
      ${TABLE}
      .tbl-muted { color: var(--al-muted); }
      .tbl-who { display: flex; align-items: center; gap: .75rem; min-width: 12rem; }
      .tbl-who p { margin: 0; line-height: 1.3; } .tbl-sub { font-size: .8125rem; }
      .tbl-hide { display: none; }
      @media (min-width: 40em) { .tbl-hide { display: table-cell; } }`,
  },
  {
    id: 'tables-selectable', name: 'Selectable rows with bulk actions',
    blurb: 'Rows with checkboxes and a select-all header: ticking any row highlights it and reveals a bulk action bar, all handled by :has() with no script.',
    tags: ['checkbox', 'bulk', 'selection'],
    build: (c) => {
      const box = (key, label, on) => h('label.tbl-pick', {}, h('input', { type: 'checkbox', name: c.id(key), checked: on, 'aria-label': label }), h('span.tbl-box', { 'aria-hidden': 'true' }, icon('check', { size: 14 })));
      return h('div.al-card', {},
        h('div.tbl-bulk', { role: 'toolbar', 'aria-label': 'Bulk actions' }, h('span.tbl-count', {}, 'Items selected'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, icon('archive', { size: 16 }), 'Archive'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, icon('download', { size: 16 }), 'Export'), h('button.al-btn.al-btn--danger.al-btn--sm', { type: 'button' }, icon('trash-2', { size: 16 }), 'Delete')),
        scroller('Invoices', h('table', {}, h('caption.al-sr', {}, 'Invoices with selection'),
          h('thead', {}, h('tr', {}, h('th.tbl-sel', { scope: 'col' }, box('all', 'Select all invoices', false)), h('th', { scope: 'col' }, 'Invoice'), h('th', { scope: 'col' }, 'Customer'), h('th.tbl-num', { scope: 'col' }, 'Amount'), h('th', { scope: 'col' }, 'Status'))),
          h('tbody', {}, INV.slice(0, 5).map(([id, who, , amt, [k, s]], i) => h('tr', {}, h('td.tbl-sel', {}, box(`r${i}`, `Select ${id}`, i === 1 || i === 3)), h('td.tbl-strong', {}, id), h('td', {}, who), h('td.tbl-num', {}, amt), h('td', {}, badge(k, s))))))));
    },
    css: `
      width: min(100%, 44rem); padding: 0; overflow: clip;
      ${TABLE}
      .tbl-bulk { display: none; flex-wrap: wrap; align-items: center; gap: .5rem; padding: .6rem 1rem; background: var(--al-accent-soft); border-bottom: var(--al-hair) solid var(--al-border); }
      &:has(tbody input:checked) .tbl-bulk { display: flex; }
      .tbl-count { margin-inline-end: auto; font-size: .9375rem; font-weight: 600; color: var(--al-accent-ink); }
      .tbl-sel { width: 3rem; padding-inline-end: 0; }
      .tbl-pick { position: relative; display: inline-grid; }
      .tbl-pick input { ${OVERLAY_INPUT} }
      .tbl-box { display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-accent-fg); }
      .tbl-box .al-icon { opacity: 0; }
      .tbl-pick input:checked + .tbl-box { background: var(--al-accent); border-color: var(--al-accent); }
      .tbl-pick input:checked + .tbl-box .al-icon { opacity: 1; }
      .tbl-pick input:focus-visible + .tbl-box { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      tbody tr:has(input:checked) { background: var(--al-accent-soft); }`,
  },
  {
    id: 'tables-stacked', name: 'Table that stacks into cards',
    blurb: 'A real table on wide screens that turns every row into a labeled card on phones using data-label attributes, so nothing ever scrolls sideways.',
    tags: ['responsive', 'stacked', 'mobile'],
    build: () => h('div', {}, h('table', {},h('caption.al-sr', {}, 'Recent orders'),
      h('thead', {}, h('tr', {}, ['Order', 'Product', 'Qty', 'Total', 'Status'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, [['#4821', 'Studio headphones', '1', '$129.00', ['success', 'Delivered']], ['#4820', 'Linen overshirt', '2', '$148.00', ['warning', 'In transit']], ['#4819', 'Daily serum', '3', '$114.00', ['accent', 'Packing']], ['#4818', 'Desk lamp', '1', '$56.00', ['danger', 'Returned']]].map(([o, p, q, t, [k, s]]) =>
        h('tr', {}, h('td', { 'data-label': 'Order' }, h('b', {}, o)), h('td', { 'data-label': 'Product' }, p), h('td', { 'data-label': 'Qty' }, q), h('td', { 'data-label': 'Total' }, t), h('td', { 'data-label': 'Status' }, badge(k, s))))))),
    css: `
      width: min(100%, 44rem);
      .al-badge .al-dot { background: currentColor; }
      table { display: block; width: 100%; border-collapse: collapse; font-size: .9375rem; }
      thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
      tbody { display: grid; gap: .75rem; }
      tr { display: grid; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); }
      td { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .7rem 1rem; text-align: end; }
      td + td { border-top: var(--al-hair) solid var(--al-border); }
      td::before { content: attr(data-label); font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); text-align: start; }
      @media (min-width: 40em) {
        table { display: table; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); border-collapse: separate; border-spacing: 0; overflow: clip; }
        thead { position: static; width: auto; height: auto; overflow: visible; clip-path: none; display: table-header-group; }
        th { padding: .75rem 1rem; text-align: start; font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); background: var(--al-surface-2); border-bottom: var(--al-border-w) solid var(--al-border); }
        tbody { display: table-row-group; }
        tr { display: table-row; background: transparent; border: 0; border-radius: 0; }
        td { display: table-cell; padding: .85rem 1rem; text-align: start; border-top: 0; border-bottom: var(--al-hair) solid var(--al-border); }
        tbody tr:last-child td { border-bottom: 0; }
        td::before { display: none; }
      }`,
  },
  {
    id: 'tables-sortable', name: 'Sortable columns with pager',
    blurb: 'Column headers that are real sort buttons with direction arrows, the active column highlighted, and a footer with a result range and previous and next buttons.',
    tags: ['sorting', 'pagination', 'footer'],
    build: () => {
      const sort = (label, dir, num) => h('th', { scope: 'col', class: num ? 'tbl-num' : '', 'aria-sort': dir ? (dir === 'up' ? 'ascending' : 'descending') : 'none' }, h('button.tbl-sort', { type: 'button', class: dir ? 'tbl-on' : '' }, label, icon(dir === 'up' ? 'arrow-up' : dir === 'down' ? 'arrow-down' : 'chevrons-up-down', { size: 14 })));
      return h('div.al-card', {}, scroller('Top pages', h('table', {}, h('caption.al-sr', {}, 'Top pages by revenue'),
        h('thead', {}, h('tr', {}, sort('Page', null, false), sort('Visitors', null, true), sort('Conversion', null, true), sort('Revenue', 'down', true))),
        h('tbody', {}, [['/pricing', '12,408', '4.8%', '$18,240'], ['/features', '9,812', '3.1%', '$11,060'], ['/blog/launch', '7,340', '2.2%', '$6,420'], ['/customers', '5,126', '3.9%', '$5,810'], ['/docs', '4,870', '1.4%', '$2,290']].map((r) => h('tr', {}, h('td.tbl-strong', {}, r[0]), h('td.tbl-num', {}, r[1]), h('td.tbl-num', {}, r[2]), h('td.tbl-num.tbl-strong', {}, r[3])))))),
        h('div.tbl-foot', {}, h('p.al-small.al-muted', {}, 'Showing 1 to 5 of 48'), h('div.tbl-pager', {}, h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button', disabled: true }, 'Previous'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Next'))));
    },
    css: `
      width: min(100%, 40rem); padding: 0; overflow: clip;
      ${TABLE}
      .tbl-sort { display: inline-flex; align-items: center; gap: .35rem; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer; }
      .tbl-sort:hover, .tbl-on { color: var(--al-fg); }
      .tbl-on .al-icon { color: var(--al-accent-ink); }
      .tbl-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding: .75rem 1rem; border-top: var(--al-hair) solid var(--al-border); }
      .tbl-foot p { margin: 0; } .tbl-pager { display: flex; gap: .5rem; }`,
  },
  {
    id: 'tables-financial', name: 'Dense numeric table with totals',
    blurb: 'A compact financial table with right-aligned figures, colored change values, tiny inline bars for share and a bold totals row in the footer.',
    tags: ['numbers', 'totals', 'dense'],
    build: () => h('div.al-card', {}, scroller('Revenue by region', h('table', {}, h('caption.al-sr', {}, 'Revenue by region'),
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Region'), h('th.tbl-num', { scope: 'col' }, 'Revenue'), h('th.tbl-num', { scope: 'col' }, 'Change'), h('th', { scope: 'col' }, 'Share'))),
      h('tbody', {}, [['North America', '$482,100', '+12.4%', 42], ['Europe', '$318,450', '+8.1%', 28], ['Asia Pacific', '$224,900', '+21.7%', 20], ['Africa', '$74,300', '+34.2%', 7], ['Latin America', '$41,250', '-3.5%', 3]].map(([r, v, d, s]) =>
        h('tr', {}, h('td.tbl-strong', {}, r), h('td.tbl-num', {}, v), h('td.tbl-num', { class: d.startsWith('-') ? 'tbl-down' : 'tbl-up' }, d), h('td', {}, h('span.tbl-share', {}, h('span.tbl-bar', { style: `--v:${s}%`, 'aria-hidden': 'true' }), h('span.tbl-pct', {}, `${s}%`)))))),
      h('tfoot', {}, h('tr', {}, h('th', { scope: 'row' }, 'Total'), h('td.tbl-num', {}, '$1,141,000'), h('td.tbl-num.tbl-up', {}, '+13.9%'), h('td', {}, '100%')))))),
    css: `
      width: min(100%, 42rem); padding: 0; overflow: clip;
      ${TABLE}
      .tbl-up { color: var(--al-success-ink); } .tbl-down { color: var(--al-danger-ink); }
      .tbl-share { display: flex; align-items: center; gap: .6rem; min-width: 8rem; }
      .tbl-bar { position: relative; flex: 1; height: .375rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .tbl-bar::after { content: ''; position: absolute; inset: 0 auto 0 0; width: var(--v); border-radius: inherit; background: var(--al-accent); }
      .tbl-pct { width: 2.5rem; font-size: .8125rem; font-variant-numeric: tabular-nums; color: var(--al-muted); }
      tfoot th, tfoot td { padding: .85rem 1rem; font-weight: 700; background: var(--al-surface-2); border-top: var(--al-border-w) solid var(--al-border-strong); text-align: start; font-size: .9375rem; text-transform: none; letter-spacing: 0; color: var(--al-fg); }
      tfoot .tbl-num { text-align: end; }`,
  },
];
