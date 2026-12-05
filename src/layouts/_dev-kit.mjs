// Shared by the developer sections (developers.mjs): a small syntax colourer, the dark window chrome and the section heading.
// Windows are always dark (.al-onphoto), in light and dark mode, the way a real terminal is.
import { h } from '../engine/tree.mjs';
import { T } from '../engine/copy.mjs';

const KW = new Set(['import', 'from', 'export', 'default', 'const', 'let', 'await', 'async', 'return', 'function', 'new', 'true', 'false', 'null', 'if', 'else', 'def', 'package', 'func', 'fn', 'use', 'mut', 'with', 'as', 'curl', 'require']);

/** One line -> [[kind, text]]: k keyword or key, s string, c comment, n number, t plain text. */
export function tokens(line) {
  const out = []; let buf = '';
  const flush = () => { if (buf) { out.push(['t', buf]); buf = ''; } };
  const re = /(\/\/.*$|#.*$)|('[^']*'|"[^"]*"|`[^`]*`)(\s*:)?|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*\b)|([\s\S])/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[1]) { flush(); out.push(['c', m[1]]); }
    else if (m[2]) { flush(); out.push([m[3] ? 'k' : 's', m[2]]); if (m[3]) buf += m[3]; }
    else if (m[4]) { flush(); out.push(['n', m[4]]); }
    else if (m[5]) { if (KW.has(m[5])) { flush(); out.push(['k', m[5]]); } else buf += m[5]; }
    else buf += m[6];
  }
  flush(); return out;
}

/** Source text -> one block per line, each numbered by `--i` so a section can reveal them one after another. */
export const code = (src) => src.split('\n').map((l, i) => h('span.dev-ln', { style: `--i:${i}` }, ...tokens(l).map(([k, t]) => (k === 't' ? t : h(`span.dev-${k}`, {}, t))), ...(l ? [] : [' '])));

const TOK = {
  k: '.dev-k { color: var(--al-accent-ink); }',
  s: '.dev-s { color: color-mix(in oklab, var(--al-success) 62%, var(--al-fg)); }',
  c: '.dev-c { color: var(--al-muted); font-style: italic; }',
  n: '.dev-n { color: color-mix(in oklab, var(--al-warning) 62%, var(--al-fg)); }',
};
/** The colour rules for the kinds of token that really occur in these samples (a rule for a class that is never used would be dead CSS). */
export const tokCss = (...srcs) => {
  const used = new Set();
  for (const s of srcs) for (const l of s.split('\n')) for (const [k] of tokens(l)) if (k !== 't') used.add(k);
  return [...used].map((k) => TOK[k]).join(' ');
};

export const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'app';
export const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
export const MONO = 'font: .875rem / 1.7 var(--al-font-mono); tab-size: 2;';

/** The title bar of a window: three dots and a mono title. */
export const bar = (title, ...end) => h('div.dev-bar', {}, h('span.dev-dots', { 'aria-hidden': 'true' }, h('i', {}), h('i', {}), h('i', {})), h('span.dev-title', {}, title), ...end);

export const WIN = `
  .dev-win { min-width: 0; overflow: hidden; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
  .dev-bar { display: flex; align-items: center; gap: .75rem; padding: .7rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); }
  .dev-dots { display: inline-flex; gap: .4rem; flex: none; } .dev-dots i { width: .65rem; height: .65rem; border-radius: 50%; background: var(--al-border-strong); }
  .dev-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--al-muted); font: 600 .8125rem / 1 var(--al-font-mono); }
`;
/** Numbered code lines inside a scrolling <pre>. */
export const PRE = `
  .dev-pre { margin: 0; padding: 1rem 0 1.1rem; overflow-x: auto; color: var(--al-fg); ${MONO} } .dev-pre:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
  .dev-pre code { display: block; width: max-content; min-width: 100%; counter-reset: ln; }
  .dev-ln { position: relative; display: block; min-height: 1.7em; padding-inline: 3.25rem 1.25rem; white-space: pre; }
  .dev-ln::before { counter-increment: ln; content: counter(ln); position: absolute; inset-inline-start: 0; width: 2.25rem; color: var(--al-muted); opacity: .7; text-align: end; user-select: none; }
`;
/** Radio tabs along the top of a window. */
export const TABS = `
  .dev-tabs { display: flex; gap: .25rem; padding: .35rem .5rem 0; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); scrollbar-width: thin; }
  .dev-t { position: relative; flex: none; cursor: pointer; }
  .dev-t > span { display: flex; align-items: center; gap: .45rem; min-height: 2.5rem; padding: 0 .85rem; border-bottom: 2px solid transparent; color: var(--al-muted); font: 600 .8125rem / 1 var(--al-font-mono); transition: color .15s ease, border-color .15s ease; }
  .dev-t:hover > span { color: var(--al-fg); } .dev-t input:checked + span { border-bottom-color: var(--al-accent); color: var(--al-fg); } .dev-t input:focus-visible + span { ${FOCUS} }
`;
/** `&:has(...)` rules that show panel i when tab i is checked. */
export const showPanels = (tab, panel, n) => Array.from({ length: n }, (_, i) => `&:has(${tab}:nth-of-type(${i + 1}) input:checked) ${panel}:nth-of-type(${i + 1}) { display: block; }`).join('\n');

/** Kicker, heading and lead of a section, from the chosen copy. */
export const intro = (kicker, i = 0, kind) => [h('p.al-kicker', {}, kicker), h('h2.al-h2', {}, kind ? T.sec(kind, i) : T.h2(i)), h('p.al-lead', {}, kind ? T.secLead(kind, i) : T.lead(i))];
