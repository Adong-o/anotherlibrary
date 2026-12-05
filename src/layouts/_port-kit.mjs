// Shared parts for the portfolio designs (src/layouts/portfolio.mjs and _port-more.mjs): who the site is about, project photographs, headings.
import { h } from '../engine/tree.mjs';
import { T, D } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';
import { brandName, stagger } from './_biz-kit.mjs';

export { stagger };

/** The person the site is about, read when a design is built: full name, first and last name, initials. */
export const me = () => {
  const w = String(brandName()).trim().split(/\s+/).filter(Boolean);
  return { full: w.join(' ') || 'Your name', first: w[0] || 'Your', last: w.slice(1).join(' '), initials: (w.map((x) => x[0]).join('').slice(0, 2) || 'YN').toUpperCase() };
};

/** The links of a personal site, in page order. */
export const NAV = [['Work', '#work'], ['About', '#about'], ['Process', '#process'], ['Contact', '#contact']];

const SHOTS = ['product', 'architecture', 'interior', 'gadgets', 'fashion', 'workspace'];
/** A project photograph. Each project draws from a different kind of picture, so a list never looks like six copies of one shot. */
export const shot = (i, o = {}) => photo({ theme: SHOTS[i % SHOTS.length], n: i, ...o });
/** A portrait of the person. */
export const face = (i = 0, o = {}) => photo({ theme: 'portrait', n: i, ...o });

export const mail = (subject) => `mailto:${T.email}?subject=${encodeURIComponent(subject)}`;
export const year = (i) => String(2026 - (i % 4));

/** Section heading used by the portfolio sections. */
export const head = (kicker, title, lead, o = {}) => h('header', { class: ['port-head', o.center && 'port-head--center'] },
  kicker ? h('p.al-kicker', {}, kicker) : null,
  h('h2.al-h2', {}, title),
  lead ? h('p.al-lead', {}, lead) : null);
export const HEAD_CSS = `
  .port-head { display: grid; gap: .85rem; max-width: 44rem; margin-bottom: clamp(2rem, 5vw, 3.5rem); }`;
export const HEAD_CENTER_CSS = `
  .port-head--center { justify-items: center; margin-inline: auto; text-align: center; }`;

/** The letters of a word, each in its own span so they can rise one at a time (the word keeps its meaning through the parent's aria-label). */
export const letters = (text, cls) => [...String(text)].map((ch, i) => h(`span.${cls}`, { style: `--i: ${i}` }, ch === ' ' ? ' ' : ch));

/** The first letters of a phrase on a circle, for turning badges. */
export const ringText = (text, n = 36) => String(text).toUpperCase().repeat(3).slice(0, n);
export const ringNodes = (text) => [...text].map((ch, i) => h('span', { style: `--i: ${i}` }, ch));
export const RING_CSS = (sel, size) => `
  ${sel} { position: relative; display: grid; place-items: center; width: ${size}; aspect-ratio: 1; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); }
  ${sel}-ring { position: absolute; inset: 0; font: 700 .6875rem/1 var(--al-font-body); letter-spacing: 0; }
  ${sel}-ring span { position: absolute; inset: .5rem; text-align: center; transform: rotate(calc(var(--i) * 360deg / var(--n))); }`;

// Approximate advance widths of capital letters in a heavy sans, in em. They only choose a font size: the browser then stretches or squeezes the
// glyphs to the exact width (SVG textLength), so a name fills its line in any font on any device, with no script.
const CAP = { A: .74, B: .72, C: .72, D: .76, E: .64, F: .6, G: .78, H: .76, I: .32, J: .5, K: .72, L: .58, M: .94, N: .78, O: .8, P: .68, Q: .8, R: .72, S: .66, T: .64, U: .76, V: .72, W: 1.04, X: .7, Y: .68, Z: .66, ' ': .3, '’': .26, '.': .3, ',': .3, '-': .4 };
export const capEm = (text) => [...String(text).toUpperCase()].reduce((a, ch) => a + (CAP[ch] ?? .74), 0);

/** Giant text that fills its width: one SVG per line (each clips its own line), every <text> stretched to its width with textLength.
 *  Lines alternate between the left and the right edge, so a short line sits against the side. `outline` lists the lines drawn as outlines. */
export const fitLines = (lines, { cls, max = 330, outline = [] } = {}) => {
  const ems = lines.map(capEm);
  const F = Math.min(max, Math.round(960 / Math.max(...ems)));
  const H = Math.round(F * 0.74 + 10), base = Math.round(F * 0.74 + 5);
  return lines.map((line, k) => {
    const end = k % 2 === 1;
    return h('svg', { class: [cls, outline.includes(k) && `${cls}--out`], viewBox: `0 0 1000 ${H}`, 'aria-hidden': 'true', style: `--fs: ${F}px; --k: ${k}` },
      h('text', { x: end ? '994' : '6', y: String(base), 'text-anchor': end ? 'end' : 'start', textLength: String(Math.min(988, Math.round(ems[k] * F))), lengthAdjust: 'spacingAndGlyphs' }, line.toUpperCase()));
  });
};
/** CSS for fitLines(...) with class `sel` (without the dot). */
export const FIT_CSS = (sel, stroke = 3) => `
  .${sel} { display: block; width: 100%; height: auto; overflow: hidden; }
  .${sel} text { fill: var(--al-fg); font-family: var(--al-font-display); font-weight: 800; font-size: var(--fs); transition: fill .3s ease, stroke .3s ease; }
  .${sel}--out text { fill: var(--al-bg); stroke: var(--al-fg); stroke-width: ${stroke * 2}; stroke-linejoin: round; paint-order: stroke fill; }
  .${sel}:not(.${sel}--out):hover text { fill: var(--al-accent); }
  .${sel}--out:hover text { fill: var(--al-accent); stroke: var(--al-accent); }`;
export const FIT_MOTION = (sel) => `
  .${sel} text { animation: pf-line 1.1s cubic-bezier(.2, .7, .2, 1) both; animation-delay: calc(var(--k) * .22s); }
  @keyframes pf-line { from { translate: 0 var(--fs); } }`;
