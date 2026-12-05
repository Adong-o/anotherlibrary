// More dialogs for the modal family. Same rules as modal.mjs: a button with popovertarget opens a [popover] in the top layer,
// Esc and a click outside close it, no JavaScript. Radios drive the lightbox and the tour; :valid drives the typed confirmation.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ROOT = 'display: grid; place-items: center; background: transparent;';
const BOX = (w = 30) => `.modal-box { width: min(${w}rem, calc(100vw - 2rem)); padding: clamp(1.25rem, 1rem + 1.5vw, 1.75rem); }`;
const COPY = '.modal-copy { display: grid; gap: .35rem; min-width: 0; } .modal-copy > * { margin: 0; }';
const HEAD = `.modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; } ${COPY} .modal-x { flex: none; margin: -.5rem -.5rem 0 0; }`;
const BODY = '.modal-body { display: grid; gap: 1.1rem; }';
const FOOT = '.modal-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .6rem; margin-top: .5rem; } .modal-actions .al-btn { flex: 1 1 8rem; } @media (min-width: 40em) { .modal-actions .al-btn { flex: 0 0 auto; } }';
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';

const hide = (c) => ({ popovertarget: c.id('dialog'), popovertargetaction: 'hide' });
const close = (c) => h('button.al-btn.al-btn--ghost.al-btn--icon.modal-x', { type: 'button', 'aria-label': 'Close', ...hide(c) }, icon('x', { size: 20 }));
const head = (c, title, sub) => h('header.modal-head', {}, h('div.modal-copy', {}, h('h2.al-h3', { id: c.id('title') }, title), sub ? h('p.al-muted', {}, sub) : null), close(c));
const trigger = (c, label, ic, cls = 'al-btn--primary') => h(`button.al-btn.${cls}`, { type: 'button', popovertarget: c.id('dialog') }, ic ? icon(ic, { size: 18 }) : null, label);
const pop = (c, cls, ...kids) => h(`div.al-pop.${cls}`, { id: c.id('dialog'), popover: 'auto', role: 'dialog', 'aria-labelledby': c.id('title') }, ...kids);
const cancel = (c, label = 'Cancel') => h('button.al-btn.al-btn--secondary', { type: 'button', ...hide(c) }, label);

const VIS = [['lock', 'Private', 'Only you and people you invite'], ['users', 'Team', 'Everyone in your workspace'], ['globe', 'Public', 'Anyone with the link']];
const PEOPLE = [[0, 'Amina Yusuf', 'amina@example.com', 'Owner'], [1, 'Daniel Kimani', 'daniel@example.com', 'Can edit'], [2, 'Sofia Rossi', 'sofia@example.com', 'Can view']];
const PREFS = [['Email', 'Product news and receipts', true], ['Push', 'Mentions and replies', true], ['SMS', 'Security alerts only', false], ['Weekly digest', 'A summary every Monday', true]];
const TOUR = [['layout-dashboard', 'Start from a dashboard', 'Everything you are working on lives in one place, so you always know what is next.'], ['users', 'Bring your team in', 'Invite people by email and set what each person can see or change.'], ['rocket', 'Ship when you are ready', 'Review, approve and publish with one click. You can always roll back.']];
const ACTS = [['share-2', 'Share'], ['copy', 'Duplicate'], ['folder-input', 'Move to folder'], ['archive', 'Archive'], ['trash-2', 'Delete', true]];

