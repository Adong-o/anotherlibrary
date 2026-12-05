// Navigation: mega menu, app bar with search, announcement + centered brand, floating pill, two-tier, full-screen menu.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { brand, avatar } from '../engine/parts.mjs';

const href = (i) => `#${T.nav(i).toLowerCase()}`;
const links = (idx = [0, 1, 3, 5]) => idx.map((i) => h('li', {}, h('a', { href: href(i) }, T.nav(i))));
const menu = (cta = true) => h('details.nav-menu', {},
  h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'nav-i-open' }), icon('x', { class: 'nav-i-close' })),
  h('div.nav-sheet', {}, h('ul', {}, links()), cta ? h('a.al-btn.al-btn--primary.al-btn--block', { href: '#start' }, T.cta(0)) : null));
const BAR = '.nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 4.25rem; }';
const LINKS = '.nav-links { display: none; } .nav-links ul { display: flex; gap: .25rem; margin: 0; padding: 0; list-style: none; } .nav-links a, .nav-sheet li a { display: block; padding: .55rem .8rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 500; transition: color .15s ease, background-color .15s ease; } .nav-links a:hover, .nav-sheet li a:hover { color: var(--al-fg); background: var(--al-surface-2); }';
const MENU = '.nav-menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; list-style: none; cursor: pointer; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); } .nav-menu > summary::-webkit-details-marker { display: none; } .nav-menu > summary:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; } .nav-i-close { display: none; } .nav-menu[open] .nav-i-open { display: none; } .nav-menu[open] .nav-i-close { display: inline-block; } .nav-sheet { position: absolute; inset-inline: 0; top: 100%; z-index: 30; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow); } .nav-sheet ul { display: grid; gap: .15rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 48em) { .nav-menu { display: none; } }';
const ACT = '.nav-actions { display: none; align-items: center; gap: .5rem; } @media (min-width: 48em) { .nav-links { display: block; } .nav-actions { display: flex; } }';
const actions = (full = true) => h('div.nav-actions', {}, full ? h('a.al-btn.al-btn--ghost', { href: '#signin' }, 'Sign in') : null, h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0)));
const MEGA = [['chart-line', 'Analytics', 'Track what matters'], ['workflow', 'Automations', 'Remove busywork'], ['plug', 'Integrations', 'Connect your stack'], ['shield-check', 'Security', 'Keep data safe'], ['file-text', 'Reports', 'Share clear updates'], ['smartphone', 'Mobile app', 'Work from anywhere']];
const SUB = ['All products', 'New in', 'Best sellers', 'Collections', 'Gift cards', 'Journal', 'Sale'];

