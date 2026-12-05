// Code blocks and terminals: a code card with line numbers, a terminal, install tabs, a diff, file tabs, an API response viewer,
// inline snippets, a request and response pair and an error trace. A tiny tokenizer colours the code, so the markup stays plain HTML.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const KW = new Set(['import', 'from', 'export', 'default', 'const', 'let', 'await', 'async', 'return', 'function', 'new', 'true', 'false', 'null', 'if', 'else']);
const TOKS = {
  k: '.code-k { color: var(--al-accent-ink); }',
  s: '.code-s { color: var(--al-success-ink); }',
  c: '.code-c { color: var(--al-muted); font-style: italic; }',
  n: '.code-n { color: var(--al-warning-ink); }',
};
const tok = (...ks) => ks.map((k) => TOKS[k]).join(' ');
// Wrap comments, strings, numbers and keywords in spans. A string followed by a colon is a key and gets the keyword colour.
const hl = (line) => {
  const out = []; let buf = '';
  const flush = () => { if (buf) { out.push(buf); buf = ''; } };
  const re = /(\/\/.*$|\/\*.*?\*\/)|('[^']*'|"[^"]*"|`[^`]*`)(\s*:)?|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_$][\w$]*\b)|([\s\S])/g;
  let m;
  while ((m = re.exec(line))) {
    if (m[1]) { flush(); out.push(h('span.code-c', {}, m[1])); }
    else if (m[2]) { flush(); out.push(h(m[3] ? 'span.code-k' : 'span.code-s', {}, m[2])); if (m[3]) buf += m[3]; }
    else if (m[4]) { flush(); out.push(h('span.code-n', {}, m[4])); }
    else if (m[5]) { if (KW.has(m[5])) { flush(); out.push(h('span.code-k', {}, m[5])); } else buf += m[5]; }
    else buf += m[6];
  }
  flush();
  return out;
};
const lines = (src) => src.map((l) => h('span.code-ln', {}, hl(l)));
const MONO = 'font: .875rem / 1.65 var(--al-font-mono); tab-size: 2;';
const PRE = `.code-pre { margin: 0; padding: 1rem 1rem 1.1rem; overflow-x: auto; background: var(--al-surface); color: var(--al-fg); ${MONO} } .code-pre:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; } .code-pre code { display: block; width: max-content; min-width: 100%; counter-reset: ln; }`;
const GUT = '.code-ln { position: relative; display: block; min-height: 1.65em; padding-inline-start: 2.75rem; } .code-ln::before { counter-increment: ln; content: counter(ln); position: absolute; inset-inline-start: 0; width: 1.75rem; color: var(--al-muted); text-align: end; user-select: none; }';
const COPY = `.code-copy { display: inline-flex; align-items: center; gap: .4rem; min-height: 2.25rem; padding: 0 .75rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; font-size: .8125rem; font-weight: 600; cursor: pointer; transition: background-color .15s ease; } .code-copy:hover { background: var(--al-surface-2); } .code-copy:focus-visible { ${FOCUS} }`;
const TOP = '.code-top { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .4rem .5rem .4rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); } .code-file { display: inline-flex; align-items: center; gap: .5rem; min-width: 0; color: var(--al-muted); font: .8125rem / 1.4 var(--al-font-mono); } .code-file span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }';
const copyBtn = () => h('button.code-copy', { type: 'button' }, icon('copy', { size: 14 }), 'Copy');

