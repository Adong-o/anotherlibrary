// Shared kit for the software families (dashboards, workspace tools, app shells).
// Everything is written with the placeholder prefix `dk-` (and the chart kit's `chart-`); `lay(P, def)` renames both to the family prefix,
// so each family ends up with its own `<prefix>-` classes and the lint rules still hold.
import { h, walk } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import {
  FOCUS, fmt, pct, nice, lineD, areaD, yAxis, xAxis, VARS, GREY, TINT,
  PLOT_CSS, TIP_CSS, SW_CSS, COL_CSS, SVG_CSS, STROKE_CSS, AREA_CSS, END_CSS, LEGEND_CSS,
} from './_chart-kit.mjs';

export { FOCUS, fmt, pct, GREY, TINT, VARS };
export const who = (i) => T.person(i).name;
export const first = (i) => who(i).split(' ')[0];
export const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const money = (n, d = 0) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;

// ---------- renaming ----------
const reclass = (P, node) => { walk(node, (n) => { if (n.a.class) n.a.class = n.a.class.split(/\s+/).map((c) => (c.startsWith('chart-') ? `${P}-${c.slice(6)}` : c.startsWith('dk-') ? `${P}-${c.slice(3)}` : c)).join(' '); }); return node; };
const recss = (P, s) => (s ? s.replace(/\.(chart|dk)-/g, `.${P}-`) : s);
export const lay = (P, def) => ({ ...def, build: (c) => reclass(P, def.build(c)), css: recss(P, def.css), motion: recss(P, def.motion) });

// ---------- atoms ----------
export const badge = (k, t) => h('span', { class: k ? `al-badge al-badge--${k}` : 'al-badge' }, h('span.al-dot'), t);
export const delta = (text, good = true) => h('span', { class: `al-badge al-badge--${good ? 'success' : 'danger'}` }, icon(text.startsWith('-') ? 'trending-down' : 'trending-up', { size: 14 }), text);
const spark = (vals) => {
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const d = vals.map((v, i) => `${i ? 'L' : 'M'}${(2 + (i / (vals.length - 1)) * 92).toFixed(1)} ${(24 - ((v - lo) / (hi - lo || 1)) * 20).toFixed(1)}`).join(' ');
  return h('svg.dk-spark', { viewBox: '0 0 96 28', 'aria-hidden': 'true', focusable: 'false' }, h('path.dk-sline', { d }));
};
export const kpi = (label, value, change, good, vals, since = 'vs last 30 days') => h('div.dk-kpi', {},
  h('span.dk-kl', {}, label),
  h('div.dk-kline', {}, h('b.dk-kv', {}, value), vals ? spark(vals) : null),
  h('div.dk-kfoot', {}, delta(change, good), h('span', {}, since)));
export const kpis = (...items) => h('div.dk-kpis', {}, items);
export const panel = (title, sub, aside, ...body) => h('section.dk-panel', {}, h('div.dk-ph', {}, h('div', {}, h('h3', {}, title), sub ? h('p.dk-psub', {}, sub) : null), aside || null), body);
export const range = (c, labels = ['7 days', '30 days', '90 days'], on = 1) => h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Time range' }, labels.map((t, i) => h('label', {}, h('input', { type: 'radio', name: c.id('range'), value: slug(t), checked: i === on }), h('span', {}, t))));
export const link = (text, href = '#') => h('a.dk-more', { href }, text, icon('arrow-right', { size: 14 }));
export const meter = (v) => h('span.dk-meter', { role: 'img', 'aria-label': `${v} percent` }, h('span', { style: `--v:${v}%` }));

export const table = (cols, rows, o = {}) => h('div.dk-scroll', { role: 'region', 'aria-label': o.label || 'Table', tabindex: '0' }, h('table', {}, h('caption.al-sr', {}, o.label || 'Table'),
  h('thead', {}, h('tr', {}, cols.map((t, i) => h('th', { scope: 'col', class: (o.num || []).includes(i) ? 'dk-num' : undefined }, t)))),
  h('tbody', {}, rows.map((r) => h('tr', {}, r.map((v, i) => h(i === 0 ? 'th' : 'td', { scope: i === 0 ? 'row' : undefined, class: (o.num || []).includes(i) ? 'dk-num' : undefined }, v)))))));
