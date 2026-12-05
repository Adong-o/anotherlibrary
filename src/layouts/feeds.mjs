// Activity feeds: timelines, audit logs, social posts, notifications, commits, changelogs, tracking and live tickers.
// Filters are radios read by :has(), likes are checkboxes, groups are native details: nothing here needs a script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar, avatars } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const who = (i) => T.person(i).name;
const first = (i) => who(i).split(' ')[0];
const rise = (sel, n = 6) => `${sel} { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } ${Array.from({ length: n - 1 }, (_, k) => `${sel}:nth-child(${k + 2}) { animation-delay: ${(k + 1) * 70}ms; }`).join(' ')}`;
const LINK = `.feed-body a { color: var(--al-fg); font-weight: 600; text-decoration: underline; text-decoration-color: var(--al-border-strong); text-underline-offset: .2em; } .feed-body a:hover { text-decoration-color: var(--al-accent); } .feed-body a:focus-visible { ${FOCUS} }`;

// ---------- shared social post ----------
const POSTS = [
  { p: 0, handle: '@maya', time: '2h', text: 'Wrapped the autumn collection shoot on the harbour at golden hour. The full set goes live on Friday.', img: ['fashion', 2], re: '14', rp: '32', lk: 128 },
  { p: 1, handle: '@daniel', time: '5h', text: 'Hot take: the best onboarding is the one you can finish in under a minute. Cut every optional field and ask for it later.', img: null, re: '48', rp: '210', lk: 904 },
];
const act = (ic, label, n) => h('button.feed-act', { type: 'button', 'aria-label': `${label}, ${n}` }, icon(ic, { size: 16 }), n);
const post = (c, o, i) => h('li.feed-post', {},
  avatar(o.p),
  h('div.feed-main', {},
    h('div.feed-meta', {}, h('b', {}, who(o.p)), h('span.feed-handle', {}, o.handle), h('span.feed-time', {}, `· ${o.time}`), h('button.feed-more', { type: 'button', 'aria-label': 'More options' }, icon('ellipsis', { size: 16 }))),
    h('p.feed-text', {}, o.text),
    o.img ? photo({ theme: o.img[0], n: o.img[1], ratio: '16 / 9', cls: 'al-photo--round', sizes: '34rem' }) : null,
    h('div.feed-acts', {},
      act('message-circle', 'Reply', o.re), act('repeat-2', 'Repost', o.rp),
      h('label.feed-act.feed-like', {}, h('input.al-sr', { type: 'checkbox', name: c.id(`like${i}`), 'aria-label': 'Like' }), icon('heart', { size: 16 }), h('span.feed-n1', {}, String(o.lk)), h('span.feed-n2', {}, String(o.lk + 1))),
      h('button.feed-act', { type: 'button', 'aria-label': 'Share' }, icon('share', { size: 16 })))));
const POST_CSS = `
  .feed-posts { display: grid; margin: 0; padding: 0; list-style: none; } .feed-post { display: flex; align-items: flex-start; gap: .85rem; padding: 1.1rem clamp(1rem, 4vw, 1.5rem); border-top: var(--al-hair) solid var(--al-border); } .feed-posts > .feed-post:first-child { border-top: 0; }
  .feed-main { display: grid; flex: 1; gap: .6rem; min-width: 0; } .feed-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .1rem .5rem; font-size: .9375rem; } .feed-handle, .feed-time { color: var(--al-muted); font-size: .875rem; } .feed-more { display: grid; place-items: center; width: 2rem; height: 2rem; margin-inline-start: auto; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--al-muted); cursor: pointer; } .feed-more:hover { background: var(--al-surface-2); color: var(--al-fg); } .feed-more:focus-visible { ${FOCUS} }
  .feed-text { margin: 0; line-height: 1.55; text-wrap: pretty; } .feed-main .al-photo { border: var(--al-hair) solid var(--al-border); }
  .feed-acts { display: flex; flex-wrap: wrap; gap: .25rem 1.25rem; margin-top: .15rem; } .feed-act { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.5rem; padding: 0 .35rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); font: inherit; font-size: .875rem; font-variant-numeric: tabular-nums; cursor: pointer; transition: color .15s ease, background-color .15s ease; } .feed-act:hover { background: var(--al-surface-2); color: var(--al-fg); } .feed-act:focus-visible, .feed-like:has(input:focus-visible) { ${FOCUS} }
  .feed-like { position: relative; } .feed-n2 { display: none; } .feed-like:has(input:checked) { color: var(--al-danger-ink); } .feed-like:has(input:checked) .al-icon { fill: currentColor; } .feed-like:has(input:checked) .feed-n1 { display: none; } .feed-like:has(input:checked) .feed-n2 { display: inline; }`;

