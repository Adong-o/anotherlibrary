// Business kit: navigation, visit and map, booking form, FAQ, closing calls to action and footers.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T, D } from '../engine/copy.mjs';
import { head, HEAD_CSS, stagger, bookBtn, linkBtn, brandName, ADDRESS, PHONE, slotsFor, vocab, money, motif, motifRule, motifMove, words, wordMotion } from './_biz-kit.mjs';

// Read when a design is built, so the first link says "Menu" or "Classes" for the trade being rendered.
const links = () => [[D.sells.nav, '#services'], [D.label(1, 'Team'), '#team'], [D.label(2, 'Gallery'), '#gallery'], [D.label(3, 'Reviews'), '#reviews'], [D.label(4, 'Visit'), '#visit'], [D.label(5, 'FAQ'), '#faq']];
const mark = (F) => icon(F.mark || 'sparkles', { size: 20 });
const brandLink = (F) => h('a.bz-brand', { href: '/' }, h('span.bz-brand__mark', {}, mark(F)), h('span', {}, brandName()));
const NAV_LINKS = () => links().map(([t, href]) => h('a.bz-link', { href }, t));
const mobileMenu = () => h('details.al-dd.bz-menu', {}, h('summary.al-btn.al-btn--ghost.al-btn--icon', { 'aria-label': 'Menu' }, icon('menu', { size: 22 })),
  h('div.al-dd__panel.bz-menu__panel', {}, h('nav', { 'aria-label': 'Mobile' }, NAV_LINKS()), bookBtn(0, '.al-btn--block')));
const NAV_BASE = `
  position: sticky; inset-block-start: 0; z-index: 30; background: color-mix(in oklab, var(--al-bg) 90%, transparent); backdrop-filter: blur(12px); border-bottom: var(--al-hair) solid var(--al-border);
  .bz-nav { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 4.25rem; }
  .bz-brand { display: inline-flex; align-items: center; gap: .6rem; font: 700 1.2rem/1 var(--al-font-display); letter-spacing: -.01em; }
  .bz-brand__mark { display: grid; place-items: center; width: 2.25rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
  .bz-link { position: relative; padding-block: .5rem; font-weight: 600; font-size: .9375rem; }
  .bz-link::after { content: ''; position: absolute; inset-inline: 0; inset-block-end: .15rem; height: .125rem; background: var(--al-accent); scale: 0 1; transform-origin: left; transition: scale .3s cubic-bezier(.2, .7, .2, 1); }
  .bz-link:hover::after, .bz-link:focus-visible::after { scale: 1 1; }
  .bz-menu { position: relative; }
  .bz-menu summary { list-style: none; }
  .bz-menu__panel { display: grid; gap: 1rem; inset-inline-end: 0; min-width: min(18rem, 86vw); padding: 1rem; }
  .bz-menu__panel nav { display: grid; }
  .bz-menu__panel .bz-link { padding-block: .8rem; border-bottom: var(--al-hair) solid var(--al-border); }
  .bz-nav__links, .bz-nav__cta { display: none; }`;

