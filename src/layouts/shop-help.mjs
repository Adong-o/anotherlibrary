// Help for shoppers: delivery, returns, sizing and care, answered before anyone has to ask.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { EASE, head, HEAD_CSS } from './_shop-kit.mjs';

const FACTS = [['2', 'days', 'to dispatch every order'], ['30', 'days', 'to return anything unworn'], ['$60', '', 'and shipping is free'], ['1', 'year', 'of repairs on what we make']];
const QA = [
  ['How long will my order take?', 'We dispatch within two working days. Standard delivery takes two to four days after that, and express takes one.'],
  ['Can I return something I have worn?', 'Please return things unworn and unwashed within 30 days. If something is faulty at any time, we will repair or replace it.'],
  ['Do you ship abroad?', 'Yes, to most countries in Europe and North America. Delivery takes five to nine working days and any duties are shown at checkout.'],
  ['How do I care for linen and ceramics?', 'Wash linen cool and hang it to dry. Our ceramics are dishwasher safe, but they last longest when washed by hand.'],
  ['Can I change or cancel my order?', 'Write to us within an hour of ordering and we will change it. After that it is already being packed.'],
];

const SHIP = [['Standard', '2 to 4 working days', 'Free over $60, otherwise $5'], ['Express', 'Next working day', '$12'], ['International', '5 to 9 working days', 'From $18']];
const STEPS = [['Tell us', 'Start a return from your order email, or write to us with your order number.'], ['Send it back', 'Use the free label in the parcel. Pack it the way it came.'], ['Get your refund', 'We refund the original payment within five working days of it arriving.']];
const SIZES = [['XS', '86', '70'], ['S', '92', '76'], ['M', '98', '82'], ['L', '104', '88'], ['XL', '110', '94']];
const CARE = [['droplets', 'Wash cool', 'Thirty degrees with like colours.'], ['wind', 'Hang to dry', 'It softens faster and lasts longer.'], ['shirt', 'Iron damp', 'A warm iron while it is still damp.'], ['package-open', 'Store folded', 'Away from direct sun.']];
const TABS = ['Shipping', 'Returns', 'Sizing', 'Care'];

