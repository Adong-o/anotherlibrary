import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { brand, themeToggle } from '../engine/parts.mjs';

const HREFS = ['/product', '/pricing', '/changelog', '/docs', '/about', '/careers', '/blog', '/contact', '/help', '/guides', '/status', '/community', '/privacy', '/terms', '/security', '/licenses'];
const link = (i) => h('a.al-link.al-link--plain', { href: HREFS[i % HREFS.length] }, T.nav(i));
const col = (title, k) => h('nav.foot-col', { 'aria-label': title }, h('h3.foot-h', {}, title), h('ul.foot-list', {}, [0, 1, 2, 3].map((j) => h('li', {}, link(k * 4 + j)))));
const socials = () => h('ul.foot-social', { 'aria-label': 'Follow' }, [['rss', 'RSS feed', '/feed'], ['mail', 'Email', '/contact'], ['globe', 'Website', '/'], ['send', 'Updates', '/subscribe']].map(([ic, l, hr]) => h('li', {}, h('a.al-btn.al-btn--ghost.al-btn--icon', { href: hr, 'aria-label': l }, icon(ic)))));
const legal = () => h('p.al-small.al-muted', {}, `© 2026 ${T.brand}. All rights reserved.`);
const HEAD = ['Product', 'Company', 'Resources', 'Legal'];
const BASE = `
  .foot-h { margin: 0 0 .75rem; font-size: .8125rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--al-muted); }
  .foot-col { min-width: 0; }
  .foot-list, .foot-social { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; }
  .foot-social { display: flex; flex-wrap: wrap; gap: .25rem; }
`;

