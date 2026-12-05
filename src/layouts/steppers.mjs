import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';

const DOT = `
      .stp-dot { display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-muted); font-size: .875rem; font-weight: 700; font-variant-numeric: tabular-nums; transition: background-color .2s ease, border-color .2s ease; }`;
const dotText = (i, now) => (i < now ? icon('check', { size: 16 }) : String(i + 1));
const cls = (i, now) => `stp-step${i < now ? ' stp-step--done' : i === now ? ' stp-step--now' : ''}`;

export default [
  {
    id: 'steppers-horizontal', name: 'Horizontal steps',
    blurb: 'Numbered steps joined by a connector line: finished steps show a check and an accent line, the current step a ring, and on phones the list turns vertical.',
    tags: ['horizontal', 'numbered', 'responsive'],
    build: () => h('nav', { 'aria-label': 'Setup progress' }, h('ol.stp-list', {}, [['Account', 'Create your login'], ['Profile', 'Tell us about you'], ['Team', 'Invite teammates'], ['Launch', 'Go live']].map(([t, d], i) =>
      h('li', { class: cls(i, 2), 'aria-current': i === 2 ? 'step' : undefined }, h('span.stp-dot', {}, dotText(i, 2)), h('span.stp-txt', {}, h('b', {}, t), h('small', {}, d)))))),
    css: `
      width: min(100%, 52rem);
      .stp-list { display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; }
      .stp-step { position: relative; display: flex; align-items: flex-start; gap: .9rem; }${DOT}
      .stp-txt { display: grid; gap: .1rem; padding-top: .1rem; } .stp-txt b { font-size: .9375rem; } .stp-txt small { font-size: .8125rem; color: var(--al-muted); }
      .stp-step:not(:last-child)::before { content: ''; position: absolute; inset-inline-start: calc(1rem - 1px); top: 2.25rem; width: 2px; height: calc(100% - 1.25rem); background: var(--al-border); }
      .stp-step--done:not(:last-child)::before { background: var(--al-accent); }
      .stp-step--done .stp-dot { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .stp-step--now .stp-dot { border-color: var(--al-accent); color: var(--al-accent-ink); box-shadow: 0 0 0 4px var(--al-accent-soft); }
      .stp-step--now .stp-txt b { color: var(--al-accent-ink); }
      @media (min-width: 40em) {
        .stp-list { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 0; }
        .stp-step { display: grid; justify-items: center; gap: .65rem; padding-inline: .5rem; text-align: center; }
        .stp-txt { justify-items: center; }
        .stp-step:not(:last-child)::before { inset-inline-start: calc(50% + 1.5rem); top: calc(1rem - 1px); width: calc(100% - 3rem); height: 2px; }
      }`,
  },
  {
    id: 'steppers-vertical', name: 'Vertical order tracker',
    blurb: 'A delivery timeline: finished steps with a check and a time stamp, the current step with a pulsing ring and a Track package button, and the final step still pending.',
    tags: ['timeline', 'tracking', 'status'],
    build: () => h('div.al-card', {}, h('ol.stp-list', {}, [['Order placed', 'We have your order and are getting it ready.', 'Nov 3, 09:12'], ['Packed', 'Your items were packed at the warehouse.', 'Nov 3, 14:40'], ['Out for delivery', 'The courier is on the way to you.', 'Today, 08:05'], ['Delivered', 'We will confirm as soon as it arrives.', 'Estimated 12:30']].map(([t, d, when], i) =>
      h('li', { class: cls(i, 2), 'aria-current': i === 2 ? 'step' : undefined }, h('span.stp-dot', {}, dotText(i, 2)), h('div.stp-body', {}, h('div.stp-head', {}, h('b', {}, t), h('time.stp-when', {}, when)), h('p.stp-desc', {}, d), i === 2 ? h('a.al-btn.al-btn--soft.al-btn--sm', { href: '#track' }, icon('map-pin', { size: 16 }), 'Track package') : null))))),
    css: `
      width: min(100%, 30rem); padding: clamp(1.1rem, 4vw, 1.6rem);
      .stp-list { display: grid; gap: 1.5rem; margin: 0; padding: 0; list-style: none; }
      .stp-step { position: relative; display: flex; align-items: flex-start; gap: 1rem; }${DOT}
      .stp-body { display: grid; flex: 1; gap: .3rem; justify-items: start; min-width: 0; }
      .stp-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .1rem .75rem; width: 100%; }
      .stp-head b { font-size: .9375rem; } .stp-when { font-size: .8125rem; color: var(--al-muted); }
      .stp-desc { margin: 0; font-size: .875rem; color: var(--al-muted); }
      .stp-step:not(:last-child)::before { content: ''; position: absolute; inset-inline-start: calc(1rem - 1px); top: 2.25rem; width: 2px; height: calc(100% - 1.25rem); background: var(--al-border); }
      .stp-step--done:not(:last-child)::before { background: var(--al-accent); }
      .stp-step--done .stp-dot { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .stp-step--now .stp-dot { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .stp-step:not(.stp-step--done):not(.stp-step--now) .stp-head b { color: var(--al-muted); }`,
    motion: '.stp-step--now .stp-dot { animation: stp-ring 1.8s ease-out infinite; } @keyframes stp-ring { 0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--al-accent) 45%, transparent); } 100% { box-shadow: 0 0 0 .65rem transparent; } }',
  },
  {
    id: 'steppers-checkout', name: 'Checkout breadcrumb',
    blurb: 'A checkout progress bar of four labeled stages with chevrons between them; on phones it collapses into a Step 2 of 4 label with a thin progress line.',
    tags: ['checkout', 'breadcrumb', 'compact'],
    build: () => h('nav', { 'aria-label': 'Checkout progress' },
      h('ol.stp-crumbs', {}, ['Cart', 'Shipping', 'Payment', 'Review'].map((t, i) => h('li', { class: i === 1 ? 'stp-crumb stp-crumb--now' : i < 1 ? 'stp-crumb stp-crumb--done' : 'stp-crumb', 'aria-current': i === 1 ? 'step' : undefined }, i < 1 ? icon('check', { size: 16 }) : h('span.stp-num', {}, String(i + 1)), t))),
      h('div.stp-compact', {}, h('p', {}, 'Step 2 of 4 · ', h('b', {}, 'Shipping')), h('span.stp-meter', {}, h('span.stp-fill', { style: 'width:50%' })))),
    css: `
      width: min(100%, 40rem);
      .stp-crumbs { display: none; align-items: center; flex-wrap: wrap; gap: .5rem 1.4rem; margin: 0; padding: 0; list-style: none; }
      .stp-crumb { position: relative; display: inline-flex; align-items: center; gap: .5rem; font-size: .9375rem; font-weight: 600; color: var(--al-muted); }
      .stp-crumb:not(:last-child)::after { content: ''; width: .45rem; height: .45rem; margin-inline-start: .6rem; border-top: 2px solid var(--al-border-strong); border-right: 2px solid var(--al-border-strong); rotate: 45deg; }
      .stp-num { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; font-size: .75rem; font-variant-numeric: tabular-nums; }
      .stp-crumb--done { color: var(--al-fg); } .stp-crumb--done > .al-icon { color: var(--al-success-ink); }
      .stp-crumb--now { color: var(--al-accent-ink); } .stp-crumb--now .stp-num { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .stp-compact { display: grid; gap: .6rem; } .stp-compact p { margin: 0; font-size: .9375rem; color: var(--al-muted); } .stp-compact b { color: var(--al-fg); }
      .stp-meter { display: block; height: .375rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .stp-fill { display: block; height: 100%; border-radius: inherit; background: var(--al-accent); }
      @media (min-width: 40em) { .stp-crumbs { display: flex; } .stp-compact { display: none; } }`,
  },
  {
    id: 'steppers-wizard', name: 'Working three-step wizard',
    blurb: 'A sign-up wizard that really works without JavaScript: radio inputs hold the step, labels act as the tabs, Back and Continue buttons and the panels switch with :has().',
    tags: ['wizard', 'form', 'no-js'],
    build: (c) => {
      const ids = [1, 2, 3].map((n) => c.id(`s${n}`));
      const TITLES = ['Account', 'Workspace', 'Plan'];
      const field = (key, label, input) => h('div.al-field', {}, h('label.al-label', { for: c.id(key) }, label), input);
      return h('form', { action: '/signup', method: 'post' },
        ids.map((id, i) => h('input.stp-radio', { type: 'radio', id, name: 'step', value: String(i + 1), checked: i === 0, 'aria-label': `Step ${i + 1}: ${TITLES[i]}` })),
        h('ol.stp-ind', {}, TITLES.map((t, i) => h('li', {}, h('label.stp-tab', { for: ids[i], 'data-for': String(i + 1) }, h('span.stp-dot', {}, String(i + 1)), h('span', {}, t))))),
        h('div.stp-panel', { 'data-for': '1' }, field('email', 'Work email', h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: 'you@company.com', autocomplete: 'email' })), field('pw', 'Password', h('input.al-input', { id: c.id('pw'), type: 'password', name: 'password', placeholder: 'At least 8 characters', autocomplete: 'new-password' }))),
        h('div.stp-panel', { 'data-for': '2' }, field('ws', 'Workspace name', h('input.al-input', { id: c.id('ws'), type: 'text', name: 'workspace', placeholder: 'Acme Studio' })), field('size', 'Team size', h('select.al-select', { id: c.id('size'), name: 'size' }, ['Just me', '2 to 10 people', '11 to 50 people', '50+ people'].map((o, i) => h('option', { value: String(i), selected: i === 1 }, o))))),
        h('div.stp-panel', { 'data-for': '3' }, h('div.stp-plans', { role: 'radiogroup', 'aria-label': 'Plan' }, [['Starter', 'Free'], ['Pro', '$19 / mo'], ['Business', '$64 / mo']].map(([t, p], i) => h('label.stp-plan', {}, h('input', { type: 'radio', name: 'plan', value: t.toLowerCase(), checked: i === 1 }), h('b', {}, t), h('span', {}, p))))),
        h('div.stp-actions', {},
          h('label.al-btn.al-btn--primary.stp-act', { for: ids[1], 'data-for': '1' }, 'Continue', icon('arrow-right', { size: 18 })),
          h('label.al-btn.al-btn--ghost.stp-act', { for: ids[0], 'data-for': '2' }, 'Back'),
          h('label.al-btn.al-btn--primary.stp-act', { for: ids[2], 'data-for': '2' }, 'Continue', icon('arrow-right', { size: 18 })),
          h('label.al-btn.al-btn--ghost.stp-act', { for: ids[1], 'data-for': '3' }, 'Back'),
          h('button.al-btn.al-btn--primary.stp-act', { type: 'submit', 'data-for': '3' }, 'Create workspace')));
    },
    css: `
      position: relative; display: grid; gap: 1.25rem; width: min(100%, 28rem); padding: clamp(1.1rem, 4vw, 1.6rem); background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-sm);
      .stp-radio { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; pointer-events: none; }
      .stp-ind { display: flex; justify-content: space-between; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .stp-tab { display: grid; justify-items: center; gap: .4rem; cursor: pointer; font-size: .8125rem; font-weight: 600; color: var(--al-muted); }${DOT}
      .stp-panel, .stp-act { display: none; }
      .stp-panel { gap: 1rem; } .al-field + .al-field { margin-top: 0; }
      .stp-plans { display: grid; gap: .6rem; }
      .stp-plan { position: relative; display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .85rem 1rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); cursor: pointer; }
      .stp-plan input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .stp-plan:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); }
      .stp-plan:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .stp-plan span { color: var(--al-muted); font-size: .875rem; }
      .stp-actions { display: flex; justify-content: flex-end; gap: .5rem; }
      ${[1, 2, 3].map((n) => `&:has(input[value="${n}"]:checked) .stp-panel[data-for="${n}"] { display: grid; }
      &:has(input[value="${n}"]:checked) .stp-act[data-for="${n}"] { display: inline-flex; }
      &:has(input[value="${n}"]:checked) .stp-tab[data-for="${n}"] { color: var(--al-accent-ink); }
      &:has(input[value="${n}"]:checked) .stp-tab[data-for="${n}"] .stp-dot { border-color: var(--al-accent); color: var(--al-accent-ink); box-shadow: 0 0 0 4px var(--al-accent-soft); }
      &:has(input[value="${n}"]:focus-visible) .stp-tab[data-for="${n}"] .stp-dot { outline: 2px solid var(--al-ring); outline-offset: 3px; }`).join('\n      ')}
      &:has(input[value="2"]:checked) .stp-tab[data-for="1"] .stp-dot, &:has(input[value="3"]:checked) .stp-tab:is([data-for="1"], [data-for="2"]) .stp-dot { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); font-size: 0; box-shadow: none; }
      &:has(input[value="2"]:checked) .stp-tab[data-for="1"] .stp-dot::after, &:has(input[value="3"]:checked) .stp-tab:is([data-for="1"], [data-for="2"]) .stp-dot::after { content: '✓'; font-size: .875rem; }`,
  },
  {
    id: 'steppers-dots', name: 'Onboarding dots',
    blurb: 'A compact onboarding card with a round icon, a title and a sentence, a row of dots where the current one stretches into a pill, and Skip and Next buttons.',
    tags: ['onboarding', 'dots', 'carousel'],
    build: () => h('div.al-card', {},
      h('span.al-ico.al-ico--round', {}, icon('rocket', { size: 22 })),
      h('h3.stp-title', {}, 'Invite your team'),
      h('p.stp-text', {}, T.p(1)),
      h('ol.stp-dots', { 'aria-label': 'Onboarding progress' }, [0, 1, 2, 3].map((i) => h('li', { class: i === 1 ? 'stp-pip stp-pip--now' : 'stp-pip', 'aria-current': i === 1 ? 'step' : undefined }, h('span.al-sr', {}, `Step ${i + 1} of 4`)))),
      h('div.stp-nav', {}, h('button.al-btn.al-btn--ghost', { type: 'button' }, 'Skip'), h('button.al-btn.al-btn--primary', { type: 'button' }, 'Next', icon('arrow-right', { size: 18 })))),
    css: `
      display: grid; justify-items: center; gap: .9rem; width: min(100%, 24rem); padding: clamp(1.5rem, 5vw, 2rem) clamp(1.25rem, 5vw, 1.75rem) 1.25rem; text-align: center;
      .stp-title { margin: .25rem 0 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -.02em; }
      .stp-text { margin: 0; color: var(--al-muted); text-wrap: pretty; }
      .stp-dots { display: flex; align-items: center; gap: .4rem; margin: .5rem 0; padding: 0; list-style: none; }
      .stp-pip { width: .5rem; height: .5rem; border-radius: 999px; background: var(--al-border-strong); transition: width .25s ease, background-color .25s ease; }
      .stp-pip--now { width: 1.5rem; background: var(--al-accent); }
      .stp-nav { display: flex; justify-content: space-between; gap: .75rem; width: 100%; padding-top: .75rem; border-top: var(--al-hair) solid var(--al-border); }`,
  },
];