export default [
  {
    id: 'modal-form-create', name: 'Create project form',
    blurb: 'A dialog with a short form: project name, description and a visibility choice shown as three radio cards (private, team, public), then Cancel and Create buttons. Opens with the native popover API.',
    tags: ['dialog', 'form', 'radio-cards', 'create'],
    build: (c) => h('div', {}, trigger(c, 'New project', 'plus'),
      pop(c, 'modal-box', h('form.modal-body', { action: '/projects', method: 'post' },
        head(c, 'Create a project', 'Projects keep files, tasks and people together.'),
        h('div.al-field', {}, h('label.al-label', { for: c.id('name') }, 'Project name'), h('input.al-input', { id: c.id('name'), name: 'name', type: 'text', placeholder: 'Website redesign', autocomplete: 'off', required: true })),
        h('div.al-field', {}, h('label.al-label', { for: c.id('about') }, 'Description'), h('textarea.al-textarea', { id: c.id('about'), name: 'about', rows: 3, placeholder: 'What is this project for?' })),
        h('fieldset.modal-set', {}, h('legend', {}, 'Who can see it?'),
          h('div.modal-opts', {}, VIS.map(([ic, t, d], i) => h('label.modal-opt', {}, h('input.al-sr', { type: 'radio', name: c.id('vis'), value: slug(t), checked: i === 1 }), icon(ic, { size: 20 }), h('span', {}, h('b', {}, t), h('small', {}, d)))))),
        h('div.modal-actions', {}, cancel(c), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Create project'))))),
    css: `
      ${ROOT} ${BOX(30)} ${HEAD} ${BODY} ${FOOT}
      .modal-set { display: grid; gap: .6rem; min-width: 0; margin: 0; padding: 0; border: 0; } .modal-set legend { margin: 0 0 .6rem; padding: 0; font-size: .875rem; font-weight: 600; }
      .modal-opts { display: grid; gap: .5rem; }
      .modal-opt { position: relative; display: flex; align-items: flex-start; gap: .75rem; padding: .8rem .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); cursor: pointer; transition: border-color .15s ease, background-color .15s ease; }
      .modal-opt > .al-icon { margin-top: .15rem; color: var(--al-accent-ink); } .modal-opt > span { display: grid; min-width: 0; } .modal-opt small { color: var(--al-muted); line-height: 1.4; }
      .modal-opt:hover { border-color: var(--al-accent); } .modal-opt:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); } .modal-opt:has(input:focus-visible) { ${FOCUS} }
    `,
  },
  {
    id: 'modal-share', name: 'Share dialog',
    blurb: 'A share dialog: a selectable link field with an access select, a people list with a role select per person, an invite-by-email row and a Done button. The link selects in one click.',
    tags: ['dialog', 'share', 'people', 'permissions'],
    build: (c) => h('div', {}, trigger(c, 'Share', 'share-2'),
      pop(c, 'modal-box', h('div.modal-body', {},
        head(c, 'Share “Q4 roadmap”', 'Invite people or send the link.'),
        h('div.al-field', {}, h('label.al-label', { for: c.id('link') }, 'Link'),
          h('div.modal-link', {}, h('input.al-input', { id: c.id('link'), type: 'text', readonly: true, value: 'https://app.example.com/d/q4-roadmap' }),
            h('select.al-select', { 'aria-label': 'Who can open the link', name: 'access' }, h('option', { value: 'view', selected: true }, 'Can view'), h('option', { value: 'edit' }, 'Can edit'), h('option', { value: 'off' }, 'Off')))),
        h('form.al-inline-form', { action: '/share/invite', method: 'post' }, h('label.al-sr', { for: c.id('mail') }, 'Invite by email'), h('input.al-input', { id: c.id('mail'), type: 'email', name: 'email', placeholder: 'Add people by email', autocomplete: 'off' }), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Invite')),
        h('ul.modal-people', {}, PEOPLE.map(([i, name, mail, role]) => h('li', {}, avatar(i), h('span.modal-who', {}, h('b', {}, name), h('small', {}, mail)),
          role === 'Owner' ? h('span.modal-role', {}, role) : h('select.al-select.modal-pick', { 'aria-label': `Role for ${name}`, name: `role-${i}` }, ['Can edit', 'Can view', 'Remove'].map((t) => h('option', { value: slug(t), selected: t === role }, t)))))),
        h('div.modal-actions', {}, h('button.al-btn.al-btn--primary', { type: 'button', ...hide(c) }, 'Done')))),),
    css: `
      ${ROOT} ${BOX(32)} ${HEAD} ${BODY} ${FOOT}
      .modal-link { display: grid; gap: .5rem; } .modal-link .al-input { user-select: all; text-overflow: ellipsis; }
      @media (min-width: 36em) { .modal-link { grid-template-columns: minmax(0, 1fr) 8.5rem; } }
      .modal-people { display: grid; gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .modal-people li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: .15rem .75rem; padding-block: .6rem; border-top: var(--al-hair) solid var(--al-border); }
      .modal-who { display: grid; min-width: 0; } .modal-who b { overflow-wrap: anywhere; font-size: .9375rem; } .modal-who small { overflow-wrap: anywhere; color: var(--al-muted); }
      .modal-pick, .modal-role { grid-column: 2; } .modal-role { color: var(--al-muted); font-size: .9375rem; }
      @media (min-width: 36em) { .modal-people li { grid-template-columns: auto minmax(0, 1fr) 8.5rem; } .modal-pick, .modal-role { grid-column: 3; text-align: end; } }
    `,
  },
  {
    id: 'modal-upgrade', name: 'Upgrade to Pro',
    blurb: 'An upgrade dialog with a photograph banner, a Pro badge, a headline, a short list of what unlocks, the price and a full-width Upgrade button with a quiet Maybe later link underneath.',
    tags: ['dialog', 'upgrade', 'pricing', 'photo'],
    build: (c) => h('div', {}, trigger(c, 'Upgrade', 'sparkles'),
      pop(c, 'modal-box', photo({ theme: 'workspace', n: 1, ratio: '16 / 7', cls: 'al-photo--flat', sizes: '(min-width: 36em) 30rem, 100vw' }),
        h('div.modal-in', {},
          h('header.modal-head', {}, h('div.modal-copy', {}, h('span.al-badge.al-badge--accent.modal-tag', {}, 'Pro'), h('h2.al-h3', { id: c.id('title') }, 'Unlock the full workspace'), h('p.al-muted', {}, 'Everything in Free, plus the tools bigger teams ask for.')), close(c)),
          h('ul.al-check-list', {}, ['Unlimited projects and guests', 'Version history for 12 months', 'Advanced roles and audit log', 'Priority support in under 4 hours'].map((t) => h('li', {}, icon('check', { size: 18 }), h('span', {}, t)))),
          h('p.modal-price', {}, h('b', {}, '$12'), h('span', {}, ' per seat a month, billed yearly')),
          h('div.modal-stack', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/billing/upgrade' }, 'Upgrade to Pro'), h('button.al-btn.al-btn--ghost', { type: 'button', ...hide(c) }, 'Maybe later'))))),
    css: `
      ${ROOT} ${BOX(30)} ${HEAD}
      .modal-box { padding: 0; } .modal-in { display: grid; gap: 1.1rem; padding: clamp(1.25rem, 1rem + 1.5vw, 1.75rem); }
      .modal-tag { justify-self: start; }
      .modal-price { margin: 0; color: var(--al-muted); } .modal-price b { color: var(--al-fg); font: var(--al-h-weight) 1.75rem / 1 var(--al-font-display); }
      .modal-stack { display: grid; gap: .5rem; } .modal-stack .al-btn { width: 100%; justify-content: center; }
    `,
  },
  {
    id: 'modal-lightbox', name: 'Photo lightbox',
    blurb: 'A photo viewer dialog: three landscape photographs, previous and next buttons over the picture, a caption bar with a counter and a close button. The slides switch with radio inputs, no JavaScript.',
    tags: ['dialog', 'lightbox', 'gallery', 'photo'],
    build: (c) => h('div', {}, trigger(c, 'Open gallery', 'images', 'al-btn--secondary'),
      pop(c, 'al-pop--wide.modal-box',
        [1, 2, 3].map((n) => h(`input.al-sr.modal-r${n}`, { type: 'radio', name: c.id('slide'), id: c.id(`s${n}`), 'aria-label': `Show photo ${n}`, checked: n === 1 })),
        h('button.al-btn.al-btn--icon.modal-x', { type: 'button', 'aria-label': 'Close gallery', ...hide(c) }, icon('x', { size: 20 })),
        [['Terrace at golden hour', 0], ['Quiet morning on the lake', 1], ['Market street after rain', 2]].map(([cap, i], k) => h(`figure.modal-slide.modal-s${k + 1}`, {},
          photo({ theme: 'travel', n: i, ratio: '3 / 2', cls: 'al-photo--flat', sizes: '(min-width: 48em) 46rem, 100vw' }),
          h('label.al-btn.al-btn--icon.modal-prev', { for: c.id(`s${((k + 2) % 3) + 1}`) }, icon('chevron-left', { size: 22 }), h('span.al-sr', {}, 'Previous photo')),
          h('label.al-btn.al-btn--icon.modal-next', { for: c.id(`s${((k + 1) % 3) + 1}`) }, icon('chevron-right', { size: 22 }), h('span.al-sr', {}, 'Next photo')),
          h('figcaption.modal-cap', {}, h('span', { id: k === 0 ? c.id('title') : undefined }, cap), h('span.modal-n', {}, `${k + 1} / 3`)))))),
    css: `
      ${ROOT}
      .modal-box { position: relative; width: min(46rem, calc(100vw - 2rem)); padding: 0; }
      .modal-slide { position: relative; display: none; margin: 0; }
      ${[1, 2, 3].map((n) => `&:has(.modal-r${n}:checked) .modal-s${n} { display: block; } &:has(.modal-r${n}:focus-visible) .modal-s${n} .modal-next { ${FOCUS} }`).join(' ')}
      .modal-x { position: absolute; z-index: 5; inset-block-start: .6rem; inset-inline-end: .6rem; }
      .modal-prev, .modal-next { position: absolute; z-index: 4; inset-block-start: 50%; translate: 0 -50%; cursor: pointer; } .modal-prev { inset-inline-start: .6rem; } .modal-next { inset-inline-end: .6rem; }
      .modal-cap { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem 1.1rem; font-weight: 600; } .modal-n { color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; }
    `,
  },
  {
    id: 'modal-delete-typed', name: 'Type to confirm delete',
    blurb: 'A high-friction delete dialog: the project name must be typed before the red Delete button becomes active. The input uses a pattern, and CSS :valid unlocks the button, so there is no script.',
    tags: ['dialog', 'danger', 'confirm', 'pattern'],
    build: (c) => h('div', {}, trigger(c, 'Delete project', 'trash-2', 'al-btn--danger'),
      pop(c, 'modal-box', h('form.modal-body', { action: '/projects/acme-website/delete', method: 'post' },
        h('header.modal-head', {}, h('div.modal-top', {}, h('span.al-ico.al-ico--danger.al-ico--round', {}, icon('triangle-alert', { size: 22 })), h('div.modal-copy', {}, h('h2.al-h3', { id: c.id('title') }, 'Delete Acme website?'), h('p.al-muted', {}, 'This permanently deletes 128 pages, 2,310 files and every comment. It cannot be undone.'))), close(c)),
        h('div.al-field', {}, h('label.al-label', { for: c.id('confirm') }, 'Type ', h('b', {}, 'Acme website'), ' to confirm'), h('input.al-input', { id: c.id('confirm'), name: 'confirm', type: 'text', required: true, pattern: 'Acme website', autocomplete: 'off', spellcheck: 'false' })),
        h('div.modal-actions', {}, cancel(c), h('button.al-btn.al-btn--danger.modal-go', { type: 'submit' }, 'Delete project'))))),
    css: `
      ${ROOT} ${BOX(30)} ${COPY} ${BODY} ${FOOT}
      .modal-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; } .modal-x { flex: none; margin: -.5rem -.5rem 0 0; }
      .modal-top { display: grid; gap: .85rem; min-width: 0; } @media (min-width: 40em) { .modal-top { grid-template-columns: auto minmax(0, 1fr); align-items: start; } }
      .modal-go { opacity: .45; pointer-events: none; transition: opacity .2s ease; } .modal-box:has(input:valid) .modal-go { opacity: 1; pointer-events: auto; }
    `,
  },
  {
    id: 'modal-preferences', name: 'Notification preferences',
    blurb: 'A settings dialog with four notification channels as switch rows (email, push, SMS, weekly digest), each with a one-line explanation, plus Cancel and Save preferences buttons.',
    tags: ['dialog', 'settings', 'switch', 'notifications'],
    build: (c) => h('div', {}, trigger(c, 'Notification settings', 'bell', 'al-btn--secondary'),
      pop(c, 'modal-box', h('form.modal-body', { action: '/settings/notifications', method: 'post' },
        head(c, 'Notification settings', 'Choose how we reach you.'),
        h('ul.modal-prefs', {}, PREFS.map(([t, d, on], i) => h('li', {}, h('label.modal-pref', {}, h('span.modal-label', {}, h('b', {}, t), h('small', {}, d)), h('input.al-sr', { type: 'checkbox', role: 'switch', name: c.id(`p${i}`), checked: on }), h('span.modal-track', { 'aria-hidden': 'true' }))))),
        h('div.modal-actions', {}, cancel(c), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save preferences'))))),
    css: `
      ${ROOT} ${BOX(28)} ${HEAD} ${BODY} ${FOOT}
      .modal-prefs { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); } .modal-prefs li { border-bottom: var(--al-hair) solid var(--al-border); }
      .modal-pref { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; padding-block: .6rem; cursor: pointer; }
      .modal-label { display: grid; min-width: 0; } .modal-label small { color: var(--al-muted); line-height: 1.4; }
      .modal-track { position: relative; flex: none; width: 2.75rem; height: 1.6rem; border-radius: 999px; background: var(--al-border-strong); transition: background-color .2s ease; }
      .modal-track::after { content: ''; position: absolute; inset: .2rem auto .2rem .2rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-surface); box-shadow: var(--al-shadow-sm); transition: translate .2s ease; }
      .modal-pref input:checked ~ .modal-track { background: var(--al-accent); } .modal-pref input:checked ~ .modal-track::after { translate: 1.15rem 0; } .modal-pref input:focus-visible ~ .modal-track { ${FOCUS} }
    `,
  },
  {
    id: 'modal-tour', name: 'Product tour',
    blurb: 'A three-step welcome tour: an icon, a short title and one sentence per step, progress dots, Back and Next buttons and a Skip link. Steps switch with radio inputs, so it works without JavaScript.',
    tags: ['dialog', 'onboarding', 'tour', 'steps'],
    build: (c) => h('div', {}, trigger(c, 'Take the tour', 'play', 'al-btn--secondary'),
      pop(c, 'modal-box',
        [1, 2, 3].map((n) => h(`input.al-sr.modal-r${n}`, { type: 'radio', name: c.id('step'), id: c.id(`s${n}`), 'aria-label': `Step ${n} of 3`, checked: n === 1 })),
        h('div.modal-top', {}, h('span.modal-count', {}, 'Welcome'), h('button.modal-skip', { type: 'button', ...hide(c) }, 'Skip')),
        TOUR.map(([ic, t, d], k) => h(`section.modal-slide.modal-s${k + 1}`, {}, h('span.al-ico.al-ico--solid.al-ico--round.al-ico--lg', {}, icon(ic, { size: 26 })),
          h(k === 0 ? 'h2.al-h3' : 'h3.al-h3', { id: k === 0 ? c.id('title') : undefined }, t), h('p.al-muted', {}, d),
          h('div.modal-nav', {}, k > 0 ? h('label.al-btn.al-btn--secondary', { for: c.id(`s${k}`) }, 'Back') : h('span'),
            k < 2 ? h('label.al-btn.al-btn--primary', { for: c.id(`s${k + 2}`) }, 'Next', icon('arrow-right', { size: 18 })) : h('button.al-btn.al-btn--primary', { type: 'button', ...hide(c) }, 'Get started')))),
        h('div.modal-dots', { 'aria-hidden': 'true' }, [1, 2, 3].map((n) => h('label', { for: c.id(`s${n}`) }))))),
    css: `
      ${ROOT} ${BOX(26)}
      .modal-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; } .modal-count { color: var(--al-muted); font-size: .8125rem; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; }
      .modal-skip { min-height: 2.75rem; padding-inline: .6rem; margin-inline-end: -.6rem; border: 0; background: none; color: var(--al-muted); font: inherit; font-weight: 600; cursor: pointer; border-radius: var(--al-radius-sm); } .modal-skip:hover { color: var(--al-fg); } .modal-skip:focus-visible { ${FOCUS} }
      .modal-slide { display: none; justify-items: center; gap: .9rem; text-align: center; } .modal-slide > * { margin: 0; }
      ${[1, 2, 3].map((n) => `&:has(.modal-r${n}:checked) .modal-s${n} { display: grid; } &:has(.modal-r${n}:checked) .modal-dots label:nth-child(${n}) { width: 1.6rem; background: var(--al-accent); } &:has(.modal-r${n}:focus-visible) .modal-dots label:nth-child(${n}) { ${FOCUS} }`).join(' ')}
      .modal-nav { display: flex; align-items: center; justify-content: space-between; gap: .6rem; width: 100%; margin-top: .6rem; } .modal-nav .al-btn { cursor: pointer; }
      .modal-dots { display: flex; justify-content: center; gap: .4rem; margin-top: 1.1rem; } .modal-dots label { width: .5rem; height: .5rem; border-radius: 999px; background: var(--al-border-strong); cursor: pointer; transition: width .2s ease, background-color .2s ease; }
    `,
  },
  {
    id: 'modal-success', name: 'Payment received',
    blurb: 'A success dialog after payment: a green check, Payment received, a note about the emailed receipt, a small summary of plan, date and total, and Download receipt and Done buttons.',
    tags: ['dialog', 'success', 'receipt', 'summary'],
    build: (c) => h('div', {}, trigger(c, 'Pay now', 'credit-card'),
      pop(c, 'modal-box', h('div.modal-body', {},
        h('div.modal-hero', {}, h('span.al-ico.al-ico--success.al-ico--round.al-ico--lg', {}, icon('check', { size: 28 })), h('h2.al-h3', { id: c.id('title') }, 'Payment received'), h('p.al-muted', {}, 'We sent a receipt to amina@example.com.')),
        h('dl.modal-sum', {}, [['Plan', 'Pro, billed yearly'], ['Date', '20 Nov 2026'], ['Seats', '12']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v))), h('div.modal-total', {}, h('dt', {}, 'Total paid'), h('dd', {}, '$1,728.00'))),
        h('div.modal-actions', {}, h('a.al-btn.al-btn--secondary', { href: '/billing/receipt.pdf' }, icon('download', { size: 18 }), 'Download receipt'), h('button.al-btn.al-btn--primary', { type: 'button', ...hide(c) }, 'Done'))))),
    css: `
      ${ROOT} ${BOX(26)} ${BODY} ${FOOT}
      .modal-hero { display: grid; justify-items: center; gap: .6rem; text-align: center; } .modal-hero > * { margin: 0; }
      .modal-sum { display: grid; gap: .5rem; margin: 0; padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); } .modal-sum > div { display: flex; justify-content: space-between; gap: 1rem; }
      .modal-sum dt { color: var(--al-muted); } .modal-sum dd { margin: 0; text-align: end; font-variant-numeric: tabular-nums; } .modal-sum .modal-total { margin-top: .2rem; padding-top: .7rem; border-top: var(--al-hair) solid var(--al-border-strong); font-weight: 700; } .modal-total dt { color: var(--al-fg); }
    `,
    motion: '.modal-hero .al-ico { animation: pop .6s cubic-bezier(.2, .9, .3, 1.4) .15s both; }',
  },
  {
    id: 'modal-subscribe-split', name: 'Newsletter with photo',
    blurb: 'A split newsletter dialog: a photograph on one side, the pitch, an email field and a Subscribe button on the other, with a no-spam note. The photo moves above the text on phones.',
    tags: ['dialog', 'newsletter', 'split', 'photo'],
    build: (c) => h('div', {}, trigger(c, 'Join the letter', 'mail'),
      pop(c, 'modal-box', h('div.modal-split', {},
        photo({ theme: 'workspace', n: 3, cls: 'al-photo--fill al-photo--flat modal-photo', sizes: '(min-width: 40em) 22rem, 100vw' }),
        h('form.modal-pitch', { action: '/subscribe', method: 'post' },
          close(c), h('p.al-kicker', {}, 'The Friday letter'),
          h('h2.al-h3', { id: c.id('title') }, 'One good idea, every Friday'), h('p.al-muted', {}, 'Design and product notes from the people building this. Read in five minutes.'),
          h('div.al-field', {}, h('label.al-label', { for: c.id('mail') }, 'Email address'), h('input.al-input', { id: c.id('mail'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true })),
          h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Subscribe'), h('p.al-small.al-muted', {}, 'No spam. Unsubscribe in one click.'))))),
    css: `
      ${ROOT}
      .modal-box { width: min(44rem, calc(100vw - 2rem)); padding: 0; }
      .modal-split { display: grid; } .modal-photo { min-height: 9rem; }
      @media (min-width: 40em) { .modal-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); } .modal-photo { min-height: 100%; } }
      .modal-pitch { position: relative; display: grid; align-content: center; gap: .9rem; padding: clamp(1.25rem, 1rem + 2vw, 2.25rem); } .modal-pitch > * { margin: 0; }
      .modal-x { position: absolute; inset-block-start: .5rem; inset-inline-end: .5rem; }
    `,
  },
  {
    id: 'modal-action-sheet', name: 'Bottom action sheet',
    blurb: 'An action sheet that rises from the bottom edge: a file header, five actions with icons (share, duplicate, move, archive, delete in red) and a full-width Cancel. The thumb-friendly pattern for phones.',
    tags: ['sheet', 'actions', 'bottom', 'mobile'],
    build: (c) => h('div', {}, trigger(c, 'More actions', 'ellipsis', 'al-btn--secondary'),
      pop(c, 'al-pop--bottom.modal-box', h('div.modal-body', {},
        h('header.modal-file', {}, h('span.al-ico', {}, icon('file-text', { size: 20 })), h('div.modal-copy', {}, h('h2.al-h4', { id: c.id('title') }, 'Quarterly report.pdf'), h('p.al-small.al-muted', {}, 'Edited 2 hours ago'))),
        h('ul.modal-acts', {}, ACTS.map(([ic, t, bad]) => h('li', {}, h('button.modal-act', { type: 'button', class: bad ? 'modal-act--bad' : undefined, ...hide(c) }, icon(ic, { size: 20 }), t)))),
        cancel(c))),),
    css: `
      ${ROOT} ${BOX(26)} ${COPY}
      .modal-body { display: grid; gap: .9rem; }
      .modal-file { display: flex; align-items: center; gap: .85rem; padding-bottom: .9rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .modal-acts { display: grid; margin: 0; padding: 0; list-style: none; }
      .modal-act { display: flex; align-items: center; gap: .85rem; width: 100%; min-height: 3rem; padding: 0 .6rem; border: 0; border-radius: var(--al-radius-sm); background: none; color: var(--al-fg); font: inherit; font-weight: 500; text-align: start; cursor: pointer; transition: background-color .15s ease; }
      .modal-act:hover { background: var(--al-surface-2); } .modal-act:focus-visible { ${FOCUS} } .modal-act > .al-icon { color: var(--al-muted); }
      .modal-act--bad, .modal-act--bad > .al-icon { color: var(--al-danger-ink, var(--al-danger)); }
      .modal-body > .al-btn { width: 100%; justify-content: center; }
    `,
  },
];
