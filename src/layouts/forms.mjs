// Forms: multi-step wizard, profile settings, checkout, survey scales, inline edit, feedback, booking request, onboarding checklist.
// Everything is native HTML and CSS: radios drive the wizard, <details> drives inline edit, CSS counters count the checked tasks.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';

const field = (c, key, label, o = {}) => h('div.al-field', { class: o.cls },
  h('label.al-label', { for: c.id(key) }, label),
  o.area
    ? h('textarea.al-textarea', { id: c.id(key), name: key, rows: o.rows || 4, placeholder: o.ph, maxlength: o.max, 'aria-describedby': o.help ? c.id(`${key}-h`) : undefined })
    : h('input.al-input', { id: c.id(key), name: key, type: o.type || 'text', placeholder: o.ph, autocomplete: o.ac, inputmode: o.mode, value: o.value, min: o.lo, max: o.hi, disabled: o.off, 'aria-describedby': o.help ? c.id(`${key}-h`) : undefined }),
  o.help ? h('p.al-help', { id: c.id(`${key}-h`) }, o.help) : null);
const select = (c, key, label, options, o = {}) => h('div.al-field', { class: o.cls }, h('label.al-label', { for: c.id(key) }, label),
  h('select.al-select', { id: c.id(key), name: key, autocomplete: o.ac }, options.map((t, i) => h('option', { value: String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-'), selected: i === (o.sel || 0) }, t))));

const BASE = 'display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; padding: clamp(1.25rem, 4vw, 2rem);';
const HEAD = '.form-head { display: grid; gap: .35rem; } .form-head > * { margin: 0; }';
const GRID = '.form-grid { display: grid; gap: 1rem; } @media (min-width: 36em) { .form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }';
const ACTIONS = '.form-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .75rem; }';
const FILE = 'label.form-file { position: relative; cursor: pointer; } label.form-file:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }';
const SET = '.form-set { display: grid; gap: 1rem; min-width: 0; margin: 0; padding: 0; border: 0; } .form-set legend { margin: 0 0 .75rem; padding: 0; font-weight: 700; }';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';

// ---- wizard --------------------------------------------------------------------------------------------------------------------------
const STEPS = ['Account', 'Workspace', 'Plan'];
const PLANS = [['Starter', 'Free', 'For trying things out'], ['Pro', '$12', 'per seat, billed yearly'], ['Team', '$29', 'per seat, with SSO']];
const WIZ = [1, 2, 3].map((n) => `
      &:has(.form-r${n}:checked) .form-p${n} { display: grid; }
      &:has(.form-r${n}:checked) .form-steps li:nth-child(${n}) .form-step { color: var(--al-fg); }
      &:has(.form-r${n}:checked) .form-steps li:nth-child(${n}) .form-step__n { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      &:has(.form-r${n}:focus-visible) .form-steps li:nth-child(${n}) .form-step { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      &:has(.form-r${n}:checked) .form-bar > span { width: ${Math.round((n * 100) / 3)}%; }
      ${Array.from({ length: n - 1 }, (_, k) => `&:has(.form-r${n}:checked) .form-steps li:nth-child(${k + 1}) .form-step__n { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); }`).join(' ')}`).join('');

export default [
  {
    id: 'forms-wizard-steps', name: 'Multi-step form with progress',
    blurb: 'A three-step sign-up wizard (account, workspace, plan) with a numbered step header, a progress bar and Back and Continue buttons. Steps switch with native radio inputs, so it works without JavaScript.',
    tags: ['wizard', 'steps', 'progress', 'sign-up'],
    build: (c) => h('form.al-card', { action: '/start', method: 'post' },
      [1, 2, 3].map((n) => h(`input.al-sr.form-r${n}`, { type: 'radio', name: c.id('step'), id: c.id(`s${n}`), checked: n === 1 })),
      h('ol.form-steps', {}, STEPS.map((t, i) => h('li', {}, h('label.form-step', { for: c.id(`s${i + 1}`) }, h('span.form-step__n', {}, i + 1), h('span', {}, t))))),
      h('div.form-bar', { 'aria-hidden': 'true' }, h('span')),
      h('div.form-panel.form-p1', {}, h('h3.al-h3', {}, 'Create your account'), field(c, 'name', 'Full name', { ac: 'name', ph: 'Amina Yusuf' }), field(c, 'email', 'Work email', { type: 'email', ac: 'email', ph: T.email }),
        field(c, 'pw', 'Password', { type: 'password', ac: 'new-password', help: 'At least 12 characters.' }),
        h('div.form-nav', {}, h('label.al-btn.al-btn--primary', { for: c.id('s2') }, 'Continue', icon('arrow-right', { size: 18 })))),
      h('div.form-panel.form-p2', {}, h('h3.al-h3', {}, 'Set up your workspace'), field(c, 'ws', 'Workspace name', { ph: 'Acme design team' }), select(c, 'size', 'Team size', ['Just me', '2 to 10 people', '11 to 50 people', 'More than 50'], { sel: 1 }),
        h('label.al-check', {}, h('input', { type: 'checkbox', name: c.id('tips'), checked: true }), h('span', {}, 'Send me a short onboarding guide')),
        h('div.form-nav', {}, h('label.al-btn.al-btn--secondary', { for: c.id('s1') }, icon('arrow-left', { size: 18 }), 'Back'), h('label.al-btn.al-btn--primary', { for: c.id('s3') }, 'Continue', icon('arrow-right', { size: 18 })))),
      h('div.form-panel.form-p3', {}, h('h3.al-h3', {}, 'Choose a plan'),
        h('div.form-plans', { role: 'radiogroup', 'aria-label': 'Plan' }, PLANS.map(([n, price, sub], i) => h('label.form-plan', {}, h('input.al-sr', { type: 'radio', name: c.id('plan'), value: n.toLowerCase(), checked: i === 1 }),
          h('span.form-plan__t', {}, h('b', {}, n), h('span.al-small.al-muted', {}, sub)), h('b.form-plan__p', {}, price)))),
        h('div.form-nav', {}, h('label.al-btn.al-btn--secondary', { for: c.id('s2') }, icon('arrow-left', { size: 18 }), 'Back'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Create account')))),
    css: `
      ${BASE} width: min(100%, 32rem);
      .form-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; margin: 0; padding: 0; list-style: none; }
      .form-step { display: flex; flex-direction: column; align-items: center; gap: .4rem; padding: .25rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .8125rem; font-weight: 600; cursor: pointer; text-align: center; }
      .form-step__n { display: grid; place-items: center; width: 2rem; height: 2rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); font-size: .875rem; transition: background-color .2s ease, color .2s ease; }
      .form-bar { height: .3rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .form-bar > span { display: block; width: 33.33%; height: 100%; border-radius: inherit; background: var(--al-accent); transition: width .35s ease; }
      .form-panel { display: none; grid-template-columns: minmax(0, 1fr); gap: 1rem; } .form-panel > h3 { margin: 0; }
      label.al-btn { cursor: pointer; } .form-nav { display: flex; justify-content: space-between; gap: .75rem; margin-top: .5rem; } .form-nav > :last-child { margin-inline-start: auto; }
      .form-plans { display: grid; gap: .6rem; }
      .form-plan { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem 1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); cursor: pointer; }
      .form-plan__t { display: grid; min-width: 0; } .form-plan__p { font: var(--al-h-weight) 1.25rem / 1 var(--al-font-display); }
      .form-plan:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); } .form-plan:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      ${WIZ}
    `,
    motion: RISE,
  },
  {
    id: 'forms-profile-settings', name: 'Profile settings form',
    blurb: 'A settings card with a photo changer, first and last name, a username with a fixed prefix, a locked verified email, a bio with a character hint, a time zone select and Cancel and Save buttons.',
    tags: ['settings', 'profile', 'avatar', 'input-group'],
    build: (c) => h('form.al-card', { action: '/settings/profile', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'Profile'), h('p.al-muted', {}, 'This is how you appear to your team.')),
      h('div.form-photo', {}, avatar(1, 'xl'), h('div.form-photo__text', {}, h('b', {}, 'Profile photo'), h('span.al-small.al-muted', {}, 'JPG or PNG, at least 400 px wide.')),
        h('label.al-btn.al-btn--secondary.al-btn--sm.form-file', {}, 'Change', h('input.al-sr', { type: 'file', name: 'photo', accept: 'image/*', 'aria-label': 'Choose a profile photo' }))),
      h('div.form-grid', {}, field(c, 'first', 'First name', { ac: 'given-name', value: 'Amina' }), field(c, 'last', 'Last name', { ac: 'family-name', value: 'Yusuf' })),
      h('div.al-field', {}, h('label.al-label', { for: c.id('user') }, 'Username'), h('div.form-group', {}, h('span.form-addon', {}, 'anotherlibrary.com/'), h('input.al-input', { id: c.id('user'), name: 'user', type: 'text', value: 'amina', autocomplete: 'username' }))),
      h('div.al-field', {}, h('label.al-label', { for: c.id('mail') }, 'Email'), h('div.form-group', {}, h('input.al-input', { id: c.id('mail'), name: 'mail', type: 'email', value: 'amina@example.com', disabled: true }), h('span.al-badge.al-badge--success.form-tag', {}, icon('badge-check', { size: 14 }), 'Verified'))),
      field(c, 'bio', 'Bio', { area: true, rows: 3, max: 160, help: 'Up to 160 characters. Shown on your public profile.' }),
      select(c, 'tz', 'Time zone', ['(UTC+03:00) Nairobi', '(UTC+00:00) London', '(UTC+01:00) Lagos', '(UTC-05:00) New York'], { ac: 'off' }),
      h('div.form-actions', {}, h('button.al-btn.al-btn--secondary', { type: 'button' }, 'Cancel'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save changes'))),
    css: `
      ${BASE} width: min(100%, 34rem);
      ${HEAD} ${GRID} ${ACTIONS} ${FILE}
      .form-photo { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1rem; } .form-photo__text { display: grid; flex: 1 1 10rem; min-width: 0; }
      .form-group { display: flex; align-items: stretch; min-width: 0; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); overflow: hidden; } .form-group:has(.al-input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .form-group .al-input { flex: 1; min-width: 0; border: 0; border-radius: 0; box-shadow: none; background: transparent; } .form-group .al-input:focus-visible { outline: none; }
      .form-addon { display: flex; align-items: center; padding-inline: .85rem; border-inline-end: var(--al-hair) solid var(--al-border-strong); background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; white-space: nowrap; }
      .form-tag { align-self: center; margin-inline: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'forms-checkout-details', name: 'Shipping and payment form',
    blurb: 'A checkout form in three fieldsets: contact email, shipping address with country, city and postcode, and card number, expiry and CVC with the right autocomplete hints, then one Pay button.',
    tags: ['checkout', 'address', 'payment', 'fieldset'],
    build: (c) => h('form.al-card', { action: '/checkout', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'Checkout'), h('p.al-muted', {}, 'Delivery and payment for order 20418.')),
      h('fieldset.form-set', {}, h('legend', {}, 'Contact'), field(c, 'email', 'Email', { type: 'email', ac: 'email', ph: T.email })),
      h('fieldset.form-set', {}, h('legend', {}, 'Shipping address'), select(c, 'country', 'Country', ['Kenya', 'Uganda', 'Tanzania', 'Rwanda'], { ac: 'shipping country' }), field(c, 'street', 'Street address', { ac: 'shipping street-address' }),
        h('div.form-grid', {}, field(c, 'city', 'City', { ac: 'shipping address-level2' }), field(c, 'zip', 'Postcode', { ac: 'shipping postal-code', mode: 'numeric' }))),
      h('fieldset.form-set', {}, h('legend', {}, 'Payment'), field(c, 'card', 'Card number', { ac: 'cc-number', mode: 'numeric', ph: '1234 1234 1234 1234' }),
        h('div.form-grid', {}, field(c, 'exp', 'Expiry', { ac: 'cc-exp', mode: 'numeric', ph: 'MM / YY' }), field(c, 'cvc', 'CVC', { ac: 'cc-csc', mode: 'numeric', ph: '123' })),
        h('label.al-check', {}, h('input', { type: 'checkbox', name: c.id('save') }), h('span', {}, 'Save this card for next time'))),
      h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { type: 'submit' }, icon('lock', { size: 18 }), 'Pay $128.00'),
      h('p.form-note', {}, icon('shield-check', { size: 16 }), h('span', {}, 'Payments are encrypted. We never see your full card number.'))),
    css: `
      ${BASE} width: min(100%, 34rem);
      ${HEAD} ${GRID} ${SET}
      .form-note { display: flex; align-items: flex-start; justify-content: center; gap: .5rem; margin: 0; color: var(--al-muted); font-size: .8125rem; text-align: center; } .form-note .al-icon { flex: none; margin-top: .1rem; }
    `,
    motion: RISE,
  },
  {
    id: 'forms-survey-scale', name: 'Survey with rating scales',
    blurb: 'A short survey: a five-point ease scale, an eleven-point recommend scale that wraps to two rows on phones, end labels under each scale and an open question. Radios keep it keyboard friendly.',
    tags: ['survey', 'scale', 'nps', 'radio'],
    build: (c) => h('form.al-card', { action: '/survey', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'How was your first week?'), h('p.al-muted', {}, 'Three quick questions. It takes under a minute.')),
      h('fieldset.form-q', {}, h('legend', {}, '1. How easy was it to get set up?'),
        h('div.form-scale.form-scale--5', {}, [1, 2, 3, 4, 5].map((n) => h('label.form-opt', {}, h('input.al-sr', { type: 'radio', name: c.id('easy'), value: String(n), checked: n === 4 }), h('span', {}, n)))),
        h('div.form-ends', { 'aria-hidden': 'true' }, h('span', {}, 'Very hard'), h('span', {}, 'Very easy'))),
      h('fieldset.form-q', {}, h('legend', {}, '2. How likely are you to recommend us to a colleague?'),
        h('div.form-scale.form-scale--11', {}, Array.from({ length: 11 }, (_, n) => h('label.form-opt', {}, h('input.al-sr', { type: 'radio', name: c.id('nps'), value: String(n) }), h('span', {}, n)))),
        h('div.form-ends', { 'aria-hidden': 'true' }, h('span', {}, 'Not likely'), h('span', {}, 'Extremely likely'))),
      field(c, 'why', '3. What is the main reason for your answers?', { area: true, rows: 3, ph: 'Tell us in your own words' }),
      h('div.form-actions', {}, h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send answers'))),
    css: `
      ${BASE} width: min(100%, 34rem);
      ${HEAD} ${ACTIONS}
      .form-q { display: grid; gap: .7rem; min-width: 0; margin: 0; padding: 0; border: 0; } .form-q legend { margin-bottom: .7rem; padding: 0; font-weight: 600; line-height: 1.4; }
      .form-scale { display: grid; gap: .4rem; } .form-scale--5 { grid-template-columns: repeat(5, minmax(0, 1fr)); } .form-scale--11 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
      @media (min-width: 36em) { .form-scale--11 { grid-template-columns: repeat(11, minmax(0, 1fr)); } }
      .form-opt { position: relative; display: grid; place-items: center; min-height: 2.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); font-weight: 600; cursor: pointer; transition: background-color .15s ease, color .15s ease; }
      .form-opt:hover { border-color: var(--al-accent); } .form-opt:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .form-opt:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .form-ends { display: flex; justify-content: space-between; gap: 1rem; color: var(--al-muted); font-size: .8125rem; }
    `,
    motion: RISE,
  },
  {
    id: 'forms-inline-edit', name: 'Inline edit rows',
    blurb: 'A details card where each row shows a label and its value; Edit opens that row into an input with a Save button and the link turns into Cancel. One row open at a time, no JavaScript.',
    tags: ['inline-edit', 'details', 'profile', 'rows'],
    build: (c) => h('div.al-card', {},
      h('header.form-head', {}, h('h3.al-h3', {}, 'Personal details'), h('p.al-muted', {}, 'Select Edit to change a value in place.')),
      h('div.form-rows', {}, [['Full name', 'Amina Yusuf', 'text', 'name'], ['Email', 'amina@example.com', 'email', 'email'], ['Phone', '+254 700 000 000', 'tel', 'tel'], ['Address', '14 Orchard Lane, Karen', 'text', 'street-address']].map(([label, value, type, ac], i) =>
        h('details.form-row', { name: c.id('edit') }, h('summary.form-sum', {}, h('span.form-k', {}, label), h('span.form-v', {}, value), h('span.form-link', {}, h('span.form-on', {}, 'Edit'), h('span.form-off', {}, 'Cancel'), h('span.al-sr', {}, ` ${label}`))),
          h('form.form-body', { action: '/profile', method: 'post' }, field(c, `f${i}`, label, { type, value, ac }), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Save')))))),
    css: `
      display: grid; grid-template-columns: minmax(0, 1fr); gap: 1rem; width: min(100%, 34rem); padding: clamp(1.25rem, 4vw, 2rem);
      ${HEAD}
      .form-rows { border-top: var(--al-hair) solid var(--al-border); } .form-row { border-bottom: var(--al-hair) solid var(--al-border); }
      .form-sum { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .1rem 1rem; min-height: 3.5rem; padding-block: .85rem; cursor: pointer; list-style: none; } .form-sum::-webkit-details-marker { display: none; } .form-sum:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .form-k { grid-column: 1; color: var(--al-muted); font-size: .8125rem; font-weight: 600; letter-spacing: .02em; } .form-v { grid-column: 1; grid-row: 2; min-width: 0; overflow-wrap: anywhere; font-weight: 500; }
      .form-link { grid-column: 2; grid-row: 1 / span 2; color: var(--al-accent-ink); font-size: .9375rem; font-weight: 600; } .form-off { display: none; } .form-row[open] .form-on { display: none; } .form-row[open] .form-off { display: inline; } .form-row[open] .form-v { display: none; }
      .form-body { display: flex; flex-wrap: wrap; align-items: flex-end; gap: .75rem; padding-bottom: 1.1rem; } .form-body .al-field { flex: 1 1 14rem; min-width: 0; }
    `,
    motion: RISE,
  },
  {
    id: 'forms-feedback-faces', name: 'Feedback form with faces',
    blurb: 'A feedback form: five face icons for how it went, topic chips for bug, idea or question, a message box, a screenshot attach button and a contact-me checkbox. Selected faces and chips light up.',
    tags: ['feedback', 'rating', 'chips', 'attachment'],
    build: (c) => h('form.al-card', { action: '/feedback', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'Send us feedback'), h('p.al-muted', {}, 'We read every message. Tell us what happened.')),
      h('fieldset.form-q', {}, h('legend', {}, 'How was your experience?'), h('div.form-faces', {}, [['angry', 'Very unhappy'], ['frown', 'Unhappy'], ['meh', 'Neutral'], ['smile', 'Happy'], ['laugh', 'Very happy']].map(([ic, l], i) =>
        h('label.form-face', {}, h('input.al-sr', { type: 'radio', name: c.id('mood'), value: l.toLowerCase().replace(/ /g, '-'), checked: i === 3 }), icon(ic, { size: 26 }), h('span.al-sr', {}, l))))),
      h('fieldset.form-q', {}, h('legend', {}, 'What is it about?'), h('div.form-chips', {}, ['Bug', 'Idea', 'Question', 'Praise'].map((t, i) => h('label.form-chip', {}, h('input.al-sr', { type: 'radio', name: c.id('topic'), value: t.toLowerCase(), checked: i === 1 }), t)))),
      field(c, 'msg', 'Your message', { area: true, rows: 4, ph: 'What would make this better?' }),
      h('div.form-attach', {}, h('label.al-btn.al-btn--secondary.al-btn--sm.form-file', {}, icon('paperclip', { size: 16 }), 'Attach a screenshot', h('input.al-sr', { type: 'file', name: 'shot', accept: 'image/*', 'aria-label': 'Attach a screenshot' })), h('span.al-small.al-muted', {}, 'PNG or JPG, up to 5 MB')),
      h('label.al-check', {}, h('input', { type: 'checkbox', name: c.id('reply'), checked: true }), h('span', {}, 'You can contact me about this')),
      h('div.form-actions', {}, h('button.al-btn.al-btn--primary', { type: 'submit' }, icon('send', { size: 18 }), 'Send feedback'))),
    css: `
      ${BASE} width: min(100%, 32rem);
      ${HEAD} ${ACTIONS} ${FILE}
      .form-q { display: grid; gap: .7rem; min-width: 0; margin: 0; padding: 0; border: 0; } .form-q legend { margin-bottom: .7rem; padding: 0; font-weight: 600; }
      .form-faces { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .4rem; }
      .form-face { position: relative; display: grid; place-items: center; min-height: 3.25rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); color: var(--al-muted); cursor: pointer; transition: color .15s ease, background-color .15s ease, border-color .15s ease; }
      .form-face:hover { color: var(--al-fg); } .form-face:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); } .form-face:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .form-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
      .form-chip { position: relative; display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1.1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; font-size: .9375rem; font-weight: 500; cursor: pointer; }
      .form-chip:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .form-chip:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .form-attach { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; }
    `,
    motion: RISE,
  },
  {
    id: 'forms-booking-request', name: 'Booking request form',
    blurb: 'A booking form with a service select, native date picker, time select, party size and notes, followed by a price summary with a total and one Request booking button. Works for clinics, studios and trades.',
    tags: ['booking', 'date', 'summary', 'service'],
    build: (c) => h('form.al-card', { action: '/book', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'Book a session'), h('p.al-muted', {}, 'Pick a time and we will confirm within the hour.')),
      select(c, 'svc', 'Service', ['Initial consultation, 30 min', 'Full assessment, 60 min', 'Follow-up, 20 min'], { sel: 1 }),
      h('div.form-grid', {}, field(c, 'date', 'Date', { type: 'date', value: '2026-12-14' }), select(c, 'time', 'Time', ['09:00', '10:30', '13:00', '15:30', '17:00'], { sel: 2 })),
      h('div.form-grid', {}, field(c, 'people', 'Number of people', { type: 'number', lo: 1, hi: 12, value: '1' }), field(c, 'phone', 'Phone', { type: 'tel', ac: 'tel', ph: '+254 700 000 000' })),
      field(c, 'notes', 'Notes (optional)', { area: true, rows: 3, ph: 'Anything we should know before you arrive?' }),
      h('dl.form-sum', {}, h('div', {}, h('dt', {}, 'Full assessment'), h('dd', {}, '$90.00')), h('div', {}, h('dt', {}, 'Booking fee'), h('dd', {}, '$0.00')), h('div.form-total', {}, h('dt', {}, 'Total due on the day'), h('dd', {}, '$90.00'))),
      h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { type: 'submit' }, icon('calendar-check', { size: 18 }), 'Request booking')),
    css: `
      ${BASE} width: min(100%, 34rem);
      ${HEAD} ${GRID}
      .form-sum { display: grid; gap: .5rem; margin: 0; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); } .form-sum > div { display: flex; justify-content: space-between; gap: 1rem; }
      .form-sum dt { color: var(--al-muted); } .form-sum dd { margin: 0; font-variant-numeric: tabular-nums; } .form-sum .form-total { margin-top: .2rem; padding-top: .7rem; border-top: var(--al-hair) solid var(--al-border-strong); font-weight: 700; } .form-total dt { color: var(--al-fg); }
    `,
    motion: RISE,
  },
  {
    id: 'forms-onboarding-checklist', name: 'Onboarding checklist',
    blurb: 'A setup checklist of five tasks with custom checkboxes, an Open link on each and a segmented progress bar. CSS counters count the ticked tasks live, so the summary updates without a script.',
    tags: ['checklist', 'onboarding', 'progress', 'counter'],
    build: (c) => h('form.al-card', { action: '/onboarding', method: 'post' },
      h('header.form-head', {}, h('h3.al-h3', {}, 'Get started'), h('p.al-muted', {}, 'Finish setup to unlock the full product.')),
      h('ul.form-tasks', {}, [['Create your workspace', true], ['Invite two teammates', true], ['Connect a data source', true], ['Set up billing', false], ['Publish your first page', false]].map(([t, on], i) =>
        h('li.form-task', {}, h('label.form-tick', {}, h('input.al-sr', { type: 'checkbox', name: c.id(`t${i}`), checked: on }), h('span.form-box', { 'aria-hidden': 'true' }, icon('check', { size: 14 })), h('span.form-text', {}, t)), h('a.al-link', { href: `#task-${i + 1}` }, 'Open', h('span.al-sr', {}, ` ${t}`))))),
      h('div.form-progress', {}, h('div.form-seg', { 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map(() => h('span'))), h('p.form-count.al-small.al-muted', {}, ' of 5 tasks complete'))),
    css: `
      ${BASE} width: min(100%, 30rem); counter-reset: done;
      ${HEAD}
      .form-tasks { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); } .form-task { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .form-tick { position: relative; display: flex; flex: 1; align-items: center; gap: .8rem; min-width: 0; padding-block: .7rem; cursor: pointer; } .form-tick input:checked { counter-increment: done; }
      .form-box { display: grid; place-items: center; flex: none; width: 1.5rem; height: 1.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-accent-fg); transition: background-color .15s ease, border-color .15s ease; } .form-box .al-icon { opacity: 0; transition: opacity .15s ease; }
      .form-tick:has(input:checked) .form-box { border-color: var(--al-accent); background: var(--al-accent); } .form-tick:has(input:checked) .form-box .al-icon { opacity: 1; } .form-tick:has(input:checked) .form-text { color: var(--al-muted); text-decoration: line-through; } .form-tick:has(input:focus-visible) .form-box { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .form-text { min-width: 0; font-weight: 500; }
      .form-progress { display: grid; gap: .6rem; } .form-seg { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .3rem; } .form-seg > span { height: .4rem; border-radius: 999px; background: var(--al-border); transition: background-color .2s ease; }
      .form-count { margin: 0; } .form-count::before { content: counter(done); font-weight: 700; color: var(--al-fg); }
      ${[1, 2, 3, 4, 5].map((n) => `&:has(.form-task:nth-child(${n}) input:checked) .form-seg > span:nth-child(${n}) { background: var(--al-accent); }`).join(' ')}
    `,
  },
];
