// Sidebars: app navigation, collapsible groups, an icon rail with tooltips, a workspace switcher, docs navigation, settings navigation that
// becomes tabs on a phone, mail folders, a two level rail and panel, and a details panel. Native HTML and CSS only.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const LINK = `.side-link { display: flex; align-items: center; gap: .7rem; min-height: 2.5rem; padding: 0 .7rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-weight: 600; text-decoration: none; transition: background-color .15s ease, color .15s ease; } .side-link:hover { background: var(--al-surface-2); color: var(--al-fg); } .side-link[aria-current='page'] { background: var(--al-accent-soft); color: var(--al-accent-ink); } .side-link:focus-visible { ${FOCUS} }`;
const GRP = '.side-grp { margin: 0 0 .35rem; padding-inline: .7rem; color: var(--al-muted); font-size: .6875rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }';
const LIST = '.side-list { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }';
const USER = '.side-user { display: flex; align-items: center; gap: .7rem; padding-top: .85rem; border-top: var(--al-hair) solid var(--al-border); } .side-user > span { display: grid; flex: 1; min-width: 0; } .side-user small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }';
const link = (base) => ([ic, t, cur, n]) => h('li', {}, h('a.side-link', { href: `${base}/${slug(t)}`, 'aria-current': cur ? 'page' : undefined }, icon(ic, { size: 18 }), t, n ? h('span.al-badge.al-badge--accent', {}, n) : null));

