// Turns a built component into source files for each target.
//   emit(b, 'react')                       static copy (no animation)
//   emit(b, 'react', { motion: true })     animated copy (the same markup, plus the animation CSS)
//   emit(b, 'react', { tokens: false })    CSS without the custom properties (a project keeps them in tokens.css)
//   emit(b, 'rust',  { external: true })   Leptos component and its CSS as separate files
import { toHtml, toSvelte, toJsx, toLeptos } from './emit-markup.mjs';
import { EDITOR_JS, EDITOR_CSS } from './editor-js.mjs';
import { buildCss } from './css.mjs';
import { walk } from './tree.mjs';
import RECIPES from './recipes.gen.mjs';

export const TARGETS = [
  { id: 'html', name: 'HTML + CSS + JS', short: 'HTML' },
  { id: 'react', name: 'React', short: 'React' },
  { id: 'nextjs', name: 'Next.js', short: 'Next.js' },
  { id: 'svelte', name: 'Svelte', short: 'Svelte' },
  { id: 'php', name: 'PHP', short: 'PHP' },
  { id: 'rust', name: 'Rust (Leptos)', short: 'Rust' },
  { id: 'wc', name: 'Native (Web Components)', short: 'Native' },
];

export const MOTION_NOTE = '/* ---- Animation: delete everything below for the static copy ---- */';

export const pascal = (id) => id.split(/[-_]/).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
export const snake = (id) => id.replace(/-/g, '_');
const indent = (s, n) => s.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');
const tplEsc = (s) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

export const fontsLink = (url) =>
  `<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${url}">`;

/** The component's stylesheet. motion appends the animation block when the layout has one. */
export function cssOf(b, { motion = false, host = false, tokens = true, svelte = false } = {}) {
  let r = b;
  if (host || !tokens) r = buildCss({ layout: b.layout, rootClass: b.rootClass, tokens: b.tokens, tree: b.tree, style: b.styleDef, host, withTokens: tokens, altTokens: b.altTokens });
  const [base, extra] = svelte ? [r.svelteCss, r.svelteMotionCss] : [r.css, r.motionCss];
  return motion && extra ? `${base}\n${MOTION_NOTE}\n${extra}` : base;
}

export const hasAuthForm = (tree) => { let f = false; walk(tree, (n) => { if (n.t === 'form' && n.a['data-auth']) f = true; }); return f; };
/** A form that sends its answers by email (action="mailto:..."): the form helper gives it a clean email and a thank-you. */
export const hasMailForm = (tree) => { let f = false; walk(tree, (n) => { if (n.t === 'form' && /^mailto:/i.test(String(n.a.action || '')) && !n.a['data-auth']) f = true; }); return f; };

export function fullPage(b, { motion = false } = {}) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${b.layout.name}</title>
${indent(fontsLink(b.fontsUrl), 2)}
  <style>
    body { margin: 0; }
${indent(cssOf(b, { motion }).trimEnd(), 4)}
  </style>
