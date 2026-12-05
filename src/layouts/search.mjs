// Search: pill bar, autocomplete, scoped tabs, results page, expanding field, recent and trending, instant product results, multi-field search, docs dialog.
// Real search inputs inside role=search forms. Tabs use radios and :has(); the docs dialog uses the Popover API. No JavaScript.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar, stars } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const kbd = (...k) => k.map((x) => h('kbd', {}, x));
const KBD = 'kbd { display: inline-grid; place-items: center; min-width: 1.5rem; padding: .1rem .4rem; border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: 2px; border-radius: .35rem; background: var(--al-surface-2); color: var(--al-fg); font: 600 .75rem / 1.4 var(--al-font-mono); }';
const tag = (t, q = t) => h('a.srch-tag', { href: `/search?q=${encodeURIComponent(q).replace(/%20/g, '+')}` }, t);
const TAG = '.srch-tag { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .95rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; color: var(--al-fg); font-size: .9375rem; text-decoration: none; transition: border-color .15s ease, background-color .15s ease; } .srch-tag:hover { border-color: var(--al-accent); background: var(--al-accent-soft); } .srch-tag:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }';
const FIELD = `
  .srch-field { display: flex; align-items: center; gap: .75rem; padding-inline: 1rem; border-bottom: var(--al-hair) solid var(--al-border); } .srch-field > .al-icon { flex: none; color: var(--al-muted); }
  .srch-field .al-input { flex: 1; min-width: 0; min-height: 3.5rem; padding-inline: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .srch-field .al-input:focus-visible { box-shadow: none; } .srch-field:focus-within { box-shadow: inset 0 -2px 0 var(--al-accent); }`;
const HIT = `
  .srch-rows { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
  .srch-hit { display: flex; align-items: center; gap: .75rem; min-height: 3rem; padding: .35rem .6rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; transition: background-color .15s ease; }
  .srch-hit:hover, .srch-hit[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); } .srch-hit:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
  .srch-hit > .al-icon { flex: none; color: var(--al-muted); } .srch-hit:hover > .al-icon, .srch-hit[aria-current='true'] > .al-icon { color: inherit; }
  .srch-hit > span { display: grid; flex: 1; min-width: 0; } .srch-hit b { overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .srch-hit small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }`;
const hit = (ic, title, sub, o = {}) => h('li', {}, h('a.srch-hit', { href: o.href || `/${slug(title)}`, 'aria-current': o.cur ? 'true' : undefined }, typeof ic === 'string' ? icon(ic, { size: 18 }) : ic, h('span', {}, h('b', {}, title), sub ? h('small', {}, sub) : null)));

const TABS = ['All', 'Docs', 'People', 'Files'];
const PRODUCTS = [['Aero wireless earbuds', 4, '$79', 0], ['Studio over-ear headphones', 5, '$149', 1], ['Pocket bluetooth speaker', 4, '$45', 2]];
const DOCS = [['Getting started', [['Installation', 'Install with npm, pnpm or a script tag'], ['Requirements', 'Supported browsers and Node versions']]], ['Components', [['Installation of components', 'Copy one component into your project'], ['Theming', 'Colours, radius and type with CSS variables']]]];

