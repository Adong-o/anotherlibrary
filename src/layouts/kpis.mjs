import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';

/** `up` is the arrow direction, `good` is the color: a falling churn rate points down and is still green. */
const delta = (v, up, good = up) => h('span', { class: `kpi-delta kpi-delta--${good ? 'good' : 'bad'}` }, icon(up ? 'trending-up' : 'trending-down', { size: 14 }), v);
const DELTA_CSS = `
      .kpi-delta { display: inline-flex; align-items: center; gap: .25rem; font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      .kpi-delta--good { color: var(--al-success-ink); } .kpi-delta--bad { color: var(--al-danger-ink); }`;
const LABEL = `.kpi-label { margin: 0; font-size: .875rem; color: var(--al-muted); }`;
const VALUE = `.kpi-value { margin: 0; font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2rem); font-weight: 800; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1.1; }`;

const METRICS = [['Total revenue', '$48,290', '12.5%', true, [30, 42, 38, 55, 48, 62, 58, 72, 66, 80, 76, 92]], ['Active users', '2,840', '8.1%', true, [20, 24, 35, 30, 45, 50, 48, 60, 70, 66, 78, 85]], ['Conversion rate', '3.6%', '0.4%', false, [70, 66, 72, 60, 64, 52, 58, 45, 50, 42, 48, 40]], ['Average order', '$67.40', '5.2%', true, [40, 44, 42, 50, 47, 55, 52, 60, 58, 63, 61, 68]]];
const GRID = (min) => `display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, ${min}), 1fr)); gap: .75rem;`;

function spark(vals) {
  const w = 120, ht = 40;
  const pts = vals.map((v, i) => `${Math.round((i / (vals.length - 1)) * w)},${Math.round(ht - 3 - (v / 100) * (ht - 6))}`);
  return h('svg.kpi-spark', { viewBox: `0 0 ${w} ${ht}`, preserveAspectRatio: 'none', 'aria-hidden': 'true' }, h('polygon.kpi-area', { points: `0,${ht} ${pts.join(' ')} ${w},${ht}` }), h('polyline.kpi-line', { points: pts.join(' ') }));
}

