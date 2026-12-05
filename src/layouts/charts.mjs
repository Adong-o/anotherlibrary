// Charts: SVG and CSS only, no chart library and no script. Values appear on hover or keyboard focus, every plot can open a table view.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import {
  FOCUS, fmt, pct, nice, lineD, areaD, head, yAxis, xAxis, tableView, rise, grow,
  VARS, INK, TINT, GREY, HEAD_CSS, LEGEND_CSS, PLOT_CSS, TIP_CSS, SW_CSS, COL_CSS, SVG_CSS, STROKE_CSS, AREA_CSS, HITS_CSS, DOT_CSS, END_CSS, TV_CSS,
} from './_chart-kit.mjs';
import MORE from './_charts-more.mjs';

const W = 600;
const H = 240;
const REV = [['Jan', 42], ['Feb', 48], ['Mar', 45], ['Apr', 58], ['May', 64], ['Jun', 61], ['Jul', 72], ['Aug', 78], ['Sep', 74], ['Oct', 86], ['Nov', 92], ['Dec', 104]];
const QTR = [['Q1', 220, 180], ['Q2', 260, 210], ['Q3', 245, 195], ['Q4', 310, 240]];
const WAU = [820, 870, 850, 910, 980, 960, 1040, 1100, 1080, 1170, 1230, 1284];
const CHAN = [['Organic', [320, 340, 390, 360, 410, 380, 440]], ['Direct', [210, 230, 220, 260, 250, 270, 290]], ['Referral', [90, 120, 110, 160, 150, 190, 210]]];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const PLAN = [['Starter', [18, 19, 19, 20, 21, 21, 22, 23, 23, 24, 25, 26]], ['Team', [14, 16, 17, 19, 21, 23, 26, 28, 30, 32, 35, 38]], ['Enterprise', [10, 13, 9, 19, 22, 17, 24, 27, 21, 30, 32, 40]]];
const MONTHS = REV.map((r) => r[0]);
const GEO = [['United States', 48200], ['United Kingdom', 31400], ['Germany', 24800], ['India', 19600], ['Brazil', 14200], ['Japan', 11800]];
const STACK = [['Q1', [18, 14, 10]], ['Q2', [19, 17, 13]], ['Q3', [22, 21, 19]], ['Q4', [26, 38, 40]]];
const NAMES = ['Starter', 'Team', 'Enterprise'];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const AXIS = `width: min(100%, 44rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS} ${PLOT_CSS} ${TIP_CSS} ${TV_CSS}`;

