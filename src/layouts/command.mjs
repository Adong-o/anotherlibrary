// Command palettes: basic, with shortcuts, with a preview pane, nested, ask-AI, recents with filter chips, workspace switcher and a dialog version.
// Rows are real links, so Tab and Enter work without JavaScript. The highlighted row is aria-current. The dialog uses the Popover API.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: -2px;';
const kbd = (...k) => k.map((x) => h('kbd', {}, x));
const KBD = 'kbd { display: inline-grid; place-items: center; min-width: 1.5rem; padding: .1rem .4rem; border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: 2px; border-radius: .35rem; background: var(--al-surface-2); color: var(--al-fg); font: 600 .75rem / 1.4 var(--al-font-mono); }';
const BOX = (w = 36) => `padding: 0; overflow: hidden; width: min(100%, ${w}rem);`;
const FIELD = `
  .cmd-field { display: flex; align-items: center; gap: .75rem; padding-inline: 1rem; border-bottom: var(--al-hair) solid var(--al-border); } .cmd-field > .al-icon { flex: none; color: var(--al-muted); }
  .cmd-field .al-input { flex: 1; min-width: 0; min-height: 3.5rem; padding-inline: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .cmd-field .al-input:focus-visible { box-shadow: none; }
  .cmd-field:focus-within { box-shadow: inset 0 -2px 0 var(--al-accent); }`;
const LIST = `
  .cmd-list { display: grid; gap: .25rem; max-height: 22rem; padding: .5rem; overflow-y: auto; }
  .cmd-rows { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
  .cmd-item { display: flex; align-items: center; gap: .75rem; min-height: 2.75rem; padding: 0 .6rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; }
  .cmd-item > .al-icon { flex: none; color: var(--al-muted); } .cmd-t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .cmd-item:hover, .cmd-item[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); } .cmd-item:hover > .al-icon, .cmd-item[aria-current='true'] > .al-icon { color: inherit; } .cmd-item:focus-visible { ${FOCUS} }`;
const GROUP = '.cmd-group > h3 { margin: .6rem .6rem .3rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }';
const META = '.cmd-meta { color: var(--al-muted); font-size: .8125rem; white-space: nowrap; }';
const KEYS = '.cmd-keys { display: inline-flex; gap: .25rem; margin-inline-start: auto; }';
const FOOT = '.cmd-foot { display: flex; flex-wrap: wrap; gap: .4rem 1.1rem; padding: .7rem 1rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-muted); font-size: .8125rem; } .cmd-foot > span { display: inline-flex; align-items: center; gap: .4rem; }';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';

const field = (c, ph, ic = 'search', value, extra) => h('div.cmd-field', {}, icon(ic, { size: 20 }), extra || null, h('label.al-sr', { for: c.id('q') }, 'Search or run a command'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: ph, autocomplete: 'off', value }));
const row = (ic, label, o = {}) => h('li', {}, h('a.cmd-item', { href: o.href || `/${slug(label)}`, 'aria-current': o.cur ? 'true' : undefined }, icon(ic, { size: 18 }), h('span.cmd-t', {}, label), o.meta ? h('span.cmd-meta', {}, o.meta) : null, o.keys ? h('span.cmd-keys', {}, kbd(...o.keys)) : null));
const group = (title, ...rows) => h('section.cmd-group', {}, h('h3', {}, title), h('ul.cmd-rows', {}, ...rows));
const foot = (...parts) => h('footer.cmd-foot', {}, ...parts.map(([keys, text]) => h('span', {}, kbd(...keys), text)));
const NAVFOOT = [[['↑', '↓'], 'to navigate'], [['↵'], 'to select'], [['Esc'], 'to close']];

