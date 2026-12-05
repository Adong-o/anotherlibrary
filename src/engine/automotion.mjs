// The motion every design gets when animation is on, with no work from the layout's author.
// It reads the markup tree and writes CSS only for what is really there: headings and text rise in, repeated items (cards, rows, tiles)
// follow one after another, photos settle in, mock-ups float, glows drift, live dots ping, and cards, buttons, links and photos respond to the pointer.
// A layout's own `motion` string comes after this block and wins wherever it names the same thing. Reduced motion switches all of it off (css.mjs).
// Frames use the individual transform properties (translate, scale) and leave out the final keyframe, so a layout's own transform, opacity
// and filter are never overwritten.
import { walk, isEl } from './tree.mjs';

const E = 'var(--am-ease)';
const FLOAT = /(mock|shot|device|phone|window|visual|float|laptop)/i;
const DRIFT = /(glow|blob|orb|aurora|mesh|backdrop|spotlight|halo|gradient)/i;
const SKIP_TAGS = new Set(['option', 'td', 'th', 'tr', 'tbody', 'thead', 'tfoot', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'g', 'defs', 'stop', 'use', 'text', 'tspan', 'svg', 'br', 'hr', 'label', 'input', 'select', 'textarea', 'dt', 'dd', 'span', 'b', 'i', 'em', 'strong', 'small', 'time', 'kbd', 'code']);
const classList = (n) => String(n.a.class || '').split(/\s+/).filter(Boolean);

const QUIET = /(mock|window|chart|screen|dashboard|kpi|table|code|terminal|sparkline|calendar|keyboard|phone|device)/i;   // the inside of a picture of a product does not need to stagger
const TAG_GROUPS = new Set(['li', 'article', 'figure', 'details', 'blockquote']);

const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** Does the layout's own motion give this group of siblings a delay of its own (animation-delay: calc(var(--k) * 6s), for items that take turns)?
 *  Then the automatic stagger must keep out: its nth-child rules are more specific, so they would win and start every item at once. */
const ownDelay = (own, key) => !!own && new RegExp(`(?:^|[\\s,>+~{};])${esc(key)}(?![\\w-])[^{}]*\\{[^{}]*animation-delay:[^;}]*var\\(--`).test(own);

export function autoMotionCss(tree, own = '') {
  const cls = new Set(), tags = new Set(), found = new Map();
  const visit = (n, depth, quiet) => {
    tags.add(n.t);
    const own = classList(n);
    for (const c of own) cls.add(c);
    const isQuiet = quiet || own.some((c) => QUIET.test(c)) || n.t === 'svg';
    const els = n.c.filter(isEl).filter((k) => !SKIP_TAGS.has(k.t) || TAG_GROUPS.has(k.t));
    if (!isQuiet && els.length >= 3 && n.t !== 'select' && n.t !== 'table') {
      const by = new Map();
      for (const k of els) { const c = classList(k)[0]; const key = c ? `.${c}` : TAG_GROUPS.has(k.t) ? k.t : ''; if (key) by.set(key, (by.get(key) || 0) + 1); }
      for (const [key, count] of by) if (count >= 3 && !found.has(key)) found.set(key, { count, depth });
    }
    for (const k of n.c) if (isEl(k)) visit(k, depth + 1, isQuiet);
  };
  visit(tree, 0, false);
  // at most three groups, the ones nearest the top of the section
  const groups = new Map([...found].sort((x, y) => x[1].depth - y[1].depth || y[1].count - x[1].count).slice(0, 3).map(([k, v]) => [k, v.count]));
  const has = (s) => (s[0] === '.' ? cls.has(s.slice(1)) : tags.has(s));
  const any = (list) => list.filter(has);
  const hit = (re) => [...cls].filter((c) => re.test(c));
  const out = ['--am-ease: cubic-bezier(.22, .8, .24, 1);'];
  const rule = (sels, body) => { if (sels.length) out.push(`${sels.join(', ')} { ${body} }`); };

  // text and calls to action rise in, one after another
  const grouped = new Set(groups.keys());
  const free = (list) => list.filter((s) => !grouped.has(s));
  rule(any(['h1', 'h2', '.al-h1', '.al-h2']), `animation: am-rise .95s ${E} .06s both;`);
  rule(any(['.al-kicker', '.al-eyebrow']), `animation: am-fade .8s ${E} 0s both;`);
  rule(free(any(['.al-badge'])), `animation: am-pop .7s ${E} 0s both;`);
  rule(any(['.al-lead']), `animation: am-rise .95s ${E} .2s both;`);
  rule(free(any(['.al-btn'])), `animation: am-rise .85s ${E} .34s both;`);

  // photos settle in: the picture eases down from a slight zoom inside its frame
  if (has('.al-photo')) rule(['.al-photo img'], `animation: am-zoom 1.4s ${E} .1s both; transition: scale .9s ${E};`);
  if (has('.al-photo')) rule(any(['.al-photo']), 'overflow: hidden;');

  // repeated siblings follow one another
  for (const [sel] of groups) {
    out.push(`${sel} { animation: am-rise .8s ${E} .3s both; }`);
    if (ownDelay(own, sel)) continue;
    for (let i = 1; i <= 6; i++) out.push(`${sel}:nth-child(${i}) { animation-delay: ${(0.2 + i * 0.08).toFixed(2)}s; }`);
    out.push(`${sel}:nth-child(n + 7) { animation-delay: .8s; }`);
  }

  // things that float, drift or ping all the time
  const fl = hit(FLOAT).filter((c) => !/-ico|icon/.test(c)).slice(0, 2);
  if (fl.length) rule(fl.map((c) => `.${c}`), `animation: am-float 7s ease-in-out 1.2s infinite;`);
  const dr = hit(DRIFT).filter((c) => !/^al-(card|btn)/.test(c)).slice(0, 3);
  if (dr.length) rule(dr.map((c) => `.${c}`), `animation: am-drift 16s ease-in-out infinite;`);
  if (has('.al-dot')) rule(['.al-dot'], `animation: am-pulse 2.4s ease-in-out infinite;`);

  // the pointer
  rule(any(['.al-card']), `transition: translate .45s ${E}, box-shadow .45s ${E}, border-color .3s;`);
  rule(any(['.al-card']).map((s) => `${s}:hover`), `translate: 0 -.3rem; box-shadow: var(--al-shadow-lg);`);
  rule(any(['.al-btn']), `transition: translate .3s ${E}, box-shadow .3s ${E}, background-color .2s, color .2s, border-color .2s;`);
  rule(any(['.al-btn']).map((s) => `${s}:hover`), `translate: 0 -2px;`);
  rule(any(['.al-btn']).map((s) => `${s}:active`), `translate: 0 0; scale: .98;`);
  rule(any(['.al-btn--primary']).map((s) => `${s}:hover`), `box-shadow: 0 .6rem 1.5rem -.5rem color-mix(in oklab, var(--al-accent) 55%, transparent);`);
  if (has('.al-btn')) rule(['.al-btn .al-icon:last-child:not(:first-child)'], `transition: translate .3s ${E};`), rule(['.al-btn:hover .al-icon:last-child:not(:first-child)'], 'translate: .2rem 0;');
  if (has('.al-photo')) rule(any(['.al-card']).map((s) => `${s}:hover .al-photo img`), 'scale: 1.06;'), rule(['.al-photo:hover img'], 'scale: 1.05;');
  rule(any(['.al-link']), `background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat; transition: background-size .35s ${E}; text-decoration: none;`);
  rule(any(['.al-link']).map((s) => `${s}:hover`), 'background-size: 100% 1px;');
  return out.join('\n');
}