export default {
  'nav-bar': (F) => ({
    name: 'Sticky bar with menu',
    blurb: 'A sticky bar with the brand mark, section links that underline on hover, the phone number and a booking button; a menu drawer on phones.',
    tags: ['navigation', 'sticky', 'header', 'menu', 'motion'], h: 320, stage: 'full',
    build: () => h('header', {},
      h('div.al-container.bz-nav', {}, brandLink(F),
        h('nav.bz-nav__links', { 'aria-label': 'Main' }, NAV_LINKS()),
        h('div.bz-nav__cta', {}, h('a.bz-phone', { href: PHONE.href }, icon('phone', { size: 16 }), PHONE.text), bookBtn(0)),
        mobileMenu())),
    css: `${NAV_BASE}
      .bz-nav__links { gap: 1.6rem; }
      .bz-nav__cta { align-items: center; gap: 1.1rem; }
      .bz-phone { display: inline-flex; align-items: center; gap: .45rem; font-weight: 600; font-size: .9375rem; }
      @media (min-width: 64em) { .bz-nav__links, .bz-nav__cta { display: flex; } .bz-menu { display: none; } }
    `,
    motion: `
      .bz-nav { animation: drop .7s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-brand__mark { animation: wiggle 6s 1.5s ease-in-out infinite; }`,
  }),

  'nav-center': (F) => ({
    name: 'Centered brand, split links',
    blurb: 'The brand sits in the middle with three links on each side and a booking button on the far right; one tidy menu on a phone.',
    tags: ['navigation', 'centered', 'header', 'split', 'motion'], h: 320, stage: 'full',
    build: () => h('header', {},
      h('div.al-container.bz-nav.bz-nav--center', {},
        h('nav.bz-nav__links.bz-nav__l', { 'aria-label': 'Primary' }, links().slice(0, 3).map(([t, href]) => h('a.bz-link', { href }, t))),
        brandLink(F),
        h('div.bz-nav__r', {}, h('nav.bz-nav__links', { 'aria-label': 'Secondary' }, links().slice(3).map(([t, href]) => h('a.bz-link', { href }, t))), h('span.bz-nav__cta', {}, bookBtn(0)), mobileMenu()))),
    css: `${NAV_BASE}
      .bz-nav--center { display: grid; grid-template-columns: auto 1fr; }
      .bz-nav__l { display: none; }
      .bz-nav__r { display: flex; align-items: center; justify-content: flex-end; gap: 1.4rem; }
      @media (min-width: 64em) {
        .bz-nav--center { grid-template-columns: 1fr auto 1fr; }
        .bz-nav__links, .bz-nav__cta { display: flex; }
        .bz-nav__l { justify-content: flex-start; gap: 1.6rem; }
        .bz-nav__r .bz-nav__links { gap: 1.6rem; }
        .bz-menu { display: none; }
        .bz-brand { font-size: 1.6rem; }
      }
    `,
    motion: `
      .bz-nav > * { animation: drop .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-nav > *', 3, 0.08, 0)}`,
  }),

  'visit-hours': (F) => ({
    name: 'Find us: map and hours',
    blurb: 'An illustrated street map with a pulsing pin on one side and the address, opening hours and ways to get in touch on the other.',
    tags: ['visit', 'map', 'hours', 'contact', 'motion'], h: 700,
    build: () => h('section', {},
      h('div.al-container.bz-visit', {},
        h('div.bz-visit__info', {},
          h('p.al-kicker', {}, D.label(4, 'Visit')), h('h2.al-h2', {}, D.label(7, 'Come and see us')),
          h('address.bz-addr', {}, icon('map-pin', { size: 20 }), h('span', {}, ADDRESS.line, h('br'), ADDRESS.city)),
          h('dl.bz-hours', {}, [0, 1, 2].map((i) => { const x = D.hours(i); return h('div' + (i === 0 ? '.bz-hours__now' : ''), {}, h('dt', {}, x.days), h('dd', {}, x.time)); })),
          h('div.bz-visit__actions', {}, h('a.al-btn.al-btn--primary', { href: PHONE.href }, icon('phone'), PHONE.text), linkBtn('Email us', 'mailto:' + T.email))),
        h('div.bz-map', {},
          h('svg.bz-map__svg', { viewBox: '0 0 400 300', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
            h('rect.bz-map__park', { x: '250', y: '40', width: '120', height: '90', rx: '10' }),
            h('path.bz-map__river', { d: 'M-10 250 C 90 210 140 270 230 235 S 360 210 420 250' }),
            h('path.bz-map__road', { d: 'M0 130 H400' }), h('path.bz-map__road', { d: 'M0 200 H400' }), h('path.bz-map__road', { d: 'M110 0 V300' }), h('path.bz-map__road', { d: 'M250 0 V300' }),
            h('path.bz-map__road.bz-map__road--thin', { d: 'M0 75 H400' }), h('path.bz-map__road.bz-map__road--thin', { d: 'M180 0 V300' }), h('path.bz-map__road.bz-map__road--thin', { d: 'M330 0 V300' }),
            h('path.bz-map__dash', { d: 'M0 130 H400 M0 200 H400 M110 0 V300 M250 0 V300' })),
          h('div.bz-pin', {}, h('span.bz-pin__ring'), h('span.bz-pin__dot', {}, icon('map-pin', { size: 22 })), h('span.bz-pin__label', {}, brandName()))))),
    css: `
      padding-block: var(--al-section-y);
      .bz-visit { display: grid; gap: clamp(1.75rem, 4vw, 3.5rem); align-items: stretch; }
      .bz-visit__info { display: grid; gap: 1.25rem; align-content: center; justify-items: start; }
      .bz-addr { display: flex; gap: .75rem; font-style: normal; font: 600 1.25rem/1.4 var(--al-font-display); }
      .bz-addr .al-icon { color: var(--al-accent-ink); margin-top: .2rem; flex: none; }
      .bz-hours { display: grid; width: 100%; max-width: 26rem; }
      .bz-hours div { display: flex; justify-content: space-between; gap: 1rem; padding-block: .7rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .bz-hours dt { font-weight: 600; }
      .bz-hours dd { color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-hours__now dt::after { content: 'Today'; margin-inline-start: .6rem; padding: .1rem .5rem; border-radius: 999px; background: var(--al-accent); color: var(--al-accent-fg); font-size: .6875rem; font-weight: 700; }
      .bz-visit__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .bz-map { position: relative; min-height: clamp(18rem, 70vw, 28rem); overflow: hidden; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface-2); }
      .bz-map__svg { position: absolute; inset: 0; width: 100%; height: 100%; }
      .bz-map__park { fill: var(--al-accent-soft); }
      .bz-map__river { fill: none; stroke: color-mix(in oklab, var(--al-accent) 30%, var(--al-surface-2)); stroke-width: 18; stroke-linecap: round; }
      .bz-map__road { fill: none; stroke: var(--al-bg); stroke-width: 14; }
      .bz-map__road--thin { stroke-width: 7; }
      .bz-map__dash { fill: none; stroke: var(--al-border-strong); stroke-width: 1.5; stroke-dasharray: 8 8; }
      .bz-pin { position: absolute; inset-inline-start: 48%; inset-block-start: 40%; display: grid; justify-items: center; gap: .4rem; translate: -50% -50%; }
      .bz-pin__dot { position: relative; z-index: 1; display: grid; place-items: center; width: 3rem; aspect-ratio: 1; border-radius: 50% 50% 50% 0; rotate: -45deg; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); }
      .bz-pin__dot .al-icon { rotate: 45deg; }
      .bz-pin__ring { position: absolute; inset-inline-start: 50%; inset-block-start: 1.5rem; width: 3rem; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; background: var(--al-accent); opacity: .35; }
      .bz-pin__label { padding: .25rem .7rem; border-radius: 999px; background: var(--al-bg); border: var(--al-hair) solid var(--al-border-strong); font-size: .8125rem; font-weight: 700; white-space: nowrap; }
      @media (min-width: 62em) { .bz-visit { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } .bz-map { min-height: 100%; } }
    `,
    motion: `
      .bz-pin__ring { animation: ping 2.4s ease-out infinite; }
      .bz-pin__dot { animation: pin-drop .9s cubic-bezier(.3, 1.4, .5, 1) both .3s; }
      @keyframes pin-drop { from { translate: 0 -2.5rem; opacity: 0; } }
      .bz-map__dash { animation: dash-run 3s linear infinite; }
      @keyframes dash-run { to { stroke-dashoffset: -32; } }
      .bz-hours > div { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-hours > div', 3, 0.1, 0.2)}`,
  }),

  'book-form': (F) => ({
    name: 'Booking form with steps',
    blurb: 'A short request form with a service picker, time chips and notes beside the four steps of what happens next; it opens an email to the business.',
    tags: ['booking', 'form', 'steps', 'contact', 'motion'], h: 820,
    build: (c) => h('section', {},
      h('div.al-container.bz-book', {},
        h('div', {},
          head(vocab(F).kick, D.cta(0), D.p(2)),
          h('ol.bz-steps', {}, [0, 1, 2, 3].map((i) => { const s = D.step(i); return h('li', {}, h('b', {}, s.title), h('span', {}, s.body)); }))),
        h('form.al-card.bz-form', { action: 'mailto:' + T.email, method: 'post', enctype: 'text/plain', 'data-subject': vocab(F).subject, 'data-thanks': 'Your email app should now be open with your request ready to send. Press send there and we will confirm by message.' },
          h('div.al-field', {}, h('label.al-label', { for: c.id('name') }, 'Your name'), h('input.al-input', { id: c.id('name'), name: 'name', type: 'text', autocomplete: 'name', required: true })),
          h('div.al-field', {}, h('label.al-label', { for: c.id('phone') }, 'Phone or email'), h('input.al-input', { id: c.id('phone'), name: 'contact', type: 'text', autocomplete: 'tel', required: true })),
          h('div.al-field', {}, h('label.al-label', { for: c.id('svc') }, 'What do you need?'),
            h('select.al-select', { id: c.id('svc'), name: 'service' }, [0, 1, 2, 3, 4, 5].map((i) => h('option', { value: D.svc(i).title }, D.svc(i).title + (D.svc(i).price ? ' · ' + money(D.svc(i).price) : ''))))),
          h('fieldset.bz-times', {}, h('legend.al-label', {}, vocab(F).pref),
            h('div.bz-times__row', {}, slotsFor(F).map((t, i) => h('label.bz-chip', {}, h('input', { type: 'radio', name: c.id('time'), value: t, checked: i === 1 }), h('span', {}, t))))),
          h('div.al-field', {}, h('label.al-label', { for: c.id('note') }, 'Anything we should know?'), h('textarea.al-textarea', { id: c.id('note'), name: 'notes', rows: '3' })),
          h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { type: 'submit' }, vocab(F).send, icon('send')),
          h('p.al-small.al-muted', {}, 'We reply within the hour during opening times.')))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-book { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; }
      .bz-book .bz-head { margin-bottom: 1.5rem; }
      .bz-steps { display: grid; gap: 0; counter-reset: s; }
      .bz-steps li { position: relative; display: grid; gap: .15rem; padding: 0 0 1.4rem 3.1rem; counter-increment: s; }
      .bz-steps li::before { content: counter(s); position: absolute; inset-inline-start: 0; inset-block-start: 0; display: grid; place-items: center; width: 2.1rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); font-weight: 700; font-size: .875rem; }
      .bz-steps li::after { content: ''; position: absolute; inset-inline-start: 1rem; inset-block: 2.3rem 0; width: .125rem; background: var(--al-border-strong); transform-origin: top; }
      .bz-steps li:last-child { padding-bottom: 0; }
      .bz-steps li:last-child::after { display: none; }
      .bz-steps span { color: var(--al-muted); }
      .bz-form { display: grid; gap: 1.1rem; padding: clamp(1.25rem, 3vw, 2rem); }
      .bz-times { display: grid; gap: .5rem; border: 0; padding: 0; margin: 0; min-width: 0; }
      .bz-times__row { display: flex; flex-wrap: wrap; gap: .5rem; }
      .bz-chip { position: relative; }
      .bz-chip input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
      .bz-chip span { display: grid; place-items: center; min-width: 4.25rem; min-height: 2.75rem; padding-inline: .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 700; font-variant-numeric: tabular-nums; background: var(--al-bg); transition: background-color .2s, color .2s, border-color .2s; }
      .bz-chip:hover span { border-color: var(--al-accent); }
      .bz-chip input:checked + span { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .bz-chip input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      @media (min-width: 62em) { .bz-book { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
    `,
    motion: `
      .bz-steps li { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-steps li', 4, 0.14, 0.1)}
      .bz-steps li::after { animation: grow-y .8s cubic-bezier(.2, .7, .2, 1) both; animation-delay: inherit; }
      .bz-form { animation: rise .9s .2s cubic-bezier(.2, .7, .2, 1) both; }`,
  }),

  'visit-strip': (F) => ({
    name: 'Three facts strip',
    blurb: 'A slim band of three facts with icon tiles: opening hours, address and phone, each lifting slightly as the page loads.',
    tags: ['visit', 'hours', 'strip', 'contact', 'compact'], h: 300,
    build: () => h('section', {},
      h('div.al-container', {}, h('ul.bz-facts', {},
        [['clock', D.open.label, D.open.value], ['map-pin', 'Find us', ADDRESS.line + ', ' + ADDRESS.city], ['phone', 'Call or text', PHONE.text]].map(([ic, t, v]) => h('li.bz-fact', {},
          h('span.al-ico.al-ico--solid', {}, icon(ic)), h('span', {}, h('small', {}, t), h('b', {}, v))))))),
    css: `
      padding-block: clamp(1.5rem, 4vw, 2.5rem);
      .bz-facts { display: grid; gap: .75rem; padding: clamp(1rem, 3vw, 1.5rem); border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); }
      .bz-fact { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: .9rem; }
      .bz-fact small { display: block; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .bz-fact b { display: block; font-weight: 600; }
      @media (min-width: 48em) { .bz-facts { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; } .bz-fact + .bz-fact { padding-inline-start: 2rem; border-inline-start: var(--al-hair) solid var(--al-border); } }
    `,
    motion: `
      .bz-fact { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-fact', 3, 0.1, 0.05)}`,
  }),

  'faq-two': (F) => ({
    name: 'Questions with a contact card',
    blurb: 'Four plain answers in an accordion beside a card with the phone number, email and the time we usually reply.',
    tags: ['faq', 'accordion', 'contact', 'details', 'motion'], h: 720,
    build: (c) => h('section', {},
      h('div.al-container.bz-faq', {},
        h('div.bz-faq__side', {}, h('p.al-kicker', {}, 'Good to know'), h('h2.al-h2', {}, 'Questions, answered'),
          h('div.al-card.bz-faq__card', {}, h('p.al-muted', {}, 'Still unsure? Ask us directly.'),
            h('a.al-link', { href: PHONE.href }, icon('phone', { size: 16 }), PHONE.text), h('a.al-link', { href: 'mailto:' + T.email }, icon('mail', { size: 16 }), T.email))),
        h('div', {}, [0, 1, 2, 3].map((i) => h('details.bz-qa', { name: c.id('faq'), open: i === 0 }, h('summary', {}, h('span', {}, D.q(i)), icon('plus', { size: 20 })), h('p', {}, D.a(i))))))),
    css: `
      padding-block: var(--al-section-y);
      .bz-faq { display: grid; gap: clamp(1.75rem, 4vw, 3.5rem); }
      .bz-faq__side { display: grid; gap: 1rem; align-content: start; }
      .bz-faq__card { display: grid; gap: .6rem; justify-items: start; }
      .bz-faq__card .al-link { display: inline-flex; align-items: center; gap: .5rem; }
      .bz-qa { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .bz-qa:first-child { border-top: var(--al-hair) solid var(--al-border-strong); }
      .bz-qa summary { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; padding-block: 1rem; cursor: pointer; list-style: none; font: 600 clamp(1.05rem, .95rem + .5vw, 1.3rem)/1.3 var(--al-font-display); }
      .bz-qa summary::-webkit-details-marker { display: none; }
      .bz-qa summary .al-icon { flex: none; transition: rotate .3s cubic-bezier(.2, .7, .2, 1); color: var(--al-accent-ink); }
      .bz-qa[open] summary .al-icon { rotate: 135deg; }
      .bz-qa p { padding-bottom: 1.25rem; color: var(--al-muted); max-width: 40rem; }
      @media (min-width: 62em) { .bz-faq { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); align-items: start; } .bz-faq__side { position: sticky; inset-block-start: 6rem; } }
    `,
    motion: `
      .bz-qa { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-qa', 4, 0.08, 0.05)}
      .bz-qa[open] p { animation: fade .4s both; }`,
  }),

  'cta-marquee': (F) => ({
    name: 'Giant marquee call to action',
    blurb: 'A dark band where the booking line scrolls huge in solid and outlined type, with a short pitch and two buttons sitting under it.',
    tags: ['cta', 'marquee', 'type', 'dark', 'motion'], h: 560,
    build: () => h('section', {},
      h('div.bz-cta', {},
        h('div.bz-cta__type', { 'aria-hidden': 'true' }, h('div.bz-cta__in', {}, [0, 1, 2, 3].map((i) => h('span.bz-cta__w' + (i % 2 ? '.bz-cta__w--o' : ''), {}, D.cta(0))))),
        h('div.al-container.bz-cta__body', {}, h('h2.al-h2', {}, D.h1(1)), h('p.al-lead', {}, D.lead(1)), h('div.bz-cta__actions', {}, bookBtn(0, '.al-btn--lg'), h('a.al-btn.al-btn--ghost.al-btn--lg', { href: PHONE.href }, icon('phone'), PHONE.text))))),
    css: `
      padding: 0;
      .bz-cta { display: grid; gap: clamp(1.5rem, 4vw, 3rem); padding-block: clamp(3rem, 8vw, 6rem); background: var(--al-fg); color: var(--al-bg); overflow: hidden; }
      .bz-cta__type { overflow: hidden; }
      .bz-cta__in { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 2rem; }
      .bz-cta__w { font: 800 clamp(2.5rem, 1rem + 9vw, 8rem)/1.02 var(--al-font-display); text-transform: uppercase; letter-spacing: -.02em; white-space: nowrap; }
      .bz-cta__w--o { color: transparent; -webkit-text-stroke: .0625rem currentColor; }
      .bz-cta__w:nth-child(n + 3) { display: none; }
      .bz-cta__body { display: grid; justify-items: center; gap: 1rem; text-align: center; }
      .bz-cta__body .al-lead { max-width: 34rem; opacity: .85; }
      .bz-cta__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
      .bz-cta .al-btn--ghost { color: var(--al-bg); border-color: color-mix(in oklab, var(--al-bg) 45%, transparent); }
    `,
    motion: `
      .bz-cta__in { flex-wrap: nowrap; justify-content: flex-start; width: max-content; animation: marquee 22s linear infinite; }
      .bz-cta__w:nth-child(n + 3) { display: block; }
      .bz-cta__body { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }`,
  }),

  'cta-gift': (F) => ({
    name: 'Gift card with a shine',
    blurb: 'A call to give a gift card: a tilted card with the brand, amount chips and a sheen that sweeps across it, beside the pitch and a button.',
    tags: ['cta', 'gift', 'card', 'amounts', 'motion'], h: 620,
    build: (c) => h('section', {},
      h('div.al-container.bz-gift', {},
        h('div.bz-gift__text', {}, h('p.al-kicker', {}, 'Gift cards'), h('h2.al-h2', {}, F.gift),
          h('p.al-lead', {}, 'A gift card arrives by email in a minute, is valid for twelve months and works for anything we offer.'),
          h('div.bz-gift__actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: 'mailto:' + T.email + '?subject=Gift%20card' }, 'Buy a gift card', icon('arrow-right')), h('p.al-muted', {}, 'Sent by email, valid for a year'))),
        h('div.bz-gift__card', {},
          h('div.bz-gift__face', {}, motif(), h('p.bz-gift__brand', {}, brandName()), h('p.bz-gift__kind', {}, 'Gift card'), h('p.bz-gift__amt', {}, money(50))),
          h('fieldset.bz-amounts', {}, h('legend.al-sr', {}, 'Amount'), [25, 50, 100, 150].map((v, i) => h('label.bz-amt', {}, h('input', { type: 'radio', name: c.id('amt'), value: String(v), checked: i === 1 }), h('span', {}, money(v)))))))),
    css: `
      padding-block: var(--al-section-y);
      ${motifRule(F.motif)}
      .bz-gift { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      .bz-gift__text { display: grid; gap: 1rem; justify-items: start; }
      .bz-gift__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
      .bz-gift__card { display: grid; gap: 1.25rem; justify-items: center; }
      .bz-gift__face { position: relative; overflow: hidden; display: grid; align-content: space-between; gap: 2rem; width: min(100%, 24rem); aspect-ratio: 1.6; padding: 1.4rem; border-radius: var(--al-radius); background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); rotate: -4deg; isolation: isolate; transition: rotate .5s cubic-bezier(.2, .7, .2, 1); }
      .bz-gift__face:hover { rotate: 0deg; }
      .bz-gift__face .bz-motif { position: absolute; inset-inline: 0; inset-block-end: 0; height: 2.5rem; z-index: -1; opacity: .35; }
      .bz-gift__brand { font: 700 1.5rem/1 var(--al-font-display); }
      .bz-gift__kind { font-size: .75rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; opacity: .85; }
      .bz-gift__amt { font: 800 clamp(2.5rem, 2rem + 2vw, 3.5rem)/1 var(--al-font-display); }
      .bz-amounts { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; border: 0; padding: 0; margin: 0; }
      .bz-amt { position: relative; }
      .bz-amt input { position: absolute; opacity: 0; inset: 0; cursor: pointer; }
      .bz-amt span { display: grid; place-items: center; min-width: 4.5rem; min-height: 2.75rem; padding-inline: .9rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); font-weight: 700; background: var(--al-bg); transition: background-color .2s, color .2s; }
      .bz-amt input:checked + span { background: var(--al-fg); color: var(--al-bg); border-color: var(--al-fg); }
      .bz-amt input:focus-visible + span { outline: .125rem solid var(--al-ring); outline-offset: .125rem; }
      @media (min-width: 62em) { .bz-gift { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
    `,
    motion: `
      .bz-gift__face { animation: am-pop .9s cubic-bezier(.2, .7, .2, 1) both; }
      .bz-gift__face::after { content: ''; position: absolute; inset-block: 0; inset-inline-start: 0; width: 40%; background: linear-gradient(100deg, transparent, color-mix(in oklab, var(--al-accent-fg) 40%, transparent), transparent); skew: -18deg; animation: shine 4.5s 1.2s ease-in-out infinite; }
      .bz-gift__text > * { animation: rise .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-gift__text > *', 4, 0.1, 0.1)}`,
  }),

  'footer-wordmark': (F) => ({
    name: 'Footer with a giant wordmark',
    blurb: 'Contact, hours and links in tidy columns above the shop\'s name set as a huge wordmark that rises into view and bleeds off the bottom edge.',
    tags: ['footer', 'wordmark', 'columns', 'type', 'motion'], h: 560,
    build: () => h('footer', {},
      h('div.al-container.bz-foot', {},
        h('div.bz-foot__cols', {},
          h('div', {}, h('h3.bz-foot__h', {}, 'Visit'), h('p', {}, ADDRESS.line, h('br'), ADDRESS.city), h('a.al-link', { href: PHONE.href }, PHONE.text)),
          h('div', {}, h('h3.bz-foot__h', {}, D.label(6, 'Hours')), h('ul', {}, [0, 1, 2].map((i) => h('li', {}, h('span', {}, D.hours(i).days), h('span', {}, D.hours(i).time))))),
          h('div', {}, h('h3.bz-foot__h', {}, 'Explore'), h('ul.bz-foot__links', {}, links().slice(0, 5).map(([t, href]) => h('li', {}, h('a', { href }, t))))),
          h('div', {}, h('h3.bz-foot__h', {}, 'Contact'), h('a.al-link', { href: 'mailto:' + T.email }, T.email), h('div.bz-foot__cta', {}, bookBtn(0)))),
        h('p.bz-foot__small', {}, '© ' + new Date().getFullYear() + ' ' + brandName() + '. All rights reserved.')),
      h('p.bz-wordmark', { 'aria-hidden': 'true', style: `--n: ${Math.max(4, brandName().length)}` }, brandName())),
    css: `
      padding: 0;
      overflow: hidden;
      container-type: inline-size;
      border-top: var(--al-hair) solid var(--al-border-strong);
      .bz-foot { display: grid; gap: 2rem; padding-block: clamp(2.5rem, 6vw, 4.5rem) 1.5rem; }
      .bz-foot__cols { display: grid; gap: 2rem; }
      .bz-foot__h { font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--al-muted); margin-bottom: .75rem; }
      .bz-foot__cols p, .bz-foot__cols li { color: var(--al-fg); }
      .bz-foot__cols ul { display: grid; gap: .4rem; }
      .bz-foot__cols li:not(.bz-foot__links li) { display: flex; justify-content: space-between; gap: 1rem; max-width: 18rem; }
      .bz-foot__cols a:not(.al-btn):not(.al-link):hover { color: var(--al-accent-ink); }
      .bz-foot__cta { margin-top: 1rem; }
      .bz-foot__small { color: var(--al-muted); font-size: .8125rem; }
      .bz-wordmark { margin-top: .5rem; margin-bottom: -.18em; padding-inline: var(--al-gutter); font: 800 1em/.82 var(--al-font-display); font-size: clamp(2.5rem, calc(94cqi / (var(--n) * .8)), 18rem); letter-spacing: -.05em; text-transform: uppercase; color: var(--al-accent); white-space: nowrap; overflow: hidden; text-overflow: clip; }
      @media (min-width: 48em) { .bz-foot__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .bz-foot__cols { grid-template-columns: 1.2fr 1.2fr .8fr 1.1fr; } }
    `,
    motion: `
      .bz-wordmark { animation: rise-in 1.2s cubic-bezier(.2, .7, .2, 1) both; }
      @supports (animation-timeline: view()) { .bz-wordmark { animation: rise-in linear both; animation-timeline: view(); animation-range: entry 0% entry 90%; } }
      .bz-foot__cols > div { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-foot__cols > div', 4, 0.1, 0.05)}`,
  }),

  'footer-cols': (F) => ({
    name: 'Four column footer',
    blurb: 'A calm four column footer: the brand and a promise, quick links, opening hours and contact details, with a slim legal row below.',
    tags: ['footer', 'columns', 'links', 'hours', 'compact'], h: 460,
    build: () => h('footer', {},
      h('div.al-container.bz-foot', {},
        h('div.bz-foot__cols', {},
          h('div.bz-foot__brand', {}, brandLink(F), h('p.al-muted', {}, D.area(0) + '. ' + D.area(1) + '.'), bookBtn(0)),
          h('nav', { 'aria-label': 'Footer' }, h('h3.bz-foot__h', {}, 'Explore'), h('ul', {}, links().slice(0, 5).map(([t, href]) => h('li', {}, h('a', { href }, t))))),
          h('div', {}, h('h3.bz-foot__h', {}, D.label(6, 'Hours')), h('ul.bz-foot__hours', {}, [0, 1, 2].map((i) => h('li', {}, h('span', {}, D.hours(i).days), h('span', {}, D.hours(i).time))))),
          h('div', {}, h('h3.bz-foot__h', {}, 'Contact'), h('ul', {}, h('li', {}, ADDRESS.line + ', ' + ADDRESS.city), h('li', {}, h('a', { href: PHONE.href }, PHONE.text)), h('li', {}, h('a', { href: 'mailto:' + T.email }, T.email))))),
        h('p.bz-foot__small', {}, '© ' + new Date().getFullYear() + ' ' + brandName() + '. All rights reserved.'))),
    css: `
      padding: 0;
      border-top: var(--al-hair) solid var(--al-border-strong);
      .bz-foot { display: grid; gap: 2rem; padding-block: clamp(2.5rem, 6vw, 4rem) 1.75rem; }
      .bz-foot__cols { display: grid; gap: 2rem; }
      .bz-foot__brand { display: grid; gap: .9rem; justify-items: start; align-content: start; }
      .bz-brand { display: inline-flex; align-items: center; gap: .6rem; font: 700 1.2rem/1 var(--al-font-display); }
      .bz-brand__mark { display: grid; place-items: center; width: 2.25rem; aspect-ratio: 1; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .bz-foot__h { font-size: .75rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--al-muted); margin-bottom: .75rem; }
      .bz-foot__cols ul { display: grid; gap: .45rem; }
      .bz-foot__hours li { display: flex; justify-content: space-between; gap: 1rem; max-width: 16rem; }
      .bz-foot__cols a:not(.al-btn):not(.bz-brand):hover { color: var(--al-accent-ink); }
      .bz-foot__small { padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .8125rem; }
      @media (min-width: 48em) { .bz-foot__cols { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 64em) { .bz-foot__cols { grid-template-columns: 1.4fr .8fr 1fr 1.2fr; gap: 3rem; } }
    `,
    motion: `
      .bz-foot__cols > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-foot__cols > *', 4, 0.09, 0.05)}`,
  }),
};