</head>
<body>
${toHtml(b.tree, 1)}
</body>
</html>
`;
}

/** Small scripts a layout needs next to its markup: the theme switch, the sign-in wiring and the email form helper. */
export function extrasOf(b) {
  const out = [];
  if (b.hasThemeToggle) out.push({ name: 'theme.js', lang: 'js', code: RECIPES['theme/theme.js'], note: 'Load once on the page. Follows the system setting, remembers the choice and powers the toggle button.' });
  if (hasAuthForm(b.tree)) out.push({ name: 'auth.js', lang: 'js', code: RECIPES['auth/auth.js'], note: 'Sends the form to /api/auth/*. The Auth kit page has the matching server (Node, PHP or Next.js).' });
  if (hasMailForm(b.tree)) out.push({ name: 'forms.js', lang: 'js', code: RECIPES['forms/forms.js'], note: 'Load once on the page. Opens an email with the answers written out, then shows a thank-you message. Without it the form still opens the visitor\'s email app.' });
  return out;
}

export function emit(b, target, o = {}) {
  const files = emitFiles(b, target, o);
  return o.extras === false ? files : [...files, ...extrasOf(b)];
}

function emitFiles(b, target, o = {}) {
  const { motion = false, tokens = true, external = false } = o;
  const id = b.layout.id, P = pascal(id), root = b.rootClass;
  const css = () => cssOf(b, { motion, tokens });
  switch (target) {
    case 'html':
      return [
        { name: `${id}.html`, lang: 'html', code: toHtml(b.tree) + '\n' },
        { name: `${id}.css`, lang: 'css', code: css() },
        { name: 'index.html', lang: 'html', code: fullPage(b, { motion }), note: 'Complete page with fonts and styles inlined' },
      ];
    case 'react':
      return [
        { name: `${P}.jsx`, lang: 'jsx', code: `import "./${id}.css";\n\nexport default function ${P}() {\n  return (\n${toJsx(b.tree, 2)}\n  );\n}\n` },
        { name: `${id}.css`, lang: 'css', code: css() },
      ];
    case 'nextjs': {
      const extra = b.hasThemeToggle || hasAuthForm(b.tree) || hasMailForm(b.tree);
      return [
        { name: `${P}.jsx`, lang: 'jsx', code: `import "./${id}.css";\n\nexport default function ${P}() {\n  return (\n${toJsx(b.tree, 2)}\n  );\n}\n` },
        { name: `${id}.css`, lang: 'css', code: css() },
        { name: 'page.js', lang: 'jsx', code: `// app/page.js\nimport ${P} from "../components/${P}";\n\nexport default function Page() {\n  return <${P} />;\n}\n`, note: extra ? 'Put the component and its CSS in components/. Copy the scripts below into public/ and load them with <Script src="/theme.js" /> in app/layout.js.' : 'Put the component and its CSS in components/. No client JavaScript needed, so it stays a Server Component.' },
      ];
    }
    case 'php':
      return [
        { name: `partials/${id}.php`, lang: 'php', code: toHtml(b.tree) + '\n' },
        { name: `${id}.css`, lang: 'css', code: css() },
        { name: 'index.php', lang: 'php', code: `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${b.layout.name}</title>\n${indent(fontsLink(b.fontsUrl), 2)}\n  <link rel="stylesheet" href="${id}.css">\n</head>\n<body style="margin:0">\n  <?php include __DIR__ . '/partials/${id}.php'; ?>\n</body>\n</html>\n`, note: 'Include the partial wherever the section belongs. Run with: php -S localhost:8000' },
      ];
    case 'svelte':
      return [{ name: `${P}.svelte`, lang: 'svelte', code: `${toSvelte(b.tree)}\n\n<style>\n${indent(cssOf(b, { motion, tokens, svelte: true }).trimEnd(), 2)}\n</style>\n` }];
    case 'rust': {
      const c = css();
      if (external) return [
        { name: `${snake(id)}.rs`, lang: 'rust', code: `use leptos::prelude::*;\n\n#[component]\npub fn ${P}() -> impl IntoView {\n    view! {\n${toLeptos(b.tree, 2)}\n    }\n}\n` },
        { name: `${id}.css`, lang: 'css', code: c },
      ];
      const hashes = c.includes('"##') ? '###' : '##';
      return [{ name: `${snake(id)}.rs`, lang: 'rust', code: `use leptos::prelude::*;\n\nconst CSS: &str = r${hashes}"\n${c}"${hashes};\n\n#[component]\npub fn ${P}() -> impl IntoView {\n    view! {\n        <style inner_html=CSS></style>\n${toLeptos(b.tree, 2)}\n    }\n}\n` }];
    }
    case 'wc': {
      const host = cssOf(b, { motion, host: true, tokens });
      const html = toHtml(b.tree, 0);
      const auth = hasAuthForm(b.tree);
      const mirror = b.hasThemeToggle && tokens ? `\n  connectedCallback() {\n    // mirror <html data-theme> so :host([data-theme]) can switch the colors\n    const sync = () => { const t = document.documentElement.getAttribute("data-theme"); if (t) this.setAttribute("data-theme", t); };\n    sync();\n    new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });\n  }` : '';
      const hook = auth ? `\n    // wires the sign-in form to auth.js (optional, see the Auth kit)\n    this.shadowRoot.querySelectorAll("form[data-auth]").forEach((f) => window.AnotherAuth && window.AnotherAuth.attach(f));` : '';
      return [
        { name: `${root}.js`, lang: 'js', code: `// Wrapped in a function, so several components can share one page.\n(() => {\nconst template = document.createElement("template");\ntemplate.innerHTML = \`<style>\n${tplEsc(host.trimEnd())}\n</style>\n${tplEsc(html)}\`;\n\nclass Al${P} extends HTMLElement {\n  constructor() {\n    super();\n    this.attachShadow({ mode: "open" }).append(template.content.cloneNode(true));${hook}\n  }${mirror}\n}\n\nif (!customElements.get("${root}")) customElements.define("${root}", Al${P});\n})();\n` },
        { name: 'usage.html', lang: 'html', code: `${b.hasThemeToggle ? '<script src="./theme.js"></script>\n' : ''}${auth ? '<script src="./auth.js"></script>\n' : ''}<script src="./${root}.js"></script>\n\n<${root}></${root}>\n\n<!-- Theme from outside: the colors are CSS custom properties on the host -->\n<style>\n  ${root} { --al-accent: #ff4d2e; --al-accent-fg: #ffffff; }\n</style>\n`, note: 'Colors are custom properties on the host element, so your page CSS can override them' },
      ];
    }
    default: throw new Error('unknown target ' + target);
  }
}

