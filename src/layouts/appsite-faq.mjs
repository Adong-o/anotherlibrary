// Questions people ask before they download an app. Real answers for a habit app, written as the app's own FAQ rather than a generic one.
import { T } from '../engine/copy.mjs';
import { h, icon, head, HEAD_CSS, HEAD_CENTER_CSS, EASE } from './_app-kit.mjs';

const QA = [
  ['Is it really free?', 'Yes. Habits, reminders, streaks and widgets are free for good. Premium adds unlimited habits and deeper insights, and you can use the whole app without it.'],
  ['Do I need an account?', 'No. Everything is kept on your phone. Create an account only if you want your habits on more than one device.'],
  ['What happens if I miss a day?', 'Spend a grace day and your streak carries on. You get two each month, and unused ones do not expire for a year.'],
  ['Which phones does it work on?', 'iPhone with iOS 16 or later and Android 10 or later. Apple Watch and Wear OS are supported too.'],
  ['Can I take my data with me?', 'Any time. Export everything as CSV or JSON from Settings, and delete it all with one tap.'],
  ['Is my data private?', 'It stays on your phone unless you turn sync on. Synced data is encrypted in transit and at rest, and we never sell it.'],
];

export default [
  {
    id: 'appsite-faq-accordion', name: 'App questions with a contact card', anchor: 'faq',
    blurb: 'A heading and a short card for anything else, with an email link, beside six real questions people ask before they download. They open as an accordion where opening one closes the last.',
    tags: ['faq', 'accordion', 'details', 'app', 'contact', 'two-column'], h: 700,
    build: (c) => h('section', {},
      h('div.al-container.apx-fq', {},
        h('div.apx-fq__side', {},
          head('Questions', 'Before you download', 'The short answers. For anything else, write to us.'),
          h('div.apx-fq__card', {},
            h('span.apx-fq__ic', {}, icon('message-circle', { size: 22 })),
            h('p', {}, h('b', {}, 'Still unsure?'), 'A person reads every message, usually within a day.'),
            h('a.al-btn.al-btn--secondary', { href: `mailto:${T.email}` }, 'Email us'))),
        h('div.apx-fq__list', {}, QA.map(([q, a], k) => h('details.apx-fq__item', { name: c.id('q'), open: k === 0, style: `--k: ${k}` },
          h('summary.apx-fq__q', {}, h('span', {}, q), icon('plus', { size: 20 })),
          h('div.apx-fq__a', {}, h('p', {}, a))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .apx-fq { display: grid; gap: 2rem; align-items: start; }
      .apx-fq__side { display: grid; gap: 1.5rem; }
      .apx-fq__side .apx-head { margin-bottom: 0; }
      .apx-fq__card { display: grid; justify-items: start; gap: .75rem; padding: 1.25rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .apx-fq__card p { margin: 0; color: var(--al-muted); line-height: 1.5; }
      .apx-fq__card b { display: block; color: var(--al-fg); }
      .apx-fq__ic { display: grid; place-items: center; width: 2.75rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .apx-fq__list { border-top: var(--al-hair) solid var(--al-border-strong); }
      .apx-fq__item { border-bottom: var(--al-hair) solid var(--al-border-strong); }
      .apx-fq__q { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 1.25rem; list-style: none; cursor: pointer; font: 600 1.125rem/1.4 var(--al-font-display); transition: color .2s ease; }
      .apx-fq__q::-webkit-details-marker { display: none; }
      .apx-fq__q:hover { color: var(--al-accent-ink); }
      .apx-fq__q:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .125rem; border-radius: var(--al-radius-sm); }
      .apx-fq__q .al-icon { flex: none; color: var(--al-muted); transition: rotate .3s ${EASE}, color .2s ease; }
      .apx-fq__item[open] .apx-fq__q .al-icon { rotate: 45deg; color: var(--al-accent-ink); }
      .apx-fq__a { max-width: 40rem; padding-bottom: 1.25rem; color: var(--al-muted); line-height: 1.65; }
      .apx-fq__a p { margin: 0; }
      @media (min-width: 62em) { .apx-fq { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(3rem, 7vw, 6rem); } .apx-fq__side { position: sticky; inset-block-start: 5rem; } }
    `,
    motion: `
      .apx-fq__item { animation: rise .7s ${EASE} both; animation-delay: calc(var(--k) * .08s); }
      .apx-fq__card { animation: slide-in .8s ${EASE} both .2s; }
      .apx-fq__item[open] .apx-fq__a { animation: apx-fq-open .4s ${EASE} both; }
      @keyframes apx-fq-open { from { opacity: 0; translate: 0 -.5rem; } }`,
  },

  {
    id: 'appsite-faq-chat', name: 'Questions as a chat that answers back', anchor: 'faq',
    blurb: 'Questions styled as chat bubbles you tap. The answer arrives as a reply after three bouncing typing dots, and opening one closes the last. The first is already answered.',
    tags: ['faq', 'chat', 'bubbles', 'accordion', 'details', 'app', 'playful', 'motion'], h: 760,
    build: (c) => h('section', {},
      h('div.al-container', {},
        head('Questions', 'Ask away', 'Tap a question and we will answer it.', { center: true }),
        h('div.apx-fc', {},
          h('p.apx-fc__who', {}, h('span.apx-fc__dot', { 'aria-hidden': 'true' }), `${T.brand} support`),
          QA.map(([q, a], k) => h('details.apx-fc__item', { name: c.id('q'), open: k === 0, style: `--k: ${k}` },
            h('summary.apx-fc__q', {}, q),
            h('div.apx-fc__a', {}, h('span.apx-fc__typing', { 'aria-hidden': 'true' }, h('i', {}), h('i', {}), h('i', {})), h('p', {}, a))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      ${HEAD_CENTER_CSS}
      .apx-fc { display: grid; gap: .9rem; max-width: 40rem; margin-inline: auto; padding: clamp(1rem, 3vw, 1.5rem); border: var(--al-border-w) solid var(--al-border); border-radius: calc(var(--al-radius) * 1.5); background: var(--al-surface); }
      .apx-fc__who { display: flex; align-items: center; justify-content: center; gap: .5rem; margin: 0 0 .25rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; }
      .apx-fc__dot { width: .55rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-success); }
      .apx-fc__item { display: grid; gap: .55rem; }
      .apx-fc__q { justify-self: end; max-width: 88%; padding: .75rem 1.1rem; border-radius: 1.25rem 1.25rem .3rem 1.25rem; background: var(--al-accent); color: var(--al-accent-fg); list-style: none; cursor: pointer; font-weight: 600; line-height: 1.4; transition: translate .25s ${EASE}, box-shadow .25s ease; }
      .apx-fc__q::-webkit-details-marker { display: none; }
      .apx-fc__q:hover { translate: -.2rem 0; box-shadow: var(--al-shadow-sm); }
      .apx-fc__q:focus-visible { outline: .125rem solid var(--al-ring); outline-offset: .2rem; }
      .apx-fc__a { position: relative; display: grid; justify-self: start; max-width: 92%; padding: .85rem 1.15rem; border-radius: 1.25rem 1.25rem 1.25rem .3rem; background: var(--al-bg); border: var(--al-hair) solid var(--al-border); }
      .apx-fc__a > * { grid-area: 1 / 1; }
      .apx-fc__a p { margin: 0; line-height: 1.6; }
      .apx-fc__typing { display: none; align-items: center; gap: .3rem; }
      .apx-fc__typing i { width: .45rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-muted); }
    `,
    motion: `
      .apx-fc__item { animation: rise .7s ${EASE} both; animation-delay: calc(var(--k) * .08s); }
      .apx-fc__item[open] .apx-fc__typing { display: flex; animation: apx-fc-typing 1.1s ease both; }
      .apx-fc__item[open] .apx-fc__a p { animation: apx-fc-reply .4s ease 1.05s both; }
      .apx-fc__typing i { animation: apx-fc-bounce .9s ease-in-out infinite; }
      .apx-fc__typing i:nth-child(2) { animation-delay: .15s; } .apx-fc__typing i:nth-child(3) { animation-delay: .3s; }
      @keyframes apx-fc-typing { 0% { opacity: 0; } 12%, 88% { opacity: 1; } 100% { opacity: 0; } }
      @keyframes apx-fc-reply { from { opacity: 0; translate: 0 .35rem; } }
      @keyframes apx-fc-bounce { 0%, 60%, 100% { translate: 0 0; } 30% { translate: 0 -.3rem; } }`,
  },
];
