// Empty and error states: 404 (numerals, search, photo), maintenance, 500, 403, offline, blank slate, no results, inbox zero, expired link.
// Page-level states use an <h1>; in-app states (blank slate, no results, inbox zero) use an <h2> so they can sit inside a screen.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const PAGE = 'display: grid; place-items: center; min-height: min(40rem, 100svh); padding: clamp(2.5rem, 8vw, 5rem) var(--al-gutter);';
const inner = (w = 36) => `.empty-in { display: grid; justify-items: center; gap: 1rem; width: min(100%, ${w}rem); text-align: center; } .empty-in > * { margin: 0; }`;
const ACT = '.empty-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }';
const RISE = '.empty-in > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .empty-in > :nth-child(2) { animation-delay: .07s; } .empty-in > :nth-child(3) { animation-delay: .14s; } .empty-in > :nth-child(4) { animation-delay: .21s; } .empty-in > :nth-child(5) { animation-delay: .28s; } .empty-in > :nth-child(6) { animation-delay: .35s; }';
const FORM = '.empty-form { width: min(100%, 28rem); text-align: start; }';
const email = (c, label) => [h('label.al-sr', { for: c.id('email') }, 'Email address'), h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', placeholder: T.email, autocomplete: 'email', required: true }), h('button.al-btn.al-btn--primary', { type: 'submit' }, label)];
const home = (cls = '') => h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/', class: cls }, icon('house', { size: 18 }), 'Back to home');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';

const LINKS = [
  ['layout-dashboard', 'Dashboard', 'Your projects and recent activity', '/app'],
  ['book-open', 'Documentation', 'Guides, API reference and recipes', '/docs'],
  ['credit-card', 'Pricing', 'Plans for every team size', '/pricing'],
  ['life-buoy', 'Help centre', 'Answers and a way to reach us', '/help'],
];
const TIPS = [['users', 'Invite your team', '/team'], ['plug', 'Connect a data source', '/integrations'], ['layout-template', 'Start from a template', '/templates']];

export default [
  {
    id: 'empty-404-numerals', name: '404 with big numerals',
    blurb: 'A calm 404 page: oversized 4-0-4 numerals where the zero is a ring with a floating dot, an Error 404 kicker, one plain sentence and two buttons, Back to home and Contact support.',
    tags: ['404', 'numerals', 'not-found', 'page'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('p.empty-code', { 'aria-hidden': 'true' }, h('span', {}, '4'), h('span.empty-zero'), h('span', {}, '4')),
      h('p.al-kicker', {}, 'Error 404'),
      h('h1.al-h2', {}, 'This page took a wrong turn'),
      h('p.al-lead', {}, 'The link may be broken, or the page may have moved. Head back home and pick up from there.'),
      h('div.empty-actions', {}, home(), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/contact' }, 'Contact support')))),
    css: `
      ${PAGE} ${inner()} ${ACT}
      .empty-code { display: flex; align-items: center; justify-content: center; gap: .03em; font: var(--al-h-weight) clamp(6rem, 28vw, 11rem) / .85 var(--al-font-display); letter-spacing: var(--al-h-track); color: var(--al-fg); }
      .empty-zero { position: relative; width: .7em; height: .7em; border: .13em solid var(--al-accent); border-radius: 50%; }
      .empty-zero::after { content: ''; position: absolute; inset: 50% auto auto 50%; width: .15em; height: .15em; margin: -.075em 0 0 -.075em; border-radius: 50%; background: var(--al-accent); }
    `,
    motion: `${RISE} .empty-zero::after { animation: float 3.6s ease-in-out infinite; }`,
  },
  {
    id: 'empty-404-search', name: '404 with search and links',
    blurb: 'A helpful 404: a plain heading, a search field with a Search button, and a grid of four popular pages (dashboard, documentation, pricing, help) so people can recover without going back.',
    tags: ['404', 'search', 'links', 'recovery'],
    build: (c) => h('section', {}, h('div.empty-in', {},
      h('span.al-badge.al-badge--accent', {}, 'Error 404'),
      h('h1.al-h2', {}, 'We can’t find that page'),
      h('p.al-lead', {}, 'Search the site, or jump to one of the pages people visit most.'),
      h('form.al-inline-form.empty-form', { role: 'search', action: '/search', method: 'get' },
        h('label.al-sr', { for: c.id('q') }, 'Search the site'), h('input.al-input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search the site', autocomplete: 'off' }), h('button.al-btn.al-btn--primary', { type: 'submit' }, icon('search', { size: 18 }), 'Search')),
      h('ul.empty-links', {}, LINKS.map(([ic, t, d, href]) => h('li', {}, h('a.al-card.al-card--outline.empty-link', { href }, icon(ic, { size: 20 }), h('span', {}, h('b', {}, t), h('small', {}, d)), icon('arrow-right', { size: 16 })))))
    )),
    css: `
      ${PAGE} ${inner(42)} ${FORM}
      .empty-links { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr)); gap: .6rem; width: 100%; padding: 0; list-style: none; text-align: start; }
      .empty-link { display: flex; align-items: center; gap: .85rem; height: 100%; padding: .9rem 1rem; color: inherit; text-decoration: none; transition: border-color .15s ease; }
      .empty-link > span { display: grid; flex: 1; min-width: 0; } .empty-link small { color: var(--al-muted); line-height: 1.4; }
      .empty-link > .al-icon:first-child { color: var(--al-accent-ink); } .empty-link > .al-icon:last-child { color: var(--al-muted); transition: translate .2s ease, color .2s ease; }
      .empty-link:hover { border-color: var(--al-accent); } .empty-link:hover > .al-icon:last-child { translate: .2rem 0; color: var(--al-accent-ink); } .empty-link:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'empty-404-photo', name: '404 beside a photograph',
    blurb: 'A split 404: a short, friendly message with two buttons on one side and a full-height landscape photograph on the other. Stacks with the photo below the copy on phones.',
    tags: ['404', 'photo', 'split', 'editorial'],
    build: () => h('section', {}, h('div.empty-split', {},
      h('div.empty-copy', {}, h('p.al-kicker', {}, 'Error 404'), h('h1.al-h2', {}, 'Lost in the woods?'),
        h('p.al-lead', {}, 'We couldn’t find the page you were after. It may have been moved, renamed or removed.'),
        h('div.empty-actions', {}, home(), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/sitemap' }, 'Browse the sitemap'))),
      photo({ theme: 'nature', n: 2, cls: 'al-photo--fill empty-photo', sizes: '(min-width: 48em) 34rem, 100vw' }))),
    css: `
      display: grid; align-items: center; min-height: min(40rem, 100svh); padding: clamp(2rem, 6vw, 4rem) var(--al-gutter);
      .empty-split { display: grid; gap: 2rem; width: min(100%, 68rem); margin-inline: auto; }
      @media (min-width: 48em) { .empty-split { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 4rem; } .empty-photo { min-height: 28rem; } }
      .empty-copy { display: grid; align-content: center; justify-items: start; gap: 1rem; min-width: 0; } .empty-copy > * { margin: 0; }
      .empty-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
      .empty-photo { min-height: 16rem; }
    `,
    motion: '.empty-copy > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .empty-copy > :nth-child(2) { animation-delay: .07s; } .empty-copy > :nth-child(3) { animation-delay: .14s; } .empty-copy > :nth-child(4) { animation-delay: .21s; }',
  },
  {
    id: 'empty-maintenance', name: 'Scheduled maintenance',
    blurb: 'A maintenance page: a pulsing Scheduled maintenance badge, a reassuring headline, a progress meter at 72% with the expected return time, an email field to be told when it is over and a link to live status.',
    tags: ['maintenance', 'progress', 'status', 'subscribe'],
    build: (c) => h('section', {}, h('div.empty-in', {},
      h('span.al-badge.al-badge--warning.empty-live', {}, h('span.empty-dot', { 'aria-hidden': 'true' }), 'Scheduled maintenance'),
      h('h1.al-h2', {}, 'We’ll be right back'),
      h('p.al-lead', {}, 'We’re upgrading our database so everything runs faster. Your data is safe and nothing will be lost.'),
      h('div.empty-meter', {},
        h('div.empty-row', {}, h('span', {}, 'Upgrade progress'), h('b', {}, '72%')),
        h('div.empty-track', { role: 'progressbar', 'aria-label': 'Upgrade progress', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 72 }, h('span')),
        h('p.empty-eta', {}, icon('clock', { size: 16 }), 'Back around 14:30 UTC')),
      h('form.al-inline-form.empty-form', { action: '/status/subscribe', method: 'post' }, email(c, 'Notify me')),
      h('a.al-link', { href: '/status' }, 'View live status'))),
    css: `
      ${PAGE} ${inner()} ${FORM}
      .empty-live { gap: .5rem; } .empty-dot { width: .5rem; height: .5rem; border-radius: 50%; background: currentColor; }
      .empty-meter { display: grid; gap: .6rem; width: min(100%, 26rem); padding: 1rem 1.1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface-2); text-align: start; }
      .empty-row { display: flex; justify-content: space-between; gap: 1rem; font-size: .9375rem; } .empty-row span { color: var(--al-muted); } .empty-row b { font-variant-numeric: tabular-nums; }
      .empty-track { height: .5rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .empty-track > span { display: block; width: 72%; height: 100%; border-radius: inherit; background: var(--al-accent); transform-origin: left center; }
      .empty-eta { display: flex; align-items: center; gap: .45rem; font-size: .875rem; color: var(--al-muted); }
    `,
    motion: `${RISE} .empty-dot { animation: pulse 1.6s ease-in-out infinite; } .empty-track > span { animation: grow-x 1.4s cubic-bezier(.2, .7, .2, 1) .3s both; }`,
  },
  {
    id: 'empty-500', name: '500 server error',
    blurb: 'A server-error page that stays honest: a red icon, Error 500, a plain apology, a copyable reference code support can look up, and buttons for Back to home and Check system status.',
    tags: ['500', 'server-error', 'reference', 'support'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('span.al-ico.al-ico--lg.al-ico--round.al-ico--danger', {}, icon('server-crash', { size: 28 })),
      h('p.al-kicker', {}, 'Error 500'),
      h('h1.al-h2', {}, 'Something broke on our side'),
      h('p.al-lead', {}, 'We’ve been alerted and an engineer is already looking into it. Please try again in a minute.'),
      h('p.empty-ref', {}, h('span', {}, 'Reference'), h('code', {}, '8F3A-21C9-04')),
      h('div.empty-actions', {}, home(), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/status' }, 'Check system status')))),
    css: `
      ${PAGE} ${inner()} ${ACT}
      .empty-ref { display: inline-flex; align-items: center; gap: .6rem; padding: .45rem .95rem; border: var(--al-hair) solid var(--al-border); border-radius: 999px; background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; }
      .empty-ref code { color: var(--al-fg); font-family: var(--al-font-mono); user-select: all; }
    `,
    motion: `${RISE} .empty-in > .al-ico { animation: pop .55s cubic-bezier(.2, .9, .3, 1.4) both; }`,
  },
  {
    id: 'empty-403', name: '403 access denied',
    blurb: 'An access-denied page: a lock icon, a clear explanation, a small card showing which account is signed in with a Switch link, and Request access and Go back buttons.',
    tags: ['403', 'permissions', 'account', 'request-access'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('span.al-ico.al-ico--lg.al-ico--round', {}, icon('lock', { size: 28 })),
      h('p.al-kicker', {}, 'Error 403'),
      h('h1.al-h2', {}, 'You don’t have access to this page'),
      h('p.al-lead', {}, 'This workspace is private. Ask an owner to invite you, or sign in with a different account.'),
      h('div.al-card.al-card--flat.empty-acct', {}, avatar(2), h('span', {}, h('small', {}, 'Signed in as'), h('b', {}, 'amina@example.com')), h('a.al-link', { href: '/switch-account' }, 'Switch')),
      h('div.empty-actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/request-access' }, 'Request access'), h('a.al-btn.al-btn--ghost.al-btn--lg', { href: '/' }, 'Go back')))),
    css: `
      ${PAGE} ${inner()} ${ACT}
      .empty-acct { display: flex; align-items: center; gap: .85rem; width: min(100%, 26rem); padding: .8rem 1rem; text-align: start; }
      .empty-acct > span { display: grid; flex: 1; min-width: 0; } .empty-acct small { color: var(--al-muted); } .empty-acct b { overflow-wrap: anywhere; font-size: .9375rem; font-weight: 600; }
    `,
    motion: RISE,
  },
  {
    id: 'empty-offline', name: 'You are offline',
    blurb: 'An offline page that reassures: a wifi-off icon, a note that edits are saved on the device and will sync later, a spinning Reconnecting pill, Try again and Open saved items buttons, and a count of offline documents.',
    tags: ['offline', 'sync', 'pwa', 'retry'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('span.al-ico.al-ico--lg.al-ico--round', {}, icon('wifi-off', { size: 28 })),
      h('h1.al-h2', {}, 'You’re offline'),
      h('p.al-lead', {}, 'Check your connection. Anything you change is saved on this device and syncs as soon as you’re back.'),
      h('p.empty-wait', { role: 'status' }, icon('loader-circle', { size: 16 }), 'Reconnecting'),
      h('div.empty-actions', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: './' }, icon('refresh-cw', { size: 18 }), 'Try again'), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/saved' }, 'Open saved items')),
      h('p.al-small.al-muted', {}, '12 documents are available offline.'))),
    css: `
      ${PAGE} ${inner()} ${ACT}
      .empty-wait { display: inline-flex; align-items: center; gap: .5rem; padding: .4rem .9rem; border: var(--al-hair) solid var(--al-border); border-radius: 999px; background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; font-weight: 600; }
    `,
    motion: `${RISE} .empty-wait .al-icon { animation: spin 1.2s linear infinite; }`,
  },
  {
    id: 'empty-blank-slate', name: 'First-use blank slate',
    blurb: 'A dashed empty panel for a screen with nothing in it yet: an icon, No projects yet, one sentence on what projects are, New project and Import buttons and three quick-start links.',
    tags: ['blank-slate', 'first-run', 'projects', 'onboarding'],
    build: () => h('section', {}, h('div.empty-box', {},
      h('span.al-ico.al-ico--lg.al-ico--round', {}, icon('folder-plus', { size: 28 })),
      h('h2.al-h3', {}, 'No projects yet'),
      h('p.al-muted', {}, 'Projects keep your files, tasks and teammates in one place. Create one to get started.'),
      h('div.empty-actions', {}, h('a.al-btn.al-btn--primary', { href: '/new' }, icon('plus', { size: 18 }), 'New project'), h('a.al-btn.al-btn--secondary', { href: '/import' }, icon('upload', { size: 18 }), 'Import from file')),
      h('ul.empty-tips', {}, TIPS.map(([ic, t, href]) => h('li', {}, h('a.empty-tip', { href }, icon(ic, { size: 16 }), t)))))),
    css: `
      ${PAGE} ${ACT}
      .empty-box { display: grid; justify-items: center; gap: 1rem; width: min(100%, 38rem); padding: clamp(2rem, 6vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem); border: var(--al-border-w) dashed var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface-2); text-align: center; } .empty-box > * { margin: 0; }
      .empty-tips { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 1.25rem; padding: 0; list-style: none; }
      .empty-tip { display: inline-flex; align-items: center; gap: .45rem; min-height: 2.75rem; color: var(--al-accent-ink); font-size: .9375rem; font-weight: 600; text-decoration: none; border-radius: var(--al-radius-sm); } .empty-tip:hover { text-decoration: underline; } .empty-tip:focus-visible { ${FOCUS} }
    `,
    motion: '.empty-box > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .empty-box > :nth-child(2) { animation-delay: .07s; } .empty-box > :nth-child(3) { animation-delay: .14s; } .empty-box > :nth-child(4) { animation-delay: .21s; } .empty-box > :nth-child(5) { animation-delay: .28s; }',
  },
  {
    id: 'empty-no-results', name: 'No search results',
    blurb: 'A no-results state for search: a search-x icon, the query echoed back, a Did you mean suggestion, four related searches as chips and a Clear all filters button.',
    tags: ['no-results', 'search', 'suggestions', 'chips'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('span.al-ico.al-ico--lg.al-ico--round', {}, icon('search-x', { size: 28 })),
      h('h2.al-h3', {}, 'No results for “bluetooth speakr”'),
      h('p.al-muted', {}, 'Check the spelling, or try a broader or different term.'),
      h('p.empty-did', {}, 'Did you mean ', h('a.al-link', { href: '/search?q=bluetooth+speaker' }, 'bluetooth speaker'), '?'),
      h('ul.empty-chips', { 'aria-label': 'Related searches' }, ['Portable speaker', 'Soundbar', 'Headphones', 'Party speaker'].map((t) => h('li', {}, h('a.empty-chip', { href: `/search?q=${encodeURIComponent(t).replace(/%20/g, '+')}` }, t)))),
      h('a.al-btn.al-btn--secondary', { href: '/search' }, 'Clear all filters'))),
    css: `
      ${PAGE} ${inner(32)}
      .empty-did { color: var(--al-fg); }
      .empty-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; padding: 0; list-style: none; }
      .empty-chip { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 999px; color: var(--al-fg); font-size: .9375rem; font-weight: 500; text-decoration: none; transition: border-color .15s ease, background-color .15s ease; }
      .empty-chip:hover { border-color: var(--al-accent); background: var(--al-accent-soft); } .empty-chip:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'empty-inbox-zero', name: 'Inbox zero',
    blurb: 'A positive empty state for a cleared inbox: a green check with a ping ring, Inbox zero, one friendly sentence, three small stat tiles (cleared today, average reply, streak) and a link to the archive.',
    tags: ['inbox-zero', 'success', 'stats', 'celebration'],
    build: () => h('section', {}, h('div.empty-in', {},
      h('span.empty-done', {}, h('span.empty-ring', { 'aria-hidden': 'true' }), h('span.al-ico.al-ico--lg.al-ico--round.al-ico--success', {}, icon('check', { size: 28 }))),
      h('h2.al-h3', {}, 'Inbox zero'),
      h('p.al-muted', {}, 'You’ve cleared everything. New messages will show up here.'),
      h('dl.empty-stats', {}, [['Cleared today', '24'], ['Average reply', '12 min'], ['Current streak', '6 days']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
      h('a.al-link', { href: '/archive' }, 'View archive'))),
    css: `
      ${PAGE} ${inner(32)}
      .empty-done { position: relative; display: grid; place-items: center; }
      .empty-ring { position: absolute; width: 3.5rem; height: 3.5rem; border-radius: 50%; background: var(--al-success); opacity: .25; }
      .empty-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .6rem; width: 100%; }
      .empty-stats > div { display: grid; gap: .2rem; padding: .85rem .4rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .empty-stats dt { order: 2; color: var(--al-muted); font-size: .8125rem; line-height: 1.3; } .empty-stats dd { order: 1; margin: 0; font: var(--al-h-weight) 1.35rem / 1.1 var(--al-font-display); font-variant-numeric: tabular-nums; }
    `,
    motion: `${RISE} .empty-ring { animation: ping 2.2s cubic-bezier(0, 0, .2, 1) infinite; }`,
  },
  {
    id: 'empty-link-expired', name: 'Expired link',
    blurb: 'A page for a sign-in or verification link that has expired: a clock icon, a security note about the 15 minute window, an email field with Send a new link and a way back to sign in.',
    tags: ['expired', 'magic-link', 'resend', 'auth'],
    build: (c) => h('section', {}, h('div.empty-in', {},
      h('span.al-ico.al-ico--lg.al-ico--round.al-ico--warning', {}, icon('clock', { size: 28 })),
      h('h1.al-h2', {}, 'This link has expired'),
      h('p.al-lead', {}, 'For your security, sign-in links work for 15 minutes. Enter your email and we’ll send a fresh one.'),
      h('form.al-inline-form.empty-form', { action: '/auth/resend', method: 'post' }, email(c, 'Send a new link')),
      h('a.al-link.empty-back', { href: '/login' }, icon('arrow-left', { size: 16 }), 'Back to sign in'))),
    css: `
      ${PAGE} ${inner()} ${FORM}
      .empty-back { display: inline-flex; align-items: center; gap: .4rem; }
    `,
    motion: RISE,
  },
];
