// Data views: sticky grids, expandable rows, comparison and pivot tables, grouped tasks, detail lists, timesheets, rankings, transactions and status pages.
// All native: details for expanding, :has() for ticking, real tables and inputs so every one stays accessible and copy-paste friendly.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';

const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const fmt = (n) => Number(n).toLocaleString('en-US');
const money = (n) => Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const who = (i) => T.person(i).name;
const badge = (k, t) => h('span', { class: k ? `al-badge al-badge--${k}` : 'al-badge' }, h('span.al-dot'), t);
const BADGE_CSS = '.al-badge .al-dot { background: currentColor; }';
const rise = (sel, n = 6) => `${sel} { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } ${Array.from({ length: n - 1 }, (_, k) => `${sel}:nth-child(${k + 2}) { animation-delay: ${(k + 1) * 60}ms; }`).join(' ')}`;
const sr = (t) => h('span.al-sr', {}, t);

// ---------- grid ----------
const ACCTS = [
  ['Northwind Labs', 'Team', 4800, 24, 86, 'Europe', 'Jan 12, 2025', ['success', 'Active']],
  ['Harbor & Co', 'Business', 12400, 80, 92, 'North America', 'Mar 3, 2024', ['success', 'Active']],
  ['Lumen Studio', 'Starter', 390, 5, 41, 'Asia Pacific', 'Aug 19, 2025', ['success', 'Active']],
  ['Brightpath', 'Team', 2650, 18, 74, 'North America', 'Jun 2, 2025', ['warning', 'Past due']],
  ['Fieldnote', 'Starter', 290, 3, 28, 'Europe', 'Sep 30, 2025', ['success', 'Active']],
  ['Kite & Quill', 'Team', 3100, 21, 67, 'Latin America', 'Feb 14, 2025', ['success', 'Active']],
  ['Orbit Works', 'Business', 9800, 64, 95, 'Europe', 'Nov 8, 2023', ['danger', 'At risk']],
  ['Pinecone Foods', 'Team', 1900, 12, 55, 'North America', 'Apr 21, 2025', ['success', 'Active']],
  ['Tidewater', 'Starter', 190, 2, 18, 'Asia Pacific', 'Oct 4, 2025', ['', 'Trial']],
  ['Alder & Finch', 'Business', 7200, 48, 81, 'North America', 'May 9, 2024', ['success', 'Active']],
  ['Meridian Health', 'Team', 5400, 36, 88, 'Europe', 'Dec 1, 2024', ['success', 'Active']],
  ['Copperleaf', 'Starter', 340, 4, 33, 'Latin America', 'Oct 27, 2025', ['', 'Trial']],
];
const GRID_COLS = [['Account', false, ''], ['Plan', false, ''], ['MRR', true, 'descending'], ['Seats', true, ''], ['Usage', false, ''], ['Region', false, ''], ['Created', false, ''], ['Status', false, '']];

// ---------- orders ----------
const ORDERS = [
  ['#4821', 0, 'Nov 20', 214.5, ['accent', 'Shipped'], [['Linen shirt', 'M · Sand', 1, 89], ['Canvas tote', 'Natural', 2, 62.75]], '48 Quay Road, Oakland, CA'],
  ['#4820', 1, 'Nov 19', 89, ['success', 'Delivered'], [['Ceramic mug set', 'Set of 4', 1, 89]], '9 Elm Avenue, Austin, TX'],
  ['#4819', 2, 'Nov 18', 342.2, ['warning', 'Processing'], [['Wool blanket', 'Charcoal', 1, 168.2], ['Reading lamp', 'Brass', 1, 114], ['Candle trio', 'Cedar', 1, 60]], '77 Dock Lane, Seattle, WA'],
  ['#4818', 3, 'Nov 17', 56, ['danger', 'Refunded'], [['Notebook pack', 'Dotted', 2, 28]], '2 Harbour View, Boston, MA'],
];

// ---------- comparison ----------
const PLANS = [['Starter', '$0'], ['Team', '$12'], ['Business', '$29']];
const FEATURES = [
  ['Core', [['Projects', ['3', 'Unlimited', 'Unlimited']], ['Storage', ['2 GB', '100 GB', '1 TB']], ['Version history', ['7 days', '90 days', 'Unlimited']]]],
  ['Collaboration', [['Guest access', [false, true, true]], ['Comments and mentions', [true, true, true]], ['Shared workspaces', [false, true, true]]]],
  ['Security', [['Single sign on', [false, false, true]], ['Audit log', [false, false, true]], ['Priority support', [false, true, true]]]],
];

// ---------- pivot ----------
const REGIONS = [['North America', [410, 452, 480, 540]], ['Europe', [320, 338, 361, 402]], ['Asia Pacific', [210, 255, 301, 366]], ['Latin America', [96, 104, 131, 142]], ['Middle East and Africa', [58, 61, 74, 90]]];
const QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4'];

// ---------- tasks ----------
const TASKS = [
  ['In progress', [['Redesign the pricing page', 0, 'Nov 24', ['danger', 'High'], false], ['Write the release notes', 1, 'Nov 25', ['warning', 'Medium'], false]]],
  ['Backlog', [['Audit colour contrast', 2, 'Dec 2', ['', 'Low'], false], ['Set up error tracking', 3, 'Dec 5', ['warning', 'Medium'], false]]],
  ['Done', [['Migrate billing webhooks', 4, 'Nov 18', ['', 'Low'], true], ['Update the brand assets', 0, 'Nov 15', ['', 'Low'], true]]],
];

