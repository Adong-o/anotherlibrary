// Markup serializers. One tree in, idiomatic source out for HTML, Svelte, React (JSX) and Leptos.
import { VOID, SVG_TAGS } from './tree.mjs';

const INLINE_ONLY = new Set(['pre', 'textarea', 'script', 'style']);
const isText = (c) => typeof c === 'string';
const pad = (d) => '  '.repeat(d);

const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const escSvelte = (s) => escHtml(s).replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');

function attrsHtml(n) {
  return Object.entries(n.a).map(([k, v]) => (v === true ? ` ${k}` : ` ${k}="${escAttr(v)}"`)).join('');
}

// A scrollable region (a wide table, a code block) must be reachable by keyboard, so it carries tabindex="0".
// Svelte's compiler flags that on non-interactive elements even though it is correct, so the Svelte output
// says so explicitly instead of shipping a warning.
const INTERACTIVE = new Set(['a', 'button', 'input', 'select', 'textarea', 'summary', 'details', 'area', 'audio', 'video']);
const focusNote = (n, svelte) => (svelte && !INTERACTIVE.has(n.t) && /^\d+$/.test(n.a.tabindex ?? '') ? '<!-- svelte-ignore a11y_no_noninteractive_tabindex -->' : '');

/** HTML and Svelte share one printer; Svelte only differs in text escaping and void syntax. */
function htmlLike(n, d, esc, svelte) {
  if (isText(n)) return pad(d) + esc(n);
  const note = focusNote(n, svelte);
  const out = printElement(n, d, esc, svelte);
  return note ? `${pad(d)}${note}\n${out}` : out;
}
function printElement(n, d, esc, svelte) {
  const a = attrsHtml(n);
  const svg = SVG_TAGS.has(n.t);
  if (VOID.has(n.t)) return `${pad(d)}<${n.t}${a}${svelte ? ' /' : ''}>`;
  if (!n.c.length) return svg ? `${pad(d)}<${n.t}${a} />` : `${pad(d)}<${n.t}${a}></${n.t}>`;
  const inline = INLINE_ONLY.has(n.t) || n.c.some(isText);
  if (inline) return `${pad(d)}<${n.t}${a}>${n.c.map((c) => inlineHtml(c, esc, svelte)).join('')}</${n.t}>`;
  return `${pad(d)}<${n.t}${a}>\n${n.c.map((c) => htmlLike(c, d + 1, esc, svelte)).join('\n')}\n${pad(d)}</${n.t}>`;
}
function inlineHtml(n, esc, svelte) {
  if (isText(n)) return esc(n);
  const note = focusNote(n, svelte);
  const a = attrsHtml(n);
  if (VOID.has(n.t)) return `${note}<${n.t}${a}${svelte ? ' /' : ''}>`;
  if (!n.c.length) return SVG_TAGS.has(n.t) ? `${note}<${n.t}${a} />` : `${note}<${n.t}${a}></${n.t}>`;
  return `${note}<${n.t}${a}>${n.c.map((c) => inlineHtml(c, esc, svelte)).join('')}</${n.t}>`;
}
export const toHtml = (tree, d = 0) => htmlLike(tree, d, escHtml, false);
export const toSvelte = (tree, d = 0) => htmlLike(tree, d, escSvelte, true);

// ---------------------------------------------------------------- React
const REACT_ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', autocomplete: 'autoComplete', maxlength: 'maxLength', minlength: 'minLength',
  readonly: 'readOnly', colspan: 'colSpan', rowspan: 'rowSpan', datetime: 'dateTime', srcset: 'srcSet', inputmode: 'inputMode',
  popovertarget: 'popoverTarget', popovertargetaction: 'popoverTargetAction', autofocus: 'autoFocus', enterkeyhint: 'enterKeyHint',
  crossorigin: 'crossOrigin', fetchpriority: 'fetchPriority', referrerpolicy: 'referrerPolicy', contenteditable: 'contentEditable', spellcheck: 'spellCheck',
  viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio',
  enctype: 'encType', novalidate: 'noValidate', formaction: 'formAction', formmethod: 'formMethod', hreflang: 'hrefLang', charset: 'charSet',
  allowfullscreen: 'allowFullScreen', playsinline: 'playsInline', autoplay: 'autoPlay', srclang: 'srcLang', controlslist: 'controlsList',
};
const REACT_NUM = new Set(['tabIndex', 'rows', 'cols', 'maxLength', 'minLength', 'colSpan', 'rowSpan']);
const SVG_CAMEL = (k) => k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
// Inputs whose `value` is a fixed submitted value, not editable text: React keeps `value` for these. Every other type (text, number, range, color, dates) gets defaultValue.
const FIXED_VALUE_INPUT = new Set(['checkbox', 'radio', 'submit', 'button', 'reset', 'image', 'hidden']);

