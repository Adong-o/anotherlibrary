// Subscribe: repeat orders and the email list, the two ways a shop keeps people coming back.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { EASE, prod, pic, money, head, HEAD_CSS } from './_shop-kit.mjs';

const PERKS = ['Free shipping on every box', 'Skip or change the next box in two clicks', 'Cancel any time, no questions asked'];
const EVERY = [4, 6, 8];

export default [
  {
    id: 'shop-subscribe-plan', name: 'Subscribe and save picker', anchor: 'subscribe',
    blurb: 'A product photograph beside a one-time or subscribe choice. Pick subscribe and a frequency row opens, the price drops by fifteen percent, the button changes to match and the next delivery date follows the frequency, all without a script.',
    tags: ['subscribe', 'subscription', 'plan', 'frequency', 'price', 'radio', 'save', 'interactive', 'motion'], h: 900,
    build: (c) => {
      const buy = c.id('buy'); const every = c.id('every');
      const p = prod(2); const sub = Math.round(p.price * 0.85);
      return h('section', {},
        h('div.al-container', {},
          h('div.shop-sp', {},
            h('div.shop-sp__media', {},
              pic(2, { ratio: '4 / 5', cls: 'shop-sp__ph', sizes: '(min-width: 48em) 45vw, 92vw', w: 1000 }),
              h('span.shop-sp__tag', { 'aria-hidden': 'true' }, icon('rotate-ccw', { size: 18 }), 'Save 15%')),
            h('div.shop-sp__panel', {},
              head('Subscribe and save', 'Your favourites, on repeat', `${p.name}, delivered when you need it. Change it, skip it or stop it whenever you like.`),
              h('fieldset.shop-sp__opts', {}, h('legend.al-sr', {}, 'How would you like it?'),
                h('label.shop-sp__opt', {}, h('input', { type: 'radio', name: buy, value: 'sub', checked: true }),
                  h('span.shop-sp__card', {}, h('span.shop-sp__dot', { 'aria-hidden': 'true' }),
                    h('span.shop-sp__what', {}, h('b', {}, 'Subscribe and save 15%'), h('small', {}, 'Every 4, 6 or 8 weeks')),
                    h('span.shop-sp__cost', {}, h('b', {}, money(sub)), h('s', {}, money(p.price))))),
                h('label.shop-sp__opt', {}, h('input', { type: 'radio', name: buy, value: 'once' }),
                  h('span.shop-sp__card', {}, h('span.shop-sp__dot', { 'aria-hidden': 'true' }),
                    h('span.shop-sp__what', {}, h('b', {}, 'One time'), h('small', {}, 'Just this once')),
                    h('span.shop-sp__cost', {}, h('b', {}, money(p.price)))))),
              h('div.shop-sp__reveal', {},
                h('fieldset.shop-sp__every', {}, h('legend.shop-sp__lg', {}, 'Deliver every'),
                  EVERY.map((n, k) => h('label.shop-sp__chip', {}, h('input', { type: 'radio', name: every, value: String(n), checked: k === 0 }), h('span', {}, `${n} weeks`))),
                  h('p.shop-sp__next', {}, icon('truck', { size: 18 }),
                    EVERY.map((n) => h('span', { class: `shop-sp__when shop-sp__when--${n}` }, `Your second box ships in ${n} weeks`))))),
              h('ul.shop-sp__perks', {}, PERKS.map((t) => h('li', {}, icon('check', { size: 18 }), t))),
              h('a.al-btn.al-btn--primary.al-btn--lg.shop-sp__go', { href: '#cart' },
                h('span.shop-sp__c1', {}, `Subscribe · ${money(sub)}`), h('span.shop-sp__c0', {}, `Add to bag · ${money(p.price)}`), icon('arrow-right', { size: 18 })),
              h('p.shop-sp__fine', {}, 'Ships in two working days. Prices include tax.')))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .shop-sp { display: grid; gap: clamp(1.5rem, 5vw, 4rem); align-items: center; }
      .shop-sp__media { position: relative; }
      .shop-sp__ph { border-radius: var(--al-radius); }
      .shop-sp__tag { position: absolute; inset-block-start: 1rem; inset-inline-end: 1rem; z-index: 2; display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding-inline: 1rem; border-radius: var(--al-radius-chip); background: var(--al-accent); color: var(--al-accent-fg); font-weight: 800; box-shadow: var(--al-shadow-sm); }
      .shop-sp__panel { display: grid; gap: 1.25rem; min-width: 0; }
      .shop-sp__panel .shop-head { margin-bottom: 0; }
      .shop-sp__opts { display: grid; gap: .75rem; min-width: 0; margin: 0; padding: 0; border: 0; }
      .shop-sp__opt { position: relative; display: block; cursor: pointer; }
      .shop-sp__opt input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-sp__card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .9rem; padding: 1rem 1.15rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-bg); transition: border-color .25s ease, box-shadow .25s ease, background .25s ease; }
      .shop-sp__opt:hover .shop-sp__card { border-color: var(--al-fg); }
      .shop-sp__opt:has(input:checked) .shop-sp__card { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: 0 0 0 .125rem var(--al-accent); }
      .shop-sp__opt:has(input:focus-visible) .shop-sp__card { outline: .1875rem solid var(--al-ring); outline-offset: .25rem; }
      .shop-sp__dot { display: grid; place-items: center; width: 1.375rem; aspect-ratio: 1; border: .125rem solid var(--al-border-strong); border-radius: 50%; transition: border-color .25s ease; }
      .shop-sp__dot::after { content: ''; width: .6875rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); scale: 0; transition: scale .3s cubic-bezier(.3, 1.6, .5, 1); }
      .shop-sp__opt:has(input:checked) .shop-sp__dot { border-color: var(--al-accent); }
      .shop-sp__opt:has(input:checked) .shop-sp__dot::after { scale: 1; }
      .shop-sp__what { display: grid; gap: .1rem; min-width: 0; }
      .shop-sp__what small { color: var(--al-muted); font-size: .875rem; }
      .shop-sp__cost { display: inline-flex; align-items: baseline; gap: .5rem; }
      .shop-sp__cost b { font: 800 1.375rem/1 var(--al-font-display); }
      .shop-sp__cost s { color: var(--al-muted); font-size: .9375rem; }
      .shop-sp__reveal { display: grid; grid-template-rows: 1fr; transition: grid-template-rows .45s ${EASE}, opacity .3s ease; }
      .shop-sp__every { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; min-width: 0; min-height: 0; margin: 0; padding: 0; overflow: hidden; border: 0; }
      .shop-sp__lg { float: left; width: 100%; padding: 0; margin-bottom: .1rem; font-size: .875rem; font-weight: 700; }
      .shop-sp__chip { position: relative; }
      .shop-sp__chip input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-sp__chip span { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); font-weight: 600; transition: background .25s ease, color .25s ease; }
      .shop-sp__chip input:checked + span { background: var(--al-fg); border-color: var(--al-fg); color: var(--al-bg); }
      .shop-sp__chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-sp__next { display: flex; align-items: center; gap: .5rem; width: 100%; margin: .35rem 0 0; color: var(--al-muted); font-size: .9375rem; }
      .shop-sp__when { display: none; }
      &:has(input[value="4"]:checked) .shop-sp__when--4, &:has(input[value="6"]:checked) .shop-sp__when--6, &:has(input[value="8"]:checked) .shop-sp__when--8 { display: inline; }
      .shop-sp__perks { display: grid; gap: .55rem; margin: 0; padding: 0; list-style: none; }
      .shop-sp__perks li { display: flex; align-items: center; gap: .6rem; }
      .shop-sp__perks .al-icon { flex: none; color: var(--al-success); }
      .shop-sp__go { position: relative; justify-content: center; overflow: hidden; }
      .shop-sp__c0 { display: none; }
      &:has(input[value="once"]:checked) .shop-sp__c1 { display: none; }
      &:has(input[value="once"]:checked) .shop-sp__c0 { display: inline; }
      &:has(input[value="once"]:checked) .shop-sp__reveal { grid-template-rows: 0fr; opacity: 0; }
      .shop-sp__fine { margin: 0; color: var(--al-muted); font-size: .875rem; }
      @media (min-width: 48em) { .shop-sp { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
    `,
    motion: `
      .shop-sp__media { animation: pop .9s ${EASE} both; }
      .shop-sp__tag { animation: float 4s ease-in-out infinite; }
      .shop-sp__panel > * { animation: rise .8s ${EASE} both; }
      .shop-sp__panel > :nth-child(2) { animation-delay: .1s; } .shop-sp__panel > :nth-child(3) { animation-delay: .2s; } .shop-sp__panel > :nth-child(4) { animation-delay: .3s; } .shop-sp__panel > :nth-child(5) { animation-delay: .4s; } .shop-sp__panel > :nth-child(6) { animation-delay: .5s; }
      .shop-sp__perks li { animation: slide-in .6s ${EASE} both; }
      .shop-sp__perks li:nth-child(2) { animation-delay: .1s; } .shop-sp__perks li:nth-child(3) { animation-delay: .2s; }
      .shop-sp__go::after { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 30%, color-mix(in oklab, var(--al-accent-fg) 30%, transparent) 50%, transparent 70%) 150% 0 / 250% 100% no-repeat; animation: sheen 3.5s ease-in-out infinite; pointer-events: none; }`,
  },

  {
    id: 'shop-subscribe-ticket', name: 'Discount ticket with sign-up', anchor: 'newsletter',
    blurb: 'A coupon shaped ticket with notches, a dashed tear line and "10% off your first order", beside a short pitch and an email field. The ticket sways gently and a light sweeps across it.',
    tags: ['newsletter', 'discount', 'coupon', 'ticket', 'email', 'signup', 'first-order', 'motion'], h: 520,
    build: (c) => h('section', {},
      h('div.al-container', {},
        h('div.shop-st', {},
          h('div.shop-st__ticket', { 'aria-hidden': 'true' },
            h('div.shop-st__main', {}, h('p.shop-st__big', {}, h('b', {}, '10'), h('span', {}, '%')), h('p.shop-st__sm', {}, 'off your first order')),
            h('div.shop-st__stub', {}, h('span', {}, 'Welcome'), icon('gift', { size: 28 }))),
          h('div.shop-st__copy', {},
            h('h2.al-h2', {}, 'Join the list, take 10% off'),
            h('p.al-lead', {}, 'New arrivals, restocks and the odd sale, one email every other week. Your code arrives in the first one.'),
            h('form.al-inline-form.shop-st__form', { action: '/subscribe', method: 'post' },
              h('label.al-sr', { for: c.id('email') }, 'Email address'),
              h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }),
              h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Get my 10%', icon('arrow-right', { size: 18 }))),
            h('p.shop-st__fine', {}, 'No spam, and you can leave with one click.'))))),
    css: `
      padding-block: var(--al-section-y);
      .shop-st { display: grid; gap: clamp(1.5rem, 5vw, 3.5rem); align-items: center; }
      .shop-st__ticket { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; min-height: 11rem; overflow: hidden; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); rotate: -2deg; mask: radial-gradient(circle .9rem at 0 50%, transparent 98%, var(--al-fg)) left / 51% 100% no-repeat, radial-gradient(circle .9rem at 100% 50%, transparent 98%, var(--al-fg)) right / 51% 100% no-repeat; }
      .shop-st__ticket::before { content: ''; position: absolute; inset: 0; background: linear-gradient(100deg, transparent 35%, color-mix(in oklab, var(--al-accent-fg) 26%, transparent) 50%, transparent 65%) 150% 0 / 250% 100% no-repeat; pointer-events: none; }
      .shop-st__main { display: grid; align-content: center; gap: .2rem; padding: clamp(1.25rem, 4vw, 2rem) clamp(1.25rem, 4vw, 2rem) clamp(1.25rem, 4vw, 2rem) clamp(1.75rem, 5vw, 2.75rem); }
      .shop-st__main > * { margin: 0; }
      .shop-st__big { display: flex; align-items: flex-start; font: 800 clamp(4.5rem, 3rem + 7vw, 8rem)/.85 var(--al-font-display); letter-spacing: -.06em; }
      .shop-st__big span { margin-top: .1em; font-size: .45em; letter-spacing: 0; }
      .shop-st__sm { font-size: 1.0625rem; font-weight: 700; }
      .shop-st__stub { display: grid; place-content: center; justify-items: center; gap: .6rem; min-width: clamp(5.5rem, 18vw, 8rem); padding-inline: 1rem; border-inline-start: .1875rem dashed currentColor; }
      .shop-st__stub span { font-size: .8125rem; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; writing-mode: vertical-rl; rotate: 180deg; }
      .shop-st__copy { display: grid; gap: 1rem; justify-items: start; min-width: 0; }
      .shop-st__copy > * { margin: 0; }
      .shop-st__form { width: min(100%, 32rem); }
      .shop-st__fine { color: var(--al-muted); font-size: .875rem; }
      @media (min-width: 62em) { .shop-st { grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); } }
    `,
    motion: `
      .shop-st__ticket { animation: shop-st-sway 6s ease-in-out infinite; }
      .shop-st__ticket::before { animation: sheen 4s ease-in-out infinite; }
      .shop-st__copy > * { animation: rise .8s ${EASE} both; }
      .shop-st__copy > :nth-child(2) { animation-delay: .1s; } .shop-st__copy > :nth-child(3) { animation-delay: .2s; } .shop-st__copy > :nth-child(4) { animation-delay: .3s; }
      @keyframes shop-st-sway { 0%, 100% { rotate: -2deg; } 50% { rotate: 1deg; translate: 0 -.4rem; } }`,
  },
];