// ---------- timesheet ----------
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SHEET = [['Website redesign', [2, 4, 3.5, 4, 2, 0, 0]], ['Brand guidelines', [3, 1, 2, 2, 3, 0, 0]], ['Client calls', [1, 1, 1, 0.5, 1, 0, 0]], ['Admin', [0.5, 0.5, 0, 0.5, 0.5, 0, 0]]];

// ---------- ranking ----------
const REPS = [[0, 'Enterprise', 42, 186400, 124], [1, 'Mid market', 58, 152900, 112], [2, 'Enterprise', 31, 141200, 104], [3, 'Mid market', 47, 118600, 91], [4, 'Small business', 76, 97300, 83]];

// ---------- transactions ----------
const TX = [
  ['Today', [['Corner Coffee', 'coffee', 'Food and drink', '8:12 am', -5.75, false], ['Payroll deposit', 'banknote', 'Income', '6:00 am', 3200, false], ['Streaming subscription', 'tv', 'Subscriptions', '5:41 am', -9.99, true]]],
  ['Yesterday', [['Greenfield Market', 'shopping-basket', 'Groceries', '6:30 pm', -84.2, false], ['Ride share', 'car', 'Transport', '9:02 am', -17.4, false], ['Transfer from Sam', 'arrow-down-left', 'Transfer', '8:15 am', 45, false]]],
];

// ---------- uptime ----------
const SVCS = [['API', '99.98%', { 12: 'warn' }], ['Dashboard', '99.95%', { 4: 'warn', 22: 'warn' }], ['Webhooks', '99.71%', { 9: 'down', 10: 'warn', 21: 'warn' }], ['Billing', '100%', {}]];
const STATE_WORD = { ok: 'operational', warn: 'degraded', down: 'outage' };