function styleObj(str) {
  const out = []; let depth = 0, cur = '';
  const parts = [];
  for (const c of str) { if (c === '(') depth++; if (c === ')') depth--; if (c === ';' && !depth) { parts.push(cur); cur = ''; } else cur += c; }
  if (cur.trim()) parts.push(cur);
  for (const p of parts) {
    const i = p.indexOf(':'); if (i < 0) continue;
    const k = p.slice(0, i).trim(), v = p.slice(i + 1).trim();
    const key = k.startsWith('--') ? `"${k}"` : k.replace(/^-(\w)/, (_, c) => c.toUpperCase()).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out.push(`${key}: ${JSON.stringify(v)}`);
  }
  return `{{ ${out.join(', ')} }}`;
}

function attrsReact(n) {
  const out = [];
  for (const [k, v] of Object.entries(n.a)) {
    let name = REACT_ATTR[k] || (SVG_TAGS.has(n.t) && k.includes('-') && !k.startsWith('aria-') && !k.startsWith('data-') ? SVG_CAMEL(k) : k);
    if (k === 'style') { out.push(` style=${styleObj(v)}`); continue; }
    if (k === 'checked') { out.push(' defaultChecked'); continue; }
    if (k === 'value' && (n.t === 'textarea' || (n.t === 'input' && !FIXED_VALUE_INPUT.has(n.a.type || 'text')))) { out.push(` defaultValue="${escAttr(v)}"`); continue; }
    if (k === 'selected') continue; // handled on the parent <select>
    if (v === true) out.push(` ${name}`);
    else if (REACT_NUM.has(name) && /^-?\d+$/.test(v)) out.push(` ${name}={${v}}`);
    else out.push(` ${name}="${escAttr(v)}"`);
  }
  if (n.t === 'select') {
    const sel = n.c.find((o) => o.t === 'option' && o.a.selected);
    if (sel) out.push(` defaultValue="${escAttr(sel.a.value ?? '')}"`);
  }
  return out.join('');
}
const JSX_ESC = { '&': '&amp;', '{': '{"{"}', '}': '{"}"}', '<': '{"<"}', '>': '{">"}' };
const escJsx = (s, inPre) => {
  if (inPre || s.includes('\n')) return `{${JSON.stringify(s)}}`;
  if (/^\s+$/.test(s)) return '{" "}';
  return s.replace(/[&{}<>]/g, (ch) => JSX_ESC[ch]); // one pass: a second pass would escape the braces the first one added
};
function jsx(n, d, inPre = false) {
  if (isText(n)) return pad(d) + escJsx(n, inPre);
  const a = attrsReact(n);
  if (VOID.has(n.t) || !n.c.length) return `${pad(d)}<${n.t}${a} />`;
  const pre = inPre || n.t === 'pre';
  if (INLINE_ONLY.has(n.t) || n.c.some(isText) || pre) return `${pad(d)}<${n.t}${a}>${n.c.map((c) => jsxInline(c, pre)).join('')}</${n.t}>`;
  return `${pad(d)}<${n.t}${a}>\n${n.c.map((c) => jsx(c, d + 1, pre)).join('\n')}\n${pad(d)}</${n.t}>`;
}
function jsxInline(n, inPre) {
  if (isText(n)) return escJsx(n, inPre);
  const a = attrsReact(n);
  if (VOID.has(n.t) || !n.c.length) return `<${n.t}${a} />`;
  return `<${n.t}${a}>${n.c.map((c) => jsxInline(c, inPre)).join('')}</${n.t}>`;
}
export const toJsx = (tree, d = 0) => jsx(tree, d);

// ---------------------------------------------------------------- Leptos (Rust)
const rs = (s) => '"' + s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + '"';
function attrsRs(n) {
  return Object.entries(n.a).map(([k, v]) => (v === true ? ` ${k}` : ` ${k}=${rs(v)}`)).join('');
}
function leptos(n, d) {
  if (isText(n)) return pad(d) + rs(n);
  const a = attrsRs(n);
  const ind = '    '.repeat(d);
  if (VOID.has(n.t) || (SVG_TAGS.has(n.t) && !n.c.length)) return `${ind}<${n.t}${a} />`;
  if (!n.c.length) return `${ind}<${n.t}${a}></${n.t}>`;
  if (n.c.length === 1 && isText(n.c[0])) return `${ind}<${n.t}${a}>${rs(n.c[0])}</${n.t}>`;
  return `${ind}<${n.t}${a}>\n${n.c.map((c) => (isText(c) ? '    '.repeat(d + 1) + rs(c) : leptos(c, d + 1))).join('\n')}\n${ind}</${n.t}>`;
}
export const toLeptos = (tree, d = 0) => leptos(tree, d);
