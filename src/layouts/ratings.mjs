import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { OVERLAY_INPUT } from './_ui-kit.mjs';

const SAY = (n, rules) => [1, 2, 3, 4, 5].slice(0, n).map((v) => rules(v)).join('\n      ');
const staticStars = (v, size = 18) => h('span.rate-static', { role: 'img', 'aria-label': `Rated ${v} out of 5`, style: `--p:${Math.round((v / 5) * 100)}%` },
  h('span.rate-base', {}, [1, 2, 3, 4, 5].map(() => icon('star', { size }))), h('span.rate-top', {}, [1, 2, 3, 4, 5].map(() => icon('star', { size }))));

export default [
  {
    id: 'ratings-stars-input', name: 'Star rating input',
    blurb: 'A five star rating built from radio inputs: hovering lights the stars up to the pointer, the chosen value stays filled and a line below names the score.',
    tags: ['stars', 'radio', 'input'],
    build: (c) => {
      const name = c.id('rating');
      const WORDS = ['Terrible', 'Poor', 'Okay', 'Good', 'Excellent'];
      return h('div.al-card', {},
        h('p.rate-q', {}, 'How would you rate this recipe?'),
        h('div.rate-stars', { role: 'radiogroup', 'aria-label': 'Rating' }, [5, 4, 3, 2, 1].map((n) => [h('input', { type: 'radio', id: c.id(`r${n}`), name, value: String(n), checked: n === 4 }), h('label', { for: c.id(`r${n}`) }, icon('star', { size: 30 }), h('span.al-sr', {}, `${n} star${n > 1 ? 's' : ''}`))])),
        WORDS.map((w, i) => h('p.rate-say', { 'data-for': String(i + 1), 'aria-live': 'polite' }, `${i + 1} out of 5 · ${w}`)));
    },
    css: `
      display: grid; justify-items: center; gap: .75rem; width: min(100%, 24rem); padding: clamp(1.25rem, 5vw, 1.75rem); text-align: center;
      .rate-q { margin: 0; font-weight: 700; }
      .rate-stars { position: relative; display: inline-flex; flex-direction: row-reverse; justify-content: center; gap: .1rem; }
      .rate-stars input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; }
      .rate-stars label { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; color: var(--al-border-strong); cursor: pointer; transition: color .15s ease, scale .15s ease; }
      .rate-stars input:checked ~ label, .rate-stars label:hover, .rate-stars label:hover ~ label { color: var(--al-warning); }
      .rate-stars input:checked ~ label .al-icon, .rate-stars label:hover .al-icon, .rate-stars label:hover ~ label .al-icon { fill: currentColor; }
      .rate-stars label:hover { scale: 1.12; }
      .rate-stars input:focus-visible + label { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: var(--al-radius-sm); }
      .rate-say { display: none; margin: 0; font-size: .9375rem; color: var(--al-muted); }
      ${SAY(5, (v) => `&:has(input[value="${v}"]:checked) .rate-say[data-for="${v}"] { display: block; }`)}`,
  },
  {
    id: 'ratings-summary', name: 'Rating summary with breakdown',
    blurb: 'An overall score with partly filled stars and a review count beside five distribution bars, each showing the share of one to five star reviews.',
    tags: ['summary', 'distribution', 'bars'],
    build: () => h('div.al-card', {},
      h('div.rate-score', {}, h('p.rate-big', {}, '4.7'), staticStars(4.7), h('p.rate-count', {}, 'Based on 1,284 reviews'), h('a.al-btn.al-btn--secondary.al-btn--sm', { href: '#write' }, 'Write a review')),
      h('ul.rate-dist', { 'aria-label': 'Rating breakdown' }, [[5, 78, '1,002'], [4, 14, '180'], [3, 5, '64'], [2, 2, '26'], [1, 1, '12']].map(([n, p, count]) =>
        h('li', {}, h('span.rate-n', {}, `${n} star`), h('span.rate-bar', { role: 'img', 'aria-label': `${p} percent, ${count} reviews` }, h('span.rate-fill', { style: `width:${p}%` })), h('span.rate-pct', {}, `${p}%`))))),
    css: `
      display: grid; gap: 1.5rem; width: min(100%, 36rem); padding: clamp(1.1rem, 4vw, 1.75rem);
      @media (min-width: 36em) { & { grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 2rem; } }
      .rate-score { display: grid; justify-items: start; gap: .35rem; }
      .rate-big { margin: 0; font-size: 3.25rem; font-weight: 800; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; }
      .rate-count { margin: 0 0 .5rem; font-size: .875rem; color: var(--al-muted); }
      .rate-static { position: relative; display: inline-flex; }
      .rate-base { display: inline-flex; color: var(--al-border-strong); }
      .rate-top { position: absolute; inset: 0 auto 0 0; display: inline-flex; width: var(--p); overflow: hidden; color: var(--al-warning); }
      .rate-static .al-icon { flex: none; fill: currentColor; }
      .rate-dist { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; }
      .rate-dist li { display: grid; grid-template-columns: 3.5rem minmax(0, 1fr) 2.75rem; align-items: center; gap: .75rem; font-size: .875rem; }
      .rate-n { color: var(--al-muted); } .rate-pct { text-align: end; font-variant-numeric: tabular-nums; color: var(--al-muted); }
      .rate-bar { display: block; height: .5rem; border-radius: 999px; background: var(--al-border); overflow: clip; }
      .rate-fill { display: block; height: 100%; border-radius: inherit; background: var(--al-warning); }`,
  },
  {
    id: 'ratings-nps', name: 'Net promoter score scale',
    blurb: 'The zero to ten recommendation question as a row of radio buttons that wraps to two lines on phones, with end labels and a submit button.',
    tags: ['nps', 'scale', 'survey'],
    build: (c) => {
      const name = c.id('nps');
      return h('form', { action: '/survey', method: 'post' }, h('fieldset.rate-set', {},
        h('legend.rate-q', {}, 'How likely are you to recommend us to a friend or colleague?'),
        h('div.rate-scale', {}, Array.from({ length: 11 }, (_, n) => h('label.rate-cell', {}, h('input', { type: 'radio', name, value: String(n), checked: n === 9 }), h('span', {}, String(n))))),
        h('div.rate-ends', {}, h('span', {}, 'Not at all likely'), h('span', {}, 'Extremely likely')),
        h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send feedback')));
    },
    css: `
      width: min(100%, 36rem);
      .rate-set { display: grid; gap: 1rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      .rate-q { padding: 0; margin-bottom: .25rem; font-size: 1.0625rem; font-weight: 700; line-height: 1.4; text-wrap: balance; }
      .rate-scale { display: grid; grid-template-columns: repeat(auto-fit, minmax(2.5rem, 1fr)); gap: .4rem; }
      .rate-cell { position: relative; display: grid; }
      .rate-cell input { ${OVERLAY_INPUT} }
      .rate-cell span { display: grid; place-items: center; height: 2.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); font-weight: 600; font-variant-numeric: tabular-nums; transition: background-color .15s ease, border-color .15s ease; }
      .rate-cell:hover span { border-color: var(--al-accent); }
      .rate-cell input:checked + span { background: var(--al-accent); border-color: var(--al-accent); color: var(--al-accent-fg); }
      .rate-cell input:focus-visible + span { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .rate-ends { display: flex; justify-content: space-between; gap: 1rem; font-size: .8125rem; color: var(--al-muted); }
      .rate-set .al-btn { justify-self: start; }`,
  },
  {
    id: 'ratings-faces', name: 'Face feedback',
    blurb: 'Five expressive faces from awful to great as large radio targets: the chosen face grows and takes the accent color, its word appears underneath and a comment box follows.',
    tags: ['emoji', 'feedback', 'faces'],
    build: (c) => {
      const name = c.id('mood');
      const FACES = [['angry', 'Awful'], ['frown', 'Poor'], ['meh', 'Okay'], ['smile', 'Good'], ['laugh', 'Great']];
      return h('form', { action: '/feedback', method: 'post' }, h('fieldset.rate-set', {},
        h('legend.rate-q', {}, 'How was your experience today?'),
        h('div.rate-faces', {}, FACES.map(([ic, w], i) => h('label.rate-face', {}, h('input', { type: 'radio', name, value: String(i + 1), checked: i === 3 }), icon(ic, { size: 32 }), h('span', {}, w)))),
        h('label.al-sr', { for: c.id('why') }, 'Tell us more'),
        h('textarea.al-textarea', { id: c.id('why'), name: 'comment', rows: '3', placeholder: 'Tell us more (optional)' }),
        h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send')));
    },
    css: `
      width: min(100%, 30rem);
      .rate-set { display: grid; gap: 1rem; margin: 0; padding: 0; border: 0; min-width: 0; }
      .rate-q { padding: 0; margin-bottom: .25rem; font-size: 1.0625rem; font-weight: 700; }
      .rate-faces { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .4rem; }
      .rate-face { position: relative; display: grid; justify-items: center; gap: .35rem; padding: .75rem .25rem; border: var(--al-border-w) solid transparent; border-radius: var(--al-radius); color: var(--al-muted); font-size: .75rem; font-weight: 600; cursor: pointer; transition: color .15s ease, background-color .15s ease, scale .15s ease; }
      .rate-face input { ${OVERLAY_INPUT} }
      .rate-face:hover { background: var(--al-surface-2); color: var(--al-fg); }
      .rate-face:has(input:checked) { background: var(--al-accent-soft); border-color: var(--al-accent); color: var(--al-accent-ink); scale: 1.06; }
      .rate-face:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .rate-set .al-btn { justify-self: start; }`,
  },
  {
    id: 'ratings-helpful', name: 'Was this helpful',
    blurb: 'A thumbs up and thumbs down question for docs and help articles: a yes shows a thank you, a no opens a short form asking what was missing, all with :has().',
    tags: ['feedback', 'thumbs', 'docs'],
    build: (c) => {
      const name = c.id('helpful');
      return h('form', { action: '/feedback', method: 'post' }, h('div.al-card.rate-box', {},
        h('div.rate-row', {}, h('p.rate-q', {}, 'Was this page helpful?'),
          h('div.rate-vote', { role: 'radiogroup', 'aria-label': 'Helpful' }, [['yes', 'thumbs-up', 'Yes'], ['no', 'thumbs-down', 'No']].map(([v, ic, l]) => h('label.rate-thumb', {}, h('input', { type: 'radio', name, value: v }), icon(ic, { size: 18 }), l)))),
        h('p.rate-thanks', { role: 'status' }, icon('circle-check', { size: 18 }), 'Thanks, that helps us improve the docs.'),
        h('div.rate-more', {}, h('label.al-label', { for: c.id('missing') }, 'What was missing or confusing?'), h('textarea.al-textarea', { id: c.id('missing'), name: 'missing', rows: '3', placeholder: 'A sentence or two is plenty' }), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, 'Send feedback'))));
    },
    css: `
      width: min(100%, 34rem);
      .rate-box { display: grid; gap: 1rem; padding: 1.1rem 1.25rem; }
      .rate-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem 1.25rem; }
      .rate-q { margin: 0; font-weight: 600; }
      .rate-vote { display: flex; gap: .5rem; }
      .rate-thumb { position: relative; display: inline-flex; align-items: center; gap: .5rem; min-height: 2.5rem; padding: .4rem 1rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
      .rate-thumb input { ${OVERLAY_INPUT} }
      .rate-thumb:hover { border-color: var(--al-accent); }
      .rate-thumb:has(input:checked) { background: var(--al-accent-soft); border-color: var(--al-accent); color: var(--al-accent-ink); }
      .rate-thumb:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .rate-thanks, .rate-more { display: none; margin: 0; }
      .rate-thanks { align-items: center; gap: .5rem; color: var(--al-success-ink); font-size: .9375rem; }
      .rate-more { gap: .6rem; justify-items: start; } .rate-more .al-textarea { width: 100%; }
      &:has(input[value="yes"]:checked) .rate-thanks { display: flex; }
      &:has(input[value="no"]:checked) .rate-more { display: grid; }`,
  },
];
