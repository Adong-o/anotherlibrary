// Blog and content: card grid, featured plus list, text list, horizontal cards, magazine, filter chips. Photos are real, credited images.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar } from '../engine/parts.mjs';

const CATS = ['Product', 'Engineering', 'Company', 'Guides', 'Design', 'Customers'];
const DATES = ['Nov 12, 2026', 'Nov 4, 2026', 'Oct 28, 2026', 'Oct 19, 2026', 'Oct 7, 2026', 'Sep 30, 2026'];
const MINS = ['5 min read', '8 min read', '4 min read', '6 min read', '7 min read', '3 min read'];
const PICS = [['workspace', 0], ['office', 1], ['coworking', 2], ['gadgets', 0], ['nature', 1], ['cafe', 0]];
const pic = (i, ratio, sizes, cls) => photo({ theme: PICS[i % 6][0], n: PICS[i % 6][1], ratio, sizes, cls });
const meta = (i) => h('div.blog-meta', {}, avatar(i), h('span', {}, T.person(i).name), h('span', { 'aria-hidden': 'true' }, '·'), h('span', {}, DATES[i % 6]));
const title = (i, cls = 'h3.al-h4') => h(`${cls}.blog-t`, {}, h('a', { href: `#post-${i + 1}` }, T.h2(i)));
const head = (i) => h('header.blog-head', {}, h('div.blog-head__text', {}, h('h2.al-h2', {}, T.sec('blog', i)), h('p.al-lead', {}, T.secLead('blog', i))), h('a.al-btn.al-btn--secondary', { href: '#all' }, 'View all posts', icon('arrow-right')));
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; }`;
const BASE = `
      .blog-wrap { display: grid; gap: clamp(2rem, 5vw, 3.25rem); }
      .blog-head { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1.25rem 2rem; } .blog-head__text { display: grid; gap: .9rem; max-width: 40rem; } .blog-head__text > * { margin: 0; }
      .blog-item { position: relative; min-width: 0; }
      .blog-t { margin: 0; } .blog-t a::after { content: ""; position: absolute; inset: 0; z-index: 2; } .blog-t a:focus-visible { outline: none; } .blog-item:has(.blog-t a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 3px; border-radius: var(--al-radius); }`;
const META = `
      .blog-meta { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem .5rem; color: var(--al-muted); font-size: .8125rem; } .blog-meta .al-avatar { width: 1.5rem; height: 1.5rem; font-size: .5625rem; }`;
const CARDCSS = `
      .blog-card { display: grid; grid-template-rows: auto 1fr; padding: 0; overflow: hidden; }
      .blog-card__body { display: grid; align-content: start; justify-items: start; gap: .7rem; padding: 1.25rem 1.4rem 1.5rem; } .blog-card__body > p { margin: 0; } .blog-card__body .blog-meta { margin-top: .35rem; }`;
const card = (i, ratio = '16 / 10', extra = '') => h('article', { class: ['al-card', 'al-card--interactive', 'blog-item', 'blog-card', extra] },
  pic(i, ratio, '(min-width: 56em) 30vw, 100vw', 'al-photo--flat'),
  h('div.blog-card__body', {}, h('span.al-badge', {}, CATS[i % 6]), title(i), h('p.al-muted', {}, T.p(i)), meta(i)));

const FILT = ['All', 'Product', 'Engineering', 'Company'];
const KEYS = ['product', 'engineering', 'company'];
const FILT_CSS = FILT.map((_, k) => { const n = k + 1; const rule = k > 0 ? `
      .blog-filter:has(.blog-r${n}:checked) .blog-card:not(.blog-p--${KEYS[k - 1]}) { display: none; }` : ''; return `${rule}
      .blog-filter:has(.blog-r${n}:checked) .blog-chip:nth-child(${n}) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .blog-filter:has(.blog-r${n}:focus-visible) .blog-chip:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');

