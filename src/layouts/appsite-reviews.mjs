// App reviews: the proof an app needs most. One design copies how an app store shows it (a rating summary beside full reviews);
// the other is a wall of short quotes that drifts past in two rows going opposite ways.
import { T } from '../engine/copy.mjs';
import { h, icon, stars, avatar, head, HEAD_CSS, HEAD_CENTER_CSS, EASE } from './_app-kit.mjs';

const REVIEWS = [
  ['Finally one that sticks', 'I have tried a dozen habit apps. This is the first one I still open on day 90, and the grace days are what did it.', 'Maya R.', '2 days ago', 148],
  ['Calm, not naggy', 'Reminders arrive when I actually have time, and stay quiet when I have already done the thing. A small detail that changes everything.', 'Daniel K.', '1 week ago', 96],
  ['The widgets are great', 'I tick off my morning list from the lock screen and never open the app. It is on my watch as well, and they stay in sync.', 'Priya S.', '2 weeks ago', 71],
  ['Insights that make sense', 'The weekly summary told me I skip stretching on Thursdays. It was right. I would love shared habits with my partner.', 'Tomás L.', '3 weeks ago', 54],
];
const SPLIT = [[5, 88], [4, 8], [3, 2], [2, 1], [1, 1]];
const AWARDS = [['award', 'Editor’s choice'], ['star', 'App of the day'], ['trending-up', '#1 in Lifestyle']];

const QUOTES = [
  ['Maya R.', 'Berlin', 'Day 90 and still going. That has never happened before.'],
  ['Daniel K.', 'Leeds', 'The only reminder I have not muted.'],
  ['Priya S.', 'Pune', 'Lock screen widgets are the best part. I never open the app, I just tick.'],
  ['Tomás L.', 'Lisbon', 'The weekly insights called out my Thursday habit. Rude, and correct.'],
  ['Amara O.', 'Lagos', 'Grace days saved my 40 day streak twice.'],
  ['Jonas W.', 'Malmö', 'Clean, quick and it does not shout at me.'],
  ['Mei L.', 'Taipei', 'Syncs to my watch without me setting anything up.'],
  ['Sam B.', 'Austin', 'I deleted three other apps the week I found this.'],
];