// Runs inside the preview iframes only (never exported): reports its height to the parent,
// opens the first popover of modal previews and keeps clicks on links and forms from navigating.
export const PREVIEW_JS = `(function(){function s(){try{parent.postMessage({adH:document.documentElement.scrollHeight,name:window.name},'*')}catch(e){}}
if(window.ResizeObserver)new ResizeObserver(s).observe(document.body);addEventListener('load',s);
addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;e.preventDefault();var h=a.getAttribute('href');if(h&&h.length>1&&h.charAt(0)==='#'){var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})}else if(h==='#'){scrollTo({top:0,behavior:'smooth'})}},true);
addEventListener('submit',function(e){e.preventDefault()},true);
addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-theme-toggle]');if(!t)return;var r=document.documentElement,c=r.getAttribute('data-theme')||r.getAttribute('data-base');r.setAttribute('data-theme',c==='dark'?'light':'dark')},true);
if(document.body.dataset.open){requestAnimationFrame(function(){var el=document.querySelector('[popover]');if(el&&el.showPopover&&!el.matches(':popover-open')){try{el.showPopover()}catch(e){}}})}})();`;

export function previewDoc(b, { fontsHref = 'assets/fonts/fonts.css', script = true, motion = false, editor = null } = {}) {
  const stage = b.layout.stage || b.family.stage || 'full';
  const open = ['modal', 'drawers', 'toasts', 'command', 'search'].includes(b.layout.family) ? ' data-open="1"' : '';
  const stageCss = stage === 'center' ? '.al-stage{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;min-height:100vh;padding:clamp(1.5rem,5vw,3.5rem) 1rem}.al-stage>*{box-sizing:border-box;min-width:0;max-width:100%}' : '';
  const body = stage === 'center' ? `<div class="al-stage">\n${toHtml(b.tree, 1)}\n</div>` : toHtml(b.tree);
  const altBody = b.altTokens ? `html[data-theme="${b.altTokens._mode}"] body{background:${b.altTokens.bg}}` : '';
  return `<!doctype html><html lang="en" data-base="${b.tokens._mode}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="${fontsHref}"><style>html{color-scheme:${b.tokens._mode}}body{margin:0;background:${b.tokens.bg}}${altBody}${stageCss}</style><style>${cssOf(b, { motion })}</style></head><body${open}>${body}${script ? `<script>${PREVIEW_JS}</script>` : ''}${editor ? `<style>${EDITOR_CSS}</style><script>window.__ALED=${JSON.stringify(editor === true ? {} : editor).replace(/</g, '\\u003c')}</script><script>${EDITOR_JS}</script>` : ''}</body></html>`;
}
