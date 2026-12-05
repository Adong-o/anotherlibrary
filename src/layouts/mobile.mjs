// Mobile app screens inside a phone frame. Build them from the mobile kit in engine/parts.mjs
// (device, appbar, tabbar, cell, chip) and the usual atoms. Reference file for the mobile family.
import { h } from '../engine/tree.mjs';
import { T } from '../engine/copy.mjs';
import { device, appbar, appbarButton, tabbar, cell, chip, avatar } from '../engine/parts.mjs';

export default [
  {
    id: 'mobile-home-feed',
    name: 'Home feed with tab bar',
    blurb: 'A phone home screen with a large title, filter chips, a featured card, a list of recent items and a bottom tab bar.',
    tags: ['feed', 'tabs', 'chips', 'social', 'list'],
    build: () => h('section', {},
      device([
        appbar('Good morning', { large: true, right: appbarButton('bell', 'Notifications') }),
        h('div.al-chips', {}, chip('For you', true), chip('Following'), chip('Nearby'), chip('Saved')),
        h('div.mob-scroll', {},
          h('article.al-card.al-card--accent.mob-feature', {},
            h('span.al-badge.al-badge--solid', {}, 'Featured'),
            h('h3.al-h4', {}, T.h3(2)),
            h('p.al-small', {}, T.p(3)),
            h('a.al-btn.al-btn--inverse.al-btn--sm', { href: '#open' }, 'Open')),
          h('ul.al-list.mob-list', {}, [0, 1, 2, 3].map((i) => h('li', {}, cell({ lead: avatar(i), title: T.person(i).name, sub: T.h3(i), end: ['2m', '14m', '1h', '3h'][i], href: '#post-' + i }))))),
        tabbar([['house', 'Home'], ['compass', 'Explore'], ['plus', 'Create'], ['heart', 'Saved'], ['user', 'Profile']], 0),
      ], { label: 'Home feed screen' })),
    css: `
      display: grid; place-items: center;
      padding: clamp(1rem, 4vw, 2.5rem);
      background: var(--al-surface-2);
      .mob-scroll { display: flex; flex: 1; flex-direction: column; gap: .9rem; min-height: 0; padding: .5rem 1rem 1rem; overflow: hidden; }
      .mob-feature { display: flex; flex-direction: column; align-items: flex-start; gap: .6rem; padding: 1.1rem; }
      .mob-list { border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); background: var(--al-surface); overflow: hidden; }
    `,
    motion: `
      .mob-feature { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; }
      .mob-list li { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; }
      .mob-list li:nth-child(1) { animation-delay: .12s; }
      .mob-list li:nth-child(2) { animation-delay: .2s; }
      .mob-list li:nth-child(3) { animation-delay: .28s; }
      .mob-list li:nth-child(4) { animation-delay: .36s; }
    `,
  },
];