export default [
  {
    id: 'appsite-reviews-store', name: 'Store-style rating summary with full reviews', anchor: 'reviews',
    blurb: 'A rating card with a big score, five stars and bars for how many people gave each, plus three award badges, beside four full reviews with a title, the review itself, who wrote it, when and how many found it helpful.',
    tags: ['reviews', 'ratings', 'app-store', 'testimonials', 'awards', 'bars', 'app', 'motion'], h: 820,
    build: () => h('section', {},
      h('div.al-container', {},
        head('Reviews', 'Loved by people who finally kept a streak', 'Real words from people who use it every day.'),
        h('div.apx-rs', {},
          h('aside.apx-rs__sum', { 'aria-label': 'Rating summary' },
            h('p.apx-rs__score', {}, h('b', {}, '4.9'), h('span', {}, 'out of 5')),
            h('div.apx-rs__stars', {}, stars(5), h('span', {}, '38,214 ratings')),
            h('ul.apx-rs__bars', {}, SPLIT.map(([n, pc], k) => h('li.apx-rs__bar', { style: `--w: ${pc}%; --k: ${k}` }, h('span', {}, `${n} star`), h('i', {}, h('b', {})), h('em', {}, `${pc}%`)))),
            h('ul.apx-rs__awards', {}, AWARDS.map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), t)))),
          h('div.apx-rs__list', {}, REVIEWS.map(([t, body, who, when, n], k) => h('article.apx-rs__card', { style: `--k: ${k}` },
            h('div.apx-rs__top', {}, stars(5), h('span.apx-rs__when', {}, when)),
            h('h3.apx-rs__t', {}, t),
            h('p.apx-rs__b', {}, body),
            h('div.apx-rs__by', {}, avatar(k), h('span', {}, h('b', {}, who), h('small', {}, `${T.brand} 3.2 · ${n} found this helpful`))))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .apx-rs { display: grid; gap: 1.25rem; align-items: start; }
      .apx-rs__sum { display: grid; gap: 1.1rem; padding: clamp(1.25rem, 3vw, 1.75rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .apx-rs__sum > * { margin: 0; }
      .apx-rs__score { display: flex; align-items: baseline; gap: .6rem; }
      .apx-rs__score b { font: 800 4.5rem/1 var(--al-font-display); letter-spacing: -.04em; }
      .apx-rs__score span { color: var(--al-muted); }
      .apx-rs__stars { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem .75rem; color: var(--al-muted); font-size: .9375rem; }
      .apx-rs__bars { display: grid; gap: .5rem; padding: 0; list-style: none; }
      .apx-rs__bar { display: grid; grid-template-columns: 3.25rem minmax(0, 1fr) 2.5rem; align-items: center; gap: .75rem; color: var(--al-muted); font-size: .875rem; }
      .apx-rs__bar i { display: block; height: .5rem; border-radius: var(--al-radius-chip); background: var(--al-surface-2); overflow: hidden; }
      .apx-rs__bar b { display: block; width: var(--w); height: 100%; border-radius: inherit; background: var(--al-accent); transform-origin: left; }
      .apx-rs__bar em { font-style: normal; text-align: end; font-variant-numeric: tabular-nums; }
      .apx-rs__awards { display: flex; flex-wrap: wrap; gap: .5rem; padding: .25rem 0 0; list-style: none; }
      .apx-rs__awards li { display: inline-flex; align-items: center; gap: .4rem; padding: .35rem .8rem; border-radius: var(--al-radius-chip); background: var(--al-accent-soft); color: var(--al-accent-ink); font-size: .8125rem; font-weight: 700; }
      .apx-rs__list { display: grid; gap: 1rem; }
      .apx-rs__card { display: grid; align-content: start; gap: .6rem; padding: clamp(1.1rem, 3vw, 1.5rem); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-bg); transition: translate .3s ${EASE}, box-shadow .3s ease, border-color .3s ease; }
      .apx-rs__card:hover { translate: 0 -.2rem; border-color: var(--al-border-strong); box-shadow: var(--al-shadow-sm); }
      .apx-rs__card > * { margin: 0; }
      .apx-rs__top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
      .apx-rs__when { color: var(--al-muted); font-size: .8125rem; }
      .apx-rs__t { font: 700 1.125rem/1.3 var(--al-font-display); }
      .apx-rs__b { color: var(--al-muted); line-height: 1.6; }
      .apx-rs__by { display: flex; align-items: center; gap: .75rem; margin-top: .4rem; }
      .apx-rs__by span { display: grid; line-height: 1.3; min-width: 0; }
      .apx-rs__by small { color: var(--al-muted); font-size: .75rem; }
      @media (min-width: 48em) { .apx-rs__list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      @media (min-width: 62em) { .apx-rs { grid-template-columns: 22rem minmax(0, 1fr); gap: 1.5rem; } .apx-rs__sum { position: sticky; inset-block-start: 5rem; } }
    `,
    motion: `
      .apx-rs__sum { animation: slide-in .8s ${EASE} both; }
      .apx-rs__bar b { animation: grow-x 1s ${EASE} both; animation-delay: calc(.4s + var(--k) * .1s); }
      .apx-rs__card { animation: rise .8s ${EASE} both; animation-delay: calc(.15s + var(--k) * .1s); }
      .apx-rs__awards li { animation: pop .5s ${EASE} both; }
      .apx-rs__awards li:nth-child(2) { animation-delay: .1s; } .apx-rs__awards li:nth-child(3) { animation-delay: .2s; }`,
  },

  {
    id: 'appsite-reviews-wall', name: 'Wall of short quotes drifting in two rows', anchor: 'reviews',
    blurb: 'A centred headline with the rating, above two rows of short quote cards, each with a face, a first name and a city. The rows drift in opposite directions, slow down when you point at them, and fade out at the edges.',
    tags: ['reviews', 'testimonials', 'marquee', 'quotes', 'wall', 'infinite', 'app', 'motion'], h: 740,
    build: () => {
      const card = ([who, city, text], k, dup) => h('li.apx-rw__card', { style: `--k: ${k}`, ...(dup ? { 'aria-hidden': 'true' } : {}) },
        h('div.apx-rw__top', {}, avatar(k), h('span', {}, h('b', {}, who), h('small', {}, city))),
        h('p.apx-rw__q', {}, text),
        stars(5));
      const row = (items, rev) => h(`div.apx-rw__row${rev ? '.apx-rw__row--rev' : ''}`, {}, h('ul.apx-rw__track', {}, [...items.map((q, k) => card(q, k, false)), ...items.map((q, k) => card(q, k, true))]));
      return h('section', {},
        h('div.al-container', {}, head('Reviews', 'Four point nine stars from 38,000 people', `${T.brand} is rated higher than any other habit app we know of. Here is a handful of the nice things people wrote.`, { center: true })),
        h('div.apx-rw__rows', {}, row(QUOTES), row([...QUOTES.slice(4), ...QUOTES.slice(0, 4)], true)));
    },
    css: `
      padding-block: var(--al-section-y); overflow: clip;
      ${HEAD_CSS}
      ${HEAD_CENTER_CSS}
      .apx-rw__rows { display: grid; gap: 1rem; mask-image: linear-gradient(90deg, transparent, var(--al-fg) 8%, var(--al-fg) 92%, transparent); }
      .apx-rw__row { overflow-x: auto; scrollbar-width: none; }
      .apx-rw__track { display: flex; width: max-content; margin: 0; padding: 0; list-style: none; }
      .apx-rw__card { display: grid; align-content: space-between; gap: .75rem; width: 18rem; min-height: 11.5rem; margin-inline-end: 1rem; padding: 1.15rem; border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); }
      .apx-rw__top { display: flex; align-items: center; gap: .75rem; }
      .apx-rw__top span { display: grid; line-height: 1.3; }
      .apx-rw__top small { color: var(--al-muted); font-size: .8125rem; }
      .apx-rw__q { margin: 0; line-height: 1.5; }
    `,
    motion: `
      .apx-rw__row { overflow: hidden; }
      .apx-rw__track { animation: marquee 60s linear infinite; }
      .apx-rw__row--rev .apx-rw__track { animation-name: marquee-rev; animation-duration: 70s; }
      .apx-rw__row:hover .apx-rw__track { animation-play-state: paused; }
      .apx-rw__card { animation: fade .8s ease both; animation-delay: calc(var(--k) * .06s); }`,
  },
];
