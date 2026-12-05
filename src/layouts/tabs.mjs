import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { checkList } from '../engine/parts.mjs';
import { panelRules, OVERLAY_INPUT } from './_ui-kit.mjs';

// Tabs without JavaScript: a radio group drives which panel is visible through :has(). Keys are the radio values.
const list = (c, items, o = {}) => h('div', { class: `tabs-list ${o.cls || ''}`.trim(), role: 'radiogroup', 'aria-label': o.label || 'Sections' },
  items.map(([v, label, extra, ic], i) => h('label.tabs-tab', {}, h('input', { type: 'radio', name: c.id('tabs'), value: v, checked: i === (o.sel || 0) }), h('span', {}, ic ? icon(ic, { size: 18 }) : null, label, extra || null))));
const panels = (items, render, cls = '') => items.map(([v], i) => h('div.tabs-panel', { class: cls, 'data-for': v, role: 'region', 'aria-label': items[i][1] }, render(i)));
const body = (i) => [h('p.al-muted', {}, T.p(i)), checkList([T.h3(i), T.h3(i + 3), T.h3(i + 5)])];
const HIDE = '.tabs-panel { display: none; }';
const ITEMS = [['overview', 'Overview'], ['activity', 'Activity', h('span.al-badge.al-badge--accent.tabs-n', {}, '12')], ['team', 'Team'], ['settings', 'Settings']];
const keys = (items) => items.map((i) => i[0]);
const TAB_INPUT = `.tabs-tab { position: relative; }
  .tabs-tab input { ${OVERLAY_INPUT} }
  .tabs-tab:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`;

