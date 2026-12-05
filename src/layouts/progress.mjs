import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { checkList } from '../engine/parts.mjs';
import { specRows, SPEC_CSS } from './_ui-kit.mjs';

const P = 'prog';
const BAR = `
  .prog-bar { height: .5rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
  .prog-fill { display: block; width: var(--v); height: 100%; border-radius: inherit; background: var(--al-accent); }`;
const bar = (v, label, o = {}) => h('div', { class: ['prog-bar', o.cls], role: 'progressbar', 'aria-valuenow': String(v), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': label, 'aria-busy': o.busy ? 'true' : undefined }, h('span.prog-fill', { style: `--v:${v}%` }, o.inner || null));
const ring = (v, label, o = {}) => {
  const r = 42, c = 2 * Math.PI * r;
  return h('div', { class: ['prog-ringbox', o.cls], role: 'progressbar', 'aria-valuenow': String(v), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': label },
    h('svg', { class: 'prog-ring', viewBox: '0 0 100 100', 'aria-hidden': 'true' }, h('circle', { class: 'prog-track', cx: '50', cy: '50', r: String(r) }), h('circle', { class: 'prog-arc', cx: '50', cy: '50', r: String(r), 'stroke-dasharray': `${(c * v / 100).toFixed(1)} ${c.toFixed(1)}`, transform: 'rotate(-90 50 50)' })),
    h('span.prog-num', {}, o.center || `${v}%`));
};
const RING = `
  .prog-ringbox { position: relative; display: grid; place-items: center; width: var(--s, 6rem); aspect-ratio: 1; }
  .prog-ring { position: absolute; inset: 0; width: 100%; height: 100%; }
  .prog-track { fill: none; stroke: var(--al-border); stroke-width: 9; }
  .prog-arc { fill: none; stroke: var(--al-accent); stroke-width: 9; stroke-linecap: round; }
  .prog-num { position: relative; font-weight: 700; font-size: calc(var(--s, 6rem) * .22); letter-spacing: -.02em; font-variant-numeric: tabular-nums; }`;

export default [
  {
    id: 'progress-bars', name: 'Progress bar styles',
    blurb: 'Six progress bars: thin, labeled with a percentage, thick with the value inside, striped, a stacked multi-segment storage bar with a legend and an indeterminate loader.',
    tags: ['bars', 'striped', 'segments'],
    build: () => h('div', {}, specRows(P, [
      ['Thin', bar(25, 'Profile completion', { cls: 'prog-thin' })],
      ['Labeled', h('div.prog-full', {}, h('div.prog-meta', {}, h('span', {}, 'Uploading photos'), h('span.prog-val', {}, '62%')), bar(62, 'Uploading photos'))],
      ['Thick', bar(78, 'Course progress', { cls: 'prog-lg', inner: h('span.prog-in', {}, '78%') })],
      ['Striped', bar(55, 'Syncing', { cls: 'prog-stripe', busy: true })],
      ['Segments', h('div.prog-full', {}, h('div.prog-bar.prog-segs', { role: 'img', 'aria-label': 'Storage: documents 40 percent, media 25 percent, other 10 percent' }, h('span', { style: '--v:40%' }), h('span', { style: '--v:25%' }), h('span', { style: '--v:10%' })),
        h('ul.prog-legend', {}, ['Documents', 'Media', 'Other'].map((t, i) => h('li', {}, h('span', { class: i ? `prog-dot prog-dot--${i}` : 'prog-dot' }), t))))],
      ['Indeterminate', bar(35, 'Loading', { cls: 'prog-indet', busy: true })],
    ])),
    css: `${SPEC_CSS(P)}
      ${BAR}
      .prog-set > .prog-bar, .prog-full { flex: 1 1 100%; }
      .prog-thin { height: .25rem; }
      .prog-meta { display: flex; justify-content: space-between; margin-bottom: .4rem; font-size: .875rem; font-weight: 600; }
      .prog-val { font-variant-numeric: tabular-nums; color: var(--al-muted); }
      .prog-lg { height: 1.5rem; }
      .prog-lg .prog-fill { display: flex; align-items: center; justify-content: flex-end; padding-inline: .6rem; }
      .prog-in { color: var(--al-accent-fg); font-size: .75rem; font-weight: 700; }
      .prog-stripe .prog-fill { background-image: repeating-linear-gradient(135deg, color-mix(in oklab, var(--al-accent-fg) 24%, transparent) 0 .5rem, transparent .5rem 1rem); background-color: var(--al-accent); background-size: 2.83rem 100%; }
      .prog-segs { display: flex; gap: 2px; height: .75rem; }
      .prog-segs span { width: var(--v); }
      .prog-segs span:nth-child(1) { background: var(--al-accent); } .prog-segs span:nth-child(2) { background: var(--al-accent-2); } .prog-segs span:nth-child(3) { background: var(--al-muted); }
      .prog-legend { display: flex; flex-wrap: wrap; gap: .4rem 1rem; margin: .6rem 0 0; padding: 0; list-style: none; font-size: .8125rem; color: var(--al-muted); }
      .prog-legend li { display: inline-flex; align-items: center; gap: .4rem; }
      .prog-dot { width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-accent); }
      .prog-dot--1 { background: var(--al-accent-2); } .prog-dot--2 { background: var(--al-muted); }`,
    motion: '.prog-stripe .prog-fill { animation: prog-stripes 1s linear infinite; } @keyframes prog-stripes { to { background-position: 2.83rem 0; } } .prog-indet .prog-fill { animation: prog-slide 1.4s ease-in-out infinite; } @keyframes prog-slide { from { translate: -100% 0; } to { translate: 290% 0; } }',
  },
  {
    id: 'progress-rings', name: 'Circular progress rings',
    blurb: 'SVG progress rings at 25, 62, 88 and 100 percent with the value centered, drawn with stroke-dasharray so they scale to any size.',
    tags: ['ring', 'svg', 'circular'],
    build: () => h('div', {}, [[25, 'Tasks'], [62, 'Storage'], [88, 'Quarterly goal']].map(([v, l]) => h('figure.prog-cell', {}, ring(v, l), h('figcaption', {}, l))),
      h('figure.prog-cell', {}, ring(100, 'Setup', { center: icon('check', { size: 28 }), cls: 'prog-done' }), h('figcaption', {}, 'Setup complete'))),
    css: `
      display: grid; gap: 1.5rem 1rem; width: min(100%, 38rem); grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr));
      ${RING}
      .prog-cell { display: grid; justify-items: center; gap: .75rem; margin: 0; }
      .prog-cell figcaption { font-size: .875rem; font-weight: 600; color: var(--al-muted); text-align: center; }
      .prog-done .prog-arc { stroke: var(--al-success); }
      .prog-done .prog-num { color: var(--al-success-ink); }`,
  },
  {
    id: 'progress-usage', name: 'Plan usage meters',
    blurb: 'A usage card with three meters: a segmented storage bar with legend, API requests that turn amber near the limit and seats used, plus an upgrade link.',
    tags: ['usage', 'meters', 'billing'],
    build: () => h('div.al-card', {},
      h('div.prog-meter', {}, h('div.prog-meta', {}, h('span.prog-t', {}, 'Storage'), h('span.prog-val', {}, '7.4 of 10 GB')),
        h('div.prog-bar.prog-segs', { role: 'img', 'aria-label': 'Storage used: documents 3.1 GB, photos 2.8 GB, other 1.5 GB' }, h('span', { style: '--v:31%' }), h('span', { style: '--v:28%' }), h('span', { style: '--v:15%' })),
        h('ul.prog-legend', {}, [['Documents', '3.1 GB'], ['Photos', '2.8 GB'], ['Other', '1.5 GB']].map(([t, v], i) => h('li', {}, h('span', { class: i ? `prog-dot prog-dot--${i}` : 'prog-dot' }), `${t} `, h('b', {}, v))))),
      h('div.prog-meter', {}, h('div.prog-meta', {}, h('span.prog-t', {}, 'API requests'), h('span.prog-val', {}, '8,200 of 10,000')), bar(82, 'API requests used', { cls: 'prog-warn' }), h('p.al-small.al-muted', {}, 'You are close to your monthly limit.')),
      h('div.prog-meter', {}, h('div.prog-meta', {}, h('span.prog-t', {}, 'Team seats'), h('span.prog-val', {}, '8 of 10')), bar(80, 'Seats used')),
      h('a.al-link.prog-up', { href: '/billing' }, 'Upgrade plan', icon('arrow-right', { size: 16 }))),
    css: `
      display: grid; gap: 1.4rem; width: min(100%, 30rem); padding: clamp(1.1rem, 4vw, 1.6rem);
      ${BAR}
      .prog-meter { display: grid; gap: .5rem; }
      .prog-meta { display: flex; justify-content: space-between; gap: 1rem; font-size: .9375rem; }
      .prog-t { font-weight: 600; }
      .prog-val { color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .prog-segs { display: flex; gap: 2px; height: .75rem; }
      .prog-segs span { width: var(--v); }
      .prog-segs span:nth-child(1) { background: var(--al-accent); } .prog-segs span:nth-child(2) { background: var(--al-accent-2); } .prog-segs span:nth-child(3) { background: var(--al-muted); }
      .prog-legend { display: flex; flex-wrap: wrap; gap: .3rem 1rem; margin: 0; padding: 0; list-style: none; font-size: .8125rem; color: var(--al-muted); }
      .prog-legend li { display: inline-flex; align-items: center; gap: .4rem; }
      .prog-legend b { color: var(--al-fg); font-weight: 600; }
      .prog-dot { width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-accent); }
      .prog-dot--1 { background: var(--al-accent-2); } .prog-dot--2 { background: var(--al-muted); }
      .prog-warn .prog-fill { background: var(--al-warning); }
      .prog-up { display: inline-flex; align-items: center; gap: .4rem; font-weight: 600; }`,
  },
  {
    id: 'progress-spinners', name: 'Spinners and loaders',
    blurb: 'Six loading indicators: ring, bouncing dots, equalizer bars, pulse, an indeterminate line and a busy button, each with a screen reader label.',
    tags: ['spinner', 'loader', 'busy'],
    build: () => {
      const cell = (label, node) => h('div.prog-cell', {}, h('div.prog-stage', {}, node), h('p.al-small.al-muted', {}, label));
      const sr = h('span.al-sr', {}, 'Loading');
      return h('div', {},
        cell('Ring', h('span.prog-spin', { role: 'status' }, sr)),
        cell('Dots', h('span.prog-dots', { role: 'status' }, h('i'), h('i'), h('i'), sr)),
        cell('Bars', h('span.prog-eq', { role: 'status' }, h('i'), h('i'), h('i'), h('i'), sr)),
        cell('Pulse', h('span.prog-pulse', { role: 'status' }, sr)),
        cell('Line', h('span.prog-line', { role: 'status' }, h('i'), sr)),
        cell('Button', h('button.al-btn.al-btn--primary', { type: 'button', disabled: true, 'aria-busy': 'true' }, h('span.prog-spin.prog-spin--sm', { 'aria-hidden': 'true' }), 'Saving')));
    },
    css: `
      display: grid; gap: 1rem; width: min(100%, 38rem); grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));
      .prog-cell { display: grid; gap: .6rem; justify-items: center; padding: 1.25rem .75rem; background: var(--al-surface); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .prog-cell p { margin: 0; }
      .prog-stage { display: grid; place-items: center; min-height: 3rem; }
      .prog-spin { display: block; width: 2rem; height: 2rem; border-radius: 50%; border: 3px solid var(--al-border); border-top-color: var(--al-accent); }
      .prog-spin--sm { width: 1rem; height: 1rem; border-width: 2px; border-color: color-mix(in oklab, currentColor 30%, transparent); border-top-color: currentColor; }
      .prog-dots { display: inline-flex; gap: .35rem; }
      .prog-dots i { width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-accent); }
      .prog-eq { display: inline-flex; align-items: flex-end; gap: .25rem; height: 2rem; }
      .prog-eq i { width: .3rem; border-radius: var(--al-radius-sm); background: var(--al-accent); height: 40%; }
      .prog-eq i:nth-child(2) { height: 90%; } .prog-eq i:nth-child(3) { height: 60%; } .prog-eq i:nth-child(4) { height: 75%; }
      .prog-pulse { position: relative; width: 1rem; height: 1rem; border-radius: 50%; background: var(--al-accent); }
      .prog-pulse::after { content: ''; position: absolute; inset: -.5rem; border-radius: 50%; border: 2px solid var(--al-accent); opacity: .4; }
      .prog-line { display: block; width: 7rem; height: .25rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .prog-line i { display: block; width: 40%; height: 100%; border-radius: inherit; background: var(--al-accent); }`,
    motion: `.prog-spin { animation: spin .8s linear infinite; }
      .prog-dots i { animation: prog-bounce 1s ease-in-out infinite; } .prog-dots i:nth-child(2) { animation-delay: .15s; } .prog-dots i:nth-child(3) { animation-delay: .3s; }
      @keyframes prog-bounce { 0%, 80%, 100% { translate: 0 0; opacity: .5; } 40% { translate: 0 -.5rem; opacity: 1; } }
      .prog-eq i { animation: prog-eq 1s ease-in-out infinite; } .prog-eq i:nth-child(2) { animation-delay: .15s; } .prog-eq i:nth-child(3) { animation-delay: .3s; } .prog-eq i:nth-child(4) { animation-delay: .45s; }
      @keyframes prog-eq { 0%, 100% { height: 30%; } 50% { height: 100%; } }
      .prog-pulse::after { animation: prog-ping 1.4s ease-out infinite; } @keyframes prog-ping { from { scale: .6; opacity: .7; } to { scale: 1.6; opacity: 0; } }
      .prog-line i { animation: prog-slide 1.2s ease-in-out infinite; } @keyframes prog-slide { from { translate: -100% 0; } to { translate: 260% 0; } }`,
  },
  {
    id: 'progress-goal', name: 'Goal card with milestones',
    blurb: 'A fundraising goal card: a large progress ring, the amount raised against the target, days left and a milestone track with reached markers and a contribute button.',
    tags: ['goal', 'ring', 'milestones'],
    build: () => h('div.al-card', {},
      h('div.prog-top', {}, ring(72, 'Fundraising goal reached', { cls: 'prog-big' }),
        h('div', {}, h('p.prog-amt', {}, '$14,400'), h('p.al-muted', {}, 'raised of $20,000 goal'), h('p.al-small.prog-days', {}, icon('clock', { size: 14 }), '58 days left'))),
      h('ol.prog-miles', {}, [['25%', true], ['50%', true], ['75%', false], ['100%', false]].map(([t, on]) => h('li', { class: on ? 'prog-hit' : '' }, h('span.prog-mark', {}, on ? icon('check', { size: 12 }) : null), t))),
      h('div.prog-acts', {}, h('button.al-btn.al-btn--primary', { type: 'button' }, 'Contribute'), h('a.al-link', { href: '/campaign' }, 'About this campaign'))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 30rem); padding: clamp(1.1rem, 4vw, 1.6rem);
      ${RING}
      .prog-big { --s: 7.5rem; }
      .prog-top { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem 1.5rem; }
      .prog-amt { margin: 0; font-size: clamp(1.75rem, 6vw, 2.25rem); font-weight: 700; letter-spacing: -.03em; line-height: 1.1; }
      .prog-days { display: inline-flex; align-items: center; gap: .35rem; margin: .5rem 0 0; color: var(--al-muted); }
      .prog-miles { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); margin: 0; padding: 0; list-style: none; font-size: .8125rem; font-weight: 600; color: var(--al-muted); }
      .prog-miles::before { content: ''; position: absolute; inset: .6rem 0 auto; height: 2px; background: var(--al-border); }
      .prog-miles li { position: relative; display: grid; justify-items: center; gap: .4rem; }
      .prog-mark { display: grid; place-items: center; width: 1.25rem; height: 1.25rem; border-radius: 50%; background: var(--al-surface); border: 2px solid var(--al-border-strong); color: var(--al-accent-fg); }
      .prog-hit { color: var(--al-fg); }
      .prog-hit .prog-mark { background: var(--al-accent); border-color: var(--al-accent); }
      .prog-acts { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; }`,
  },
  {
    id: 'progress-checklist', name: 'Setup checklist with progress',
    blurb: 'An onboarding card with a 60 percent progress bar and a five-step checklist: three completed steps struck through, two still open with actions.',
    tags: ['onboarding', 'checklist', 'bar'],
    build: () => h('div.al-card', {},
      h('div.prog-meta', {}, h('p.prog-t', {}, 'Finish setting up'), h('span.prog-val', {}, '3 of 5 done')), bar(60, 'Setup progress'),
      h('ul.prog-steps', {}, [['Create your workspace', true], ['Invite your team', true], ['Connect a data source', true], ['Build your first dashboard', false], ['Set up billing', false]].map(([t, done]) =>
        h('li', { class: done ? 'prog-done' : '' }, h('span.prog-tick', {}, done ? icon('check', { size: 14 }) : null), h('span.prog-label', {}, t), done ? null : h('a.al-link.al-small', { href: '/setup' }, 'Start'))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 28rem); padding: clamp(1.1rem, 4vw, 1.5rem);
      ${BAR}
      .prog-meta { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
      .prog-t { margin: 0; font-size: 1.0625rem; font-weight: 700; }
      .prog-val { font-size: .875rem; color: var(--al-muted); }
      .prog-steps { display: grid; margin: 0; padding: 0; list-style: none; }
      .prog-steps li { display: flex; align-items: center; gap: .75rem; padding-block: .75rem; border-top: var(--al-hair) solid var(--al-border); }
      .prog-label { flex: 1; font-size: .9375rem; }
      .prog-tick { display: grid; place-items: center; flex: none; width: 1.25rem; height: 1.25rem; border-radius: 50%; border: 2px solid var(--al-border-strong); color: var(--al-accent-fg); }
      .prog-done .prog-tick { background: var(--al-success); border-color: var(--al-success); color: var(--al-bg); }
      .prog-done .prog-label { color: var(--al-muted); text-decoration: line-through; }
      .prog-steps a { font-weight: 600; }`,
  },
];
