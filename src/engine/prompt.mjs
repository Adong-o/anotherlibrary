// Prompts: a Markdown prompt that makes an AI rebuild a component (or a whole site). Generated from the component, never hand written.
//   promptFor(b, { target: 'react', level: 'exact' | 'short', motion: false }) -> string
//   promptForSite(builds, { name, target, level, motion, mode }) -> string
// 'short' is the specification (intent, tokens, structure, responsive rules, interaction, accessibility, checklist).
// 'exact' adds the reference implementation, which is the source of truth, so the result can match.
import { emit, TARGETS, MOTION_NOTE } from './emit.mjs';
import { TOKEN_GROUPS, DERIVED, googleFontsUrl } from './tokens.mjs';

const STACK = {
  html: 'Plain HTML5 and CSS (modern nested CSS, custom properties). No framework, no build step, no UI library. Small vanilla JS only where the interaction section asks for it.',
  react: 'React 18 function component in <Name>.jsx that imports its own <id>.css. Use className, no UI library, no CSS-in-JS, no state unless a listed interaction needs it.',
  nextjs: 'Next.js App Router. The component is a server component in components/ (no "use client" unless you add state) and imports its own CSS file; app/page.js renders it. No UI library.',
  svelte: 'Svelte 5 single-file component: markup on top and a scoped <style> block at the bottom. No UI library.',
  php: 'PHP 8 partial (pure markup) in partials/<id>.php, included from index.php, with the stylesheet linked from the page head. No framework.',
  rust: 'Leptos 0.7 (client side rendering) component written with the view! macro. The CSS goes in a separate stylesheet (or an embedded const) that the page loads.',
  wc: 'A native Web Component: a custom element with Shadow DOM, a <template> holding a <style> block (use :host for the root) and the markup. No library.',
  reactnative: 'React Native (Expo) screen using StyleSheet. Translate the web reference below: tokens become one theme object, div becomes View, p and h1 become Text, buttons become Pressable, scrolling regions become ScrollView or FlatList.',
  flutter: 'Flutter (Material 3) screen. Translate the web reference below: tokens become a ThemeData and ColorScheme, rows and columns become Row and Column, scrolling regions become ListView, buttons become FilledButton and OutlinedButton.',
};
const NATIVE = new Set(['reactnative', 'flutter']);
const kebab = (k) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
const textOf = (n) => n.c.filter((k) => typeof k === 'string').join(' ').replace(/\s+/g, ' ').trim();
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

function line(n) {
  const cls = (n.a.class || '').split(/\s+/).filter(Boolean).map((c) => c.replace(/^al-/, '')).slice(0, 3).join('.');
  const bits = [n.t + (cls ? '.' + cls : '')];
  for (const k of ['role', 'aria-label', 'type', 'name', 'placeholder', 'data-theme-toggle', 'data-auth', 'popover', 'open', 'href']) {
    if (n.a[k] === undefined) continue;
    bits.push(n.a[k] === true ? k : `${k}=${k === 'href' ? n.a[k] : '"' + clip(n.a[k], 40) + '"'}`);
  }
  const t = textOf(n);
  if (t) bits.push(`"${clip(t, 56)}"`);
  return bits.join(' ');
}
function outline(n, d = 0, out = []) {
  if (typeof n === 'string' || out.length > 150) return out;
  if (n.t === 'svg') { out.push('  '.repeat(d) + '- svg (icon or illustration)'); return out; }
  out.push('  '.repeat(d) + '- ' + line(n));
  if (d >= 8) return out;
  const kids = n.c.filter((k) => typeof k !== 'string'), sig = (x) => x.t + '|' + (x.a.class || '');
  for (let i = 0; i < kids.length;) {
    let j = i + 1;
    while (j < kids.length && sig(kids[j]) === sig(kids[i])) j++;
    outline(kids[i], d + 1, out);
    if (j - i > 1) out.push('  '.repeat(d + 1) + `- ...${j - i - 1} more of the same, each with its own text`);
    i = j;
  }
  return out;
}

