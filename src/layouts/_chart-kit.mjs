// Shared pieces for the charts family. Everything is drawn from the palette tokens, so a chart follows any colorway and
// both modes. Hover and keyboard values come from real buttons (no script), and every chart can carry a table view.
//   marks: 4px rounded data ends, 2px lines, 2px surface gaps between touching fills, markers of 8px or more, hairline grid.
//   series: c1 accent, c2 ink, c3 accent tint, c4 grey. Identity is never colour alone: legend, labels and tooltips name each series.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';

export const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
export const fmt = (n) => Number(n).toLocaleString('en-US');
export const pct = (v, top) => `${((v / top) * 100).toFixed(1)}%`;

/** A round axis for a maximum: 4 steps with clean numbers. */
export function nice(max, n = 4) {
  const raw = max / n;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((m) => m * mag).find((s) => s >= raw);
  return { top: step * n, ticks: Array.from({ length: n + 1 }, (_, i) => fmt(step * i)) };
}

export const lineD = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
export const areaD = (p, base) => `${lineD(p)} L${p[p.length - 1][0].toFixed(1)} ${base} L${p[0][0].toFixed(1)} ${base} Z`;
/** Seeded pseudo random, so every build draws the same data. */
export const seeded = (seed) => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };

export const head = (title, sub, legend = [], extra = null) => h('div.chart-head', {},
  h('div', {}, h('h3.al-h4', {}, title), h('p.chart-sub', {}, sub)),
  legend.length ? h('ul.chart-legend', { 'aria-label': 'Legend' }, legend.map((t) => h('li.chart-key', {}, t))) : null,
  extra);
export const yAxis = (labels) => h('ul.chart-grid', { 'aria-hidden': 'true' }, labels.map((t) => h('li', {}, h('span', {}, t))));
export const xAxis = (labels, dense = false) => h('ol.chart-x', { 'aria-hidden': 'true', 'data-dense': dense ? 'true' : undefined }, labels.map((t) => h('li', {}, t)));
export const tableView = (cols, rows, caption) => h('details.chart-tv', {},
  h('summary', {}, 'View as table', icon('chevron-down', { size: 16 })),
  h('div.chart-scroll', { role: 'region', 'aria-label': `${caption} as a table`, tabindex: '0' },
    h('table', {}, h('caption.al-sr', {}, caption),
      h('thead', {}, h('tr', {}, cols.map((c, i) => h('th', { scope: 'col', class: i ? 'chart-num' : undefined }, c)))),
      h('tbody', {}, rows.map((r) => h('tr', {}, r.map((v, i) => (i ? h('td.chart-num', {}, String(v)) : h('th', { scope: 'row' }, String(v))))))))));
export const rise = (sel, n = 6) => `${sel} { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } ${Array.from({ length: n - 1 }, (_, k) => `${sel}:nth-child(${k + 2}) { animation-delay: ${(k + 1) * 60}ms; }`).join(' ')}`;
export const grow = (sel) => `${sel} { transform-origin: 50% 100%; animation: grow-y .7s cubic-bezier(.2, .7, .2, 1) both; }`;

export const INK = 'color-mix(in oklab, var(--al-fg) 70%, var(--al-surface))';
export const TINT = 'color-mix(in oklab, var(--al-accent) 50%, var(--al-surface))';
export const GREY = 'color-mix(in oklab, var(--al-fg) 34%, var(--al-surface))';
export const VARS = `--c1: var(--al-accent); --c2: ${INK}; --c3: ${TINT}; --c4: ${GREY}; --grid: color-mix(in oklab, var(--al-border) 80%, var(--al-surface));`;

export const HEAD_CSS = `
  .chart-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: .75rem 1.5rem; margin-bottom: 1.25rem; } .chart-head h3 { margin: 0; } .chart-sub { margin: .2rem 0 0; color: var(--al-muted); font-size: .875rem; }`;
export const LEGEND_CSS = `
  .chart-legend { display: flex; flex-wrap: wrap; gap: .35rem 1rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .8125rem; }
  .chart-key { display: inline-flex; align-items: center; gap: .45rem; } .chart-key::before { content: ''; flex: none; width: .65rem; height: .65rem; border-radius: .15rem; background: var(--k, var(--c1)); }
  .chart-key:nth-child(2) { --k: var(--c2); } .chart-key:nth-child(3) { --k: var(--c3); } .chart-key:nth-child(4) { --k: var(--c4); }`;
export const PLOT_CSS = `
  .chart-plot { position: relative; height: 14rem; margin: .25rem 0 0 2.75rem; } @media (min-width: 48em) { .chart-plot { height: 16rem; } }
  .chart-grid { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; pointer-events: none; } .chart-grid li { position: absolute; inset-inline: 0; border-top: 1px solid var(--grid); }
  .chart-grid li:nth-child(1) { inset-block-end: 0; border-top-color: var(--al-border-strong); } .chart-grid li:nth-child(2) { inset-block-end: 25%; } .chart-grid li:nth-child(3) { inset-block-end: 50%; } .chart-grid li:nth-child(4) { inset-block-end: 75%; } .chart-grid li:nth-child(5) { inset-block-end: 100%; }
  .chart-grid span { position: absolute; inset-inline-end: calc(100% + .6rem); translate: 0 -50%; color: var(--al-muted); font-size: .75rem; font-variant-numeric: tabular-nums; }
  .chart-x { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); margin: .6rem 0 0 2.75rem; padding: 0; list-style: none; color: var(--al-muted); font-size: .75rem; text-align: center; } .chart-x li { white-space: nowrap; }
  .chart-x[data-dense='true'] li:nth-child(even) { visibility: hidden; } @media (min-width: 40em) { .chart-x[data-dense='true'] li:nth-child(even) { visibility: visible; } }`;
