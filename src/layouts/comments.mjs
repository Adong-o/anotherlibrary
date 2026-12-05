import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const act = (ic, text, label) => h('button.cmt-act', { type: 'button', 'aria-label': label || text }, icon(ic, { size: 16 }), text);
const ACT_CSS = `
      .cmt-actions { display: flex; flex-wrap: wrap; gap: .25rem 1rem; }
      .cmt-act { display: inline-flex; align-items: center; gap: .4rem; padding: .2rem 0; border: 0; background: transparent; color: var(--al-muted); font: inherit; font-size: .8125rem; font-weight: 600; cursor: pointer; }
      .cmt-act:hover { color: var(--al-fg); } .cmt-act:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: var(--al-radius-sm); }`;
const star = (on) => icon('star', { size: 16, class: on ? 'cmt-star cmt-star--on' : 'cmt-star' });

const note = (i, when, text, o = {}) => h('article.cmt-item', {}, avatar(i),
  h('div.cmt-main', {}, h('div.cmt-meta', {}, h('b', {}, T.person(i).name), o.tag ? h('span.al-badge.al-badge--accent', {}, o.tag) : null, h('span.cmt-when', {}, when)),
    h('p.cmt-text', {}, text), h('div.cmt-actions', {}, act('thumbs-up', String(o.likes ?? 0), `Like, ${o.likes ?? 0} likes`), act('corner-up-left', 'Reply')), o.replies ? h('div.cmt-replies', {}, o.replies) : null));