export default [
  {
    id: 'tabs-underline', name: 'Underline tabs',
    blurb: 'Classic underline tabs with a count badge, scrolling sideways on narrow screens, and a panel that changes with the selected tab using only radio inputs and :has().',
    tags: ['underline', 'badge', 'scrollable'],
    build: (c) => h('div', {}, list(c, ITEMS), panels(ITEMS, body)),
    css: `
      width: min(100%, 40rem);
      .tabs-list { display: flex; gap: clamp(1rem, 4vw, 1.75rem); overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); scrollbar-width: none; }
      .tabs-tab { flex: none; display: inline-flex; padding: .8rem .1rem; margin-bottom: calc(var(--al-hair) * -1); color: var(--al-muted); font-weight: 600; box-shadow: inset 0 -2px 0 transparent; transition: color .15s ease, box-shadow .15s ease; cursor: pointer; }
      .tabs-tab > span { display: inline-flex; align-items: center; gap: .5rem; }
      .tabs-tab:hover { color: var(--al-fg); }
      .tabs-tab:has(input:checked) { color: var(--al-fg); box-shadow: inset 0 -2px 0 var(--al-accent); }
      ${TAB_INPUT}
      .tabs-n { padding: .1rem .5rem; font-size: .75rem; }
      .tabs-panel { padding-top: 1.25rem; display: none; }
      .tabs-panel > * + * { margin-top: 1rem; }
      ${panelRules('.tabs-panel', keys(ITEMS))}`,
  },
  {
    id: 'tabs-pills', name: 'Pill tabs',
    blurb: 'Rounded pill tabs where the active one fills with the accent color, each with a counter, above a bordered card that shows the matching panel.',
    tags: ['pills', 'counters', 'card'],
    build: (c) => {
      const it = [['all', 'All', h('span.tabs-n', {}, '128')], ['open', 'Open', h('span.tabs-n', {}, '24')], ['closed', 'Closed', h('span.tabs-n', {}, '104')]];
      return h('div', {}, list(c, it, { sel: 1 }), h('div.al-card.tabs-card', {}, panels(it, body)));
    },
    css: `
      width: min(100%, 36rem); display: grid; gap: 1rem;
      .tabs-list { display: flex; flex-wrap: wrap; gap: .5rem; }
      .tabs-tab { display: inline-flex; min-height: 2.5rem; padding-inline: 1rem; border-radius: var(--al-radius-chip); color: var(--al-muted); font-weight: 600; font-size: .9375rem; cursor: pointer; transition: background-color .15s ease, color .15s ease; }
      .tabs-tab > span { display: inline-flex; align-items: center; gap: .5rem; }
      .tabs-tab:hover { background: var(--al-surface-2); color: var(--al-fg); }
      .tabs-tab:has(input:checked) { background: var(--al-accent); color: var(--al-accent-fg); }
      ${TAB_INPUT}
      .tabs-n { font-size: .75rem; opacity: .8; font-variant-numeric: tabular-nums; }
      .tabs-card { padding: clamp(1.1rem, 4vw, 1.5rem); }
      .tabs-panel { display: none; }
      .tabs-panel > * + * { margin-top: 1rem; }
      ${panelRules('.tabs-panel', ['all', 'open', 'closed'])}`,
  },
  {
    id: 'tabs-segmented', name: 'Segmented control with sliding thumb',
    blurb: 'A full-width segmented control whose raised thumb slides between three options, with the panel text swapping beneath it, all in CSS.',
    tags: ['segmented', 'sliding', 'compact'],
    build: (c) => {
      const it = [['day', 'Day'], ['week', 'Week'], ['month', 'Month']];
      return h('div', {}, h('div.tabs-seg', { role: 'radiogroup', 'aria-label': 'Range' }, h('span.tabs-thumb', { 'aria-hidden': 'true' }),
        it.map(([v, l], i) => h('label.tabs-tab', {}, h('input', { type: 'radio', name: c.id('range'), value: v, checked: i === 1 }), h('span', {}, l)))),
        it.map(([v, l], i) => h('div.tabs-panel', { 'data-for': v, role: 'region', 'aria-label': l }, h('p.tabs-big', {}, ['1,284', '8,930', '36,412'][i]), h('p.al-muted', {}, `Visits in the selected ${l.toLowerCase()}. ${T.p(i)}`))));
    },
    css: `
      width: min(100%, 26rem); display: grid; gap: 1.25rem;
      .tabs-seg { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); padding: .25rem; background: var(--al-surface-2); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-btn); }
      .tabs-thumb { position: absolute; inset-block: .25rem; inset-inline-start: .25rem; width: calc((100% - .5rem) / 3); background: var(--al-surface); border-radius: max(calc(var(--al-radius-btn) - 4px), 0px); box-shadow: var(--al-shadow-sm); transition: translate .25s cubic-bezier(.3, .7, .2, 1); }
      .tabs-seg:has(label:nth-of-type(2) input:checked) .tabs-thumb { translate: 100% 0; }
      .tabs-seg:has(label:nth-of-type(3) input:checked) .tabs-thumb { translate: 200% 0; }
      .tabs-tab { z-index: 1; display: grid; place-items: center; min-height: 2.5rem; color: var(--al-muted); font-size: .9375rem; font-weight: 600; cursor: pointer; transition: color .15s ease; }
      .tabs-tab:has(input:checked) { color: var(--al-fg); }
      ${TAB_INPUT}
      .tabs-panel { display: none; }
      .tabs-big { margin: 0 0 .25rem; font-size: clamp(2rem, 8vw, 2.75rem); font-weight: 700; letter-spacing: -.03em; line-height: 1.1; font-variant-numeric: tabular-nums; }
      ${panelRules('.tabs-panel', ['day', 'week', 'month'])}`,
  },
  {
    id: 'tabs-vertical', name: 'Vertical tabs for settings',
    blurb: 'A settings layout with a vertical tab rail on the left and the panel on the right; on phones the rail becomes a horizontally scrolling row above the panel.',
    tags: ['vertical', 'settings', 'responsive'],
    build: (c) => {
      const it = [['profile', 'Profile', null, 'user'], ['security', 'Security', null, 'shield-check'], ['alerts', 'Alerts', null, 'bell'], ['billing', 'Billing', null, 'credit-card']];
      return h('div.al-card', {}, list(c, it, { label: 'Settings sections' }), panels(it, (i) => [
        h('p.tabs-title', {}, it[i][1]), h('p.al-muted', {}, T.p(i + 1)),
        h('div.al-field', {}, h('label.al-label', { for: c.id(`f${i}`) }, 'Display name'), h('input.al-input', { id: c.id(`f${i}`), type: 'text', name: `f${i}`, value: 'Amina Yusuf' })),
        h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Save changes')], 'tabs-pane'));
    },
    css: `
      width: min(100%, 42rem); display: grid; padding: 0; overflow: clip;
      @media (min-width: 40em) { grid-template-columns: 12.5rem minmax(0, 1fr); }
      .tabs-list { display: flex; gap: .25rem; padding: .6rem; overflow-x: auto; background: var(--al-surface-2); border-bottom: var(--al-hair) solid var(--al-border); scrollbar-width: none; }
      @media (min-width: 40em) { .tabs-list { flex-direction: column; overflow: visible; padding: .75rem; border-bottom: 0; border-inline-end: var(--al-hair) solid var(--al-border); } }
      .tabs-tab { flex: none; display: inline-flex; min-height: 2.5rem; padding-inline: .8rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-weight: 600; font-size: .9375rem; cursor: pointer; transition: background-color .15s ease, color .15s ease; }
      .tabs-tab > span { display: inline-flex; align-items: center; gap: .6rem; }
      .tabs-tab:hover { color: var(--al-fg); }
      .tabs-tab:has(input:checked) { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      ${TAB_INPUT}
      .tabs-panel { display: none; padding: clamp(1.1rem, 4vw, 1.75rem); }
      .tabs-pane { display: none; }
      .tabs-pane > * + * { margin-top: 1rem; }
      .tabs-title { margin: 0; font-size: 1.125rem; font-weight: 700; }
      ${panelRules('.tabs-panel', ['profile', 'security', 'alerts', 'billing'])}`,
  },
  {
    id: 'tabs-folder', name: 'Folder tabs',
    blurb: 'Tabs that physically connect to their panel like file folders: the active tab shares the panel surface and hides the border beneath it.',
    tags: ['folder', 'bordered', 'classic'],
    build: (c) => h('div', {}, list(c, ITEMS.slice(0, 3).map((x) => [x[0], x[1]]), { sel: 0 }), panels(ITEMS.slice(0, 3), body)),
    css: `
      width: min(100%, 38rem);
      .tabs-list { display: flex; gap: .25rem; padding-inline: .75rem; overflow-x: auto; scrollbar-width: none; }
      .tabs-tab { flex: none; display: inline-flex; min-height: 2.75rem; padding-inline: 1.25rem; align-items: center; color: var(--al-muted); font-weight: 600; font-size: .9375rem; background: var(--al-surface-2); border: var(--al-border-w) solid var(--al-border); border-bottom: 0; border-radius: var(--al-radius-sm) var(--al-radius-sm) 0 0; cursor: pointer; transition: color .15s ease; }
      .tabs-tab:hover { color: var(--al-fg); }
      .tabs-tab:has(input:checked) { position: relative; z-index: 1; margin-bottom: calc(var(--al-border-w) * -1); color: var(--al-fg); background: var(--al-surface); padding-bottom: calc(var(--al-border-w)); }
      ${TAB_INPUT}
      .tabs-panel { display: none; padding: clamp(1.1rem, 4vw, 1.75rem); background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); }
      .tabs-panel > * + * { margin-top: 1rem; }
      ${panelRules('.tabs-panel', ['overview', 'activity', 'team'])}`,
  },
  {
    id: 'tabs-scrollable-icons', name: 'Scrollable icon tabs',
    blurb: 'Eight icon-over-label tabs in a snap-scrolling strip with faded edges, the pattern for app sections that outgrow the screen width.',
    tags: ['scrollable', 'icons', 'snap'],
    build: (c) => {
      const it = [['home', 'Home', null, 'house'], ['explore', 'Explore', null, 'compass'], ['reports', 'Reports', null, 'chart-column'], ['calendar', 'Calendar', null, 'calendar'], ['files', 'Files', null, 'folder'], ['billing', 'Billing', null, 'credit-card'], ['people', 'People', null, 'users'], ['settings', 'Settings', null, 'settings']];
      return h('div', {}, list(c, it, { sel: 2 }), panels(it, (i) => h('p.al-muted', {}, T.p(i))));
    },
    css: `
      width: min(100%, 34rem);
      .tabs-list { display: flex; gap: .25rem; overflow-x: auto; scroll-snap-type: x proximity; scrollbar-width: none; border-bottom: var(--al-hair) solid var(--al-border); -webkit-mask-image: linear-gradient(90deg, transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent); mask-image: linear-gradient(90deg, transparent, #000 1.5rem, #000 calc(100% - 1.5rem), transparent); }
      .tabs-tab { flex: none; scroll-snap-align: center; display: inline-flex; padding: .75rem 1rem .6rem; margin-bottom: calc(var(--al-hair) * -1); color: var(--al-muted); font-size: .8125rem; font-weight: 600; box-shadow: inset 0 -2px 0 transparent; cursor: pointer; transition: color .15s ease, box-shadow .15s ease; }
      .tabs-tab > span { display: grid; justify-items: center; gap: .3rem; }
      .tabs-tab:hover { color: var(--al-fg); }
      .tabs-tab:has(input:checked) { color: var(--al-accent-ink); box-shadow: inset 0 -2px 0 var(--al-accent); }
      ${TAB_INPUT}
      .tabs-panel { display: none; padding-top: 1.25rem; }
      ${panelRules('.tabs-panel', ['home', 'explore', 'reports', 'calendar', 'files', 'billing', 'people', 'settings'])}`,
  },
];