export default [
  {
    id: 'charts-columns', name: 'Column chart with hover values',
    blurb: 'Monthly revenue as slim rounded columns on a hairline grid with a labelled peak, other columns dimming under the pointer, a tooltip on hover or focus and a table view underneath.',
    tags: ['columns', 'bar', 'tooltip', 'table-view'],
    build: () => {
      const { top, ticks } = nice(104);
      const peak = Math.max(...REV.map((r) => r[1]));
      return h('div.al-card', {},
        head('Revenue by month', '2026 · thousands of US dollars'),
        h('div.chart-plot', {}, yAxis(ticks),
          h('div.chart-cols', {}, REV.map(([m, v]) => h('button.chart-hit.chart-col', { type: 'button', 'aria-label': `${m}: $${v}K`, style: `--v:${pct(v, top)}` },
            h('span.chart-bar'),
            v === peak ? h('span.chart-cap', {}, `$${v}K`) : null,
            h('span.chart-tip', {}, h('b', {}, m), h('span', {}, 'Revenue', h('strong', {}, `$${v}K`))))))),
        xAxis(MONTHS, true),
        tableView(['Month', 'Revenue ($K)'], REV, 'Revenue by month'));
    },
    css: `
      ${AXIS} ${COL_CSS}
      .chart-cap { position: absolute; inset-block-end: calc(var(--v) + .3rem); inset-inline-start: 50%; translate: -50% 0; color: var(--al-fg); font-size: .75rem; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }`,
    motion: grow('.chart-bar'),
  },
  {
    id: 'charts-grouped', name: 'Grouped columns, two periods',
    blurb: 'This year against last year by quarter: paired columns with a two pixel gap, an accent for the current period and a lighter tint for the previous one, a legend, a tooltip with both values and a table view.',
    tags: ['grouped', 'comparison', 'legend', 'quarters'],
    build: () => {
      const { top, ticks } = nice(310);
      return h('div.al-card', {},
        head('Revenue by quarter', 'Thousands of US dollars', ['This year', 'Last year']),
        h('div.chart-plot', {}, yAxis(ticks),
          h('div.chart-cols', {}, QTR.map(([q, a, b]) => h('button.chart-hit.chart-col', { type: 'button', 'aria-label': `${q}: this year $${a}K, last year $${b}K` },
            h('span.chart-bar', { 'data-s': '1', style: `--v:${pct(a, top)}` }),
            h('span.chart-bar', { 'data-s': '2', style: `--v:${pct(b, top)}` }),
            h('span.chart-tip', {}, h('b', {}, q),
              h('span', {}, h('i.chart-sw', { 'data-s': '1' }), 'This year', h('strong', {}, `$${a}K`)),
              h('span', {}, h('i.chart-sw', { 'data-s': '2' }), 'Last year', h('strong', {}, `$${b}K`))))))),
        xAxis(QTR.map((r) => r[0])),
        tableView(['Quarter', 'This year ($K)', 'Last year ($K)'], QTR, 'Revenue by quarter'));
    },
    css: `
      ${AXIS} ${LEGEND_CSS} ${SW_CSS} ${COL_CSS}
      --c2: ${TINT}; .chart-bar[data-s='2'] { background: var(--c2); } .chart-bar { flex-basis: 1.5rem; }`,
    motion: grow('.chart-bar'),
  },
  {
    id: 'charts-line-area', name: 'Line chart with area wash',
    blurb: 'One series as a two pixel line over a ten percent wash, a labelled end point and a delta badge. A crosshair, a marker and a tooltip follow the pointer or the arrow keys, and the data is available as a table.',
    tags: ['line', 'area', 'crosshair', 'trend'],
    build: () => {
      const { top, ticks } = nice(Math.max(...WAU));
      const n = WAU.length;
      const p = WAU.map((v, i) => [((i + 0.5) / n) * W, H - (v / top) * H]);
      const last = WAU[n - 1];
      return h('div.al-card', {},
        head('Weekly active users', 'Last 12 weeks', [], h('span.al-badge.al-badge--success', {}, icon('trending-up', { size: 14 }), '+12.4% vs previous')),
        h('div.chart-plot', {}, yAxis(ticks),
          h('svg.chart-svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' }, h('path.chart-area', { d: areaD(p, H) }), h('path.chart-line', { d: lineD(p) })),
          h('div.chart-hits', {}, WAU.map((v, i) => h('button.chart-hit', { type: 'button', 'aria-label': `Week ${i + 1}: ${fmt(v)} users`, style: `--y1:${pct(v, top)}` },
            h('span.chart-dot', { 'data-s': '1' }),
            h('span.chart-tip', {}, h('b', {}, `Week ${i + 1}`), h('span', {}, 'Active users', h('strong', {}, fmt(v))))))),
          h('span.chart-end', { style: `--x:${(((n - 0.5) / n) * 100).toFixed(2)}%;--y:${pct(last, top)}` }, h('b', {}, fmt(last)))),
        xAxis(WAU.map((_, i) => `W${i + 1}`), true),
        tableView(['Week', 'Active users'], WAU.map((v, i) => [`Week ${i + 1}`, fmt(v)]), 'Weekly active users'));
    },
    css: `
      ${AXIS} ${SVG_CSS} ${STROKE_CSS} ${AREA_CSS} ${HITS_CSS} ${DOT_CSS} ${END_CSS}`,
    motion: '.chart-line { stroke-dasharray: 1; stroke-dashoffset: 0; animation: fade .8s ease both; } .chart-area { animation: fade 1.1s ease both; }',
  },
  {
    id: 'charts-multi-line', name: 'Multi-series line chart',
    blurb: 'Three traffic channels over a week as separate lines in an accent, an ink and a tint. A legend names them, and one tooltip lists every series with its marker and value at the hovered day.',
    tags: ['multi-series', 'lines', 'legend', 'channels'],
    build: () => {
      const all = CHAN.flatMap((c) => c[1]);
      const { top, ticks } = nice(Math.max(...all));
      const n = DAYS.length;
      const paths = CHAN.map(([, vals]) => vals.map((v, i) => [((i + 0.5) / n) * W, H - (v / top) * H]));
      return h('div.al-card', {},
        head('Traffic by channel', 'Sessions per day, last 7 days', CHAN.map((c) => c[0])),
        h('div.chart-plot', {}, yAxis(ticks),
          h('svg.chart-svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' }, paths.map((p, k) => h('path.chart-line', { 'data-s': String(k + 1), d: lineD(p) }))),
          h('div.chart-hits', {}, DAYS.map((d, i) => h('button.chart-hit', { type: 'button', 'aria-label': `${d}: ${CHAN.map(([nm, v]) => `${nm} ${fmt(v[i])}`).join(', ')}`, style: CHAN.map(([, v], k) => `--y${k + 1}:${pct(v[i], top)}`).join(';') },
            CHAN.map((_, k) => h('span.chart-dot', { 'data-s': String(k + 1) })),
            h('span.chart-tip', {}, h('b', {}, d), CHAN.map(([nm, v], k) => h('span', {}, h('i.chart-sw', { 'data-s': String(k + 1) }), nm, h('strong', {}, fmt(v[i])))))))))
        , xAxis(DAYS),
        tableView(['Day', ...CHAN.map((c) => c[0])], DAYS.map((d, i) => [d, ...CHAN.map((c) => fmt(c[1][i]))]), 'Traffic by channel'));
    },
    css: `
      ${AXIS} ${LEGEND_CSS} ${SW_CSS} ${SVG_CSS} ${STROKE_CSS} ${HITS_CSS} ${DOT_CSS}`,
    motion: '.chart-line { animation: fade .8s ease both; }',
  },
  {
    id: 'charts-stacked-area', name: 'Stacked area by plan',
    blurb: 'Revenue split across three plans as stacked areas with a two pixel surface gap between layers, a legend, a vertical crosshair and a tooltip listing each plan and the total for the hovered month.',
    tags: ['stacked', 'area', 'composition', 'plans'],
    build: () => {
      const n = MONTHS.length;
      const totals = MONTHS.map((_, i) => sum(PLAN.map((s) => s[1][i])));
      const { top, ticks } = nice(Math.max(...totals));
      const cum = PLAN.map((_, k) => MONTHS.map((__, i) => sum(PLAN.slice(0, k + 1).map((s) => s[1][i]))));
      const pts = cum.map((row) => row.map((v, i) => [((i + 0.5) / n) * W, H - (v / top) * H]));
      return h('div.al-card', {},
        head('Revenue by plan', '2026 · thousands of US dollars', NAMES),
        h('div.chart-plot', {}, yAxis(ticks),
          h('svg.chart-svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' },
            [2, 1, 0].map((k) => [h('path.chart-layer', { 'data-s': String(k + 1), d: areaD(pts[k], H) }), h('path.chart-edge', { d: lineD(pts[k]) })])),
          h('div.chart-hits', {}, MONTHS.map((m, i) => h('button.chart-hit', { type: 'button', 'aria-label': `${m}: ${PLAN.map(([nm, v]) => `${nm} $${v[i]}K`).join(', ')}, total $${totals[i]}K` },
            h('span.chart-tip', {}, h('b', {}, m), PLAN.map(([nm, v], k) => h('span', {}, h('i.chart-sw', { 'data-s': String(k + 1) }), nm, h('strong', {}, `$${v[i]}K`))), h('span', {}, 'Total', h('strong', {}, `$${totals[i]}K`))))))),
        xAxis(MONTHS, true),
        tableView(['Month', ...NAMES, 'Total ($K)'], MONTHS.map((m, i) => [m, ...PLAN.map((s) => s[1][i]), totals[i]]), 'Revenue by plan'));
    },
    css: `
      ${AXIS} ${LEGEND_CSS} ${SW_CSS} ${SVG_CSS} ${HITS_CSS}
      --c2: ${TINT}; --c3: ${GREY}; .chart-layer { stroke: none; } .chart-layer[data-s='1'] { fill: var(--c1); } .chart-layer[data-s='2'] { fill: var(--c2); } .chart-layer[data-s='3'] { fill: var(--c3); }
      .chart-edge { fill: none; stroke: var(--al-surface); stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke; }`,
    motion: '.chart-layer { animation: fade .9s ease both; }',
  },
  {
    id: 'charts-bars-ranked', name: 'Ranked horizontal bars',
    blurb: 'A ranked list of countries by visitors as thin bars from a shared baseline with the value printed at each tip, the right ends rounded and the others dimming while one row is hovered.',
    tags: ['horizontal', 'ranking', 'labels', 'countries'],
    build: () => {
      const max = GEO[0][1];
      return h('div.al-card', {},
        head('Visitors by country', 'Last 30 days'),
        h('ol.chart-bars', {}, GEO.map(([name, v]) => h('li.chart-row', {}, h('span.chart-name', {}, name), h('span.chart-track', {}, h('span.chart-fill', { style: `--v:${pct(v, max)}` }, h('b.chart-val', {}, fmt(v))))))));
    },
    css: `
      width: min(100%, 36rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-bars { display: grid; gap: .65rem; margin: 0; padding: 0; list-style: none; } .chart-row { display: grid; grid-template-columns: 6.5rem minmax(0, 1fr); align-items: center; gap: .75rem; font-size: .9375rem; } @media (min-width: 40em) { .chart-row { grid-template-columns: 8.5rem minmax(0, 1fr); } }
      .chart-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .chart-track { position: relative; display: block; height: 1.25rem; margin-inline-end: 4rem; }
      .chart-fill { position: relative; display: block; width: var(--v); height: 100%; border-radius: 0 .25rem .25rem 0; background: var(--c1); transition: opacity .15s ease; }
      .chart-val { position: absolute; inset-inline-start: calc(100% + .5rem); inset-block-start: 50%; translate: 0 -50%; font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .chart-bars:has(.chart-row:hover) .chart-row:not(:hover) .chart-fill { opacity: .45; }`,
    motion: '.chart-fill { transform-origin: 0 50%; animation: grow-x .7s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-bars-stacked', name: 'Horizontal stacked bars',
    blurb: 'Quarterly revenue split by plan as stacked bars with two pixel gaps and the total at each end. A tooltip gives a segment its amount and share, a legend names the plans and a table view repeats everything.',
    tags: ['stacked', 'horizontal', 'share', 'totals'],
    build: () => {
      const totals = STACK.map((r) => sum(r[1]));
      const max = Math.max(...totals);
      return h('div.al-card', {},
        head('Revenue by plan', 'Thousands of US dollars per quarter', NAMES),
        h('ol.chart-bars', {}, STACK.map(([q, vals], i) => h('li.chart-row', {},
          h('span.chart-name', {}, q),
          h('span.chart-track', { style: `--t:${pct(totals[i], max)}` },
            h('span.chart-stack', {}, vals.map((v, k) => h('button.chart-hit.chart-seg', { type: 'button', 'aria-label': `${q}, ${NAMES[k]}: $${v}K, ${Math.round((v / totals[i]) * 100)}% of the quarter`, style: `--w:${((v / totals[i]) * 100 * (totals[i] / max)).toFixed(2)}%` },
              h('span.chart-tip', {}, h('b', {}, `${q} · ${NAMES[k]}`), h('span', {}, 'Revenue', h('strong', {}, `$${v}K`)), h('span', {}, 'Share', h('strong', {}, `${Math.round((v / totals[i]) * 100)}%`)))))),
            h('b.chart-total', {}, `$${totals[i]}K`))))),
        tableView(['Quarter', ...NAMES, 'Total ($K)'], STACK.map(([q, v], i) => [q, ...v, totals[i]]), 'Revenue by plan and quarter'));
    },
    css: `
      width: min(100%, 40rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS} ${LEGEND_CSS} ${TIP_CSS} ${TV_CSS}
      .chart-bars { display: grid; gap: 1.1rem; margin: 0; padding: 0; list-style: none; } .chart-row { display: grid; grid-template-columns: 2.5rem minmax(0, 1fr); align-items: center; gap: .75rem; font-size: .9375rem; } .chart-name { color: var(--al-muted); font-weight: 600; }
      .chart-track { position: relative; display: block; height: 1.5rem; margin-inline-end: 4rem; } .chart-stack { display: flex; gap: 2px; width: 100%; height: 100%; }
      .chart-seg { flex: none; width: var(--w); height: 100%; background: var(--c1); transition: opacity .15s ease; cursor: default; } .chart-seg:nth-child(2) { background: var(--c2); } .chart-seg:nth-child(3) { background: var(--c3); } .chart-seg:last-child { border-radius: 0 .25rem .25rem 0; }
      .chart-bars:has(.chart-seg:hover) .chart-seg:not(:hover), .chart-bars:has(.chart-seg:focus-visible) .chart-seg:not(:focus-visible) { opacity: .5; }
      .chart-total { position: absolute; inset-inline-start: calc(var(--t) + .5rem); inset-block-start: 50%; translate: 0 -50%; font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .chart-stack .chart-seg:nth-child(n) .chart-tip { inset-block-start: auto; inset-block-end: calc(100% + .4rem); inset-inline-start: 0; inset-inline-end: auto; translate: 0 0; } .chart-stack .chart-seg:last-child .chart-tip { inset-inline-start: auto; inset-inline-end: 0; }`,
    motion: '.chart-seg { transform-origin: 0 50%; animation: grow-x .7s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  ...MORE,
];