export default [
  {
    id: 'kpis-stat-row', name: 'Stat cards row',
    blurb: 'Four clean metric cards with a muted label, a large tabular value and a colored change badge with an arrow, reflowing from four columns down to one.',
    tags: ['stats', 'delta', 'cards'],
    build: () => h('div', {}, METRICS.map(([l, v, d, up]) => h('div.al-card.kpi-card', {}, h('p.kpi-label', {}, l), h('p.kpi-value', {}, v), h('p.kpi-foot', {}, delta(d, up), h('span', {}, 'vs last month'))))),
    css: `
      ${GRID('12.5rem')} width: min(100%, 60rem);
      .kpi-card { display: grid; gap: .35rem; padding: 1.1rem 1.25rem; }
      ${LABEL}
      ${VALUE}
      .kpi-foot { display: flex; align-items: center; gap: .5rem; margin: 0; font-size: .8125rem; color: var(--al-muted); }${DELTA_CSS}`,
  },
  {
    id: 'kpis-sparkline', name: 'Cards with sparklines',
    blurb: 'Metric cards that end in a small inline SVG trend line with a soft area fill; a falling metric switches the line to the danger color.',
    tags: ['sparkline', 'trend', 'svg'],
    build: () => h('div', {}, METRICS.map(([l, v, d, up, series]) => h('div', { class: `al-card kpi-card${up ? '' : ' kpi-card--down'}` },
      h('div.kpi-top', {}, h('p.kpi-label', {}, l), delta(d, up)), h('p.kpi-value', {}, v), spark(series)))),
    css: `
      ${GRID('13rem')} width: min(100%, 60rem);
      .kpi-card { display: grid; gap: .5rem; padding: 1.1rem 1.25rem; }
      .kpi-top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
      ${LABEL}
      ${VALUE}
      .kpi-spark { width: 100%; height: 2.75rem; margin-top: .25rem; overflow: visible; }
      .kpi-line { fill: none; stroke: var(--al-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
      .kpi-area { fill: var(--al-accent-soft); stroke: none; }
      .kpi-card--down .kpi-line { stroke: var(--al-danger); }
      .kpi-card--down .kpi-area { fill: color-mix(in oklab, var(--al-danger) 12%, transparent); }${DELTA_CSS}`,
  },
  {
    id: 'kpis-goal', name: 'Goal progress card',
    blurb: 'One focused goal: a target icon, the amount raised against the target, a progress bar and a three-column footer with days left, daily target and pace.',
    tags: ['goal', 'progress', 'target'],
    build: () => h('div.al-card', {},
      h('div.kpi-head', {}, h('span.al-ico', {}, icon('target', { size: 20 })), h('div', {}, h('p.kpi-label', {}, 'Monthly revenue goal'), h('p.kpi-sub', {}, 'November 2026'))),
      h('p.kpi-big', {}, h('b', {}, '$38,200'), h('span', {}, ' of $50,000')),
      h('div.kpi-track', { role: 'progressbar', 'aria-label': 'Goal progress', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '76' }, h('span.kpi-fill', { style: 'width:76%' })),
      h('div.kpi-trio', {}, [['Days left', '9'], ['Daily target', '$1,311'], ['Pace', 'On track']].map(([k, v]) => h('div', {}, h('p.kpi-k', {}, k), h('p.kpi-v', {}, v))))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 28rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      .kpi-head { display: flex; align-items: center; gap: .9rem; }
      ${LABEL} .kpi-head p { line-height: 1.35; } .kpi-sub { margin: 0; font-size: .8125rem; color: var(--al-muted); }
      .kpi-head .kpi-label { color: var(--al-fg); font-weight: 600; }
      .kpi-big { margin: 0; display: flex; flex-wrap: wrap; align-items: baseline; gap: .35rem; color: var(--al-muted); }
      .kpi-big b { font-size: clamp(1.75rem, 1.3rem + 2vw, 2.5rem); font-weight: 800; letter-spacing: -.03em; color: var(--al-fg); font-variant-numeric: tabular-nums; }
      .kpi-track { height: .625rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .kpi-fill { display: block; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .kpi-trio { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .75rem; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); }
      .kpi-trio p { margin: 0; } .kpi-k { font-size: .75rem; color: var(--al-muted); } .kpi-v { font-weight: 700; font-variant-numeric: tabular-nums; }`,
  },
  {
    id: 'kpis-rings', name: 'Ring gauges',
    blurb: 'Circular usage gauges drawn with a conic gradient, one value in the center and a status color that moves from accent to warning to danger as usage climbs.',
    tags: ['gauge', 'ring', 'status'],
    build: () => h('div.al-card', {},
      h('p.kpi-title', {}, 'Server health'),
      h('div.kpi-rings', {}, [['CPU', 38, '', 'Healthy'], ['Memory', 78, 'warn', 'Getting full'], ['Disk', 93, 'hot', 'Almost full']].map(([n, v, k, st]) => h('div.kpi-meter', {},
        h('div', { class: `kpi-ring${k ? ` kpi-ring--${k}` : ''}`, style: `--v:${v}`, role: 'img', 'aria-label': `${n} usage ${v} percent` }, h('span.kpi-pct', {}, `${v}%`)),
        h('p.kpi-n', {}, n), h('p.kpi-st', {}, st))))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 32rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      .kpi-title { margin: 0; font-weight: 700; }
      .kpi-rings { display: grid; grid-template-columns: repeat(auto-fit, minmax(7rem, 1fr)); gap: 1.25rem 1rem; }
      .kpi-meter { display: grid; justify-items: center; gap: .15rem; text-align: center; }
      .kpi-meter p { margin: 0; }
      .kpi-ring { --c: var(--al-accent); position: relative; display: grid; place-items: center; width: 5.5rem; aspect-ratio: 1; margin-bottom: .5rem; border-radius: 50%; background: conic-gradient(var(--c) calc(var(--v) * 1%), var(--al-border) 0); }
      .kpi-ring::before { content: ''; position: absolute; inset: .5rem; border-radius: 50%; background: var(--al-surface); }
      .kpi-ring--warn { --c: var(--al-warning); } .kpi-ring--hot { --c: var(--al-danger); }
      .kpi-pct { position: relative; font-size: 1.125rem; font-weight: 800; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
      .kpi-n { font-weight: 600; } .kpi-st { font-size: .8125rem; color: var(--al-muted); }`,
  },
  {
    id: 'kpis-icon-tiles', name: 'Icon tiles',
    blurb: 'Dashboard tiles with a tinted icon square on the left, the label and value in the middle and a change badge on the right, in four semantic colors.',
    tags: ['icons', 'tiles', 'dashboard'],
    build: () => h('div', {}, [['users', 'New customers', '1,284', '14.2%', true, true, ''], ['shopping-bag', 'Orders', '3,902', '6.8%', true, true, 'al-ico--success'], ['rotate-ccw', 'Refunds', '48', '2.1%', true, false, 'al-ico--warning'], ['wallet', 'Revenue', '$92.4k', '18.7%', true, true, 'al-ico--solid']].map(([ic, l, v, d, up, good, cls]) =>
      h('div.al-card.kpi-tile', {}, h('span', { class: ['al-ico', cls] }, icon(ic, { size: 22 })), h('div.kpi-meta', {}, h('p.kpi-label', {}, l), h('p.kpi-value', {}, v)), delta(d, up, good)))),
    css: `
      ${GRID('16rem')} width: min(100%, 52rem);
      .kpi-tile { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; }
      .kpi-meta { display: grid; flex: 1; gap: .15rem; min-width: 0; }
      ${LABEL}
      ${VALUE}
      .kpi-value { font-size: 1.5rem; }${DELTA_CSS}`,
  },
  {
    id: 'kpis-compare', name: 'Period comparison',
    blurb: 'A this-month versus last-month panel: each metric shows the current value, a change badge and two stacked bars so the gap between periods reads at a glance.',
    tags: ['compare', 'bars', 'periods'],
    build: () => h('div.al-card', {},
      h('div.kpi-bar', {}, h('p.kpi-title', {}, 'This month vs last month'), h('p.kpi-legend', {}, h('span.kpi-key', {}, 'This month'), h('span.kpi-key.kpi-key--prev', {}, 'Last month'))),
      h('ul.kpi-list', {}, [['Sessions', '84.2k', '71.9k', 100, 85, '17.1%', true, true], ['Signups', '3,420', '3,610', 90, 95, '5.3%', false, false], ['Revenue', '$48.3k', '$42.1k', 100, 87, '14.7%', true, true], ['Churn rate', '1.8%', '2.4%', 75, 100, '0.6 pts', false, true]].map(([l, now, prev, a, b, d, up, good]) =>
        h('li', {}, h('div.kpi-line-top', {}, h('p.kpi-label', {}, l), h('p.kpi-nowv', {}, now), delta(d, up, good)),
          h('span.kpi-b.kpi-b--now', { style: `width:${a}%` }), h('span.kpi-b.kpi-b--prev', { style: `width:${b}%` }), h('p.kpi-was', {}, `Last month ${prev}`))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 34rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      .kpi-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem 1rem; }
      .kpi-title { margin: 0; font-weight: 700; }
      .kpi-legend { display: flex; flex-wrap: wrap; gap: .25rem 1rem; margin: 0; font-size: .8125rem; color: var(--al-muted); }
      .kpi-key { display: inline-flex; align-items: center; gap: .4rem; }
      .kpi-key::before { content: ''; width: .6rem; height: .6rem; border-radius: 999px; background: var(--al-accent); }
      .kpi-key--prev::before { background: var(--al-border-strong); }
      .kpi-list { display: grid; gap: 1.1rem; margin: 0; padding: 0; list-style: none; }
      .kpi-list li { display: grid; gap: .3rem; }
      .kpi-line-top { display: flex; align-items: center; gap: .75rem; }
      ${LABEL} .kpi-line-top .kpi-label { flex: 1; color: var(--al-fg); font-weight: 600; }
      .kpi-nowv { margin: 0; font-weight: 700; font-variant-numeric: tabular-nums; }
      .kpi-b { display: block; height: .5rem; border-radius: 999px; }
      .kpi-b--now { background: var(--al-accent); } .kpi-b--prev { background: var(--al-border-strong); opacity: .7; }
      .kpi-was { margin: 0; font-size: .75rem; color: var(--al-muted); }${DELTA_CSS}`,
  },
];