export default [
  {
    id: 'shop-help-promises', name: 'Four promises with questions',
    blurb: 'Four large numbers for what the shop promises (two days, thirty days, free over sixty, a year of repairs) beside five questions that open one at a time, so the answers sit next to the reason to trust them.',
    tags: ['help', 'faq', 'shipping', 'returns', 'promises', 'stats', 'accordion', 'motion'], h: 800, anchor: 'help',
    build: (c) => {
      const grp = c.id('qa');
      return h('section', {},
        h('div.al-container', {},
          h('div.shop-hp', {},
            h('div.shop-hp__lead', {},
              head('Help', 'Shipping, returns and everything between', 'The short answers to what people ask before they order. For anything else, write to us and a person will reply the same day.'),
              h('ul.shop-hp__facts', {}, FACTS.map(([n, u, t], k) => h('li', { style: `--k: ${k}` }, h('p.shop-hp__n', {}, h('b', {}, n), u ? h('span', {}, u) : null), h('p.shop-hp__t', {}, t))))),
            h('div.shop-hp__qa', {}, QA.map(([q, a], k) => h('details.shop-hp__d', { name: grp, open: k === 0 }, h('summary', {}, q, icon('plus', { size: 20 })), h('p', {}, a)))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .shop-hp { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .shop-hp__lead { min-width: 0; }
      .shop-hp__facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; margin: 0; padding: 0; list-style: none; }
      .shop-hp__facts li { display: grid; align-content: space-between; gap: .5rem; min-height: 9rem; padding: clamp(1rem, 3vw, 1.5rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .4s ${EASE}, background .3s ease; }
      .shop-hp__facts li:hover { translate: 0 -.2rem; background: var(--al-accent-soft); }
      .shop-hp__facts p { margin: 0; }
      .shop-hp__n { display: flex; align-items: baseline; gap: .4rem; }
      .shop-hp__n b { font: 800 clamp(2.75rem, 2rem + 3vw, 4rem)/.9 var(--al-font-display); letter-spacing: -.05em; }
      .shop-hp__n span { color: var(--al-muted); font-weight: 700; }
      .shop-hp__t { color: var(--al-muted); font-size: .9375rem; }
      .shop-hp__qa { border-top: var(--al-hair) solid var(--al-border-strong); }
      .shop-hp__d { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .shop-hp__d summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.75rem; padding-block: .5rem; font: 700 1.0625rem/1.3 var(--al-font-display); list-style: none; cursor: pointer; }
      .shop-hp__d summary::-webkit-details-marker { display: none; }
      .shop-hp__d summary .al-icon { flex: none; transition: rotate .3s ${EASE}; }
      .shop-hp__d[open] summary .al-icon { rotate: 45deg; color: var(--al-accent-ink); }
      .shop-hp__d summary:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-hp__d p { margin: 0 0 1.25rem; max-width: 40rem; color: var(--al-muted); }
      @media (min-width: 62em) { .shop-hp { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
    `,
    motion: `
      .shop-hp__facts li { animation: pop .7s ${EASE} both; animation-delay: calc(.1s + var(--k) * .1s); }
      .shop-hp__d { animation: rise .7s ${EASE} both; }
      .shop-hp__d:nth-child(2) { animation-delay: .08s; } .shop-hp__d:nth-child(3) { animation-delay: .16s; } .shop-hp__d:nth-child(4) { animation-delay: .24s; } .shop-hp__d:nth-child(5) { animation-delay: .32s; }`,
  },

  {
    id: 'shop-help-tabs', name: 'Shipping, returns, sizing and care tabs',
    blurb: 'Four tabs (shipping, returns, sizing, care) that switch the panel without a script: delivery options with their cost, three steps to return something, a size chart and four care instructions with icons.',
    tags: ['help', 'tabs', 'shipping', 'returns', 'size-guide', 'care', 'table', 'interactive', 'motion'], h: 760, anchor: 'help',
    build: (c) => {
      const grp = c.id('tab');
      return h('section', {},
        h('div.al-container', {},
          head('Help', 'Everything about getting it, keeping it and sending it back', 'Pick a topic. If your question is not here, write to us.'),
          h('div.shop-ht', {},
            h('fieldset.shop-ht__tabs', {}, h('legend.al-sr', {}, 'Help topics'),
              TABS.map((t, k) => h('label.shop-ht__tab', {}, h('input', { type: 'radio', name: grp, value: String(k), checked: k === 0 }), h('span', {}, t)))),
            h('div.shop-ht__panels', {},
              h('div.shop-ht__panel', { 'data-i': '0' }, h('dl.shop-ht__ship', {}, SHIP.map(([n, when, cost]) => h('div', {}, h('dt', {}, n), h('dd.shop-ht__when', {}, when), h('dd.shop-ht__cost', {}, cost))))),
              h('div.shop-ht__panel', { 'data-i': '1' }, h('ol.shop-ht__steps', {}, STEPS.map(([t, d], k) => h('li', { style: `--k: ${k}` }, h('b', {}, t), h('span', {}, d))))),
              h('div.shop-ht__panel', { 'data-i': '2' }, h('table.shop-ht__table', {},
                h('caption.al-sr', {}, 'Size chart in centimetres'),
                h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Size'), h('th', { scope: 'col' }, 'Chest'), h('th', { scope: 'col' }, 'Waist'))),
                h('tbody', {}, SIZES.map(([s, ch, w]) => h('tr', {}, h('th', { scope: 'row' }, s), h('td', {}, ch), h('td', {}, w)))))),
              h('div.shop-ht__panel', { 'data-i': '3' }, h('ul.shop-ht__care', {}, CARE.map(([ic, t, d], k) => h('li', { style: `--k: ${k}` }, icon(ic, { size: 28 }), h('b', {}, t), h('span', {}, d)))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${[0, 1, 2, 3].map((k) => `&:has(input[value="${k}"]:checked) .shop-ht__panel[data-i="${k}"] { display: block; }`).join('\n      ')}
      .shop-ht { display: grid; gap: 1.25rem; max-width: 56rem; }
      .shop-ht__panels { min-width: 0; }
      .shop-ht__tabs { display: flex; flex-wrap: wrap; gap: .25rem; min-width: 0; margin: 0; padding: .3rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); width: max-content; max-width: 100%; }
      .shop-ht__tab { position: relative; }
      .shop-ht__tab input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
      .shop-ht__tab span { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: clamp(.75rem, 3vw, 1.25rem); border-radius: var(--al-radius-chip); font-weight: 700; transition: background .25s ease, color .25s ease; }
      .shop-ht__tab:hover span { background: var(--al-surface-2); }
      .shop-ht__tab input:checked + span { background: var(--al-fg); color: var(--al-bg); }
      .shop-ht__tab input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      .shop-ht__panel { display: none; padding: clamp(1.1rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .shop-ht__ship { display: grid; margin: 0; }
      .shop-ht__ship > div { display: grid; gap: .2rem .75rem; padding-block: 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .shop-ht__ship > div:first-child { padding-top: 0; }
      .shop-ht__ship > div:last-child { padding-bottom: 0; border-bottom: 0; }
      .shop-ht__ship dt { font: 700 1.125rem/1.2 var(--al-font-display); }
      .shop-ht__ship dd { margin: 0; }
      .shop-ht__when { color: var(--al-muted); }
      .shop-ht__cost { font-weight: 700; }
      .shop-ht__steps { display: grid; gap: 1.1rem; margin: 0; padding: 0; list-style: none; counter-reset: st; }
      .shop-ht__steps li { position: relative; display: grid; gap: .15rem; padding-inline-start: 3.25rem; counter-increment: st; }
      .shop-ht__steps li::before { content: counter(st); position: absolute; inset-inline-start: 0; inset-block-start: 0; display: grid; place-items: center; width: 2.25rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); font-weight: 800; }
      .shop-ht__steps b { font: 700 1.0625rem/1.3 var(--al-font-display); }
      .shop-ht__steps span { color: var(--al-muted); }
      .shop-ht__table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
      .shop-ht__table th, .shop-ht__table td { padding: .7rem .5rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: start; }
      .shop-ht__table thead th { color: var(--al-muted); font-size: .8125rem; letter-spacing: .08em; text-transform: uppercase; }
      .shop-ht__table tbody th { font-weight: 800; }
      .shop-ht__table tbody tr:hover { background: var(--al-accent-soft); }
      .shop-ht__care { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem 1rem; margin: 0; padding: 0; list-style: none; }
      .shop-ht__care li { display: grid; align-content: start; gap: .3rem; }
      .shop-ht__care .al-icon { color: var(--al-accent-ink); }
      .shop-ht__care b { font-weight: 700; }
      .shop-ht__care span { color: var(--al-muted); font-size: .9375rem; }
      @media (min-width: 36em) { .shop-ht__ship > div { grid-template-columns: 11rem 1fr auto; align-items: baseline; } .shop-ht__care { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
    `,
    motion: `
      ${[0, 1, 2, 3].map((k) => `&:has(input[value="${k}"]:checked) .shop-ht__panel[data-i="${k}"] { animation: fade .5s ease both; }`).join('\n      ')}
      .shop-ht__steps li { animation: slide-in .6s ${EASE} both; animation-delay: calc(var(--k) * .1s); }
      .shop-ht__care li { animation: rise .6s ${EASE} both; animation-delay: calc(var(--k) * .08s); }`,
  },
];
