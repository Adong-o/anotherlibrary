// Code viewer: small syntax highlighter, file tabs, copy buttons.
//   const cb = codeBlock({ files: [{ name, lang, code, note? }] });  cb.el  cb.set(files, activeIndex?)
import { el, ico, copyText } from '../util.mjs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KW = 'const|let|var|function|return|if|else|import|from|export|default|class|new|await|async|for|of|in|while|switch|case|break|continue|true|false|null|undefined|use|pub|fn|mut|impl|struct|enum|match|crate|self|mod|as|each|type|interface|extends|static|move|ref|where|trait|dyn|loop|unsafe|echo|require|include|namespace|public|private|foreach|elseif|endif|endforeach|declare|try|catch|throw|typeof|void|int|string|bool';
const R = (name, re) => [name, re.source];
const MARKUP = [R('c', /<!--[\s\S]*?-->/), R('s', /"[^"\n]*"|'[^'\n]*'/), R('t', /<\/?[A-Za-z][\w:.-]*|\/?>|<\?php|\?>/), R('a', /[\w:@.-]+(?=\s*=)/), R('n', /\{[^}\n]*\}/)];
const CSS = [R('c', /\/\*[\s\S]*?\*\//), R('s', /"[^"\n]*"|'[^'\n]*'/), R('k', /@[\w-]+/), R('v', /--[\w-]+/), R('n', /#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|svh|ch|ms|s|deg|fr)?\b/), R('a', /[\w-]+(?=\s*:(?!:))/)];
const SCRIPT = [R('c', /\/\/[^\n]*|\/\*[\s\S]*?\*\//), R('s', /r#+"[\s\S]*?"#+|`(?:[^`\\]|\\.)*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/), R('t', /<\/?[A-Z][\w.]*|<\/?[a-z][\w-]*(?=[\s>/])/), R('k', new RegExp('\\b(?:' + KW + ')\\b')), R('n', /\b\d[\d_.]*\b/), R('f', /\b[a-zA-Z_]\w*!?(?=\()/)];
const compiled = new WeakMap();

function hl(src, rules) {
  if (!src) return '';
  let re = compiled.get(rules);
  if (!re) { re = new RegExp(rules.map(([, r]) => `(${r})`).join('|'), 'g'); compiled.set(rules, re); }
  re.lastIndex = 0;
  let out = '', last = 0, m;
  while ((m = re.exec(src))) {
    if (m[0] === '') { re.lastIndex++; continue; }
    const gi = m.findIndex((x, i) => i > 0 && x !== undefined) - 1;
    out += esc(src.slice(last, m.index)) + `<span class="tk-${rules[gi][0]}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(src.slice(last));
}

function markup(src) {
  let out = '', last = 0;
  for (const m of src.matchAll(/(<style[^>]*>)([\s\S]*?)(<\/style>)|(<script[^>]*>)([\s\S]*?)(<\/script>)/g)) {
    out += hl(src.slice(last, m.index), MARKUP);
    out += m[1] ? hl(m[1], MARKUP) + hl(m[2], CSS) + hl(m[3], MARKUP) : hl(m[4], MARKUP) + hl(m[5], SCRIPT) + hl(m[6], MARKUP);
    last = m.index + m[0].length;
  }
  return out + hl(src.slice(last), MARKUP);
}

/** Highlighted HTML for code. lang: html | svelte | php | css | js | jsx | rust | plain */
export function highlight(code, lang = 'plain') {
  const src = String(code).replace(/\r\n/g, '\n');
  if (['html', 'svelte', 'php', 'xml'].includes(lang)) return markup(src);
  if (lang === 'css') return hl(src, CSS);
  if (['js', 'jsx', 'mjs', 'rust', 'ts'].includes(lang)) return hl(src, SCRIPT);
  return esc(src);
}

export function codeBlock({ files = [], active = 0, label = 'Code files' } = {}) {
  let state = { files, active };
  let locked = '';
  const tabs = el('div.code__tabs', { role: 'tablist', 'aria-label': label });
  const note = el('p.code__note');
  const code = el('code');
  const pre = el('pre.code__pre', { tabindex: '0' }, code);
  const meta = el('span.code__meta');
  const current = () => state.files[Math.min(state.active, state.files.length - 1)];
  const copy = el('button.btn.btn--sm.btn--soft', { type: 'button', onclick: () => !locked && current() && copyText(current().code, `${current().name} copied`) }, ico('copy', 15), el('span', 'Copy'));
  const all = el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => !locked && copyText(state.files.map((f) => `/* ${f.name} */\n${f.code}`).join('\n\n'), 'All files copied') }, 'Copy all');
  const root = el('div.code', el('div.code__bar', tabs, el('div.code__actions', meta, all, copy)), note, pre);
  const render = (keep) => {
    const f = current();
    tabs.replaceChildren(...state.files.map((x, i) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === state.active), onclick: () => { state.active = i; render(); } }, x.name)));
    all.hidden = state.files.length < 2;
    copy.disabled = all.disabled = !!locked; root.classList.toggle('is-locked', !!locked);
    if (!f) { code.textContent = ''; note.hidden = true; meta.textContent = ''; return; }
    code.innerHTML = highlight(f.code, f.lang);
    note.textContent = locked || f.note || ''; note.hidden = !(locked || f.note);
    meta.textContent = `${f.code.split('\n').length} lines`;
    if (!keep) pre.scrollTop = 0;
  };
  render();
  return { el: root, lock(message) { locked = message || ''; render(); }, set(files, i, keep) { state = { files, active: i ?? Math.min(state.active, Math.max(0, files.length - 1)) }; render(keep); }, get files() { return state.files; } };
}
