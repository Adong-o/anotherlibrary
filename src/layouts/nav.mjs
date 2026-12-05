import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { brand, themeToggle } from '../engine/parts.mjs';
import more from './_nav-more.mjs';

const links = (cls) => [0, 1, 3, 5].map((i) => h('li', {}, h('a', { href: `#${T.nav(i).toLowerCase()}`, class: cls }, T.nav(i))));

const base = [
  {
    id: 'nav-simple',
    name: 'Simple with actions',
    blurb: 'A quiet header: brand on the left, text links, a sign-in link and one primary action, collapsing into a native menu on phones.',
    tags: ['brand-left', 'links', 'cta', 'mobile-menu'],
    build: () => h('header', {},
      h('div.al-container.nav-bar', {},
        brand(),
        h('nav.nav-links', { 'aria-label': 'Primary' }, h('ul', {}, links())),
        h('div.nav-actions', {},
          h('a.al-btn.al-btn--ghost', { href: '#signin' }, 'Sign in'),
          h('a.al-btn.al-btn--primary', { href: '#start' }, T.cta(0))),
        h('details.nav-menu', {},
          h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'nav-i-open' }), icon('x', { class: 'nav-i-close' })),
          h('div.nav-sheet', {},
            h('ul', {}, links()),
            h('a.al-btn.al-btn--primary.al-btn--block', { href: '#start' }, T.cta(0)))))),
    css: `
      position: relative; z-index: 20;
      border-bottom: var(--al-hair) solid var(--al-border);
      .nav-bar { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; min-height: 4.25rem; }
      .nav-links { display: none; }
      .nav-links ul { display: flex; gap: .25rem; }
      .nav-links a, .nav-sheet li a { display: block; padding: .55rem .8rem; border-radius: var(--al-radius-sm); font-size: .9375rem; font-weight: 500; color: var(--al-muted); transition: color .15s ease, background-color .15s ease; }
      .nav-links a:hover, .nav-sheet li a:hover { color: var(--al-fg); background: var(--al-surface-2); }
      .nav-actions { display: none; align-items: center; gap: .5rem; }
      .nav-menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; list-style: none; cursor: pointer; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); }
      .nav-menu > summary::-webkit-details-marker { display: none; }
      .nav-i-close { display: none; }
      .nav-menu[open] .nav-i-open { display: none; }
      .nav-menu[open] .nav-i-close { display: inline-block; }
      .nav-sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); }
      @media (min-width: 48em) {
        .nav-links { display: block; }
        .nav-actions { display: flex; }
        .nav-menu { display: none; }
      }
    `,
    motion: `
      animation: drop .6s cubic-bezier(.2, .7, .2, 1) both;
      .nav-links a { transition: color .15s ease, background-color .15s ease; }
    `,
  },
  {
    id: 'nav-centered-toggle',
    name: 'Centered links with theme switch',
    blurb: 'A sticky frosted header with centered links, a light and dark switch and sign-up actions, and a drawer menu on small screens.',
    tags: ['centered', 'theme-toggle', 'dark-mode', 'cta', 'mobile-menu'],
    build: () => h('header', {},
      h('div.al-container.nav-bar', {},
        brand(),
        h('nav.nav-links', { 'aria-label': 'Primary' }, h('ul', {}, links())),
        h('div.nav-end', {},
          themeToggle(),
          h('a.al-btn.al-btn--ghost.nav-signin', { href: '/login' }, 'Sign in'),
          h('a.al-btn.al-btn--primary.nav-cta', { href: '/signup' }, T.cta(0)),
          h('details.nav-menu', {},
            h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'nav-i-open' }), icon('x', { class: 'nav-i-close' })),
            h('div.nav-sheet', {},
              h('ul', {}, links()),
              h('a.al-btn.al-btn--primary.al-btn--block', { href: '/signup' }, T.cta(0))))))),
    css: `
      position: sticky; top: 0; z-index: 20;
      background: color-mix(in oklab, var(--al-bg) 86%, transparent);
      backdrop-filter: blur(14px) saturate(1.4);
      border-bottom: var(--al-hair) solid var(--al-border);
      .nav-bar { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 1rem; min-height: 4.25rem; }
      .nav-links { display: none; }
      .nav-links ul { display: flex; justify-content: center; gap: .25rem; }
      .nav-links a, .nav-sheet li a { display: block; padding: .55rem .85rem; border-radius: var(--al-radius-chip); font-size: .9375rem; font-weight: 500; color: var(--al-muted); transition: color .15s ease, background-color .15s ease; }
      .nav-links a:hover, .nav-sheet li a:hover { color: var(--al-fg); background: var(--al-surface-2); }
      .nav-end { display: flex; align-items: center; justify-content: flex-end; gap: .4rem; }
      .nav-signin, .nav-cta { display: none; }
      .nav-menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; list-style: none; cursor: pointer; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); }
      .nav-menu > summary::-webkit-details-marker { display: none; }
      .nav-i-close { display: none; }
      .nav-menu[open] .nav-i-open { display: none; }
      .nav-menu[open] .nav-i-close { display: inline-block; }
      .nav-sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); }
      @media (min-width: 56em) {
        .nav-bar { grid-template-columns: 1fr auto 1fr; }
        .nav-links { display: block; }
        .nav-signin, .nav-cta { display: inline-flex; }
        .nav-menu { display: none; }
      }
    `,
    motion: `
      animation: drop .6s cubic-bezier(.2, .7, .2, 1) both;
      .nav-links li { animation: fade .6s both; }
      .nav-links li:nth-child(2) { animation-delay: .06s; }
      .nav-links li:nth-child(3) { animation-delay: .12s; }
      .nav-links li:nth-child(4) { animation-delay: .18s; }
    `,
  },
];

export default [...base, ...more];