// ---------- timeline ----------
const DAYS = [
  ['Today', [
    ['git-pull-request', 0, 'opened pull request', '#482 Billing export', '09:41', 'Adds CSV export to the billing page with a date range filter.', ''],
    ['message-square', 1, 'commented on', 'Checkout redesign', '09:12', 'Can we keep the order summary visible on mobile?', ''],
    ['circle-check', 2, 'completed', 'Update pricing copy', '08:30', '', 'ok'],
  ]],
  ['Yesterday', [
    ['upload', 3, 'uploaded 3 files to', 'Brand assets', '17:48', '', ''],
    ['triangle-alert', 0, 'flagged', 'Payment webhook retries', '15:05', 'Three failed deliveries in the last hour.', 'warn'],
    ['user-plus', 1, 'invited', 'sam@northwind.com', '11:20', '', ''],
  ]],
];

// ---------- audit log ----------
const LOG = [
  ['security', 'log-in', 'Signed in', 0, 'Chrome on macOS · 203.0.113.24', '2 min ago', ''],
  ['billing', 'credit-card', 'Updated payment method', 1, 'Visa ending 4242', '38 min ago', ''],
  ['security', 'key-round', 'Created API key', 0, 'ci-deploy (read, write)', '1 hour ago', 'warn'],
  ['settings', 'settings', 'Renamed workspace', 2, 'Northwind to Northwind Labs', '3 hours ago', ''],
  ['security', 'shield-alert', 'Failed sign in, 3 attempts', 'Unknown', 'Unrecognized device · 198.51.100.7', '5 hours ago', 'danger'],
  ['billing', 'receipt', 'Downloaded invoice', 1, 'INV-2041', 'Yesterday', ''],
  ['settings', 'user-minus', 'Removed member', 2, 'sam@northwind.com', 'Yesterday', ''],
];

// ---------- notifications ----------
const NOTES = [
  [0, 'mentioned you in', 'Q4 roadmap', 'Can you review the timeline before Friday?', '5 min', true, 'mention', false],
  [1, 'invited you to', 'Brand refresh workspace', '', '1 hour', true, 'invite', true],
  [2, 'commented on', 'Onboarding checklist', 'Love the new empty state.', '3 hours', false, 'comment', false],
  [3, 'approved', 'Pricing page copy', '', 'Yesterday', false, 'approval', false],
  [4, 'mentioned you in', 'Release notes', 'Tagging you for the final wording.', 'Yesterday', false, 'mention', false],
];

// ---------- commits ----------
const COMMITS = [
  ['Nov 20', [['Fix webhook retry backoff', 0, '2 hours ago', 'a7f3c21', 'ok'], ['Add CSV export to billing', 1, '4 hours ago', '9be41d0', 'ok'], ['Bump dependencies', 2, '6 hours ago', '3c8e5aa', 'run']]],
  ['Nov 19', [['Refactor invoice totals', 3, 'Yesterday', 'f20b7e9', 'ok'], ['Update the README', 1, 'Yesterday', '61d9c04', 'fail']]],
];
const CI = { ok: ['circle-check', 'Checks passed'], run: ['loader-circle', 'Checks running'], fail: ['circle-x', 'Checks failed'] };

// ---------- changelog ----------
const LOGS = [
  ['v2.8.0', 'Nov 18, 2026', '2026-11-18', 'Faster exports and a new activity view', [['new', 'Export any report as CSV, XLSX or PDF.'], ['new', 'Activity view with filters by teammate.'], ['improved', 'Dashboards now load 40% faster.'], ['fixed', 'Scheduled reports respect your time zone.']]],
  ['v2.7.2', 'Nov 4, 2026', '2026-11-04', 'Reliability fixes', [['fixed', 'Webhook deliveries retry with backoff.'], ['fixed', 'Invite links no longer expire early.']]],
  ['v2.7.0', 'Oct 21, 2026', '2026-10-21', 'Saved filters', [['new', 'Save and share filters across the team.'], ['improved', 'Search suggests recent queries.']]],
];
const KIND = { new: ['success', 'New'], improved: ['accent', 'Improved'], fixed: ['warning', 'Fixed'] };

// ---------- tracking ----------
const TRACK = [
  ['truck', 'Out for delivery', 'Oakland, CA', 'Today, 7:40 am', true],
  ['warehouse', 'Arrived at local facility', 'Oakland, CA', 'Today, 3:12 am', false],
  ['plane', 'Departed regional hub', 'Memphis, TN', 'Yesterday, 9:05 pm', false],
  ['package', 'Picked up by carrier', 'Austin, TX', 'Nov 23, 2:30 pm', false],
  ['clipboard-check', 'Order confirmed', 'Online', 'Nov 23, 10:02 am', false],
];