export default [
  {
    id: 'nav-mega-menu', name: 'Mega menu',
    blurb: 'Brand, links and actions with a Product dropdown that opens a full-width panel: six icon links with one-line descriptions and a highlighted what-is-new card. A plain menu on phones.',
    tags: ['mega-menu', 'dropdown', 'icons', 'featured-card'],
    build: () => h('header', {}, h('div.al-container.nav-bar', {}, brand(),
      h('nav.nav-links', { 'aria-label': 'Primary' }, h('ul', {},
        h('li', {}, h('details.nav-mega', {},
          h('summary', {}, 'Product', icon('chevron-down', { size: 16 })),
          h('div.nav-panel', {}, h('div.al-container.nav-panel__in', {},
            h('ul.nav-panel__grid', {}, MEGA.map(([ic, t, d]) => h('li', {}, h('a.nav-item', { href: `#${t.toLowerCase().replace(' ', '-')}` }, h('span.al-ico', {}, icon(ic)), h('span.nav-item__t', {}, h('b', {}, t), h('small', {}, d)))))),
            h('a.al-card.nav-feature', { href: '#new' }, h('span.al-badge.al-badge--accent', {}, 'New'), h('b', {}, T.h3(2)), h('span.al-small.al-muted', {}, T.p(1)), h('span.al-link', {}, 'Read more', icon('arrow-right', { size: 16 }))))))),
        links([3, 5, 6]))),
      actions(), menu())),
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border);
      ${BAR} ${LINKS} ${ACT} ${MENU}
      .nav-links details > summary { display: flex; align-items: center; gap: .3rem; padding: .55rem .8rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 500; list-style: none; cursor: pointer; }
      .nav-links details > summary::-webkit-details-marker { display: none; } .nav-links details > summary:hover, .nav-links details[open] > summary { color: var(--al-fg); background: var(--al-surface-2); } .nav-links details > summary:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .nav-mega > summary .al-icon { transition: rotate .2s ease; } .nav-mega[open] > summary .al-icon { rotate: 180deg; }
      .nav-panel { position: absolute; inset-inline: 0; top: 100%; z-index: 30; padding-block: 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow); }
      .nav-panel__in { display: grid; gap: 1.5rem; grid-template-columns: minmax(0, 1fr) minmax(0, 17rem); align-items: stretch; }
      .nav-panel__grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .25rem; margin: 0; padding: 0; list-style: none; }
      @media (min-width: 64em) { .nav-panel__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .nav-item { display: flex; align-items: flex-start; gap: .85rem; padding: .75rem; border-radius: var(--al-radius-sm); transition: background-color .15s ease; } .nav-item:hover { background: var(--al-surface-2); }
      .nav-item__t { display: grid; gap: .15rem; min-width: 0; } .nav-item small { color: var(--al-muted); font-size: .8125rem; }
      .nav-feature { display: grid; align-content: start; justify-items: start; gap: .6rem; background: var(--al-surface-2); } .nav-feature > * { margin: 0; }
    `,
    motion: '.nav-panel { animation: drop .25s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'nav-app-search', name: 'App bar with search',
    blurb: 'A product-style top bar: mark-only brand, a wide search field with a slash hint, help and notification buttons with a badge dot, and the signed-in avatar. Search shrinks but stays usable at 320px.',
    tags: ['app-bar', 'search', 'avatar', 'notifications'],
    build: (c) => h('header', {}, h('div.al-container.nav-bar', {}, brand({ mark: true, label: 'Home' }),
      h('div.nav-search', {}, icon('search', { size: 18 }), h('label.al-sr', { for: c.id('q') }, 'Search'),
        h('input.al-input', { type: 'search', id: c.id('q'), placeholder: 'Search projects, people…', autocomplete: 'off' }), h('kbd.nav-kbd', {}, '/')),
      h('div.nav-tools', {}, h('button.al-btn.al-btn--ghost.al-btn--icon.nav-help', { type: 'button', 'aria-label': 'Help' }, icon('circle-help')),
        h('button.al-btn.al-btn--ghost.al-btn--icon.nav-bell', { type: 'button', 'aria-label': 'Notifications, 3 unread' }, icon('bell'), h('span.nav-dot', { 'aria-hidden': 'true' })),
        avatar(1)))),
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border);
      ${BAR} .nav-bar { gap: .75rem; }
      .nav-search { position: relative; flex: 1 1 auto; min-width: 0; max-width: 34rem; }
      .nav-search > .al-icon { position: absolute; inset-block: 0; inset-inline-start: .85rem; margin-block: auto; color: var(--al-muted); pointer-events: none; }
      .nav-search .al-input { width: 100%; height: 2.75rem; padding-inline: 2.5rem 2.75rem; }
      .nav-kbd { position: absolute; inset-block: 0; inset-inline-end: .75rem; display: none; place-items: center; width: 1.5rem; height: 1.5rem; margin-block: auto; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); color: var(--al-muted); font: 600 .75rem var(--al-font-mono); }
      .nav-tools { display: flex; align-items: center; gap: .25rem; flex: none; }
      .nav-help { display: none; } .nav-bell { position: relative; }
      .nav-dot { position: absolute; inset: .6rem .6rem auto auto; width: .55rem; height: .55rem; border: 2px solid var(--al-bg); border-radius: 50%; background: var(--al-danger); box-sizing: content-box; }
      @media (min-width: 40em) { .nav-help { display: inline-flex; } .nav-kbd { display: grid; } .nav-bar { gap: 1.25rem; } }
    `,
  },
  {
    id: 'nav-announce-centered', name: 'Announcement bar with centered brand',
    blurb: 'A slim accent announcement strip above a header that centers the brand between link groups: links left, sign-in and action right. Only brand and menu button remain on phones.',
    tags: ['announcement', 'centered-brand', 'split-links', 'mobile-menu'],
    build: () => h('header', {},
      h('p.nav-announce', {}, h('b', {}, 'New:'), ' ', T.h3(0), h('a', { href: '#news' }, 'Read more', icon('arrow-right', { size: 14 }))),
      h('div.al-container.nav-bar', {},
        h('nav.nav-l', { 'aria-label': 'Primary' }, h('ul', {}, links([0, 1, 3]))), brand(),
        h('div.nav-r', {}, h('a.al-btn.al-btn--ghost', { href: '#signin' }, 'Sign in'), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0))), menu())),
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border);
      .nav-announce { margin: 0; padding: .6rem var(--al-gutter); background: var(--al-accent); color: var(--al-accent-fg); font-size: .875rem; text-align: center; text-wrap: balance; }
      .nav-announce a { display: inline-flex; align-items: center; gap: .3rem; margin-inline-start: .6rem; color: inherit; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
      ${BAR} ${MENU}
      .nav-l, .nav-r { display: none; } .nav-l ul { display: flex; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .nav-l a, .nav-sheet li a { display: block; padding: .55rem .8rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 500; transition: color .15s ease, background-color .15s ease; } .nav-l a:hover, .nav-sheet li a:hover { color: var(--al-fg); background: var(--al-surface-2); }
      .nav-r { align-items: center; justify-content: flex-end; gap: .5rem; }
      @media (min-width: 48em) { .nav-bar { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); } .nav-l { display: block; } .nav-r { display: flex; } }
    `,
    motion: '.nav-announce { animation: drop .5s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'nav-floating-pill', name: 'Floating pill header',
    blurb: 'A rounded, softly frosted bar that floats inside the page gutters instead of touching the edges: brand, links and one action. The menu opens as a card under the bar on phones.',
    tags: ['floating', 'pill', 'frosted', 'compact'],
    build: () => h('header', {}, h('div.al-container', {}, h('div.nav-pill', {}, brand(),
      h('nav.nav-links', { 'aria-label': 'Primary' }, h('ul', {}, links([0, 1, 3, 5]))), actions(false),
      h('details.nav-menu', {}, h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'nav-i-open' }), icon('x', { class: 'nav-i-close' })),
        h('div.nav-sheet', {}, h('ul', {}, links()), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#start' }, T.cta(0))))))),
    css: `
      position: relative; z-index: 20; padding-block: clamp(.75rem, 2vw, 1.25rem);
      .nav-pill { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .5rem .5rem .5rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: calc(var(--al-radius) * 2.5); background: color-mix(in oklab, var(--al-bg) 86%, transparent); box-shadow: var(--al-shadow); backdrop-filter: blur(12px); }
      ${LINKS} ${ACT} ${MENU}
      .nav-pill .nav-sheet { inset-inline: 0; top: calc(100% + .5rem); padding: 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .nav-pill .nav-menu > summary { border-radius: calc(var(--al-radius) * 2); }
    `,
    motion: '.nav-pill { animation: drop .6s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'nav-two-tier', name: 'Two-tier with category row',
    blurb: 'A utility strip (phone, support, language, sign in) over the main bar, plus a horizontally scrolling category row beneath. Suits shops, publishers and corporate sites with many sections.',
    tags: ['two-tier', 'utility-bar', 'categories', 'scrollable'],
    build: () => h('header', {},
      h('div.nav-util', {}, h('div.al-container.nav-util__in', {},
        h('p', {}, icon('phone', { size: 14 }), '+1 (555) 014 2200'),
        h('ul', {}, ['Support', 'English', 'Sign in'].map((t) => h('li', {}, h('a', { href: `#${t.toLowerCase()}` }, t)))))),
      h('div.al-container.nav-bar', {}, brand(), h('nav.nav-links', { 'aria-label': 'Primary' }, h('ul', {}, links([0, 1, 3, 5]))),
        h('div.nav-actions', {}, h('a.al-btn.al-btn--ghost.al-btn--icon.nav-find', { href: '#search', 'aria-label': 'Search' }, icon('search')), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0))), menu(false)),
      h('nav.nav-sub', { 'aria-label': 'Categories' }, h('div.al-container', {}, h('ul', {}, SUB.map((t, i) => h('li', {}, h('a', { href: `#${t.toLowerCase().replace(/ /g, '-')}`, 'aria-current': i === 0 ? 'page' : undefined }, t))))))),
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border);
      .nav-util { display: none; background: var(--al-surface-2); border-bottom: var(--al-hair) solid var(--al-border); font-size: .8125rem; }
      .nav-util__in { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.25rem; } .nav-util p { display: flex; align-items: center; gap: .4rem; margin: 0; color: var(--al-muted); }
      .nav-util ul { display: flex; gap: 1.25rem; margin: 0; padding: 0; list-style: none; } .nav-util a { color: var(--al-muted); } .nav-util a:hover { color: var(--al-fg); }
      ${BAR} ${LINKS} ${ACT} ${MENU}
      .nav-sub { border-top: var(--al-hair) solid var(--al-border); } .nav-sub ul { display: flex; gap: .25rem; margin: 0; padding: .5rem 0; overflow-x: auto; list-style: none; scrollbar-width: none; }
      .nav-sub a { display: flex; align-items: center; flex: none; min-height: 2.5rem; padding-inline: .9rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .875rem; font-weight: 500; white-space: nowrap; } .nav-sub a:hover { color: var(--al-fg); background: var(--al-surface-2); }
      .nav-sub a[aria-current] { color: var(--al-accent-ink); background: var(--al-accent-soft); }
      .nav-find { display: none; }
      @media (min-width: 48em) { .nav-util { display: block; } } @media (min-width: 64em) { .nav-find { display: inline-flex; } }
    `,
  },
  {
    id: 'nav-fullscreen-menu', name: 'Minimal bar with big menu',
    blurb: 'Just a brand and a Menu button until opened; then a spacious panel lists numbered display-size links and contact details. One pattern on every screen size, no breakpoints to maintain.',
    tags: ['minimal', 'overlay', 'large-type', 'editorial'],
    build: () => h('header', {}, h('div.al-container.nav-bar', {}, brand(),
      h('details.nav-over', {}, h('summary.al-btn.al-btn--secondary', {}, h('span.nav-open', {}, 'Menu'), h('span.nav-close', {}, 'Close'), icon('menu', { size: 18 })),
        h('div.nav-overlay', {}, h('div.al-container.nav-overlay__in', {},
          h('ol.nav-big', {}, [0, 1, 2, 3, 4].map((i) => h('li', {}, h('a', { href: href(i) }, h('span.nav-no', {}, `0${i + 1}`), T.nav(i))))),
          h('div.nav-foot', {}, h('p.al-small.al-muted', {}, T.email), h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0), icon('arrow-right')))))))),
    css: `
      position: relative; z-index: 20; border-bottom: var(--al-hair) solid var(--al-border);
      ${BAR}
      .nav-over > summary { list-style: none; cursor: pointer; } .nav-over > summary::-webkit-details-marker { display: none; }
      .nav-close { display: none; } .nav-over[open] .nav-open { display: none; } .nav-over[open] .nav-close { display: inline; }
      .nav-overlay { position: absolute; inset-inline: 0; top: 100%; z-index: 30; min-height: calc(100svh - 4.25rem); padding-block: clamp(1.5rem, 5vw, 3.5rem); background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); overflow-y: auto; }
      .nav-overlay__in { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .nav-big { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .nav-big li { border-bottom: var(--al-hair) solid var(--al-border); }
      .nav-big a { display: flex; align-items: baseline; gap: clamp(.9rem, 3vw, 2rem); padding-block: clamp(.7rem, 2vw, 1.1rem); font: var(--al-h-weight) clamp(1.75rem, 1rem + 4vw, 3.5rem) / 1.1 var(--al-font-display); letter-spacing: var(--al-h-track); transition: color .15s ease, padding-inline-start .2s ease; }
      .nav-big a:hover { color: var(--al-accent-ink); padding-inline-start: .75rem; }
      .nav-no { color: var(--al-muted); font: 600 .875rem var(--al-font-mono); }
      .nav-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; } .nav-foot p { margin: 0; }
    `,
    motion: '.nav-overlay { animation: fade .25s ease both; } .nav-big li { animation: rise .5s cubic-bezier(.2, .7, .2, 1) both; } .nav-big li:nth-child(2) { animation-delay: .05s; } .nav-big li:nth-child(3) { animation-delay: .1s; } .nav-big li:nth-child(4) { animation-delay: .15s; } .nav-big li:nth-child(5) { animation-delay: .2s; }',
  },
];
