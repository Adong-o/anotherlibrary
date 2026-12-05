import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';
import { specRows, SPEC_CSS } from './_ui-kit.mjs';

const P = 'bdg';
const K = [['success', 'Active'], ['warning', 'Pending'], ['danger', 'Failed'], ['quiet', 'Draft'], ['accent', 'Beta']];
const bd = (kind, text, o = {}) => h('span.al-badge', { class: [`al-badge--${kind}`, o.cls] }, o.dot ? h('span.al-dot') : null, o.icon ? icon(o.icon, { size: 14 }) : null, text);
const INK = { success: 'var(--al-success-ink)', warning: 'var(--al-warning-ink)', danger: 'var(--al-danger-ink)', quiet: 'var(--al-muted)', accent: 'var(--al-accent-ink)' };

export default [
  {
    id: 'badges-status', name: 'Status badges',
    blurb: 'Status badges in subtle, outline and solid treatments with colored dots and three sizes, covering active, pending, failed, draft and beta states.',
    tags: ['status', 'dots', 'sizes'],
    build: () => h('div', {}, specRows(P, [
      ['Subtle', ...K.map(([k, t]) => bd(k, t, { dot: true }))],
      ['Outline', ...K.map(([k, t]) => bd(k, t, { cls: `bdg-o bdg-o--${k}` }))],
      ['Solid', ...K.map(([k, t]) => bd(k, t, { cls: `bdg-s--${k}` }))],
      ['Sizes', bd('accent', 'Small', { cls: 'bdg-sm' }), bd('accent', 'Default'), bd('accent', 'Large', { cls: 'bdg-lg' })],
      ['With icon', bd('success', 'Verified', { icon: 'badge-check' }), bd('warning', 'Needs review', { icon: 'clock' }), bd('danger', 'Blocked', { icon: 'ban' })],
    ])),
    css: `${SPEC_CSS(P)}
      .al-badge .al-dot { background: currentColor; }
      .bdg-o { background: transparent; }
      ${K.map(([k]) => `.bdg-o--${k} { color: ${INK[k]}; border-color: currentColor; }`).join('\n      ')}
      ${K.filter(([k]) => k !== 'accent').map(([k]) => `.bdg-s--${k} { background: ${k === 'quiet' ? 'var(--al-fg)' : `var(--al-${k})`}; color: var(--al-bg); border-color: transparent; }`).join('\n      ')}
      .bdg-s--accent { background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }
      .bdg-sm { padding: .15rem .55rem; font-size: .6875rem; }
      .bdg-lg { padding: .4rem 1rem; font-size: .9375rem; }`,
  },
  {
    id: 'badges-tag-input', name: 'Removable tags',
    blurb: 'A tag field where chosen tags sit inside the input with remove buttons, followed by a row of suggested tags to add with one tap.',
    tags: ['tags', 'removable', 'input'],
    build: (c) => h('div', {},
      h('label.al-label', { for: c.id('tag') }, 'Topics'),
      h('div.bdg-field', {}, ['design', 'frontend', 'accessibility'].map((t) => h('span.bdg-tag', {}, t, h('button.bdg-x', { type: 'button', 'aria-label': `Remove ${t}` }, icon('x', { size: 14 })))), h('input', { id: c.id('tag'), type: 'text', name: 'tag', placeholder: 'Add a tag', autocomplete: 'off' })),
      h('p.al-help', {}, 'Press Enter to add. Up to 8 tags.'),
      h('div.bdg-sugg', {}, h('span.al-small.al-muted', {}, 'Suggested'), ['performance', 'typography', 'motion', 'forms'].map((t) => h('button.al-badge.bdg-add', { type: 'button' }, icon('plus', { size: 14 }), t)))),
    css: `
      display: grid; gap: .5rem; width: min(100%, 30rem);
      .bdg-field { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; padding: .45rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); }
      .bdg-field:focus-within { border-color: var(--al-accent); outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .bdg-field input { flex: 1 1 7rem; min-width: 0; min-height: 2rem; padding: 0 .35rem; border: 0; background: transparent; color: var(--al-fg); font: inherit; outline: 0; }
      .bdg-tag { display: inline-flex; align-items: center; gap: .15rem; padding: .25rem .25rem .25rem .7rem; border-radius: var(--al-radius-chip); background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .875rem; font-weight: 600; }
      .bdg-x { display: grid; place-items: center; width: 1.5rem; height: 1.5rem; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; }
      .bdg-x:hover { background: color-mix(in oklab, var(--al-accent) 20%, transparent); }
      .bdg-sugg { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; margin-top: .5rem; }
      .bdg-add { cursor: pointer; background: var(--al-surface); transition: border-color .15s ease; }
      .bdg-add:hover { border-color: var(--al-accent); }`,
  },
  {
    id: 'badges-counters', name: 'Counters and notification dots',
    blurb: 'Notification counts and dots on icon buttons, a nav list with count pills, tabs with totals and avatars with presence dots, including a 99+ overflow.',
    tags: ['counter', 'notification', 'presence'],
    build: () => {
      const wrap = (name, label, badge) => h('span.bdg-wrap', {}, h('button.al-btn.al-btn--secondary.al-btn--icon', { type: 'button', 'aria-label': label }, icon(name)), badge);
      return h('div', {}, specRows(P, [
        ['Icon badges', wrap('bell', 'Notifications, 3 new', h('span.bdg-count', {}, '3')), wrap('mail', 'Mail, 99+ unread', h('span.bdg-count.bdg-count--wide', {}, '99+')), wrap('shopping-cart', 'Cart, new items', h('span.bdg-pip', { 'aria-hidden': 'true' }))],
        ['Nav pills', h('ul.bdg-nav', {}, [['Inbox', '24', true], ['Drafts', '3', false], ['Sent', '', false]].map(([t, n, on]) => h('li', { class: on ? 'bdg-on' : '' }, h('a', { href: '/' + t.toLowerCase(), 'aria-current': on ? 'page' : undefined }, t, n ? h('span.al-badge.al-badge--quiet', {}, n) : null))))],
        ['Presence', ...[['online', 0], ['away', 1], ['busy', 2], ['offline', 3]].map(([s, i]) => h('span.bdg-wrap', {}, avatar(i * 2), h('span', { class: `bdg-dot bdg-dot--${s}`, role: 'img', 'aria-label': s })))],
        ['New label', h('span.al-badge.al-badge--solid', {}, 'New'), h('span.al-badge.al-badge--accent', {}, 'Updated'), h('span.al-badge.al-badge--quiet', {}, 'Coming soon')],
      ]));
    },
    css: `${SPEC_CSS(P)}
      .bdg-wrap { position: relative; display: inline-flex; }
      .bdg-count { position: absolute; inset-block-start: -.4rem; inset-inline-end: -.4rem; min-width: 1.25rem; height: 1.25rem; padding-inline: .3rem; display: grid; place-items: center; border-radius: 999px; background: var(--al-danger); color: var(--al-bg); font-size: .6875rem; font-weight: 700; line-height: 1; box-shadow: 0 0 0 2px var(--al-bg); }
      .bdg-count--wide { padding-inline: .4rem; }
      .bdg-pip { position: absolute; inset-block-start: -.15rem; inset-inline-end: -.15rem; width: .75rem; height: .75rem; border-radius: 50%; background: var(--al-accent); box-shadow: 0 0 0 2px var(--al-bg); }
      .bdg-nav { display: grid; gap: .15rem; width: min(100%, 14rem); margin: 0; padding: 0; list-style: none; }
      .bdg-nav a { display: flex; align-items: center; justify-content: space-between; gap: .75rem; min-height: 2.5rem; padding-inline: .75rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-weight: 600; }
      .bdg-nav a:hover { background: var(--al-surface-2); color: var(--al-fg); }
      .bdg-on a { background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .bdg-dot { position: absolute; inset-block-end: 0; inset-inline-end: 0; width: .8rem; height: .8rem; border-radius: 50%; box-shadow: 0 0 0 2px var(--al-bg); }
      .bdg-dot--online { background: var(--al-success); } .bdg-dot--away { background: var(--al-warning); } .bdg-dot--busy { background: var(--al-danger); } .bdg-dot--offline { background: var(--al-border-strong); }`,
  },
  {
    id: 'badges-issue-labels', name: 'Labels in an issue list',
    blurb: 'Colored labels and a priority badge in context: three issue rows with title, label chips, status and assignee, the way trackers show them.',
    tags: ['labels', 'issues', 'list'],
    build: () => h('div.al-card', {}, h('ul.bdg-rows', {}, [
      ['Checkout button stays disabled after a retry', [['danger', 'bug'], ['quiet', 'checkout']], ['danger', 'P1'], 0],
      ['Add keyboard shortcuts to the command menu', [['accent', 'feature'], ['quiet', 'a11y']], ['warning', 'P2'], 2],
      ['Document the webhook retry policy', [['success', 'docs']], ['quiet', 'P3'], 4]].map(([t, labels, pr, av], i) =>
      h('li', {}, h('div.bdg-main', {}, h('p.bdg-title', {}, t), h('div.bdg-labels', {}, labels.map(([k, l]) => bd(k, l, { cls: 'bdg-sm' })), h('span.al-small.al-muted', {}, `#${214 + i} opened 2 days ago`))), h('div.bdg-end', {}, bd(pr[0], pr[1], { cls: 'bdg-sm' }), avatar(av, 'sm')))))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: clip;
      .bdg-rows { display: grid; margin: 0; padding: 0; list-style: none; }
      .bdg-rows li { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem clamp(1rem, 4vw, 1.25rem); }
      .bdg-rows li + li { border-top: var(--al-hair) solid var(--al-border); }
      .bdg-main { display: grid; gap: .5rem; min-width: 0; }
      .bdg-title { margin: 0; font-weight: 600; line-height: 1.35; }
      .bdg-labels { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; }
      .bdg-end { display: grid; justify-items: end; gap: .5rem; flex: none; }
      .bdg-sm { padding: .15rem .55rem; font-size: .6875rem; }`,
  },
  {
    id: 'badges-card-tags', name: 'Badges on photo cards',
    blurb: 'Product photo cards that carry a New pill, a round discount sticker and a low-stock label in three different corners over real photographs.',
    tags: ['photo', 'cards', 'overlay'],
    build: () => h('div', {}, [['gadgets', 0, 'Studio headphones', '$129', 'tl', 'New'], ['fashion', 2, 'Linen overshirt', '$74', 'tr', '-30%'], ['beauty', 1, 'Daily serum', '$38', 'bl', 'Low stock']].map(([theme, n, name, price, pos, label]) =>
      h('article.bdg-card', {}, h('div.bdg-media', {}, photo({ theme, n, ratio: '4 / 3', sizes: '(min-width: 48em) 14rem, 100vw', w: 640 }), h('span', { class: `bdg-flag bdg-flag--${pos}` }, label)),
        h('div.bdg-info', {}, h('h3.bdg-name', {}, name), h('p.bdg-price', {}, price))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 48rem); grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
      .bdg-card { display: grid; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); overflow: clip; }
      .bdg-media { position: relative; }
      .bdg-flag { position: absolute; z-index: 2; padding: .25rem .65rem; background: var(--al-accent); color: var(--al-accent-fg); font-size: .75rem; font-weight: 700; line-height: 1.2; }
      .bdg-flag--tl { inset: .75rem auto auto .75rem; border-radius: var(--al-radius-chip); }
      .bdg-flag--tr { inset: .75rem .75rem auto auto; display: grid; place-items: center; width: 3rem; height: 3rem; padding: 0; border-radius: 50%; background: var(--al-danger); color: var(--al-bg); }
      .bdg-flag--bl { inset: auto auto 2.4rem .75rem; border-radius: var(--al-radius-chip); background: var(--al-fg); color: var(--al-bg); }
      .bdg-info { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; padding: .85rem 1rem 1rem; }
      .bdg-name { margin: 0; font-size: 1rem; font-weight: 600; }
      .bdg-price { margin: 0; font-weight: 700; }`,
  },
];
