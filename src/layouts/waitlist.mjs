// Waitlist and launch: countdown hero, early-access card, referral progress.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatars, checkList } from '../engine/parts.mjs';

const TIME = [['12', 'Days'], ['08', 'Hours'], ['41', 'Minutes'], ['23', 'Seconds']];
const TIERS = [['3 friends', 'Skip 500 places', true], ['10 friends', 'Free year of Pro', false], ['25 friends', 'Lifetime founder badge', false]];
const field = (c, id, label, o = {}) => h('div.al-field', {}, h('label.al-label', { for: c.id(id) }, label), h('input.al-input', { id: c.id(id), name: id, type: o.type || 'text', placeholder: o.ph, autocomplete: o.ac, required: true }));

export default [
  {
    id: 'waitlist-countdown', name: 'Countdown with email form',
    blurb: 'A centered pre-launch page: launch badge, big headline, four countdown tiles, a single-line email form and a row of portraits with the number already waiting. Numbers are sample values to wire up.',
    tags: ['countdown', 'launch', 'email', 'centered'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.wait-in', {},
      h('span.al-badge.al-badge--accent', {}, 'Launching December 1'), h('h2.al-h1', {}, T.sec('waitlist', 0)), h('p.al-lead', {}, T.secLead('waitlist', 0)),
      h('dl.wait-clock', {}, TIME.map(([n, l]) => h('div', {}, h('dd', {}, n), h('dt', {}, l)))),
      h('form.al-inline-form.wait-form', { action: '/waitlist', method: 'post' }, h('label.al-sr', { for: c.id('email') }, 'Email address'),
        h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Join the waitlist')),
      h('div.wait-proof', {}, avatars(5, 1), h('span.al-small.al-muted', {}, '2,431 people are already waiting')))),
    css: `
      padding-block: var(--al-section-y);
      .wait-in { display: grid; justify-items: center; gap: 1.4rem; text-align: center; } .wait-in > * { margin: 0; }
      .wait-clock { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .6rem; width: min(100%, 26rem); margin: .5rem 0; } .wait-clock > div { display: grid; padding: .85rem .25rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .wait-clock dd { order: -1; margin: 0; font: var(--al-h-weight) clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem) / 1.1 var(--al-font-display); font-variant-numeric: tabular-nums; } .wait-clock dt { color: var(--al-muted); font-size: .6875rem; letter-spacing: .06em; text-transform: uppercase; }
      .wait-form { width: min(100%, 32rem); } .wait-proof { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .6rem 1rem; }
    `,
    motion: '.wait-clock dd { animation: tick 1s steps(1, end) infinite; } .wait-in > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .wait-in > :nth-child(2) { animation-delay: .05s; } .wait-in > :nth-child(3) { animation-delay: .1s; } .wait-in > :nth-child(4) { animation-delay: .15s; } .wait-in > :nth-child(5) { animation-delay: .2s; }',
  },
  {
    id: 'waitlist-early-access', name: 'Early access card',
    blurb: 'Pitch and three perks on the left; on the right a card with name, work email, role picker and a request-access button. Collects enough to qualify people without feeling like a survey.',
    tags: ['early-access', 'form', 'perks', 'split'],
    build: (c) => h('section', {}, h('div.al-container.wait-split', {},
      h('div.wait-copy', {}, h('p.al-kicker', {}, 'Private beta'), h('h2.al-h2', {}, T.sec('waitlist', 1)), h('p.al-lead', {}, T.secLead('waitlist', 2)), checkList(['First access, a month before everyone else', 'Direct line to the product team', 'Founding member pricing, locked in'])),
      h('form.al-card.wait-card', { action: '/early-access', method: 'post' }, h('h3.al-h4', {}, 'Request access'),
        field(c, 'name', 'Name', { ph: 'Your name', ac: 'name' }), field(c, 'email', 'Work email', { type: 'email', ph: T.email, ac: 'email' }),
        h('div.al-field', {}, h('label.al-label', { for: c.id('role') }, 'Your role'), h('select.al-select', { id: c.id('role'), name: 'role' }, ['Founder', 'Product', 'Engineering', 'Design', 'Other'].map((r) => h('option', { value: r.toLowerCase() }, r)))),
        h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Request access'), h('p.al-small.al-muted', {}, 'We review every request within two days.')))),
    css: `
      padding-block: var(--al-section-y);
      .wait-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .wait-split { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } }
      .wait-copy { display: grid; gap: 1.1rem; min-width: 0; } .wait-copy > * { margin: 0; }
      .wait-card { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; min-width: 0; } .wait-card > h3, .wait-card > p { margin: 0; }
    `,
  },
  {
    id: 'waitlist-referral', name: 'Referral progress card',
    blurb: 'The after-sign-up screen: your place in line, a progress bar to the next reward, a share link field and three reward tiers with the first one unlocked. Turns a waitlist into a loop.',
    tags: ['referral', 'progress', 'rewards', 'share-link'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow', {}, h('div.al-card.wait-ref', {},
      h('div.wait-ref__top', {}, h('span.al-badge.al-badge--accent', {}, 'You are in'), h('h2.al-h2', {}, 'You are number 1,284'), h('p.al-muted', {}, 'Invite friends to move up the list and unlock rewards.')),
      h('div.wait-meter', {}, h('div.wait-meter__row', {}, h('b', {}, '1 of 3 friends'), h('span.al-small.al-muted', {}, '2 more to skip 500 places')),
        h('div.wait-bar', { role: 'progressbar', 'aria-valuenow': '33', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Progress to next reward' }, h('span'))),
      h('div.al-field', {}, h('label.al-label', { for: c.id('link') }, 'Your invite link'), h('input.al-input', { id: c.id('link'), type: 'text', value: 'example.com/join/ada-4f2k', readonly: true })),
      h('ul.wait-tiers', {}, TIERS.map(([a, b, on]) => h('li', { class: ['wait-tier', on && 'wait-tier--on'] }, h('span.wait-tier__dot', { 'aria-hidden': 'true' }, icon(on ? 'check' : 'gift', { size: 16 })), h('div', {}, h('b', {}, a), h('span.al-small.al-muted', {}, b)))))))),
    css: `
      padding-block: var(--al-section-y);
      .wait-ref { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.5rem; padding: clamp(1.5rem, 4vw, 2.5rem); } .wait-ref__top { display: grid; justify-items: start; gap: .6rem; } .wait-ref__top > * { margin: 0; }
      .wait-meter { display: grid; gap: .6rem; } .wait-meter__row { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: .25rem 1rem; }
      .wait-bar { height: .6rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .wait-bar > span { display: block; width: 33%; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .wait-tiers { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 40em) { .wait-tiers { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .wait-tier { display: flex; align-items: center; gap: .8rem; padding: .85rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); } .wait-tier > div { display: grid; min-width: 0; } .wait-tier--on { border-color: var(--al-accent); background: var(--al-accent-soft); }
      .wait-tier__dot { display: grid; place-items: center; flex: none; width: 2rem; height: 2rem; border-radius: 50%; background: var(--al-surface-2); color: var(--al-muted); } .wait-tier--on .wait-tier__dot { background: var(--al-accent); color: var(--al-accent-fg); }
    `,
    motion: '.wait-bar > span { transform-origin: left; animation: grow-x 1.1s cubic-bezier(.2, .7, .2, 1) both; }',
  },
];
