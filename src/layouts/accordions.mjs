import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

const SUM = `
  summary { list-style: none; cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  summary:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }`;
const item = (c, i, o = {}) => h('details', { name: o.group ? c.id('acc') : undefined, open: i === 0 }, h('summary', {}, o.lead || null, o.title ? o.title(i) : h('span.acc-q', {}, T.q(i)), o.mark ? o.mark() : icon('chevron-down', { class: 'acc-chev', size: 20 })), h('div.acc-a', {}, h('p', {}, T.a(i))));

export default [
  {
    id: 'accordions-simple', name: 'Simple accordion',
    blurb: 'A plain bordered list of questions where only one answer is open at a time, with a rotating chevron and hairline separators, built on native details elements.',
    tags: ['faq', 'exclusive', 'native'],
    build: (c) => h('div', {}, [0, 1, 2, 3, 4].map((i) => item(c, i, { group: true }))),
    css: `
      width: min(100%, 38rem); border-top: var(--al-hair) solid var(--al-border);
      ${SUM}
      details { border-bottom: var(--al-hair) solid var(--al-border); }
      summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 1.1rem; font-weight: 600; font-size: 1.0625rem; line-height: 1.35; }
      .acc-q { flex: 1; min-width: 0; }
      .acc-chev { flex: none; color: var(--al-muted); transition: rotate .25s ease; }
      details[open] .acc-chev { rotate: 180deg; color: var(--al-accent-ink); }
      .acc-a { padding-bottom: 1.25rem; padding-inline-end: 2.5rem; color: var(--al-muted); }
      .acc-a p { margin: 0; }`,
    motion: 'details[open] .acc-a { animation: rise .3s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'accordions-cards', name: 'Numbered card accordion',
    blurb: 'Each question lives in its own card with a two-digit number; the open card gets an accent border and a tinted header while the others stay quiet.',
    tags: ['cards', 'numbered', 'exclusive'],
    build: (c) => h('div', {}, [0, 1, 2, 3].map((i) => item(c, i, { group: true, lead: h('span.acc-n', {}, `0${i + 1}`), mark: () => h('span.acc-pm', { 'aria-hidden': 'true' }) }))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 38rem);
      ${SUM}
      details { background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); transition: border-color .2s ease; }
      details[open] { border-color: var(--al-accent); }
      summary { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.25rem; font-weight: 600; line-height: 1.35; }
      details[open] summary { background: var(--al-accent-soft); border-start-start-radius: inherit; border-start-end-radius: inherit; }
      .acc-n { font-variant-numeric: tabular-nums; font-size: .875rem; color: var(--al-accent-ink); }
      .acc-q { flex: 1; }
      .acc-pm { position: relative; flex: none; width: 1rem; height: 1rem; }
      .acc-pm::before, .acc-pm::after { content: ''; position: absolute; inset: 50% 0 auto; height: 2px; margin-top: -1px; background: currentColor; border-radius: 999px; transition: rotate .25s ease; }
      .acc-pm::after { rotate: 90deg; }
      details[open] .acc-pm::after { rotate: 0deg; }
      .acc-a { padding: 1rem 1.25rem 1.25rem; color: var(--al-muted); }
      .acc-a p { margin: 0; }`,
  },
  {
    id: 'accordions-icon-rows', name: 'Accordion with icon tiles',
    blurb: 'Feature rows with a tinted icon tile, a title and a short subtitle that expand into details, using a plus that turns into a minus.',
    tags: ['icons', 'features', 'rows'],
    build: (c) => h('div.al-card', {}, [['shield-check', 'Security and privacy', 'Encryption, audit logs, SSO'], ['zap', 'Performance', 'Edge caching and instant builds'], ['users', 'Collaboration', 'Comments, roles and approvals'], ['plug', 'Integrations', 'Connect the tools you use']].map(([ic, t, s], i) =>
      item(c, i, { group: true, lead: h('span.al-ico.acc-ico', {}, icon(ic, { size: 20 })), title: () => h('span.acc-txt', {}, h('span.acc-q', {}, t), h('span.acc-s', {}, s)), mark: () => h('span.acc-pm', { 'aria-hidden': 'true' }) }))),
    css: `
      width: min(100%, 36rem); padding: .25rem 0; overflow: clip;
      ${SUM}
      details + details { border-top: var(--al-hair) solid var(--al-border); }
      summary { display: flex; align-items: center; gap: 1rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); }
      summary:hover { background: var(--al-surface-2); }
      .acc-ico { flex: none; }
      .acc-txt { display: grid; flex: 1; gap: .1rem; min-width: 0; }
      .acc-q { font-weight: 600; } .acc-s { font-size: .875rem; color: var(--al-muted); }
      .acc-pm { position: relative; flex: none; width: .9rem; height: .9rem; color: var(--al-muted); }
      .acc-pm::before, .acc-pm::after { content: ''; position: absolute; inset: 50% 0 auto; height: 2px; margin-top: -1px; background: currentColor; border-radius: 999px; transition: rotate .25s ease; }
      .acc-pm::after { rotate: 90deg; }
      details[open] .acc-pm::after { rotate: 0deg; }
      .acc-a { padding: 0 clamp(1rem, 4vw, 1.5rem) 1.25rem calc(clamp(1rem, 4vw, 1.5rem) + 3.5rem); color: var(--al-muted); }
      .acc-a p { margin: 0; }`,
  },
  {
    id: 'accordions-settings-groups', name: 'Settings groups with counts',
    blurb: 'Collapsible settings sections that can all stay open: each header shows how many options are on, and the body holds real checkboxes with descriptions.',
    tags: ['settings', 'checkboxes', 'multi-open'],
    build: (c) => h('div', {}, [['Notifications', [['Mentions', true], ['Replies', true], ['Weekly digest', false]]], ['Privacy', [['Show my activity', false], ['Allow search indexing', true]]], ['Appearance', [['Compact density', false], ['Reduce motion', true], ['Show line numbers', true]]]].map(([t, opts], gi) =>
      h('details.acc-group', { open: gi < 2 }, h('summary', {}, h('span.acc-q', {}, t), h('span.al-badge.al-badge--quiet', {}, `${opts.filter((o) => o[1]).length} on`), icon('chevron-down', { class: 'acc-chev', size: 20 })),
        h('div.acc-a', {}, opts.map(([l, on], i) => h('label.acc-opt', {}, h('input', { type: 'checkbox', name: c.id(`g${gi}o${i}`), checked: on }), h('span.acc-box', { 'aria-hidden': 'true' }, icon('check', { size: 14 })), l)))))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 34rem);
      ${SUM}
      .acc-group { background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); }
      summary { display: flex; align-items: center; gap: .75rem; padding: 1rem 1.25rem; }
      .acc-q { flex: 1; font-weight: 700; }
      .acc-chev { flex: none; color: var(--al-muted); transition: rotate .25s ease; }
      .acc-group[open] .acc-chev { rotate: 180deg; }
      .acc-a { display: grid; gap: .25rem; padding: 0 1.25rem 1rem; border-top: var(--al-hair) solid var(--al-border); }
      .acc-opt { position: relative; display: flex; align-items: center; gap: .75rem; min-height: 2.75rem; cursor: pointer; }
      .acc-opt input { ${OVERLAY_INPUT} }
      .acc-box { display: grid; place-items: center; flex: none; width: 1.25rem; height: 1.25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-accent-fg); }
      .acc-box .al-icon { opacity: 0; }
      .acc-opt input:checked + .acc-box { background: var(--al-accent); border-color: var(--al-accent); }
      .acc-opt input:checked + .acc-box .al-icon { opacity: 1; }
      .acc-opt input:focus-visible + .acc-box { outline: 2px solid var(--al-ring); outline-offset: 2px; }`,
  },
];
