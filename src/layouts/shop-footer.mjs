// Shop footers: where people look for the answers that decide whether they buy (shipping, returns, how to pay) and a way to stay in touch.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { brand } from '../engine/parts.mjs';
import { EASE } from './_shop-kit.mjs';

const COLS = [
  ['Shop', [['Shop all', '#shop'], ['Collections', '#collections'], ['Offers', '#offers'], ['Your bag', '#cart']]],
  ['Help', [['Shipping', '#help'], ['Returns', '#help'], ['Sizing and care', '#help'], ['Contact us', `mailto:${T.email}`]]],
  ['Join in', [['Reviews', '#reviews'], ['Newsletter', '#newsletter'], ['Subscribe and save', '#subscribe']]],
];
const PAY = ['Cards', 'PayPal', 'Apple Pay', 'Google Pay'];
const col = ([title, items]) => h('nav.shop-fc__col', { 'aria-label': title }, h('h3.shop-fc__h', {}, title), h('ul', {}, items.map(([t, href]) => h('li', {}, h('a', { href }, t)))));
const pay = () => h('ul.shop-fc__pay', { 'aria-label': 'Ways to pay' }, PAY.map((t) => h('li', {}, t)));

export default [
  {
    id: 'shop-footer-columns', name: 'Shop footer with help columns and payments',
    blurb: 'The brand and a promise on the left, three columns of links to the shop, to help with shipping and returns and to the reviews and sign up, then the ways to pay, a secure checkout note and a link back to the top.',
    tags: ['footer', 'links', 'help', 'payments', 'columns', 'sitemap'], h: 520,
    build: () => h('footer', {},
      h('div.al-container.shop-fc', {},
        h('div.shop-fc__top', {},
          h('div.shop-fc__about', {}, brand(), h('p.shop-fc__line', {}, 'Made in small batches and sent out within two working days. If something is not right, we will fix it.')),
          h('div.shop-fc__cols', {}, COLS.map(col))),
        h('div.shop-fc__mid', {}, pay(), h('p.shop-fc__secure', {}, icon('lock', { size: 16 }), 'Secure checkout. Free returns within 30 days.')),
        h('div.shop-fc__base', {}, h('p', {}, `© 2026 ${T.brand}. All rights reserved.`), h('a.al-link', { href: '#top' }, 'Back to top', icon('arrow-up', { size: 16 }))))),
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; border-top: var(--al-hair) solid var(--al-border);
      .shop-fc { display: grid; gap: 2rem; }
      .shop-fc__top { display: grid; gap: 2.5rem; }
      .shop-fc__about { display: grid; align-content: start; gap: 1rem; max-width: 24rem; }
      .shop-fc__line { margin: 0; color: var(--al-muted); }
      .shop-fc__cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; }
      .shop-fc__col ul { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
      .shop-fc__col a { display: inline-block; padding-block: .4rem; color: var(--al-muted); transition: color .2s ease, translate .25s ${EASE}; }
      .shop-fc__col a:hover { color: var(--al-fg); translate: .25rem 0; }
      .shop-fc__h { margin: 0 0 .5rem; font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
      .shop-fc__mid { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding-block: 1.25rem; border-block: var(--al-hair) solid var(--al-border); }
      .shop-fc__pay { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .shop-fc__pay li { display: inline-flex; align-items: center; min-height: 2rem; padding-inline: .8rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); font-size: .8125rem; font-weight: 700; }
      .shop-fc__secure { display: inline-flex; align-items: center; gap: .5rem; margin: 0; color: var(--al-muted); font-size: .875rem; }
      .shop-fc__base { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.5rem; color: var(--al-muted); font-size: .875rem; }
      .shop-fc__base p { margin: 0; }
      .shop-fc__base .al-link { display: inline-flex; align-items: center; gap: .4rem; }
      @media (min-width: 48em) { .shop-fc__cols { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      @media (min-width: 62em) { .shop-fc__top { grid-template-columns: minmax(0, .9fr) minmax(0, 1.5fr); gap: 4rem; } }
    `,
    motion: `
      .shop-fc__pay li { animation: rise .6s ${EASE} both; }
      .shop-fc__pay li:nth-child(2) { animation-delay: .06s; } .shop-fc__pay li:nth-child(3) { animation-delay: .12s; } .shop-fc__pay li:nth-child(4) { animation-delay: .18s; }`,
  },

  {
    id: 'shop-footer-wordmark', name: 'Dark footer with sign up and giant wordmark',
    blurb: 'An inverted footer: a short sign up pitch with an email field, three link columns, ways to pay, and the shop name set so large it spans the whole width and is cropped by the bottom edge.',
    tags: ['footer', 'dark', 'newsletter', 'wordmark', 'big-type', 'payments', 'links'], h: 640,
    build: (c) => {
      const name = String(T.brand || 'Shop');
      return h('footer', {},
        h('div.al-container.shop-fw', {},
          h('div.shop-fw__top', {},
            h('div.shop-fw__pitch', {}, h('h2.shop-fw__title', {}, 'Good things, delivered.'), h('p.shop-fw__lead', {}, 'New arrivals and restocks, one email every other week.')),
            h('form.shop-fw__form', { action: '/subscribe', method: 'post' },
              h('label.al-sr', { for: c.id('email') }, 'Email address'),
              h('input.shop-fw__input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }),
              h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Sign up', icon('arrow-right', { size: 18 })))),
          h('div.shop-fw__cols', {}, COLS.map(col)),
          h('div.shop-fw__mid', {}, pay(), h('p.shop-fw__secure', {}, icon('lock', { size: 16 }), 'Secure checkout. Free returns within 30 days.')),
          h('div.shop-fw__mark', { 'aria-hidden': 'true' }, h('span', { style: `--n: ${name.length}` }, name)),
          h('p.shop-fw__legal', {}, `© 2026 ${T.brand}. All rights reserved.`)));
    },
    css: `
      padding-block: clamp(2.5rem, 6vw, 4.5rem) 0; background: var(--al-fg); color: var(--al-bg); overflow: hidden;
      .shop-fw { display: grid; gap: 2.25rem; }
      .shop-fw__top { display: grid; gap: 1.5rem 3rem; align-items: end; }
      .shop-fw__pitch { display: grid; gap: .6rem; }
      .shop-fw__pitch > * { margin: 0; }
      .shop-fw__title { font: 800 clamp(2rem, 1.3rem + 3.2vw, 3.75rem)/1 var(--al-font-display); letter-spacing: -.04em; text-wrap: balance; }
      .shop-fw__lead { opacity: .75; }
      .shop-fw__form { display: flex; flex-wrap: wrap; gap: .6rem; }
      .shop-fw__input { flex: 1 1 14rem; min-width: 0; min-height: 3rem; padding-inline: 1rem; border: var(--al-hair) solid color-mix(in oklab, var(--al-bg) 40%, transparent); border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-bg) 10%, transparent); color: inherit; font: inherit; }
      .shop-fw__input::placeholder { color: color-mix(in oklab, var(--al-bg) 60%, transparent); }
      .shop-fw__input:focus-visible { outline: .125rem solid var(--al-accent); outline-offset: .125rem; }
      .shop-fw__cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1.5rem; padding-top: 2rem; border-top: var(--al-hair) solid color-mix(in oklab, var(--al-bg) 24%, transparent); }
      .shop-fw .shop-fc__col ul { display: grid; gap: .1rem; margin: 0; padding: 0; list-style: none; }
      .shop-fw .shop-fc__col a { display: inline-block; padding-block: .4rem; opacity: .75; transition: opacity .2s ease, translate .25s ${EASE}; }
      .shop-fw .shop-fc__col a:hover { opacity: 1; translate: .25rem 0; }
      .shop-fw .shop-fc__h { margin: 0 0 .5rem; font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
      .shop-fw__mid { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2rem; }
      .shop-fw .shop-fc__pay { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .shop-fw .shop-fc__pay li { display: inline-flex; align-items: center; min-height: 2rem; padding-inline: .8rem; border: var(--al-hair) solid color-mix(in oklab, var(--al-bg) 40%, transparent); border-radius: var(--al-radius-sm); font-size: .8125rem; font-weight: 700; }
      .shop-fw__secure { display: inline-flex; align-items: center; gap: .5rem; margin: 0; font-size: .875rem; opacity: .75; }
      .shop-fw__mark { container-type: inline-size; margin-top: .5rem; }
      .shop-fw__mark span { display: block; font: 800 min(22rem, calc(100cqw / (var(--n) * .5)))/.78 var(--al-font-display); letter-spacing: -.055em; white-space: nowrap; color: color-mix(in oklab, var(--al-bg) 14%, transparent); translate: 0 .12em; }
      .shop-fw__legal { margin: 0; padding-bottom: 1rem; font-size: .8125rem; opacity: .6; }
      @media (min-width: 48em) { .shop-fw__top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .shop-fw__cols { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
    motion: `
      .shop-fw__mark span { animation: rise 1.2s ${EASE} both .2s; }
      .shop-fw__title { animation: rise .8s ${EASE} both; }`,
  },
];