export default [
  {
    id: 'footer-columns', name: 'Brand and four link columns',
    blurb: 'The classic sitemap footer: brand and tagline on the left, four labelled link columns, then a hairline and a bottom bar with legal text and icon links.',
    tags: ['sitemap', 'columns', 'links'],
    build: () => h('footer', {}, h('div.al-container.foot-inner', {},
      h('div.foot-top', {}, h('div.foot-about', {}, brand(), h('p.al-muted', {}, T.p(1))), h('div.foot-cols', {}, HEAD.map(col))),
      h('div.foot-base', {}, legal(), socials()))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; border-top: var(--al-hair) solid var(--al-border);
      .foot-inner { display: grid; gap: 2.5rem; }
      .foot-top { display: grid; gap: 2.5rem; }
      @media (min-width: 56em) { .foot-top { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 4rem; } }
      .foot-about { display: grid; gap: 1rem; align-content: start; max-width: 22rem; }
      .foot-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; }
      @media (min-width: 40em) { .foot-cols { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .foot-base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      ${BASE}
    `,
  },
  {
    id: 'footer-minimal', name: 'One line',
    blurb: 'The smallest honest footer: brand, a short row of links and the copyright on one wrapping line, for single-page sites and tools.',
    tags: ['minimal', 'single-row', 'compact'],
    build: () => h('footer', {}, h('div.al-container.foot-row', {}, brand(), h('nav.foot-inline', { 'aria-label': 'Footer' }, [0, 1, 2, 3].map((i) => link(i))), legal())),
    css: `
      padding-block: 1.75rem; border-top: var(--al-hair) solid var(--al-border);
      .foot-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; }
      .foot-inline { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; }
    `,
  },
  {
    id: 'footer-newsletter', name: 'Newsletter and link columns',
    blurb: 'A left column with a short pitch and an inline email form beside three link columns, finished with a quiet legal row: the footer that also collects subscribers.',
    tags: ['newsletter', 'form', 'columns'],
    build: (c) => h('footer', {}, h('div.al-container.foot-inner', {},
      h('div.foot-top', {},
        h('div.foot-about', {}, brand(), h('h2.al-h4', {}, T.h3(2)), h('p.al-muted', {}, T.p(0)),
          h('form.al-inline-form', { action: '/subscribe', method: 'post' }, h('label.al-sr', { for: c.id('mail') }, 'Email address'),
            h('input.al-input', { id: c.id('mail'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Subscribe'))),
        h('div.foot-cols', {}, HEAD.slice(0, 3).map(col))),
      h('div.foot-base', {}, legal(), socials()))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface-2);
      .foot-inner { display: grid; gap: 2.5rem; }
      .foot-top { display: grid; gap: 2.5rem; }
      @media (min-width: 56em) { .foot-top { grid-template-columns: minmax(0, 1.2fr) minmax(0, 1.5fr); gap: 4rem; } }
      .foot-about { display: grid; gap: .9rem; align-content: start; max-width: 28rem; }
      .foot-about h2 { margin: .5rem 0 0; }
      .foot-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; }
      @media (min-width: 40em) { .foot-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .foot-base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      ${BASE}
    `,
  },
  {
    id: 'footer-wordmark', name: 'Giant wordmark',
    blurb: 'Links and legal sit in a tidy row above an oversized brand wordmark that bleeds across the full width: a confident closing statement for portfolios and studios.',
    tags: ['wordmark', 'typographic', 'bold'],
    build: () => h('footer', {}, h('div.al-container.foot-inner', {},
      h('div.foot-top', {}, h('nav.foot-inline', { 'aria-label': 'Footer' }, [0, 1, 2, 3, 4].map((i) => link(i))), legal()),
      h('p.foot-mark', { 'aria-hidden': 'true' }, T.brand))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4rem) 0; border-top: var(--al-hair) solid var(--al-border); overflow: hidden;
      .foot-inner { display: grid; gap: 1.5rem; }
      .foot-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; }
      .foot-inline { display: flex; flex-wrap: wrap; gap: .5rem 1.5rem; }
      .foot-mark { margin: 0; font-family: var(--al-font-display); font-weight: var(--al-h-weight); letter-spacing: -.05em; line-height: .8; font-size: clamp(4rem, 21vw, 17rem); white-space: nowrap; overflow: hidden; color: var(--al-fg); translate: -.04em .12em; }
    `,
    motion: `.foot-mark { animation: rise 1s cubic-bezier(.2, .7, .2, 1) both; }`,
  },
  {
    optional: ['foot-h', 'foot-list', 'foot-col'],
    id: 'footer-centered', name: 'Centered stack',
    blurb: 'Everything on the centre line: brand, a one-sentence promise, a wrapping link row, icon links and the legal line: simple, symmetrical and easy to theme.',
    tags: ['centered', 'symmetrical', 'icons'],
    build: () => h('footer', {}, h('div.al-container.al-container--narrow.foot-stack', {}, brand(), h('p.al-muted', {}, T.p(3)), h('nav.foot-inline', { 'aria-label': 'Footer' }, [0, 1, 2, 3, 4, 5].map((i) => link(i))), socials(), legal())),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4rem); border-top: var(--al-hair) solid var(--al-border);
      .foot-stack { display: grid; gap: 1.25rem; justify-items: center; text-align: center; }
      .foot-inline { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem 1.5rem; }
      ${BASE}
      .foot-social { justify-content: center; }
    `,
  },
  {
    optional: ['foot-social'],
    id: 'footer-theme-switch', name: 'Columns with theme and language',
    blurb: 'Link columns plus a bottom bar that carries the light and dark switch and a language select, for products that let people tune their view.',
    tags: ['theme-toggle', 'language', 'columns'],
    build: (c) => h('footer', {}, h('div.al-container.foot-inner', {},
      h('div.foot-top', {}, brand(), h('div.foot-cols', {}, HEAD.slice(0, 3).map(col))),
      h('div.foot-base', {}, legal(),
        h('div.foot-tools', {}, h('label.al-sr', { for: c.id('lang') }, 'Language'),
          h('select.al-select', { id: c.id('lang'), name: 'lang' }, ['English', 'Deutsch', 'Español', 'Français'].map((l) => h('option', {}, l))), themeToggle())))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4rem) 1.5rem; border-top: var(--al-hair) solid var(--al-border);
      .foot-inner { display: grid; gap: 2.5rem; }
      .foot-top { display: grid; gap: 2rem; align-items: start; }
      @media (min-width: 56em) { .foot-top { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 4rem; } }
      .foot-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; }
      @media (min-width: 40em) { .foot-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .foot-base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      .foot-tools { display: flex; align-items: center; gap: .5rem; }
      .foot-tools .al-select { width: auto; }
      ${BASE}
    `,
  },
];