export const list = (rows) => h('ul.dk-list', {}, rows.map(([lead, title, sub, end]) => h('li.dk-item', {}, lead, h('span.dk-info', {}, h('b', {}, title), sub ? h('small', {}, sub) : null), end ? h('span.dk-end', {}, end) : null)));
export const tile = (ic, tone = '') => h('span', { class: `dk-tile${tone ? ` dk-tile--${tone}` : ''}` }, icon(ic, { size: 18 }));

// ---------- charts (use the chart kit; renamed with the family) ----------
export const legend = (names) => h('ul.chart-legend', { 'aria-label': 'Legend' }, names.map((t) => h('li.chart-key', {}, t)));
export function areaChart({ series, labels, dense = false }) {
  const { top, ticks } = nice(Math.max(...series.flatMap((s) => s.vals)));
  const n = labels.length;
  const W = 600;
  const H = 240;
  const pts = series.map((s) => s.vals.map((v, i) => [((i + 0.5) / n) * W, H - (v / top) * H]));
  const last = series[0].vals[n - 1];
  return [
    h('div.chart-plot', {}, yAxis(ticks),
      h('svg.chart-svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' }, h('path.chart-area', { d: areaD(pts[0], H) }), pts.map((p, k) => h('path.chart-line', { 'data-s': String(k + 1), d: lineD(p) }))),
      h('span.chart-end', { style: `--x:${(((n - 0.5) / n) * 100).toFixed(2)}%;--y:${pct(last, top)}` }, h('b', {}, fmt(last)))),
    xAxis(labels, dense),
  ];
}
export function colsChart(rows, unit = '', two = false) {
  const { top, ticks } = nice(Math.max(...rows.flatMap((r) => r.slice(1))));
  return [
    h('div.chart-plot', {}, yAxis(ticks), h('div.chart-cols', {}, rows.map(([l, a, b]) => h('button.chart-hit.chart-col', { type: 'button', 'aria-label': `${l}: ${unit}${fmt(a)}${two ? `, ${unit}${fmt(b)}` : ''}` },
      h('span.chart-bar', { 'data-s': '1', style: `--v:${pct(a, top)}` }), two ? h('span.chart-bar', { 'data-s': '2', style: `--v:${pct(b, top)}` }) : null,
      h('span.chart-tip', {}, h('b', {}, l), h('span', {}, two ? [h('i.chart-sw', { 'data-s': '1' }), 'First'] : 'Value', h('strong', {}, `${unit}${fmt(a)}`)), two ? h('span', {}, h('i.chart-sw', { 'data-s': '2' }), 'Second', h('strong', {}, `${unit}${fmt(b)}`)) : null))))),
    xAxis(rows.map((r) => r[0]), rows.length > 8),
  ];
}
export function donut(parts, big, small) {
  const total = parts.reduce((a, p) => a + p[1], 0);
  let cum = 0;
  const arcs = parts.map(([, v], k) => {
    const share = (v / total) * 100;
    const len = share - 0.7;
    const off = -(cum + 0.35);
    cum += share;
    return h('circle.dk-slice', { 'data-s': String(k + 1), cx: '21', cy: '21', r: '15.9155', 'stroke-dasharray': `${len.toFixed(2)} ${(100 - len).toFixed(2)}`, 'stroke-dashoffset': off.toFixed(2) });
  });
  return h('div.dk-donut', {},
    h('div.dk-ringbox', {}, h('svg.dk-ring', { viewBox: '0 0 42 42', role: 'img', 'aria-label': parts.map(([n, v]) => `${n} ${Math.round((v / total) * 100)}%`).join(', ') }, arcs), h('div.dk-center', {}, h('b', {}, big), h('span', {}, small))),
    h('ul.dk-legend2', {}, parts.map(([n, v]) => h('li', {}, h('i.chart-sw'), h('span', {}, n), h('b', {}, `${Math.round((v / total) * 100)}%`)))));
}
export const hbars = (rows) => {
  const max = Math.max(...rows.map((r) => r[1]));
  return h('ol.dk-bars', {}, rows.map(([name, v, text]) => h('li', {}, h('span.dk-bname', {}, name), h('span.dk-btrack', {}, h('span.dk-bfill', { style: `--v:${pct(v, max)}` })), h('b.dk-bval', {}, text || fmt(v)))));
};