export default [
  {
    id: 'comments-thread', name: 'Threaded comments',
    blurb: 'A discussion thread with portraits, an Author badge, like and reply actions and an indented reply branch marked by a quiet vertical rule.',
    tags: ['thread', 'replies', 'discussion'],
    build: () => h('div.al-card', {}, h('div.cmt-list', {},
      note(0, '2 hours ago', T.p(2), { tag: 'Author', likes: 12, replies: [note(1, '1 hour ago', T.p(4), { likes: 3 }), note(3, '35 minutes ago', T.p(5), { likes: 1 })] }),
      note(2, 'Yesterday', T.p(3), { likes: 7 }))),
    css: `
      width: min(100%, 36rem); padding: clamp(1rem, 4vw, 1.5rem);
      .cmt-list { display: grid; gap: 1.5rem; }
      .cmt-item { display: flex; align-items: flex-start; gap: .85rem; }
      .cmt-main { display: grid; flex: 1; gap: .35rem; min-width: 0; }
      .cmt-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .1rem .6rem; font-size: .9375rem; }
      .cmt-when { font-size: .8125rem; color: var(--al-muted); }
      .cmt-text { margin: 0; line-height: 1.55; text-wrap: pretty; }${ACT_CSS}
      .cmt-replies { display: grid; gap: 1.25rem; margin-top: .9rem; padding-inline-start: 1rem; border-inline-start: var(--al-border-w) solid var(--al-border); }`,
  },
  {
    id: 'comments-composer', name: 'Comment composer',
    blurb: 'A comment box with a portrait, a borderless textarea inside a card that lights up on focus, a formatting toolbar and Cancel and Comment buttons.',
    tags: ['composer', 'toolbar', 'textarea'],
    build: (c) => h('div', {}, avatar(0), h('div.cmt-box', {},
      h('label.al-sr', { for: c.id('c') }, 'Add a comment'),
      h('textarea.cmt-area', { id: c.id('c'), name: 'comment', rows: '4', placeholder: 'Write a comment…' }),
      h('div.cmt-bar', {}, h('div.cmt-tools', { role: 'toolbar', 'aria-label': 'Formatting' }, [['bold', 'Bold'], ['italic', 'Italic'], ['link', 'Link'], ['code', 'Code'], ['paperclip', 'Attach a file']].map(([ic, l]) => h('button.cmt-tool', { type: 'button', 'aria-label': l }, icon(ic, { size: 18 })))),
        h('div.cmt-send', {}, h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Cancel'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Comment'))))),
    css: `
      display: flex; align-items: flex-start; gap: .85rem; width: min(100%, 36rem);
      .cmt-box { flex: 1; min-width: 0; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); transition: border-color .15s ease, box-shadow .15s ease; }
      .cmt-box:focus-within { border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-accent-soft); }
      .cmt-area { display: block; width: 100%; min-height: 6rem; padding: .85rem 1rem; border: 0; border-radius: var(--al-radius); background: transparent; color: var(--al-fg); font: inherit; resize: vertical; }
      .cmt-area:focus { outline: none; }
      .cmt-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .5rem; padding: .5rem .6rem; border-top: var(--al-hair) solid var(--al-border); }
      .cmt-tools { display: flex; flex-wrap: wrap; gap: .1rem; }
      .cmt-tool { display: grid; place-items: center; width: 2.25rem; height: 2.25rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; }
      .cmt-tool:hover { background: var(--al-surface-2); color: var(--al-fg); } .cmt-tool:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .cmt-send { display: flex; gap: .4rem; margin-inline-start: auto; }`,
  },
  {
    id: 'comments-chat', name: 'Chat conversation',
    blurb: 'A messaging window with a header showing an online dot, incoming and outgoing bubbles with timestamps, an animated typing indicator and a message field.',
    tags: ['chat', 'bubbles', 'messaging'],
    build: (c) => h('div.al-card', {},
      h('div.cmt-head', {}, avatar(1), h('div', {}, h('p.cmt-name', {}, T.person(1).name), h('p.cmt-state', {}, h('span.cmt-on'), 'Online'))),
      h('div.cmt-log', { role: 'log', 'aria-label': 'Conversation' },
        [['in', 'Hey! Did the new build go out?', '10:21'], ['out', 'Yes, it shipped about ten minutes ago.', '10:22'], ['in', 'Great. Can you share the changelog with the team?', '10:23'], ['out', 'Sure, sending it over now.', '10:24']].map(([d, t, time]) => h('div', { class: `cmt-msg cmt-msg--${d}` }, h('p.cmt-bubble', {}, t), h('time.cmt-time', {}, time))),
        h('div.cmt-typing', {}, h('span.al-sr', {}, `${T.person(1).name.split(' ')[0]} is typing`), h('i'), h('i'), h('i'))),
      h('form.cmt-form', { action: '#', method: 'post' }, h('label.al-sr', { for: c.id('m') }, 'Message'), h('input.al-input', { id: c.id('m'), type: 'text', name: 'message', placeholder: 'Write a message' }), h('button.al-btn.al-btn--primary.al-btn--icon', { type: 'submit', 'aria-label': 'Send message' }, icon('send', { size: 18 })))),
    css: `
      display: grid; width: min(100%, 26rem); padding: 0; overflow: clip;
      .cmt-head { display: flex; align-items: center; gap: .8rem; padding: .85rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .cmt-head p { margin: 0; line-height: 1.3; } .cmt-name { font-weight: 700; }
      .cmt-state { display: flex; align-items: center; gap: .4rem; font-size: .8125rem; color: var(--al-muted); }
      .cmt-on { width: .55rem; height: .55rem; border-radius: 50%; background: var(--al-success); }
      .cmt-log { display: grid; gap: .75rem; padding: 1.1rem; background: var(--al-surface-2); }
      .cmt-msg { display: grid; gap: .2rem; max-width: 82%; }
      .cmt-msg--in { justify-self: start; } .cmt-msg--out { justify-self: end; justify-items: end; }
      .cmt-bubble { margin: 0; padding: .6rem .9rem; border-radius: var(--al-radius); background: var(--al-surface); border: var(--al-hair) solid var(--al-border); line-height: 1.45; overflow-wrap: anywhere; }
      .cmt-msg--out .cmt-bubble { background: var(--al-btn-bg); border-color: var(--al-btn-border); color: var(--al-accent-fg); }
      .cmt-time { font-size: .6875rem; color: var(--al-muted); }
      .cmt-typing { display: inline-flex; align-items: center; gap: .3rem; justify-self: start; padding: .7rem .9rem; border-radius: var(--al-radius); background: var(--al-surface); border: var(--al-hair) solid var(--al-border); }
      .cmt-typing i { width: .45rem; height: .45rem; border-radius: 50%; background: var(--al-muted); }
      .cmt-form { display: flex; gap: .5rem; padding: .75rem; border-top: var(--al-hair) solid var(--al-border); } .cmt-form .al-input { flex: 1; min-width: 0; }`,
    motion: '.cmt-typing i { animation: pulse 1s ease-in-out infinite; } .cmt-typing i:nth-child(3) { animation-delay: .15s; } .cmt-typing i:nth-child(4) { animation-delay: .3s; } .cmt-msg { animation: rise .45s both; }',
  },
  {
    id: 'comments-reviews', name: 'Product reviews',
    blurb: 'Customer reviews with filled star ratings, a verified purchase mark, review photos from real product shots and a helpful yes and no row under each text.',
    tags: ['reviews', 'stars', 'photos'],
    build: () => h('div.al-card', {}, h('div.cmt-list', {},
      [[0, 5, 'Worth every penny', 'Arrived two days early and feels far more solid than the photos suggest. I use it every single day.', 'Nov 2', true, 12], [4, 4, 'Great, with one small catch', 'Setup took five minutes and the finish is lovely. I wish the cable were a little longer.', 'Oct 24', false, 5]].map(([i, r, title, text, when, photos, help]) =>
        h('article.cmt-review', {}, h('div.cmt-person', {}, avatar(i), h('div', {}, h('b', {}, T.person(i).name), h('p.cmt-verified', {}, icon('badge-check', { size: 14 }), 'Verified purchase')), h('span.cmt-when', {}, when)),
          h('div.cmt-stars', { role: 'img', 'aria-label': `${r} out of 5 stars` }, [1, 2, 3, 4, 5].map((n) => star(n <= r))),
          h('p.cmt-rtitle', {}, title), h('p.cmt-text', {}, text),
          photos ? h('div.cmt-photos', {}, [0, 1].map((k) => photo({ theme: 'product', n: k + i, ratio: '1 / 1', sizes: '5rem', w: 200 }))) : null,
          h('div.cmt-actions', {}, h('span.cmt-help', {}, 'Was this helpful?'), act('thumbs-up', `Yes (${help})`, `Helpful, ${help} people`), act('thumbs-down', 'No')))))),
    css: `
      width: min(100%, 36rem); padding: clamp(1rem, 4vw, 1.5rem);
      .cmt-list { display: grid; gap: 1.5rem; }
      .cmt-review { display: grid; gap: .5rem; } .cmt-review + .cmt-review { padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border); }
      .cmt-person { display: flex; align-items: center; gap: .75rem; } .cmt-person > div { flex: 1; min-width: 0; }
      .cmt-verified { display: flex; align-items: center; gap: .3rem; margin: 0; font-size: .75rem; color: var(--al-success-ink); }
      .cmt-when { font-size: .8125rem; color: var(--al-muted); }
      .cmt-stars { display: flex; gap: .1rem; } .cmt-star { color: var(--al-border-strong); } .cmt-star--on { color: var(--al-warning); fill: currentColor; }
      .cmt-rtitle { margin: .25rem 0 0; font-weight: 700; } .cmt-text { margin: 0; line-height: 1.55; text-wrap: pretty; }
      .cmt-photos { display: flex; gap: .5rem; } .cmt-photos .al-photo { width: 5rem; }
      .cmt-help { font-size: .8125rem; color: var(--al-muted); }${ACT_CSS}
      .cmt-actions { align-items: center; margin-top: .25rem; }`,
  },
  {
    id: 'comments-activity', name: 'Activity feed with reactions',
    blurb: 'A task activity log on a vertical timeline: a status change event, a comment with a file attachment and reaction chips, and a reply field at the end.',
    tags: ['activity', 'reactions', 'attachments'],
    build: (c) => h('div.al-card', {}, h('ol.cmt-feed', {},
      h('li.cmt-evt', {}, h('span.cmt-node', {}, icon('refresh-cw', { size: 14 })), h('p', {}, h('b', {}, T.person(1).name), ' changed the status to ', h('span.al-badge.al-badge--warning', {}, 'In review'), h('span.cmt-when', {}, ' · 3 hours ago'))),
      h('li.cmt-evt', {}, avatar(0, 'sm'), h('div.cmt-main', {}, h('div.cmt-meta', {}, h('b', {}, T.person(0).name), h('span.cmt-when', {}, '2 hours ago')), h('p.cmt-text', {}, T.p(6)),
        h('a.cmt-file', { href: '#file' }, icon('file-text', { size: 18 }), h('span', {}, 'design-notes.pdf'), h('small', {}, '1.2 MB')),
        h('div.cmt-chips', {}, [['thumbs-up', '4', 'Like'], ['heart', '2', 'Love'], ['party-popper', '1', 'Celebrate']].map(([ic, n, l]) => h('button.cmt-chip', { type: 'button', 'aria-label': `${l}, ${n}` }, icon(ic, { size: 14 }), n)), h('button.cmt-chip.cmt-chip--add', { type: 'button', 'aria-label': 'Add reaction' }, icon('smile-plus', { size: 16 })))))),
      h('div.cmt-reply', {}, avatar(3, 'sm'), h('label.al-sr', { for: c.id('r') }, 'Reply'), h('input.al-input', { id: c.id('r'), type: 'text', name: 'reply', placeholder: 'Reply…' }))),
    css: `
      width: min(100%, 34rem); padding: clamp(1rem, 4vw, 1.5rem);
      .cmt-feed { position: relative; display: grid; gap: 1.5rem; margin: 0 0 1.5rem; padding: 0; list-style: none; }
      .cmt-feed::before { content: ''; position: absolute; inset-block: .5rem; inset-inline-start: .85rem; width: 2px; background: var(--al-border); }
      .cmt-evt { position: relative; display: flex; align-items: flex-start; gap: .85rem; }
      .cmt-node { position: relative; display: grid; place-items: center; flex: none; width: 1.75rem; height: 1.75rem; border: var(--al-border-w) solid var(--al-border); border-radius: 50%; background: var(--al-surface); color: var(--al-muted); }
      .cmt-evt p { margin: 0; } .cmt-evt > p { padding-top: .2rem; line-height: 1.7; font-size: .9375rem; }
      .cmt-evt .al-avatar { position: relative; box-shadow: 0 0 0 4px var(--al-surface); }
      .cmt-main { display: grid; flex: 1; gap: .5rem; min-width: 0; }
      .cmt-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .1rem .6rem; font-size: .9375rem; }
      .cmt-when { font-size: .8125rem; font-weight: 400; color: var(--al-muted); } .cmt-text { line-height: 1.55; text-wrap: pretty; }
      .cmt-file { display: inline-flex; align-items: center; gap: .6rem; justify-self: start; max-width: 100%; padding: .5rem .8rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-fg); font-size: .875rem; font-weight: 600; }
      .cmt-file small { font-weight: 400; color: var(--al-muted); } .cmt-file:hover { border-color: var(--al-accent); }
      .cmt-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
      .cmt-chip { display: inline-flex; align-items: center; gap: .35rem; min-height: 1.9rem; padding: .15rem .65rem; border: var(--al-border-w) solid var(--al-border); border-radius: 999px; background: var(--al-surface); color: var(--al-fg); font: inherit; font-size: .8125rem; font-weight: 600; cursor: pointer; }
      .cmt-chip:hover { border-color: var(--al-accent); background: var(--al-accent-soft); } .cmt-chip--add { color: var(--al-muted); border-style: dashed; }
      .cmt-reply { display: flex; align-items: center; gap: .75rem; } .cmt-reply .al-input { flex: 1; min-width: 0; }`,
  },
];
