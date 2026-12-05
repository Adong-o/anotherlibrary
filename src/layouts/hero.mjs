// Hero sections. Reference file: read this one first when authoring layouts.
// Conventions: local classes are prefixed with the family prefix (hero-*), atoms are al-*,
// colors/radii/shadows/fonts only via tokens, mobile first, container-friendly, no JS.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { mock, avatars, stars, storeButtons, chart, checkList } from '../engine/parts.mjs';

const actions = (a = 0) => h('div.hero-actions', {},
  h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#start' }, T.cta(a), icon('arrow-right')),
  h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#demo' }, T.cta(a + 1)));
const ACTIONS = '.hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; }';
const proof = (text, start = 1) => h('div.hero-proof', {}, avatars(4, start), h('div', {}, stars(5), h('p.al-small.al-muted', {}, text)));
const PROOF = '.hero-proof { display: flex; align-items: center; gap: .9rem; } .hero-proof > div { display: grid; gap: .2rem; min-width: 0; }';
// two columns from 56em: copy and a visual; one column below
const SPLIT = `.hero-grid { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; }
      @media (min-width: 56em) { .hero-grid { grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr); } }
      .hero-copy { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); min-width: 0; }
      .hero-title { max-width: 16ch; } .hero-lead { max-width: 34rem; }`;
const RISE = (sel) => `${sel} { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } ${sel}:nth-child(2) { animation-delay: .08s; } ${sel}:nth-child(3) { animation-delay: .16s; } ${sel}:nth-child(4) { animation-delay: .24s; } ${sel}:nth-child(5) { animation-delay: .32s; }`;

const TABS = [['Overview', 'dashboard'], ['Reports', 'chart'], ['Projects', 'board']];
const TABS_CSS = TABS.map((_, i) => { const n = i + 1; return `
      .hero-tabs__box:has(.hero-r${n}:checked) .hero-pane--${n} { display: block; }
      .hero-tabs__box:has(.hero-r${n}:checked) .hero-tab:nth-child(${n}) { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      .hero-tabs__box:has(.hero-r${n}:focus-visible) .hero-tab:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');

export default [
  {
    id: 'hero-centered',
    name: 'Centered with product preview',
    blurb: 'A centered hero with a large headline, two actions and a product preview that rises below the fold.',
    tags: ['centered', 'badge', 'product', 'cta'],
    build: () => h('section', {},
      h('div.al-backdrop', { 'aria-hidden': 'true' }),
      h('div.al-container.hero-inner', {},
        h('a.al-badge.al-badge--accent', { href: '#whats-new' }, h('span.al-dot'), 'New: workflow automations', icon('arrow-right', { size: 14 })),
        h('h1.al-h1.hero-title', {}, T.h1(0)),
        h('p.al-lead.hero-lead', {}, T.lead(0)),
        h('div.hero-actions', {},
          h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#start' }, T.cta(0), icon('arrow-right')),
          h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '#demo' }, icon('circle-play'), 'Watch demo')),
        h('p.al-small.al-muted', {}, 'No credit card required. Cancel anytime.'),
        h('div.hero-media', {}, mock('dashboard', { title: 'app.example.com/overview' })))),
    css: `
      padding-block: clamp(3rem, 8vw, 6.5rem) 0;
      overflow: clip;
      .hero-inner { display: grid; justify-items: center; gap: clamp(1.1rem, 2.4vw, 1.6rem); text-align: center; }
      .hero-title { max-width: 18ch; }
      .hero-lead { max-width: 40rem; }
      .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
      .hero-media { width: min(100%, 62rem); margin-top: clamp(1.25rem, 4vw, 3.25rem); max-height: clamp(15rem, 40vw, 27rem); overflow: hidden;
        -webkit-mask-image: linear-gradient(#000 60%, transparent); mask-image: linear-gradient(#000 60%, transparent); }
      .hero-media .al-mock { border-bottom: 0; border-radius: var(--al-radius) var(--al-radius) 0 0; }
    `,
  },
  {
    id: 'hero-split-photo', name: 'Split with photo and stat card',
    blurb: 'Pitch, two actions and a rating line on the left, a tall photograph on the right with a floating stat card overlapping its corner. Stacks with the copy first on phones.',
    tags: ['split', 'photo', 'stat-card', 'social-proof'],
    build: () => h('section', {}, h('div.al-container.hero-grid', {},
      h('div.hero-copy', {},
        h('a.al-badge.al-badge--accent', { href: '#news' }, h('span.al-dot'), 'Now open to everyone'),
        h('h1.al-h1.hero-title', {}, T.h1(1)),
        h('p.al-lead.hero-lead', {}, T.lead(1)),
        actions(0), proof('Trusted by 2,300 teams')),
      h('div.hero-visual', {},
        photo({ theme: 'workspace', n: 2, ratio: '5 / 6', sizes: '(min-width: 56em) 45vw, 100vw', eager: true }),
        h('div.al-card.hero-float', {}, h('b', {}, '+38%'), h('span.al-small.al-muted', {}, 'faster delivery in 90 days'))))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT} ${ACTIONS} ${PROOF}
      .hero-visual { position: relative; min-width: 0; }
      .hero-visual .al-photo { width: 100%; max-height: 36rem; }
      .hero-float { position: absolute; inset-block-end: clamp(.75rem, 4vw, 2rem); inset-inline-start: -.5rem; display: grid; gap: .15rem; padding: .9rem 1.15rem; box-shadow: var(--al-shadow-lg); }
      @media (min-width: 56em) { .hero-float { inset-inline-start: -1.75rem; } }
      .hero-float b { font-size: clamp(1.6rem, 4vw, 2.25rem); line-height: 1; letter-spacing: -.03em; }
    `,
    motion: '.hero-float { animation: float 6s ease-in-out infinite; }',
  },
  {
    id: 'hero-photo-full', name: 'Full-bleed photo',
    blurb: 'A full-bleed photograph under a dark side scrim, a left-aligned headline with two actions, and a slim row of three facts along the bottom edge.',
    tags: ['photo', 'full-bleed', 'scrim', 'facts'],
    build: () => h('section', {},
      h('div.al-onphoto.hero-bleed', {},
        photo({ theme: 'architecture', n: 3, cls: 'al-photo--bg', sizes: '100vw', w: 1800, eager: true }),
        h('div.al-scrim.al-scrim--side', { 'aria-hidden': 'true' }),
        h('div.al-container.al-onphoto__body.hero-bleed__inner', {},
          h('p.al-kicker', {}, 'Design and build studio'),
          h('h1.al-h1.hero-title', {}, T.h1(2)),
          h('p.al-lead.hero-lead', {}, T.lead(2)),
          actions(0),
          h('ul.hero-facts', {}, [['map-pin', 'Offices in six cities'], ['users', '120 people'], ['award', 'Building since 2012']].map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), t)))))),
    css: `
      padding: 0;
      .hero-bleed { display: grid; align-items: end; min-height: clamp(32rem, 86vh, 48rem); padding-block: clamp(5rem, 12vw, 8rem) clamp(1.75rem, 4vw, 3rem); }
      .hero-bleed__inner { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); }
      .hero-title { max-width: 15ch; } .hero-lead { max-width: 36rem; }
      ${ACTIONS}
      .hero-facts { display: flex; flex-wrap: wrap; gap: .75rem 2.25rem; width: 100%; margin: clamp(1rem, 4vw, 2.5rem) 0 0; padding: 1.1rem 0 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); }
      .hero-facts li { display: inline-flex; align-items: center; gap: .55rem; font-size: .9375rem; font-weight: 600; }
    `,
    motion: RISE('.hero-bleed__inner > *'),
  },
  {
    id: 'hero-editorial-type', name: 'Editorial type',
    blurb: 'An oversized headline set across the full width in the style display font, with a thin meta row of intro, a short link list and one action under a strong rule. No imagery.',
    tags: ['typographic', 'editorial', 'no-image', 'minimal'],
    build: () => h('section', {}, h('div.al-container.hero-ed', {},
      h('p.al-kicker', {}, 'Independent studio, since 2014'),
      h('h1.al-h1.hero-ed__title', {}, T.h1(3)),
      h('div.hero-ed__meta', {},
        h('p.al-lead', {}, T.lead(3)),
        h('ul.hero-ed__links', {}, ['Selected work', 'Services', 'Journal'].map((t, i) => h('li', {}, h('a.al-link--plain', { href: `#section-${i + 1}` }, t, icon('arrow-up-right', { size: 18 }))))),
        h('a.al-btn.al-btn--primary.al-btn--lg', { href: '#start' }, T.cta(0), icon('arrow-right'))))),
    css: `
      padding-block: clamp(2.5rem, 8vw, 6.5rem) clamp(2rem, 5vw, 4rem);
      .hero-ed { display: grid; gap: clamp(1.25rem, 3.5vw, 2.5rem); }
      .hero-ed__title { max-width: none; font-size: clamp(2.6rem, 11vw, 9rem); line-height: .94; letter-spacing: -.045em; text-wrap: balance; overflow-wrap: break-word; }
      .hero-ed__meta { display: grid; gap: 1.5rem; align-items: start; padding-top: clamp(1.25rem, 3vw, 2rem); border-top: var(--al-border-w) solid var(--al-fg); }
      @media (min-width: 52em) { .hero-ed__meta { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr) auto; gap: 3rem; align-items: end; } }
      .hero-ed__meta .al-lead { margin: 0; max-width: 32rem; }
      .hero-ed__links { display: grid; margin: 0; padding: 0; list-style: none; }
      .hero-ed__links li + li { border-top: var(--al-hair) solid var(--al-border); }
      .hero-ed__links a { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 2.75rem; font-weight: 600; text-decoration: none; }
      .hero-ed__links a:hover { color: var(--al-accent); }
    `,
  },
  {
    id: 'hero-search', name: 'Search-led',
    blurb: 'A centered question headline over one large search bar with a category select and button, popular-search chips and a three-figure trust line. Built for directories and marketplaces.',
    tags: ['search', 'marketplace', 'chips', 'form'],
    build: (c) => h('section', {},
      h('div.al-backdrop', { 'aria-hidden': 'true' }),
      h('div.al-container.al-container--narrow.hero-find', {},
        h('h1.al-h1.hero-title', {}, T.h1(4)),
        h('p.al-lead.hero-lead', {}, T.lead(4)),
        h('form.hero-search', { action: '/search', method: 'get', role: 'search' },
          h('label.al-sr', { for: c.id('q') }, 'Search'),
          h('div.hero-search__field', {}, icon('search', { size: 20 }), h('input.hero-search__input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search by name, skill or place', autocomplete: 'off' })),
          h('label.al-sr', { for: c.id('cat') }, 'Category'),
          h('select.al-select', { id: c.id('cat'), name: 'category' }, ['All categories', 'Design', 'Development', 'Marketing'].map((o) => h('option', {}, o))),
          h('button.al-btn.al-btn--primary.al-btn--lg', { type: 'submit' }, 'Search')),
        h('p.hero-chips', {}, h('span.al-small.al-muted', {}, 'Popular:'), ['Brand identity', 'Web design', 'Copywriting', 'Illustration'].map((t) => h('a.al-badge', { href: `#${t.toLowerCase().replace(' ', '-')}` }, t))),
        h('dl.hero-nums', {}, [['12k+', 'Verified experts'], ['4.9', 'Average rating'], ['48 h', 'Typical response']].map(([v, l]) => h('div', {}, h('dt', {}, v), h('dd', {}, l)))))),
    css: `
      padding-block: var(--al-section-y);
      overflow: clip;
      .hero-find { display: grid; justify-items: center; gap: clamp(1rem, 2.5vw, 1.5rem); text-align: center; }
      .hero-title { max-width: 18ch; } .hero-lead { max-width: 36rem; }
      .hero-search { display: grid; gap: .5rem; width: 100%; padding: .5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow); text-align: start; }
      @media (min-width: 48em) { .hero-search { grid-template-columns: minmax(0, 1fr) 11rem auto; align-items: center; } }
      .hero-search__field { display: flex; align-items: center; gap: .6rem; min-height: 2.75rem; padding-inline: .75rem; color: var(--al-muted); border-radius: var(--al-radius-sm); }
      .hero-search__field:focus-within { color: var(--al-fg); box-shadow: 0 0 0 3px var(--al-accent-soft); }
      .hero-search__input { flex: 1; min-width: 0; min-height: 2.75rem; padding: 0; border: 0; background: transparent; color: var(--al-fg); font: inherit; outline: none; }
      .hero-search__input::placeholder { color: var(--al-muted); }
      .hero-search .al-btn { justify-content: center; }
      .hero-chips { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: .5rem; margin: 0; }
      .hero-nums { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; width: 100%; margin: clamp(.75rem, 3vw, 2rem) 0 0; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
      .hero-nums dt { font-size: clamp(1.25rem, 4vw, 1.75rem); font-weight: 700; letter-spacing: -.02em; }
      .hero-nums dd { margin: 0; font-size: .8125rem; color: var(--al-muted); }
    `,
  },
  {
    id: 'hero-waitlist-card', name: 'Pitch with signup card',
    blurb: 'The pitch and a rating line on the left; on the right a card with a short signup form, a perks list and a privacy note, so the page converts without scrolling.',
    tags: ['form', 'signup', 'card', 'waitlist'],
    build: (c) => h('section', {}, h('div.al-container.hero-grid', {},
      h('div.hero-copy', {},
        h('p.al-kicker', {}, 'Early access'),
        h('h1.al-h1.hero-title', {}, T.h1(5)),
        h('p.al-lead.hero-lead', {}, T.lead(5)),
        proof('2,900 people are already on the list', 3)),
      h('form.al-card.hero-form', { action: '/waitlist', method: 'post' },
        h('h2.al-h4', {}, 'Get early access'),
        h('div.al-field', {}, h('label.al-label', { for: c.id('name') }, 'Full name'), h('input.al-input', { id: c.id('name'), type: 'text', name: 'name', autocomplete: 'name', placeholder: 'Jordan Lee' })),
        h('div.al-field', {}, h('label.al-label', { for: c.id('email') }, 'Work email'), h('input.al-input', { id: c.id('email'), type: 'email', name: 'email', autocomplete: 'email', placeholder: 'jordan@company.com' })),
        h('button.al-btn.al-btn--primary.al-btn--lg.al-btn--block', { type: 'submit' }, 'Join the waitlist'),
        checkList(['Free during the beta', 'Invites go out every week', 'No spam, leave anytime'])))),
    css: `
      padding-block: var(--al-section-y);
      ${SPLIT} ${PROOF}
      .hero-form { display: grid; gap: 1rem; min-width: 0; padding: clamp(1.25rem, 4vw, 2rem); box-shadow: var(--al-shadow-lg); }
      .hero-form .al-h4 { margin: 0; }
    `,
  },
  {
    id: 'hero-product-tabs', name: 'Product tour with tabs',
    blurb: 'Headline and actions above a tabbed product tour: three pill tabs switch between a dashboard, a report and a board screen, cropped at the fold. Tabs work without JavaScript.',
    tags: ['product', 'tabs', 'screens', 'css-only'],
    build: (c) => h('section', {}, h('div.al-container.hero-tabs', {},
      h('div.hero-tabs__head', {},
        h('h1.al-h1.hero-title', {}, T.h1(0)),
        h('div.hero-tabs__side', {}, h('p.al-lead', {}, T.lead(2)), actions(0))),
      h('div.hero-tabs__box', {},
        TABS.map((_, i) => h(`input.al-sr.hero-r${i + 1}`, { type: 'radio', name: c.id('tour'), id: c.id(`tab${i}`), checked: i === 0 })),
        h('div.hero-tabs__bar', {}, TABS.map(([t], i) => h('label.hero-tab', { for: c.id(`tab${i}`) }, t))),
        TABS.map(([t, kind], i) => h('div', { class: `hero-pane hero-pane--${i + 1}` }, mock(kind, { title: `app.example.com/${t.toLowerCase()}`, seed: i + 1 })))))),
    css: `
      padding-block: clamp(2.5rem, 7vw, 5.5rem) 0;
      overflow: clip;
      .hero-tabs { display: grid; gap: clamp(1.5rem, 4vw, 3rem); }
      .hero-tabs__head { display: grid; gap: 1.25rem; align-items: end; }
      @media (min-width: 56em) { .hero-tabs__head { grid-template-columns: minmax(0, 1.2fr) minmax(0, .8fr); gap: 3rem; } }
      .hero-title { max-width: 16ch; }
      .hero-tabs__side { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; }
      .hero-tabs__side .al-lead { margin: 0; }
      ${ACTIONS}
      .hero-tabs__box { display: grid; gap: 1rem; min-width: 0; }
      .hero-tabs__bar { display: inline-flex; flex-wrap: wrap; gap: .25rem; justify-self: start; max-width: 100%; padding: .25rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-btn); background: var(--al-surface-2); }
      .hero-tab { display: inline-flex; align-items: center; min-height: 2.75rem; padding-inline: 1rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font-size: .9375rem; font-weight: 600; cursor: pointer; }
      .hero-pane { display: none; max-height: clamp(15rem, 44vw, 28rem); overflow: hidden; -webkit-mask-image: linear-gradient(#000 70%, transparent); mask-image: linear-gradient(#000 70%, transparent); }
      .hero-pane .al-mock { border-bottom: 0; border-radius: var(--al-radius) var(--al-radius) 0 0; }${TABS_CSS}
    `,
  },
  {
    id: 'hero-app-phone', name: 'App with phone',
    blurb: 'An app pitch with download buttons and a rating line beside a phone screen on a tinted panel, with two floating notes about growth and activity. For mobile app websites.',
    tags: ['app', 'phone', 'download', 'mobile'],
    build: () => h('section', {}, h('div.al-container.hero-grid', {},
      h('div.hero-copy', {},
        h('span.al-badge.al-badge--accent', {}, icon('smartphone', { size: 14 }), 'Free on iOS and Android'),
        h('h1.al-h1.hero-title', {}, T.h1(2)),
        h('p.al-lead.hero-lead', {}, T.lead(1)),
        h('div.hero-actions', {}, storeButtons({ lg: true })),
        h('div.hero-rating', {}, stars(5), h('span.al-small', {}, h('b', {}, '4.8'), ' from 120,000 ratings'))),
      h('div.hero-phone', {},
        h('div.hero-phone__frame', {}, mock('phone', { bare: true })),
        h('div.al-card.hero-note.hero-note--a', {}, icon('trending-up', { size: 18 }), h('span.al-small', {}, h('b', {}, '12.4k'), ' new members today')),
        h('div.al-card.hero-note.hero-note--b', {}, icon('bell-ring', { size: 18 }), h('span.al-small', {}, 'Goal reached: ', h('b', {}, '7 day streak')))))),
    css: `
      padding-block: var(--al-section-y);
      overflow: clip;
      ${SPLIT} ${ACTIONS}
      .hero-rating { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
      .hero-phone { position: relative; display: grid; justify-items: center; min-width: 0; padding: clamp(1.5rem, 5vw, 2.75rem) 1rem 0; overflow: hidden; border-radius: var(--al-radius); background: var(--al-accent-soft); }
      .hero-phone__frame { width: min(15rem, 64%); max-height: 25rem; overflow: hidden; }
      .hero-note { position: absolute; display: inline-flex; align-items: center; gap: .6rem; max-width: 62%; padding: .6rem .85rem; box-shadow: var(--al-shadow); }
      .hero-note svg { flex: none; color: var(--al-accent); }
      .hero-note--a { inset: 14% auto auto .75rem; } .hero-note--b { inset: auto .75rem 14% auto; }
    `,
    motion: '.hero-note--a { animation: float 6s ease-in-out infinite; } .hero-note--b { animation: float 7s ease-in-out -2s infinite; }',
  },
  {
    id: 'hero-video', name: 'Video poster',
    blurb: 'A centered pitch over a wide 16:9 photo poster with a large play button and a duration chip: the product film is the hero. Link the button to your player.',
    tags: ['video', 'poster', 'play-button', 'centered'],
    build: () => h('section', {}, h('div.al-container.hero-vid', {},
      h('h1.al-h1.hero-title', {}, T.h1(4)),
      h('p.al-lead.hero-lead', {}, T.lead(3)),
      actions(0),
      h('div.hero-poster', {},
        photo({ theme: 'workspace', n: 6, ratio: '16 / 9', sizes: '(min-width: 64rem) 960px, 100vw', w: 1600, eager: true }),
        h('a.hero-play', { href: '#play', 'aria-label': 'Play the product film' }, icon('play', { size: 28 })),
        h('span.hero-poster__cap', {}, icon('clock', { size: 14 }), '2:14', h('span', {}, 'See how teams ship faster'))))),
    css: `
      padding-block: var(--al-section-y);
      .hero-vid { display: grid; justify-items: center; gap: clamp(1rem, 2.5vw, 1.5rem); text-align: center; }
      .hero-title { max-width: 18ch; } .hero-lead { max-width: 38rem; }
      ${ACTIONS}
      .hero-actions { justify-content: center; }
      .hero-poster { position: relative; width: min(100%, 60rem); margin-top: clamp(.75rem, 3vw, 2rem); }
      .hero-poster .al-photo { width: 100%; }
      .hero-play { position: absolute; inset: 50% auto auto 50%; z-index: 4; display: grid; place-items: center; width: clamp(3.5rem, 10vw, 5rem); aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); box-shadow: var(--al-shadow-lg); transition: scale .2s ease; }
      .hero-play:hover { scale: 1.06; } .hero-play:focus-visible { outline: 3px solid var(--al-ring); outline-offset: 4px; }
      .hero-play svg { margin-inline-start: 3px; }
      .hero-poster__cap { position: absolute; inset: .75rem auto auto .75rem; z-index: 4; display: inline-flex; align-items: center; gap: .5rem; max-width: calc(100% - 1.5rem); padding: .35rem .8rem; border-radius: 999px; background: color-mix(in oklab, var(--al-fg) 78%, transparent); color: var(--al-bg); font-size: .8125rem; font-weight: 600; font-variant-numeric: tabular-nums; }
      .hero-poster__cap span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    `,
    motion: '.hero-play::before { content: ""; position: absolute; inset: 0; z-index: -1; border-radius: 50%; background: var(--al-accent); animation: ping 2.4s cubic-bezier(0, 0, .2, 1) infinite; }',
  },
  {
    id: 'hero-bento', name: 'Headline with bento tiles',
    blurb: 'Pitch and actions beside a two-column bento of mixed tiles: a tall photo, a big number, a mini chart, a people count and a portrait. Shows proof at a glance.',
    tags: ['bento', 'tiles', 'photo', 'stats'],
    build: () => h('section', {}, h('div.al-container.hero-bento', {},
      h('div.hero-bento__copy', {}, h('h1.al-h1.hero-title', {}, T.h1(1)), h('p.al-lead.hero-lead', {}, T.lead(4)), actions(0)),
      h('div.hero-tiles', {},
        h('div.hero-tile.hero-tile--photo', {}, photo({ theme: 'office', n: 4, cls: 'al-photo--fill', sizes: '(min-width: 60em) 24vw, 46vw' })),
        h('div.al-card.hero-tile', {}, h('span.al-small.al-muted', {}, 'Faster than manual'), h('b.hero-big', {}, '3.2x')),
        h('div.al-card.hero-tile.hero-tile--chart', {}, h('span.al-small.al-muted', {}, 'Weekly active'), chart(3)),
        h('div.al-card.hero-tile', {}, avatars(4, 3), h('span.al-small.al-muted', {}, '2,300 teams')),
        h('div.hero-tile', {}, photo({ theme: 'portrait', n: 5, cls: 'al-photo--fill', sizes: '(min-width: 60em) 24vw, 46vw' }))))),
    css: `
      padding-block: var(--al-section-y);
      .hero-bento { display: grid; gap: clamp(1.5rem, 4vw, 3rem); align-items: center; }
      @media (min-width: 60em) { .hero-bento { grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr); } }
      .hero-bento__copy { display: grid; justify-items: start; gap: clamp(1rem, 2vw, 1.4rem); min-width: 0; }
      .hero-title { max-width: 16ch; } .hero-lead { max-width: 32rem; }
      ${ACTIONS}
      .hero-tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(8rem, auto); gap: clamp(.5rem, 1.6vw, .9rem); min-width: 0; }
      .hero-tile { min-width: 0; min-height: 0; overflow: hidden; border-radius: var(--al-radius); }
      .hero-tile--photo { grid-row: span 2; }
      .hero-tile .al-photo { height: 100%; }
      .hero-tile.al-card { display: grid; align-content: space-between; gap: .5rem; padding: clamp(.75rem, 2.5vw, 1.25rem); }
      .hero-big { font-size: clamp(2rem, 7vw, 3rem); line-height: 1; letter-spacing: -.03em; }
      .hero-tile--chart svg { width: 100%; height: auto; max-height: 4.5rem; }
    `,
    motion: RISE('.hero-tile'),
  },
  {
    id: 'hero-collage', name: 'Photo collage',
    blurb: 'Pitch and actions beside three overlapping photographs placed on a twelve-column grid, each with a thick frame in the page color. A warm, human opening for studios and shops.',
    tags: ['collage', 'photos', 'overlap', 'studio'],
    build: () => h('section', {}, h('div.al-container.hero-grid', {},
      h('div.hero-copy', {},
        h('p.al-kicker', {}, 'Studio and shop, since 2014'),
        h('h1.al-h1.hero-title', {}, T.h1(3)),
        h('p.al-lead.hero-lead', {}, T.lead(5)),
        actions(0)),
      h('div.hero-collage', {},
        photo({ theme: 'interior', n: 1, cls: 'hero-collage__a', sizes: '(min-width: 56em) 28vw, 60vw', eager: true }),
        photo({ theme: 'portrait', n: 6, cls: 'hero-collage__b', sizes: '(min-width: 56em) 28vw, 60vw' }),
        photo({ theme: 'workspace', n: 3, cls: 'hero-collage__c', sizes: '(min-width: 56em) 24vw, 50vw' })))),
    css: `
      padding-block: var(--al-section-y);
      overflow: clip;
      ${SPLIT} ${ACTIONS}
      .hero-collage { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); grid-template-rows: repeat(12, minmax(0, 1fr)); aspect-ratio: 1; min-width: 0; }
      .hero-collage .al-photo { height: 100%; min-height: 0; aspect-ratio: auto; border: .3rem solid var(--al-bg); box-shadow: var(--al-shadow); }
      .hero-collage__a { grid-area: 1 / 1 / 8 / 8; }
      .hero-collage__b { grid-area: 3 / 6 / 10 / 13; z-index: 1; }
      .hero-collage__c { grid-area: 8 / 2 / 13 / 8; z-index: 2; }
    `,
    motion: RISE('.hero-collage > *'),
  },
  {
    id: 'hero-developer', name: 'Developer with code window',
    blurb: 'A version badge, headline and an install command box beside a code window. For libraries, APIs and developer tools; the command and code are plain selectable text.',
    tags: ['developer', 'code', 'install', 'api'],
    build: () => h('section', {},
      h('div.al-backdrop', { 'aria-hidden': 'true' }),
      h('div.al-container.hero-grid', {},
        h('div.hero-copy', {},
          h('a.al-badge.al-badge--accent', { href: '#changelog' }, 'v2.0 is out', icon('arrow-right', { size: 14 })),
          h('h1.al-h1.hero-title', {}, T.h1(3)),
          h('p.al-lead.hero-lead', {}, T.lead(3)),
          h('div.hero-install', {}, h('code', {}, '$ npm install @acme/ui'), icon('copy', { size: 16 })),
          actions(0)),
        h('div.hero-code', {}, mock('code', { title: 'app/page.tsx' })))),
    css: `
      padding-block: var(--al-section-y);
      overflow: clip;
      ${SPLIT} ${ACTIONS}
      .hero-install { display: flex; align-items: center; justify-content: space-between; gap: 1rem; width: min(100%, 26rem); padding: .7rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface-2); font-family: var(--al-font-mono); font-size: .9375rem; }
      .hero-install code { min-width: 0; overflow-x: auto; white-space: nowrap; }
      .hero-install svg { flex: none; color: var(--al-muted); }
      .hero-code { min-width: 0; }
    `,
  },
];