// ---------- live ----------
const LIVE = [
  ['10:42', 'Keynote ends with 4,200 people online', 'Closing remarks finish with a first look at what ships next quarter.', true],
  ['10:31', 'Pricing announced', 'Starter stays free. Team plans start at $12 per seat each month.', false],
  ['10:18', 'Live demo: shared workspaces', 'Two presenters edit one board together to show real time sync.', false],
  ['10:05', 'Doors open', 'The stream is live and chat is open to everyone.', false],
];

// ---------- grouped ----------
const GROUPS = [
  [[0, 1, 2], 'Maya, Daniel and 2 others', 'commented on', 'Checkout redesign', '10 min ago', [[0, 'Order summary should stay visible while scrolling.'], [1, 'Agree. The coupon field is also too prominent.'], [2, 'I can ship the sticky version today.']]],
  [[3, 4], 'Priya and Leo', 'starred', 'Design tokens', '1 hour ago', [[3, 'Starred the repository.'], [4, 'Starred the repository.']]],
  [[1, 2, 3], 'Daniel, Sam and Priya', 'joined', 'Brand refresh', 'Yesterday', [[1, 'Joined as editor.'], [2, 'Joined as viewer.'], [3, 'Joined as editor.']]],
];

// ---------- stories ----------
const STORIES = ['Your story', 0, 1, 2, 3, 4, 5];