export default [
  {
    id: 'sidebars-nav-basic', name: 'App navigation sidebar',
    blurb: 'The classic app sidebar: a brand row, a main group with a count badge, a labelled workspace group, and a user card pinned to the bottom. The current page is tinted and marked with aria-current.',
    tags: ['sidebar', 'navigation', 'brand', 'user'],
    build: () => h('aside.al-card', { 'aria-label': 'Sidebar' },
      h('a.side-brand', { href: '/' }, h('span.al-ico.al-ico--solid', {}, icon('layers', { size: 18 })), h('b', {}, 'Northwind')),
      h('nav.side-nav', { 'aria-label': 'Main' },
        h('ul.side-list', {}, [['layout-dashboard', 'Overview', true], ['inbox', 'Inbox', false, '12'], ['folder-kanban', 'Projects'], ['calendar-days', 'Calendar'], ['chart-line', 'Reports']].map(link(''))),
        h('div', {}, h('p.side-grp', {}, 'Workspace'), h('ul.side-list', {}, [['users', 'Team'], ['credit-card', 'Billing'], ['settings', 'Settings']].map(link(''))))),
      h('div.side-user', {}, avatar(2), h('span', {}, h('b', {}, 'Amina Njoroge'), h('small', {}, 'amina@northwind.co')))),
    css: `
      display: flex; flex-direction: column; gap: 1.1rem; width: min(100%, 17rem); min-height: 28rem; padding: 1rem; ${LINK} ${GRP} ${LIST} ${USER}
      .side-brand { display: flex; align-items: center; gap: .65rem; padding-inline: .3rem; color: var(--al-fg); font-family: var(--al-font-display); font-size: 1.125rem; text-decoration: none; } .side-brand:focus-visible { ${FOCUS} }
      .side-nav { display: grid; flex: 1; align-content: start; gap: 1.1rem; } .side-link .al-badge { margin-inline-start: auto; }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-collapsible', name: 'Collapsible group sidebar',
    blurb: 'A sidebar with expandable groups for projects, team and settings. Each group is a native details element, only one stays open at a time, and the chevron turns as it opens. Sub links keep a thin guide line.',
    tags: ['sidebar', 'collapsible', 'details', 'groups'],
    build: () => h('aside.al-card', { 'aria-label': 'Sidebar' },
      h('nav.side-nav', { 'aria-label': 'Main' },
        h('a.side-link', { href: '/overview' }, icon('layout-dashboard', { size: 18 }), 'Overview'),
        [['folder-kanban', 'Projects', ['Website redesign', 'Mobile app', 'Brand refresh']], ['users', 'Team', ['Members', 'Roles', 'Invitations']], ['settings', 'Settings', ['General', 'Security', 'Integrations']]].map(([ic, name, subs], i) =>
          h('details.side-group', { name: 'side-groups', open: i === 0 },
            h('summary.side-sum', {}, icon(ic, { size: 18 }), name, icon('chevron-down', { size: 16 })),
            h('ul.side-sub', {}, subs.map((t, j) => h('li', {}, h('a.side-sublink', { href: `/${slug(name)}/${slug(t)}`, 'aria-current': i === 0 && j === 0 ? 'page' : undefined }, t))))))) ),
    css: `
      width: min(100%, 17rem); min-height: 22rem; padding: 1rem; ${LINK}
      .side-nav { display: grid; align-content: start; gap: .15rem; }
      .side-sum { display: flex; align-items: center; gap: .7rem; min-height: 2.5rem; padding: 0 .7rem; border-radius: var(--al-radius-sm); color: var(--al-fg); font-weight: 600; list-style: none; cursor: pointer; transition: background-color .15s ease; } .side-sum::-webkit-details-marker { display: none; } .side-sum:hover { background: var(--al-surface-2); } .side-sum:focus-visible { ${FOCUS} }
      .side-sum > .al-icon:last-child { margin-inline-start: auto; color: var(--al-muted); transition: rotate .2s ease; } .side-group[open] > .side-sum > .al-icon:last-child { rotate: 180deg; }
      .side-sub { display: grid; margin: .1rem 0 .4rem 1.55rem; padding: 0; border-inline-start: var(--al-hair) solid var(--al-border-strong); list-style: none; }
      .side-sublink { display: block; margin-inline-start: -1px; padding: .45rem .8rem; border-inline-start: 2px solid transparent; color: var(--al-muted); text-decoration: none; transition: color .15s ease, border-color .15s ease; } .side-sublink:hover { color: var(--al-fg); } .side-sublink[aria-current='page'] { border-inline-start-color: var(--al-accent); color: var(--al-accent-ink); font-weight: 600; } .side-sublink:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-icon-rail', name: 'Icon rail with tooltips',
    blurb: 'A narrow rail of icon links with a logo on top and settings and an avatar at the bottom. Each link has an accessible name, and a tooltip appears on hover and keyboard focus. The current page is filled.',
    tags: ['rail', 'icons', 'tooltip', 'compact'],
    build: () => h('nav.al-card', { 'aria-label': 'Primary' },
      h('a.side-logo', { href: '/', 'aria-label': 'Home' }, icon('layers', { size: 22 })),
      h('ul.side-list', {}, [['house', 'Home', true], ['search', 'Search'], ['folder', 'Files'], ['message-square', 'Chat'], ['calendar-days', 'Calendar']].map(([ic, t, cur]) =>
        h('li', {}, h('a.side-i', { href: `/${slug(t)}`, 'aria-current': cur ? 'page' : undefined, 'aria-label': t, 'data-tip': t }, icon(ic, { size: 22 }))))),
      h('div.side-bottom', {}, h('a.side-i', { href: '/settings', 'aria-label': 'Settings', 'data-tip': 'Settings' }, icon('settings', { size: 22 })), avatar(3))),
    css: `
      display: flex; flex-direction: column; align-items: center; gap: 1rem; width: 4.75rem; min-height: 26rem; padding: .85rem 0; ${LIST}
      .side-logo { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); } .side-logo:focus-visible { ${FOCUS} }
      .side-list { gap: .35rem; flex: 1; align-content: start; } .side-bottom { display: grid; justify-items: center; gap: .6rem; }
      .side-i { position: relative; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); color: var(--al-muted); transition: background-color .15s ease, color .15s ease; } .side-i:hover { background: var(--al-surface-2); color: var(--al-fg); } .side-i[aria-current='page'] { background: var(--al-accent-soft); color: var(--al-accent-ink); } .side-i:focus-visible { ${FOCUS} }
      .side-i::after { content: attr(data-tip); position: absolute; inset-inline-start: calc(100% + .6rem); z-index: 3; padding: .3rem .6rem; border-radius: var(--al-radius-sm); background: var(--al-fg); color: var(--al-bg); font-size: .8125rem; font-weight: 600; white-space: nowrap; opacity: 0; visibility: hidden; transform: translateX(-.25rem); transition: opacity .15s ease, transform .15s ease, visibility .15s; pointer-events: none; }
      .side-i:hover::after, .side-i:focus-visible::after { opacity: 1; visibility: visible; transform: none; }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-workspace', name: 'Sidebar with workspace switcher',
    blurb: 'A product sidebar with a workspace menu at the top (a native dropdown listing other workspaces), a search field with a shortcut hint, four links and a storage upgrade card at the bottom.',
    tags: ['sidebar', 'workspace', 'switcher', 'upgrade'],
    build: (c) => h('aside.al-card', { 'aria-label': 'Sidebar' },
      h('details.al-dd.side-ws', {},
        h('summary.side-switch', {}, h('span.al-ico.al-ico--solid', {}, icon('layers', { size: 18 })), h('span', {}, h('b', {}, 'Northwind'), h('small', {}, 'Pro plan')), icon('chevrons-up-down', { size: 16 })),
        h('div.al-dd__panel', {},
          h('a.al-dd__item', { href: '/w/northwind', 'aria-current': 'true' }, icon('check', { size: 16 }), h('b', {}, 'Northwind')),
          h('a.al-dd__item', { href: '/w/studio-nine' }, h('b', {}, 'Studio Nine')),
          h('a.al-dd__item', { href: '/w/new' }, icon('plus', { size: 16 }), h('b', {}, 'Create workspace')))),
      h('div.side-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search', autocomplete: 'off' }), h('kbd', {}, '⌘K')),
      h('nav.side-nav', { 'aria-label': 'Main' }, h('ul.side-list', {}, [['layout-dashboard', 'Overview', true], ['folder-kanban', 'Projects'], ['users', 'Team'], ['settings', 'Settings']].map(link('')))),
      h('div.side-up', {}, h('b', {}, 'Storage'), h('p', {}, '7.4 GB of 10 GB used'), h('span.side-meter', { role: 'img', 'aria-label': '74 percent used' }, h('i')), h('a.al-btn.al-btn--secondary.al-btn--sm', { href: '/billing' }, 'Upgrade'))),
    css: `
      display: flex; flex-direction: column; gap: 1rem; width: min(100%, 17rem); min-height: 29rem; padding: 1rem; ${LINK} ${LIST}
      .side-ws { position: relative; } .al-dd__panel { inset-inline-start: 0; min-width: 14rem; }
      .side-switch { display: flex; align-items: center; gap: .7rem; min-height: 3rem; padding: .25rem .5rem; border-radius: var(--al-radius-sm); list-style: none; cursor: pointer; } .side-switch::-webkit-details-marker { display: none; } .side-switch:hover { background: var(--al-surface-2); } .side-switch:focus-visible { ${FOCUS} } .side-switch > span:nth-child(2) { display: grid; flex: 1; } .side-switch small { color: var(--al-muted); } .side-switch > .al-icon { color: var(--al-muted); }
      .side-search { position: relative; display: flex; align-items: center; } .side-search .al-icon { position: absolute; inset-inline-start: .75rem; color: var(--al-muted); pointer-events: none; }
      .side-search input { width: 100%; min-height: 2.5rem; padding: 0 3.25rem 0 2.35rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; font-size: .9375rem; } .side-search input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); } .side-search input::placeholder { color: var(--al-muted); }
      .side-search kbd { position: absolute; inset-inline-end: .6rem; padding: .05rem .4rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: .3rem; background: var(--al-surface-2); color: var(--al-muted); font: 600 .6875rem / 1.5 var(--al-font-mono); }
      .side-nav { flex: 1; }
      .side-up { display: grid; gap: .45rem; justify-items: start; padding: .9rem; border-radius: var(--al-radius); background: var(--al-surface-2); } .side-up p { margin: 0; color: var(--al-muted); font-size: .8125rem; }
      .side-meter { display: block; width: 100%; height: .4rem; overflow: hidden; border-radius: 999px; background: var(--al-border-strong); } .side-meter i { display: block; width: 74%; height: 100%; border-radius: inherit; background: var(--al-accent); }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-docs', name: 'Documentation navigation',
    blurb: 'A docs sidebar: a version picker, three titled sections and a thin guide line down the left of each link list. The current page gets an accent bar and bolder text. Reads well on a narrow screen.',
    tags: ['docs', 'navigation', 'sections', 'version'],
    build: (c) => h('nav.al-card', { 'aria-label': 'Documentation' },
      h('div.side-ver', {}, h('label.al-sr', { for: c.id('ver') }, 'Version'), h('select', { id: c.id('ver'), name: 'version' }, ['v2.4 (latest)', 'v2.3', 'v1.9'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t)))),
      [['Getting started', ['Introduction', 'Installation', 'Quick start']], ['Components', ['Buttons', 'Forms', 'Tables', 'Modals']], ['Guides', ['Theming', 'Accessibility']]].map(([title, items]) =>
        h('section', {}, h('h3.side-sec', {}, title), h('ul.side-docs', {}, items.map((t) => h('li', {}, h('a.side-doc', { href: `/docs/${slug(t)}`, 'aria-current': t === 'Quick start' ? 'page' : undefined }, t))))))),
    css: `
      display: grid; align-content: start; gap: 1.1rem; width: min(100%, 17rem); min-height: 26rem; padding: 1rem;
      .side-ver select { width: 100%; min-height: 2.5rem; padding: 0 .75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; font-weight: 600; cursor: pointer; } .side-ver select:focus-visible { ${FOCUS} }
      .side-sec { margin: 0 0 .4rem; color: var(--al-fg); font-size: .8125rem; font-weight: 700; letter-spacing: .02em; }
      .side-docs { display: grid; margin: 0; padding: 0; border-inline-start: var(--al-hair) solid var(--al-border-strong); list-style: none; }
      .side-doc { display: block; margin-inline-start: -1px; padding: .4rem .85rem; border-inline-start: 2px solid transparent; color: var(--al-muted); font-size: .9375rem; text-decoration: none; transition: color .15s ease, border-color .15s ease; } .side-doc:hover { color: var(--al-fg); border-inline-start-color: var(--al-border-strong); } .side-doc[aria-current='page'] { border-inline-start-color: var(--al-accent); color: var(--al-accent-ink); font-weight: 600; } .side-doc:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-settings', name: 'Settings navigation that turns into tabs',
    blurb: 'Settings navigation with an icon, a title and a one-line description per section. On a phone it becomes a row of scrolling tabs above the page; from tablet width it is a vertical list beside the content.',
    tags: ['settings', 'responsive', 'tabs', 'navigation'],
    build: () => h('div.al-card', {},
      h('nav.side-nav', { 'aria-label': 'Settings' },
        h('ul.side-list', {}, [['user', 'Profile', 'Name, photo and bio', true], ['shield-check', 'Security', 'Password and sign-in'], ['bell', 'Notifications', 'Email and push alerts'], ['credit-card', 'Billing', 'Plan and invoices'], ['plug', 'Integrations', 'Connected apps']].map(([ic, t, d, cur]) =>
          h('li', {}, h('a.side-link', { href: `/settings/${slug(t)}`, 'aria-current': cur ? 'page' : undefined }, icon(ic, { size: 18 }), h('span.side-t', {}, h('b', {}, t), h('small', {}, d))))))),
      h('div.side-content', {}, h('h3.al-h4', {}, 'Profile'), h('p.al-muted', {}, 'This is how you appear to the rest of your team.'), h('span.side-skel', { 'aria-hidden': 'true' }), h('span.side-skel', { 'aria-hidden': 'true' }), h('span.side-skel.side-skel--short', { 'aria-hidden': 'true' }))),
    css: `
      display: grid; width: min(100%, 44rem); padding: 0; overflow: hidden; ${LIST}
      .side-nav { padding: .5rem; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); scrollbar-width: thin; } .side-list { display: flex; gap: .25rem; }
      .side-link { display: flex; flex: none; align-items: center; gap: .6rem; min-height: 2.5rem; padding: 0 .85rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-weight: 600; text-decoration: none; white-space: nowrap; transition: background-color .15s ease, color .15s ease; } .side-link:hover { color: var(--al-fg); } .side-link[aria-current='page'] { background: var(--al-surface); color: var(--al-accent-ink); box-shadow: var(--al-shadow-sm); } .side-link:focus-visible { ${FOCUS} }
      .side-t { display: grid; } .side-t small { display: none; color: var(--al-muted); font-weight: 400; }
      .side-content { display: grid; align-content: start; gap: .85rem; padding: 1.5rem; } .side-content > * { margin: 0; } .side-skel { display: block; height: 2.75rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); } .side-skel--short { width: 60%; }
      @media (min-width: 40em) {
        & { grid-template-columns: 15rem minmax(0, 1fr); }
        .side-nav { padding: 1rem .75rem; overflow: visible; border-bottom: 0; border-inline-end: var(--al-hair) solid var(--al-border); } .side-list { display: grid; gap: .1rem; }
        .side-link { align-items: flex-start; min-height: 3.25rem; padding: .5rem .7rem; white-space: normal; } .side-link .al-icon { margin-top: .15rem; } .side-t small { display: block; }
      }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-mail-folders', name: 'Mail folders sidebar',
    blurb: 'An email sidebar: a full-width Compose button, five folders with unread counts, coloured labels and a storage line at the bottom. Counts are tabular so they line up, and the open folder is tinted.',
    tags: ['mail', 'folders', 'labels', 'counts'],
    build: () => h('aside.al-card', { 'aria-label': 'Mail' },
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'button' }, icon('pen-line', { size: 16 }), 'Compose'),
      h('nav.side-nav', { 'aria-label': 'Folders' },
        h('ul.side-list', {}, [['inbox', 'Inbox', true, '24'], ['star', 'Starred'], ['send', 'Sent'], ['file', 'Drafts', false, '3'], ['trash-2', 'Trash']].map(link('/mail'))),
        h('div', {}, h('p.side-grp', {}, 'Labels'), h('ul.side-list', {}, ['Work', 'Personal', 'Travel'].map((t) => h('li', {}, h('a.side-link', { href: `/mail/label/${slug(t)}` }, h('span.side-dot', { 'aria-hidden': 'true' }), t)))))),
      h('p.side-note', {}, '11.2 GB of 15 GB used')),
    css: `
      display: flex; flex-direction: column; gap: 1.1rem; width: min(100%, 16.5rem); min-height: 27rem; padding: 1rem; ${LINK} ${GRP} ${LIST}
      .side-nav { display: grid; flex: 1; align-content: start; gap: 1rem; } .side-link .al-badge { margin-inline-start: auto; font-variant-numeric: tabular-nums; }
      .side-dot { flex: none; width: .7rem; height: .7rem; margin-inline: .2rem; border-radius: 50%; background: var(--dot); } li:nth-child(1) > .side-link { --dot: var(--al-accent); } li:nth-child(2) > .side-link { --dot: var(--al-success); } li:nth-child(3) > .side-link { --dot: var(--al-warning); }
      .side-note { margin: 0; padding-top: .85rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .8125rem; }
    `,
    motion: RISE,
  },
  {
    id: 'sidebars-two-level', name: 'Rail and panel sidebar',
    blurb: 'A two level sidebar: a slim rail of spaces (home, projects, people) next to a panel that lists the pages of the chosen space. Picking a rail icon swaps the panel, with radios and :has() only.',
    tags: ['sidebar', 'two-level', 'rail', 'panel'],
    build: (c) => h('div.al-card', {},
      h('div.side-rail', { role: 'radiogroup', 'aria-label': 'Spaces' }, [['house', 'Home'], ['folder-kanban', 'Projects'], ['users', 'People']].map(([ic, t], i) =>
        h('label.side-t', {}, h('input.al-sr', { type: 'radio', name: c.id('space'), value: slug(t), 'aria-label': t, checked: i === 1 }), h('span', {}, icon(ic, { size: 20 }))))),
      h('div.side-panels', {}, [['Home', ['Overview', 'My tasks', 'Inbox', 'Drafts']], ['Projects', ['Website redesign', 'Mobile app', 'Brand refresh', 'Q4 planning']], ['People', ['Amina Njoroge', 'Daniel Kimani', 'Leila Hassan', 'Omar Diallo']]].map(([t, items]) =>
        h('nav.side-panel', { 'aria-label': t }, h('h3.side-title', {}, t), h('ul.side-list', {}, items.map((x, j) => h('li', {}, h('a.side-link', { href: `/${slug(t)}/${slug(x)}`, 'aria-current': j === 0 ? 'page' : undefined }, x)))))))),
    css: `
      display: grid; grid-template-columns: auto minmax(0, 1fr); width: min(100%, 22rem); min-height: 22rem; padding: 0; overflow: hidden; ${LINK} ${LIST}
      .side-rail { display: flex; flex-direction: column; align-items: center; gap: .35rem; padding: .75rem .5rem; border-inline-end: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); }
      .side-t { position: relative; display: grid; cursor: pointer; } .side-t > span { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); color: var(--al-muted); transition: background-color .15s ease, color .15s ease; } .side-t:hover > span { color: var(--al-fg); } .side-t input:checked + span { background: var(--al-surface); color: var(--al-accent-ink); box-shadow: var(--al-shadow-sm); } .side-t input:focus-visible + span { ${FOCUS} }
      .side-panels { padding: 1rem .75rem; } .side-panel { display: none; } .side-title { margin: 0 0 .6rem; padding-inline: .7rem; font-family: var(--al-font-display); font-size: 1.0625rem; }
      &:has(.side-t:nth-of-type(1) input:checked) .side-panel:nth-of-type(1), &:has(.side-t:nth-of-type(2) input:checked) .side-panel:nth-of-type(2), &:has(.side-t:nth-of-type(3) input:checked) .side-panel:nth-of-type(3) { display: block; }
    `,
  },
  {
    id: 'sidebars-details', name: 'Details side panel',
    blurb: 'A right-hand details panel for a task or record: a header with a close button, a property list (status, assignee, due date, priority, labels) and a short activity log. Labels and values wrap, never clip.',
    tags: ['details', 'inspector', 'properties', 'activity'],
    build: () => h('aside.al-card', { 'aria-label': 'Task details' },
      h('header.side-head', {}, h('h3.al-h4', {}, 'Task details'), h('button.side-x', { type: 'button', 'aria-label': 'Close details' }, icon('x', { size: 18 }))),
      h('dl.side-props', {},
        h('div', {}, h('dt', {}, 'Status'), h('dd', {}, h('span.al-badge.al-badge--accent', {}, 'In progress'))),
        h('div', {}, h('dt', {}, 'Assignee'), h('dd', {}, avatar(4), 'Daniel Kimani')),
        h('div', {}, h('dt', {}, 'Due date'), h('dd', {}, icon('calendar-days', { size: 16 }), 'Nov 28, 2026')),
        h('div', {}, h('dt', {}, 'Priority'), h('dd', {}, h('span.al-badge.al-badge--warning', {}, 'High'))),
        h('div', {}, h('dt', {}, 'Labels'), h('dd', {}, h('span.al-badge', {}, 'Design'), h('span.al-badge', {}, 'Launch')))),
      h('section.side-act', {}, h('h4.side-grp', {}, 'Activity'),
        h('ul.side-log', {}, [['Amina moved this to In progress', '2h ago'], ['Daniel was assigned', '5h ago'], ['Task created', 'Yesterday']].map(([t, when]) => h('li', {}, h('span', {}, t), h('time', {}, when)))))),
    css: `
      display: grid; align-content: start; gap: 1.1rem; width: min(100%, 20rem); min-height: 26rem; padding: 1.1rem; ${GRP}
      .side-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; } h3 { margin: 0; }
      .side-x { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .side-x:hover { background: var(--al-surface-2); color: var(--al-fg); } .side-x:focus-visible { ${FOCUS} }
      .side-props { display: grid; margin: 0; } .side-props > div { display: grid; grid-template-columns: 6rem minmax(0, 1fr); align-items: center; gap: .75rem; min-height: 2.75rem; border-top: var(--al-hair) solid var(--al-border); } .side-props dt { color: var(--al-muted); font-size: .875rem; } .side-props dd { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; margin: 0; min-width: 0; color: var(--al-fg); font-weight: 600; }
      .side-act { display: grid; gap: .25rem; } .side-grp { padding-inline: 0; }
      .side-log { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } .side-log li { display: grid; gap: .1rem; padding-inline-start: .85rem; border-inline-start: 2px solid var(--al-border-strong); font-size: .875rem; } .side-log time { color: var(--al-muted); font-size: .75rem; }
    `,
    motion: RISE,
  },
];