export default [
  {
    id: 'command-basic', name: 'Command palette',
    blurb: 'A clean command palette: a search field, two grouped lists (suggestions and actions) with icons, the first row highlighted, and a footer that teaches the keyboard shortcuts.',
    tags: ['palette', 'search', 'groups', 'keyboard'],
    build: (c) => h('div.al-card', {}, field(c, 'Type a command or search…'),
      h('div.cmd-list', {}, group('Suggestions', row('calendar', 'Calendar', { cur: true }), row('house', 'Go to dashboard'), row('settings', 'Settings')), group('Actions', row('plus', 'Create new project'), row('user-plus', 'Invite a teammate'), row('moon', 'Switch to dark theme'))),
      foot(...NAVFOOT)),
    css: `${BOX()} ${FIELD} ${LIST} ${GROUP} ${FOOT} ${KBD}`,
    motion: RISE,
  },
  {
    id: 'command-shortcuts', name: 'Palette with shortcuts',
    blurb: 'A palette where every action shows its keyboard shortcut as key caps on the right: go to pages with two-key sequences, create things with the command key. Built for power users.',
    tags: ['palette', 'shortcuts', 'kbd', 'actions'],
    build: (c) => h('div.al-card', {}, field(c, 'Search actions…'),
      h('div.cmd-list', {},
        group('Navigate', row('house', 'Go to home', { keys: ['G', 'H'], cur: true }), row('inbox', 'Go to inbox', { keys: ['G', 'I'] }), row('chart-column', 'Go to reports', { keys: ['G', 'R'] })),
        group('Create', row('file-plus', 'New document', { keys: ['⌘', 'N'] }), row('folder-plus', 'New folder', { keys: ['⇧', '⌘', 'N'] }), row('user-plus', 'Invite people', { keys: ['⌘', 'I'] })),
        group('General', row('keyboard', 'Keyboard shortcuts', { keys: ['?'] }), row('log-out', 'Sign out', { keys: ['⇧', '⌘', 'Q'] }))),
      foot(...NAVFOOT)),
    css: `${BOX()} ${FIELD} ${LIST} ${GROUP} ${KEYS} ${FOOT} ${KBD}`,
    motion: RISE,
  },
  {
    id: 'command-preview-pane', name: 'Palette with preview',
    blurb: 'A two-pane palette: matching files on the left with the best match selected, and a preview of that file on the right with its owner, edit date, size and an Open button. The preview hides on phones.',
    tags: ['palette', 'preview', 'files', 'split'],
    build: (c) => h('div.al-card', {}, field(c, 'Search files…', 'search', 'roadmap'),
      h('div.cmd-split', {},
        h('div.cmd-list', {}, group('Files', row('file-text', 'Q4 roadmap', { cur: true, meta: '2h' }), row('file-spreadsheet', 'Roadmap budget', { meta: 'Mon' }), row('presentation', 'Roadmap review deck', { meta: 'Nov 6' }), row('file-text', 'Product roadmap notes', { meta: 'Oct 28' }))),
        h('aside.cmd-preview', { 'aria-label': 'Preview' }, h('span.al-ico.al-ico--lg', {}, icon('file-text', { size: 26 })), h('h3.al-h4', {}, 'Q4 roadmap'),
          h('dl.cmd-facts', {}, [['Owner', 'Amina Yusuf'], ['Edited', '2 hours ago'], ['Size', '184 KB']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
          h('a.al-btn.al-btn--primary.al-btn--sm', { href: '/files/q4-roadmap' }, 'Open file', icon('arrow-right', { size: 16 })))),
      foot(...NAVFOOT)),
    css: `
      ${BOX(46)} ${FIELD} ${LIST} ${GROUP} ${META} ${FOOT} ${KBD}
      @media (min-width: 40em) { .cmd-split { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); } .cmd-preview { display: grid; } }
      .cmd-preview { display: none; align-content: center; justify-items: start; gap: .75rem; padding: 1.5rem; border-inline-start: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); } .cmd-preview > h3 { margin: 0; }
      .cmd-facts { display: grid; gap: .4rem; width: 100%; margin: 0; } .cmd-facts > div { display: flex; justify-content: space-between; gap: 1rem; font-size: .9375rem; } .cmd-facts dt { color: var(--al-muted); } .cmd-facts dd { margin: 0; }
    `,
    motion: RISE,
  },
  {
    id: 'command-nested', name: 'Nested palette',
    blurb: 'A second-level palette: a Projects chip sits inside the search field showing where you are, the list shows five projects with a status dot, and the footer explains that Backspace goes back one level.',
    tags: ['palette', 'nested', 'breadcrumb', 'projects'],
    build: (c) => h('div.al-card', {},
      h('div.cmd-field', {}, h('span.cmd-chip', {}, icon('folder-kanban', { size: 16 }), 'Projects', icon('chevron-right', { size: 14 })), h('label.al-sr', { for: c.id('q') }, 'Search projects'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search projects…', autocomplete: 'off' })),
      h('div.cmd-list', {}, h('ul.cmd-rows', {}, [['Website redesign', 'On track', 1, true], ['Mobile app v2', 'On track', 1], ['Brand refresh', 'At risk', 2], ['Q4 campaign', 'Late', 3], ['Docs migration', 'Paused', 0]].map(([t, s, tone, cur]) =>
        h('li', {}, h('a.cmd-item', { href: `/projects/${slug(t)}`, 'aria-current': cur ? 'true' : undefined }, h('span.cmd-dot', { class: tone ? `cmd-dot--${tone}` : undefined, 'aria-hidden': 'true' }), h('span.cmd-t', {}, t), h('span.cmd-meta', {}, s)))))),
      foot([['↵'], 'to open'], [['⌫'], 'to go back'], [['Esc'], 'to close'])),
    css: `
      ${BOX()} ${FIELD} ${LIST} ${META} ${FOOT} ${KBD}
      .cmd-chip { display: inline-flex; flex: none; align-items: center; gap: .35rem; padding: .3rem .55rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .875rem; font-weight: 600; }
      .cmd-dot { flex: none; width: .6rem; height: .6rem; margin-inline: .35rem; border-radius: 50%; background: var(--al-muted); } .cmd-dot--1 { background: var(--al-success); } .cmd-dot--2 { background: var(--al-warning); } .cmd-dot--3 { background: var(--al-danger); }
    `,
    motion: RISE,
  },
  {
    id: 'command-ask-ai', name: 'Ask AI palette',
    blurb: 'A palette that doubles as an assistant: a sparkle field with a typed question, a highlighted Ask AI row with the Enter key, three suggested prompts and quick actions below.',
    tags: ['palette', 'ai', 'assistant', 'prompts'],
    build: (c) => h('div.al-card', {}, field(c, 'Ask anything or search…', 'sparkles', 'Summarize last week’s feedback'),
      h('div.cmd-list', {}, group('Ask', row('sparkles', 'Ask AI: “Summarize last week’s feedback”', { cur: true, keys: ['↵'] })),
        group('Try asking', row('message-square-text', 'What changed in the pricing page?'), row('list-checks', 'List my open tasks for today'), row('pen-line', 'Draft a release note for v2.4')),
        group('Quick actions', row('plus', 'Create new document'), row('search', 'Search all workspaces'))),
      foot(...NAVFOOT)),
    css: `${BOX()} ${FIELD} ${LIST} ${GROUP} ${KEYS} ${FOOT} ${KBD} .cmd-field > .al-icon { color: var(--al-accent); }`,
    motion: RISE,
  },
  {
    id: 'command-recents', name: 'Recents with filter chips',
    blurb: 'A search palette with filter chips for Everything, Files, People and Tasks (real radios), a Recent list with clock icons and a Clear history link. The chosen chip highlights without JavaScript.',
    tags: ['palette', 'recent', 'chips', 'filters'],
    build: (c) => h('div.al-card', {}, field(c, 'Search everything…'),
      h('div.cmd-chips', { role: 'radiogroup', 'aria-label': 'Search in' }, ['Everything', 'Files', 'People', 'Tasks'].map((t, i) => h('label.cmd-pill', {}, h('input.al-sr', { type: 'radio', name: c.id('scope'), value: slug(t), checked: i === 0 }), t))),
      h('div.cmd-list', {}, h('section.cmd-group', {}, h('header.cmd-gh', {}, h('h3', {}, 'Recent'), h('a.al-link.al-small', { href: '/history/clear' }, 'Clear history')),
        h('ul.cmd-rows', {}, row('clock', 'invoice template', { cur: true }), row('clock', 'Sofia Rossi'), row('clock', 'onboarding checklist'), row('clock', 'brand colours')))),
      foot(...NAVFOOT)),
    css: `
      ${BOX()} ${FIELD} ${LIST} ${GROUP} ${FOOT} ${KBD}
      .cmd-chips { display: flex; flex-wrap: wrap; gap: .4rem; padding: .75rem 1rem 0; }
      .cmd-pill { position: relative; display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .95rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; font-size: .875rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
      .cmd-pill:hover { border-color: var(--al-accent); } .cmd-pill:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .cmd-pill:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .cmd-gh { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-inline-end: .6rem; } .cmd-gh > h3 { margin: .6rem .6rem .3rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    `,
    motion: RISE,
  },
  {
    id: 'command-workspace-switcher', name: 'Workspace switcher',
    blurb: 'A switcher palette: a filter field, three workspaces with square avatars and member counts (the current one ticked), a person list for quick account switching and a Create workspace action.',
    tags: ['palette', 'workspace', 'switcher', 'accounts'],
    build: (c) => h('div.al-card', {}, field(c, 'Find a workspace or person…'),
      h('div.cmd-list', {},
        h('section.cmd-group', {}, h('h3', {}, 'Workspaces'), h('ul.cmd-rows', {}, [['Northwind Studio', '12 members', true], ['Acme Labs', '48 members'], ['Personal', 'Just you']].map(([t, m, cur], i) =>
          h('li', {}, h('a.cmd-item', { href: `/w/${slug(t)}`, 'aria-current': cur ? 'true' : undefined }, h('span.cmd-sq', { 'aria-hidden': 'true' }, t[0]), h('span.cmd-t', {}, t), h('span.cmd-meta', {}, m), cur ? icon('check', { size: 18 }) : null))))),
        h('section.cmd-group', {}, h('h3', {}, 'People'), h('ul.cmd-rows', {}, [[1, 'Sofia Rossi'], [2, 'Daniel Kimani']].map(([i, n]) => h('li', {}, h('a.cmd-item', { href: `/u/${slug(n)}` }, avatar(i), h('span.cmd-t', {}, n)))))),
        h('section.cmd-group', {}, h('ul.cmd-rows', {}, row('plus', 'Create workspace')))),
      foot([['↵'], 'to switch'], [['Esc'], 'to close'])),
    css: `
      ${BOX()} ${FIELD} ${LIST} ${GROUP} ${META} ${FOOT} ${KBD}
      .cmd-sq { display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; }
    `,
    motion: RISE,
  },
  {
    id: 'command-dialog', name: 'Search button and dialog',
    blurb: 'The usual header pattern: a search-looking button with the command-key hint opens the palette in a native popover dialog with grouped results. Esc and a click outside close it.',
    tags: ['palette', 'dialog', 'popover', 'trigger'],
    build: (c) => h('div', {},
      h('button.cmd-trigger', { type: 'button', popovertarget: c.id('dialog') }, icon('search', { size: 18 }), h('span', {}, 'Search anything'), h('span.cmd-keys', {}, kbd('⌘', 'K'))),
      h('div.al-pop.al-pop--top.cmd-box', { id: c.id('dialog'), popover: 'auto', role: 'dialog', 'aria-label': 'Command palette' },
        field(c, 'Type a command or search…'),
        h('div.cmd-list', {}, group('Pages', row('house', 'Dashboard', { cur: true }), row('credit-card', 'Billing'), row('users', 'Team')), group('Actions', row('plus', 'Create new project', { keys: ['⌘', 'N'] }), row('moon', 'Switch theme', { keys: ['⌘', 'T'] }))),
        foot(...NAVFOOT))),
    css: `
      display: grid; place-items: center; background: transparent;
      .cmd-trigger { display: flex; align-items: center; gap: .6rem; width: min(100%, 22rem); min-height: 2.75rem; padding: 0 .75rem 0 .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-muted); font: inherit; text-align: start; cursor: pointer; transition: border-color .15s ease; }
      .cmd-trigger:hover { border-color: var(--al-accent); } .cmd-trigger:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; } .cmd-trigger > span:first-of-type { flex: 1; }
      .cmd-box { width: min(36rem, calc(100vw - 2rem)); }
      ${FIELD} ${LIST} ${GROUP} ${KEYS} ${FOOT} ${KBD}
    `,
  },
];
