// Charts, part two: donut, heatmap, scatter, gauge, meters, bullet, funnel and sparkline rows.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { FOCUS, fmt, pct, head, tableView, seeded, VARS, HEAD_CSS, LEGEND_CSS, TIP_CSS, TV_CSS } from './_chart-kit.mjs';

const sum = (a) => a.reduce((x, y) => x + y, 0);

// ---------- donut ----------
const SRC = [['Organic search', 10420], ['Direct', 6950], ['Referral', 4470], ['Social', 2970]];

// ---------- heatmap ----------
const WEEKS = 18;
const rnd = seeded(11);
const LEVELS = Array.from({ length: WEEKS * 7 }, (_, i) => {
  const day = i % 7;
  const r = rnd();
  const weekend = day > 4;
  if (r < (weekend ? 0.6 : 0.16)) return 0;
  return r < 0.5 ? 1 : r < 0.72 ? 2 : r < 0.9 ? 3 : 4;
});
const COUNT = [0, 3, 7, 12, 19];
const MONTH_STARTS = [['Jul', 0], ['Aug', 4], ['Sep', 8], ['Oct', 13]];

// ---------- scatter ----------
const IDEAS = [
  ['Single sign on', 62, 84], ['Dark mode', 22, 58], ['CSV export', 18, 72], ['Mobile app', 88, 90], ['Audit log', 55, 40], ['Referral link', 30, 80],
  ['New logo', 40, 22], ['Custom domain', 70, 52], ['Onboarding tour', 26, 66], ['Slack alerts', 45, 74], ['API v2', 92, 46], ['Footer cleanup', 12, 14],
];

// ---------- gauge ----------
const GR = 50;
const GL = Math.PI * GR;
const arcPoint = (t, r) => [(60 - r * Math.cos(Math.PI * t)).toFixed(2), (60 - r * Math.sin(Math.PI * t)).toFixed(2)];

// ---------- meters / bullet / funnel / metrics ----------
const USE = [['API requests', 62, '620K of 1M', 'ok', ''], ['Storage', 86, '43 GB of 50 GB', 'warn', 'Almost full'], ['Team seats', 100, '10 of 10', 'full', 'Limit reached']];
const GOALS = [['Revenue', 82, 100, '$82K', '$100K'], ['New customers', 340, 300, '340', '300'], ['Retention', 91, 95, '91%', '95%'], ['Net promoter score', 58, 60, '58', '60']];
const STEPS = [['Visitors', 24800], ['Signed up', 6200], ['Activated', 3100], ['Started trial', 1240], ['Subscribed', 620]];
const METRICS = [
  ['Revenue', '$104K', '+12.4%', 'trending-up', 'good', [40, 44, 42, 50, 55, 52, 63, 68, 66, 78, 84, 96]],
  ['Active users', '1,284', '+6.1%', 'trending-up', 'good', [60, 62, 58, 64, 70, 69, 75, 78, 77, 83, 88, 94]],
  ['Churn rate', '2.1%', '-0.4 pts', 'trending-down', 'good', [70, 68, 72, 66, 64, 65, 60, 58, 56, 52, 49, 46]],
  ['Refund requests', '38', '+9 this week', 'trending-up', 'bad', [20, 22, 21, 24, 23, 27, 26, 30, 29, 33, 36, 40]],
];
const spark = (vals) => {
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  return vals.map((v, i) => [4 + (i / (vals.length - 1)) * 88, 23 - ((v - lo) / (hi - lo || 1)) * 18]);
};
const dd = (p) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