const SAMPLE = ['// Fetch a component and render it', "import { getComponent } from 'anotherlibrary';", '', "const hero = await getComponent('hero-split', {", "  style: 'editorial',", "  mode: 'dark',", '  limit: 3,', '});', '', 'console.log(hero.html);'];
const SHELL = ['// Install once, then call the API from any server', 'const res = await fetch(', "  'https://anotherlibrary.com/api/v1/components?limit=2',", ');', 'const { data } = await res.json();'];
const CMDS = [['npm', 'npm install anotherlibrary'], ['pnpm', 'pnpm add anotherlibrary'], ['yarn', 'yarn add anotherlibrary'], ['bun', 'bun add anotherlibrary']];
const FILES = [
  ['app.js', 'file-code', ["import { mount } from './lib.js';", '', '// Start the app when the page is ready', "mount(document.querySelector('#app'), { retries: 3 });"]],
  ['styles.css', 'palette', ['/* Layout tokens */', ':root { --gap: 1.5rem; }', '', '.card { padding: var(--gap); border-radius: 12px; }']],
  ['package.json', 'package', ['{', '  "name": "northwind",', '  "version": "1.0.0",', '  "type": "module"', '}']],
];
const JSON_LINES = ['{', '  "data": [', '    { "id": "hero-split", "layouts": 24, "style": "editorial" },', '    { "id": "pricing-tiers", "layouts": 18, "style": "calm" }', '  ],', '  "total": 394,', '  "next": null', '}'];
const FILE_RULES = FILES.map((_, i) => `&:has(.code-t:nth-of-type(${i + 1}) input:checked) .code-panel:nth-of-type(${i + 1}) { display: block; }`).join('\n');
const CMD_RULES = CMDS.map((_, i) => `&:has(.code-t:nth-of-type(${i + 1}) input:checked) .code-cmd:nth-of-type(${i + 1}) { display: block; }`).join('\n');
const DIFF = [['ctx', 12, 12, 'export function price(plan) {'], ['del', 13, '', "  return plan.amount + ' / month';"], ['add', '', 13, '  const amount = formatMoney(plan.amount);'], ['add', '', 14, "  return amount + ' / month';"], ['ctx', 14, 15, '}']];
const TRACE = ['export default function Cart({ items }) {', '  const total = items.reduce((sum, i) => sum + i.price, 0);', '  return (', '    <ul>', '      {items.map((item) => <li key={item.id}>{item.name}</li>)}', '    </ul>'];
const QUICK = [['Start the dev server', 'npm run dev'], ['Build for production', 'npm run build'], ['Run the tests', 'npm test'], ['Export a site as a zip', 'npx anotherlibrary export']];

