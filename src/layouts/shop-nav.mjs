// Shop headers: the bag is always in reach, search is one tap away and the categories are never more than one step down.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { brand } from '../engine/parts.mjs';
import { EASE } from './_shop-kit.mjs';

const LINKS = [['Shop', 'shop'], ['Collections', 'collections'], ['Offers', 'offers'], ['Reviews', 'reviews']];
const CATS = [['All', 'shop'], ['Clothing', 'collections'], ['Home', 'collections'], ['Beauty', 'collections'], ['Tech', 'collections'], ['Gifts', 'collections']];
const links = () => LINKS.map(([t, a]) => h('li', {}, h('a', { href: `#${a}` }, t)));
const bag = (cls) => h('a', { class: [cls, 'shop-bagicon'], href: '#cart', 'aria-label': 'Bag, 2 items' }, icon('shopping-bag', { size: 22 }), h('span.shop-bagicon__n', { 'aria-hidden': 'true' }, '2'));
const BAG_CSS = `
  .shop-bagicon { position: relative; }
  .shop-bagicon__n { position: absolute; inset-block-start: .1rem; inset-inline-end: -.05rem; display: grid; place-items: center; min-width: 1.15rem; height: 1.15rem; padding-inline: .25rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font: 800 .6875rem/1 var(--al-font-body); }`;