export default [
  {
    id: 'blog-card-grid', name: 'Three card grid',
    blurb: 'Latest posts as three photo cards with category, title, excerpt and author line; the whole card is one link. A view-all action sits beside the heading. One column on phones.',
    tags: ['cards', 'grid', 'photo', 'latest-posts'],
    build: () => h('section', {}, h('div.al-container.blog-wrap', {}, head(7), h('div.blog-grid', {}, [0, 1, 2].map((i) => card(i))))),
    css: `
      padding-block: var(--al-section-y);${BASE}${META}${CARDCSS}
      .blog-grid { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .blog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    `,
    motion: RISE('.blog-card'),
  },
  {
    id: 'blog-featured-list', name: 'Featured story with list',
    blurb: 'One large lead story with a big photograph and headline beside a stacked list of four recent posts with square thumbnails. The list drops beneath the lead on tablets and phones.',
    tags: ['featured', 'list', 'thumbnails', 'editorial'],
    build: () => h('section', {}, h('div.al-container.blog-wrap', {}, head(7),
      h('div.blog-feat', {},
        h('article.blog-item.blog-main', {}, pic(0, '4 / 3', '(min-width: 56em) 55vw, 100vw'),
          h('div.blog-main__body', {}, h('span.al-badge.al-badge--accent', {}, CATS[0]), title(0, 'h3.al-h2'), h('p.al-muted', {}, T.lead(0)), meta(0))),
        h('ul.blog-side', {}, [1, 2, 3, 4].map((i) => h('li.blog-item.blog-row', {}, h('div.blog-row__media', {}, pic(i, '1 / 1', '7rem')),
          h('div.blog-row__body', {}, h('span.al-small.al-muted', {}, CATS[i]), title(i), h('span.al-small.al-muted', {}, `${DATES[i]} · ${MINS[i]}`)))))))),
    css: `
      padding-block: var(--al-section-y);${BASE}${META}
      .blog-feat { display: grid; gap: clamp(1.75rem, 4vw, 3rem); } @media (min-width: 56em) { .blog-feat { grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); } }
      .blog-main { display: grid; align-content: start; gap: 1.25rem; } .blog-main__body { display: grid; justify-items: start; gap: .8rem; } .blog-main__body > p { margin: 0; }
      .blog-side { display: grid; align-content: start; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); }
      .blog-row { display: flex; align-items: center; gap: 1rem; padding-block: 1rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .blog-row__media { flex: none; width: 5.5rem; } .blog-row__body { display: grid; gap: .3rem; min-width: 0; }
    `,
    motion: RISE('.blog-row'),
  },
  {
    id: 'blog-text-list', name: 'Dated text list',
    blurb: 'No images: a date column, a title with a two-line excerpt, a category tag and an arrow, in rows between hairlines. The calm archive view for engineering and changelog style blogs.',
    tags: ['list', 'archive', 'text-only', 'minimal'],
    build: () => h('section', {}, h('div.al-container.blog-wrap', {}, head(6),
      h('ul.blog-lines', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.blog-item.blog-line', {}, h('span.blog-date', {}, DATES[i]),
        h('div.blog-line__text', {}, title(i), h('p.al-muted', {}, T.p(i))), h('span.al-badge', {}, CATS[i]), icon('arrow-up-right', { size: 20 })))))),
    css: `
      padding-block: var(--al-section-y);${BASE}
      .blog-lines { margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border-strong); }
      .blog-line { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .5rem 1rem; align-items: center; padding-block: 1.35rem; border-bottom: var(--al-hair) solid var(--al-border); transition: background-color .15s ease; }
      .blog-date { grid-column: 1 / -1; color: var(--al-muted); font: 500 .8125rem var(--al-font-mono); } .blog-line__text { display: grid; gap: .4rem; min-width: 0; } .blog-line__text p { margin: 0; max-width: 56ch; }
      .blog-line .al-icon { color: var(--al-muted); transition: translate .2s ease, color .2s ease; } .blog-line:hover .al-icon { translate: 3px -3px; color: var(--al-accent-ink); }
      @media (min-width: 48em) { .blog-line { grid-template-columns: 9rem minmax(0, 1fr) auto auto; gap: 1.5rem; } .blog-date { grid-column: auto; } }
    `,
  },
  {
    id: 'blog-horizontal-cards', name: 'Horizontal cards',
    blurb: 'Four wide cards with the photograph on the left and category, title, excerpt and byline on the right, two across on desktop. Photograph moves on top on phones.',
    tags: ['horizontal', 'cards', 'photo', 'two-column'],
    build: () => h('section', {}, h('div.al-container.blog-wrap', {}, head(7),
      h('div.blog-hgrid', {}, [0, 1, 2, 3].map((i) => h('article.al-card.al-card--interactive.blog-item.blog-h', {}, pic(i, '4 / 3', '(min-width: 64em) 20vw, 100vw', 'al-photo--fill al-photo--flat'),
        h('div.blog-h__body', {}, h('span.al-badge', {}, CATS[i]), title(i), h('p.al-muted', {}, T.p(i)), h('div.blog-h__foot', {}, meta(i), h('span.al-small.al-muted', {}, MINS[i])))))))),
    css: `
      padding-block: var(--al-section-y);${BASE}${META}
      .blog-hgrid { display: grid; gap: 1.25rem; } @media (min-width: 64em) { .blog-hgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .blog-h { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0; overflow: hidden; } @media (min-width: 40em) { .blog-h { grid-template-columns: minmax(0, .8fr) minmax(0, 1fr); } }
      .blog-h .al-photo { min-height: 13rem; }
      .blog-h__body { display: grid; align-content: start; justify-items: start; gap: .65rem; padding: 1.25rem 1.4rem; } .blog-h__body > p { margin: 0; }
      .blog-h__foot { display: grid; gap: .35rem; margin-top: .4rem; }
    `,
    motion: RISE('.blog-h'),
  },
  {
    id: 'blog-magazine', name: 'Magazine lead',
    blurb: 'A tall lead story with the headline set over the photograph on a scrim, flanked by two compact cards. Feels like a news front page; the cards stack under the lead on phones.',
    tags: ['magazine', 'overlay', 'lead-story', 'photo'],
    build: () => h('section', {}, h('div.al-container.blog-wrap', {}, head(6),
      h('div.blog-mag', {},
        h('article.al-onphoto.blog-item.blog-lead', {}, photo({ theme: 'architecture', n: 0, cls: 'al-photo--bg', sizes: '(min-width: 56em) 62vw, 100vw' }), h('div.al-scrim', { 'aria-hidden': 'true' }),
          h('div.al-onphoto__body.blog-lead__body', {}, h('span.al-badge.al-badge--solid', {}, CATS[0]), title(0, 'h3.al-h1'), h('p.al-lead', {}, T.p(0)), meta(0))),
        [1, 2].map((i) => card(i, '16 / 9'))))),
    css: `
      padding-block: var(--al-section-y);${BASE}${META}${CARDCSS}
      .blog-mag { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .blog-mag { grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr); } .blog-lead { grid-row: 1 / span 2; } }
      .blog-lead { display: grid; align-items: end; min-height: 24rem; overflow: hidden; border-radius: var(--al-radius); }
      .blog-lead__body { display: grid; justify-items: start; gap: .8rem; padding: clamp(1.25rem, 3vw, 2.25rem); } .blog-lead__body > p { margin: 0; max-width: 34rem; font-size: 1rem; }
      .blog-lead .al-h1 { font-size: clamp(1.6rem, 1.1rem + 2.2vw, 2.75rem); } .blog-lead .blog-meta { color: var(--al-muted); }
    `,
  },
  {
    id: 'blog-filter-chips', name: 'Category filter chips',
    blurb: 'Pill filters (All, Product, Engineering, Company) that hide the cards outside the chosen category, using only radio inputs and :has(). Works with keyboard and without a script.',
    tags: ['filter', 'chips', 'radio', 'css-only'],
    build: (c) => h('section', {}, h('div.al-container.blog-wrap.blog-filter', {},
      FILT.map((_, k) => h(`input.al-sr.blog-r${k + 1}`, { type: 'radio', name: c.id('cat'), id: c.id(`c${k}`), checked: k === 0 })),
      h('header.blog-head', {}, h('div.blog-head__text', {}, h('h2.al-h2', {}, T.sec('blog', 1)), h('p.al-lead', {}, T.secLead('blog', 1))),
        h('div.blog-chips', { role: 'group', 'aria-label': 'Filter posts' }, FILT.map((t, k) => h('label.blog-chip', { for: c.id(`c${k}`) }, t)))),
      h('div.blog-grid', {}, [0, 1, 2, 3, 4, 5].map((i) => card(i, '16 / 10', `blog-p--${KEYS[i % 3]}`))))),
    css: `
      padding-block: var(--al-section-y);${BASE}${META}${CARDCSS}
      .blog-filter { position: relative; }
      .blog-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
      .blog-chip { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1.1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; font-size: .9375rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease, color .15s ease, border-color .15s ease; } .blog-chip:hover { border-color: var(--al-fg); }
      .blog-grid { display: grid; gap: 1.25rem; } @media (min-width: 40em) { .blog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 64em) { .blog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }${FILT_CSS}
    `,
    motion: '.blog-card { animation: pop .35s cubic-bezier(.2, .7, .2, 1) both; }',
  },
];
