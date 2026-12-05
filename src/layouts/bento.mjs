// Bento grids: mixed-size tiles that show many things at once. Each design carries one tile that is alive (a chat that answers, a
// workflow that runs, rings that orbit, bars that grow), and the headings and numbers come from the chosen copy.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { chart, logos, avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const head = (kicker, kind, i = 0) => h('header.bento-head', {}, h('p.al-kicker', {}, kicker), h('h2.al-h2', {}, T.sec(kind, i)), h('p.al-lead', {}, T.secLead(kind, i)));
const HEAD = `.bento-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } .bento-head { display: grid; gap: .75rem; justify-items: center; max-width: 42rem; margin-inline: auto; text-align: center; }`;
const TILE = `.bento-t { position: relative; display: grid; gap: .6rem; align-content: start; padding: clamp(1.1rem, 3vw, 1.5rem); overflow: hidden; } .bento-t p { margin: 0; }`;
const TITLE = `.bento-t__title { margin: 0; font-size: 1.125rem; }`;
const RISE_T = `.bento-t { animation: rise .7s ${EASE} both; animation-delay: calc(var(--i, 0) * .09s); }`;
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';

// a small icon tile with a title and a line, from the chosen copy
const feat = (i, ic, n) => { const f = T.feat(i); return h('article.al-card.bento-t', { style: `--i:${n}` }, h('span.al-ico', {}, icon(ic)), h('h3.bento-t__title', {}, f.title), h('p.al-muted', {}, f.body)); };