export default [
  {
    id: 'search-bar-pill', name: 'Pill search bar',
    blurb: 'A rounded search bar with a leading icon, a roomy input and an attached Search button that lights up on focus, with a row of popular searches as link chips underneath.',
    tags: ['search', 'pill', 'chips', 'hero'],
    build: (c) => h('div', {},
      h('form.srch-bar', { role: 'search', action: '/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search for anything', autocomplete: 'off' }), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Search')),
      h('p.srch-hot', {}, h('span', {}, 'Popular:'), ['Pricing', 'Dashboard', 'Checkout', 'Forms'].map((t) => tag(t)))),
    css: `
      display: grid; gap: .9rem; width: min(100%, 38rem);
      .srch-bar { display: flex; align-items: center; gap: .5rem; padding: .35rem .35rem .35rem 1.1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); box-shadow: var(--al-shadow-sm); transition: border-color .15s ease, box-shadow .15s ease; }
      .srch-bar:focus-within { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-ring); } .srch-bar > .al-icon { flex: none; color: var(--al-muted); }
      .srch-bar .al-input { flex: 1; min-width: 0; border: 0; border-radius: 0; background: transparent; box-shadow: none; } .srch-bar .al-input:focus-visible { box-shadow: none; } .srch-bar .al-btn { border-radius: 999px; }
      .srch-hot { display: flex; flex-wrap: wrap; align-items: center; gap: .1rem .5rem; margin: 0; padding-inline: .4rem; color: var(--al-muted); font-size: .9375rem; }
      ${TAG}
    `,
    motion: RISE,
  },
  {
    id: 'search-autocomplete', name: 'Autocomplete suggestions',
    blurb: 'A search field with its suggestion list shown open: six completions with the typed part in bold, an insert arrow on each, and a last row that searches for exactly what was typed.',
    tags: ['search', 'autocomplete', 'suggestions', 'listbox'],
    build: (c) => h('div.al-card', {},
      h('form.srch-field', { role: 'search', action: '/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', value: 'react', autocomplete: 'off' })),
      h('ul.srch-rows.srch-sugg', { 'aria-label': 'Suggestions' }, ['hooks tutorial', 'router v7', 'native getting started', 'server components', 'testing library', 'query'].map((t, i) =>
        h('li', {}, h('a.srch-hit', { href: `/search?q=react+${encodeURIComponent(t)}`, 'aria-current': i === 0 ? 'true' : undefined }, icon('search', { size: 18 }), h('span.srch-line', {}, h('b', {}, 'react'), ` ${t}`), icon('arrow-up-left', { size: 16 }))))),
      h('a.srch-all', { href: '/search?q=react' }, 'Search for “react”', h('span', {}, kbd('↵')))),
    css: `
      padding: 0; overflow: hidden; width: min(100%, 34rem);
      ${FIELD} ${HIT} ${KBD}
      .srch-sugg { padding: .5rem; } .srch-line { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .srch-hit .srch-line b { display: inline; color: var(--al-fg); } .srch-hit:hover .srch-line b, .srch-hit[aria-current='true'] .srch-line b { color: inherit; }
      .srch-hit > .al-icon:last-child { opacity: .6; }
      .srch-all { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3rem; padding-inline: 1.1rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-accent-ink); font-weight: 600; text-decoration: none; } .srch-all:hover { text-decoration: underline; } .srch-all:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
    `,
    motion: RISE,
  },
  {
    id: 'search-scoped-tabs', name: 'Search with scope tabs',
    blurb: 'A search card with All, Docs, People and Files tabs. Each tab shows its own result list (documents, people with avatars, files), switched by radios and CSS :has(), no JavaScript.',
    tags: ['search', 'tabs', 'scopes', 'results'],
    build: (c) => h('div.al-card', {},
      TABS.map((t, i) => h(`input.al-sr.srch-r${i + 1}`, { type: 'radio', name: c.id('scope'), id: c.id(`s${i + 1}`), 'aria-label': `Search ${t}`, checked: i === 0 })),
      h('form.srch-field', { role: 'search', action: '/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', value: 'onboarding', autocomplete: 'off' })),
      h('div.srch-tabs', { 'aria-hidden': 'true' }, TABS.map((t, i) => h('label', { for: c.id(`s${i + 1}`) }, t))),
      h('div.srch-panels', {},
        h('ul.srch-rows.srch-p1', {}, hit('file-text', 'Onboarding checklist', 'Docs · Updated 2 days ago', { cur: true }), hit(avatar(1), 'Sofia Rossi', 'People · Head of onboarding'), hit('folder', 'Onboarding assets', 'Files · 24 items')),
        h('ul.srch-rows.srch-p2', {}, hit('file-text', 'Onboarding checklist', 'Updated 2 days ago', { cur: true }), hit('file-text', 'Welcome email template', 'Updated last week'), hit('file-text', 'First-week plan', 'Updated Oct 30')),
        h('ul.srch-rows.srch-p3', {}, hit(avatar(1), 'Sofia Rossi', 'Head of onboarding', { cur: true }), hit(avatar(2), 'Daniel Kimani', 'Customer success'), hit(avatar(3), 'Leila Hassan', 'People operations')),
        h('ul.srch-rows.srch-p4', {}, hit('folder', 'Onboarding assets', '24 items', { cur: true }), hit('file-image', 'welcome-banner.png', '1.2 MB'), hit('file-spreadsheet', 'onboarding-tracker.xlsx', '88 KB')))),
    css: `
      padding: 0; overflow: hidden; width: min(100%, 34rem);
      ${FIELD} ${HIT}
      .srch-tabs { display: flex; gap: .25rem; padding: .4rem .6rem 0; border-bottom: var(--al-hair) solid var(--al-border); overflow-x: auto; }
      .srch-tabs label { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: .9rem; border-bottom: 2px solid transparent; color: var(--al-muted); font-size: .9375rem; font-weight: 600; white-space: nowrap; cursor: pointer; transition: color .15s ease, border-color .15s ease; } .srch-tabs label:hover { color: var(--al-fg); }
      .srch-panels { padding: .5rem; min-height: 11.5rem; } .srch-panels > ul { display: none; }
      ${[1, 2, 3, 4].map((n) => `&:has(.srch-r${n}:checked) .srch-p${n} { display: grid; } &:has(.srch-r${n}:checked) .srch-tabs label:nth-child(${n}) { border-color: var(--al-accent); color: var(--al-fg); } &:has(.srch-r${n}:focus-visible) .srch-tabs label:nth-child(${n}) { ${FOCUS} }`).join(' ')}
    `,
    motion: RISE,
  },
  {
    id: 'search-results-page', name: 'Results list',
    blurb: 'A classic results page: a count and timing line, a Did you mean suggestion, four results with breadcrumb path, blue title, snippet with highlighted matches and meta line, and numbered pagination.',
    tags: ['search', 'results', 'snippets', 'pagination'],
    build: () => h('section', {},
      h('header.srch-sum', {}, h('h2.al-h3', {}, 'Results for “design tokens”'), h('p.al-small.al-muted', {}, 'About 1,240 results (0.21 seconds)'), h('p.srch-did', {}, 'Did you mean ', h('a.al-link', { href: '/search?q=design+token' }, 'design token'), '?')),
      h('ol.srch-list', {}, [
        ['docs › Styling › Tokens', 'Design tokens reference', ['Tokens are named values for ', 'colour', ', spacing and type. Use ', 'design tokens', ' so a theme change is one edit.'], 'Docs · Updated Nov 2026'],
        ['guides › Theming', 'Theme a site with CSS variables', ['Map your ', 'design tokens', ' to ', 'CSS variables', ' and switch light and dark with one attribute.'], 'Guide · 6 min read'],
        ['blog › 2026 › Systems', 'Why we ship tokens, not themes', ['A short history of how ', 'tokens', ' replaced one-off ', 'theme', ' files in our own products.'], 'Blog · Oct 2026'],
        ['docs › Components', 'Using tokens in components', ['Every component reads its ', 'colour', ' and radius from ', 'tokens', ', never from fixed values.'], 'Docs · Updated Sep 2026']].map(([path, title, parts, meta], i) =>
        h('li.srch-res', {}, h('p.srch-path', {}, path), h('h3.srch-title', {}, h('a', { href: `/docs/${slug(title)}` }, title)), h('p.srch-snip', {}, parts.map((p, k) => (k % 2 === 1 ? h('mark', {}, p) : p))), h('p.srch-meta', {}, meta)))),
      h('nav.srch-pages', { 'aria-label': 'Pagination' }, h('a.srch-pg', { href: '?page=1', 'aria-current': 'page' }, '1'), h('a.srch-pg', { href: '?page=2' }, '2'), h('a.srch-pg', { href: '?page=3' }, '3'), h('a.srch-pg.srch-next', { href: '?page=2' }, 'Next', icon('chevron-right', { size: 16 })))),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 44rem);
      .srch-sum { display: grid; gap: .35rem; } .srch-sum > * { margin: 0; } .srch-did { font-size: .9375rem; }
      .srch-list { display: grid; gap: 1.5rem; margin: 0; padding: 0; list-style: none; } .srch-res { display: grid; gap: .25rem; min-width: 0; } .srch-res > * { margin: 0; }
      .srch-path { overflow: hidden; color: var(--al-muted); font-size: .8125rem; text-overflow: ellipsis; white-space: nowrap; } .srch-title { font: 600 1.1875rem / 1.3 var(--al-font-body); } .srch-title a { color: var(--al-accent-ink); text-decoration: none; } .srch-title a:hover { text-decoration: underline; } .srch-title a:focus-visible { ${FOCUS} }
      .srch-snip { color: var(--al-fg); line-height: 1.6; } .srch-snip mark { padding: 0 .15em; border-radius: .2em; background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; } .srch-meta { color: var(--al-muted); font-size: .8125rem; }
      .srch-pages { display: flex; flex-wrap: wrap; gap: .35rem; }
      .srch-pg { display: inline-grid; place-items: center; min-width: 2.75rem; min-height: 2.75rem; padding-inline: .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); color: var(--al-fg); font-weight: 600; text-decoration: none; transition: border-color .15s ease, background-color .15s ease; }
      .srch-pg:hover { border-color: var(--al-accent); } .srch-pg[aria-current='page'] { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .srch-pg:focus-visible { ${FOCUS} } .srch-next { display: inline-flex; gap: .3rem; }
    `,
    motion: RISE,
  },
  {
    id: 'search-expandable', name: 'Expanding search icon',
    blurb: 'A compact search icon that grows into a full field when focused, and stays open while it holds text. It is a label and a real input, so it works with the keyboard and without JavaScript.',
    tags: ['search', 'expand', 'icon', 'header'],
    build: (c) => h('form', { role: 'search', action: '/search', method: 'get' },
      h('label.srch-icon', { for: c.id('q') }, icon('search', { size: 20 }), h('span.al-sr', {}, 'Search')),
      h('input.srch-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search…', autocomplete: 'off' })),
    css: `
      position: relative; display: flex; align-items: center; width: 2.75rem; height: 2.75rem; max-width: 100%; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface); overflow: hidden; transition: width .3s cubic-bezier(.2, .7, .2, 1), border-color .15s ease, box-shadow .15s ease;
      &:hover { border-color: var(--al-accent); } &:focus-within, &:has(.srch-input:not(:placeholder-shown)) { width: min(24rem, calc(100vw - 2rem)); border-color: var(--al-accent); } &:focus-within { box-shadow: 0 0 0 3px var(--al-ring); }
      .srch-icon { display: grid; place-items: center; flex: none; width: 2.5rem; height: 100%; color: var(--al-muted); cursor: pointer; }
      .srch-input { flex: 1; min-width: 0; height: 100%; padding: 0 1rem 0 0; border: 0; background: transparent; color: var(--al-fg); font: inherit; outline: none; opacity: 0; transition: opacity .2s ease .05s; }
      &:focus-within .srch-input, &:has(.srch-input:not(:placeholder-shown)) .srch-input { opacity: 1; } &:focus-within .srch-icon { color: var(--al-accent-ink); }
      .srch-input::placeholder { color: var(--al-muted); }
    `,
  },
  {
    id: 'search-recent-trending', name: 'Recent and trending',
    blurb: 'The empty-search panel: recent searches with clock icons on one side, a numbered trending list with up-trend icons on the other, and a row of browse-by-category chips below.',
    tags: ['search', 'recent', 'trending', 'categories'],
    build: (c) => h('div.al-card', {},
      h('form.srch-field', { role: 'search', action: '/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search the store', autocomplete: 'off' })),
      h('div.srch-cols', {},
        h('section', {}, h('header.srch-gh', {}, h('h3', {}, 'Recent'), h('a.al-link.al-small', { href: '/history/clear' }, 'Clear')), h('ul.srch-rows', {}, ['linen shirt', 'wool beanie', 'canvas weekender', 'gift cards'].map((t) => hit('clock', t, null, { href: `/search?q=${encodeURIComponent(t).replace(/%20/g, '+')}` })))),
        h('section', {}, h('header.srch-gh', {}, h('h3', {}, 'Trending')), h('ol.srch-rows', {}, ['summer dresses', 'travel backpack', 'sun hats', 'leather sandals'].map((t, i) => h('li', {}, h('a.srch-hit', { href: `/search?q=${encodeURIComponent(t).replace(/%20/g, '+')}` }, h('span.srch-rank', {}, i + 1), h('span', {}, h('b', {}, t)), icon('trending-up', { size: 16 }))))))),
      h('div.srch-cats', {}, h('h3.srch-gh2', {}, 'Browse categories'), h('div.srch-tags', {}, ['Women', 'Men', 'Kids', 'Home', 'Sale'].map((t) => tag(t))))),
    css: `
      padding: 0; overflow: hidden; width: min(100%, 40rem);
      ${FIELD} ${HIT} ${TAG}
      .srch-cols { display: grid; gap: .5rem; padding: .75rem; } @media (min-width: 40em) { .srch-cols { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; } }
      .srch-gh { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; padding-inline: .6rem; } .srch-gh > h3, .srch-gh2 { margin: .4rem 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .srch-rank { display: grid; place-items: center; flex: none; flex-grow: 0; width: 1.5rem; height: 1.5rem; border-radius: 50%; background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .75rem; font-weight: 700; } .srch-hit > .al-icon:last-child { color: var(--al-success); }
      .srch-cats { padding: .25rem 1.25rem 1.25rem; } .srch-gh2 { margin: .4rem 0 .6rem; } .srch-tags { display: flex; flex-wrap: wrap; gap: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'search-product-instant', name: 'Instant product results',
    blurb: 'Instant shop search: product rows with photo thumbnails, rating stars and prices that open to the product, matching categories as chips, and a See all 48 results link at the bottom.',
    tags: ['search', 'products', 'photo', 'shop'],
    build: (c) => h('div.al-card', {},
      h('form.srch-field', { role: 'search', action: '/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search products'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', value: 'wireless', autocomplete: 'off' })),
      h('div.srch-body', {}, h('h3.srch-gh2', {}, 'Products'),
        h('ul.srch-prods', {}, PRODUCTS.map(([n, r, p, i]) => h('li.srch-prod', {}, photo({ theme: 'gadgets', n: i, ratio: '1 / 1', cls: 'al-photo--flat srch-thumb', sizes: '4rem' }),
          h('div.srch-info', {}, h('a.srch-name', { href: `/p/${slug(n)}` }, n), stars(r)), h('b.srch-price', {}, p)))),
        h('h3.srch-gh2', {}, 'Categories'), h('div.srch-tags', {}, ['Earbuds', 'Headphones', 'Speakers'].map((t) => tag(t)))),
      h('a.srch-all', { href: '/search?q=wireless' }, 'See all 48 results', icon('arrow-right', { size: 16 }))),
    css: `
      padding: 0; overflow: hidden; width: min(100%, 36rem);
      ${FIELD} ${TAG}
      .srch-body { display: grid; gap: .5rem; padding: .75rem 1.25rem 1.25rem; } .srch-gh2 { margin: .4rem 0 .2rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; } .srch-tags { display: flex; flex-wrap: wrap; gap: .5rem; }
      .srch-prods { display: grid; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .srch-prod { position: relative; display: grid; grid-template-columns: 4rem minmax(0, 1fr) auto; align-items: center; gap: .85rem; padding: .35rem; border-radius: var(--al-radius-sm); transition: background-color .15s ease; } .srch-prod:hover, .srch-prod:has(a:focus-visible) { background: var(--al-surface-2); } .srch-prod:has(a:focus-visible) { ${FOCUS} }
      .srch-thumb { border-radius: var(--al-radius-sm); } .srch-info { display: grid; gap: .2rem; min-width: 0; } .srch-name { overflow: hidden; color: var(--al-fg); font-weight: 600; text-decoration: none; text-overflow: ellipsis; white-space: nowrap; } .srch-name::after { content: ''; position: absolute; inset: 0; z-index: 1; } .srch-name:focus-visible { outline: none; }
      .srch-price { font-variant-numeric: tabular-nums; }
      .srch-all { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3rem; padding-inline: 1.25rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-accent-ink); font-weight: 600; text-decoration: none; } .srch-all:hover { text-decoration: underline; } .srch-all:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
    `,
    motion: RISE,
  },
  {
    id: 'search-multi-field', name: 'Multi-field search bar',
    blurb: 'A search strip for jobs, homes or services: keyword, location and type fields with icons and visible labels, and a Search button. It is one row on wide screens and stacks on phones.',
    tags: ['search', 'fields', 'jobs', 'listings'],
    build: (c) => h('form.al-card', { role: 'search', action: '/jobs', method: 'get' },
      h('div.srch-fields', {},
        h('div.al-field', {}, h('label.al-label', { for: c.id('what') }, 'Job title or keyword'), h('div.srch-inp', {}, icon('briefcase', { size: 18 }), h('input.al-input', { id: c.id('what'), type: 'search', name: 'what', placeholder: 'Product designer', autocomplete: 'off' }))),
        h('div.al-field', {}, h('label.al-label', { for: c.id('where') }, 'Location'), h('div.srch-inp', {}, icon('map-pin', { size: 18 }), h('input.al-input', { id: c.id('where'), type: 'text', name: 'where', placeholder: 'Nairobi or remote', autocomplete: 'off' }))),
        h('div.al-field', {}, h('label.al-label', { for: c.id('type') }, 'Type'), h('select.al-select', { id: c.id('type'), name: 'type' }, ['Any type', 'Full time', 'Part time', 'Contract'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t)))),
        h('button.al-btn.al-btn--primary.al-btn--lg.srch-go', { type: 'submit' }, icon('search', { size: 18 }), 'Search jobs'))),
    css: `
      width: min(100%, 60rem); padding: clamp(1rem, 3vw, 1.5rem);
      .srch-fields { display: grid; gap: .9rem; align-items: end; } @media (min-width: 48em) { .srch-fields { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.2fr) minmax(0, .8fr) auto; } }
      .srch-inp { position: relative; } .srch-inp > .al-icon { position: absolute; inset-block-start: 50%; inset-inline-start: .9rem; translate: 0 -50%; color: var(--al-muted); pointer-events: none; } .srch-inp .al-input { padding-inline-start: 2.6rem; }
      .srch-go { width: 100%; justify-content: center; } @media (min-width: 48em) { .srch-go { width: auto; } }
    `,
    motion: RISE,
  },
  {
    id: 'search-docs-dialog', name: 'Docs search dialog',
    blurb: 'A documentation search: a header button with a slash-key hint opens a native popover dialog showing results grouped by section, each hit with a hash icon and its page path. Esc closes it.',
    tags: ['search', 'dialog', 'docs', 'popover'],
    build: (c) => h('div', {},
      h('button.srch-trigger', { type: 'button', popovertarget: c.id('dialog') }, icon('search', { size: 18 }), h('span', {}, 'Search docs'), h('span.srch-keys', {}, kbd('/'))),
      h('div.al-pop.al-pop--top.srch-box', { id: c.id('dialog'), popover: 'auto', role: 'dialog', 'aria-label': 'Search the documentation' },
        h('form.srch-field', { role: 'search', action: '/docs/search', method: 'get' }, icon('search', { size: 20 }), h('label.al-sr', { for: c.id('q') }, 'Search the documentation'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', value: 'install', autocomplete: 'off' })),
        h('div.srch-groups', {}, DOCS.map(([sec, items], gi) => h('section', {}, h('h3.srch-gh2', {}, sec), h('ul.srch-rows', {}, items.map(([t, d], i) => h('li', {}, h('a.srch-hit', { href: `/docs/${slug(sec)}#${slug(t)}`, 'aria-current': gi === 0 && i === 0 ? 'true' : undefined }, icon('hash', { size: 18 }), h('span', {}, h('b', {}, t), h('small', {}, `${sec} › ${d}`))))))))),
        h('footer.srch-foot', {}, h('span', {}, kbd('↑', '↓'), 'navigate'), h('span', {}, kbd('↵'), 'open'), h('span', {}, kbd('Esc'), 'close')))),
    css: `
      display: grid; place-items: center; background: transparent;
      .srch-trigger { display: flex; align-items: center; gap: .6rem; width: min(100%, 20rem); min-height: 2.75rem; padding: 0 .75rem 0 .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-muted); font: inherit; text-align: start; cursor: pointer; transition: border-color .15s ease; }
      .srch-trigger:hover { border-color: var(--al-accent); } .srch-trigger:focus-visible { ${FOCUS} } .srch-trigger > span:first-of-type { flex: 1; }
      .srch-box { width: min(36rem, calc(100vw - 2rem)); }
      ${FIELD} ${HIT} ${KBD}
      .srch-groups { display: grid; gap: .25rem; max-height: 22rem; padding: .5rem; overflow-y: auto; } .srch-gh2 { margin: .6rem .6rem .3rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .srch-foot { display: flex; flex-wrap: wrap; gap: .4rem 1.1rem; padding: .7rem 1rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-muted); font-size: .8125rem; } .srch-foot > span { display: inline-flex; align-items: center; gap: .4rem; }
      .srch-keys { display: inline-flex; gap: .25rem; }
    `,
  },
];
