// Business kit: galleries and lookbooks made of the industry's own photographs.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { head, HEAD_CSS, stagger, linkBtn, vocab } from './_biz-kit.mjs';

const pic = (i, o = {}) => photo({ theme: 'portrait', n: i, ...o });
const cap = (i) => { const p = D.proj(i); return h('figcaption', {}, h('b', {}, p.title), h('span', {}, p.place)); };
const kindOf = (i) => D.proj(i).kind;

export default {
  'gallery-strip': (F) => ({
    name: 'Film strip you can swipe',
    blurb: 'A numbered strip of tall photographs with captions that scrolls sideways and snaps; each frame lifts and brightens as you reach it.',
    tags: ['gallery', 'strip', 'scroll-snap', 'lookbook', 'motion'], h: 760,
    build: () => h('section', {},
      h('div.al-container', {}, head(vocab(F).work, D.h2(2), D.p(2))),
      h('ul.bz-strip', {}, [0, 1, 2, 3, 4, 5].map((i) => h('li.bz-frame', {},
        pic(i + 2, { cls: 'bz-frame__ph', ratio: '4 / 5', sizes: '(min-width: 64rem) 24vw, 70vw', w: 700 }),
        h('p.bz-frame__cap', {}, h('span', {}, String(i + 1).padStart(2, '0')), h('b', {}, D.proj(i).title), h('em', {}, kindOf(i))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-strip { display: flex; gap: clamp(.75rem, 2vw, 1.25rem); overflow-x: auto; scroll-snap-type: x mandatory; padding-inline: var(--al-gutter); padding-bottom: 1rem; scroll-padding-inline: var(--al-gutter); }
      .bz-frame { flex: 0 0 min(72vw, 19rem); scroll-snap-align: start; display: grid; gap: .75rem; }
      .bz-frame__ph { border-radius: var(--al-radius); transition: translate .35s cubic-bezier(.2, .7, .2, 1); }
      .bz-frame:hover .bz-frame__ph { translate: 0 -.35rem; }
      .bz-frame__cap { display: grid; grid-template-columns: auto 1fr auto; align-items: baseline; gap: .6rem; }
      .bz-frame__cap span { font-size: .75rem; font-weight: 700; color: var(--al-muted); font-variant-numeric: tabular-nums; }
      .bz-frame__cap b { font: 600 1.05rem/1.2 var(--al-font-display); }
      .bz-frame__cap em { font-style: normal; font-size: .8125rem; color: var(--al-accent-ink); font-weight: 700; }
      @media (min-width: 64em) { .bz-frame { flex-basis: 22rem; } }
    `,
    motion: `
      .bz-frame { animation: slide-in-end .8s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-frame', 6, 0.1, 0.05)}
      .bz-frame__ph img { transition: scale .8s cubic-bezier(.2, .7, .2, 1); }
      .bz-frame:hover .bz-frame__ph img { scale: 1.08; }`,
  }),

  'gallery-mosaic': (F) => ({
    name: 'Mosaic with sliding captions',
    blurb: 'Seven photographs in a tight mosaic of big and small tiles; hovering one zooms it and slides its caption up from the bottom.',
    tags: ['gallery', 'mosaic', 'grid', 'captions', 'motion'], h: 860,
    build: () => h('section', {},
      h('div.al-container', {},
        head('Gallery', D.h2(2), D.p(2)),
        h('ul.bz-mosaic', {}, [0, 1, 2, 3, 4, 5, 6].map((i) => h('li.bz-tileg', {}, h('figure.bz-tileg__in', {}, pic(i + 1, { cls: 'bz-tileg__ph', sizes: i === 0 ? '(min-width: 64rem) 50vw, 100vw' : '(min-width: 64rem) 25vw, 50vw', w: i === 0 ? 1100 : 700 }), cap(i % 6))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD_CSS}
      .bz-mosaic { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: clamp(9rem, 38vw, 14rem); grid-auto-flow: dense; gap: clamp(.5rem, 1.5vw, .9rem); }
      .bz-tileg:nth-child(1) { grid-column: span 2; grid-row: span 2; }
      .bz-tileg:nth-child(4) { grid-row: span 2; }
      .bz-tileg__in { position: relative; height: 100%; overflow: hidden; border-radius: var(--al-radius-sm); }
      .bz-tileg__ph { --al-ratio: auto; height: 100%; border-radius: 0; }
      .bz-tileg__ph .al-photo__credit { inset-block: .5rem auto; }
      .bz-tileg__ph img { transition: scale .7s cubic-bezier(.2, .7, .2, 1); }
      .bz-tileg__in:hover .bz-tileg__ph img { scale: 1.08; }
      .bz-tileg__in > figcaption { position: absolute; inset-inline: 0; inset-block-end: 0; display: grid; gap: .1rem; padding: 2rem .9rem .8rem; background: linear-gradient(to top, color-mix(in oklab, var(--al-fg) 78%, transparent), transparent); color: var(--al-bg); translate: 0 100%; transition: translate .35s cubic-bezier(.2, .7, .2, 1); }
      .bz-tileg__in:hover > figcaption, .bz-tileg__in:focus-within > figcaption { translate: 0 0; }
      .bz-tileg__in > figcaption b { font-size: 1rem; }
      .bz-tileg__in > figcaption span { font-size: .8125rem; opacity: .85; }
      @media (hover: none) { .bz-tileg__in > figcaption { translate: 0 0; } }
      @media (min-width: 48em) { .bz-mosaic { grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 13rem; } .bz-tileg:nth-child(6) { grid-column: span 2; } }
    `,
    motion: `
      .bz-tileg { animation: am-pop .7s cubic-bezier(.2, .7, .2, 1) both; }
      ${stagger('.bz-tileg', 7, 0.08, 0.05)}`,
  }),

  'gallery-reel': (F) => ({
    name: 'Two reels in opposite directions',
    blurb: 'Two rows of photographs that drift past in opposite directions and slow to a stop under the pointer; a swipeable pair of rows when still.',
    tags: ['gallery', 'reel', 'marquee', 'photos', 'motion'], h: 620,
    build: () => h('section', {},
      h('div.al-container.bz-reelhead', {}, h('div', {}, h('p.al-kicker', {}, D.kicker), h('h2.al-h2', {}, D.h2(2))), linkBtn(D.cta(1), '#book')),
      [[0, false], [5, true]].map(([from, rev]) => h('div.bz-reel' + (rev ? '.bz-reel--rev' : ''), {}, h('ul.bz-reel__in', {}, [false, true].flatMap((dup) => [0, 1, 2, 3, 4].map((k) => h('li.bz-reel__item', dup ? { 'aria-hidden': 'true' } : {}, pic(from + k + 1, { cls: 'bz-reel__ph', ratio: '4 / 3', sizes: '(min-width: 64rem) 22vw, 60vw', w: 700 })))))))),
    css: `
      padding-block: var(--al-section-y);
      .bz-reelhead { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 1rem; margin-bottom: 1.75rem; }
      .bz-reel { overflow-x: auto; scroll-snap-type: x proximity; padding-inline: var(--al-gutter); margin-bottom: .75rem; }
      .bz-reel__in { display: flex; gap: .75rem; width: max-content; }
      .bz-reel__item { flex: 0 0 min(64vw, 17rem); scroll-snap-align: start; }
      .bz-reel__item[aria-hidden] { display: none; }
      .bz-reel__ph { border-radius: var(--al-radius-sm); }
      @media (min-width: 64em) { .bz-reel__item { flex-basis: 20rem; } }
    `,
    motion: `
      .bz-reel { overflow: hidden; padding-inline: 0; mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent); }
      .bz-reel__in { animation: marquee 60s linear infinite; }
      .bz-reel--rev .bz-reel__in { animation-name: marquee-rev; animation-duration: 70s; }
      .bz-reel__item[aria-hidden] { display: block; }
      .bz-reel:hover .bz-reel__in { animation-play-state: paused; }`,
  }),
};