export default [
  // 1 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-capabilities', name: 'Capability grid with a live chat tile',
    blurb: 'Six tiles in a four column board: a large chat where a question is typed, three dots bounce and a sourced answer arrives, two icon tiles, a figure with a sparkline, an integrations strip and a model picker.',
    tags: ['bento', 'chat', 'ai', 'capabilities', 'live'],
    build: () => {
      const f = T.feat(0), s = T.stat(0), g = T.feat(5);
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Capabilities', 'features', 0),
        h('div.bento-grid', {},
          h('article.al-card.bento-t.bento-t--chat', { style: '--i:0' },
            h('div.bento-convo', {},
              h('div.bento-thread', {},
              h('p.bento-msg.bento-msg--you', {}, 'What changed since last week?'),
              h('div.bento-reply', {},
                h('p.bento-dots', { 'aria-hidden': 'true' }, h('i', {}), h('i', {}), h('i', {})),
                h('div.bento-msg.bento-msg--ai', {}, h('p', {}, 'Pricing moved to annual billing by default, the mobile app shipped 2.4 and support replies now take two hours.'),
                  h('p.bento-srcs', {}, h('span.bento-src', {}, icon('file-text', { size: 14 }), 'Release notes'), h('span.bento-src', {}, icon('message-square', { size: 14 }), '#support'))))),
              h('p.bento-compose', {}, h('span.al-muted', {}, 'Ask anything…'), h('span.bento-send', { 'aria-hidden': 'true' }, icon('arrow-up', { size: 16 })))),
            h('h3.bento-t__title', {}, f.title), h('p.al-muted', {}, f.body)),
          feat(1, 'shield-check', 1), feat(3, 'workflow', 2),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:3' },
            h('div.bento-metric__top', {}, h('span.al-muted', {}, s.l), h('span.al-badge.al-badge--success', {}, icon('trending-up', { size: 14 }), '+18%')),
            h('strong.bento-metric__v', {}, s.v), h('div.bento-spark', {}, chart(2))),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:4' }, h('h3.bento-t__title', {}, T.feat(2).title), h('div.bento-logos', {}, logos(5))),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:5' }, h('h3.bento-t__title', {}, g.title), h('p.al-muted', {}, g.body),
            h('div.bento-team', {}, h('span.bento-faces', {}, [3, 4, 5].map((n) => avatar(n, 'sm'))), h('span.bento-here', {}, h('i', {}), '3 editing now'))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE} ${TITLE}
      .bento-grid { display: grid; gap: 1rem; grid-auto-rows: minmax(9rem, auto); }
      @media (min-width: 40em) { .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .bento-t--chat, .bento-t--wide { grid-column: 1 / -1; } }
      @media (min-width: 64em) { .bento-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } .bento-t--chat { grid-column: span 2; grid-row: span 2; } .bento-t--wide { grid-column: span 2; } }
      .bento-t--chat { align-content: stretch; grid-template-rows: 1fr auto auto; }
      .bento-convo { display: grid; grid-template-rows: 1fr auto; gap: .85rem; padding: 1rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); }
      .bento-thread { display: grid; gap: .85rem; align-content: end; }
      .bento-compose { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin: 0; padding: .3rem .3rem .3rem .9rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-bg); font-size: .875rem; }
      .bento-send { display: grid; place-items: center; inline-size: 2rem; block-size: 2rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .bento-msg { margin: 0; padding: .7rem .9rem; border-radius: var(--al-radius); font-size: .9375rem; max-width: 94%; }
      .bento-msg--you { justify-self: end; background: var(--al-accent); color: var(--al-accent-fg); }
      .bento-msg--ai { background: var(--al-bg); border: var(--al-hair) solid var(--al-border); }
      .bento-reply { display: grid; } .bento-reply > * { grid-area: 1 / 1; }
      .bento-dots { align-self: start; justify-self: start; display: inline-flex; gap: .25rem; padding: .85rem .9rem; border-radius: var(--al-radius); background: var(--al-bg); border: var(--al-hair) solid var(--al-border); }
      .bento-dots i { inline-size: .4rem; block-size: .4rem; border-radius: 50%; background: var(--al-muted); }
      .bento-srcs { display: flex; flex-wrap: wrap; gap: .4rem; margin: .65rem 0 0; }
      .bento-src { display: inline-flex; align-items: center; gap: .35rem; padding: .25rem .6rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-chip); color: var(--al-muted); font-size: .75rem; }
      .bento-metric__top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
      .bento-metric__v { font: var(--al-h-weight) clamp(2.25rem, 6vw, 3.5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bento-spark { block-size: 4rem; color: var(--al-accent); } .bento-spark .al-mock__chart { display: block; inline-size: 100%; block-size: 100%; }
      .bento-logos { display: flex; flex-wrap: wrap; gap: .5rem .75rem; align-items: center; color: var(--al-muted); }
      .bento-team { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-top: .25rem; }
      .bento-faces { display: flex; } .bento-faces .al-avatar { margin-inline-start: -.5rem; border: 2px solid var(--al-surface); } .bento-faces .al-avatar:first-child { margin-inline-start: 0; }
      .bento-here { display: inline-flex; align-items: center; gap: .4rem; color: var(--al-success-ink); font-size: .8125rem; font-weight: 600; } .bento-here i { inline-size: .5rem; block-size: .5rem; border-radius: 50%; background: var(--al-success); }
    `,
    motion: `
      ${RISE_T}
      .bento-msg--you { animation: rise .5s ${EASE} .4s both; }
      .bento-dots { animation: bento-dots 1.7s ease .9s both; }
      .bento-dots i { animation: bento-bounce .9s ease-in-out infinite; } .bento-dots i:nth-child(2) { animation-delay: .15s; } .bento-dots i:nth-child(3) { animation-delay: .3s; }
      .bento-msg--ai { animation: rise .6s ${EASE} 2.5s both; }
      .bento-src { animation: pop .4s ${EASE} 3s both; } .bento-src:nth-child(2) { animation-delay: 3.15s; }
      @keyframes bento-dots { 0% { opacity: 0; } 18%, 78% { opacity: 1; } 100% { opacity: 0; } }
      @keyframes bento-bounce { 50% { translate: 0 -.3rem; } }
    `,
  },

  // 2 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-assistant-stream', name: 'Assistant window with a streaming answer',
    blurb: 'A large assistant window where the answer streams in word by word with a blinking caret and source chips, beside three small tiles: answers cite sources, an approval card, and what it remembers about how you work.',
    tags: ['assistant', 'streaming', 'chat', 'approval', 'ai'],
    build: () => {
      const ANSWER = 'Three things changed. Pricing moved to annual billing by default, the mobile app shipped version 2.4, and the median support reply fell from five hours to two. I can draft the board update if you like.'.split(' ');
      const f = [T.feat(0), T.feat(1), T.feat(5)];
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Assistant', 'features', 1),
        h('div.bento-grid', {},
          h('article.al-card.bento-t.bento-win', { style: '--i:0' },
            h('div.bento-win__bar', {}, avatar(2, 'sm'), h('div', {}, h('b', {}, 'Assistant'), h('span.al-muted', {}, 'Reading 1,240 documents')), h('span.bento-live', {}, h('i', {}), 'Online')),
            h('div.bento-win__body', {},
              h('p.bento-day', {}, 'Today'),
              h('p.bento-msg.bento-msg--you.bento-old', {}, 'Pull revenue by plan for last week.'),
              h('p.bento-msg.bento-msg--ai.bento-old', {}, 'Revenue was $48.2k, up 6%. Team plans grew fastest, at 11%.'),
              h('p.bento-msg.bento-msg--you', {}, 'Summarize what changed this week for the board.'),
              h('p.bento-msg.bento-msg--ai', {}, ANSWER.map((w, i) => h('span.bento-w', { style: `--w:${i}` }, w + ' ')), h('span.bento-caret', { 'aria-hidden': 'true' })),
              h('p.bento-srcs', {}, h('span.bento-src', {}, icon('file-text', { size: 14 }), 'Weekly review'), h('span.bento-src', {}, icon('chart-line', { size: 14 }), 'Revenue report'), h('span.bento-src', {}, icon('message-square', { size: 14 }), '#support'))),
            h('div.bento-win__input', {}, h('span.al-muted', {}, 'Ask a follow up…'), h('span.bento-send', { 'aria-hidden': 'true' }, icon('arrow-up', { size: 16 })))),
          h('article.al-card.bento-t', { style: '--i:1' }, h('span.al-ico', {}, icon('search')), h('h3.bento-t__title', {}, f[0].title), h('p.al-muted', {}, f[0].body)),
          h('article.al-card.bento-t', { style: '--i:2' }, h('span.al-ico', {}, icon('check-check')), h('h3.bento-t__title', {}, f[1].title),
            h('div.bento-ask', {}, h('p', {}, 'Send the board update to six people?'), h('div.bento-ask__go', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Approve'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Edit')))),
          h('article.al-card.bento-t', { style: '--i:3' }, h('span.al-ico', {}, icon('sparkles')), h('h3.bento-t__title', {}, f[2].title),
            h('ul.bento-mem', {}, ['Short answers first', 'Spell it the UK way', 'Copy finance on invoices'].map((t) => h('li', {}, icon('check', { size: 14 }), t)))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE} ${TITLE}
      .bento-grid { display: grid; gap: 1rem; }
      @media (min-width: 40em) { .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .bento-win, .bento-grid > :last-child { grid-column: 1 / -1; } }
      @media (min-width: 64em) { .bento-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); grid-template-rows: repeat(3, auto); } .bento-win { grid-column: 1; grid-row: 1 / span 3; } .bento-grid > :not(.bento-win) { grid-column: 2; } }
      .bento-win { padding: 0; gap: 0; align-content: stretch; grid-template-rows: auto 1fr auto; }
      .bento-win__bar { display: flex; align-items: center; gap: .75rem; padding: .85rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .bento-win__bar div { display: grid; gap: .1rem; min-width: 0; } .bento-win__bar span.al-muted { font-size: .8125rem; }
      .bento-live { display: inline-flex; align-items: center; gap: .4rem; margin-inline-start: auto; color: var(--al-success-ink); font-size: .8125rem; font-weight: 600; } .bento-live i { inline-size: .5rem; block-size: .5rem; border-radius: 50%; background: var(--al-success); }
      .bento-win__body { display: grid; gap: .85rem; align-content: end; padding: 1.25rem 1.1rem; background: var(--al-surface-2); }
      .bento-day { margin: 0 0 .15rem; color: var(--al-muted); font-size: .75rem; font-weight: 600; letter-spacing: .06em; text-align: center; text-transform: uppercase; }
      .bento-msg { margin: 0; padding: .75rem .95rem; border-radius: var(--al-radius); font-size: .9375rem; max-width: 94%; }
      .bento-msg--you { justify-self: end; background: var(--al-accent); color: var(--al-accent-fg); }
      .bento-msg--ai { background: var(--al-bg); border: var(--al-hair) solid var(--al-border); }
      .bento-caret { display: inline-block; inline-size: .5rem; block-size: 1em; margin-inline-start: .1rem; vertical-align: text-bottom; background: var(--al-accent); }
      .bento-srcs { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; }
      .bento-src { display: inline-flex; align-items: center; gap: .35rem; padding: .25rem .6rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-chip); background: var(--al-bg); color: var(--al-muted); font-size: .75rem; }
      .bento-win__input { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin: 1rem 1.1rem; padding: .35rem .35rem .35rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); }
      .bento-send { display: grid; place-items: center; inline-size: 2.25rem; block-size: 2.25rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .bento-ask { display: grid; gap: .75rem; padding: .85rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); font-size: .9375rem; } .bento-ask__go { display: flex; gap: .5rem; }
      .bento-mem { display: grid; gap: .45rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; } .bento-mem li { display: flex; align-items: center; gap: .5rem; } .bento-mem .al-icon { color: var(--al-success-ink); }
    `,
    motion: `
      ${RISE_T}
      .bento-msg--you { animation: rise .5s ${EASE} .3s both; }
      .bento-old { animation: none; }
      .bento-w { animation: fade .3s ease both; animation-delay: calc(1.2s + var(--w, 0) * .07s); }
      .bento-caret { animation: blink 1s steps(1) infinite; }
      .bento-msg--ai ~ .bento-srcs .bento-src { animation: pop .4s ${EASE} 3.2s both; }
      .bento-live i { animation: pulse 1.6s ease-in-out infinite; }
    `,
  },

  // 3 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-stats-mosaic', name: 'Numbers as a mosaic',
    blurb: 'Six figure tiles in different shapes: a large solid accent tile with slow rings, a plain number, a bar chart that grows, a ring gauge, a customer quote and a row of avatars. A page of proof that is not a row of four.',
    tags: ['stats', 'mosaic', 'proof', 'ring', 'bars'],
    build: () => {
      const a = T.stat(0), b = T.stat(1), c = T.stat(2), d = T.stat(3), e = T.stat(4), q = T.person(0);
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Results', 'stats', 0),
        h('div.bento-grid', {},
          h('article.al-card.bento-t.bento-t--big', { style: '--i:0' }, h('span.bento-t__label', {}, a.l), h('strong.bento-big', {}, a.v), h('p', {}, T.p(0))),
          h('article.al-card.bento-t', { style: '--i:1' }, h('strong.bento-num', {}, b.v), h('span.al-muted', {}, b.l)),
          h('article.al-card.bento-t', { style: '--i:2' }, h('div.bento-bars', { 'aria-hidden': 'true' }, [40, 62, 48, 80, 100].map((v, i) => h('i', { style: `--v:${v}%;--b:${i}` }))), h('span.al-muted', {}, `${c.v} ${c.l}`)),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:3' }, h('div.bento-gauge', {}, h('div.bento-ring', { style: '--p:92%' }, h('b', {}, d.v)), h('span.al-muted', {}, d.l))),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:4' }, h('p.bento-quote', {}, `“${T.quote(0)}”`), h('div.bento-by', {}, avatar(1, 'sm'), h('div', {}, h('b', {}, q.name), h('span.al-muted', {}, q.role)))),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:5' }, h('div.bento-faces', {}, [3, 4, 5, 6, 7].map((i) => avatar(i, 'sm'))), h('strong.bento-num', {}, e.v), h('span.al-muted', {}, e.l)))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE}
      .bento-grid { display: grid; gap: 1rem; grid-auto-rows: minmax(9rem, auto); }
      @media (min-width: 40em) { .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .bento-t--big, .bento-t--wide { grid-column: 1 / -1; } }
      @media (min-width: 64em) { .bento-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } .bento-t--big { grid-column: span 2; grid-row: span 2; } .bento-t--wide { grid-column: span 2; } }
      .bento-t--big { align-content: end; min-height: 15rem; background: var(--al-accent); color: var(--al-accent-fg); border-color: transparent; }
      .bento-t--big::before, .bento-t--big::after { content: ''; position: absolute; border-radius: 50%; border: var(--al-border-w) solid color-mix(in oklab, var(--al-accent-fg) 28%, transparent); pointer-events: none; }
      .bento-t--big::before { inset-block-start: -55%; inset-inline-end: -22%; inline-size: 15rem; block-size: 15rem; } .bento-t--big::after { inset-block-start: -30%; inset-inline-end: 2%; inline-size: 8rem; block-size: 8rem; }
      @media (min-width: 40em) { .bento-t--big::before { inset-block-start: -30%; inset-inline-end: -18%; inline-size: 24rem; block-size: 24rem; } .bento-t--big::after { inset-block-start: -8%; inset-inline-end: 4%; inline-size: 12rem; block-size: 12rem; } }
      .bento-t__label { color: color-mix(in oklab, var(--al-accent-fg) 82%, transparent); font-weight: 600; } .bento-t--big p { max-width: 24rem; color: color-mix(in oklab, var(--al-accent-fg) 86%, transparent); }
      .bento-big { font: var(--al-h-weight) clamp(3.5rem, 11vw, 6.5rem) / .95 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bento-num { font: var(--al-h-weight) clamp(2rem, 5vw, 3rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bento-bars { display: flex; align-items: end; gap: .4rem; block-size: 5rem; } .bento-bars i { flex: 1; block-size: var(--v); border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-accent) 38%, var(--al-surface-2)); transform-origin: bottom; } .bento-bars i:last-child { background: var(--al-accent); }
      .bento-gauge { display: flex; align-items: center; gap: 1.25rem; }
      .bento-ring { position: relative; display: grid; place-items: center; flex: none; inline-size: 6.5rem; block-size: 6.5rem; border-radius: 50%; background: conic-gradient(var(--al-accent) 0 var(--p), var(--al-surface-2) 0); }
      .bento-ring::before { content: ''; position: absolute; inset: 11%; border-radius: 50%; background: var(--al-surface); } .bento-ring b { position: relative; font-size: 1.125rem; }
      .bento-quote { font: 500 1.0625rem / 1.5 var(--al-font-body); } .bento-by { display: flex; align-items: center; gap: .75rem; } .bento-by div { display: grid; gap: .05rem; font-size: .875rem; }
      .bento-faces { display: flex; } .bento-faces .al-avatar { margin-inline-start: -.5rem; border: 2px solid var(--al-surface); } .bento-faces .al-avatar:first-child { margin-inline-start: 0; }
    `,
    motion: `
      ${RISE_T}
      .bento-bars i { animation: bento-up .8s ${EASE} both; animation-delay: calc(.5s + var(--b, 0) * .1s); }
      .bento-t--big::before { animation: bento-breathe 8s ease-in-out infinite; } .bento-t--big::after { animation: bento-breathe 8s ease-in-out -4s infinite; }
      .bento-ring { animation: pop .8s ${EASE} .4s both; }
      @keyframes bento-up { from { scale: 1 0; } to { scale: 1 1; } }
      @keyframes bento-breathe { 50% { scale: 1.12; } }
    `,
  },

  // 4 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-prompt-wall', name: 'A wall of things to ask',
    blurb: 'Nine example prompts in a masonry wall, each with a category chip and a try link. Some tiles are tinted and one is dark, tiles rise in one after another and lift when you point at them.',
    tags: ['prompts', 'masonry', 'examples', 'gallery', 'ai'],
    build: () => {
      const P = [['Write', 'Draft a friendly reply to the customer asking for a refund, and keep it short.', ['pen-line', 'Draft ready, 62 words']], ['Analyze', 'Which three accounts are most likely to churn this quarter, and why?', ['chart-line', 'Three accounts, with the signals behind each']], ['Plan', 'Turn this meeting transcript into action items with owners and dates.'], ['Research', 'Summarize what our competitors announced this month on a single page.', ['file-text', 'One page, six sources']], ['Code', 'Explain this error and suggest a fix that does not change the public API.'], ['Write', 'Rewrite this announcement so it sounds warm and not corporate.'], ['Analyze', 'Compare last quarter with this one and flag anything that looks odd.', ['trending-up', 'Revenue up 6%, refunds up 19%']], ['Plan', 'Build a two week onboarding plan for a new support hire.'], ['Research', 'Find every place our docs still mention the old pricing.', ['search', '14 pages found']]];
      const look = ['', 'tint', '', 'dark', '', '', 'tint', '', 'tint'];
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Try asking', 'features', 1),
        h('ul.bento-wall', {}, P.map(([cat, text, out], i) => h('li', { class: ['bento-p', look[i] === 'tint' && 'bento-p--tint', look[i] === 'dark' && 'al-onphoto bento-p--dark'], style: `--i:${i}` },
          h('span.al-chip', {}, cat), h('p.bento-p__q', {}, `“${text}”`), out ? h('p.bento-p__out', {}, icon(out[0], { size: 14 }), out[1]) : null, h('a.al-link', { href: '#try' }, 'Try this prompt', icon('arrow-right')))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .bento-wall { columns: 3 17rem; column-gap: 1rem; margin: 0; padding: 0; list-style: none; }
      .bento-p { display: grid; gap: .85rem; justify-items: start; margin-bottom: 1rem; padding: 1.25rem; break-inside: avoid; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); transition: translate .2s ease, box-shadow .2s ease; }
      .bento-p:hover { translate: 0 -4px; box-shadow: var(--al-shadow-lg); }
      .bento-p--tint { background: var(--al-accent-soft); border-color: transparent; } .bento-p--dark { border-color: transparent; }
      .bento-p__q { margin: 0; font: 500 1.0625rem / 1.5 var(--al-font-body); }
      .bento-p__out { display: flex; align-items: center; gap: .5rem; margin: 0; padding: .45rem .7rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-bg) 70%, transparent); color: var(--al-muted); font-size: .8125rem; }
      .bento-p .al-link:focus-visible { ${FOCUS} }
    `,
    motion: `
      .bento-p { animation: rise .7s ${EASE} both; animation-delay: calc(var(--i, 0) * .08s); }
    `,
  },

  // 5 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-agent-flow', name: 'An agent run, step by step',
    blurb: 'A workflow tile where five connected steps light up one after another on a loop (trigger, search, draft, approve, send), beside a tools tile and a run log whose lines appear as the run goes. Vertical on phones.',
    tags: ['agents', 'workflow', 'steps', 'log', 'automation'],
    build: () => {
      const STEPS = [['zap', 'Trigger', 'New support email'], ['search', 'Search', 'Order and docs'], ['pen-line', 'Draft', 'Reply in your tone'], ['check-check', 'Approve', 'You review it'], ['send', 'Send', 'Reply and log it']];
      const LOG = [['09:41:02', 'Trigger fired', 'check'], ['09:41:03', 'Found the order and two help articles', 'check'], ['09:41:05', 'Drafted a reply in your tone', 'check'], ['09:41:09', 'Waiting for your approval', 'clock']];
      const f = [T.feat(1), T.feat(2)];
      const DRAFT = 'Hi Maya, thanks for your patience. Your order shipped yesterday and arrives on Thursday. Here is your tracking link.'.split(' ');
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Agents', 'features', 1),
        h('div.bento-grid', {},
          h('article.al-card.bento-t.bento-flowt', { style: '--i:0' }, h('h3.bento-t__title', {}, f[0].title), h('p.al-muted', {}, f[0].body),
            h('ol.bento-flow', {}, STEPS.map(([ic, t, s], i) => h('li.bento-node', { style: `--n:${i}` }, h('span.bento-node__ico', {}, icon(ic, { size: 20 })), h('div', {}, h('b', {}, t), h('span.al-muted', {}, s))))),
            h('div.bento-draft', {}, h('div.bento-draft__head', {}, h('b', {}, 'Draft reply'), h('span.al-badge.al-badge--warning', {}, 'Needs approval')), h('p.bento-draft__text', {}, DRAFT.map((w, i) => h('span.bento-w', { style: '--w:' + i }, w + ' ')), h('span.bento-caret', { 'aria-hidden': 'true' })), h('div.bento-draft__go', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Approve and send'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Edit')))),
          h('article.al-card.bento-t', { style: '--i:1' }, h('h3.bento-t__title', {}, f[1].title),
            h('div.bento-tools', {}, [['search', 'Search'], ['mail', 'Email'], ['calendar', 'Calendar'], ['file-text', 'Docs'], ['message-square', 'Chat']].map(([ic, t]) => h('span.al-chip', {}, icon(ic, { size: 14 }), t)))),
          h('article.al-card.bento-t', { style: '--i:2' }, h('h3.bento-t__title', {}, 'Run log'),
            h('ul.bento-log', {}, LOG.map(([time, text, ic], i) => h('li', { style: `--l:${i}` }, h('time.al-muted', {}, time), h('span', {}, text), icon(ic, { size: 16 }))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE} ${TITLE}
      .bento-grid { display: grid; gap: 1rem; }
      @media (min-width: 64em) { .bento-grid { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); grid-template-rows: auto 1fr; } .bento-flowt { grid-row: 1 / span 2; } }
      .bento-flowt { gap: 1rem; }
      .bento-flow { display: grid; gap: 1.5rem; margin: 1rem 0 0; padding: 0; list-style: none; }
      .bento-node { position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .85rem; align-items: center; }
      .bento-node:not(:last-child)::after { content: ''; position: absolute; inset-block: 2.75rem -1.5rem; inset-inline-start: 1.3rem; inline-size: 2px; background: var(--al-border-strong); }
      .bento-node div { display: grid; gap: .1rem; } .bento-node .al-muted { font-size: .875rem; }
      .bento-node__ico { display: grid; place-items: center; inline-size: 2.75rem; block-size: 2.75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-muted); }
      @media (min-width: 48em) {
        .bento-flow { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .75rem; margin-top: 1.5rem; }
        .bento-node { grid-template-columns: 1fr; justify-items: center; text-align: center; gap: .75rem; }
        .bento-node:not(:last-child)::after { inset-block: 1.3rem auto; inset-inline: calc(50% + 1.75rem) calc(-50% + 1.75rem); inline-size: auto; block-size: 2px; }
      }
      .bento-draft { display: grid; gap: .75rem; margin-top: .5rem; padding: 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface-2); }
      .bento-draft__head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; } .bento-draft__text { margin: 0; color: var(--al-muted); font-size: .9375rem; } .bento-draft__go { display: flex; flex-wrap: wrap; gap: .5rem; }
      .bento-caret { display: inline-block; inline-size: .5rem; block-size: 1em; margin-inline-start: .1rem; vertical-align: text-bottom; background: var(--al-accent); }
      .bento-tools { display: flex; flex-wrap: wrap; gap: .5rem; }
      .bento-log { display: grid; gap: .65rem; margin: 0; padding: 0; list-style: none; font-size: .875rem; }
      .bento-log li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: .65rem; align-items: center; padding-bottom: .65rem; border-bottom: var(--al-hair) solid var(--al-border); } .bento-log li:last-child { padding-bottom: 0; border-bottom: 0; }
      .bento-log .al-icon { color: var(--al-success-ink); } .bento-log li:last-child .al-icon { color: var(--al-warning-ink); }
    `,
    motion: `
      ${RISE_T}
      .bento-node__ico { animation: bento-step 7.5s ease-in-out infinite; animation-delay: calc(var(--n, 0) * 1.5s); }
      .bento-log li { animation: fade .5s ease both; animation-delay: calc(.8s + var(--l, 0) * .6s); }
      .bento-w { animation: fade .3s ease both; animation-delay: calc(3.3s + var(--w, 0) * .06s); }
      .bento-caret { animation: blink 1s steps(1) infinite; }
      @keyframes bento-step { 0%, 24%, 100% { background: var(--al-surface-2); color: var(--al-muted); scale: 1; } 4%, 18% { background: var(--al-accent); color: var(--al-accent-fg); scale: 1.1; } }
    `,
  },

  // 6 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-model-compare', name: 'Three models, side by side',
    blurb: 'Fast, Balanced and Max as three tiles with five segment meters for speed, quality and cost, the context window and a price. The middle tile is raised with a Most popular badge, and the meters fill in as it appears.',
    tags: ['models', 'compare', 'meters', 'pricing', 'ai'],
    build: () => {
      const M = [['Fast', 'For quick answers and high volume', [5, 3, 5], '200k tokens', 'From $0.25 per million'], ['Balanced', 'The right default for most work', [4, 4, 4], '200k tokens', 'From $3 per million'], ['Max', 'For hard problems and long documents', [2, 5, 2], '1M tokens', 'From $15 per million']];
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Models', 'features', 2),
        h('div.bento-models3', {}, M.map(([name, tag, m, ctx, price], i) => h('article', { class: ['al-card', 'bento-t', 'bento-md', i === 1 && 'bento-md--pick'], style: `--i:${i}` },
          i === 1 ? h('span.al-badge.al-badge--accent.bento-md__pick', {}, icon('sparkles', { size: 14 }), 'Most popular') : null,
          h('h3.bento-t__title', {}, name), h('p.al-muted', {}, tag),
          h('dl.bento-meters', {}, ['Speed', 'Quality', 'Cost'].map((label, r) => h('div', {}, h('dt.al-muted', {}, label), h('dd.bento-meter', { 'aria-label': `${label}: ${m[r]} out of 5` }, [1, 2, 3, 4, 5].map((n) => h('i', { class: [n <= m[r] && 'bento-on'], style: `--n:${n}` })))))),
          h('p.bento-md__ctx', {}, icon('layers', { size: 16 }), ctx), h('p.bento-md__price', {}, price))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE} ${TITLE}
      .bento-models3 { display: grid; gap: 1rem; align-items: stretch; }
      @media (min-width: 48em) { .bento-models3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } .bento-md--pick { translate: 0 -.75rem; } }
      .bento-md { display: flex; flex-direction: column; gap: .85rem; padding: clamp(1.25rem, 3vw, 1.75rem); transition: box-shadow .2s ease, border-color .2s ease; } .bento-md:hover { box-shadow: var(--al-shadow-lg); border-color: var(--al-border-strong); }
      .bento-md--pick { border-color: var(--al-accent); box-shadow: var(--al-shadow-lg); } .bento-md__pick { align-self: flex-start; }
      .bento-meters { display: grid; gap: .6rem; margin: .25rem 0; } .bento-meters > div { display: grid; grid-template-columns: 4.25rem minmax(0, 1fr); gap: .75rem; align-items: center; } .bento-meters dd { margin: 0; }
      .bento-meter { display: flex; gap: 3px; } .bento-meter i { flex: 1; block-size: .5rem; border-radius: var(--al-radius-sm); background: var(--al-border); } .bento-meter .bento-on { background: var(--al-accent); }
      .bento-md .bento-md__ctx { display: flex; margin-top: auto; align-items: center; gap: .5rem; padding-top: .85rem; border-top: var(--al-hair) solid var(--al-border); color: var(--al-muted); font-size: .9375rem; }
      .bento-md__price { font-weight: 700; }
    `,
    motion: `
      ${RISE_T}
      .bento-meter .bento-on { animation: grow-x .6s ${EASE} both; transform-origin: left; animation-delay: calc(.5s + var(--i, 0) * .12s + var(--n, 0) * .08s); }
    `,
  },

  // 7 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-orbit', name: 'Integrations orbiting a core',
    blurb: 'A large tile with a glowing core and three rings of app icons that circle it at different speeds while staying upright, beside a count, a security tile with badges and a strip of logos. Pauses on hover.',
    tags: ['integrations', 'orbit', 'security', 'connections', 'animated'],
    build: () => {
      const RINGS = [[['mail', 'calendar'], 28], [['file-text', 'message-square', 'cloud'], 20], [['plug', 'globe', 'workflow', 'search'], 14]];
      const at = (n, k) => { const a = (k / n) * Math.PI * 2; return `left:${(50 + 50 * Math.cos(a)).toFixed(2)}%;top:${(50 + 50 * Math.sin(a)).toFixed(2)}%`; };
      const s = T.stat(3), f = T.feat(1);
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Integrations', 'integrations', 0),
        h('div.bento-grid', {},
          h('article.al-card.bento-t.bento-t--orbit', { style: '--i:0' },
            h('div.bento-orbit', { role: 'img', 'aria-label': 'Apps connected around the product' },
              h('span.bento-core', {}, icon('sparkles', { size: 26 })),
              RINGS.map(([icons, secs], r) => h('div.bento-rg', { style: `--r:${r};--d:${secs}s` }, icons.map((ic, k) => h('span.bento-sat', { style: at(icons.length, k) }, icon(ic, { size: 18 })))))),
            h('h3.bento-t__title', {}, T.feat(2).title), h('p.al-muted', {}, T.feat(2).body)),
          h('article.al-card.bento-t', { style: '--i:1' }, h('strong.bento-num', {}, s.v), h('span.al-muted', {}, s.l), h('a.al-link', { href: '#all' }, 'See every integration', icon('arrow-right'))),
          h('article.al-card.bento-t', { style: '--i:2' }, h('span.al-ico', {}, icon('shield-check')), h('h3.bento-t__title', {}, f.title), h('p.al-muted', {}, f.body),
            h('div.bento-badges', {}, ['SOC 2', 'SSO', 'GDPR'].map((b) => h('span.al-badge', {}, b)))),
          h('article.al-card.bento-t.bento-t--wide', { style: '--i:3' }, h('div.bento-logos', {}, logos(6))))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE} ${TITLE}
      .bento-grid { display: grid; gap: 1rem; }
      @media (min-width: 40em) { .bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } .bento-t--orbit, .bento-t--wide { grid-column: 1 / -1; } }
      @media (min-width: 64em) { .bento-grid { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); } .bento-t--orbit { grid-column: auto; grid-row: span 3; } .bento-t--wide { grid-column: auto; } }
      .bento-t--orbit { justify-items: center; text-align: center; }
      .bento-orbit { position: relative; inline-size: min(100%, 24rem); aspect-ratio: 1; margin-bottom: .5rem; }
      .bento-core { position: absolute; inset: 38%; z-index: 1; display: grid; place-items: center; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: 0 0 0 .6rem var(--al-accent-soft); }
      .bento-rg { position: absolute; inset: calc(var(--r) * 12% + 4%); border: var(--al-hair) dashed var(--al-border-strong); border-radius: 50%; }
      .bento-sat { position: absolute; display: grid; place-items: center; inline-size: 2.5rem; block-size: 2.5rem; translate: -50% -50%; border: var(--al-hair) solid var(--al-border-strong); border-radius: 50%; background: var(--al-bg); color: var(--al-accent); box-shadow: var(--al-shadow-sm); }
      .bento-num { font: var(--al-h-weight) clamp(2.5rem, 6vw, 3.75rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bento-badges { display: flex; flex-wrap: wrap; gap: .4rem; }
      .bento-logos { display: flex; flex-wrap: wrap; gap: .5rem .75rem; align-items: center; color: var(--al-muted); }
    `,
    motion: `
      ${RISE_T}
      .bento-rg { animation: spin var(--d, 24s) linear infinite; } .bento-rg:nth-of-type(odd) { animation-direction: reverse; }
      .bento-sat { animation: bento-upright var(--d, 24s) linear infinite; }
      .bento-rg:nth-of-type(odd) .bento-sat { animation-direction: reverse; }
      .bento-core { animation: bento-glow 3.2s ease-in-out infinite; }
      .bento-orbit:hover .bento-rg, .bento-orbit:hover .bento-sat { animation-play-state: paused; }
      @keyframes bento-upright { from { rotate: 0deg; } to { rotate: -360deg; } }
      @keyframes bento-glow { 50% { box-shadow: 0 0 0 1.1rem var(--al-accent-soft); } }
    `,
  },

  // 8 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'bento-photo-mosaic', name: 'Photo mosaic with a statement tile',
    blurb: 'Four photographs in different shapes with captions under a dark scrim, a statement tile with a link and a figure tile. Pictures drift slowly and zoom a little on hover, so the grid feels alive without noise.',
    tags: ['photos', 'mosaic', 'gallery', 'statement', 'captions'],
    build: () => {
      const s = T.stat(0);
      const ph = (n, theme, i, cap, cls) => h('article', { class: ['al-onphoto', 'bento-pt', cls], style: `--i:${i}` },
        photo({ theme, n, cls: 'al-photo--bg', sizes: '(min-width: 64em) 30vw, 100vw', w: 900 }), h('div.al-scrim', { 'aria-hidden': 'true' }),
        h('div.al-onphoto__body.bento-pt__cap', {}, h('b', {}, cap[0]), h('span', {}, cap[1])));
      return h('section', {}, h('div.al-container.bento-wrap', {}, head('Gallery', 'gallery', 0),
        h('div.bento-mosaic', {},
          ph(0, 'office', 0, [T.feat(0).title, 'Where the work happens'], 'bento-pt--tall'),
          ph(1, 'workspace', 1, [T.feat(1).title, 'Plans, boards and notes'], 'bento-pt--wide'),
          h('article.al-card.bento-t.bento-statement', { style: '--i:2' }, h('h3.bento-statement__q', {}, T.h2(5)), h('a.al-link', { href: '#story' }, T.cta(1), icon('arrow-right'))),
          ph(2, 'coworking', 3, [T.feat(2).title, 'Shared by the whole team'], ''),
          h('article.al-card.bento-t.bento-numt', { style: '--i:4' }, h('strong.bento-num', {}, s.v), h('span.al-muted', {}, s.l)),
          ph(3, 'handshake', 5, [T.feat(3).title, 'Kept in the open'], ''))));
    },
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${TILE}
      .bento-mosaic { display: grid; gap: 1rem; grid-auto-rows: minmax(11rem, auto); }
      @media (min-width: 40em) { .bento-mosaic { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(13rem, auto); } .bento-pt--wide { grid-column: 1 / -1; } }
      @media (min-width: 64em) { .bento-mosaic { grid-template-columns: repeat(4, minmax(0, 1fr)); } .bento-pt--tall { grid-row: span 2; } .bento-pt--wide { grid-column: span 2; } }
      .bento-pt { display: grid; align-items: end; border-radius: var(--al-radius); } .bento-numt { align-content: end; }
      .bento-pt .al-photo--bg > img { transition: scale .8s ease; } .bento-pt:hover .al-photo--bg > img { scale: 1.06; }
      .bento-pt__cap { display: grid; gap: .15rem; padding: 1.1rem 1.25rem 2.1rem; } .bento-pt__cap b { font-size: 1.0625rem; } .bento-pt__cap span { color: color-mix(in oklab, var(--al-fg) 82%, transparent); font-size: .875rem; }
      .bento-statement { align-content: space-between; gap: 1.25rem; background: var(--al-accent-soft); border-color: transparent; }
      .bento-statement__q { margin: 0; font: var(--al-h-weight) clamp(1.5rem, 3.4vw, 2.1rem) / 1.15 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .bento-num { font: var(--al-h-weight) clamp(2.5rem, 6vw, 3.75rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
    `,
    motion: `
      .bento-pt, .bento-t { animation: rise .7s ${EASE} both; animation-delay: calc(var(--i, 0) * .09s); }
      .bento-pt .al-photo--bg > img { animation: drift 18s ease-in-out infinite alternate; }
    `,
  },
];
