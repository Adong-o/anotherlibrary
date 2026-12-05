// UI elements that do not fit a bigger family: breadcrumbs, dividers, loaders, joined button groups, speed dial, bottom navigation,
// tag input, keyboard cheat sheet, scroll area, status dots, flip card and a resizable split. Native HTML and CSS only.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const kbd = (...k) => k.map((x) => h('kbd', {}, x));
const KBD = 'kbd { display: inline-grid; place-items: center; min-width: 1.5rem; padding: .1rem .4rem; border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: 2px; border-radius: .35rem; background: var(--al-surface-2); color: var(--al-fg); font: 600 .75rem / 1.4 var(--al-font-mono); }';

const SHORTCUTS = { General: [['Command palette', ['⌘', 'K']], ['Search', ['/']], ['Keyboard shortcuts', ['?']]], Editing: [['Bold', ['⌘', 'B']], ['Italic', ['⌘', 'I']], ['Insert link', ['⌘', 'K']], ['Undo', ['⌘', 'Z']]], Navigation: [['Go to inbox', ['G', 'I']], ['Go to projects', ['G', 'P']], ['Next item', ['J']], ['Previous item', ['K']]] };
const NAVI = [['house', 'Home', true], ['search', 'Explore'], ['plus', 'Create'], ['bell', 'Alerts', false, 3], ['user', 'Profile']];
const TAGS = ['Design systems', 'Accessibility', 'CSS', 'Forms'];
const PEOPLE = [[1, 'Sofia Rossi', 'Online', 'ok'], [2, 'Daniel Kimani', 'Away', 'warn'], [3, 'Leila Hassan', 'In a meeting', 'bad'], [4, 'Omar Diallo', 'Offline', 'off']];
const NOTES = ['Faster page loads', 'Dark mode for tables', 'New export formats', 'Keyboard shortcuts', 'Improved search', 'Team roles', 'Audit log', 'Single sign-on', 'Webhooks', 'Mobile layouts', 'Bulk actions', 'Saved views'];