export default [
  {
    id: 'shop-nav-boutique', name: 'Boutique header with announcement bar',
    blurb: 'A dark announcement bar over a centred brand, with the shop links on the left and search, account and a bag with an item count on the right. On a phone the links fold into a menu and the brand stays in the middle.',
    tags: ['header', 'announcement', 'centered-brand', 'bag', 'search', 'mobile-menu', 'motion'], h: 180,
    build: () => h('header', {},
      h('p.shop-nb__bar', {}, h('span', {}, 'Free shipping over $60'), h('span.shop-nb__dot', { 'aria-hidden': 'true' }), h('span', {}, 'Easy 30 day returns')),
      h('div.al-container.shop-nb__row', {},
        h('nav.shop-nb__links', { 'aria-label': 'Primary' }, h('ul', {}, links())),
        brand(),
        h('div.shop-nb__tools', {},
          h('a.shop-nb__tool', { href: '#search', 'aria-label': 'Search' }, icon('search', { size: 22 })),
          h('a.shop-nb__tool.shop-nb__acct', { href: '#account', 'aria-label': 'Account' }, icon('user', { size: 22 })),
          bag('shop-nb__tool')),
        h('details.shop-nb__menu', {},
          h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'shop-nb__open', size: 22 }), icon('x', { class: 'shop-nb__close', size: 22 })),
          h('div.shop-nb__sheet', {}, h('ul', {}, links()), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#shop' }, 'Shop now')))))
    ,
    css: `
      position: relative; z-index: 20; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border);
      ${BAG_CSS}
      .shop-nb__bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .1rem .75rem; margin: 0; padding: .5rem var(--al-gutter); background: var(--al-fg); color: var(--al-bg); font-size: .8125rem; font-weight: 600; letter-spacing: .03em; text-align: center; }
      .shop-nb__dot { width: .3rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); }
      .shop-nb__row { display: grid; grid-template-columns: 2.75rem minmax(0, 1fr) auto; align-items: center; gap: .5rem; min-height: 4rem; }
      .shop-nb__row > .al-brand { grid-column: 2; grid-row: 1; justify-self: center; }
      .shop-nb__menu { grid-column: 1; grid-row: 1; }
      .shop-nb__tools { grid-column: 3; grid-row: 1; display: flex; align-items: center; }
      .shop-nb__links { display: none; }
      .shop-nb__acct { display: none; }
      .shop-nb__tool { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); transition: background .2s ease; }
      .shop-nb__tool:hover { background: var(--al-surface-2); }
      .shop-nb__menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); list-style: none; cursor: pointer; }
      .shop-nb__menu > summary::-webkit-details-marker { display: none; }
      .shop-nb__menu > summary:hover { background: var(--al-surface-2); }
      .shop-nb__close { display: none; }
      .shop-nb__menu[open] .shop-nb__open { display: none; }
      .shop-nb__menu[open] .shop-nb__close { display: inline-block; }
      .shop-nb__sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow-lg); }
      .shop-nb__sheet ul { display: grid; margin: 0; padding: 0; list-style: none; }
      .shop-nb__sheet li a { display: block; padding: .8rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); font-size: 1.0625rem; font-weight: 600; }
      .shop-nb__links ul { display: flex; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .shop-nb__links a { position: relative; display: block; padding: .6rem .85rem; font-size: .9375rem; font-weight: 600; }
      .shop-nb__links a::after { content: ''; position: absolute; inset-inline: .85rem; inset-block-end: .3rem; height: .125rem; background: var(--al-accent); scale: 0 1; transform-origin: left; transition: scale .35s ${EASE}; }
      .shop-nb__links a:hover::after, .shop-nb__links a:focus-visible::after { scale: 1 1; }
      @media (min-width: 48em) { .shop-nb__acct { display: grid; } }
      @media (min-width: 62em) {
        .shop-nb__row { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); }
        .shop-nb__links { display: block; grid-column: 1; grid-row: 1; }
        .shop-nb__menu { display: none; }
        .shop-nb__tools { justify-self: end; }
      }
    `,
    motion: `
      animation: drop .6s ${EASE} both;
      .shop-bagicon__n { animation: pop .5s cubic-bezier(.3, 1.8, .5, 1) both .6s; }
      .shop-nb__dot { animation: pulse 2.4s ease-in-out infinite; }`,
  },

  {
    id: 'shop-nav-search', name: 'Header with search field and category strip',
    blurb: 'A marketplace style header: brand, a wide search field and the bag on one row, with a scrolling strip of categories below and the sale link in the accent colour. On a phone the search field drops to its own row.',
    tags: ['header', 'search', 'categories', 'strip', 'bag', 'marketplace'], h: 220,
    build: (c) => h('header', {},
      h('div.al-container.shop-ns__top', {},
        brand(),
        h('form.shop-ns__find', { role: 'search', action: '/search', method: 'get' },
          h('label.al-sr', { for: c.id('q') }, 'Search the shop'),
          h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search linen, mugs, gifts', autocomplete: 'off' }),
          h('button.shop-ns__go', { type: 'submit', 'aria-label': 'Search' }, icon('search', { size: 20 }))),
        h('div.shop-ns__tools', {},
          h('a.shop-ns__tool.shop-ns__acct', { href: '#account' }, icon('user', { size: 22 }), h('span', {}, 'Account')),
          bag('shop-ns__tool'))),
      h('nav.shop-ns__cats', { 'aria-label': 'Categories' }, h('div.al-container', {},
        h('ul', {}, CATS.map(([t, a], k) => h('li', {}, h('a', { href: `#${a}`, 'aria-current': k === 0 ? 'true' : null }, t))), h('li.shop-ns__sale', {}, h('a', { href: '#offers' }, 'Sale'))))))
    ,
    css: `
      position: relative; z-index: 20; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border);
      ${BAG_CSS}
      .shop-ns__top { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .6rem 1rem; padding-block: .75rem; }
      .shop-ns__find { grid-column: 1 / -1; grid-row: 2; position: relative; display: block; min-width: 0; }
      .shop-ns__find .al-input { width: 100%; padding-inline-end: 3.25rem; }
      .shop-ns__go { position: absolute; inset-block: .25rem; inset-inline-end: .25rem; display: grid; place-items: center; width: 2.5rem; border-radius: var(--al-radius-sm); background: var(--al-fg); color: var(--al-bg); cursor: pointer; transition: background .2s ease, color .2s ease; }
      .shop-ns__go:hover { background: var(--al-accent); color: var(--al-accent-fg); }
      .shop-ns__tools { display: flex; align-items: center; gap: .25rem; justify-self: end; }
      .shop-ns__tool { display: inline-grid; grid-auto-flow: column; place-items: center; gap: .5rem; min-width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); font-size: .9375rem; font-weight: 600; transition: background .2s ease; }
      .shop-ns__tool:hover { background: var(--al-surface-2); }
      .shop-ns__acct span { display: none; }
      .shop-ns__cats { border-top: var(--al-hair) solid var(--al-border); }
      .shop-ns__cats ul { display: flex; gap: .25rem; margin: 0; padding: 0; overflow-x: auto; list-style: none; scrollbar-width: none; }
      .shop-ns__cats ul::-webkit-scrollbar { display: none; }
      .shop-ns__cats a { position: relative; display: flex; align-items: center; min-height: 2.75rem; padding-inline: .9rem; font-size: .9375rem; font-weight: 600; white-space: nowrap; color: var(--al-muted); transition: color .2s ease; }
      .shop-ns__cats a::after { content: ''; position: absolute; inset-inline: .9rem; inset-block-end: 0; height: .1875rem; background: var(--al-accent); scale: 0 1; transform-origin: left; transition: scale .3s ${EASE}; }
      .shop-ns__cats a:hover, .shop-ns__cats a[aria-current] { color: var(--al-fg); }
      .shop-ns__cats a:hover::after, .shop-ns__cats a[aria-current]::after { scale: 1 1; }
      .shop-ns__sale a { color: var(--al-danger); }
      .shop-ns__sale { margin-inline-start: auto; }
      @media (min-width: 48em) {
        .shop-ns__top { grid-template-columns: auto minmax(0, 1fr) auto; gap: 1.5rem; }
        .shop-ns__find { grid-column: 2; grid-row: 1; max-width: 40rem; justify-self: center; width: 100%; }
        .shop-ns__acct span { display: inline; }
      }
    `,
    motion: `
      animation: drop .6s ${EASE} both;
      .shop-ns__cats li { animation: rise .6s ${EASE} both; }
      .shop-ns__cats li:nth-child(2) { animation-delay: .05s; } .shop-ns__cats li:nth-child(3) { animation-delay: .1s; } .shop-ns__cats li:nth-child(4) { animation-delay: .15s; } .shop-ns__cats li:nth-child(5) { animation-delay: .2s; } .shop-ns__cats li:nth-child(6) { animation-delay: .25s; } .shop-ns__cats li:nth-child(7) { animation-delay: .3s; }
      .shop-bagicon__n { animation: pop .5s cubic-bezier(.3, 1.8, .5, 1) both .6s; }`,
  },

  {
    id: 'shop-nav-mega', name: 'Header with a category mega menu',
    blurb: 'Brand, links, search and bag in one row. Point at or tab to Shop and a wide panel opens with categories, ways to shop and an accent coloured tile for what is new. On a phone it becomes a single menu.',
    tags: ['header', 'mega-menu', 'dropdown', 'categories', 'bag', 'keyboard', 'mobile-menu'], h: 420,
    build: () => h('header', {},
      h('div.al-container.shop-nm__row', {},
        brand(),
        h('nav.shop-nm__links', { 'aria-label': 'Primary' }, h('ul', {},
          h('li.shop-nm__has', {},
            h('a', { href: '#shop' }, 'Shop', icon('chevron-down', { size: 16 })),
            h('div.shop-nm__panel', {}, h('div.al-container.shop-nm__cols', {},
              h('div.shop-nm__col', {}, h('p.shop-nm__h', {}, 'Shop by category'), h('ul', {}, ['Clothing', 'Home', 'Beauty', 'Tech', 'Gifts'].map((t) => h('li', {}, h('a', { href: '#collections' }, t))))),
              h('div.shop-nm__col', {}, h('p.shop-nm__h', {}, 'Shop by need'), h('ul', {}, [['New this week', 'shop'], ['Under $50', 'shop'], ['Back in stock', 'shop'], ['Bundles and sets', 'offers']].map(([t, a]) => h('li', {}, h('a', { href: `#${a}` }, t))))),
              h('a.shop-nm__promo', { href: '#shop' }, h('span.shop-nm__k', {}, 'New in'), h('b', {}, 'The autumn edit'), h('span.shop-nm__more', {}, 'Shop the edit', icon('arrow-right', { size: 18 })))))),
          LINKS.slice(1).map(([t, a]) => h('li', {}, h('a', { href: `#${a}` }, t))))),
        h('div.shop-nm__tools', {},
          h('a.shop-nm__tool', { href: '#search', 'aria-label': 'Search' }, icon('search', { size: 22 })),
          bag('shop-nm__tool')),
        h('details.shop-nm__menu', {},
          h('summary', { 'aria-label': 'Menu' }, icon('menu', { class: 'shop-nm__open', size: 22 }), icon('x', { class: 'shop-nm__close', size: 22 })),
          h('div.shop-nm__sheet', {}, h('ul', {}, links()), h('a.al-btn.al-btn--primary.al-btn--block', { href: '#shop' }, 'Shop now')))))
    ,
    css: `
      position: relative; z-index: 30; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border);
      ${BAG_CSS}
      .shop-nm__row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 4.25rem; }
      .shop-nm__links { display: none; }
      .shop-nm__tools { display: flex; align-items: center; margin-inline-start: auto; }
      .shop-nm__tool { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: var(--al-radius-sm); transition: background .2s ease; }
      .shop-nm__tool:hover { background: var(--al-surface-2); }
      .shop-nm__menu > summary { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); list-style: none; cursor: pointer; }
      .shop-nm__menu > summary::-webkit-details-marker { display: none; }
      .shop-nm__close { display: none; }
      .shop-nm__menu[open] .shop-nm__open { display: none; }
      .shop-nm__menu[open] .shop-nm__close { display: inline-block; }
      .shop-nm__sheet { position: absolute; inset-inline: 0; top: 100%; display: grid; gap: .75rem; padding: 1rem var(--al-gutter) 1.5rem; background: var(--al-bg); border-bottom: var(--al-hair) solid var(--al-border); box-shadow: var(--al-shadow-lg); }
      .shop-nm__sheet ul { display: grid; margin: 0; padding: 0; list-style: none; }
      .shop-nm__sheet li a { display: block; padding: .8rem .25rem; border-bottom: var(--al-hair) solid var(--al-border); font-size: 1.0625rem; font-weight: 600; }
      @media (min-width: 62em) {
        .shop-nm__links { display: block; align-self: stretch; }
        .shop-nm__links > ul { display: flex; height: 100%; margin: 0; padding: 0; list-style: none; }
        .shop-nm__links > ul > li { display: flex; align-items: center; }
        .shop-nm__links > ul > li > a { display: inline-flex; align-items: center; gap: .3rem; min-height: 2.75rem; padding-inline: 1rem; border-radius: var(--al-radius-sm); font-size: .9375rem; font-weight: 600; transition: background .2s ease; }
        .shop-nm__links > ul > li > a:hover, .shop-nm__has:is(:hover, :focus-within) > a { background: var(--al-surface-2); }
        .shop-nm__has > a .al-icon { transition: rotate .3s ${EASE}; }
        .shop-nm__has:is(:hover, :focus-within) > a .al-icon { rotate: 180deg; }
        .shop-nm__panel { position: absolute; inset-inline: 0; top: 100%; z-index: 5; padding-block: clamp(1.5rem, 3vw, 2.25rem); border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-bg); box-shadow: var(--al-shadow-lg); opacity: 0; translate: 0 -.5rem; pointer-events: none; transition: opacity .25s ease, translate .35s ${EASE}; }
        .shop-nm__has:is(:hover, :focus-within) .shop-nm__panel { opacity: 1; translate: 0 0; pointer-events: auto; }
        .shop-nm__cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.3fr); gap: clamp(1.5rem, 4vw, 3.5rem); }
        .shop-nm__h { margin: 0 0 .75rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
        .shop-nm__col ul { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
        .shop-nm__col a { display: block; padding: .45rem 0; font-size: 1.0625rem; font-weight: 600; transition: translate .25s ${EASE}, color .2s ease; }
        .shop-nm__col a:hover { translate: .35rem 0; color: var(--al-accent-ink); }
        .shop-nm__promo { display: grid; align-content: end; gap: .35rem; min-height: 11rem; padding: 1.5rem; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); transition: translate .35s ${EASE}; }
        .shop-nm__promo:hover { translate: 0 -.2rem; }
        .shop-nm__promo b { font: 800 clamp(1.5rem, 1.1rem + 1.4vw, 2.1rem)/1.05 var(--al-font-display); letter-spacing: -.03em; }
        .shop-nm__k { font-size: .75rem; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
        .shop-nm__more { display: inline-flex; align-items: center; gap: .4rem; font-weight: 700; }
        .shop-nm__tools { margin-inline-start: 0; }
        .shop-nm__menu { display: none; }
      }
    `,
    motion: `
      animation: drop .6s ${EASE} both;
      .shop-nm__links li { animation: none; }
      .shop-nm__links > ul > li > a { animation: rise .6s ${EASE} both; }
      .shop-nm__links > ul > li:nth-child(2) > a { animation-delay: .06s; } .shop-nm__links > ul > li:nth-child(3) > a { animation-delay: .12s; } .shop-nm__links > ul > li:nth-child(4) > a { animation-delay: .18s; }
      .shop-bagicon__n { animation: pop .5s cubic-bezier(.3, 1.8, .5, 1) both .6s; }`,
  },
];