export const TIP_CSS = `
  .chart-hit { position: relative; display: block; min-width: 0; padding: 0; border: 0; background: transparent; color: inherit; font: inherit; cursor: default; } .chart-hit:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
  .chart-tip { position: absolute; z-index: 5; inset-block-start: .25rem; inset-inline-start: 50%; translate: -50% 0; display: none; gap: .3rem; min-width: 9rem; padding: .6rem .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-lg); font-size: .8125rem; line-height: 1.3; text-align: start; white-space: nowrap; pointer-events: none; }
  .chart-tip b { font-weight: 700; } .chart-tip span { display: flex; align-items: center; gap: .5rem; color: var(--al-muted); } .chart-tip strong { margin-inline-start: auto; padding-inline-start: 1rem; color: var(--al-fg); font-variant-numeric: tabular-nums; }
  .chart-hit:hover .chart-tip, .chart-hit:focus-visible .chart-tip { display: grid; } .chart-hit:nth-child(-n+4) .chart-tip { inset-inline-start: 0; translate: 0 0; } .chart-hit:nth-last-child(-n+4) .chart-tip { inset-inline-start: auto; inset-inline-end: 0; translate: 0 0; }`;
export const SW_CSS = `
  .chart-sw { flex: none; width: .65rem; height: .65rem; border-radius: .15rem; background: var(--k, var(--c1)); } .chart-sw[data-s='2'] { --k: var(--c2); } .chart-sw[data-s='3'] { --k: var(--c3); } .chart-sw[data-s='4'] { --k: var(--c4); }`;
export const COL_CSS = `
  .chart-cols { position: absolute; inset: 0; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); } .chart-col { display: flex; align-items: flex-end; justify-content: center; gap: 2px; padding-inline: 1px; }
  .chart-bar { position: relative; flex: 0 1 1.5rem; height: var(--v); min-width: 0; border-radius: .25rem .25rem 0 0; background: var(--c1); transition: opacity .15s ease; }
  .chart-cols:has(.chart-col:hover) .chart-col:not(:hover) .chart-bar, .chart-cols:has(.chart-col:focus-visible) .chart-col:not(:focus-visible) .chart-bar { opacity: .45; }`;
export const SVG_CSS = `
  .chart-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }`;
export const STROKE_CSS = `
  .chart-line { fill: none; stroke: var(--c1); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; } .chart-line[data-s='2'] { stroke: var(--c2); } .chart-line[data-s='3'] { stroke: var(--c3); }`;
export const AREA_CSS = `
  .chart-area { fill: var(--c1); fill-opacity: .1; stroke: none; }`;
export const HITS_CSS = `
  .chart-hits { position: absolute; inset: 0; display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); } .chart-hit::before { content: ''; position: absolute; inset-block: 0; inset-inline-start: 50%; width: 1px; background: var(--al-border-strong); opacity: 0; } .chart-hit:hover::before, .chart-hit:focus-visible::before { opacity: 1; }`;
export const DOT_CSS = `
  .chart-dot { position: absolute; inset-inline-start: 50%; translate: -50% 50%; width: .625rem; height: .625rem; border-radius: 50%; background: var(--c1); box-shadow: 0 0 0 2px var(--al-surface); opacity: 0; } .chart-hit:hover .chart-dot, .chart-hit:focus-visible .chart-dot { opacity: 1; }
  .chart-dot[data-s='1'] { inset-block-end: var(--y1); } .chart-dot[data-s='2'] { inset-block-end: var(--y2); background: var(--c2); } .chart-dot[data-s='3'] { inset-block-end: var(--y3); background: var(--c3); }`;
export const END_CSS = `
  .chart-end { position: absolute; inset-inline-start: var(--x); inset-block-end: var(--y); translate: -50% 50%; width: .625rem; height: .625rem; border-radius: 50%; background: var(--c1); box-shadow: 0 0 0 2px var(--al-surface); pointer-events: none; } .chart-end b { position: absolute; inset-inline-end: calc(100% + .1rem); inset-block-end: calc(100% + .15rem); color: var(--al-fg); font-size: .8125rem; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }`;
export const TV_CSS = `
  .chart-tv { margin-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
  .chart-tv summary { display: flex; align-items: center; gap: .4rem; min-height: 2.75rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; list-style: none; cursor: pointer; } .chart-tv summary::-webkit-details-marker { display: none; } .chart-tv summary:hover { color: var(--al-fg); } .chart-tv summary:focus-visible { ${FOCUS} } .chart-tv summary .al-icon { transition: rotate .2s ease; } .chart-tv[open] summary .al-icon { rotate: 180deg; }
  .chart-scroll { overflow-x: auto; } .chart-scroll:focus-visible { ${FOCUS} } .chart-scroll table { width: 100%; border-collapse: collapse; font-size: .875rem; } .chart-scroll th, .chart-scroll td { padding: .5rem .75rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: start; white-space: nowrap; } .chart-scroll thead th { color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; } .chart-scroll tbody th { font-weight: 600; } .chart-scroll tbody tr:last-child > * { border-bottom: 0; } .chart-scroll .chart-num { text-align: end; font-variant-numeric: tabular-nums; }`;