export default [
  {
    id: 'feeds-activity-timeline', name: 'Activity timeline by day',
    blurb: 'A project activity log on one vertical line, split under Today and Yesterday. Each event has an icon node, who did what in bold with a link, an optional quoted note and the time.',
    tags: ['timeline', 'activity', 'events', 'log'],
    build: () => h('div.al-card', {}, DAYS.map(([day, items]) => h('section.feed-day', { 'aria-label': day },
      h('h3.feed-head', {}, day),
      h('ol.feed-list', {}, items.map(([ic, p, what, obj, time, note, kind]) => h('li.feed-evt', {},
        h('span.feed-node', { 'data-kind': kind || undefined }, icon(ic, { size: 14 })),
        h('div.feed-body', {}, h('p.feed-line', {}, h('b', {}, who(p)), ` ${what} `, h('a', { href: '#item' }, obj)), note ? h('p.feed-note', {}, note) : null, h('time.feed-time', { datetime: time }, time)))))))),
    css: `
      width: min(100%, 34rem); display: grid; gap: 1.75rem; padding: clamp(1rem, 4vw, 1.5rem);
      .feed-day { display: grid; gap: 1rem; } .feed-head { margin: 0; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
      .feed-list { position: relative; display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; } .feed-list::before { content: ''; position: absolute; inset-block: .9rem; inset-inline-start: .85rem; width: 2px; background: var(--al-border); }
      .feed-evt { position: relative; display: flex; align-items: flex-start; gap: .85rem; }
      .feed-node { position: relative; display: grid; place-items: center; flex: none; width: 1.75rem; height: 1.75rem; border: var(--al-border-w) solid var(--al-border); border-radius: 50%; background: var(--al-surface); color: var(--al-muted); box-shadow: 0 0 0 4px var(--al-surface); }
      .feed-node[data-kind='ok'] { border-color: var(--al-success); color: var(--al-success-ink); } .feed-node[data-kind='warn'] { border-color: var(--al-warning); color: var(--al-warning-ink); }
      .feed-body { display: grid; flex: 1; gap: .35rem; min-width: 0; } .feed-body p { margin: 0; } .feed-line { padding-top: .2rem; font-size: .9375rem; line-height: 1.5; }
      .feed-note { padding: .6rem .85rem; border-inline-start: 3px solid var(--al-border-strong); border-radius: 0 var(--al-radius-sm) var(--al-radius-sm) 0; background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; line-height: 1.5; }
      .feed-time { color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      ${LINK}`,
    motion: rise('.feed-evt'),
  },
  {
    id: 'feeds-audit-log', name: 'Audit log with filters',
    blurb: 'A security and admin audit log: a segmented filter for All, Security, Billing and Settings, and rows with an icon, the action, its details, the actor and a relative time. Warnings and failures are tinted.',
    tags: ['audit', 'log', 'filter', 'security'],
    build: (c) => h('div.al-card', {},
      h('div.feed-top', {}, h('h3.al-h4', {}, 'Audit log'),
        h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Filter by type' }, ['All', 'Security', 'Billing', 'Settings'].map((t, i) => h('label', {}, h('input', { type: 'radio', name: c.id('f'), value: slug(t), checked: i === 0 }), h('span', {}, t))))),
      h('ol.feed-log', {}, LOG.map(([cat, ic, action, p, meta, when, sev]) => h('li.feed-row', { 'data-cat': cat },
        h('span.feed-sev', { 'data-sev': sev || undefined }, icon(ic, { size: 16 })),
        h('div.feed-what', {}, h('b', {}, action), h('small', {}, meta)),
        h('span.feed-who', {}, typeof p === 'number' ? who(p) : p),
        h('span.feed-time', {}, when))))),
    css: `
      width: min(100%, 48rem); padding: 0; overflow: hidden;
      .feed-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } h3 { margin: 0; } .al-seg label { cursor: pointer; }
      .feed-log { margin: 0; padding: 0; list-style: none; } .feed-row { display: grid; grid-template-columns: 2rem minmax(0, 1fr) auto; gap: .15rem .85rem; align-items: center; padding: .85rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } .feed-row:last-child { border-bottom: 0; } .feed-row:hover { background: var(--al-surface-2); }
      .feed-sev { grid-row: span 2; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-muted); } .feed-sev[data-sev='warn'] { background: color-mix(in oklab, var(--al-warning) 18%, var(--al-surface)); color: var(--al-warning-ink); } .feed-sev[data-sev='danger'] { background: color-mix(in oklab, var(--al-danger) 16%, var(--al-surface)); color: var(--al-danger-ink); }
      .feed-what { display: grid; min-width: 0; } .feed-what small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; } .feed-who { grid-column: 2; color: var(--al-muted); font-size: .875rem; } .feed-time { grid-column: 3; grid-row: 1; color: var(--al-muted); font-size: .8125rem; white-space: nowrap; }
      @media (min-width: 40em) { .feed-row { grid-template-columns: 2rem minmax(0, 1fr) 8rem 7rem; } .feed-sev { grid-row: auto; } .feed-who { grid-column: 3; } .feed-time { grid-column: 4; text-align: end; } }
      ${['security', 'billing', 'settings'].map((k) => `&:has(input[value='${k}']:checked) .feed-row:not([data-cat='${k}']) { display: none; }`).join('\n')}`,
    motion: rise('.feed-row', 7),
  },
  {
    id: 'feeds-social-posts', name: 'Social post feed',
    blurb: 'A short post stream: avatar, name, handle and time, the text, an optional rounded photo and reply, repost, like and share actions. The like is a checkbox that fills the heart and adds one to its count.',
    tags: ['social', 'posts', 'like', 'photo'],
    build: (c) => h('div.al-card', {}, h('ol.feed-posts', {}, POSTS.map((o, i) => post(c, o, i)))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden;
      ${POST_CSS}`,
    motion: rise('.feed-post', 2),
  },
  {
    id: 'feeds-stories-feed', name: 'Stories row and post',
    blurb: 'A stories rail of ringed avatars that scrolls sideways (unseen ones have an accent ring, seen ones a quiet one and your own has a plus), with the first post of the feed underneath.',
    tags: ['stories', 'social', 'rail', 'avatars'],
    build: (c) => h('div.al-card', {},
      h('ul.feed-stories', { 'aria-label': 'Stories' }, STORIES.map((s, i) => h('li', {}, h('a.feed-story', { href: '#story', 'data-seen': typeof s === 'number' && s > 3 ? 'true' : undefined },
        h('span.feed-ring', {}, avatar(typeof s === 'number' ? s : 6, 'lg'), i === 0 ? h('span.feed-plus', {}, icon('plus', { size: 12 })) : null),
        h('span.feed-name', {}, typeof s === 'number' ? first(s) : s))))),
      h('ol.feed-posts', {}, post(c, POSTS[0], 0))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden;
      .feed-stories { display: flex; gap: 1rem; margin: 0; padding: 1rem clamp(1rem, 4vw, 1.5rem); overflow-x: auto; list-style: none; scrollbar-width: none; scroll-snap-type: x proximity; } .feed-stories li { flex: none; scroll-snap-align: start; }
      .feed-story { display: grid; justify-items: center; gap: .4rem; width: 4.75rem; color: var(--al-fg); text-decoration: none; } .feed-story:focus-visible { ${FOCUS} }
      .feed-ring { position: relative; display: grid; padding: 3px; border-radius: 50%; background: linear-gradient(135deg, var(--al-accent), var(--al-warning)); } .feed-ring .al-avatar { border: 3px solid var(--al-surface); } .feed-story[data-seen='true'] .feed-ring { background: var(--al-border-strong); }
      .feed-plus { position: absolute; inset-inline-end: 0; inset-block-end: 0; display: grid; place-items: center; width: 1.35rem; height: 1.35rem; border: 2px solid var(--al-surface); border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); }
      .feed-name { max-width: 100%; overflow: hidden; font-size: .75rem; text-overflow: ellipsis; white-space: nowrap; }
      ${POST_CSS} .feed-posts > .feed-post:first-child { border-top: var(--al-hair) solid var(--al-border); }`,
    motion: rise('.feed-stories li', 7),
  },
  {
    id: 'feeds-notification-center', name: 'Notification center with tabs',
    blurb: 'A notification panel with All, Unread and Mentions tabs that filter the list, unread dots, a mark all as read button and an invitation row with inline Accept and Decline buttons.',
    tags: ['notifications', 'tabs', 'unread', 'invite'],
    build: (c) => h('div.al-card', {},
      h('div.feed-top', {}, h('h3.al-h4', {}, 'Notifications'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, icon('check-check', { size: 16 }), 'Mark all as read')),
      h('div.feed-tabs', {}, h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Show' }, ['All', 'Unread', 'Mentions'].map((t, i) => h('label', {}, h('input', { type: 'radio', name: c.id('tab'), value: slug(t), checked: i === 0 }), h('span', {}, t))))),
      h('ul.feed-inbox', {}, NOTES.map(([p, what, obj, quote, time, unread, kind, invite]) => h('li.feed-row', { 'data-unread': unread ? 'true' : undefined, 'data-kind': kind },
        avatar(p),
        h('div.feed-body', {}, h('p.feed-line', {}, h('b', {}, who(p)), ` ${what} `, h('a', { href: '#item' }, obj)), quote ? h('p.feed-quote', {}, quote) : null,
          invite ? h('div.feed-actions', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Accept'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Decline')) : null,
          h('span.feed-time', {}, time)),
        unread ? h('span.feed-dot', {}, h('span.al-sr', {}, 'Unread')) : null)))),
    css: `
      width: min(100%, 34rem); padding: 0; overflow: hidden;
      .feed-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .85rem clamp(1rem, 4vw, 1.5rem) .35rem; } h3 { margin: 0; } .feed-tabs { padding: .5rem clamp(1rem, 4vw, 1.5rem) .85rem; } .al-seg label { cursor: pointer; }
      .feed-inbox { margin: 0; padding: 0; list-style: none; } .feed-row { display: flex; align-items: flex-start; gap: .85rem; padding: .9rem clamp(1rem, 4vw, 1.5rem); border-top: var(--al-hair) solid var(--al-border); } .feed-row[data-unread='true'] { background: color-mix(in oklab, var(--al-accent) 6%, var(--al-surface)); }
      .feed-body { display: grid; flex: 1; gap: .3rem; min-width: 0; } .feed-body p { margin: 0; } .feed-line { font-size: .9375rem; line-height: 1.45; } .feed-quote { color: var(--al-muted); font-size: .875rem; line-height: 1.45; } .feed-time { color: var(--al-muted); font-size: .8125rem; }
      .feed-actions { display: flex; flex-wrap: wrap; gap: .5rem; margin-block: .25rem; } .feed-dot { flex: none; width: .6rem; height: .6rem; margin-top: .5rem; border-radius: 50%; background: var(--al-accent); }
      ${LINK}
      &:has(input[value='unread']:checked) .feed-row:not([data-unread='true']) { display: none; } &:has(input[value='mentions']:checked) .feed-row:not([data-kind='mention']) { display: none; }`,
    motion: rise('.feed-row'),
  },
  {
    id: 'feeds-commit-history', name: 'Commit history',
    blurb: 'A repository commit list grouped by day on a vertical rail: the message as a link, the author and time, a build status icon and a copyable short hash. A branch pill sits in the header.',
    tags: ['commits', 'git', 'developer', 'history'],
    build: () => h('div.al-card', {},
      h('div.feed-top', {}, h('h3.al-h4', {}, 'Commits'), h('span.al-badge', {}, icon('git-branch', { size: 14 }), 'main')),
      COMMITS.map(([day, items]) => h('section.feed-day', { 'aria-label': `Commits on ${day}` }, h('h4.feed-head', {}, `Commits on ${day}`),
        h('ol.feed-list', {}, items.map(([msg, p, when, hash, ci]) => h('li.feed-commit', {},
          h('div.feed-body', {}, h('a.feed-msg', { href: '#commit' }, msg), h('p.feed-by', {}, avatar(p, 'sm'), h('span', {}, `${who(p)} committed ${when}`))),
          h('span.feed-ci', { 'data-ci': ci, role: 'img', 'aria-label': CI[ci][1] }, icon(CI[ci][0], { size: 18 })),
          h('button.feed-hash', { type: 'button', 'aria-label': `Copy commit hash ${hash}` }, icon('copy', { size: 14 }), h('code', {}, hash)))))))),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden;
      .feed-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } h3 { margin: 0; }
      .feed-day { display: grid; gap: .5rem; padding: 1rem clamp(1rem, 4vw, 1.5rem) .25rem; } .feed-head { margin: 0; color: var(--al-muted); font-size: .8125rem; font-weight: 600; }
      .feed-list { position: relative; display: grid; margin: 0; padding: 0; list-style: none; } .feed-list::before { content: ''; position: absolute; inset-block: .5rem; inset-inline-start: .4rem; width: 2px; background: var(--al-border); }
      .feed-commit { position: relative; display: flex; align-items: center; gap: .75rem; padding: .75rem 0 .75rem 1.6rem; border-top: var(--al-hair) solid var(--al-border); } .feed-list > .feed-commit:first-child { border-top: 0; } .feed-commit::before { content: ''; position: absolute; inset-inline-start: 0; width: .85rem; height: .85rem; border: 2px solid var(--al-accent); border-radius: 50%; background: var(--al-surface); }
      .feed-body { display: grid; flex: 1; gap: .3rem; min-width: 0; } .feed-msg { overflow: hidden; color: var(--al-fg); font-weight: 600; text-decoration: none; text-overflow: ellipsis; white-space: nowrap; } .feed-msg:hover { color: var(--al-accent-ink); text-decoration: underline; } .feed-msg:focus-visible { ${FOCUS} }
      .feed-by { display: flex; align-items: center; gap: .5rem; margin: 0; color: var(--al-muted); font-size: .8125rem; } .feed-by .al-avatar { width: 1.25rem; height: 1.25rem; font-size: .5rem; }
      .feed-ci { display: grid; flex: none; color: var(--al-success-ink); } .feed-ci[data-ci='run'] { color: var(--al-warning-ink); } .feed-ci[data-ci='fail'] { color: var(--al-danger-ink); }
      .feed-hash { display: none; align-items: center; flex: none; gap: .4rem; min-height: 2rem; padding: 0 .6rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); cursor: pointer; } .feed-hash:hover { background: var(--al-surface-2); } .feed-hash:focus-visible { ${FOCUS} } .feed-hash code { font-family: var(--al-font-mono); font-size: .8125rem; }
      @media (min-width: 30em) { .feed-hash { display: inline-flex; } }`,
    motion: rise('.feed-commit', 3),
  },
  {
    id: 'feeds-changelog', name: 'Changelog entries',
    blurb: 'A product changelog: each release has a version, its date, a headline and a list of changes tagged New, Improved or Fixed with colored badges. The version sits beside the notes from tablet width.',
    tags: ['changelog', 'releases', 'badges', 'updates'],
    build: () => h('div.al-card', {}, LOGS.map(([ver, date, iso, title, items]) => h('article.feed-entry', {},
      h('header.feed-ver', {}, h('b', {}, ver), h('time.feed-time', { datetime: iso }, date)),
      h('div.feed-copy', {}, h('h3.al-h4', {}, title),
        h('ul.feed-changes', {}, items.map(([k, text]) => h('li', {}, h('span', { class: `al-badge al-badge--${KIND[k][0]}` }, KIND[k][1]), h('span', {}, text)))))))),
    css: `
      width: min(100%, 44rem); padding: 0; overflow: hidden;
      .feed-entry { display: grid; gap: .75rem; padding: 1.5rem clamp(1rem, 4vw, 1.75rem); border-top: var(--al-hair) solid var(--al-border); } .feed-entry:first-child { border-top: 0; }
      .feed-ver { display: flex; flex-wrap: wrap; align-items: baseline; gap: .1rem .75rem; } .feed-ver b { font-family: var(--al-font-mono); font-size: 1rem; } .feed-time { color: var(--al-muted); font-size: .875rem; }
      .feed-copy { display: grid; gap: .85rem; min-width: 0; } h3 { margin: 0; } .feed-changes { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; } .feed-changes li { display: flex; align-items: flex-start; gap: .75rem; line-height: 1.5; } .feed-changes .al-badge { flex: none; min-width: 5.25rem; justify-content: center; }
      @media (min-width: 40em) { .feed-entry { grid-template-columns: 9rem minmax(0, 1fr); gap: 1.5rem; } .feed-ver { display: grid; align-content: start; gap: .15rem; } }`,
    motion: rise('.feed-entry', 3),
  },
  {
    id: 'feeds-order-tracking', name: 'Shipment tracking',
    blurb: 'Package tracking with the order number and carrier, an arrival estimate, a four step progress bar and the scan history newest first. The latest scan is filled and pulses, the older ones are checked.',
    tags: ['tracking', 'shipping', 'orders', 'timeline'],
    build: () => h('div.al-card', {},
      h('div.feed-top', {}, h('div', {}, h('b.feed-eta', {}, 'Arrives Thursday, Nov 26'), h('p.feed-sub', {}, 'Order #4821 · Parcelo Express 1Z 999 AA1 0123')), h('span.al-badge.al-badge--accent', {}, h('span.al-dot'), 'In transit')),
      h('ol.feed-steps', { 'aria-label': 'Delivery progress' }, ['Ordered', 'Shipped', 'Out for delivery', 'Delivered'].map((t, i) => h('li', { 'aria-current': i === 2 ? 'step' : undefined, 'data-done': i < 2 ? 'true' : undefined }, h('span.feed-bar'), t))),
      h('ol.feed-list', {}, TRACK.map(([ic, title, place, when, now]) => h('li.feed-evt', { 'data-now': now ? 'true' : undefined },
        h('span.feed-node', {}, icon(ic, { size: 14 })),
        h('div.feed-body', {}, h('b', {}, title), h('small', {}, place ? `${place} · ${when}` : when)))))),
    css: `
      width: min(100%, 32rem); display: grid; gap: 1.5rem; padding: clamp(1rem, 4vw, 1.5rem);
      .feed-top { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: .75rem; } .feed-eta { display: block; font-family: var(--al-font-display); font-size: 1.375rem; font-weight: var(--al-h-weight); letter-spacing: var(--al-h-track); } .feed-sub { margin: .25rem 0 0; color: var(--al-muted); font-size: .875rem; }
      .feed-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .4rem; margin: 0; padding: 0; list-style: none; } .feed-steps li { display: grid; gap: .4rem; color: var(--al-muted); font-size: .75rem; font-weight: 600; } .feed-bar { height: .3rem; border-radius: 999px; background: var(--al-border); } .feed-steps li[data-done='true'] .feed-bar, .feed-steps li[aria-current='step'] .feed-bar { background: var(--al-accent); } .feed-steps li[aria-current='step'] { color: var(--al-fg); }
      .feed-list { position: relative; display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; } .feed-list::before { content: ''; position: absolute; inset-block: .9rem; inset-inline-start: .85rem; width: 2px; background: var(--al-border); }
      .feed-evt { position: relative; display: flex; align-items: flex-start; gap: .85rem; } .feed-node { position: relative; display: grid; place-items: center; flex: none; width: 1.75rem; height: 1.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-muted); box-shadow: 0 0 0 4px var(--al-surface); } .feed-evt[data-now='true'] .feed-node { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .feed-body { display: grid; min-width: 0; padding-top: .1rem; } .feed-body small { color: var(--al-muted); font-size: .8125rem; } .feed-evt:not([data-now='true']) .feed-body b { color: var(--al-muted); font-weight: 600; }`,
    motion: '.feed-evt[data-now="true"] .feed-node { animation: pulse 2s ease-in-out infinite; }',
  },
  {
    id: 'feeds-live-ticker', name: 'Live updates ticker',
    blurb: 'A live blog: a pulsing Live badge, a pill announcing new updates and timestamped entries on a thin rail with the newest highlighted. Each entry has a headline and a short body.',
    tags: ['live', 'ticker', 'blog', 'updates'],
    build: () => h('div.al-card', {},
      h('div.feed-top', {}, h('h3.al-h4', {}, 'Launch day live blog'), h('span.al-badge.al-badge--danger', {}, h('span.feed-live'), 'Live')),
      h('button.feed-new', { type: 'button' }, icon('arrow-up', { size: 14 }), '3 new updates'),
      h('ol.feed-ticker', {}, LIVE.map(([time, title, body, latest]) => h('li.feed-tick', { 'data-latest': latest ? 'true' : undefined },
        h('time.feed-clock', { datetime: time }, time),
        h('div.feed-body', {}, h('b', {}, title), h('p', {}, body)))))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden;
      .feed-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: 1rem clamp(1rem, 4vw, 1.5rem); border-bottom: var(--al-hair) solid var(--al-border); } h3 { margin: 0; } .feed-live { width: .5rem; height: .5rem; border-radius: 50%; background: currentColor; }
      .feed-new { display: flex; align-items: center; justify-content: center; gap: .4rem; width: calc(100% - 2rem); min-height: 2.5rem; margin: .75rem 1rem 0; border: var(--al-hair) solid var(--al-accent); border-radius: 999px; background: var(--al-accent-soft); color: var(--al-accent-ink); font: inherit; font-size: .875rem; font-weight: 600; cursor: pointer; } .feed-new:hover { background: var(--al-accent); color: var(--al-accent-fg); } .feed-new:focus-visible { ${FOCUS} }
      .feed-ticker { position: relative; display: grid; margin: 0; padding: .5rem 0; list-style: none; }
      .feed-tick { position: relative; display: flex; gap: 1rem; padding: .9rem clamp(1rem, 4vw, 1.5rem); } .feed-tick::before { content: ''; position: absolute; inset-block: 0; inset-inline-start: calc(clamp(1rem, 4vw, 1.5rem) + 3.4rem); width: 2px; background: var(--al-border); } .feed-tick::after { content: ''; position: absolute; inset-block-start: 1.35rem; inset-inline-start: calc(clamp(1rem, 4vw, 1.5rem) + 3.4rem - .3rem); width: .8rem; height: .8rem; border: 2px solid var(--al-border-strong); border-radius: 50%; background: var(--al-surface); } .feed-tick[data-latest='true'] { background: var(--al-accent-soft); } .feed-tick[data-latest='true']::after { border-color: var(--al-accent); background: var(--al-accent); }
      .feed-clock { flex: none; width: 2.6rem; padding-top: .1rem; color: var(--al-muted); font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; } .feed-body { display: grid; gap: .25rem; min-width: 0; padding-inline-start: 1.5rem; } .feed-body p { margin: 0; color: var(--al-muted); font-size: .9375rem; line-height: 1.5; }`,
    motion: '.feed-live { animation: pulse 1.4s ease-in-out infinite; } ' + rise('.feed-tick', 4),
  },
  {
    id: 'feeds-grouped-activity', name: 'Grouped activity with details',
    blurb: 'A calm activity digest: events from several people are folded into one row with an avatar stack and a summary line, and a native details toggle opens the individual entries. Only one group opens at a time.',
    tags: ['grouped', 'digest', 'details', 'avatars'],
    build: (c) => h('div.al-card', {}, GROUPS.map(([people, names, verb, obj, when, rows], i) => h('details.feed-group', { name: c.id('grp'), open: i === 0 },
      h('summary', {},
        h('span.al-avatars', {}, people.map((p) => avatar(p))),
        h('span.feed-sum', {}, h('span.feed-line', {}, h('b', {}, names), ` ${verb} `, h('em.feed-obj', {}, obj)), h('small.feed-time', {}, when)),
        icon('chevron-down', { size: 18 })),
      h('ul.feed-sub', {}, rows.map(([p, text]) => h('li', {}, h('span.feed-who', {}, first(p)), h('span', {}, text))))))),
    css: `
      width: min(100%, 34rem); padding: 0; overflow: hidden;
      .feed-group { border-top: var(--al-hair) solid var(--al-border); } .feed-group:first-child { border-top: 0; }
      .feed-group summary { display: flex; align-items: center; gap: .85rem; min-height: 4rem; padding: .75rem clamp(1rem, 4vw, 1.5rem); list-style: none; cursor: pointer; } .feed-group summary::-webkit-details-marker { display: none; } .feed-group summary:hover { background: var(--al-surface-2); } .feed-group summary:focus-visible { ${FOCUS} outline-offset: -2px; }
      .feed-group .al-avatars { flex: none; } .feed-sum { display: grid; flex: 1; min-width: 0; } .feed-line { font-size: .9375rem; line-height: 1.4; } .feed-obj { font-style: normal; font-weight: 600; } .feed-time { color: var(--al-muted); font-size: .8125rem; }
      .feed-group summary > .al-icon { flex: none; color: var(--al-muted); transition: rotate .2s ease; } .feed-group[open] summary > .al-icon { rotate: 180deg; }
      .feed-sub { display: grid; gap: .5rem; margin: 0; padding: .25rem clamp(1rem, 4vw, 1.5rem) 1rem; list-style: none; } .feed-sub li { display: flex; gap: .75rem; padding: .6rem .85rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); font-size: .9375rem; } .feed-who { flex: none; font-weight: 600; }`,
    motion: rise('.feed-group', 3),
  },
];
