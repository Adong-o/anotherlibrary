// Pricing sections (part 2). pricing.mjs re-exports these after its first layout.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { checkList } from '../engine/parts.mjs';

const head = (i, lead = true) => h('header.price-head', {}, h('h2.al-h2', {}, T.sec('pricing', i)), lead ? h('p.al-lead', {}, T.secLead('pricing', i)) : null);
const HEAD = '.price-head { display: grid; justify-items: center; gap: 1rem; text-align: center; } .price-head .al-lead { max-width: 36rem; margin: 0; }';
const amount = (v, per = '/ month') => h('p.price-amount', {}, h('span.price-cur', {}, '$'), h('span.price-num', {}, v), per ? h('span.al-muted.price-per', {}, per) : null);
const AMOUNT = `.price-amount { display: flex; align-items: baseline; gap: .15rem; margin: 0; }
      .price-num { font: var(--al-h-weight) clamp(2.25rem, 1.8rem + 2vw, 3.25rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .price-cur { align-self: flex-start; margin-top: .4rem; font-size: 1.25rem; font-weight: 600; }
      .price-per { margin-inline-start: .35rem; font-size: .9375rem; }`;
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; }`;
const btn = (label, primary, inverse) => h('a', { class: ['al-btn', 'al-btn--block', inverse ? 'al-btn--inverse' : primary ? 'al-btn--primary' : 'al-btn--secondary'], href: '#start' }, label);

// feature matrix for the comparison table: [group, [[feature, plan1, plan2, plan3]]]; true / false render as icons
const MATRIX = [
  ['Core', [['Projects', '3', 'Unlimited', 'Unlimited'], ['Storage', '1 GB', '100 GB', '1 TB'], ['Version history', '7 days', '90 days', 'Unlimited']]],
  ['Collaboration', [['Team members', '1', '10', 'Unlimited'], ['Guest access', false, true, true], ['Shared workspaces', false, true, true]]],
  ['Security', [['Two-step sign-in', true, true, true], ['SSO and SAML', false, false, true], ['Audit log', false, false, true]]],
];
const cell = (v, pop) => h('td', { class: pop ? 'price-pop' : undefined },
  v === true ? [icon('check', { size: 18, class: 'price-yes' }), h('span.al-sr', {}, 'Included')]
    : v === false ? [icon('minus', { size: 18, class: 'price-no' }), h('span.al-sr', {}, 'Not included')] : v);

const VOLUMES = [['10k', 'Up to 10,000 events a month', '0', 'Free forever'], ['50k', 'Up to 50,000 events a month', '29', 'About $0.58 per 1,000 events'], ['250k', 'Up to 250,000 events a month', '99', 'About $0.40 per 1,000 events'], ['1M', 'Up to 1,000,000 events a month', '249', 'About $0.25 per 1,000 events']];
const VOL_CSS = VOLUMES.map((_, i) => `.price-use__card:has(.price-r${i + 1}:checked) .price-o${i + 1} { display: grid; }`).join('\n      ');

const PACKAGES = [
  ['Essentials', 'From $1,200', '2 to 3 weeks', 'workspace', 2, ['Discovery workshop', 'Up to five pages', 'One round of revisions']],
  ['Standard', 'From $3,400', '4 to 6 weeks', 'office', 5, ['Everything in Essentials', 'Up to fifteen pages', 'Content and photo direction', 'Two rounds of revisions']],
  ['Complete', 'From $7,800', '8 to 12 weeks', 'interior', 3, ['Everything in Standard', 'Custom components', 'Launch support for 30 days', 'Three rounds of revisions']],
];

export default [
  {
    id: 'pricing-three-plain', name: 'Three plans, middle highlighted',
    blurb: 'Three equal plan cards without a billing toggle. The middle plan is filled with the accent tint, lifted and badged Most popular; each card has a price, a promise, one button and an inclusion list.',
    tags: ['tiers', 'highlighted', 'cards', 'simple'],
    build: () => h('section', {}, h('div.al-container.price-wrap', {}, head(2),
      h('div.price-grid', {}, [0, 1, 2].map((i) => {
        const t = T.tier(i); const pop = i === 1;
        return h('article', { class: ['al-card', 'price-card', pop && 'al-card--accent', pop && 'price-card--pop'] },
          h('header.price-card-head', {}, h('h3.al-h4', {}, t.name), pop ? h('span.price-flag', {}, 'Most popular') : null),
          amount(t.price[0]), h('p.al-muted.price-blurb', {}, t.blurb),
          btn(i === 0 ? 'Start for free' : `Choose ${t.name}`, pop, pop), checkList(t.features));
      })),
      h('p.al-small.al-muted.price-note', {}, 'Every plan includes a 14 day trial. Prices in USD, billed monthly.'))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .price-grid { display: grid; gap: 1.25rem; align-items: stretch; }
      @media (min-width: 56em) { .price-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } .price-card--pop { translate: 0 -.75rem; box-shadow: var(--al-shadow-lg); } }
      .price-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 1rem; min-width: 0; }
      .price-card-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; min-height: 1.75rem; }
      ${AMOUNT} .price-blurb { margin: 0; } .price-note { margin: 0; text-align: center; }
      .price-flag { padding: .15rem .65rem; border-radius: 999px; background: var(--al-accent-fg); color: var(--al-accent); font-size: .75rem; font-weight: 700; }
      .price-card--pop .al-check-list svg { color: currentColor; }
    `,
    motion: RISE('.price-card'),
  },
  {
    id: 'pricing-single-plan', name: 'One plan, everything included',
    blurb: 'One plan told with confidence: a two-column inclusion list and a money-back promise on the left, a filled price card with one big button and a sales link on the right.',
    tags: ['single-plan', 'guarantee', 'checklist', 'card'],
    build: () => h('section', {}, h('div.al-container.price-solo', {},
      h('div.price-solo__copy', {}, h('h2.al-h2', {}, T.sec('pricing', 0)), h('p.al-lead', {}, T.secLead('pricing', 3)),
        checkList([...T.tier(1).features, ...T.tier(2).features].slice(0, 6), { class: 'price-solo__list' }),
        h('p.price-guarantee', {}, icon('shield-check', { size: 20 }), h('span', {}, h('b', {}, '30 day money back. '), 'If it is not right for you, we refund every cent.'))),
      h('div.al-card.al-card--accent.price-solo__card', {},
        h('p.al-kicker', {}, 'Team plan'), amount('29'), h('p.al-muted.price-blurb', {}, 'Per team, billed monthly. Cancel anytime.'),
        h('a.al-btn.al-btn--inverse.al-btn--lg.al-btn--block', { href: '#start' }, 'Start 14 day trial', icon('arrow-right')),
        h('a.al-link.price-sales', { href: '#sales' }, 'Or talk to sales about annual billing')))),
    css: `
      padding-block: var(--al-section-y);
      .price-solo { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      @media (min-width: 56em) { .price-solo { grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); } }
      .price-solo__copy { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; }
      .price-solo__copy .al-lead { margin: 0; max-width: 32rem; }
      .price-solo__list { display: grid; gap: .6rem 2rem; margin: 0; padding: 0; }
      @media (min-width: 40em) { .price-solo__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .price-guarantee { display: flex; align-items: flex-start; gap: .7rem; margin: 0; color: var(--al-muted); }
      .price-guarantee svg { flex: none; margin-top: .1rem; color: var(--al-success); } .price-guarantee b { color: var(--al-fg); }
      .price-solo__card { display: grid; gap: 1rem; min-width: 0; padding: clamp(1.5rem, 4vw, 2.25rem); box-shadow: var(--al-shadow-lg); }
      .price-solo__card .al-kicker { margin: 0; } .price-blurb { margin: 0; } .price-sales { justify-self: center; color: inherit; font-size: .9375rem; }
      ${AMOUNT}
    `,
  },
  {
    id: 'pricing-four-tiers', name: 'Four tiers with enterprise',
    blurb: 'Four compact plan cards from Free to Enterprise: a two by two grid on tablets, one row of four on wide screens. The last card shows Custom pricing and a Contact sales button.',
    tags: ['tiers', 'enterprise', 'compact', 'four-columns'],
    build: () => h('section', {}, h('div.al-container.price-wrap', {}, head(2),
      h('div.price-grid', {}, [0, 1, 2, 3].map((i) => {
        const t = i < 3 ? T.tier(i) : { name: 'Enterprise', blurb: 'For organizations that need control.', features: ['SSO and SAML', 'Audit logs', 'Dedicated manager', 'Custom contract'] };
        return h('article', { class: ['al-card', 'price-card', i === 2 && 'price-card--pop'] },
          h('h3.al-h4', {}, t.name),
          i < 3 ? amount(t.price[0]) : h('p.price-amount', {}, h('span.price-num.price-custom', {}, 'Custom')),
          h('p.al-muted.price-blurb', {}, t.blurb),
          btn(i === 3 ? 'Contact sales' : i === 0 ? 'Start for free' : `Choose ${t.name}`, i === 2), checkList(t.features));
      })))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .price-grid { display: grid; gap: 1rem; }
      @media (min-width: 40em) { .price-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 72em) { .price-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .price-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .9rem; min-width: 0; padding: clamp(1.25rem, 3vw, 1.6rem); }
      .price-card--pop { border-color: var(--al-accent); box-shadow: 0 0 0 1px var(--al-accent); }
      .price-card .al-h4 { margin: 0; } .price-blurb { margin: 0; font-size: .9375rem; } .price-card .al-check-list { font-size: .9375rem; }
      ${AMOUNT}
      .price-custom { font-size: clamp(1.6rem, 1.3rem + 1vw, 2rem); }
    `,
  },
  {
    id: 'pricing-compare-table', name: 'Plan comparison table',
    blurb: 'A full feature matrix: plan names with price and button across the top, grouped rows with check, minus or value cells, the recommended column tinted. Scrolls inside its own frame on phones with a pinned first column.',
    tags: ['table', 'matrix', 'sticky-column', 'comparison'],
    build: () => h('section', {}, h('div.al-container.price-wrap', {}, head(1),
      h('div.price-scroll', { role: 'region', 'aria-label': 'Compare plans', tabindex: '0' },
        h('table.price-table', {},
          h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, h('span.al-sr', {}, 'Feature')),
            [0, 1, 2].map((i) => { const t = T.tier(i); return h('th', { scope: 'col', class: i === 1 ? 'price-pop' : undefined }, h('span.price-pname', {}, t.name), h('span.price-pprice', {}, `$${t.price[0]}`, h('small', {}, ' / month')), btn(i === 0 ? 'Start free' : 'Choose', i === 1)); }))),
          MATRIX.map(([group, rows]) => h('tbody', {},
            h('tr.price-group', {}, h('th', { scope: 'colgroup', colspan: '4' }, group)),
            rows.map(([name, ...vals]) => h('tr', {}, h('th', { scope: 'row' }, name), vals.map((v, i) => cell(v, i === 1)))))))))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } ${HEAD}
      .price-scroll { position: relative; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .price-scroll:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .price-table { width: 100%; min-width: 40rem; border-collapse: collapse; text-align: center; font-size: .9375rem; }
      .price-table th, .price-table td { padding: .85rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); vertical-align: middle; }
      .price-table thead th { padding-block: 1.25rem; vertical-align: bottom; font-weight: 600; }
      .price-table thead th:first-child, .price-table tbody th[scope="row"] { position: sticky; inset-inline-start: 0; z-index: 1; background: var(--al-surface); text-align: start; }
      .price-table tbody th[scope="row"] { font-weight: 500; min-width: 9rem; }
      .price-group th { padding-block: .6rem; background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; letter-spacing: .08em; text-align: start; text-transform: uppercase; }
      .price-pop { background: var(--al-accent-soft); }
      .price-pname { display: block; font-size: 1.0625rem; } .price-pprice { display: block; margin: .15rem 0 .75rem; font-size: 1.5rem; font-weight: 700; } .price-pprice small { color: var(--al-muted); font-size: .8125rem; font-weight: 400; }
      .price-yes { color: var(--al-accent); } .price-no { color: var(--al-border-strong); }
      .price-table tbody:last-child tr:last-child th, .price-table tbody:last-child tr:last-child td { border-bottom: 0; }
    `,
  },
  {
    id: 'pricing-usage-steps', name: 'Usage-based volume picker',
    blurb: 'Choose a monthly volume from four pill options; the price, the unit rate and the note change instantly with no JavaScript, above one button and a short inclusion list.',
    tags: ['usage-based', 'radio', 'calculator', 'css-only'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.price-wrap', {}, head(1),
      h('div.al-card.price-use__card', {},
        h('fieldset.price-vol', {}, h('legend.al-label', {}, 'Monthly volume'),
          h('div.price-vol__opts', {}, VOLUMES.map(([v], i) => h('label.price-vol__opt', {}, h(`input.al-sr.price-r${i + 1}`, { type: 'radio', name: c.id('volume'), value: v, checked: i === 1 }), h('span', {}, v))))),
        h('div.price-use__out', { 'aria-live': 'polite' }, VOLUMES.map(([, desc, price, note], i) => h(`div.price-o${i + 1}`, {}, h('p.al-muted', {}, desc), amount(price), h('p.al-small.al-muted', {}, note)))),
        h('a.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { href: '#start' }, 'Start building', icon('arrow-right')),
        checkList(['Every feature at every volume', 'Overage billed at the same rate', 'Change your volume anytime'])))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } ${HEAD}
      .price-use__card { display: grid; gap: 1.5rem; padding: clamp(1.25rem, 4vw, 2rem); box-shadow: var(--al-shadow); }
      .price-vol { display: grid; gap: .75rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      .price-vol__opts { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .5rem; }
      .price-vol__opt { display: grid; place-items: center; min-height: 2.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
      .price-vol__opt:hover { background: var(--al-surface-2); }
      .price-vol__opt:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .price-vol__opt:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .price-use__out > * { display: none; gap: .35rem; justify-items: start; } .price-use__out p { margin: 0; }
      ${VOL_CSS}
      ${AMOUNT}
    `,
  },
  {
    id: 'pricing-rows', name: 'Plans as rows',
    blurb: 'Plans as a divided list: name and one-line summary, price and a button on each row, with the recommended row tinted. Reads like a menu and fits narrow containers and sidebars.',
    tags: ['list', 'rows', 'compact', 'narrow'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.price-wrap', {}, head(0),
      h('ul.price-list', {}, [0, 1, 2].map((i) => {
        const t = T.tier(i); const pop = i === 1;
        return h('li', { class: ['price-row', pop && 'price-row--pop'] },
          h('div.price-row__main', {}, h('h3.al-h4', {}, t.name, pop ? h('span.al-badge.al-badge--accent', {}, 'Popular') : null), h('p.al-muted', {}, t.blurb)),
          h('p.price-row__price', {}, h('b', {}, `$${t.price[0]}`), h('span.al-small.al-muted', {}, ' / month')),
          h('a', { class: ['al-btn', pop ? 'al-btn--primary' : 'al-btn--secondary'], href: '#start' }, i === 0 ? 'Start free' : 'Choose'));
      })))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } ${HEAD}
      .price-list { display: grid; margin: 0; padding: 0; overflow: hidden; list-style: none; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .price-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .75rem 1.25rem; padding: clamp(1rem, 3vw, 1.5rem); }
      .price-row + .price-row { border-top: var(--al-hair) solid var(--al-border); }
      .price-row--pop { background: var(--al-accent-soft); }
      .price-row__main { grid-column: 1 / -1; min-width: 0; } .price-row__main .al-h4 { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; margin: 0 0 .25rem; } .price-row__main p { margin: 0; }
      .price-row__price { margin: 0; font-size: 1.5rem; } .price-row__price b { font-weight: 700; letter-spacing: -.02em; }
      @media (min-width: 40em) { .price-row { grid-template-columns: minmax(0, 1fr) auto auto; } .price-row__main { grid-column: auto; } .price-row__price { min-width: 7rem; text-align: end; } }
    `,
  },
  {
    id: 'pricing-service-packages', name: 'Service packages with deposit',
    blurb: 'Three project packages for a service business: a photo, a starting price, a timeline, what is included and a button, with a deposit and payment note underneath.',
    tags: ['packages', 'photo', 'service', 'deposit'],
    build: () => h('section', {}, h('div.al-container.price-wrap', {}, head(3),
      h('div.price-grid', {}, PACKAGES.map(([name, price, time, theme, n, items], i) => h('article', { class: ['al-card', 'price-card', i === 1 && 'price-card--pop'] },
        photo({ theme, n, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '(min-width: 56em) 30vw, 100vw' }),
        h('div.price-card__body', {},
          h('h3.al-h4', {}, name), h('p.price-from', {}, price),
          h('p.price-time', {}, icon('clock', { size: 16 }), time),
          checkList(items), btn('Request this package', i === 1))))),
      h('p.price-deposit', {}, icon('info', { size: 18 }), h('span', {}, '30% deposit to start, the balance on delivery. The price is fixed once we finish the discovery workshop.')))),
    css: `
      padding-block: var(--al-section-y);
      .price-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } ${HEAD}
      .price-grid { display: grid; gap: 1.25rem; align-items: stretch; }
      @media (min-width: 56em) { .price-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .price-card { display: grid; grid-template-rows: auto 1fr; min-width: 0; padding: 0; overflow: hidden; }
      .price-card--pop { border-color: var(--al-accent); box-shadow: 0 0 0 1px var(--al-accent); }
      .price-card__body { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .85rem; padding: clamp(1.1rem, 3vw, 1.5rem); }
      .price-card .al-h4 { margin: 0; }
      .price-from { margin: 0; font: var(--al-h-weight) clamp(1.6rem, 1.3rem + 1.4vw, 2.1rem) / 1.1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .price-time { display: inline-flex; align-items: center; gap: .45rem; margin: 0; color: var(--al-muted); font-size: .9375rem; }
      .price-deposit { display: flex; align-items: flex-start; justify-content: center; gap: .6rem; max-width: 40rem; margin: 0 auto; color: var(--al-muted); font-size: .9375rem; }
      .price-deposit svg { flex: none; margin-top: .15rem; color: var(--al-accent); }
    `,
  },
  {
    id: 'pricing-with-faq', name: 'Two plans beside billing questions',
    blurb: 'Two plan cards (Free and Pro) on the left under the headline and a billing FAQ built from native details on the right. Answers the usual objections where the decision happens.',
    tags: ['two-plans', 'faq', 'details', 'split'],
    build: () => h('section', {}, h('div.al-container.price-duo', {},
      h('div.price-duo__plans', {}, h('h2.al-h2', {}, T.sec('pricing', 0)), h('p.al-lead', {}, T.secLead('pricing', 2)),
        h('div.price-duo__cards', {}, [0, 1].map((i) => { const t = T.tier(i); return h('article', { class: ['al-card', 'price-card', i === 1 && 'price-card--pop'] },
          h('h3.al-h4', {}, t.name), amount(t.price[0]), checkList(t.features.slice(0, 3)), btn(i === 0 ? 'Start for free' : `Choose ${t.name}`, i === 1)); }))),
      h('div.price-duo__faq', {}, h('h3.al-h3', {}, 'Billing questions'),
        [0, 1, 2, 3].map((i) => h('details', { class: 'price-q', open: i === 0 }, h('summary', {}, T.q(i), icon('chevron-down', { size: 18 })), h('p', {}, T.a(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .price-duo { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      @media (min-width: 64em) { .price-duo { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); } }
      .price-duo__plans { display: grid; gap: 1.25rem; min-width: 0; } .price-duo__plans .al-lead { margin: 0; max-width: 34rem; }
      .price-duo__cards { display: grid; gap: 1rem; } @media (min-width: 40em) { .price-duo__cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .price-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: .9rem; min-width: 0; } .price-card .al-h4 { margin: 0; }
      .price-card--pop { border-color: var(--al-accent); box-shadow: 0 0 0 1px var(--al-accent); }
      .price-duo__faq { display: grid; min-width: 0; border-top: var(--al-hair) solid var(--al-border); } .price-duo__faq .al-h3 { margin: 0 0 1rem; }
      .price-q { border-bottom: var(--al-hair) solid var(--al-border); }
      .price-q summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.25rem; font-weight: 600; cursor: pointer; list-style: none; }
      .price-q summary::-webkit-details-marker { display: none; } .price-q summary:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .price-q summary svg { flex: none; transition: rotate .2s ease; } .price-q[open] summary svg { rotate: 180deg; }
      .price-q p { margin: 0 0 1rem; color: var(--al-muted); }
      ${AMOUNT}
    `,
  },
];