export default [
  {
    id: 'codeui-code-block', name: 'Code block with line numbers',
    blurb: 'A code card with a file name and a Copy button in a header bar, line numbers drawn by CSS counters, and a readable colour scheme for keywords, strings, comments and numbers. Scrolls sideways, never wraps badly.',
    tags: ['code', 'syntax', 'line-numbers', 'copy'],
    build: () => h('div.al-card', {},
      h('div.code-top', {}, h('span.code-file', {}, icon('file-code', { size: 16 }), h('span', {}, 'get-component.mjs')), copyBtn()),
      h('pre.code-pre', { tabindex: '0', role: 'region', 'aria-label': 'Code sample' }, h('code', {}, lines(SAMPLE)))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${TOP} ${COPY} ${PRE} ${GUT} ${tok('k', 's', 'c', 'n')}
    `,
    motion: RISE,
  },
  {
    id: 'codeui-terminal', name: 'Terminal window',
    blurb: 'A dark terminal window with three traffic dots and a title, a prompt, a scaffold command, green tick results, the next steps and a blinking cursor on a fresh prompt. Always dark, in light and dark mode.',
    tags: ['terminal', 'cli', 'shell', 'dark'],
    build: () => h('div.al-onphoto', {},
      h('div.code-bar', {}, h('span.code-dots', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')), h('span.code-title', {}, '~/projects — zsh')),
      h('pre.code-term', { tabindex: '0', role: 'region', 'aria-label': 'Terminal output' },
        h('code', {},
          h('span.code-line', {}, h('span.code-ps', {}, '$'), ' npm create anotherlibrary@latest northwind'),
          h('span.code-line', {}, h('span.code-ok', {}, '✔'), ' Choose a style · editorial'),
          h('span.code-line', {}, h('span.code-ok', {}, '✔'), ' Add sign-in pages · yes'),
          h('span.code-line.code-dim', {}, 'Scaffolding project in ./northwind'),
          h('span.code-line', {}, ' '),
          h('span.code-line', {}, 'Done. Now run:'),
          h('span.code-line.code-dim', {}, '  cd northwind'),
          h('span.code-line.code-dim', {}, '  npm run dev'),
          h('span.code-line', {}, h('span.code-ps', {}, '$'), ' ', h('span.code-cursor', { 'aria-hidden': 'true' }))))),
    css: `
      width: min(100%, 38rem); border-radius: var(--al-radius); box-shadow: var(--al-shadow);
      .code-bar { display: flex; align-items: center; gap: .85rem; padding: .7rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); } .code-dots { display: inline-flex; gap: .4rem; } .code-dots i { width: .7rem; height: .7rem; border-radius: 50%; background: var(--al-border-strong); } .code-title { color: var(--al-muted); font: .8125rem / 1.4 var(--al-font-mono); }
      .code-term { margin: 0; padding: 1rem 1.1rem 1.25rem; overflow-x: auto; color: var(--al-fg); ${MONO} } .code-term:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; } .code-term code { display: block; width: max-content; min-width: 100%; }
      .code-line { display: block; min-height: 1.65em; } .code-ps { color: var(--al-success); font-weight: 700; } .code-ok { color: var(--al-success); } .code-dim { color: var(--al-muted); }
      .code-cursor { display: inline-block; width: .6em; height: 1.1em; vertical-align: text-bottom; background: var(--al-fg); }
    `,
    motion: '.code-cursor { animation: blink 1.1s steps(1) infinite; }',
  },
  {
    id: 'codeui-install-tabs', name: 'Install command tabs',
    blurb: 'An install snippet with npm, pnpm, yarn and bun tabs: pick a package manager and the matching command shows with a dollar prompt and a Copy button. Tabs are radios, so it needs no script.',
    tags: ['install', 'tabs', 'package-manager', 'command'],
    build: (c) => h('div.al-card', {},
      h('div.code-tabs', { role: 'radiogroup', 'aria-label': 'Package manager' }, CMDS.map(([name], i) => h('label.code-t', {}, h('input.al-sr', { type: 'radio', name: c.id('pm'), value: name, checked: i === 0 }), h('span', {}, name)))),
      h('div.code-run', {},
        h('div.code-cmds', {}, CMDS.map(([, cmd]) => h('pre.code-cmd', { tabindex: '0' }, h('code', {}, h('span.code-ps', {}, '$ '), cmd)))),
        copyBtn())),
    css: `
      width: min(100%, 30rem); padding: 0; overflow: hidden; ${COPY}
      .code-tabs { display: flex; gap: .25rem; padding: .35rem .5rem 0; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); } .code-t { position: relative; cursor: pointer; } .code-t > span { display: block; min-height: 2.5rem; padding: .6rem .85rem; border-bottom: 2px solid transparent; color: var(--al-muted); font-size: .875rem; font-weight: 600; transition: color .15s ease, border-color .15s ease; } .code-t:hover > span { color: var(--al-fg); } .code-t input:checked + span { border-bottom-color: var(--al-accent); color: var(--al-fg); } .code-t input:focus-visible + span { ${FOCUS} }
      .code-run { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .75rem 1rem; } .code-cmds { flex: 1; min-width: 0; }
      .code-cmd { display: none; margin: 0; overflow-x: auto; color: var(--al-fg); ${MONO} } .code-cmd:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; } .code-ps { color: var(--al-muted); user-select: none; }
      ${CMD_RULES}
    `,
    motion: RISE,
  },
  {
    id: 'codeui-diff', name: 'Code diff view',
    blurb: 'A unified diff: a file header with the change count, a hunk line, and rows with old and new line numbers where added lines are tinted green and removed lines red. Each row also carries a plus or minus sign.',
    tags: ['diff', 'git', 'review', 'changes'],
    build: () => h('div.al-card', {},
      h('div.code-top', {}, h('span.code-file', {}, icon('file-diff', { size: 16 }), h('span', {}, 'src/price.mjs')), h('span.code-stat', {}, h('b.code-plus', {}, '+2'), h('b.code-minus', {}, '−1'))),
      h('div.code-hunk', {}, '@@ -12,3 +12,4 @@ export function price'),
      h('ol.code-rows', { tabindex: '0', role: 'region', 'aria-label': 'Changed lines' }, DIFF.map(([kind, a, b, text]) => h('li', { class: ['code-row', kind === 'add' && 'code-row--add', kind === 'del' && 'code-row--del'] },
        h('span.code-no', {}, String(a)), h('span.code-no', {}, String(b)), h('span.code-sign', {}, kind === 'add' ? '+' : kind === 'del' ? '−' : ' '), h('code', {}, text))))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${TOP}
      .code-stat { display: inline-flex; gap: .6rem; padding-inline-end: .5rem; font: 700 .8125rem / 1 var(--al-font-mono); } .code-plus { color: var(--al-success-ink); } .code-minus { color: var(--al-danger-ink); }
      .code-hunk { padding: .4rem 1rem; background: var(--al-accent-soft); color: var(--al-accent-ink); font: .8125rem / 1.5 var(--al-font-mono); }
      .code-rows { display: grid; margin: 0; padding: 0; overflow-x: auto; list-style: none; ${MONO} } .code-rows:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .code-row { display: grid; grid-template-columns: 2.5rem 2.5rem 1.5rem minmax(max-content, 1fr); } .code-no { padding-inline: .5rem; color: var(--al-muted); text-align: end; user-select: none; } .code-sign { text-align: center; user-select: none; } .code-row code { padding-inline-end: 1rem; white-space: pre; }
      .code-row--add { background: color-mix(in oklab, var(--al-success) 14%, var(--al-surface)); } .code-row--add .code-sign { color: var(--al-success-ink); } .code-row--del { background: color-mix(in oklab, var(--al-danger) 14%, var(--al-surface)); } .code-row--del .code-sign { color: var(--al-danger-ink); }
    `,
    motion: RISE,
  },
  {
    id: 'codeui-file-tabs', name: 'Multi-file code tabs',
    blurb: 'A code card with three file tabs (app.js, styles.css, package.json), each with an icon. Choosing a tab swaps the code panel, with radios and :has() only, and every panel keeps its own line numbers.',
    tags: ['code', 'tabs', 'files', 'example'],
    build: (c) => h('div.al-card', {},
      h('div.code-tabs', { role: 'radiogroup', 'aria-label': 'Files' }, FILES.map(([name, ic], i) => h('label.code-t', {}, h('input.al-sr', { type: 'radio', name: c.id('file'), value: slug(name), checked: i === 0 }), h('span', {}, icon(ic, { size: 14 }), name)))),
      h('div.code-panels', {}, FILES.map(([name, , src]) => h('pre.code-panel', { tabindex: '0', role: 'region', 'aria-label': name }, h('code', {}, lines(src)))))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden; ${GUT} ${tok('k', 's', 'c', 'n')}
      .code-tabs { display: flex; gap: .25rem; padding: .35rem .5rem 0; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); scrollbar-width: thin; } .code-t { position: relative; flex: none; cursor: pointer; } .code-t > span { display: flex; align-items: center; gap: .45rem; min-height: 2.5rem; padding: 0 .85rem; border-bottom: 2px solid transparent; color: var(--al-muted); font: 600 .8125rem / 1 var(--al-font-mono); transition: color .15s ease, border-color .15s ease; } .code-t:hover > span { color: var(--al-fg); } .code-t input:checked + span { border-bottom-color: var(--al-accent); color: var(--al-fg); } .code-t input:focus-visible + span { ${FOCUS} }
      .code-panels { display: block; }
      .code-panel { display: none; margin: 0; padding: 1rem 1rem 1.1rem; overflow-x: auto; background: var(--al-surface); color: var(--al-fg); min-height: 10rem; ${MONO} } .code-panel:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; } .code-panel code { display: block; width: max-content; min-width: 100%; counter-reset: ln; }
      ${FILE_RULES}
    `,
  },
  {
    id: 'codeui-api-response', name: 'API response viewer',
    blurb: 'An HTTP response panel: a green 200 OK badge with the request line, timing and size, a coloured JSON body, and a collapsed list of response headers in a native details element.',
    tags: ['api', 'json', 'response', 'http'],
    build: () => h('div.al-card', {},
      h('div.code-req', {}, h('span.al-badge.al-badge--success', {}, '200 OK'), h('code.code-url', {}, 'GET /v1/components?limit=2'), h('span.code-meta', {}, '142 ms · 1.2 KB')),
      h('pre.code-pre', { tabindex: '0', role: 'region', 'aria-label': 'Response body' }, h('code', {}, lines(JSON_LINES))),
      h('details.code-hdrs', {}, h('summary', {}, icon('chevron-right', { size: 16 }), 'Response headers (4)'),
        h('dl', {}, [['content-type', 'application/json'], ['cache-control', 'public, max-age=300'], ['x-request-id', 'req_8f3a21c9'], ['access-control-allow-origin', '*']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${PRE} ${GUT} ${tok('k', 's', 'n')}
      .code-req { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .75rem; padding: .7rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); } .code-url { min-width: 0; font: 600 .8125rem / 1.4 var(--al-font-mono); overflow-wrap: anywhere; } .code-meta { margin-inline-start: auto; color: var(--al-muted); font-size: .8125rem; }
      .code-hdrs { border-top: var(--al-hair) solid var(--al-border); } .code-hdrs summary { display: flex; align-items: center; gap: .5rem; min-height: 2.75rem; padding: 0 1rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; list-style: none; cursor: pointer; } .code-hdrs summary::-webkit-details-marker { display: none; } .code-hdrs summary:focus-visible { ${FOCUS} } .code-hdrs summary .al-icon { transition: rotate .2s ease; } .code-hdrs[open] summary .al-icon { rotate: 90deg; }
      .code-hdrs dl { display: grid; margin: 0; padding: 0 1rem .75rem; } .code-hdrs dl > div { display: flex; flex-wrap: wrap; gap: .1rem .75rem; padding-block: .35rem; border-top: var(--al-hair) solid var(--al-border); font: .8125rem / 1.5 var(--al-font-mono); } .code-hdrs dt { color: var(--al-muted); } .code-hdrs dd { margin: 0; overflow-wrap: anywhere; }
    `,
    motion: RISE,
  },
  {
    id: 'codeui-quick-commands', name: 'Quick commands list',
    blurb: 'A docs style list of common commands: a plain description on the left, the command in a mono chip on the right and a small copy button on each row. A paragraph above shows inline code and a keyboard key.',
    tags: ['commands', 'inline-code', 'kbd', 'docs'],
    build: () => h('div.al-card', {},
      h('p.code-intro', {}, 'Run ', h('code', {}, 'npm run dev'), ' and open the preview. Press ', h('kbd', {}, '?'), ' any time to see every shortcut.'),
      h('ul.code-list', {}, QUICK.map(([text, cmd]) => h('li', {}, h('span', {}, text), h('code.code-chip', {}, cmd), h('button.code-icon', { type: 'button', 'aria-label': `Copy ${cmd}` }, icon('copy', { size: 16 })))))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 36rem); padding: 1.25rem;
      .code-intro { margin: 0; color: var(--al-muted); line-height: 1.65; } .code-intro code, .code-chip { padding: .15rem .45rem; border-radius: .35rem; background: var(--al-surface-2); color: var(--al-fg); font: .875rem / 1.4 var(--al-font-mono); } .code-intro kbd { display: inline-grid; place-items: center; min-width: 1.5rem; padding: .05rem .4rem; border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: 2px; border-radius: .35rem; background: var(--al-surface-2); color: var(--al-fg); font: 600 .75rem / 1.4 var(--al-font-mono); }
      .code-list { display: grid; margin: 0; padding: 0; list-style: none; } .code-list li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: .25rem .75rem; padding-block: .6rem; border-top: var(--al-hair) solid var(--al-border); } .code-list li > span { grid-column: 1 / -1; font-weight: 600; } .code-chip { grid-column: 1; justify-self: start; max-width: 100%; overflow-x: auto; white-space: nowrap; } .code-icon { grid-column: 2; grid-row: 2; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .code-icon:hover { background: var(--al-surface-2); color: var(--al-fg); } .code-icon:focus-visible { ${FOCUS} }
      @media (min-width: 36em) { .code-list li { grid-template-columns: minmax(0, 1fr) auto auto; } .code-list li > span { grid-column: 1; } .code-chip { grid-column: 2; } .code-icon { grid-column: 3; grid-row: 1; } }
    `,
    motion: RISE,
  },
  {
    id: 'codeui-request-response', name: 'Request and response pair',
    blurb: 'A request and its response side by side: a fetch call on the left, the JSON result with a status badge on the right. The panes stack on phones and sit in two columns from tablet width, each scrolling on its own.',
    tags: ['api', 'request', 'response', 'split'],
    build: () => h('div.al-card', {},
      h('div.code-pane', {}, h('p.code-head', {}, 'Request'), h('pre.code-pre', { tabindex: '0', role: 'region', 'aria-label': 'Request code' }, h('code', {}, lines(SHELL)))),
      h('div.code-pane', {}, h('p.code-head', {}, 'Response', h('span.al-badge.al-badge--success', {}, '200')), h('pre.code-pre', { tabindex: '0', role: 'region', 'aria-label': 'Response body' }, h('code', {}, lines(JSON_LINES.slice(0, 6).concat(['}'])))))),
    css: `
      display: grid; width: min(100%, 52rem); padding: 0; overflow: hidden; ${PRE} ${GUT} ${tok('k', 's', 'c', 'n')}
      @media (min-width: 48em) { & { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .code-pane + .code-pane { border-inline-start: var(--al-hair) solid var(--al-border); } }
      .code-pane { min-width: 0; } .code-pane + .code-pane { border-top: var(--al-hair) solid var(--al-border); } @media (min-width: 48em) { .code-pane + .code-pane { border-top: 0; } }
      .code-head { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin: 0; padding: .6rem 1rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
    `,
    motion: RISE,
  },
  {
    id: 'codeui-error-trace', name: 'Error with code excerpt',
    blurb: 'An error panel: a red header with the error name and message, the file and line, a code excerpt with the failing line highlighted and marked with an arrow, and a collapsed stack trace in a details element.',
    tags: ['error', 'stack-trace', 'debug', 'excerpt'],
    build: () => h('div.al-card', {},
      h('div.code-err', {}, icon('circle-alert', { size: 20 }), h('span', {}, h('b', {}, 'TypeError'), h('small', {}, "Cannot read properties of null (reading 'map')"))),
      h('p.code-loc', {}, 'src/components/Cart.jsx:16'),
      h('pre.code-pre.code-ex', { tabindex: '0', role: 'region', 'aria-label': 'Code around the error' }, h('code', {}, TRACE.map((l, i) => h('span', { class: ['code-ln', i === 4 && 'code-hit'], 'aria-current': i === 4 ? 'true' : undefined }, hl(l))))),
      h('details.code-stack', {}, h('summary', {}, icon('chevron-right', { size: 16 }), 'Stack trace (4 frames)'),
        h('ol', {}, ['Cart (src/components/Cart.jsx:16)', 'renderWithHooks (react-dom.js:1120)', 'beginWork (react-dom.js:3402)', 'performUnitOfWork (react-dom.js:4021)'].map((t) => h('li', {}, t))))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${PRE} ${GUT} ${tok('k', 'n')}
      .code-err { display: flex; align-items: flex-start; gap: .75rem; padding: 1rem 1.1rem; background: color-mix(in oklab, var(--al-danger) 12%, var(--al-surface)); color: var(--al-danger-ink); } .code-err > span { display: grid; gap: .15rem; min-width: 0; } .code-err small { color: var(--al-fg); font-size: .9375rem; overflow-wrap: anywhere; }
      .code-loc { margin: 0; padding: .55rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); color: var(--al-muted); font: .8125rem / 1.4 var(--al-font-mono); }
      .code-ex code { counter-reset: ln 11; } .code-hit { margin-inline: -1rem; padding-inline-end: 1rem; padding-inline-start: 3.75rem; background: color-mix(in oklab, var(--al-danger) 14%, var(--al-surface)); box-shadow: inset 3px 0 0 var(--al-danger); } .code-hit::before { inset-inline-start: 1rem; color: var(--al-danger-ink); }
      .code-stack { border-top: var(--al-hair) solid var(--al-border); } .code-stack summary { display: flex; align-items: center; gap: .5rem; min-height: 2.75rem; padding: 0 1.1rem; color: var(--al-muted); font-size: .875rem; font-weight: 600; list-style: none; cursor: pointer; } .code-stack summary::-webkit-details-marker { display: none; } .code-stack summary:focus-visible { ${FOCUS} } .code-stack summary .al-icon { transition: rotate .2s ease; } .code-stack[open] summary .al-icon { rotate: 90deg; }
      .code-stack ol { display: grid; gap: .25rem; margin: 0; padding: 0 1.1rem 1rem 2.5rem; color: var(--al-muted); font: .8125rem / 1.5 var(--al-font-mono); overflow-wrap: anywhere; }
    `,
    motion: RISE,
  },
];
