// Cards: product, profile, article, media row, photo overlay, event, listing, recipe, course, team member, feature link.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { avatar, avatars, stars } from '../engine/parts.mjs';

// One stretched link per card: the title link covers the card, real buttons sit above it.
const LINK = '.card-title a::after { content: ""; position: absolute; inset: 0; z-index: 1; } .card-title a:focus-visible { outline: none; } &:has(.card-title a:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 3px; }';
const BODY = '.card-body { display: grid; justify-items: start; gap: .7rem; padding: 1.25rem 1.4rem 1.4rem; min-width: 0; } .card-body > * { margin: 0; }';
const HEART = `
  .card-heart { position: absolute; inset: .75rem .75rem auto auto; z-index: 3; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 50%; background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); cursor: pointer; }
  .card-heart:has(input:checked) { color: var(--al-danger); } .card-heart:has(input:checked) .al-icon { fill: currentColor; } .card-heart:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`;
const heart = (c, label) => h('label.card-heart', {}, h('input.al-sr', { type: 'checkbox', name: c.id('save'), 'aria-label': label }), icon('heart'));
const TAG = '.card-tag { position: absolute; inset: .75rem auto auto .75rem; z-index: 2; }';
const FOOT = '.card-foot { display: flex; align-items: center; justify-content: space-between; gap: .75rem 1rem; width: 100%; margin-top: .4rem; } .card-foot .al-btn { position: relative; z-index: 2; }';
const FACTS = '.card-facts { display: grid; gap: .45rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; } .card-facts li { display: flex; align-items: center; gap: .6rem; } .card-facts .al-icon { flex: none; color: var(--al-accent-ink); }';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';