export default [
  {
    id: 'elements-breadcrumb-chevron', name: 'Breadcrumb with chevrons',
    blurb: 'A classic breadcrumb trail: a home icon, links separated by chevrons and the current page in bold with aria-current. Wraps onto two lines on a narrow screen instead of overflowing.',
    tags: ['breadcrumb', 'navigation', 'chevron', 'trail'],
    build: () => h('nav', { 'aria-label': 'Breadcrumb' }, h('ol.el-crumbs', {},
      h('li', {}, h('a.el-home', { href: '/' }, icon('house', { size: 18 }), h('span.al-sr', {}, 'Home'))),
      ...[['Shop', '/shop'], ['Women', '/shop/women'], ['Dresses', '/shop/women/dresses']].map(([t, href]) => h('li', {}, icon('chevron-right', { size: 16 }), h('a', { href }, t))),
      h('li', {}, icon('chevron-right', { size: 16 }), h('span', { 'aria-current': 'page' }, 'Linen midi dress')))),
    css: `
      width: min(100%, 36rem);
      .el-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: .15rem .4rem; margin: 0; padding: 0; list-style: none; font-size: .9375rem; }
      .el-crumbs li { display: inline-flex; align-items: center; gap: .4rem; min-width: 0; } .el-crumbs li > .al-icon { color: var(--al-muted); }
      .el-crumbs a { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .15rem; color: var(--al-muted); text-decoration: none; border-radius: var(--al-radius-sm); transition: color .15s ease; } .el-crumbs a:hover { color: var(--al-fg); text-decoration: underline; text-underline-offset: .2em; } .el-crumbs a:focus-visible { ${FOCUS} }
      .el-crumbs [aria-current='page'] { overflow-wrap: anywhere; color: var(--al-fg); font-weight: 600; } .el-home { color: var(--al-fg); }
    `,
    motion: RISE,
  },
  {
    id: 'elements-breadcrumb-collapsed', name: 'Collapsed breadcrumb',
    blurb: 'A breadcrumb for deep paths: Home, an ellipsis button that opens the hidden levels in a small menu, the parent and the current page. Uses a native details element, so it needs no script.',
    tags: ['breadcrumb', 'collapsed', 'menu', 'details'],
    build: () => h('nav', { 'aria-label': 'Breadcrumb' }, h('ol.el-crumbs', {},
      h('li', {}, h('a', { href: '/' }, 'Home')),
      h('li', {}, icon('chevron-right', { size: 16 }), h('details.al-dd', {}, h('summary.el-more', { 'aria-label': 'Show hidden levels' }, icon('ellipsis', { size: 18 })),
        h('div.al-dd__panel', {}, h('a.al-dd__item', { href: '/docs' }, h('b', {}, 'Docs')), h('a.al-dd__item', { href: '/docs/components' }, h('b', {}, 'Components')), h('a.al-dd__item', { href: '/docs/components/forms' }, h('b', {}, 'Forms'))))),
      h('li', {}, icon('chevron-right', { size: 16 }), h('a', { href: '/docs/components/forms/inputs' }, 'Inputs')),
      h('li', {}, icon('chevron-right', { size: 16 }), h('span', { 'aria-current': 'page' }, 'Text input')))),
    css: `
      position: relative; width: min(100%, 36rem); min-height: 12rem;
      .el-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: .15rem .4rem; margin: 0; padding: 0; list-style: none; font-size: .9375rem; }
      .el-crumbs li { display: inline-flex; align-items: center; gap: .4rem; min-width: 0; } .el-crumbs li > .al-icon { color: var(--al-muted); }
      .el-crumbs > li > a { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .15rem; color: var(--al-muted); text-decoration: none; border-radius: var(--al-radius-sm); } .el-crumbs > li > a:hover { color: var(--al-fg); text-decoration: underline; text-underline-offset: .2em; } .el-crumbs a:focus-visible { ${FOCUS} }
      .el-crumbs [aria-current='page'] { color: var(--al-fg); font-weight: 600; }
      .el-more { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); color: var(--al-muted); } .el-more:hover { background: var(--al-surface-2); color: var(--al-fg); } .el-more:focus-visible { ${FOCUS} }
      .al-dd { position: static; } .al-dd__panel { inset-inline-start: 0; min-width: 14rem; }
    `,
  },
  {
    id: 'elements-divider-set', name: 'Dividers',
    blurb: 'Six separators in one card: a hairline, a dashed rule, a rule with a centred or, a rule with a left label, a fading gradient line and vertical dividers between inline stats.',
    tags: ['divider', 'separator', 'rule', 'label'],
    build: () => h('div.al-card', {},
      h('section', {}, h('h3.el-lab', {}, 'Hairline'), h('hr.el-hr')),
      h('section', {}, h('h3.el-lab', {}, 'Dashed'), h('hr.el-hr.el-hr--dash')),
      h('section', {}, h('h3.el-lab', {}, 'With text'), h('div.el-rule', { role: 'separator' }, h('span', {}, 'or continue with'))),
      h('section', {}, h('h3.el-lab', {}, 'Left label'), h('div.el-rule.el-rule--start', { role: 'separator' }, h('span', {}, 'Today'))),
      h('section', {}, h('h3.el-lab', {}, 'Fade'), h('hr.el-hr.el-hr--fade')),
      h('section', {}, h('h3.el-lab', {}, 'Vertical'), h('div.el-inline', {}, h('span', {}, h('b', {}, '2.4k'), ' followers'), h('span.el-vr', { role: 'separator', 'aria-orientation': 'vertical' }), h('span', {}, h('b', {}, '318'), ' posts'), h('span.el-vr', { role: 'separator', 'aria-orientation': 'vertical' }), h('span', {}, h('b', {}, '12'), ' projects')))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 30rem); padding: 1.5rem;
      .el-lab { margin: 0 0 .6rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .el-hr { height: 0; margin: 0; border: 0; border-top: var(--al-hair) solid var(--al-border-strong); } .el-hr--dash { border-top-style: dashed; } .el-hr--fade { height: 1px; border: 0; background: linear-gradient(90deg, transparent, var(--al-border-strong), transparent); }
      .el-rule { display: flex; align-items: center; gap: 1rem; color: var(--al-muted); font-size: .875rem; } .el-rule::before, .el-rule::after { content: ''; flex: 1; border-top: var(--al-hair) solid var(--al-border-strong); } .el-rule--start::before { flex: 0 0 1.25rem; }
      .el-inline { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; } .el-inline b { color: var(--al-fg); } .el-inline > span:not(.el-vr) { color: var(--al-muted); } .el-vr { align-self: stretch; width: 0; min-height: 1.25rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }
    `,
    motion: RISE,
  },
  {
    id: 'elements-loaders', name: 'Loaders',
    blurb: 'Six loading indicators in a grid: ring, bouncing dots, equaliser bars, pulse, double ring and orbit. Pure CSS shapes that use the accent colour, each with a status role and a text label.',
    tags: ['loader', 'spinner', 'loading', 'animation'],
    build: () => h('div.al-card', {}, h('ul.el-grid', {}, [['ring', 'Ring', h('span.el-ring')], ['dots', 'Dots', h('span.el-dots', {}, h('i'), h('i'), h('i'))], ['bars', 'Bars', h('span.el-bars', {}, h('i'), h('i'), h('i'), h('i'))], ['pulse', 'Pulse', h('span.el-pulse')], ['dual', 'Double ring', h('span.el-dual')], ['orbit', 'Orbit', h('span.el-orbit', {}, h('i'))]].map(([k, label, shape]) =>
      h('li', {}, h('span.el-cell', { role: 'status' }, shape, h('span.al-sr', {}, `Loading, ${label}`)), h('span.el-cap', {}, label))))),
    css: `
      width: min(100%, 30rem); padding: 1.5rem;
      .el-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 32em) { .el-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .el-grid li { display: grid; justify-items: center; gap: .6rem; padding: 1.1rem .5rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); }
      .el-cell { display: grid; place-items: center; width: 3rem; height: 3rem; } .el-cap { color: var(--al-muted); font-size: .8125rem; font-weight: 600; }
      .el-ring { width: 2.25rem; height: 2.25rem; border: .25rem solid var(--al-border-strong); border-top-color: var(--al-accent); border-radius: 50%; }
      .el-dots { display: flex; gap: .3rem; } .el-dots i { width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-accent); }
      .el-bars { display: flex; align-items: center; gap: .22rem; height: 2.25rem; } .el-bars i { width: .3rem; height: 100%; border-radius: 999px; background: var(--al-accent); } .el-bars i:nth-child(2) { height: 65%; } .el-bars i:nth-child(3) { height: 85%; } .el-bars i:nth-child(4) { height: 50%; }
      .el-pulse { width: 1.6rem; height: 1.6rem; border-radius: 50%; background: var(--al-accent); }
      .el-dual { position: relative; width: 2.25rem; height: 2.25rem; border: .22rem solid transparent; border-top-color: var(--al-accent); border-bottom-color: var(--al-accent); border-radius: 50%; } .el-dual::after { content: ''; position: absolute; inset: .3rem; border: .22rem solid transparent; border-inline-color: var(--al-border-strong); border-radius: 50%; }
      .el-orbit { position: relative; width: 2.25rem; height: 2.25rem; border: .15rem solid var(--al-border); border-radius: 50%; } .el-orbit i { position: absolute; inset-block-start: -.35rem; inset-inline-start: calc(50% - .3rem); width: .6rem; height: .6rem; border-radius: 50%; background: var(--al-accent); }
    `,
    motion: `
      .el-ring { animation: spin .8s linear infinite; } .el-dual { animation: spin 1.2s linear infinite; } .el-orbit { animation: spin 1.4s linear infinite; } .el-pulse { animation: pulse 1.2s ease-in-out infinite; }
      .el-dots i { animation: pulse 1s ease-in-out infinite; } .el-dots i:nth-child(2) { animation-delay: .15s; } .el-dots i:nth-child(3) { animation-delay: .3s; }
      .el-bars i { transform-origin: center; animation: pulse 1s ease-in-out infinite; } .el-bars i:nth-child(2) { animation-delay: .12s; } .el-bars i:nth-child(3) { animation-delay: .24s; } .el-bars i:nth-child(4) { animation-delay: .36s; }
    `,
  },
  {
    id: 'elements-button-groups', name: 'Joined button groups',
    blurb: 'Three joined groups: a period switcher (day to year) as radios, an alignment toggle with icons, and a quantity control with minus, a number field and plus. Shared borders, rounded only at the ends.',
    tags: ['button-group', 'segmented', 'stepper', 'radio'],
    build: (c) => h('form.al-card', { action: '/view', method: 'get' },
      h('div.el-row', {}, h('p.el-lab', {}, 'Period'), h('div.el-grp', { role: 'radiogroup', 'aria-label': 'Period' }, ['Day', 'Week', 'Month', 'Year'].map((t, i) => h('label.el-j', {}, h('input.al-sr', { type: 'radio', name: c.id('period'), value: slug(t), checked: i === 2 }), h('span', {}, t))))),
      h('div.el-row', {}, h('p.el-lab', {}, 'Align'), h('div.el-grp', { role: 'radiogroup', 'aria-label': 'Text alignment' }, [['align-left', 'Left'], ['align-center', 'Center'], ['align-right', 'Right']].map(([ic, t], i) => h('label.el-j.el-j--icon', {}, h('input.al-sr', { type: 'radio', name: c.id('align'), value: slug(t), 'aria-label': `Align ${t.toLowerCase()}`, checked: i === 0 }), h('span', {}, icon(ic, { size: 18 })))))),
      h('div.el-row', {}, h('p.el-lab', {}, 'Quantity'), h('div.el-grp', { role: 'group', 'aria-label': 'Quantity' }, h('button.el-j.el-j--icon', { type: 'button', 'aria-label': 'Decrease' }, h('span', {}, icon('minus', { size: 18 }))), h('label.al-sr', { for: c.id('qty') }, 'Quantity'), h('input.el-num', { id: c.id('qty'), type: 'number', name: 'qty', min: 1, max: 99, value: '2', inputmode: 'numeric' }), h('button.el-j.el-j--icon', { type: 'button', 'aria-label': 'Increase' }, h('span', {}, icon('plus', { size: 18 })))))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 28rem); padding: 1.5rem;
      .el-row { display: grid; gap: .5rem; } .el-lab { margin: 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .el-grp { display: inline-flex; max-width: 100%; justify-self: start; }
      .el-j { position: relative; display: inline-flex; margin: 0; padding: 0; border: 0; background: none; font: inherit; cursor: pointer; } .el-j + .el-j, .el-j + .el-num, .el-num + .el-j { margin-inline-start: -1px; }
      .el-j > span { display: inline-flex; align-items: center; justify-content: center; gap: .4rem; min-width: 2.75rem; min-height: 2.75rem; padding-inline: 1rem; border: var(--al-border-w) solid var(--al-border-strong); background: var(--al-surface); color: var(--al-fg); font-size: .9375rem; font-weight: 600; transition: background-color .15s ease, color .15s ease, border-color .15s ease; }
      .el-j--icon > span { padding-inline: 0; } .el-j:hover > span { background: var(--al-surface-2); }
      .el-grp > :first-child > span { border-start-start-radius: var(--al-radius-sm); border-end-start-radius: var(--al-radius-sm); } .el-grp > .el-j:last-child > span { border-start-end-radius: var(--al-radius-sm); border-end-end-radius: var(--al-radius-sm); }
      .el-j:has(input:checked) { z-index: 1; } .el-j:has(input:checked) > span { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .el-j:has(input:focus-visible) > span, button.el-j:focus-visible > span { ${FOCUS} position: relative; z-index: 2; }
      .el-num { width: 4rem; min-height: 2.75rem; padding: 0; border: var(--al-border-w) solid var(--al-border-strong); border-inline-width: var(--al-border-w); border-radius: 0; background: var(--al-surface); color: var(--al-fg); font: inherit; font-weight: 600; text-align: center; font-variant-numeric: tabular-nums; } .el-num:focus-visible { ${FOCUS} position: relative; z-index: 2; }
    `,
    motion: RISE,
  },
  {
    id: 'elements-speed-dial', name: 'Speed dial button',
    blurb: 'A floating action button that opens a stack of three labelled actions (new document, upload image, new message) using a native details element. The plus turns into a cross while it is open.',
    tags: ['fab', 'speed-dial', 'actions', 'details'],
    build: () => h('div.al-card', {}, h('div.el-stage', {}, h('p.al-muted', {}, 'Your inbox is empty. Use the button to start something new.'),
      h('details.el-dial', { open: true }, h('summary.al-btn.al-btn--primary.al-btn--icon.el-fab', { 'aria-label': 'Quick actions' }, icon('plus', { size: 24 })),
        h('ul.el-acts', {}, [['file-plus', 'New document'], ['image-up', 'Upload image'], ['message-square-plus', 'New message']].map(([ic, t]) => h('li', {}, h('a.el-act', { href: `/new/${slug(t)}` }, h('span.el-pill', {}, t), h('span.al-ico.al-ico--round', {}, icon(ic, { size: 20 }))))))))),
    css: `
      width: min(100%, 26rem); padding: 0;
      .el-stage { position: relative; min-height: 19rem; padding: 1.5rem; } .el-stage > p { margin: 0; max-width: 16rem; }
      .el-dial { position: absolute; inset-block-end: 1.25rem; inset-inline-end: 1.25rem; }
      .el-fab { list-style: none; width: 3.5rem; height: 3.5rem; border-radius: 50%; box-shadow: var(--al-shadow); cursor: pointer; } .el-fab::-webkit-details-marker { display: none; } .el-fab .al-icon { transition: rotate .25s ease; } .el-dial[open] .el-fab .al-icon { rotate: 135deg; } .el-fab:focus-visible { ${FOCUS} }
      .el-acts { position: absolute; inset-block-end: calc(100% + .9rem); inset-inline-end: 0; display: grid; gap: .65rem; justify-items: end; margin: 0; padding: 0; list-style: none; }
      .el-act { display: inline-flex; align-items: center; gap: .6rem; color: var(--al-fg); text-decoration: none; } .el-act:focus-visible { ${FOCUS} border-radius: 999px; }
      .el-pill { padding: .4rem .8rem; border: var(--al-hair) solid var(--al-border); border-radius: 999px; background: var(--al-surface); box-shadow: var(--al-shadow-sm); font-size: .875rem; font-weight: 600; white-space: nowrap; } .el-act .al-ico { background: var(--al-surface); box-shadow: var(--al-shadow-sm); transition: background-color .15s ease, color .15s ease; } .el-act:hover .al-ico { background: var(--al-accent); color: var(--al-accent-fg); }
    `,
    motion: '.el-acts li { animation: rise .45s cubic-bezier(.2, .7, .2, 1) both; } .el-acts li:nth-child(2) { animation-delay: .06s; } .el-acts li:nth-child(1) { animation-delay: .12s; }',
  },
  {
    id: 'elements-bottom-nav', name: 'Bottom navigation',
    blurb: 'A five-item tab bar for mobile layouts: icon over label, the current tab marked with a soft pill behind its icon, a red count on alerts and equal-width targets that never overflow at 320 pixels.',
    tags: ['bottom-nav', 'tab-bar', 'mobile', 'badge'],
    build: () => h('nav.al-card', { 'aria-label': 'Primary' }, h('ul.el-tabs', {}, NAVI.map(([ic, t, cur, n]) => h('li', {}, h('a.el-tab', { href: `/${slug(t)}`, 'aria-current': cur ? 'page' : undefined }, h('span.el-ic', {}, icon(ic, { size: 22 }), n ? h('span.al-badge.al-badge--danger.el-n', {}, String(n)) : null), h('span', {}, t)))))),
    css: `
      width: min(100%, 26rem); padding: .4rem;
      .el-tabs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; }
      .el-tab { display: grid; justify-items: center; gap: .15rem; min-height: 3.5rem; padding: .4rem 0; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .75rem; font-weight: 600; text-decoration: none; transition: color .15s ease; } .el-tab:hover { color: var(--al-fg); } .el-tab:focus-visible { ${FOCUS} }
      .el-ic { position: relative; display: grid; place-items: center; width: 3.25rem; height: 1.9rem; border-radius: 999px; transition: background-color .2s ease, color .2s ease; } .el-tab[aria-current='page'] { color: var(--al-accent-ink); } .el-tab[aria-current='page'] .el-ic { background: var(--al-accent-soft); }
      .el-n { position: absolute; inset-block-start: -.15rem; inset-inline-end: .35rem; min-width: 1.1rem; height: 1.1rem; padding: 0 .3rem; font-size: .6875rem; line-height: 1.1rem; }
    `,
    motion: RISE,
  },
  {
    id: 'elements-tag-input', name: 'Tag input',
    blurb: 'A topics field: removable tag chips inside a field-shaped box with a text input at the end, a hint, suggested tags as links and a Save button. Selecting a chip removes it, with no script.',
    tags: ['tags', 'chips', 'input', 'form'],
    build: (c) => h('form.al-card', { action: '/topics', method: 'post' },
      h('div.al-field', {}, h('label.al-label', { for: c.id('tag') }, 'Topics'),
        h('div.el-box', {}, TAGS.flatMap((t, i) => [h('input.al-sr', { type: 'checkbox', id: c.id(`x${i}`), name: c.id(`x${i}`), 'aria-label': `Remove ${t}` }), h('label.el-tag', { for: c.id(`x${i}`), 'aria-hidden': 'true' }, t, icon('x', { size: 14 }))]), h('input.el-in', { id: c.id('tag'), type: 'text', name: 'tag', placeholder: 'Add a topic', autocomplete: 'off' })),
        h('p.al-help', {}, 'Press Enter to add a topic. Select a tag to remove it.')),
      h('p.el-sug', {}, h('span', {}, 'Suggested:'), ['Analytics', 'Mobile', 'Pricing'].map((t) => h('a.el-chip', { href: `/topics/add/${slug(t)}` }, icon('plus', { size: 14 }), t))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save topics')),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 28rem); padding: 1.5rem; justify-items: start; & > .al-field { justify-self: stretch; }
      .el-box { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; min-height: 2.75rem; padding: .4rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); transition: border-color .15s ease, box-shadow .15s ease; } .el-box:focus-within { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); }
      .el-tag { display: inline-flex; align-items: center; gap: .35rem; min-height: 2rem; padding-inline: .7rem .55rem; border-radius: 999px; background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .875rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease; } .el-tag:hover { background: var(--al-surface-2); } .el-box input:checked + .el-tag { display: none; } .el-box input:focus-visible + .el-tag { ${FOCUS} }
      .el-in { flex: 1 1 8rem; min-width: 0; min-height: 2rem; padding: 0 .4rem; border: 0; background: transparent; color: var(--al-fg); font: inherit; outline: none; } .el-in::placeholder { color: var(--al-muted); }
      .el-sug { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; margin: 0; color: var(--al-muted); font-size: .875rem; }
      .el-chip { display: inline-flex; align-items: center; gap: .3rem; min-height: 2.75rem; padding-inline: .8rem; border: var(--al-border-w) dashed var(--al-border-strong); border-radius: 999px; color: var(--al-fg); font-weight: 600; text-decoration: none; transition: border-color .15s ease, background-color .15s ease; } .el-chip:hover { border-color: var(--al-accent); background: var(--al-accent-soft); } .el-chip:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'elements-keyboard-cheatsheet', name: 'Keyboard shortcuts sheet',
    blurb: 'A shortcuts cheat sheet in a card: three groups (general, editing, navigation), each row with the action on the left and key caps on the right. One column on phones, two from tablet width.',
    tags: ['kbd', 'shortcuts', 'cheat-sheet', 'help'],
    build: () => h('div.al-card', {}, h('header.el-head', {}, h('h3.al-h3', {}, 'Keyboard shortcuts'), h('p.al-muted.al-small', {}, 'Press ? anywhere to open this list.')),
      h('div.el-cols', {}, Object.entries(SHORTCUTS).map(([group, rows]) => h('section', {}, h('h4.el-lab', {}, group), h('dl.el-keys', {}, rows.map(([t, k]) => h('div', {}, h('dt', {}, t), h('dd', {}, kbd(...k))))))))),
    css: `
      width: min(100%, 44rem); padding: clamp(1.25rem, 4vw, 2rem); ${KBD}
      .el-head { display: grid; gap: .25rem; margin-bottom: 1.25rem; } .el-head > * { margin: 0; }
      .el-cols { display: grid; gap: 1.5rem; } @media (min-width: 40em) { .el-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.5rem 2.5rem; } }
      .el-lab { margin: 0 0 .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .el-keys { display: grid; margin: 0; } .el-keys > div { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; border-top: var(--al-hair) solid var(--al-border); } .el-keys dt { min-width: 0; } .el-keys dd { display: inline-flex; gap: .25rem; margin: 0; }
    `,
    motion: RISE,
  },
  {
    id: 'elements-scroll-area', name: 'Scroll area',
    blurb: 'A fixed-height scrolling list with a slim themed scrollbar, a sticky heading and keyboard focus on the region itself, so people without a mouse can scroll it. Twelve release-note rows inside.',
    tags: ['scroll', 'list', 'sticky', 'scrollbar'],
    build: () => h('div.al-card', {}, h('div.el-scroll', { tabindex: '0', role: 'region', 'aria-label': 'Recent updates' },
      h('h3.el-sticky', {}, 'Recent updates'), h('ul.el-feed', {}, NOTES.map((t, i) => h('li', {}, h('span.el-d', { 'aria-hidden': 'true' }), h('span', {}, h('b', {}, t), h('small', {}, `v2.${12 - i} · ${i + 1} ${i === 0 ? 'day' : 'days'} ago`))))))),
    css: `
      width: min(100%, 24rem); padding: 0; overflow: hidden;
      .el-scroll { max-height: 19rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--al-border-strong) transparent; overscroll-behavior: contain; } .el-scroll:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .el-sticky { position: sticky; inset-block-start: 0; z-index: 1; margin: 0; padding: .9rem 1.25rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface); font-size: 1rem; }
      .el-feed { display: grid; margin: 0; padding: .5rem 1.25rem 1rem; list-style: none; } .el-feed li { display: flex; align-items: flex-start; gap: .85rem; padding-block: .7rem; border-bottom: var(--al-hair) solid var(--al-border); } .el-feed li:last-child { border-bottom: 0; }
      .el-d { flex: none; width: .55rem; height: .55rem; margin-top: .4rem; border-radius: 50%; background: var(--al-accent); } .el-feed li > span:last-child { display: grid; } .el-feed small { color: var(--al-muted); }
    `,
    motion: RISE,
  },
  {
    id: 'elements-status-dots', name: 'Presence and status dots',
    blurb: 'Presence indicators: four people with avatars and a coloured dot (online, away, in a meeting, offline) beside a text label, so colour is never the only signal. The online dot pulses gently.',
    tags: ['status', 'presence', 'avatar', 'dot'],
    build: () => h('div.al-card', {}, h('h3.al-h4', {}, 'Team'), h('ul.el-people', {}, PEOPLE.map(([i, name, status, tone]) => h('li', {}, h('span.el-av', {}, avatar(i), h('span', { class: `el-dot el-dot--${tone}`, 'aria-hidden': 'true' })), h('span.el-who', {}, h('b', {}, name), h('small', {}, status)))))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 22rem); padding: 1.25rem;
      h3 { margin: 0; } .el-people { display: grid; margin: 0; padding: 0; list-style: none; } .el-people li { display: flex; align-items: center; gap: .85rem; min-height: 3.5rem; border-top: var(--al-hair) solid var(--al-border); }
      .el-av { position: relative; display: inline-flex; flex: none; } .el-dot { position: absolute; inset-block-end: -.05rem; inset-inline-end: -.05rem; width: .8rem; height: .8rem; border: .15rem solid var(--al-surface); border-radius: 50%; background: var(--al-muted); }
      .el-dot--ok { background: var(--al-success); } .el-dot--warn { background: var(--al-warning); } .el-dot--bad { background: var(--al-danger); } .el-dot--off { background: var(--al-border-strong); }
      .el-who { display: grid; min-width: 0; } .el-who small { color: var(--al-muted); }
    `,
    motion: '.el-dot--ok { animation: pulse 2s ease-in-out infinite; }',
  },
  {
    id: 'elements-flip-card', name: 'Flip card',
    blurb: 'A photo card that turns over on hover or keyboard focus to reveal details on the back. The back link is focusable, so a keyboard user flips it by tabbing in. Pure CSS 3D transforms.',
    tags: ['flip', 'card', '3d', 'hover'],
    build: () => h('div', {}, h('div.el-turn', {},
      h('div.el-face.el-front', {}, photo({ theme: 'travel', n: 5, ratio: '4 / 5', cls: 'al-photo--fill al-photo--flat', sizes: '18rem' }), h('div.el-cap', {}, h('h3.al-h4', {}, 'Marrakesh'), h('p.al-small', {}, 'Hover or tab to turn over'))),
      h('div.el-face.el-back', {}, h('h3.al-h4', {}, 'Four days in the medina'), h('p.al-muted', {}, 'Riads, rooftop dinners and a day trip to the Atlas mountains. Flights from Nairobi from $430.'), h('a.al-btn.al-btn--primary.al-btn--sm', { href: '/trips/marrakesh' }, 'See the itinerary', icon('arrow-right', { size: 16 }))))),
    css: `
      perspective: 60rem; width: min(100%, 18rem);
      .el-turn { position: relative; aspect-ratio: 4 / 5; transform-style: preserve-3d; transition: transform .7s cubic-bezier(.2, .7, .2, 1); }
      &:hover .el-turn, &:focus-within .el-turn { transform: rotateY(180deg); }
      .el-face { position: absolute; inset: 0; overflow: hidden; border-radius: var(--al-radius); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
      .el-front { background: var(--al-surface-2); } .el-cap { position: absolute; inset: auto 0 0; z-index: 3; display: grid; gap: .15rem; padding: 3rem 1rem 1rem; background: linear-gradient(to top, color-mix(in oklab, var(--al-fg) 78%, transparent), transparent); color: var(--al-bg); } .el-cap > * { margin: 0; }
      .el-back { display: grid; align-content: center; justify-items: start; gap: .8rem; padding: 1.5rem; border: var(--al-border-w) solid var(--al-border); background: var(--al-surface); transform: rotateY(180deg); } .el-back > * { margin: 0; }
      @media (prefers-reduced-motion: reduce) { .el-turn { transition: none; } }
    `,
  },
  {
    id: 'elements-resizable-split', name: 'Resizable split panes',
    blurb: 'Two panes with a draggable divider made from the CSS resize property: drag the corner of the left pane to change the split. The panes stack on phones, and the sizes stay within safe limits.',
    tags: ['resizable', 'split', 'panes', 'layout'],
    build: () => h('div.al-card', {}, h('p.el-hint', {}, icon('move-horizontal', { size: 16 }), 'Drag the corner of the left pane to resize'),
      h('div.el-split', {}, h('div.el-pane', { tabindex: '0', role: 'region', 'aria-label': 'Folders' }, h('b', {}, 'Folders'), h('ul', {}, ['Inbox', 'Drafts', 'Sent', 'Archive', 'Trash'].map((t, i) => h('li', {}, h('a', { href: `/${slug(t)}`, 'aria-current': i === 0 ? 'true' : undefined }, t))))),
        h('div.el-main', { role: 'region', 'aria-label': 'Message' }, h('h3.al-h4', {}, 'Welcome aboard'), h('p.al-muted', {}, 'Resize the folder list to give the message more room, or less. On a phone the panes stack, so nothing is cut off.')))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 38rem); padding: 1rem;
      .el-hint { display: flex; align-items: center; gap: .5rem; margin: 0; color: var(--al-muted); font-size: .875rem; }
      .el-split { display: flex; flex-direction: column; min-height: 15rem; overflow: hidden; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); }
      .el-pane { flex: none; height: 8rem; min-height: 5rem; max-height: 14rem; padding: 1rem; overflow: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); resize: vertical; } .el-pane ul { display: grid; gap: .1rem; margin: .5rem 0 0; padding: 0; list-style: none; } .el-pane a { display: block; padding: .4rem .5rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; } .el-pane a:hover { background: var(--al-surface); } .el-pane a[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; }
      .el-pane:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; } .el-main { flex: 1; min-width: 0; padding: 1rem 1.25rem; } .el-main > * { margin: 0 0 .5rem; }
      @media (min-width: 40em) { .el-split { flex-direction: row; } .el-pane { width: 35%; height: auto; min-width: 8rem; max-width: 70%; max-height: none; border-bottom: 0; border-inline-end: var(--al-hair) solid var(--al-border); resize: horizontal; } }
    `,
    motion: RISE,
  },
];
