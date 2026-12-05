// Press and awards: quote columns, award badges, news list, rating cards. Publications and review sites are invented.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { logo, stars } from '../engine/parts.mjs';

const HEAD = '.press-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); } .press-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .press-head > * { margin: 0; }';
const head = (i) => h('header.press-head', {}, h('h2.al-h2', {}, T.sec('press', i)), h('p.al-lead', {}, T.secLead('press', i)));
const AWARDS = [['trophy', 'Best new product', '2026'], ['award', 'Editors choice', '2026'], ['medal', 'Top 50 startups', '2025'], ['badge-check', 'Customer favourite', '2025']];
const NEWS = [['The Daily Ledger', 'Nov 10, 2026'], ['Northwind Post', 'Oct 28, 2026'], ['Tech Meridian', 'Oct 14, 2026'], ['The Weekend Review', 'Sep 30, 2026']];
const SCORES = [['4.9', 'Reviewly', '2,318 reviews'], ['4.8', 'Trustwell', '1,204 reviews'], ['4.7', 'Appraise', '860 reviews']];
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; }`;

export default [
  {
    id: 'press-quote-columns', name: 'Publication quotes',
    blurb: 'Three columns, each led by a publication wordmark with one pull quote and a read-more link. Third-party praise in a calm, evenly weighted row; stacked on phones.',
    tags: ['quotes', 'publications', 'columns', 'proof'],
    build: () => h('section', {}, h('div.al-container.press-wrap', {}, head(3),
      h('div.press-cols', {}, [0, 1, 2].map((i) => h('figure.press-quote', {}, logo(i), h('blockquote', {}, h('p', {}, T.quote(i))), h('a.al-link', { href: `#article-${i + 1}` }, 'Read the article', icon('arrow-up-right', { size: 16 }))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .press-cols { display: grid; gap: 2rem; } @media (min-width: 56em) { .press-cols { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.5rem; } }
      .press-quote { display: grid; align-content: start; justify-items: start; gap: 1rem; min-width: 0; margin: 0; padding-top: 1.25rem; border-top: calc(var(--al-hair) * 2) solid var(--al-fg); } .press-quote blockquote { margin: 0; font: var(--al-h-weight) 1.2rem / 1.35 var(--al-font-display); letter-spacing: var(--al-h-track); } .press-quote blockquote p { margin: 0; }
    `,
    motion: RISE('.press-quote'),
  },
  {
    id: 'press-award-badges', name: 'Award badges',
    blurb: 'Four round award seals with an icon, the award title and the year, in one row that wraps to two by two on phones. Easy to swap for real badge artwork.',
    tags: ['awards', 'badges', 'seals', 'row'],
    build: () => h('section', {}, h('div.al-container.press-wrap', {}, head(1),
      h('ul.press-awards', {}, AWARDS.map(([ic, t, y]) => h('li.press-award', {}, h('span.press-seal', { 'aria-hidden': 'true' }, icon(ic, { size: 36 })), h('b', {}, t), h('span.al-small.al-muted', {}, y)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .press-awards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem 1rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 56em) { .press-awards { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .press-award { display: grid; justify-items: center; gap: .3rem; min-width: 0; text-align: center; } .press-award b { text-wrap: balance; }
      .press-seal { display: grid; place-items: center; width: 6rem; height: 6rem; margin-bottom: .6rem; border: 2px solid var(--al-accent); border-radius: 50%; background: var(--al-accent-soft); color: var(--al-accent-ink); box-shadow: 0 0 0 6px var(--al-bg), 0 0 0 7px var(--al-border-strong); }
    `,
    motion: RISE('.press-award'),
  },
  {
    id: 'press-news-list', name: 'In the news list',
    blurb: 'A plain list of recent coverage: publication, headline, date and an external-link arrow, divided by hairlines. The honest archive for a press page, easy to extend line by line.',
    tags: ['list', 'news', 'external-links', 'archive'],
    build: () => h('section', {}, h('div.al-container.al-container--narrow.press-wrap', {}, head(3),
      h('ul.press-list', {}, NEWS.map(([o, d], i) => h('li.press-item', {}, h('span.press-out', {}, o), h('h3.al-h4.press-t', {}, h('a', { href: `#article-${i + 1}` }, T.h2(i))), h('span.press-date', {}, d), icon('arrow-up-right', { size: 20 })))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .press-list { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .press-item { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .35rem 1rem; align-items: center; padding-block: 1.3rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .press-out { grid-column: 1 / -1; color: var(--al-accent-ink); font-size: .8125rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; } .press-t { margin: 0; } .press-t a::after { content: ""; position: absolute; inset: 0; } .press-t a:focus-visible { outline: none; } .press-item:has(.press-t a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .press-date { grid-column: 1 / -1; color: var(--al-muted); font-size: .875rem; } .press-item > .al-icon { grid-column: 2; grid-row: 2; color: var(--al-muted); transition: translate .2s ease, color .2s ease; } .press-item:hover > .al-icon { translate: 3px -3px; color: var(--al-accent-ink); }
      @media (min-width: 48em) { .press-item { grid-template-columns: 11rem minmax(0, 1fr) auto auto; gap: 1.5rem; } .press-out, .press-date { grid-column: auto; } .press-item > .al-icon { grid-column: auto; grid-row: auto; } }
    `,
  },
  {
    id: 'press-score-cards', name: 'Review score cards',
    blurb: 'Three cards that show an average score, five stars, the review site and the number of reviews. Quick, scannable credibility drawn from places visitors already trust.',
    tags: ['ratings', 'scores', 'stars', 'cards'],
    build: () => h('section', {}, h('div.al-container.press-wrap', {}, head(1),
      h('div.press-scores', {}, SCORES.map(([s, site, n]) => h('article.al-card.press-score', {}, h('p.press-num', {}, s), stars(5), h('b', {}, site), h('span.al-small.al-muted', {}, n)))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .press-scores { display: grid; gap: 1.25rem; } @media (min-width: 48em) { .press-scores { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .press-score { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; gap: .5rem; min-width: 0; text-align: center; } .press-score > * { margin: 0; }
      .press-num { font: var(--al-h-weight) clamp(3rem, 2.4rem + 3vw, 4.5rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
    `,
    motion: RISE('.press-score'),
  },
];