export default [
  {
    id: 'data-grid-sticky', name: 'Data grid with sticky header and column',
    blurb: 'A dense account grid that scrolls both ways inside its card: the header row and the first column stay put, sort buttons sit in the headers with the sorted one marked, and usage shows as a thin bar.',
    tags: ['grid', 'sticky', 'sortable', 'scroll'],
    build: () => h('div.al-card', {},
      h('div.data-scroll', { role: 'region', 'aria-label': 'Accounts', tabindex: '0' }, h('table', {}, h('caption.al-sr', {}, 'Customer accounts'),
        h('thead', {}, h('tr', {}, GRID_COLS.map(([label, num, sorted]) => h('th', { scope: 'col', class: num ? 'data-num' : undefined, 'aria-sort': sorted || undefined },
          h('button.data-sort', { type: 'button' }, label, icon(sorted ? 'arrow-down' : 'arrow-up-down', { size: 14 })))))),
        h('tbody', {}, ACCTS.map(([name, plan, mrr, seats, use, region, date, [k, s]]) => h('tr', {},
          h('th', { scope: 'row' }, name), h('td', {}, plan), h('td.data-num', {}, `$${fmt(mrr)}`), h('td.data-num', {}, String(seats)),
          h('td', {}, h('span.data-use', {}, h('span.data-bar', {}, h('span.data-fill', { style: `--v:${use}%` })), h('span', {}, `${use}%`))),
          h('td', {}, region), h('td.data-muted', {}, date), h('td', {}, badge(k, s))))))),
      h('div.data-foot', {}, h('span', {}, 'Showing 1 to 12 of 248 accounts'), h('div.data-pager', {}, h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button', disabled: true }, 'Previous'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Next')))),
    css: `
      width: min(100%, 60rem); padding: 0; overflow: clip; ${BADGE_CSS}
      .data-scroll { max-height: 24rem; overflow: auto; } .data-scroll:focus-visible { ${FOCUS} outline-offset: -2px; }
      table { width: 100%; min-width: 52rem; border-collapse: separate; border-spacing: 0; font-size: .9375rem; } th, td { padding: .75rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: start; white-space: nowrap; } tbody tr:last-child > * { border-bottom: 0; }
      thead th { position: sticky; inset-block-start: 0; z-index: 2; background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; } thead th:first-child { inset-inline-start: 0; z-index: 3; box-shadow: 1px 0 0 var(--al-border); }
      tbody th { position: sticky; inset-inline-start: 0; z-index: 1; background: var(--al-surface); font-weight: 600; box-shadow: 1px 0 0 var(--al-border); } tbody tr:hover > * { background: var(--al-surface-2); }
      .data-num { text-align: end; font-variant-numeric: tabular-nums; } .data-muted { color: var(--al-muted); }
      .data-sort { display: inline-flex; align-items: center; gap: .35rem; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer; } .data-sort:hover, th[aria-sort] .data-sort { color: var(--al-fg); } .data-sort:focus-visible { ${FOCUS} }
      .data-use { display: flex; align-items: center; gap: .6rem; min-width: 7.5rem; font-variant-numeric: tabular-nums; } .data-bar { flex: 1; height: .375rem; border-radius: 999px; background: var(--al-border); } .data-fill { display: block; width: var(--v); height: 100%; border-radius: inherit; background: var(--al-accent); }
      .data-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding: .75rem 1rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; } .data-pager { display: flex; gap: .5rem; }`,
  },
  {
    id: 'data-expandable-orders', name: 'Expandable order rows',
    blurb: 'An order list where each row opens in place with native details: items with quantity and price, the shipping address, the payment method and actions. Columns line up from tablet width and stack on phones.',
    tags: ['expandable', 'orders', 'details', 'rows'],
    build: () => h('div.al-card', {},
      h('div.data-cols', { 'aria-hidden': 'true' }, ['Order', 'Customer', 'Date', 'Total', 'Status'].map((t) => h('span', {}, t))),
      h('ul.data-orders', {}, ORDERS.map(([id, p, date, total, [k, s], items, addr], i) => h('li', {},
        h('details.data-order', { open: i === 0 },
          h('summary', {}, icon('chevron-right', { size: 16 }), h('span.data-id', {}, id), h('span.data-who', {}, who(p)), h('span.data-date', {}, date), h('span.data-total', {}, `$${money(total)}`), h('span.data-status', {}, badge(k, s))),
          h('div.data-detail', {},
            h('ul.data-items', {}, items.map(([name, variant, qty, price]) => h('li', {}, h('span', {}, h('b', {}, name), h('small', {}, variant)), h('span.data-qty', {}, `${qty} × $${money(price)}`)))),
            h('dl.data-meta', {}, h('div', {}, h('dt', {}, 'Ship to'), h('dd', {}, addr)), h('div', {}, h('dt', {}, 'Payment'), h('dd', {}, 'Visa ending 4242'))),
            h('div.data-actions', {}, h('a.al-btn.al-btn--secondary.al-btn--sm', { href: '/orders' }, 'View order'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Refund')))))))),
    css: `
      width: min(100%, 48rem); padding: 0; overflow: clip; ${BADGE_CSS}
      .data-cols { display: none; padding: .7rem 1rem .7rem 3rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; }
      .data-orders { margin: 0; padding: 0; list-style: none; } .data-orders > li + li { border-top: var(--al-hair) solid var(--al-border); }
      .data-order summary { display: grid; grid-template-columns: 1.25rem minmax(0, 1fr) auto; align-items: center; gap: .15rem .75rem; padding: .9rem 1rem; list-style: none; cursor: pointer; } .data-order summary::-webkit-details-marker { display: none; } .data-order summary:hover { background: var(--al-surface-2); } .data-order summary:focus-visible { ${FOCUS} outline-offset: -2px; }
      .data-order summary > .al-icon { grid-row: span 2; color: var(--al-muted); transition: rotate .2s ease; } .data-order[open] summary > .al-icon { rotate: 90deg; }
      .data-id { font-weight: 700; font-variant-numeric: tabular-nums; } .data-who { grid-column: 2; color: var(--al-muted); font-size: .875rem; } .data-date { display: none; color: var(--al-muted); } .data-total { grid-column: 3; grid-row: 1; font-weight: 600; text-align: end; font-variant-numeric: tabular-nums; } .data-status { grid-column: 3; grid-row: 2; justify-self: end; }
      .data-detail { display: grid; gap: 1rem; padding: .25rem 1rem 1.25rem 3rem; } .data-items { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } .data-items li { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; font-size: .9375rem; } .data-items small { display: block; color: var(--al-muted); } .data-qty { flex: none; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .data-meta { display: grid; gap: .75rem 2rem; margin: 0; padding-top: .85rem; border-top: var(--al-hair) solid var(--al-border); } @media (min-width: 36em) { .data-meta { grid-template-columns: 1fr 1fr; } } .data-meta dt { color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; } .data-meta dd { margin: .15rem 0 0; font-size: .9375rem; } .data-actions { display: flex; flex-wrap: wrap; gap: .5rem; }
      @media (min-width: 40em) { .data-cols { display: grid; grid-template-columns: 5rem minmax(0, 1fr) 6rem 6rem 7rem; gap: .75rem; } .data-cols span:nth-child(4) { text-align: end; } .data-cols span:nth-child(5) { text-align: end; }
        .data-order summary { grid-template-columns: 1.25rem 5rem minmax(0, 1fr) 6rem 6rem 7rem; gap: .75rem; } .data-order summary > .al-icon { grid-row: auto; } .data-who { grid-column: auto; color: var(--al-fg); font-size: .9375rem; } .data-date { display: block; } .data-total { grid-column: auto; grid-row: auto; } .data-status { grid-column: auto; grid-row: auto; } }`,
    motion: rise('.data-orders > li', 4),
  },
  {
    id: 'data-comparison-matrix', name: 'Plan comparison matrix',
    blurb: 'A feature matrix across three plans with grouped rows, checks and dashes that carry screen reader text, a highlighted recommended column with a Popular badge, a sticky first column and a row of choose buttons.',
    tags: ['comparison', 'matrix', 'plans', 'features'],
    build: () => h('div.al-card', {},
      h('div.data-scroll', { role: 'region', 'aria-label': 'Plan comparison', tabindex: '0' }, h('table', {}, h('caption.al-sr', {}, 'Compare plans'),
        h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, sr('Feature')), PLANS.map(([name, price], i) => h('th', { scope: 'col' }, h('span.data-plan', {}, name, i === 1 ? h('span.al-badge.al-badge--accent', {}, 'Popular') : null), h('span.data-price', {}, h('b', {}, price), ' / seat / month'))))),
        h('tbody', {}, FEATURES.map(([group, rows]) => [
          h('tr.data-group', {}, h('th', { scope: 'colgroup', colspan: '4' }, group)),
          rows.map(([label, vals]) => h('tr', {}, h('th', { scope: 'row' }, label), vals.map((v) => h('td', {}, typeof v === 'boolean' ? [icon(v ? 'check' : 'minus', { size: 18 }), sr(v ? 'Included' : 'Not included')] : v)))),
        ])),
        h('tfoot', {}, h('tr', {}, h('td'), PLANS.map(([name], i) => h('td', {}, h('a', { class: i === 1 ? 'al-btn al-btn--primary al-btn--sm' : 'al-btn al-btn--secondary al-btn--sm', href: '/signup' }, `Choose ${name}`)))))))),
    css: `
      width: min(100%, 48rem); padding: 0; overflow: clip;
      .data-scroll { overflow-x: auto; } .data-scroll:focus-visible { ${FOCUS} outline-offset: -2px; }
      table { width: 100%; min-width: 34rem; border-collapse: separate; border-spacing: 0; font-size: .9375rem; } th, td { padding: .85rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: center; } thead th { vertical-align: bottom; padding-block: 1.25rem; } tbody th[scope='row'] { position: sticky; inset-inline-start: 0; z-index: 1; width: 34%; background: var(--al-surface); font-weight: 500; text-align: start; } thead th:first-child { width: 34%; }
      thead th:nth-child(3), tbody td:nth-child(3), tfoot td:nth-child(3) { background: var(--al-accent-soft); }
      .data-plan { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .4rem; font-size: 1rem; font-weight: 700; } .data-price { display: block; margin-top: .25rem; color: var(--al-muted); font-size: .8125rem; font-weight: 400; } .data-price b { color: var(--al-fg); font-size: 1.125rem; }
      .data-group th { padding-block: .6rem; background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-align: start; text-transform: uppercase; }
      tbody td .al-icon { color: var(--al-accent-ink); vertical-align: middle; } tbody td:has(.al-icon[class*='minus']) { color: var(--al-muted); } tfoot td { border-bottom: 0; padding-block: 1rem; }`,
  },
  {
    id: 'data-pivot-heat', name: 'Pivot table with heat shading',
    blurb: 'Revenue by region and quarter as a pivot with row and column totals, each cell shaded in five steps of the accent so patterns show before the numbers are read, a Low to High scale and a sticky first column.',
    tags: ['pivot', 'heatmap', 'totals', 'finance'],
    build: () => {
      const all = REGIONS.flatMap((r) => r[1]);
      const lo = Math.min(...all);
      const hi = Math.max(...all);
      const level = (v) => 1 + Math.min(4, Math.floor(((v - lo) / (hi - lo)) * 5));
      const colTotals = QUARTERS.map((_, q) => REGIONS.reduce((a, r) => a + r[1][q], 0));
      const grand = colTotals.reduce((a, b) => a + b, 0);
      return h('div.al-card', {},
        h('div.data-head', {}, h('div', {}, h('h3.al-h4', {}, 'Revenue by region'), h('p.data-sub', {}, '2026 · thousands of US dollars')),
          h('div.data-scale', { 'aria-hidden': 'true' }, h('span', {}, 'Low'), [1, 2, 3, 4, 5].map((l) => h('i.data-step', { 'data-l': String(l) })), h('span', {}, 'High'))),
        h('div.data-scroll', { role: 'region', 'aria-label': 'Revenue pivot table', tabindex: '0' }, h('table', {}, h('caption.al-sr', {}, 'Revenue by region and quarter'),
          h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Region'), QUARTERS.map((q) => h('th.data-num', { scope: 'col' }, q)), h('th.data-num', { scope: 'col' }, 'Total'))),
          h('tbody', {}, REGIONS.map(([name, vals]) => h('tr', {}, h('th', { scope: 'row' }, name), vals.map((v) => h('td.data-num.data-cell', { 'data-l': String(level(v)) }, fmt(v))), h('td.data-num.data-total', {}, fmt(vals.reduce((a, b) => a + b, 0)))))),
          h('tfoot', {}, h('tr', {}, h('th', { scope: 'row' }, 'Total'), colTotals.map((v) => h('td.data-num', {}, fmt(v))), h('td.data-num', {}, fmt(grand)))))));
    },
    css: `
      width: min(100%, 44rem); padding: 0; overflow: clip;
      .data-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: .75rem 1.5rem; padding: 1.25rem clamp(1rem, 4vw, 1.5rem) 1rem; } h3 { margin: 0; } .data-sub { margin: .2rem 0 0; color: var(--al-muted); font-size: .875rem; }
      .data-scale { display: flex; align-items: center; gap: 3px; color: var(--al-muted); font-size: .75rem; } .data-scale span:first-child { margin-inline-end: .35rem; } .data-scale span:last-child { margin-inline-start: .35rem; } .data-step { width: 1.1rem; height: .75rem; border-radius: .15rem; }
      .data-step[data-l='1'], .data-cell[data-l='1'] { background: color-mix(in oklab, var(--al-accent) 10%, var(--al-surface)); } .data-step[data-l='2'], .data-cell[data-l='2'] { background: color-mix(in oklab, var(--al-accent) 24%, var(--al-surface)); } .data-step[data-l='3'], .data-cell[data-l='3'] { background: color-mix(in oklab, var(--al-accent) 42%, var(--al-surface)); } .data-step[data-l='4'], .data-cell[data-l='4'] { background: color-mix(in oklab, var(--al-accent) 80%, var(--al-surface)); color: var(--al-accent-fg); } .data-step[data-l='5'], .data-cell[data-l='5'] { background: var(--al-accent); color: var(--al-accent-fg); }
      .data-scroll { overflow-x: auto; } .data-scroll:focus-visible { ${FOCUS} outline-offset: -2px; }
      table { width: 100%; min-width: 30rem; border-collapse: separate; border-spacing: 0; font-size: .9375rem; } th, td { padding: .75rem 1rem; border-top: var(--al-hair) solid var(--al-surface); } thead th { border-top: 0; border-bottom: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-align: start; text-transform: uppercase; } tbody th, tfoot th { position: sticky; inset-inline-start: 0; z-index: 1; background: var(--al-surface); font-weight: 600; text-align: start; white-space: nowrap; }
      .data-num { text-align: end; font-variant-numeric: tabular-nums; } thead th.data-num { text-align: end; } .data-total { font-weight: 700; } tfoot th, tfoot td { border-top: var(--al-border-w) solid var(--al-border-strong); font-weight: 700; }`,
  },
  {
    id: 'data-grouped-tasks', name: 'Grouped task list with collapsible sections',
    blurb: 'Tasks grouped by status in native collapsible sections with a count badge, each row a checkbox, title, assignee, due date and priority. Ticking a task strikes its title through, with no script.',
    tags: ['grouped', 'tasks', 'collapsible', 'checkbox'],
    build: (c) => h('div.al-card', {},
      TASKS.map(([group, rows], gi) => h('details.data-group', { open: gi < 2 },
        h('summary', {}, icon('chevron-down', { size: 16 }), h('b', {}, group), h('span.al-badge', {}, String(rows.length))),
        h('ul.data-tasks', {}, rows.map(([title, p, due, [k, s], done], ri) => h('li.data-task', {},
          h('label.data-pick', {}, h('input', { type: 'checkbox', name: c.id(`t${gi}${ri}`), checked: done, 'aria-label': `Mark ${title} as done` })),
          h('span.data-title', {}, title), avatar(p, 'sm'), h('span.data-due', {}, icon('calendar', { size: 14 }), due), badge(k, s))))))),
    css: `
      width: min(100%, 44rem); padding: 0; overflow: clip; ${BADGE_CSS}
      .data-group + .data-group { border-top: var(--al-hair) solid var(--al-border); } .data-group summary { display: flex; align-items: center; gap: .6rem; min-height: 3rem; padding: 0 1rem; background: var(--al-surface-2); list-style: none; cursor: pointer; } .data-group summary::-webkit-details-marker { display: none; } .data-group summary:focus-visible { ${FOCUS} outline-offset: -2px; } .data-group summary > .al-icon { color: var(--al-muted); transition: rotate .2s ease; } .data-group:not([open]) summary > .al-icon { rotate: -90deg; }
      .data-tasks { margin: 0; padding: 0; list-style: none; } .data-task { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .35rem .85rem; padding: .75rem 1rem; border-top: var(--al-hair) solid var(--al-border); } .data-task:hover { background: var(--al-surface-2); }
      .data-pick input { display: block; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--al-accent); cursor: pointer; } .data-title { min-width: 0; font-size: .9375rem; font-weight: 500; } .data-task:has(input:checked) .data-title { color: var(--al-muted); text-decoration: line-through; }
      .data-due { display: none; align-items: center; gap: .35rem; color: var(--al-muted); font-size: .8125rem; white-space: nowrap; } .data-task .al-avatar { grid-column: 3; grid-row: 1; } .data-task .al-badge { grid-column: 2; justify-self: start; }
      @media (min-width: 40em) { .data-task { grid-template-columns: auto minmax(0, 1fr) auto auto auto; } .data-task .al-avatar { grid-column: auto; grid-row: auto; } .data-task .al-badge { grid-column: auto; justify-self: end; min-width: 4.5rem; justify-content: center; } .data-due { display: inline-flex; } }`,
    motion: rise('.data-task', 3),
  },
  {
    id: 'data-key-value', name: 'Detail list (key and value rows)',
    blurb: 'A customer profile as a description list: an avatar header with an Edit button, then labelled rows with copy buttons, a plan badge, a multi-line address and tag chips. Labels sit beside values from tablet width.',
    tags: ['description-list', 'profile', 'details', 'copy'],
    build: () => h('div.al-card', {},
      h('div.data-top', {}, avatar(0, 'lg'), h('div.data-name', {}, h('h3.al-h4', {}, who(0)), h('p', {}, 'Head of design · Northwind Labs')), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, icon('pencil', { size: 14 }), 'Edit')),
      h('dl.data-dl', {},
        h('div.data-kv', {}, h('dt', {}, 'Email'), h('dd', {}, h('span', {}, 'maya@northwind.com'), h('button.data-copy', { type: 'button', 'aria-label': 'Copy email' }, icon('copy', { size: 16 })))),
        h('div.data-kv', {}, h('dt', {}, 'Phone'), h('dd', {}, h('span', {}, '+1 (415) 555-0142'), h('button.data-copy', { type: 'button', 'aria-label': 'Copy phone number' }, icon('copy', { size: 16 })))),
        h('div.data-kv', {}, h('dt', {}, 'Plan'), h('dd', {}, h('span', {}, badge('accent', 'Team'), ' $12 per seat, 24 seats'))),
        h('div.data-kv', {}, h('dt', {}, 'Billing address'), h('dd', {}, h('span.data-addr', {}, '120 Market Street', h('br'), 'San Francisco, CA 94105', h('br'), 'United States'))),
        h('div.data-kv', {}, h('dt', {}, 'Customer since'), h('dd', {}, h('span', {}, 'March 3, 2024'))),
        h('div.data-kv', {}, h('dt', {}, 'Tags'), h('dd', {}, h('span.data-tags', {}, ['Design', 'Annual', 'Beta'].map((t) => h('span.al-badge', {}, t))))))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: clip; ${BADGE_CSS}
      .data-top { display: flex; align-items: center; gap: 1rem; padding: 1.25rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } .data-name { flex: 1; min-width: 0; } .data-name h3 { margin: 0; } .data-name p { margin: .15rem 0 0; color: var(--al-muted); font-size: .875rem; }
      .data-dl { margin: 0; } .data-kv { display: grid; gap: .25rem; padding: .9rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } .data-kv:last-child { border-bottom: 0; } .data-kv dt { color: var(--al-muted); font-size: .8125rem; font-weight: 600; } .data-kv dd { display: flex; align-items: flex-start; justify-content: space-between; gap: .75rem; margin: 0; font-size: .9375rem; }
      .data-copy { display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; margin-block: -.3rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .data-copy:hover { background: var(--al-surface-2); color: var(--al-fg); } .data-copy:focus-visible { ${FOCUS} }
      .data-addr { line-height: 1.55; } .data-tags { display: flex; flex-wrap: wrap; gap: .4rem; }
      @media (min-width: 36em) { .data-kv { grid-template-columns: 10rem minmax(0, 1fr); gap: 1rem; } }`,
  },
  {
    id: 'data-timesheet', name: 'Weekly timesheet grid',
    blurb: 'A week of hours by project as real number inputs, weekend columns tinted, row and column totals and a Submit button. The grid scrolls inside its card on phones with the project names kept in view.',
    tags: ['timesheet', 'inputs', 'grid', 'totals'],
    build: (c) => {
      const dayTotals = WD.map((_, d) => SHEET.reduce((a, r) => a + r[1][d], 0));
      const week = dayTotals.reduce((a, b) => a + b, 0);
      return h('div.al-card', {},
        h('div.data-top', {}, h('div', {}, h('h3.al-h4', {}, 'Timesheet'), h('p.data-sub', {}, 'Week of Nov 16 to Nov 22')), h('span.al-badge.al-badge--warning', {}, h('span.al-dot'), 'Draft')),
        h('div.data-scroll', { role: 'region', 'aria-label': 'Hours by project and day', tabindex: '0' }, h('table', {}, h('caption.al-sr', {}, 'Hours per project for each day of the week'),
          h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Project'), WD.map((d) => h('th.data-num', { scope: 'col' }, d)), h('th.data-num', { scope: 'col' }, 'Total'))),
          h('tbody', {}, SHEET.map(([proj, hours], r) => h('tr', {}, h('th', { scope: 'row' }, proj),
            hours.map((v, d) => h('td.data-num', { 'data-end': d > 4 ? 'true' : undefined }, h('input.data-hours', { type: 'number', name: c.id(`h${r}${d}`), value: String(v), min: '0', max: '24', step: '0.5', 'aria-label': `${proj}, ${WD[d]} hours` }))),
            h('td.data-num.data-sum', {}, String(hours.reduce((a, b) => a + b, 0)))))),
          h('tfoot', {}, h('tr', {}, h('th', { scope: 'row' }, 'Total'), dayTotals.map((v) => h('td.data-num', {}, String(v))), h('td.data-num.data-sum', {}, String(week)))))),
        h('div.data-foot', {}, h('span', {}, `${week} hours logged`), h('div.data-pager', {}, h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Save draft'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Submit'))));
    },
    css: `
      width: min(100%, 50rem); padding: 0; overflow: clip; ${BADGE_CSS}
      .data-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } h3 { margin: 0; } .data-sub { margin: .15rem 0 0; color: var(--al-muted); font-size: .875rem; }
      .data-scroll { overflow-x: auto; } .data-scroll:focus-visible { ${FOCUS} outline-offset: -2px; }
      table { width: 100%; min-width: 38rem; border-collapse: separate; border-spacing: 0; font-size: .9375rem; } th, td { padding: .5rem .35rem; border-bottom: var(--al-hair) solid var(--al-border); } thead th { padding-block: .7rem; background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; } thead th:first-child, tbody th, tfoot th { padding-inline: 1rem; text-align: start; } tbody th, tfoot th { position: sticky; inset-inline-start: 0; z-index: 1; background: var(--al-surface); font-weight: 600; white-space: nowrap; } thead th:first-child { position: sticky; inset-inline-start: 0; z-index: 2; }
      .data-num { text-align: center; font-variant-numeric: tabular-nums; } td[data-end='true'] { background: var(--al-surface-2); } .data-sum { padding-inline: 1rem; font-weight: 700; } tfoot th, tfoot td { border-bottom: 0; border-top: var(--al-border-w) solid var(--al-border-strong); font-weight: 700; }
      .data-hours { width: 3.5rem; min-height: 2.25rem; padding: 0 .25rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; text-align: center; font-variant-numeric: tabular-nums; } .data-hours:hover { border-color: var(--al-border-strong); } .data-hours:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); }
      .data-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding: .85rem clamp(1rem, 4vw, 1.5rem); border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .875rem; } .data-pager { display: flex; gap: .5rem; }`,
  },
  {
    id: 'data-leaderboard-table', name: 'Ranked leaderboard rows',
    blurb: 'A sales ranking with a numbered rank (the leader in an accent disc), avatar, name and segment, a revenue bar scaled to the leader, deals closed and quota attainment badges that turn green at one hundred percent.',
    tags: ['ranking', 'leaderboard', 'quota', 'bars'],
    build: () => {
      const top = REPS[0][3];
      return h('div.al-card', {},
        h('div.data-top', {}, h('h3.al-h4', {}, 'Top performers'), h('span.data-sub', {}, 'Q4 to date')),
        h('ol.data-rank', {}, REPS.map(([p, seg, deals, rev, quota], i) => h('li.data-rep', { 'data-top': i === 0 ? 'true' : undefined },
          h('span.data-pos', {}, String(i + 1)), avatar(p),
          h('span.data-person', {}, h('b', {}, who(p)), h('small', {}, seg)),
          h('span.data-deals', {}, `${deals} deals`),
          h('span.data-money', {}, h('b', {}, `$${fmt(rev)}`), h('span.data-meter', {}, h('span.data-fill', { style: `--v:${((rev / top) * 100).toFixed(1)}%` }))),
          h('span', { class: `data-quota al-badge ${quota >= 100 ? 'al-badge--success' : ''}` }, `${quota}% of quota`)))));
    },
    css: `
      width: min(100%, 46rem); padding: 0; overflow: clip;
      .data-top { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding: 1.1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } h3 { margin: 0; } .data-sub { color: var(--al-muted); font-size: .875rem; }
      .data-rank { margin: 0; padding: 0; list-style: none; } .data-rep { display: grid; grid-template-columns: 2rem auto minmax(0, 1fr); align-items: center; gap: .5rem .85rem; padding: .85rem clamp(1rem, 4vw, 1.5rem); border-top: var(--al-hair) solid var(--al-border); } .data-rep:first-child { border-top: 0; } .data-rep:hover { background: var(--al-surface-2); }
      .data-pos { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 50%; color: var(--al-muted); font-size: .875rem; font-weight: 700; font-variant-numeric: tabular-nums; } .data-rep[data-top='true'] .data-pos { background: var(--al-accent); color: var(--al-accent-fg); }
      .data-person { display: grid; min-width: 0; } .data-person small { color: var(--al-muted); font-size: .8125rem; } .data-deals { display: none; color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; }
      .data-money { grid-column: 2 / -1; display: grid; gap: .3rem; font-variant-numeric: tabular-nums; } .data-meter { display: block; height: .375rem; border-radius: 999px; background: var(--al-border); } .data-fill { display: block; width: var(--v); height: 100%; border-radius: inherit; background: var(--al-accent); } .data-quota { grid-column: 2 / -1; justify-self: start; }
      @media (min-width: 48em) { .data-rep { grid-template-columns: 2rem auto minmax(0, 1fr) 5.5rem 10rem 8.5rem; gap: 1rem; } .data-deals { display: block; } .data-money { grid-column: auto; } .data-quota { grid-column: auto; justify-self: end; } }`,
    motion: rise('.data-rep', 5),
  },
  {
    id: 'data-transactions', name: 'Transactions grouped by day',
    blurb: 'A money activity list: a search field and Export button, transactions grouped under Today and Yesterday with the day total, an icon tile, merchant, category, time, a Pending badge and signed amounts, income in green.',
    tags: ['transactions', 'finance', 'search', 'grouped'],
    build: (c) => h('div.al-card', {},
      h('div.data-bar2', {}, h('div.data-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search transactions'), h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search transactions', autocomplete: 'off' })), h('button.al-btn.al-btn--secondary', { type: 'button' }, icon('download', { size: 16 }), 'Export')),
      TX.map(([day, rows]) => {
        const net = rows.reduce((a, r) => a + r[4], 0);
        return h('section.data-day', { 'aria-label': day },
          h('div.data-dayhead', {}, h('h3', {}, day), h('span', {}, `${net < 0 ? '-' : '+'}$${money(Math.abs(net))}`)),
          h('ul.data-tx', {}, rows.map(([name, ic, cat, time, amt, pending]) => h('li.data-row', {},
            h('span.data-tile', {}, icon(ic, { size: 18 })),
            h('span.data-info', {}, h('b', {}, name), h('small', {}, `${cat} · ${time}`), pending ? h('span.al-badge.al-badge--warning', {}, 'Pending') : null),
            h('span', { class: amt > 0 ? 'data-amt data-amt--in' : 'data-amt' }, `${amt > 0 ? '+' : '-'}$${money(Math.abs(amt))}`)))));
      })),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: clip;
      .data-bar2 { display: flex; flex-wrap: wrap; gap: .6rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } .data-search { position: relative; display: flex; flex: 1 1 12rem; align-items: center; } .data-search > .al-icon { position: absolute; inset-inline-start: .85rem; color: var(--al-muted); pointer-events: none; } .data-search input { width: 100%; min-height: 2.75rem; padding: 0 .9rem 0 2.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-fg); font: inherit; } .data-search input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); } .data-search input::placeholder { color: var(--al-muted); }
      .data-day + .data-day { border-top: var(--al-hair) solid var(--al-border); } .data-dayhead { display: flex; align-items: baseline; justify-content: space-between; padding: .85rem clamp(1rem, 4vw, 1.5rem) .35rem; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; } .data-dayhead h3 { margin: 0; font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
      .data-tx { margin: 0; padding: 0 0 .5rem; list-style: none; } .data-row { display: flex; align-items: center; gap: .85rem; padding: .7rem clamp(1rem, 4vw, 1.5rem); } .data-row:hover { background: var(--al-surface-2); }
      .data-tile { display: grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-fg); } .data-row:hover .data-tile { background: var(--al-surface); box-shadow: inset 0 0 0 1px var(--al-border); }
      .data-info { display: grid; flex: 1; justify-items: start; min-width: 0; gap: .1rem; } .data-info b { max-width: 100%; overflow: hidden; font-size: .9375rem; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .data-info small { color: var(--al-muted); font-size: .8125rem; } .data-amt { flex: none; font-weight: 600; font-variant-numeric: tabular-nums; } .data-amt--in { color: var(--al-success-ink); }`,
    motion: rise('.data-row', 3),
  },
  {
    id: 'data-status-uptime', name: 'Status page with 30 day bars',
    blurb: 'A service status board: an all systems operational banner, then four services each with thirty daily bars (operational, degraded or outage, each with a title), the uptime percentage and a legend. Narrow screens keep every bar.',
    tags: ['status', 'uptime', 'monitoring', 'bars'],
    build: () => h('div.al-card', {},
      h('div.data-banner', {}, icon('circle-check', { size: 20 }), h('span', {}, h('b', {}, 'All systems operational'), h('small', {}, 'Updated 2 minutes ago'))),
      h('ul.data-svcs', {}, SVCS.map(([name, uptime, bad]) => h('li.data-svc', {},
        h('div.data-line', {}, h('b', {}, name), h('span', {}, `${uptime} uptime`)),
        h('div.data-days', { role: 'img', 'aria-label': `${name}: ${uptime} uptime over the last 30 days` }, Array.from({ length: 30 }, (_, d) => {
          const s = bad[d] || 'ok';
          return h('span.data-day', { 'data-s': s, title: `${30 - d} days ago: ${STATE_WORD[s]}` });
        }))))),
      h('div.data-legend', {}, h('span', {}, '30 days ago'), h('ul.data-keys', { 'aria-label': 'Legend' }, [['ok', 'Operational'], ['warn', 'Degraded'], ['down', 'Outage']].map(([s, t]) => h('li', {}, h('i.data-day', { 'data-s': s }), t))), h('span', {}, 'Today'))),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: clip;
      .data-banner { display: flex; align-items: center; gap: .85rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); background: color-mix(in oklab, var(--al-success) 12%, var(--al-surface)); color: var(--al-success-ink); } .data-banner span { display: grid; } .data-banner b { color: var(--al-fg); font-size: 1rem; } .data-banner small { color: var(--al-muted); }
      .data-svcs { display: grid; gap: 1.4rem; margin: 0; padding: 1.4rem clamp(1rem, 4vw, 1.5rem); list-style: none; } .data-svc { display: grid; gap: .5rem; } .data-line { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; } .data-line span { color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .data-days { display: flex; gap: 2px; height: 2rem; } .data-day { flex: 1 1 0; min-width: 0; border-radius: .125rem; background: var(--al-success); } .data-day[data-s='warn'] { background: var(--al-warning); } .data-day[data-s='down'] { background: var(--al-danger); } .data-days .data-day:hover { opacity: .7; }
      .data-legend { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1rem; padding: .85rem clamp(1rem, 4vw, 1.5rem); border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .8125rem; } .data-keys { display: flex; flex-wrap: wrap; gap: .35rem 1rem; margin: 0; padding: 0; list-style: none; } .data-keys li { display: inline-flex; align-items: center; gap: .4rem; } .data-keys .data-day { flex: none; width: .65rem; height: .65rem; }`,
    motion: '.data-days { animation: fade .8s ease both; }',
  },
];
