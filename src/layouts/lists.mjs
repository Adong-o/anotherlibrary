import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

const ROWS_BASE = `
      .list-rows { margin: 0; padding: 0; list-style: none; }`;
const TXT = `
      .list-txt { display: grid; flex: 1; gap: .1rem; min-width: 0; } .list-txt b { font-size: .9375rem; line-height: 1.35; } .list-txt small { font-size: .8125rem; line-height: 1.4; color: var(--al-muted); }`;
const MORE_BTN = (ic, label) => h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { type: 'button', 'aria-label': label }, icon(ic, { size: 18 }));

export default [
  {
    id: 'lists-settings', name: 'Settings list',
    blurb: 'A card of linked rows for a settings screen: a tinted icon square, a bold title with a one-line hint and a chevron that nudges right on hover.',
    tags: ['settings', 'links', 'icons'],
    build: () => h('div.al-card', {}, h('ul.list-rows', {}, [['user', 'Profile', 'Name, photo and bio'], ['bell', 'Notifications', 'Email and push alerts'], ['shield', 'Security', 'Password and two-factor'], ['credit-card', 'Billing', 'Plans and invoices'], ['globe', 'Language', 'English (US)']].map(([ic, t, d]) =>
      h('li', {}, h('a.list-row', { href: `#${t.toLowerCase()}` }, h('span.al-ico', {}, icon(ic, { size: 20 })), h('span.list-txt', {}, h('b', {}, t), h('small', {}, d)), icon('chevron-right', { size: 18, class: 'list-go' })))))),
    css: `
      width: min(100%, 30rem); padding: .35rem;${ROWS_BASE}
      .list-row { display: flex; align-items: center; gap: 1rem; padding: .8rem .9rem; border-radius: var(--al-radius-sm); color: var(--al-fg); }
      .list-row:hover { background: var(--al-surface-2); }
      .list-row:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }${TXT}
      .list-go { flex: none; color: var(--al-muted); transition: translate .15s ease; }
      .list-row:hover .list-go { translate: .2rem 0; color: var(--al-fg); }`,
  },
  {
    id: 'lists-contacts', name: 'Contacts grouped by letter',
    blurb: 'An address-book list with letter group headers, real portraits, name and role and a message button on every row, divided by hairlines.',
    tags: ['contacts', 'avatars', 'grouped'],
    build: () => h('div.al-card', {}, h('ul.list-groups', {}, [['A', [0]], ['C', [6]], ['D', [1]], ['K', [3]]].map(([letter, ids]) => h('li', {},
      h('p.list-letter', {}, letter),
      h('ul.list-rows', {}, ids.map((i) => h('li.list-contact', {}, avatar(i), h('span.list-txt', {}, h('b', {}, T.person(i).name), h('small', {}, T.person(i).role)), MORE_BTN('message-circle', `Message ${T.person(i).name}`)))))))),
    css: `
      width: min(100%, 28rem); padding: .5rem 1rem 1rem;
      .list-groups { display: grid; gap: .25rem; margin: 0; padding: 0; list-style: none; }${ROWS_BASE}
      .list-letter { position: sticky; top: 0; margin: .75rem 0 .25rem; padding-bottom: .35rem; border-bottom: var(--al-hair) solid var(--al-border); font-size: .75rem; font-weight: 700; letter-spacing: .08em; color: var(--al-accent-ink); }
      .list-contact { display: flex; align-items: center; gap: .85rem; padding-block: .6rem; }${TXT}`,
  },
  {
    id: 'lists-checklist', name: 'Checklist with live count',
    blurb: 'A task checklist of real checkboxes: ticking an item crosses it out and a CSS counter keeps the done total up to date, with an add-task field underneath.',
    tags: ['checkbox', 'todo', 'counter'],
    build: (c) => h('div.al-card', {},
      h('p.list-title', {}, 'Launch checklist'),
      h('ul.list-checks', {}, [['Write the announcement post', true], ['Update pricing page', true], ['Record the demo video', false], ['Email the beta list', false], ['Schedule social posts', false]].map(([t, on], i) =>
        h('li', {}, h('label.list-check', {}, h('input', { type: 'checkbox', name: c.id(`task${i}`), checked: on }), h('span.list-box', { 'aria-hidden': 'true' }, icon('check', { size: 14 })), h('span.list-t', {}, t))))),
      h('p.list-count', { 'aria-live': 'polite' }),
      h('div.list-add', {}, h('input.al-input', { type: 'text', name: 'new-task', placeholder: 'Add a task', 'aria-label': 'New task' }), h('button.al-btn.al-btn--primary.al-btn--icon', { type: 'button', 'aria-label': 'Add task' }, icon('plus', { size: 20 })))),
    css: `
      counter-reset: done; display: grid; gap: .75rem; width: min(100%, 28rem); padding: clamp(1rem, 4vw, 1.4rem);
      .list-title { margin: 0; font-weight: 700; }
      .list-checks { display: grid; margin: 0; padding: 0; list-style: none; }
      .list-checks li { counter-increment: none; border-bottom: var(--al-hair) solid var(--al-border); }
      .list-checks li:has(input:checked) { counter-increment: done; }
      .list-check { position: relative; display: flex; align-items: center; gap: .8rem; min-height: 2.9rem; cursor: pointer; }
      .list-check input { ${OVERLAY_INPUT} }
      .list-box { display: grid; place-items: center; flex: none; width: 1.25rem; height: 1.25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-accent-fg); transition: background-color .15s ease; }
      .list-box .al-icon { opacity: 0; }
      .list-check input:checked + .list-box { background: var(--al-accent); border-color: var(--al-accent); }
      .list-check input:checked + .list-box .al-icon { opacity: 1; }
      .list-check input:focus-visible + .list-box { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .list-check input:checked ~ .list-t { color: var(--al-muted); text-decoration: line-through; }
      .list-count { margin: 0; font-size: .875rem; color: var(--al-muted); }
      .list-count::before { content: counter(done) " of 5 done"; }
      .list-add { display: flex; gap: .5rem; } .list-add .al-input { flex: 1; min-width: 0; }`,
  },
  {
    id: 'lists-media', name: 'Media list with thumbnails',
    blurb: 'A video or article list: a real photo thumbnail with a duration chip, a two-line clamped title and a quiet meta line, stacking tidily at any width.',
    tags: ['media', 'thumbnails', 'photos'],
    build: () => h('div.al-card', {}, h('ul.list-rows', {}, [['travel', 0, '12:04', 'A slow week on the coast', 'Field Notes · 48k views · 3 days ago'], ['food', 1, '08:31', 'Fifteen minute dinners that taste slow', 'Kitchen Table · 120k views · 1 week ago'], ['nature', 2, '21:47', 'Walking the ridge before sunrise', 'Open Trails · 9.4k views · 2 weeks ago'], ['cafe', 3, '05:12', 'Inside a neighbourhood roastery', 'Daily Grind · 31k views · 1 month ago']].map(([theme, n, dur, t, meta]) =>
      h('li.list-vid', {}, h('div.list-thumb', {}, photo({ theme, n, ratio: '16 / 10', sizes: '9rem', w: 360 }), h('span.al-badge.al-badge--solid.list-dur', {}, dur)), h('div.list-txt', {}, h('b', {}, t), h('small', {}, meta)))))),
    css: `
      width: min(100%, 34rem); padding: .5rem 1rem;${ROWS_BASE}
      .list-vid { display: flex; align-items: flex-start; gap: 1rem; padding-block: .8rem; }
      .list-vid + .list-vid { border-top: var(--al-hair) solid var(--al-border); }
      .list-thumb { position: relative; flex: none; width: clamp(6.5rem, 30vw, 9rem); }
      .list-dur { position: absolute; inset-block-end: .35rem; inset-inline-end: .35rem; padding: .1rem .4rem; font-size: .6875rem; }${TXT}
      .list-txt b { display: -webkit-box; -webkit-line-clamp: 2; line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }`,
  },
  {
    id: 'lists-files', name: 'File list',
    blurb: 'A file manager style list: a colored type icon, the file name, size and modified date on one quiet line and a row menu button, with long names wrapping safely.',
    tags: ['files', 'icons', 'meta'],
    build: () => h('div.al-card', {}, h('ul.list-rows', {}, [['file-text', '', 'Q3-report.pdf', '2.4 MB', 'Nov 3'], ['image', 'al-ico--success', 'hero-banner-final-v2.png', '860 KB', 'Nov 1'], ['file-spreadsheet', 'al-ico--warning', 'budget-2027.xlsx', '312 KB', 'Oct 28'], ['archive', '', 'brand-assets.zip', '48 MB', 'Oct 22'], ['file-video', 'al-ico--solid', 'demo-recording.mp4', '212 MB', 'Oct 19']].map(([ic, cls, name, size, date]) =>
      h('li.list-file', {}, h('span', { class: ['al-ico', cls] }, icon(ic, { size: 20 })), h('span.list-txt', {}, h('b', {}, name), h('small', {}, `${size} · Modified ${date}`)), MORE_BTN('ellipsis', `Actions for ${name}`))))),
    css: `
      width: min(100%, 32rem); padding: .35rem .75rem;${ROWS_BASE}
      .list-file { display: flex; align-items: center; gap: 1rem; padding-block: .7rem; }
      .list-file + .list-file { border-top: var(--al-hair) solid var(--al-border); }${TXT}
      .list-txt b { overflow-wrap: anywhere; }`,
  },
  {
    id: 'lists-notifications', name: 'Notification list',
    blurb: 'An inbox of activity: unread rows get a tinted background and an accent dot, names and objects are bolded in the sentence and a header offers Mark all as read.',
    tags: ['notifications', 'unread', 'activity'],
    build: () => h('div.al-card', {},
      h('div.list-bar', {}, h('p.list-title', {}, 'Notifications'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Mark all as read')),
      h('ul.list-rows', {}, [[0, 'commented on', 'Homepage redesign', '2 minutes ago', true], [1, 'assigned you to', 'API rate limits', '1 hour ago', true], [2, 'approved', 'Pricing page copy', 'Yesterday', false], [3, 'invited you to', 'Q4 planning', '2 days ago', false]].map(([i, verb, obj, when, unread]) =>
        h('li', { class: unread ? 'list-note list-note--new' : 'list-note' }, avatar(i), h('div.list-txt', {}, h('p.list-line', {}, h('b', {}, T.person(i).name), ` ${verb} `, h('b', {}, obj)), h('small', {}, when)), unread ? h('span.list-dot', { role: 'img', 'aria-label': 'Unread' }) : null)))),
    css: `
      width: min(100%, 30rem); padding: 0; overflow: clip;${ROWS_BASE}
      .list-bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .75rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .list-title { margin: 0; font-weight: 700; }
      .list-note { display: flex; align-items: flex-start; gap: .85rem; padding: .9rem 1rem; }
      .list-note + .list-note { border-top: var(--al-hair) solid var(--al-border); }
      .list-note--new { background: var(--al-accent-soft); }${TXT}
      .list-line { margin: 0; font-size: .9375rem; line-height: 1.45; } .list-line b { font-weight: 600; }
      .list-dot { flex: none; width: .6rem; height: .6rem; margin-top: .45rem; border-radius: 50%; background: var(--al-accent); }`,
  },
  {
    id: 'lists-ranked', name: 'Leaderboard',
    blurb: 'A ranked list with big rank numbers, portraits, names and a score bar sized to the leader; the top three ranks get an accent treatment.',
    tags: ['ranking', 'leaderboard', 'bars'],
    build: () => h('div.al-card', {}, h('p.list-title', {}, 'Top contributors this month'), h('ol.list-rows', {}, [[0, 9840, 100], [1, 8710, 88], [2, 7560, 77], [3, 6120, 62], [4, 4980, 51]].map(([i, score, pct], k) =>
      h('li.list-rank-row', {}, h('span', { class: k < 3 ? `list-rank list-rank--${k + 1}` : 'list-rank' }, String(k + 1)), avatar(i), h('div.list-txt', {}, h('b', {}, T.person(i).name), h('span.list-meter', {}, h('span.list-fill', { style: `width:${pct}%` }))), h('p.list-score', {}, score.toLocaleString('en-US')))))),
    css: `
      display: grid; gap: .5rem; width: min(100%, 30rem); padding: clamp(1rem, 4vw, 1.4rem);
      .list-title { margin: 0 0 .25rem; font-weight: 700; }${ROWS_BASE}
      .list-rank-row { display: flex; align-items: center; gap: .85rem; padding-block: .65rem; }
      .list-rank-row + .list-rank-row { border-top: var(--al-hair) solid var(--al-border); }
      .list-rank { flex: none; width: 1.75rem; font-size: 1.125rem; font-weight: 800; text-align: center; font-variant-numeric: tabular-nums; color: var(--al-muted); }
      .list-rank--1 { color: var(--al-accent-ink); font-size: 1.375rem; } .list-rank--2 { color: var(--al-accent-ink); opacity: .8; } .list-rank--3 { color: var(--al-accent-ink); opacity: .6; }${TXT}
      .list-txt { gap: .4rem; }
      .list-meter { display: block; height: .375rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .list-fill { display: block; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .list-score { flex: none; margin: 0; font-weight: 700; font-variant-numeric: tabular-nums; }`,
  },
];