// ---------- the shell ----------
export const shell = (c, o) => h('div', {},
  h('aside.dk-side', {},
    h('a.dk-brand', { href: '#' }, h('span.dk-logo', {}, icon(o.logo || 'layers', { size: 18 })), h('span', {}, o.brand || 'Northwind')),
    h('nav.dk-nav', { 'aria-label': 'Main' }, o.groups.map(([g, links]) => h('div.dk-navgroup', {}, h('p.dk-group', {}, g), links.map(([ic, label, cur, n]) => h('a.dk-link', { href: '#', 'aria-current': cur ? 'page' : undefined }, icon(ic, { size: 18 }), h('span', {}, label), n ? h('span.dk-count', {}, String(n)) : null))))),
    h('div.dk-user', {}, avatar(o.person || 0), h('span', {}, h('b', {}, who(o.person || 0)), h('small', {}, o.role || 'Admin')), icon('chevrons-up-down', { size: 16 }))),
  h('div.dk-main', {},
    h('header.dk-top', {},
      h('div.dk-title', {}, h('h2', {}, o.title), o.sub ? h('p', {}, o.sub) : null),
      h('div.dk-search', {}, icon('search', { size: 16 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search', autocomplete: 'off' }), h('kbd', {}, '⌘K')),
      h('button.dk-act', { type: 'button', 'aria-label': 'Notifications' }, icon('bell', { size: 18 }), h('span.dk-dot')),
      o.action || null),
    h('div.dk-body', {}, o.body)));
export const newBtn = (text, ic = 'plus') => h('button.al-btn.al-btn--primary', { type: 'button' }, icon(ic, { size: 16 }), text);

// ---------- css ----------
export const SHELL_CSS = `
  display: grid; min-height: 42rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); color: var(--al-fg); overflow: clip; ${VARS}
  @media (min-width: 64em) { grid-template-columns: 15rem minmax(0, 1fr); }
  .dk-side { display: flex; align-items: center; gap: .5rem; padding: .6rem .75rem; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface); scrollbar-width: none; }
  .dk-brand { display: flex; flex: none; align-items: center; gap: .6rem; padding-inline-end: .5rem; color: var(--al-fg); font-weight: 700; text-decoration: none; } .dk-brand:focus-visible { ${FOCUS} }
  .dk-logo { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
  .dk-nav { display: flex; gap: .15rem; } .dk-navgroup { display: contents; } .dk-group, .dk-user { display: none; }
  .dk-link { display: flex; flex: none; align-items: center; gap: .6rem; min-height: 2.5rem; padding: 0 .75rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 500; text-decoration: none; white-space: nowrap; transition: background-color .15s ease, color .15s ease; } .dk-link:hover { background: var(--al-surface-2); color: var(--al-fg); } .dk-link[aria-current='page'] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; } .dk-link:focus-visible { ${FOCUS} }
  .dk-count { margin-inline-start: auto; padding: .05rem .45rem; border-radius: 999px; background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 600; } .dk-link[aria-current='page'] .dk-count { background: var(--al-accent); color: var(--al-accent-fg); }
  .dk-main { display: grid; grid-template-rows: auto 1fr; min-width: 0; }
  .dk-top { display: flex; align-items: center; gap: .75rem; padding: .85rem clamp(1rem, 3vw, 1.75rem); border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface); }
  .dk-title { flex: 1; min-width: 0; } .dk-title h2 { margin: 0; font-family: var(--al-font-display); font-size: 1.25rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); } .dk-title p { margin: .1rem 0 0; color: var(--al-muted); font-size: .8125rem; }
  .dk-search { position: relative; display: none; align-items: center; } .dk-search > .al-icon { position: absolute; inset-inline-start: .8rem; color: var(--al-muted); pointer-events: none; } .dk-search input { width: 14rem; min-height: 2.5rem; padding: 0 3rem 0 2.35rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-btn); background: var(--al-surface-2); color: var(--al-fg); font: inherit; font-size: .9375rem; } .dk-search input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); } .dk-search input::placeholder { color: var(--al-muted); } .dk-search kbd { position: absolute; inset-inline-end: .6rem; padding: .1rem .4rem; border: var(--al-hair) solid var(--al-border); border-radius: .3rem; background: var(--al-surface); color: var(--al-muted); font: inherit; font-size: .6875rem; }
  .dk-act { position: relative; display: grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; padding: 0; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-fg); cursor: pointer; } .dk-act:hover { background: var(--al-surface-2); } .dk-act:focus-visible { ${FOCUS} } .dk-dot { position: absolute; inset-block-start: .55rem; inset-inline-end: .6rem; width: .5rem; height: .5rem; border: 2px solid var(--al-surface); border-radius: 50%; background: var(--al-danger); }
  .dk-body { display: grid; gap: 1rem; align-content: start; min-width: 0; padding: clamp(1rem, 3vw, 1.75rem); }
  @media (min-width: 40em) { .dk-search { display: flex; } }
  @media (min-width: 64em) {
    .dk-side { flex-direction: column; align-items: stretch; gap: 1rem; padding: 1.1rem .85rem; overflow: visible; border-bottom: 0; border-inline-end: var(--al-hair) solid var(--al-border); } .dk-brand { padding: 0 .5rem; } .dk-nav { flex-direction: column; gap: 1.1rem; } .dk-navgroup { display: grid; gap: .15rem; }
    .dk-group { display: block; margin: 0 .75rem .35rem; color: var(--al-muted); font-size: .6875rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    .dk-user { display: flex; align-items: center; gap: .65rem; margin-top: auto; padding: .6rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); } .dk-user span { display: grid; flex: 1; min-width: 0; font-size: .875rem; } .dk-user small { color: var(--al-muted); } .dk-user .al-icon { color: var(--al-muted); }
  }`;
export const PANEL_CSS = `
  .dk-panel { display: grid; gap: 1rem; align-content: start; min-width: 0; padding: 1.1rem 1.25rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
  .dk-ph { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1rem; } .dk-ph h3 { margin: 0; font-size: 1rem; font-weight: 650; } .dk-psub { margin: .15rem 0 0; color: var(--al-muted); font-size: .8125rem; } .dk-ph .al-seg span { padding: .3rem .7rem; font-size: .8125rem; } .dk-ph .al-seg label { cursor: pointer; }
  .dk-more { display: inline-flex; align-items: center; gap: .3rem; color: var(--al-accent-ink); font-size: .875rem; font-weight: 600; text-decoration: none; } .dk-more:hover { text-decoration: underline; } .dk-more:focus-visible { ${FOCUS} }`;
export const KPI_CSS = `
  .dk-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(11.5rem, 1fr)); gap: 1rem; } .dk-kpi { display: grid; gap: .5rem; min-width: 0; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow-sm); }
  .dk-kl { color: var(--al-muted); font-size: .8125rem; font-weight: 500; } .dk-kline { display: flex; align-items: flex-end; justify-content: space-between; gap: .75rem; } .dk-kv { font-family: var(--al-font-display); font-size: 1.75rem; line-height: 1.1; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); font-variant-numeric: tabular-nums; }
  .dk-kfoot { display: flex; flex-wrap: wrap; align-items: center; gap: .3rem .6rem; color: var(--al-muted); font-size: .75rem; } .dk-spark { flex: none; width: 4.5rem; height: 1.75rem; } .dk-sline { fill: none; stroke: var(--c1); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }`;
export const TABLE_CSS = `
  .dk-scroll { overflow-x: auto; } .dk-scroll:focus-visible { ${FOCUS} } .dk-scroll table { width: 100%; min-width: 28rem; border-collapse: collapse; font-size: .875rem; } .dk-scroll th, .dk-scroll td { padding: .7rem .75rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: start; vertical-align: middle; white-space: nowrap; } .dk-scroll thead th { color: var(--al-muted); font-size: .6875rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; } .dk-scroll tbody th { font-weight: 600; } .dk-scroll tbody tr:last-child > * { border-bottom: 0; } .dk-scroll tbody tr:hover { background: var(--al-surface-2); } .dk-scroll th:first-child, .dk-scroll td:first-child { padding-inline-start: 0; } .dk-scroll .dk-num { text-align: end; font-variant-numeric: tabular-nums; } .al-badge .al-dot { background: currentColor; }`;
export const LIST_CSS = `
  .dk-list { display: grid; margin: 0; padding: 0; list-style: none; } .dk-item { display: flex; align-items: center; gap: .75rem; padding: .75rem 0; border-top: var(--al-hair) solid var(--al-border); } .dk-item:first-child { padding-top: 0; border-top: 0; } .dk-item:last-child { padding-bottom: 0; } .dk-info { display: grid; flex: 1; min-width: 0; } .dk-info b { overflow: hidden; font-size: .9375rem; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .dk-info small { overflow: hidden; color: var(--al-muted); font-size: .8125rem; text-overflow: ellipsis; white-space: nowrap; } .dk-end { flex: none; font-size: .9375rem; font-weight: 600; font-variant-numeric: tabular-nums; }
  .dk-tile { display: grid; place-items: center; flex: none; width: 2.25rem; height: 2.25rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); } .dk-tile--ok { background: color-mix(in oklab, var(--al-success) 14%, var(--al-surface)); color: var(--al-success-ink); } .dk-tile--warn { background: color-mix(in oklab, var(--al-warning) 18%, var(--al-surface)); color: var(--al-warning-ink); } .dk-tile--bad { background: color-mix(in oklab, var(--al-danger) 14%, var(--al-surface)); color: var(--al-danger-ink); }`;
export const METER_CSS = `
  .dk-meter { display: block; height: .4rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .dk-meter > span { display: block; width: var(--v); height: 100%; border-radius: inherit; background: var(--al-accent); }`;
export const DONUT_CSS = `
  .dk-donut { display: grid; justify-items: center; gap: 1.25rem; } .dk-ringbox { position: relative; width: min(11rem, 70%); aspect-ratio: 1; } .dk-ring { display: block; width: 100%; height: 100%; rotate: -90deg; } .dk-slice { fill: none; stroke: var(--c1); stroke-width: 5; } .dk-slice[data-s='2'] { stroke: var(--c2); } .dk-slice[data-s='3'] { stroke: var(--c3); } .dk-slice[data-s='4'] { stroke: var(--c4); } .dk-slice[data-s='5'] { stroke: var(--grid); }
  .dk-center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; } .dk-center b { font-family: var(--al-font-display); font-size: 1.5rem; font-weight: var(--al-h-weight); font-variant-numeric: tabular-nums; } .dk-center span { color: var(--al-muted); font-size: .75rem; }
  .dk-legend2 { display: grid; gap: .45rem; width: 100%; margin: 0; padding: 0; list-style: none; font-size: .875rem; } .dk-legend2 li { display: flex; align-items: center; gap: .6rem; } .dk-legend2 span { flex: 1; } .dk-legend2 b { font-variant-numeric: tabular-nums; } .dk-legend2 li:nth-child(2) .chart-sw { --k: var(--c2); } .dk-legend2 li:nth-child(3) .chart-sw { --k: var(--c3); } .dk-legend2 li:nth-child(4) .chart-sw { --k: var(--c4); } .dk-legend2 li:nth-child(5) .chart-sw { --k: var(--grid); }`;
export const BARS_CSS = `
  .dk-bars { display: grid; gap: .7rem; margin: 0; padding: 0; list-style: none; } .dk-bars li { display: grid; grid-template-columns: 6rem minmax(0, 1fr) auto; align-items: center; gap: .75rem; font-size: .875rem; } .dk-bname { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .dk-btrack { display: block; height: .75rem; border-radius: 999px; background: var(--al-surface-2); } .dk-bfill { display: block; width: var(--v); height: 100%; border-radius: 999px; background: var(--c1); } .dk-bval { min-width: 3rem; text-align: end; font-variant-numeric: tabular-nums; }`;

const FRAG = {
  panel: PANEL_CSS, kpi: KPI_CSS, table: TABLE_CSS, list: LIST_CSS, meter: METER_CSS, donut: DONUT_CSS, bars: BARS_CSS,
  area: `${PLOT_CSS} ${SVG_CSS} ${STROKE_CSS} ${AREA_CSS} ${END_CSS}`,
  cols: `${PLOT_CSS} ${TIP_CSS} ${SW_CSS} ${COL_CSS} .chart-bar[data-s='2'] { background: var(--c2); }`,
  legend: LEGEND_CSS,
};
export const css = (flags) => `${SHELL_CSS}\n${['panel', ...flags].filter((f, i, a) => a.indexOf(f) === i).map((f) => FRAG[f]).join('\n')}`;
