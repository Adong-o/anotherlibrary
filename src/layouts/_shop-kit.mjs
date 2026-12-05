// Shared parts for the shop designs (src/layouts/shop*.mjs): one small catalogue with prices, ratings and pictures, swatches, headings.
// Every shop family shares the "shop" class prefix, so these helpers can be used by all of them.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { photo } from '../engine/photos.mjs';
import { stars } from '../engine/parts.mjs';
import { stagger } from './_biz-kit.mjs';

export { stagger, stars, icon };
export const EASE = 'cubic-bezier(.2, .7, .2, 1)';

/** The catalogue. Each product has its own picture (theme and number), so a grid never shows the same photograph twice. */
export const PRODUCTS = [
  { name: 'Linen overshirt', cat: 'Clothing', price: 88, was: 0, rate: 4.8, n: 212, theme: 'fashion', p: 0, badge: 'New', note: 'Washed linen, cut loose and easy.' },
  { name: 'Stoneware mug set', cat: 'Home', price: 40, was: 0, rate: 4.9, n: 388, theme: 'pottery', p: 0, badge: '', note: 'Four mugs, glazed by hand.' },
  { name: 'Daily face oil', cat: 'Beauty', price: 38, was: 0, rate: 4.9, n: 902, theme: 'beauty', p: 0, badge: 'Bestseller', note: 'Light, fast absorbing, unscented.' },
  { name: 'Everyday tote', cat: 'Clothing', price: 64, was: 80, rate: 4.7, n: 141, theme: 'fashion', p: 3, badge: 'Sale', note: 'Heavy canvas with a zipped pocket.' },
  { name: 'Brass desk lamp', cat: 'Home', price: 120, was: 0, rate: 4.6, n: 87, theme: 'interior', p: 1, badge: '', note: 'Solid brass with a warm dimmable bulb.' },
  { name: 'Canvas sneakers', cat: 'Clothing', price: 72, was: 90, rate: 4.6, n: 320, theme: 'fashion', p: 6, badge: 'Sale', note: 'A clean, flat sole that goes with everything.' },
  { name: 'Ceramic planter', cat: 'Home', price: 34, was: 0, rate: 4.8, n: 97, theme: 'pottery', p: 4, badge: 'New', note: 'Drainage hole and a matching saucer.' },
  { name: 'Hand cream trio', cat: 'Beauty', price: 29, was: 36, rate: 4.8, n: 245, theme: 'beauty', p: 4, badge: 'Sale', note: 'Three small tubes for the bag, desk and car.' },
  { name: 'Wool throw', cat: 'Home', price: 100, was: 0, rate: 4.7, n: 178, theme: 'interior', p: 5, badge: '', note: 'Soft, dense and woven in small batches.' },
  { name: 'Clay face mask', cat: 'Beauty', price: 32, was: 0, rate: 4.5, n: 118, theme: 'beauty', p: 7, badge: '', note: 'A weekly reset for tired skin.' },
  { name: 'Wireless speaker', cat: 'Tech', price: 149, was: 0, rate: 4.5, n: 233, theme: 'gadgets', p: 0, badge: '', note: 'Twelve hours of room-filling sound.' },
  { name: 'Silver hoops', cat: 'Clothing', price: 58, was: 0, rate: 4.8, n: 64, theme: 'jewelry', p: 0, badge: 'Low stock', note: 'Recycled silver, light enough to forget.' },
];
export const prod = (i) => PRODUCTS[((i % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length];
export const money = (n) => `$${n}`;
/** How much of the old price a sale takes off, as a whole number. */
export const off = (i) => { const p = prod(i); return p.was ? Math.round((1 - p.price / p.was) * 100) : 0; };
/** A product picture. `o` takes the photo() options (ratio, cls, sizes, w). */
export const pic = (i, o = {}) => photo({ theme: prod(i).theme, n: prod(i).p, alt: prod(i).name, w: 900, ...o });
/** A picture whose credit label is visually hidden: for small thumbnails, where the same photograph is credited in full on the large view. */
export const bare = (fig) => { for (const k of fig.c || []) if (k && k.t === 'figcaption') k.a = { ...k.a, class: `${k.a.class || ''} al-photo__credit--hide`.trim() }; return fig; };
/** Stars and the number of reviews. */
export const rating = (i, cls = 'shop-rate') => { const p = prod(i); return h(`span.${cls}`, {}, stars(Math.round(p.rate)), h('span', {}, `${p.rate} (${p.n})`)); };
/** The price, with the old price struck through when the product is on sale. */
export const price = (i, cls = 'shop-price') => { const p = prod(i); return h(`span.${cls}`, {}, h('b', {}, money(p.price)), p.was ? h('s', {}, money(p.was)) : null); };
/** Colour dots made from the page's own colours, so they follow the colourway. */
export const dots = (n = 3, cls = 'shop-sw') => h(`span.${cls}`, { 'aria-hidden': 'true' }, Array.from({ length: n }, (_, k) => h('i', { style: `--s: ${k}` })));
export const DOTS_CSS = (sel = '.shop-sw') => `
  ${sel} { display: inline-flex; gap: .3rem; }
  ${sel} i { width: .8rem; aspect-ratio: 1; border-radius: 50%; border: var(--al-hair) solid var(--al-border-strong); background: var(--al-fg); }
  ${sel} i:nth-child(2) { background: var(--al-accent); }
  ${sel} i:nth-child(3) { background: color-mix(in oklab, var(--al-accent) 30%, var(--al-surface-2)); }
  ${sel} i:nth-child(4) { background: var(--al-surface-2); }`;

/** Section heading used by the shop designs. */
export const head = (kicker, title, lead, o = {}) => h('header', { class: ['shop-head', o.center && 'shop-head--center'] },
  kicker ? h('p.al-kicker', {}, kicker) : null,
  h('h2.al-h2', {}, title),
  lead ? h('p.al-lead', {}, lead) : null);
export const HEAD_CSS = `
  .shop-head { display: grid; gap: .8rem; max-width: 42rem; margin-bottom: clamp(1.75rem, 4.5vw, 3rem); }`;
export const HEAD_CENTER_CSS = `
  .shop-head--center { justify-items: center; margin-inline: auto; text-align: center; }`;

/** What a shop promises, in a line each. */
export const PROMISES = [['truck', 'Free shipping over $60'], ['rotate-ccw', '30 day returns'], ['shield-check', 'Made to last'], ['gift', 'Gift wrapping on request'], ['leaf', 'Packed without plastic']];