export default [
  {
    id: 'cards-product', name: 'Product card with wishlist',
    blurb: 'A product card with a tall photograph, a New badge, a heart that fills when saved, brand, name, star rating and a price beside a compact Add button. The whole card links to the product page.',
    tags: ['product', 'shop', 'wishlist', 'photo'],
    build: (c) => h('article.al-card.al-card--interactive', {},
      h('div.card-media', {}, photo({ theme: 'product', n: 2, ratio: '4 / 5', cls: 'al-photo--flat', sizes: '(min-width: 40em) 22rem, 100vw' }), h('span.al-badge.al-badge--solid.card-tag', {}, 'New'), heart(c, 'Save to wishlist')),
      h('div.card-body', {}, h('p.al-small.al-muted', {}, 'Studio Hale'), h('h3.al-h4.card-title', {}, h('a', { href: '#linen-overshirt' }, 'Linen overshirt')),
        h('div.card-rate', {}, stars(5), h('span.al-small.al-muted', {}, '4.9 (212)')),
        h('div.card-foot', {}, h('b.card-price', {}, '$84'), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, icon('shopping-bag', { size: 16 }), 'Add')))),
    css: `
      position: relative; width: min(100%, 22rem); padding: 0; overflow: hidden;
      .card-media { position: relative; } ${TAG} ${HEART}
      ${BODY} .card-rate { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem .5rem; }
      ${FOOT} .card-price { font: var(--al-h-weight) 1.625rem / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-profile-cover', name: 'Profile card with cover photo',
    blurb: 'A profile card with a wide cover photograph, an avatar that overlaps its edge, name and role, a short bio, three counters and a Follow button next to a message button.',
    tags: ['profile', 'cover', 'stats', 'social'],
    build: () => h('article.al-card', {},
      photo({ theme: 'nature', n: 4, ratio: '3 / 1', cls: 'al-photo--flat', sizes: '(min-width: 40em) 24rem, 100vw' }),
      h('div.card-person', {}, h('span.card-avatar', {}, avatar(3, 'xl')),
        h('div.card-id', {}, h('h3.al-h4', {}, 'Amina Yusuf'), h('p.al-small.al-muted', {}, 'Product designer in Nairobi')), h('p.al-muted', {}, T.p(2)),
        h('dl.card-stats', {}, [['Posts', '248'], ['Followers', '12.4k'], ['Following', '312']].map(([l, v]) => h('div', {}, h('dd', {}, v), h('dt', {}, l)))),
        h('div.card-actions', {}, h('button.al-btn.al-btn--primary', { type: 'button' }, icon('user-plus', { size: 18 }), 'Follow'), h('button.al-btn.al-btn--secondary.al-btn--icon', { type: 'button', 'aria-label': 'Send a message' }, icon('message-circle'))))),
    css: `
      width: min(100%, 24rem); padding: 0; overflow: hidden;
      .card-person { display: grid; justify-items: start; gap: .75rem; padding: 0 1.4rem 1.4rem; min-width: 0; } .card-person > p, .card-id h3, .card-id p { margin: 0; }
      .card-avatar { margin-top: -2.75rem; padding: .25rem; border-radius: 50%; background: var(--al-surface); line-height: 0; }
      .card-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; margin: .25rem 0; padding-block: .85rem; border-block: var(--al-hair) solid var(--al-border); text-align: center; }
      .card-stats dd { order: -1; margin: 0; font: var(--al-h-weight) 1.25rem / 1.2 var(--al-font-display); } .card-stats dt { color: var(--al-muted); font-size: .75rem; letter-spacing: .02em; } .card-stats > div { display: grid; }
      .card-actions { display: flex; gap: .5rem; width: 100%; } .card-actions .al-btn:first-child { flex: 1; }
    `,
    motion: RISE,
  },
  {
    id: 'cards-article-vertical', name: 'Article card',
    blurb: 'A blog article card: a 16:9 photograph, a topic badge, a headline that carries the link, two lines of excerpt and a byline with avatar, date and reading time.',
    tags: ['article', 'blog', 'byline', 'photo'],
    build: () => h('article.al-card.al-card--interactive', {},
      photo({ theme: 'workspace', n: 3, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '(min-width: 40em) 26rem, 100vw' }),
      h('div.card-body', {}, h('span.al-badge.al-badge--accent', {}, 'Design systems'), h('h3.al-h3.card-title', {}, h('a', { href: '#article' }, T.h3(4))), h('p.al-muted', {}, T.p(3)),
        h('footer.card-by', {}, avatar(1), h('span.card-by__text', {}, h('b', {}, 'Amina Yusuf'), h('span.al-small.al-muted', {}, 'Mar 12 · 6 min read'))))),
    css: `
      position: relative; width: min(100%, 26rem); padding: 0; overflow: hidden;
      ${BODY} .card-by { display: flex; align-items: center; gap: .75rem; margin-top: .4rem; } .card-by__text { display: grid; min-width: 0; }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-media-row', name: 'Media row card',
    blurb: 'A horizontal card with a square photograph on the left and a kicker, title, excerpt and read-more link on the right. It stacks the photograph on top below 36em and keeps one tap target.',
    tags: ['horizontal', 'media-object', 'article', 'photo'],
    build: () => h('article.al-card.al-card--interactive', {},
      photo({ theme: 'cafe', n: 2, ratio: '4 / 3', cls: 'al-photo--flat al-photo--fill', sizes: '(min-width: 36em) 14rem, 100vw' }),
      h('div.card-body', {}, h('p.al-small.al-muted', {}, 'Guide · 8 min read'), h('h3.al-h4.card-title', {}, h('a', { href: '#guide' }, T.h3(2))), h('p.al-muted', {}, T.p(1)), h('span.al-link', {}, 'Read more', icon('arrow-right', { size: 16 })))),
    css: `
      position: relative; display: grid; grid-template-columns: minmax(0, 1fr); width: min(100%, 40rem); padding: 0; overflow: hidden;
      @media (min-width: 36em) { grid-template-columns: 14rem minmax(0, 1fr); }
      ${BODY} .card-body { align-content: center; }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-photo-overlay', name: 'Photo overlay card',
    blurb: 'A full-bleed photograph card: a Featured badge and bookmark at the top, title, place and price at the bottom on a dark scrim, and an arrow button. Text stays readable on any picture.',
    tags: ['overlay', 'photo', 'scrim', 'destination'],
    build: (c) => h('article.al-onphoto', {},
      photo({ theme: 'travel', n: 2, cls: 'al-photo--bg', sizes: '(min-width: 40em) 24rem, 100vw', w: 900 }), h('div.al-scrim', { 'aria-hidden': 'true' }),
      h('div.card-top', {}, h('span.al-badge.al-badge--solid', {}, 'Featured'), h('label.card-mark', {}, h('input.al-sr', { type: 'checkbox', name: c.id('mark'), 'aria-label': 'Bookmark' }), icon('bookmark'))),
      h('div.al-onphoto__body.card-over', {}, h('div.card-over__text', {}, h('h3.al-h3.card-title', {}, h('a', { href: '#trip' }, 'Lamu old town in three days')), h('p.card-place', {}, icon('map-pin', { size: 16 }), 'Lamu, Kenya · from $420')),
        h('span.al-btn.al-btn--inverse.al-btn--icon.card-go', { 'aria-hidden': 'true' }, icon('arrow-up-right')))),
    css: `
      position: relative; display: grid; align-content: end; width: min(100%, 24rem); min-height: 28rem; border-radius: var(--al-radius);
      .card-top { position: absolute; inset: 1rem 1rem auto; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
      .card-mark { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 50%; background: var(--al-surface-2); cursor: pointer; } .card-mark:has(input:checked) .al-icon { fill: currentColor; } .card-mark:has(input:focus-visible) { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .card-over { display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; padding: 1.5rem 1.4rem; } .card-over__text { display: grid; gap: .5rem; min-width: 0; } .card-over__text > * { margin: 0; }
      .card-place { display: flex; align-items: center; gap: .4rem; color: var(--al-muted); font-size: .9375rem; } .card-go { flex: none; }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-event', name: 'Event card',
    blurb: 'An event card with a 16:9 photograph and a date tile, a title, date, venue and ticket price rows with icons, a row of faces with the number going and an RSVP button.',
    tags: ['event', 'date', 'rsvp', 'attendees'],
    build: () => h('article.al-card.al-card--interactive', {},
      h('div.card-media', {}, photo({ theme: 'music', n: 3, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '(min-width: 40em) 24rem, 100vw' }), h('div.card-date', { 'aria-hidden': 'true' }, h('b', {}, '14'), h('span', {}, 'Dec'))),
      h('div.card-body', {}, h('h3.al-h4.card-title', {}, h('a', { href: '#event' }, 'Rooftop sessions: winter edition')),
        h('ul.card-facts', {}, [['calendar', 'Saturday, 14 December, 18:00'], ['map-pin', 'Westlands Terrace, Nairobi'], ['ticket', 'Tickets from $18']].map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), h('span', {}, t)))),
        h('div.card-foot', {}, h('span.card-going', {}, avatars(3, 2), h('span.al-small.al-muted', {}, '126 going')), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'RSVP')))),
    css: `
      position: relative; width: min(100%, 24rem); padding: 0; overflow: hidden;
      .card-media { position: relative; } .card-date { position: absolute; inset: auto auto -1.1rem 1.4rem; z-index: 2; display: grid; place-items: center; width: 3.5rem; padding: .4rem 0; border-radius: var(--al-radius-sm); background: var(--al-surface); box-shadow: var(--al-shadow); line-height: 1.1; }
      .card-date b { font: var(--al-h-weight) 1.35rem / 1 var(--al-font-display); } .card-date span { color: var(--al-accent-ink); font-size: .75rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
      ${BODY} .card-body { padding-top: 1.9rem; } ${FACTS} ${FOOT} .card-going { display: flex; align-items: center; gap: .6rem; min-width: 0; }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-listing', name: 'Property listing card',
    blurb: 'A real estate card: exterior photograph with an Open house badge, price in display type, address, beds, baths and area with icons, and a small agent row at the foot.',
    tags: ['real-estate', 'listing', 'price', 'agent'],
    build: () => h('article.al-card.al-card--interactive', {},
      h('div.card-media', {}, photo({ theme: 'house', n: 1, ratio: '4 / 3', cls: 'al-photo--flat', sizes: '(min-width: 40em) 24rem, 100vw' }), h('span.al-badge.al-badge--solid.card-tag', {}, 'Open house Sat')),
      h('div.card-body', {}, h('p.card-price', {}, '$485,000'), h('h3.al-h4.card-title', {}, h('a', { href: '#listing' }, '14 Orchard Lane, Karen')),
        h('ul.card-specs', {}, [['bed-double', '4 beds'], ['bath', '3 baths'], ['ruler', '2,140 sq ft']].map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), h('span', {}, t)))),
        h('footer.card-agent', {}, avatar(4), h('span.al-small.al-muted', {}, 'Listed by ', h('b', {}, 'Joy Wanjiru'))))),
    css: `
      position: relative; width: min(100%, 24rem); padding: 0; overflow: hidden;
      .card-media { position: relative; } ${TAG} ${BODY}
      .card-price { font: var(--al-h-weight) 1.75rem / 1 var(--al-font-display); letter-spacing: var(--al-h-track); }
      .card-specs { display: flex; flex-wrap: wrap; gap: .5rem 1.1rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .9375rem; } .card-specs li { display: flex; align-items: center; gap: .45rem; }
      .card-agent { display: flex; align-items: center; gap: .6rem; width: 100%; margin-top: .3rem; padding-top: .9rem; border-top: var(--al-hair) solid var(--al-border); }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-recipe', name: 'Recipe card',
    blurb: 'A recipe card with a square food photograph, a save heart, title, star rating and three small facts for time, difficulty and calories, ending in a View recipe link.',
    tags: ['recipe', 'food', 'rating', 'save'],
    build: (c) => h('article.al-card.al-card--interactive', {},
      h('div.card-media', {}, photo({ theme: 'food', n: 2, ratio: '1 / 1', cls: 'al-photo--flat', sizes: '(min-width: 40em) 22rem, 100vw' }), heart(c, 'Save recipe')),
      h('div.card-body', {}, h('div.card-rate', {}, stars(4), h('span.al-small.al-muted', {}, '4.7 · 318 reviews')), h('h3.al-h4.card-title', {}, h('a', { href: '#recipe' }, 'Coconut fish curry with lime rice')),
        h('ul.card-chips', {}, [['clock', '35 min'], ['gauge', 'Easy'], ['flame', '520 kcal']].map(([ic, t]) => h('li', {}, icon(ic, { size: 16 }), t))), h('span.al-link', {}, 'View recipe', icon('arrow-right', { size: 16 })))),
    css: `
      position: relative; width: min(100%, 22rem); padding: 0; overflow: hidden;
      .card-media { position: relative; } ${HEART} ${BODY} .card-rate { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem .5rem; }
      .card-chips { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; padding: 0; list-style: none; } .card-chips li { display: inline-flex; align-items: center; gap: .35rem; padding: .25rem .7rem; border: var(--al-hair) solid var(--al-border); border-radius: 999px; color: var(--al-muted); font-size: .8125rem; }
      ${LINK}
    `,
    motion: RISE,
  },
  {
    id: 'cards-course', name: 'Course card with progress',
    blurb: 'A course card with a thumbnail photograph and level badge, title, instructor, lesson count and hours, a labelled progress bar and a Continue button for returning learners.',
    tags: ['course', 'learning', 'progress', 'instructor'],
    build: () => h('article.al-card.al-card--interactive', {},
      h('div.card-media', {}, photo({ theme: 'school', n: 1, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '(min-width: 40em) 24rem, 100vw' }), h('span.al-badge.al-badge--solid.card-tag', {}, 'Intermediate')),
      h('div.card-body', {}, h('h3.al-h4.card-title', {}, h('a', { href: '#course' }, 'Responsive layouts with modern CSS')),
        h('div.card-by', {}, avatar(2), h('span.al-small.al-muted', {}, 'with Daniel Otieno')),
        h('ul.card-chips', {}, [['book-open', '24 lessons'], ['clock', '6 h 20 min']].map(([ic, t]) => h('li', {}, icon(ic, { size: 16 }), t))),
        h('div.card-meter', {}, h('div.card-meter__row', {}, h('span.al-small', {}, '42% complete'), h('span.al-small.al-muted', {}, '10 of 24')), h('div.card-bar', { role: 'progressbar', 'aria-valuenow': '42', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Course progress' }, h('span'))),
        h('button.al-btn.al-btn--primary.al-btn--block.card-go', { type: 'button' }, icon('play', { size: 18 }), 'Continue'))),
    css: `
      position: relative; width: min(100%, 24rem); padding: 0; overflow: hidden;
      .card-media { position: relative; } ${TAG} ${BODY} .card-by { display: flex; align-items: center; gap: .6rem; }
      .card-chips { display: flex; flex-wrap: wrap; gap: .4rem .9rem; margin: 0; padding: 0; list-style: none; color: var(--al-muted); font-size: .875rem; } .card-chips li { display: inline-flex; align-items: center; gap: .4rem; }
      .card-meter { display: grid; gap: .4rem; width: 100%; } .card-meter__row { display: flex; justify-content: space-between; gap: 1rem; }
      .card-bar { height: .5rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .card-bar > span { display: block; width: 42%; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .card-go { position: relative; z-index: 2; margin-top: .3rem; }
      ${LINK}
    `,
    motion: `${RISE} .card-bar > span { transform-origin: left; animation: grow-x 1.1s cubic-bezier(.2, .7, .2, 1) .2s both; }`,
  },
  {
    id: 'cards-team-member', name: 'Team member card',
    blurb: 'A team card with a tall portrait photograph, name and role below, a one-line bio and three round contact buttons for email, website and phone. Compact enough for a four-up grid.',
    tags: ['team', 'portrait', 'contact', 'person'],
    build: () => h('article.al-card', {},
      photo({ theme: 'portrait', n: 3, ratio: '3 / 4', cls: 'al-photo--flat', sizes: '(min-width: 40em) 20rem, 100vw' }),
      h('div.card-body', {}, h('div.card-id', {}, h('h3.al-h4', {}, T.person(2).name), h('p.al-small.al-muted', {}, T.person(2).role)), h('p.al-muted', {}, 'Leads our research practice and writes the field notes every team reads on Mondays.'),
        h('div.card-links', {}, [['mail', 'Email'], ['globe', 'Website'], ['phone', 'Call']].map(([ic, l]) => h('a.al-btn.al-btn--secondary.al-btn--icon', { href: `#${l.toLowerCase()}`, 'aria-label': `${l} ${T.person(2).name}` }, icon(ic, { size: 18 })))))),
    css: `
      width: min(100%, 20rem); padding: 0; overflow: hidden;
      ${BODY} .card-id { display: grid; gap: .15rem; } .card-id > * { margin: 0; } .card-links { display: flex; gap: .5rem; margin-top: .3rem; }
    `,
    motion: RISE,
  },
  {
    id: 'cards-feature-link', name: 'Feature card with icon',
    blurb: 'A plain feature card with an icon tile, a title, two lines of text and a learn-more arrow. The whole card is one link that lifts on hover and shows a focus ring for keyboards.',
    tags: ['feature', 'icon', 'link', 'interactive'],
    build: () => h('article.al-card.al-card--interactive', {},
      h('span.al-ico.al-ico--solid', {}, icon('layers')), h('h3.al-h4.card-title', {}, h('a', { href: '#feature' }, T.feat(1).title)), h('p.al-muted', {}, T.feat(1).body), h('span.al-link', {}, 'Learn more', icon('arrow-right', { size: 16 }))),
    css: `
      position: relative; display: grid; justify-items: start; gap: .8rem; width: min(100%, 22rem); padding: clamp(1.4rem, 4vw, 1.75rem);
      & > * { margin: 0; }
      ${LINK}
    `,
    motion: RISE,
  },
];