export default [
  {
    id: 'charts-donut', name: 'Donut with linked legend',
    blurb: 'A donut of traffic sources with surface gaps between slices, the total in the middle and a legend of real buttons. Hovering or focusing a legend row dims every other slice, and the values are always printed.',
    tags: ['donut', 'share', 'legend', 'composition'],
    build: () => {
      const total = sum(SRC.map((s) => s[1]));
      const gap = 0.7;
      let cum = 0;
      const arcs = SRC.map(([, v], k) => {
        const share = (v / total) * 100;
        const len = share - gap;
        const off = -(cum + gap / 2);
        cum += share;
        return h('circle.chart-slice', { 'data-s': String(k + 1), cx: '21', cy: '21', r: '15.9155', 'stroke-dasharray': `${len.toFixed(2)} ${(100 - len).toFixed(2)}`, 'stroke-dashoffset': off.toFixed(2) });
      });
      return h('div.al-card', {},
        head('Traffic sources', 'Visits in the last 30 days'),
        h('div.chart-body', {},
          h('div.chart-donut', {},
            h('svg.chart-ring', { viewBox: '0 0 42 42', role: 'img', 'aria-label': `Traffic sources: ${SRC.map(([n, v]) => `${n} ${Math.round((v / total) * 100)}%`).join(', ')}` }, arcs),
            h('div.chart-center', {}, h('b', {}, fmt(total)), h('span', {}, 'visits'))),
          h('div.chart-list', { role: 'group', 'aria-label': 'Sources' }, SRC.map(([name, v]) => h('button.chart-item', { type: 'button', 'aria-label': `${name}: ${fmt(v)} visits, ${Math.round((v / total) * 100)}%` },
            h('i.chart-sw'), h('span.chart-lab', {}, name), h('b.chart-amt', {}, fmt(v)), h('span.chart-share', {}, `${Math.round((v / total) * 100)}%`))))));
    },
    css: `
      width: min(100%, 34rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-body { display: grid; justify-items: center; gap: 1.5rem; } @media (min-width: 36em) { .chart-body { grid-template-columns: 12rem minmax(0, 1fr); justify-items: stretch; align-items: center; } }
      .chart-donut { position: relative; width: min(12rem, 70%); aspect-ratio: 1; } @media (min-width: 36em) { .chart-donut { width: 100%; } }
      .chart-ring { display: block; width: 100%; height: 100%; rotate: -90deg; } .chart-slice { fill: none; stroke: var(--c1); stroke-width: 5; transition: opacity .2s ease; } .chart-slice[data-s='2'] { stroke: var(--c2); } .chart-slice[data-s='3'] { stroke: var(--c3); } .chart-slice[data-s='4'] { stroke: var(--c4); }
      .chart-center { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; } .chart-center b { font-family: var(--al-font-display); font-size: 1.5rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); font-variant-numeric: tabular-nums; } .chart-center span { color: var(--al-muted); font-size: .8125rem; }
      .chart-list { display: grid; gap: .15rem; width: 100%; } .chart-item { display: grid; grid-template-columns: auto minmax(0, 1fr) auto 3rem; align-items: center; gap: .7rem; min-height: 2.75rem; padding: 0 .6rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-fg); font: inherit; font-size: .9375rem; text-align: start; cursor: default; transition: background-color .15s ease; } .chart-item:hover, .chart-item:focus-visible { background: var(--al-surface-2); } .chart-item:focus-visible { ${FOCUS} outline-offset: -2px; }
      .chart-sw { width: .75rem; height: .75rem; border-radius: .2rem; background: var(--c1); } .chart-item:nth-child(2) .chart-sw { background: var(--c2); } .chart-item:nth-child(3) .chart-sw { background: var(--c3); } .chart-item:nth-child(4) .chart-sw { background: var(--c4); }
      .chart-lab { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .chart-amt { font-variant-numeric: tabular-nums; } .chart-share { color: var(--al-muted); font-size: .8125rem; text-align: end; font-variant-numeric: tabular-nums; }
      ${[1, 2, 3, 4].map((k) => `&:has(.chart-item:nth-child(${k}):is(:hover, :focus-visible)) .chart-slice:not([data-s='${k}']) { opacity: .3; }`).join('\n')}`,
    motion: '.chart-slice { animation: fade .9s ease both; }',
  },
  {
    id: 'charts-heatmap', name: 'Activity heatmap',
    blurb: 'Eighteen weeks of daily activity as a grid of small squares in five steps of one accent hue, month labels above, Monday, Wednesday and Friday on the side, a Less to More scale and a count on every square.',
    tags: ['heatmap', 'calendar', 'activity', 'sequential'],
    build: () => {
      const total = sum(LEVELS.map((l) => COUNT[l]));
      const days = ['Mon', '', 'Wed', '', 'Fri', '', ''];
      return h('div.al-card', {},
        head('Contributions', `${fmt(total)} in the last ${WEEKS} weeks`),
        h('div.chart-map', {},
          h('ol.chart-months', { 'aria-hidden': 'true' }, MONTH_STARTS.map(([m, s], i) => h('li', { style: `grid-column:${s + 2} / span ${(MONTH_STARTS[i + 1] ? MONTH_STARTS[i + 1][1] : WEEKS) - s}` }, m))),
          h('div.chart-heat', { role: 'img', 'aria-label': `Activity over the last ${WEEKS} weeks, ${fmt(total)} contributions in total` },
            days.map((d) => h('span.chart-day', {}, d)),
            LEVELS.map((l) => h('span.chart-cell', { 'data-l': String(l), title: l ? `${COUNT[l]} contributions` : 'No contributions' }))),
          h('div.chart-scale', { 'aria-hidden': 'true' }, h('span', {}, 'Less'), [0, 1, 2, 3, 4].map((l) => h('span.chart-cell', { 'data-l': String(l) })), h('span', {}, 'More'))));
    },
    css: `
      width: min(100%, 40rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-map { display: grid; gap: .5rem; } .chart-months { display: grid; grid-template-columns: 2rem repeat(${WEEKS}, minmax(0, 1fr)); gap: 3px; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .75rem; } .chart-months li { white-space: nowrap; }
      .chart-heat { display: grid; grid-template-columns: 2rem repeat(${WEEKS}, minmax(0, 1fr)); grid-template-rows: repeat(7, auto); grid-auto-flow: column; gap: 3px; } .chart-day { align-self: center; color: var(--al-muted); font-size: .6875rem; }
      .chart-cell { display: block; aspect-ratio: 1; border-radius: .2rem; background: var(--al-surface-2); box-shadow: inset 0 0 0 1px var(--al-border); } .chart-cell[data-l='1'] { background: color-mix(in oklab, var(--al-accent) 28%, var(--al-surface)); box-shadow: none; } .chart-cell[data-l='2'] { background: color-mix(in oklab, var(--al-accent) 50%, var(--al-surface)); box-shadow: none; } .chart-cell[data-l='3'] { background: color-mix(in oklab, var(--al-accent) 75%, var(--al-surface)); box-shadow: none; } .chart-cell[data-l='4'] { background: var(--al-accent); box-shadow: none; }
      .chart-scale { display: flex; align-items: center; justify-content: flex-end; gap: 3px; margin-top: .35rem; color: var(--al-muted); font-size: .75rem; } .chart-scale span:first-child { margin-inline-end: .35rem; } .chart-scale span:last-child { margin-inline-start: .35rem; } .chart-scale .chart-cell { width: .9rem; }`,
    motion: '.chart-heat { animation: fade .8s ease both; }',
  },
  {
    id: 'charts-scatter', name: 'Impact and effort scatter',
    blurb: 'A quadrant scatter of twelve ideas by effort and impact with labelled corners, a shaded quick wins zone, markers of eight pixels or more with a surface ring, tooltips on hover or focus and a table view.',
    tags: ['scatter', 'quadrant', 'prioritisation', 'points'],
    build: () => h('div.al-card', {},
      head('What to build next', 'Twelve ideas by effort and impact', ['Quick wins', 'Everything else']),
      h('div.chart-wrap', {},
        h('span.chart-axis-y', {}, 'Impact', icon('arrow-up', { size: 12 })),
        h('div.chart-field', {},
          h('span.chart-zone'),
          [['Quick wins', 'tl'], ['Big bets', 'tr'], ['Fill-ins', 'bl'], ['Reconsider', 'br']].map(([t, pos]) => h('span.chart-quad', { 'data-pos': pos }, t)),
          IDEAS.map(([name, x, y]) => h('button.chart-hit.chart-pt', { type: 'button', 'aria-label': `${name}: effort ${x}, impact ${y}`, 'data-win': x < 50 && y >= 50 ? 'true' : undefined, 'data-side': x > 65 ? 'end' : x < 30 ? 'start' : undefined, style: `--x:${x}%;--y:${y}%` },
            h('span.chart-tip', {}, h('b', {}, name), h('span', {}, 'Effort', h('strong', {}, String(x))), h('span', {}, 'Impact', h('strong', {}, String(y))))))),
        h('span.chart-axis-x', {}, 'Effort', icon('arrow-right', { size: 12 }))),
      tableView(['Idea', 'Effort', 'Impact'], IDEAS, 'Ideas by effort and impact')),
    css: `
      width: min(100%, 40rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS} ${LEGEND_CSS} ${TIP_CSS} ${TV_CSS}
      .chart-wrap { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .5rem; } .chart-axis-y, .chart-axis-x { display: inline-flex; align-items: center; gap: .3rem; color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; } .chart-axis-y { writing-mode: vertical-rl; rotate: 180deg; justify-self: center; } .chart-axis-x { grid-column: 2; justify-self: center; }
      .chart-field { position: relative; height: clamp(16rem, 80vw, 22rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: linear-gradient(var(--grid), var(--grid)) center / 1px 100% no-repeat, linear-gradient(var(--grid), var(--grid)) center / 100% 1px no-repeat; }
      .chart-zone { position: absolute; inset: 0 50% 50% 0; border-start-start-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-accent) 9%, transparent); }
      .chart-quad { position: absolute; color: var(--al-muted); font-size: .6875rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; } .chart-quad[data-pos='tl'] { inset-block-start: .5rem; inset-inline-start: .6rem; } .chart-quad[data-pos='tr'] { inset-block-start: .5rem; inset-inline-end: .6rem; } .chart-quad[data-pos='bl'] { inset-block-end: .5rem; inset-inline-start: .6rem; } .chart-quad[data-pos='br'] { inset-block-end: .5rem; inset-inline-end: .6rem; }
      .chart-pt { position: absolute; inset-inline-start: var(--x); inset-block-end: var(--y); translate: -50% 50%; width: 2rem; height: 2rem; } .chart-pt::before { content: ''; position: absolute; inset-block-start: 50%; inset-inline-start: 50%; translate: -50% -50%; width: .875rem; height: .875rem; border-radius: 50%; background: var(--c2); box-shadow: 0 0 0 2px var(--al-surface); transition: scale .15s ease; } .chart-pt[data-win='true']::before { background: var(--c1); } .chart-pt:hover::before, .chart-pt:focus-visible::before { scale: 1.3; } .chart-pt:hover, .chart-pt:focus-visible { z-index: 4; }
      .chart-field .chart-pt:nth-child(n) .chart-tip { inset-block-start: auto; inset-block-end: calc(100% - .35rem); inset-inline-start: 50%; inset-inline-end: auto; translate: -50% 0; } .chart-field .chart-pt[data-side='end']:nth-child(n) .chart-tip { inset-inline-start: auto; inset-inline-end: 0; translate: 0 0; } .chart-field .chart-pt[data-side='start']:nth-child(n) .chart-tip { inset-inline-start: 0; translate: 0 0; }`,
    motion: '.chart-pt::before { animation: pop .5s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-gauge', name: 'Goal gauge with target',
    blurb: 'A half circle gauge for a quarterly goal: a rounded progress arc on a quiet track, a tick at the target, the percentage and amount in the middle, a pace note with an icon and three small figures beneath.',
    tags: ['gauge', 'goal', 'target', 'progress'],
    build: () => {
      const val = 0.72;
      const target = 0.8;
      const [x1, y1] = arcPoint(target, GR - 8);
      const [x2, y2] = arcPoint(target, GR + 8);
      return h('div.al-card', {},
        head('Quarterly goal', 'New revenue, Q4 2026'),
        h('div.chart-gauge', {},
          h('svg.chart-dial', { viewBox: '0 0 120 66', role: 'img', 'aria-label': '72 percent of the quarterly goal, target 80 percent' },
            h('path.chart-arc', { d: `M10 60 A${GR} ${GR} 0 0 1 110 60` }),
            h('path.chart-prog', { d: `M10 60 A${GR} ${GR} 0 0 1 110 60`, 'stroke-dasharray': `${(val * GL).toFixed(2)} ${GL.toFixed(2)}` }),
            h('line.chart-mark', { x1, y1, x2, y2 })),
          h('div.chart-readout', {}, h('b', {}, '72%'), h('span', {}, '$72K of $100K'))),
        h('p.chart-pace', {}, icon('triangle-alert', { size: 16 }), '8 points behind the target pace'),
        h('dl.chart-facts', {}, [['Closed deals', '18'], ['Average deal', '$4.0K'], ['Days left', '8']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))));
    },
    css: `
      width: min(100%, 24rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-gauge { position: relative; width: min(100%, 17rem); margin-inline: auto; } .chart-dial { display: block; width: 100%; overflow: visible; }
      .chart-arc, .chart-prog { fill: none; stroke-width: 10; stroke-linecap: round; } .chart-arc { stroke: var(--al-border); } .chart-prog { stroke: var(--c1); } .chart-mark { stroke: var(--al-fg); stroke-width: 2; stroke-linecap: round; }
      .chart-readout { position: absolute; inset-inline: 0; inset-block-end: 0; display: grid; justify-items: center; } .chart-readout b { font-family: var(--al-font-display); font-size: 2.25rem; line-height: 1; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); } .chart-readout span { margin-top: .25rem; color: var(--al-muted); font-size: .875rem; }
      .chart-pace { display: flex; align-items: center; justify-content: center; gap: .45rem; margin: 1rem 0 0; color: var(--al-warning-ink); font-size: .875rem; font-weight: 600; }
      .chart-facts { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; margin: 1.25rem 0 0; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); text-align: center; } .chart-facts dt { color: var(--al-muted); font-size: .75rem; } .chart-facts dd { margin: .15rem 0 0; font-weight: 700; font-variant-numeric: tabular-nums; }`,
    motion: '.chart-prog { animation: draw 1s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-usage-meters', name: 'Usage meters with limits',
    blurb: 'Plan usage as three thin meters whose fill and tinted track change with severity: accent while fine, warning near the limit and danger at the limit, each with an icon and a label so colour is never alone.',
    tags: ['meter', 'usage', 'limits', 'status'],
    build: () => h('div.al-card', {},
      head('Plan usage', 'Billing period ends Dec 1'),
      h('ul.chart-uses', {}, USE.map(([name, v, amount, state, note]) => h('li.chart-use', { 'data-state': state },
        h('div.chart-line2', {}, h('b', {}, name), h('span', {}, amount)),
        h('div.chart-meter', { role: 'meter', 'aria-label': name, 'aria-valuenow': String(v), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuetext': `${v} percent used` }, h('span.chart-level', { style: `--v:${v}%` })),
        note ? h('p.chart-state', {}, icon(state === 'full' ? 'circle-alert' : 'triangle-alert', { size: 14 }), note) : null))),
      h('a.al-btn.al-btn--primary.al-btn--block', { href: '/billing' }, 'Upgrade plan')),
    css: `
      width: min(100%, 26rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-uses { display: grid; gap: 1.35rem; margin: 0 0 1.5rem; padding: 0; list-style: none; } .chart-use { --fill: var(--al-accent); --rail: color-mix(in oklab, var(--al-accent) 16%, var(--al-surface)); display: grid; gap: .5rem; } .chart-use[data-state='warn'] { --fill: var(--al-warning); --rail: color-mix(in oklab, var(--al-warning) 22%, var(--al-surface)); } .chart-use[data-state='full'] { --fill: var(--al-danger); --rail: color-mix(in oklab, var(--al-danger) 18%, var(--al-surface)); }
      .chart-line2 { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; font-size: .9375rem; } .chart-line2 span { color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .chart-meter { height: .5rem; overflow: hidden; border-radius: 999px; background: var(--rail); } .chart-level { display: block; width: var(--v); height: 100%; border-radius: 999px; background: var(--fill); }
      .chart-state { display: flex; align-items: center; gap: .4rem; margin: 0; font-size: .8125rem; font-weight: 600; } .chart-use[data-state='warn'] .chart-state { color: var(--al-warning-ink); } .chart-use[data-state='full'] .chart-state { color: var(--al-danger-ink); }`,
    motion: '.chart-level { transform-origin: 0 50%; animation: grow-x .8s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-bullet-goals', name: 'Bullet chart against targets',
    blurb: 'Four targets as bullet bars: a thick accent bar for the actual, a thin ink tick for the goal, three quiet bands behind for poor, fair and good, and a label that says when a goal is reached.',
    tags: ['bullet', 'targets', 'goals', 'kpi'],
    build: () => h('div.al-card', {},
      head('Targets this quarter', 'Actual against goal', ['Actual', 'Target']),
      h('ul.chart-goals', {}, GOALS.map(([name, a, t, av, tv]) => {
        const scale = Math.max(a, t) * 1.12;
        const hit = a >= t;
        return h('li.chart-goal', { style: `--a:${((a / scale) * 100).toFixed(1)}%;--t:${((t / scale) * 100).toFixed(1)}%;--b1:${(((t * 0.6) / scale) * 100).toFixed(1)}%;--b2:${(((t * 0.85) / scale) * 100).toFixed(1)}%` },
          h('div.chart-line2', {}, h('b', {}, name), h('span', {}, `${av} of ${tv}`)),
          h('div.chart-bullet', { role: 'img', 'aria-label': `${name}: ${av} actual, ${tv} target` }, h('span.chart-actual'), h('span.chart-target')),
          h('p', { class: hit ? 'chart-state chart-state--ok' : 'chart-state' }, hit ? icon('circle-check', { size: 14 }) : null, hit ? 'Goal reached' : `${Math.round((a / t) * 100)}% of target`));
      }))),
    css: `
      width: min(100%, 34rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS} ${LEGEND_CSS}
      .chart-goals { display: grid; gap: 1.35rem; margin: 0; padding: 0; list-style: none; } .chart-goal { display: grid; gap: .5rem; }
      .chart-line2 { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; font-size: .9375rem; } .chart-line2 span { color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .chart-bullet { position: relative; height: 1.5rem; border-radius: .25rem; background: linear-gradient(to right, color-mix(in oklab, var(--al-fg) 14%, var(--al-surface)) 0 var(--b1), color-mix(in oklab, var(--al-fg) 10%, var(--al-surface)) 0 var(--b2), color-mix(in oklab, var(--al-fg) 6%, var(--al-surface)) 0); }
      .chart-actual { position: absolute; inset-block: .45rem; inset-inline-start: 0; width: var(--a); border-radius: 0 .25rem .25rem 0; background: var(--c1); } .chart-target { position: absolute; inset-block: .2rem; inset-inline-start: var(--t); width: 3px; translate: -50% 0; border-radius: .0625rem; background: var(--c2); box-shadow: 0 0 0 1px var(--al-surface); }
      .chart-state { display: flex; align-items: center; gap: .4rem; margin: 0; color: var(--al-muted); font-size: .8125rem; } .chart-state--ok { color: var(--al-success-ink); font-weight: 600; }`,
    motion: '.chart-actual { transform-origin: 0 50%; animation: grow-x .8s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-funnel', name: 'Conversion funnel',
    blurb: 'A five step conversion funnel: each step as a centred bar scaled to its count, the name and number on the left with the share of the previous step, and the overall conversion rate summed up at the bottom.',
    tags: ['funnel', 'conversion', 'steps', 'analytics'],
    build: () => {
      const max = STEPS[0][1];
      const last = STEPS[STEPS.length - 1][1];
      return h('div.al-card', {},
        head('Signup funnel', 'Last 30 days'),
        h('ol.chart-steps', {}, STEPS.map(([name, v], i) => h('li.chart-step', {},
          h('div.chart-meta', {}, h('b', {}, name), h('span', {}, fmt(v)), i ? h('small', {}, `${Math.round((v / STEPS[i - 1][1]) * 100)}% of previous`) : h('small', {}, 'All traffic')),
          h('span.chart-lane', {}, h('span.chart-shape', { style: `--v:${Math.max((v / max) * 100, 2).toFixed(1)}%` }))))),
        h('p.chart-sum', {}, icon('funnel', { size: 16 }), h('span', {}, h('b', {}, `${((last / max) * 100).toFixed(1)}%`), ' of visitors subscribe')));
    },
    css: `
      width: min(100%, 36rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-steps { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; } .chart-step { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); align-items: center; gap: .85rem; } @media (min-width: 40em) { .chart-step { grid-template-columns: 9.5rem minmax(0, 1fr); } }
      .chart-meta { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: .5rem; font-size: .9375rem; } .chart-meta b { overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .chart-meta span { font-weight: 700; font-variant-numeric: tabular-nums; } .chart-meta small { grid-column: 1 / -1; color: var(--al-muted); font-size: .75rem; }
      .chart-lane { display: grid; justify-items: center; } .chart-shape { display: block; width: var(--v); height: 1.5rem; border-radius: .25rem; background: var(--c1); }
      .chart-sum { display: flex; align-items: center; gap: .6rem; margin: 1.25rem 0 0; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .9375rem; } .chart-sum b { color: var(--al-fg); }`,
    motion: '.chart-shape { transform-origin: 50% 50%; animation: grow-x .7s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'charts-sparkline-rows', name: 'Metric rows with sparklines',
    blurb: 'Four metrics as quiet rows: the name, a large value, a twelve point sparkline in grey with the latest stretch and end marker in the accent, and a signed change whose colour follows whether up is good, with an icon.',
    tags: ['sparkline', 'metrics', 'delta', 'trend'],
    build: () => h('div.al-card', {},
      head('This month', 'Compared with the previous 30 days'),
      h('ul.chart-metrics', {}, METRICS.map(([name, value, delta, ic, tone, vals]) => {
        const p = spark(vals);
        const tail = p.slice(-4);
        const [ex, ey] = p[p.length - 1];
        return h('li.chart-metric', {},
          h('span.chart-mname', {}, name), h('b.chart-mval', {}, value),
          h('svg.chart-spark', { viewBox: '0 0 96 28', 'aria-hidden': 'true', focusable: 'false' }, h('path.chart-base', { d: dd(p) }), h('path.chart-recent', { d: dd(tail) }), h('circle.chart-endpt', { cx: ex.toFixed(1), cy: ey.toFixed(1), r: '4' })),
          h('span', { class: `al-badge al-badge--${tone === 'good' ? 'success' : 'danger'}` }, icon(ic, { size: 14 }), delta));
      }))),
    css: `
      width: min(100%, 32rem); padding: clamp(1rem, 4vw, 1.5rem); ${VARS} ${HEAD_CSS}
      .chart-metrics { display: grid; margin: 0; padding: 0; list-style: none; } .chart-metric { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: 'name spark' 'val spark' 'delta spark'; align-items: center; gap: .15rem 1rem; padding: 1rem 0; border-top: var(--al-hair) solid var(--al-border); } .chart-metric:first-child { border-top: 0; padding-top: 0; } .chart-metric:last-child { padding-bottom: 0; }
      .chart-mname { grid-area: name; color: var(--al-muted); font-size: .875rem; } .chart-mval { grid-area: val; font-family: var(--al-font-display); font-size: 1.625rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); font-variant-numeric: tabular-nums; } .chart-metric .al-badge { grid-area: delta; justify-self: start; }
      .chart-spark { grid-area: spark; width: 6rem; height: 1.75rem; overflow: visible; } .chart-base, .chart-recent { fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; } .chart-base { stroke: var(--c4); } .chart-recent { stroke: var(--c1); } .chart-endpt { fill: var(--c1); stroke: var(--al-surface); stroke-width: 2; }
      @media (min-width: 36em) { .chart-metric { grid-template-columns: minmax(0, 1fr) auto auto; grid-template-areas: 'name spark delta' 'val spark delta'; gap: .15rem 1.5rem; } .chart-spark { width: 8rem; } .chart-metric .al-badge { justify-self: end; } }`,
    motion: '.chart-metric { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } .chart-metric:nth-child(2) { animation-delay: 60ms; } .chart-metric:nth-child(3) { animation-delay: 120ms; } .chart-metric:nth-child(4) { animation-delay: 180ms; }',
  },
];