function blocks(css, at) {
  const out = []; let i = 0;
  while ((i = css.indexOf(at, i)) !== -1) {
    const open = css.indexOf('{', i); if (open < 0) break;
    let depth = 1, j = open + 1;
    while (j < css.length && depth) { const ch = css[j++]; if (ch === '{') depth++; else if (ch === '}') depth--; }
    out.push({ cond: css.slice(i + at.length, open).trim(), body: css.slice(open + 1, j - 1).replace(/\s+/g, ' ').trim() });
    i = j;
  }
  return out;
}
const tags = (tree) => { const s = new Set(); (function w(n) { if (typeof n === 'string') return; s.add(n.t); n.c.forEach(w); })(tree); return s; };
const has = (tree, fn) => { let f = false; (function w(n) { if (typeof n === 'string' || f) return; if (fn(n)) f = true; n.c.forEach(w); })(tree); return f; };

export function promptFor(b, { target = 'html', level = 'exact', motion = false, heading = 1 } = {}) {
  if (b.styleDef && b.styleDef.slop) throw new Error('Slop is view-only: it has no prompt.');
  const t = TARGETS.find((x) => x.id === target), native = NATIVE.has(target), tname = t ? t.name : target === 'reactnative' ? 'React Native' : target === 'flutter' ? 'Flutter' : target;
  const l = b.layout, tok = b.tokens, H = (n) => '#'.repeat(Math.min(6, heading - 1 + n));
  const out = [`${H(1)} Build the "${l.name}" component (${b.family.name})`, '', l.blurb, '',
    'This prompt was generated by anotherlibrary from the component\'s own source. Follow it closely' + (level === 'exact' ? '; the reference implementation at the end is the source of truth, so match it.' : '.'), ''];

  out.push(`${H(2)} Stack`, STACK[target] || STACK.html, '', `Target: ${tname}. Responsive from 320px up, accessible, no external libraries.${native ? ' This is a phone screen.' : ''}`, '');

  out.push(`${H(2)} Design tokens`, `Style "${b.styleDef.name}", ${b.mode} mode.${b.altTokens ? ` A ${b.altTokens._mode} palette is also defined and switches with the data-theme attribute on <html>.` : ''} Use only these values; every color in the component comes from this table.`, '', '| Token | CSS variable | Value |', '| --- | --- | --- |');
  for (const [, keys] of TOKEN_GROUPS) for (const k of keys) if (tok[k] !== undefined && tok[k] !== '') out.push(`| ${k} | --al-${kebab(k)} | ${String(tok[k]).replace(/\|/g, '\\|')} |`);
  out.push('', 'Derived colors (define them as custom properties on the component root):', ...Object.entries(DERIVED).map(([k, v]) => `- --al-${kebab(k)}: ${v}`));
  const fn = tok._fontNames;
  out.push('', `Fonts: headings "${fn.display}", body "${fn.body}", code "${fn.mono}". Load them from ${googleFontsUrl(b.fonts)}`, '');

  out.push(`${H(2)} Structure`, 'Elements in document order (indent = nesting; class names have the al- prefix removed):', '', ...outline(b.tree), '');

  const mq = [...blocks(b.css, '@media'), ...blocks(b.css, '@container')];
  out.push(`${H(2)} Responsive behavior`, 'Mobile first. Nothing may scroll sideways at 320px; touch targets are at least 44px; text never overflows its box; images and media scale down.');
  if (mq.length) out.push('Changes at larger sizes (declarations are relative to the parent rule):', ...mq.slice(0, 12).map((m) => `- ${m.cond}: ${clip(m.body, 280)}`));
  else out.push('The layout uses fluid sizing (grid auto-fit, clamp, flexible gaps) and needs no breakpoints.');
  out.push('');

  const ix = [];
  if (tags(b.tree).has('details')) ix.push('Native <details>/<summary> disclosure: no JavaScript. Keep the open and closed states.');
  if (has(b.tree, (n) => n.a.popover !== undefined)) ix.push('Uses the Popover API ([popover] and popovertarget). Keep light dismiss and Escape.');
  if (tags(b.tree).has('dialog')) ix.push('Uses a native <dialog>: focus moves into it, Escape closes it.');
  if (has(b.tree, (n) => n.a['data-theme-toggle'])) ix.push('A button with data-theme-toggle switches light and dark by setting data-theme on <html> and remembering the choice in localStorage.');
  if (has(b.tree, (n) => n.t === 'form' && n.a['data-auth'])) ix.push('The form has data-auth and posts to /api/auth/* through a small client script. Without JavaScript it must still be a valid form.');
  if (/:hover/.test(b.css)) ix.push('Hover states raise or tint controls; every hover style has a matching :focus-visible style.');
  out.push(`${H(2)} Interaction and motion`, ...(ix.length ? ix.map((x) => '- ' + x) : ['- Static content; links and buttons only.']));
  if (motion && b.hasMotion) {
    const kf = [...b.motionCss.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
    out.push(`- Animated copy: ${kf.length ? 'keyframes ' + kf.join(', ') : 'CSS animations'}. All motion sits in one block at the end of the stylesheet, and everything stops under prefers-reduced-motion.`);
  } else if (b.hasMotion) out.push('- This component also has an animated version; this prompt describes the static one.');
  out.push('');

  out.push(`${H(2)} Accessibility`, '- Use the landmark and heading elements shown in the structure; one h1 at most per page.', '- Every control has a visible label or aria-label; every focusable element shows a clear focus ring.',
    '- Text contrast is at least 4.5:1 and UI contrast at least 3:1 in every mode.', '- Decorative icons are aria-hidden; meaningful images have alt text.', '');

  out.push(`${H(2)} Acceptance checklist`, '- [ ] The structure matches the outline, with the same tags, order and text roles.', '- [ ] Only the listed tokens are used for color, type, radius, shadow and spacing.',
    '- [ ] No horizontal scroll at 320, 390, 768, 1024 and 1280px.', `- [ ] Fonts load as listed and fall back to system fonts.`, '- [ ] Keyboard: tab order follows the visual order and focus is always visible.');
  if (b.altTokens) out.push(`- [ ] Light and dark both work and follow the ${b.altTokens._mode} palette from the data-theme attribute.`);
  if (motion && b.hasMotion) out.push('- [ ] Removing the motion block gives the exact static design.');
  out.push('');

  if (level === 'exact') {
    const files = emit(b, native ? 'react' : target, { motion });
    out.push(`${H(2)} Reference implementation${native ? ' (web version of the screen, the visual source of truth)' : ''}`, 'Match this exactly: same elements, class names, CSS values and copy.', '');
    // The html target also returns a complete page (fonts and styles inlined) that only repeats the two files above it, which doubles the prompt.
    const page = files.length > 1 && files.find((f) => f.name === 'index.html' && /Complete page/.test(f.note || ''));
    for (const f of files) if (f !== page) out.push(`${H(3)} ${f.name}`, '```' + (f.lang || ''), f.code.replace(MOTION_NOTE, MOTION_NOTE), '```', f.note ? `_${f.note}_` : '', '');
    if (page) out.push('Put the markup inside the body of an ordinary page and load the stylesheet and the fonts from the stack above; nothing else is needed.', '');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

/** A prompt for a whole page: the site brief, then one section prompt per layout, in page order. */
export function promptForSite(builds, { name = 'My site', target = 'html', level = 'short', motion = false, mode = 'light' } = {}) {
  const tname = (TARGETS.find((x) => x.id === target) || { name: target }).name;
  const out = [`# Build the website "${name}"`, '', `A responsive one-page website in ${tname} made of ${builds.length} sections, in this order: ${builds.map((b, i) => `${i + 1}. ${b.layout.name}`).join('; ')}.`,
    `Color mode: ${mode === 'both' ? 'light and dark, switchable' : mode}. Keep the page background continuous between sections, use one h1 for the whole page, and keep spacing between sections consistent.`, ''];
  builds.forEach((b, i) => { out.push(`---`, '', `## Section ${i + 1} of ${builds.length}`, '', promptFor(b, { target, level, motion, heading: 3 }).trim(), ''); });
  return out.join('\n');
}
