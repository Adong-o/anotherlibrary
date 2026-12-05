// Developer sections: install terminal, code in four languages, a request and its response, an SDK picker, a changelog, benchmarks,
// a live event feed and a status page. Code is real and coloured by a small tokenizer; the tabs and filters are radios and :has(), so no script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { code, tokCss, slug, FOCUS, MONO, bar, WIN, PRE, TABS, showPanels, intro } from './_dev-kit.mjs';

const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const ident = (t) => String(t).replace(/[^A-Za-z0-9]+/g, '') || 'App';
const upper = (t) => slug(t).replace(/-/g, '_').toUpperCase();

// ---- the code samples, written for whatever the product is called
const SAMPLES = (name) => {
  const B = ident(name), b = slug(name), K = upper(name);
  return [
    ['TypeScript', `import { ${B} } from '@${b}/sdk';\n\n// One client, typed end to end\nconst ${B.toLowerCase()} = new ${B}({ key: process.env.${K}_KEY });\n\nconst deploy = await ${B.toLowerCase()}.deploys.create({\n  project: 'storefront',\n  branch: 'main',\n  regions: 3,\n});\n\nconsole.log(deploy.url);`],
    ['Python', `from ${b.replace(/-/g, '_')} import ${B}\n\n# One client, typed end to end\nclient = ${B}(key=os.environ["${K}_KEY"])\n\ndeploy = client.deploys.create(\n    project="storefront",\n    branch="main",\n    regions=3,\n)\n\nprint(deploy.url)`],
    ['Go', `import "github.com/${b}/${b}-go"\n\n// One client, typed end to end\nclient := ${b.replace(/-/g, '')}.New(os.Getenv("${K}_KEY"))\n\ndeploy, err := client.Deploys.Create(ctx, &Params{\n  Project: "storefront",\n  Branch:  "main",\n  Regions: 3,\n})\n\nfmt.Println(deploy.URL)`],
    ['curl', `# One request, no SDK needed\ncurl https://api.${b}.dev/v1/deploys \\\n  -H "Authorization: Bearer $${K}_KEY" \\\n  -d project=storefront \\\n  -d branch=main \\\n  -d regions=3`],
  ];
};
const SAMPLE_TEXT = SAMPLES('Forge').map(([, s]) => s).join('\n');

const REQ = (name) => `POST /v1/deploys HTTP/1.1\nHost: api.${slug(name)}.dev\nAuthorization: Bearer sk_live_9f2c…\nContent-Type: application/json\n\n{\n  "project": "storefront",\n  "branch": "main",\n  "regions": 3\n}`;
const RES = (name) => `{\n  "id": "dpl_8f3a21c9",\n  "status": "ready",\n  "url": "https://storefront-8f3a.${slug(name)}.app",\n  "regions": 3,\n  "duration_ms": 182,\n  "created": "2026-03-02T09:41:07Z"\n}`;
const RR_TEXT = `${REQ('forge')}\n${RES('forge')}`;

export default [
  // 1 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-install-terminal', name: 'Install in one line, with a live terminal',
    blurb: 'A headline and two buttons beside a dark terminal. Pick npm, pnpm, yarn or bun and the command changes; the install log writes itself line by line and ends on a blinking prompt. Click the command to select all of it.',
    tags: ['install', 'terminal', 'package-manager', 'tabs', 'cli'],
    build: (c) => {
      const pkg = `@${slug(T.brand)}/sdk`;
      const PM = [['npm', 'npm install'], ['pnpm', 'pnpm add'], ['yarn', 'yarn add'], ['bun', 'bun add']];
      const LOG = [['dim', 'Resolving packages…'], ['ok', `Installed ${pkg} 2.4.0`], ['ok', `Linked the CLI as ${slug(T.brand)}`], ['ok', `Wrote ${slug(T.brand)}.config.js`], ['', ' '], ['', 'Ready in 1.4 s. Next:'], ['dim', `  ${slug(T.brand)} login`], ['dim', `  ${slug(T.brand)} deploy`]];
      return h('section', {}, h('div.al-container.dev-in', {},
        h('div.dev-in__copy', {}, ...intro('Quickstart', 0),
          h('div.dev-in__go', {}, h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/docs/quickstart' }, T.cta(0), icon('arrow-right')), h('a.al-btn.al-btn--secondary.al-btn--lg', { href: '/docs' }, T.cta(1))),
          h('ul.dev-in__facts', {}, [['zap', 'Installs in under two seconds'], ['shield-check', 'Typed, tree shakeable and signed'], ['git-branch', 'Works with any Git host']].map(([ic, t]) => h('li', {}, icon(ic, { size: 18 }), h('span', {}, t))))),
        h('div.al-onphoto.dev-win', {}, bar(`~/projects/${slug(T.brand)}`),
          h('div.dev-tabs', { role: 'radiogroup', 'aria-label': 'Package manager' }, PM.map(([name], i) => h('label.dev-t', {}, h('input.al-sr', { type: 'radio', name: c.id('pm'), value: name, checked: i === 0 }), h('span', {}, name)))),
          h('div.dev-cmds', {}, PM.map(([, cmd]) => h('pre.dev-cmd', { tabindex: '0' }, h('code', {}, h('span.dev-ps', {}, '$ '), `${cmd} ${pkg}`)))),
          h('div.dev-log', {}, LOG.map(([kind, text], i) => h('span', { class: ['dev-log__l', kind && `dev-log__${kind}`], style: `--i:${i}` }, kind === 'ok' ? [h('b', {}, '✔ '), text] : text)),
            h('span.dev-log__l', { style: `--i:${LOG.length}` }, h('span.dev-ps', {}, '$ '), h('span.dev-cursor', { 'aria-hidden': 'true' }))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-in { display: grid; gap: clamp(2rem, 5vw, 3.5rem); align-items: center; }
      @media (min-width: 60em) { .dev-in { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      .dev-in__copy { display: grid; gap: 1rem; justify-items: start; }
      .dev-in__go { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: .5rem; }
      .dev-in__facts { display: grid; gap: .6rem; margin: .5rem 0 0; padding: 0; list-style: none; color: var(--al-muted); }
      .dev-in__facts li { display: flex; align-items: center; gap: .6rem; } .dev-in__facts .al-icon { flex: none; color: var(--al-accent); }
      ${WIN} ${TABS}
      .dev-cmds { padding: 1rem 1.1rem .25rem; }
      .dev-cmd { display: none; margin: 0; overflow-x: auto; ${MONO} } .dev-cmd:focus-visible { ${FOCUS} } .dev-cmd code { user-select: all; }
      .dev-ps { color: var(--al-muted); user-select: none; }
      ${showPanels('.dev-t', '.dev-cmd', 4)}
      .dev-log { display: grid; padding: .25rem 1.1rem 1.25rem; ${MONO} }
      .dev-log__l { display: block; min-height: 1.7em; overflow-wrap: anywhere; }
      .dev-log__ok b { color: var(--al-success); font-weight: 700; } .dev-log__dim { color: var(--al-muted); }
      .dev-cursor { display: inline-block; width: .6em; height: 1.1em; vertical-align: text-bottom; background: var(--al-fg); }
    `,
    motion: `
      .dev-win { animation: pop .7s ${EASE} both; }
      .dev-log__l { animation: rise .5s ${EASE} both; animation-delay: calc(.7s + var(--i, 0) * .3s); }
      .dev-cursor { animation: blink 1.1s steps(1) infinite; }
    `,
  },

  // 2 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-code-tabs', name: 'One call, in four languages',
    blurb: 'A point list and a link beside a dark code window with TypeScript, Python, Go and curl tabs. Each tab shows a real, coloured sample with line numbers that fade in one after another every time you switch.',
    tags: ['sdk', 'code', 'tabs', 'languages', 'example'],
    build: (c) => {
      const S = SAMPLES(T.brand);
      return h('section', {}, h('div.al-container.dev-ct', {},
        h('div.dev-ct__copy', {}, ...intro('SDKs', 1),
          h('ul.dev-ct__points', {}, [0, 1, 2].map((i) => { const f = T.feat(i); return h('li', {}, h('span.al-ico', {}, icon('check')), h('div', {}, h('b', {}, f.title), h('span', {}, f.body))); })),
          h('a.al-link', { href: '/docs/sdks' }, T.cta(1), icon('arrow-right'))),
        h('div.al-onphoto.dev-win', {}, bar('quickstart'),
          h('div.dev-tabs', { role: 'radiogroup', 'aria-label': 'Language' }, S.map(([name], i) => h('label.dev-t', {}, h('input.al-sr', { type: 'radio', name: c.id('lang'), value: slug(name), checked: i === 0 }), h('span', {}, name)))),
          h('div.dev-panes', {}, S.map(([name, src]) => h('pre.dev-pre.dev-pane', { tabindex: '0', role: 'region', 'aria-label': `${name} example` }, h('code', {}, code(src))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-ct { display: grid; gap: clamp(2rem, 5vw, 3.5rem); align-items: center; }
      @media (min-width: 60em) { .dev-ct { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); } }
      .dev-ct__copy { display: grid; gap: 1rem; justify-items: start; }
      .dev-ct__points { display: grid; gap: 1rem; margin: .5rem 0; padding: 0; list-style: none; }
      .dev-ct__points li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .85rem; align-items: start; }
      .dev-ct__points div { display: grid; gap: .15rem; } .dev-ct__points span:not(.al-ico) { color: var(--al-muted); }
      ${WIN} ${TABS} ${PRE} ${tokCss(SAMPLE_TEXT)}
      .dev-panes { display: block; } .dev-pane { display: none; min-height: 17rem; }
      ${showPanels('.dev-t', '.dev-pane', 4)}
    `,
    motion: `
      .dev-win { animation: pop .7s ${EASE} both; }
      .dev-ln { animation: fade .5s ease both; animation-delay: calc(.1s + var(--i, 0) * .06s); }
    `,
  },

  // 3 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-request-response', name: 'A request and its response, side by side',
    blurb: 'Two dark windows joined by a glowing wire: the HTTP request on the left, and on the right the 200 OK reply with timing and size. The reply writes itself a moment after the request, so the page tells the whole story.',
    tags: ['api', 'http', 'json', 'request', 'response'],
    build: () => h('section', {}, h('div.al-container.dev-rr', {},
      h('header.dev-rr__head', {}, ...intro('API', 0, 'api')),
      h('div.dev-rr__pair', {},
        h('div.al-onphoto.dev-win.dev-rr__req', {}, bar('Request', h('span.al-badge', {}, 'POST')),
          h('pre.dev-pre', { tabindex: '0', role: 'region', 'aria-label': 'Request' }, h('code', {}, code(REQ(T.brand))))),
        h('div.dev-rr__wire', { 'aria-hidden': 'true' }, h('span.dev-rr__line', {}), h('span.dev-rr__chip', {}, icon('arrow-right', { size: 16 }), '182 ms')),
        h('div.al-onphoto.dev-win.dev-rr__res', {}, bar('Response', h('span.al-badge.al-badge--success', {}, '200 OK'), h('span.dev-rr__meta', {}, '182 ms · 1.1 KB')),
          h('pre.dev-pre', { tabindex: '0', role: 'region', 'aria-label': 'Response' }, h('code', {}, code(RES(T.brand)))))))),
    css: `
      padding-block: var(--al-section-y);
      .dev-rr { display: grid; gap: clamp(2rem, 5vw, 3.5rem); }
      .dev-rr__head { display: grid; gap: .75rem; justify-items: center; max-width: 42rem; margin-inline: auto; text-align: center; }
      .dev-rr__pair { display: grid; gap: 0; align-items: stretch; }
      @media (min-width: 60em) { .dev-rr__pair { grid-template-columns: minmax(0, 1fr) 7rem minmax(0, 1fr); } }
      ${WIN} ${PRE} ${tokCss(RR_TEXT)}
      .dev-rr__req, .dev-rr__res { align-self: stretch; }
      .dev-rr__meta { display: none; margin-inline-start: auto; color: var(--al-muted); font: 600 .75rem / 1 var(--al-font-mono); white-space: nowrap; }
      @media (min-width: 40em) { .dev-rr__meta { display: block; } }
      .dev-bar .al-badge { flex: none; } .dev-bar .al-badge--success { background: color-mix(in oklab, var(--al-success) 22%, transparent); color: color-mix(in oklab, var(--al-success) 55%, var(--al-fg)); border-color: color-mix(in oklab, var(--al-success) 45%, transparent); }
      .dev-rr__wire { position: relative; display: grid; place-items: center; min-height: 5rem; }
      .dev-rr__line { position: absolute; inset-block: 0; inset-inline-start: 50%; inline-size: 2px; translate: -50% 0; overflow: hidden; background: var(--al-border-strong); }
      @media (min-width: 60em) { .dev-rr__wire { min-height: 0; } .dev-rr__line { inset: 50% 0 auto 0; block-size: 2px; inline-size: auto; translate: 0 -50%; } }
      .dev-rr__chip { position: relative; display: inline-flex; align-items: center; gap: .35rem; padding: .35rem .7rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); background: var(--al-bg); color: var(--al-fg); font: 700 .75rem / 1 var(--al-font-mono); }
      .dev-rr__chip .al-icon { color: var(--al-accent); rotate: 90deg; }
      @media (min-width: 60em) { .dev-rr__chip .al-icon { rotate: 0deg; } }
    `,
    motion: `
      .dev-rr__req .dev-ln { animation: fade .45s ease both; animation-delay: calc(var(--i, 0) * .09s); }
      .dev-rr__res .dev-ln { animation: fade .45s ease both; animation-delay: calc(1.3s + var(--i, 0) * .09s); }
      .dev-rr__res .al-badge { animation: pop .5s ${EASE} 1.2s both; }
      .dev-rr__line::after { content: ''; position: absolute; inset: 0 0 auto 0; block-size: 40%; background: linear-gradient(to bottom, transparent, var(--al-accent), transparent); animation: dev-rr-y 1.8s ease-in-out infinite; }
      @media (min-width: 60em) { .dev-rr__line::after { inset: 0 auto 0 0; block-size: auto; inline-size: 40%; background: linear-gradient(to right, transparent, var(--al-accent), transparent); animation-name: dev-rr-x; } }
      @keyframes dev-rr-y { from { translate: 0 -100%; } to { translate: 0 260%; } }
      @keyframes dev-rr-x { from { translate: -100% 0; } to { translate: 260% 0; } }
    `,
  },

  // 4 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-sdk-grid', name: 'SDK picker with filters',
    blurb: 'Eight language tiles, each with a monogram, a stable or beta badge, its install command (click to select it all) and a docs link. Server and Mobile chips filter the grid; the tiles that stay replay their entrance.',
    tags: ['sdk', 'languages', 'filter', 'install', 'grid'],
    build: (c) => {
      const b = slug(T.brand);
      const SDK = [['TS', 'TypeScript', 'server', 'Stable', `npm i @${b}/sdk`], ['Py', 'Python', 'server', 'Stable', `pip install ${b}`], ['Go', 'Go', 'server', 'Stable', `go get github.com/${b}/${b}-go`], ['Rb', 'Ruby', 'server', 'Stable', `gem install ${b}`],
        ['PHP', 'PHP', 'server', 'Beta', `composer require ${b}/sdk`], ['Rs', 'Rust', 'server', 'Beta', `cargo add ${b}`], ['Sw', 'Swift', 'mobile', 'Stable', 'Swift Package Manager'], ['Kt', 'Kotlin', 'mobile', 'Stable', 'Gradle and Maven']];
      const group = c.id('kind');
      return h('section', {}, h('div.al-container.dev-sd', {},
        h('header.dev-sd__head', {}, ...intro('SDKs', 4)),
        h('fieldset.dev-sd__filters', {}, h('legend.al-sr', {}, 'Show SDKs for'),
          [['All', 'all'], ['Server', 'server'], ['Mobile', 'mobile']].map(([label, v], i) => h('label.dev-f', {}, h('input.al-sr', { type: 'radio', name: group, value: v, checked: i === 0 }), h('span', {}, label)))),
        h('ul.dev-sd__grid', {}, SDK.map(([mono, name, kind, state, cmd], i) => h('li.al-card.dev-sdk', { 'data-k': kind, style: `--i:${i}` },
          h('div.dev-sdk__top', {}, h('span.dev-sdk__mono', { 'aria-hidden': 'true' }, mono), h('h3.dev-sdk__name', {}, name), h('span', { class: ['al-badge', state === 'Stable' && 'al-badge--success'] }, state)),
          h('code.dev-sdk__cmd', {}, cmd),
          h('a.al-link', { href: `/docs/sdks/${slug(name)}` }, 'Docs', icon('arrow-right')))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-sd { display: grid; gap: clamp(1.5rem, 4vw, 2.5rem); }
      .dev-sd__head { display: grid; gap: .75rem; justify-items: center; max-width: 42rem; margin-inline: auto; text-align: center; }
      .dev-sd__filters { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; margin: 0; padding: 0; border: 0; }
      .dev-f { position: relative; cursor: pointer; }
      .dev-f > span { display: inline-flex; align-items: center; min-height: 2.5rem; padding: 0 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius-chip); color: var(--al-muted); font-weight: 600; font-size: .875rem; transition: background-color .15s ease, color .15s ease, border-color .15s ease; }
      .dev-f:hover > span { color: var(--al-fg); } .dev-f input:checked + span { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); } .dev-f input:focus-visible + span { ${FOCUS} }
      .dev-sd__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 15rem), 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
      .dev-sdk { display: grid; gap: .75rem; align-content: start; padding: 1.25rem; transition: translate .2s ease, border-color .2s ease, box-shadow .2s ease; }
      .dev-sdk:hover { translate: 0 -3px; border-color: var(--al-accent); box-shadow: var(--al-shadow-sm); }
      .dev-sdk__mono { display: grid; place-items: center; inline-size: 2.5rem; block-size: 2.5rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); font: 800 .95rem / 1 var(--al-font-mono); }
      .dev-sdk__top { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: .75rem; }
      .dev-sdk__name { margin: 0; font-size: 1.0625rem; }
      .dev-sdk__cmd { display: block; padding: .6rem .75rem; border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-fg); font: .8125rem / 1.4 var(--al-font-mono); overflow-wrap: anywhere; user-select: all; }
      ${['server', 'mobile'].map((k, i) => `&:has(.dev-f:nth-of-type(${i + 2}) input:checked) .dev-sdk:not([data-k="${k}"]) { display: none; }`).join('\n')}
    `,
    motion: `
      .dev-sdk { animation: rise .6s ${EASE} both; animation-delay: calc(var(--i, 0) * .06s); }
    `,
  },

  // 5 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-changelog', name: 'Changelog with a growing timeline',
    blurb: 'A sticky heading and RSS link beside a timeline of four releases. Each has a version chip, a date, a title and a short list tagged New, Improved or Fixed. The line draws itself down the page and the releases rise in.',
    tags: ['changelog', 'releases', 'timeline', 'versions'],
    build: () => {
      const REL = [
        ['2.4.0', '2026-03-04', 'Mar 4, 2026', 'Comments on previews', [['New', 'Leave a comment on any element of a preview and it lands in the pull request.'], ['Improved', 'Build cache hits are three times faster on large repositories.'], ['Fixed', 'Preview links no longer expire after a force push.']]],
        ['2.3.2', '2026-02-18', 'Feb 18, 2026', 'Rollbacks in one command', [['New', 'rollback switches traffic to the last good build in under five seconds.'], ['Improved', 'Logs now show the commit that introduced an error.']]],
        ['2.3.0', '2026-02-02', 'Feb 2, 2026', 'Typed SDKs for Rust', [['New', 'A first class Rust SDK, generated from the same schema as the others.'], ['Fixed', 'Pagination cursors stay valid across regions.']]],
        ['2.2.0', '2026-01-14', 'Jan 14, 2026', 'Faster cold starts', [['Improved', 'Cold starts are 80 percent shorter in every region.'], ['Improved', 'Environment variables load once per instance and not once per request.']]],
      ];
      const kind = { New: 'al-badge--success', Improved: 'al-badge--accent', Fixed: 'al-badge--warning' };
      return h('section', {}, h('div.al-container.dev-cl', {},
        h('div.dev-cl__side', {}, ...intro('Changelog', 0, 'changelog'),
          h('a.al-btn.al-btn--secondary', { href: '/changelog.xml' }, icon('rss', { size: 16 }), 'Subscribe with RSS')),
        h('ol.dev-cl__feed', {}, REL.map(([v, date, label, title, items], i) => h('li.dev-rel', { style: `--i:${i}` },
          h('div.dev-rel__top', {}, h('code.dev-rel__ver', {}, `v${v}`), h('time.al-muted', { datetime: date }, label)),
          h('h3.dev-rel__title', {}, title),
          h('ul.dev-rel__list', {}, items.map(([k, t]) => h('li', {}, h('span', { class: ['al-badge', kind[k]] }, k), h('span', {}, t)))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-cl { display: grid; gap: clamp(2rem, 5vw, 3.5rem); align-items: start; }
      @media (min-width: 60em) { .dev-cl { grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); } .dev-cl__side { position: sticky; top: 6rem; } }
      .dev-cl__side { display: grid; gap: 1rem; justify-items: start; }
      .dev-cl__feed { position: relative; display: grid; gap: clamp(1.75rem, 4vw, 2.5rem); margin: 0; padding: 0 0 0 1.75rem; list-style: none; }
      .dev-cl__feed::before { content: ''; position: absolute; inset-block: .5rem 0; inset-inline-start: 0; inline-size: 2px; background: var(--al-border-strong); transform-origin: top; }
      .dev-rel { position: relative; display: grid; gap: .6rem; }
      .dev-rel::before { content: ''; position: absolute; inset-block-start: .45rem; inset-inline-start: -1.75rem; inline-size: .75rem; block-size: .75rem; translate: -.3125rem 0; border: 2px solid var(--al-accent); border-radius: 50%; background: var(--al-bg); }
      .dev-rel__top { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .85rem; }
      .dev-rel__ver { padding: .2rem .55rem; border-radius: var(--al-radius-sm); background: var(--al-accent-soft); color: var(--al-accent-ink); font: 700 .8125rem / 1.2 var(--al-font-mono); }
      .dev-rel__title { margin: 0; font-size: 1.25rem; }
      .dev-rel__list { display: grid; gap: .6rem; margin: 0; padding: 0; list-style: none; }
      .dev-rel__list li { display: grid; grid-template-columns: 5.25rem minmax(0, 1fr); gap: .75rem; align-items: start; color: var(--al-muted); }
      .dev-rel__list .al-badge { justify-self: start; }
    `,
    motion: `
      .dev-cl__feed::before { animation: dev-cl-grow 1.4s ${EASE} both; }
      .dev-rel { animation: rise .7s ${EASE} both; animation-delay: calc(.15s + var(--i, 0) * .18s); }
      @keyframes dev-cl-grow { from { scale: 1 0; } to { scale: 1 1; } }
    `,
  },

  // 6 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-benchmarks', name: 'Benchmarks as growing bars',
    blurb: 'Three cards (cold start, build time and bundle size) with horizontal bars that grow from the left when the section appears. The product bar is solid accent, the alternatives are quiet, and a footnote links to the method.',
    tags: ['benchmarks', 'performance', 'bars', 'comparison'],
    build: () => {
      const G = [['Cold start', 'milliseconds, lower is better', [['Ours', 38, 11], ['Alternative A', 210, 61], ['Alternative B', 340, 100]]], ['Build time', 'seconds, lower is better', [['Ours', 11, 15], ['Alternative A', 46, 63], ['Alternative B', 72, 100]]], ['Bundle size', 'kilobytes, lower is better', [['Ours', 14, 16], ['Alternative A', 39, 44], ['Alternative B', 88, 100]]]];
      return h('section', {}, h('div.al-container.dev-bm', {},
        h('header.dev-bm__head', {}, ...intro('Performance', 5)),
        h('div.dev-bm__grid', {}, G.map(([title, unit, rows], g) => h('article.al-card.dev-bm__card', { style: `--g:${g}` },
          h('h3.dev-bm__title', {}, title), h('p.al-muted.dev-bm__unit', {}, unit),
          h('ul.dev-bm__rows', {}, rows.map(([name, v, w], i) => h('li', { class: ['dev-bm__row', i === 0 && 'dev-bm__row--us'], style: `--i:${i}` },
            h('span.dev-bm__name', {}, i === 0 ? T.brand : name), h('span.dev-bm__track', {}, h('span.dev-bm__bar', { style: `--w:${w}%` })), h('b.dev-bm__val', {}, String(v)))))))),
        h('p.al-muted.dev-bm__note', {}, 'Median of 100 runs on a 2 vCPU runner. ', h('a.al-link', { href: '/docs/benchmarks' }, 'Read the method', icon('arrow-right')))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-bm { display: grid; gap: clamp(2rem, 5vw, 3rem); }
      .dev-bm__head { display: grid; gap: .75rem; justify-items: center; max-width: 42rem; margin-inline: auto; text-align: center; }
      .dev-bm__grid { display: grid; gap: 1rem; }
      @media (min-width: 60em) { .dev-bm__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .dev-bm__card { display: grid; gap: .35rem; align-content: start; padding: clamp(1.1rem, 3vw, 1.5rem); }
      .dev-bm__title { margin: 0; font-size: 1.125rem; } .dev-bm__unit { margin: 0 0 .75rem; font-size: .875rem; }
      .dev-bm__rows { display: grid; gap: .9rem; margin: 0; padding: 0; list-style: none; }
      .dev-bm__row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: .25rem .75rem; align-items: center; }
      .dev-bm__name { grid-column: 1 / -1; color: var(--al-muted); font-size: .875rem; } .dev-bm__row--us .dev-bm__name { color: var(--al-fg); font-weight: 700; }
      .dev-bm__track { display: block; block-size: .75rem; border-radius: var(--al-radius-chip); background: var(--al-surface-2); overflow: hidden; }
      .dev-bm__bar { display: block; inline-size: var(--w); block-size: 100%; border-radius: var(--al-radius-chip); background: var(--al-border-strong); transform-origin: left; } .dev-bm__row--us .dev-bm__bar { background: var(--al-accent); }
      .dev-bm__val { font: 700 .9375rem / 1 var(--al-font-mono); font-variant-numeric: tabular-nums; }
      .dev-bm__note { margin: 0; text-align: center; font-size: .875rem; }
    `,
    motion: `
      .dev-bm__card { animation: rise .7s ${EASE} both; animation-delay: calc(var(--g, 0) * .12s); }
      .dev-bm__bar { animation: grow-x 1.1s ${EASE} both; animation-delay: calc(.35s + var(--g, 0) * .12s + var(--i, 0) * .14s); }
    `,
  },

  // 7 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-live-feed', name: 'A live event feed that never stops',
    blurb: 'Copy and three headline figures beside a dark window where deploys, requests, webhooks and one failed build scroll past on a loop, each with a time, a status dot and a name. It pauses when you point at it.',
    tags: ['logs', 'events', 'feed', 'observability', 'loop'],
    build: () => {
      const b = slug(T.brand);
      const EV = [['09:41:07', 'ok', 'deploy.ready', `storefront · ${b}.app`], ['09:41:06', 'ok', 'build.finished', '11.2 s · 3 regions'], ['09:40:58', 'ok', 'request', 'GET /v1/charges 200 · 38 ms'], ['09:40:51', 'warn', 'latency.high', 'p99 120 ms in eu-west'], ['09:40:44', 'ok', 'webhook.delivered', 'invoice.paid → billing'], ['09:40:31', 'err', 'build.failed', 'Type error in checkout.ts'], ['09:40:12', 'ok', 'rollback.complete', 'Traffic restored in 4.8 s'], ['09:39:58', 'ok', 'preview.created', 'feat/new-checkout']];
      const row = (e) => h('li', { class: ['dev-ev', e[1] !== 'ok' && `dev-ev--${e[1]}`] },
        h('time.dev-ev__time', {}, e[0]), h('span.dev-ev__dot', { 'aria-hidden': 'true' }), h('b.dev-ev__name', {}, e[2]), h('span.dev-ev__meta', {}, e[3]));
      return h('section', {}, h('div.al-container.dev-lf', {},
        h('div.dev-lf__copy', {}, ...intro('Observability', 0, 'observe'),
          h('dl.dev-lf__stats', {}, [0, 1, 2].map((i) => { const s = T.stat(i); return h('div', {}, h('dd', {}, s.v), h('dt.al-muted', {}, s.l)); }))),
        h('div.al-onphoto.dev-win', {}, bar('events · live', h('span.dev-lf__live', {}, h('i', {}), 'Live')),
          h('div.dev-feed', {}, h('ul.dev-feed__list', { role: 'list' }, EV.map((e) => row(e)), h('li.dev-feed__dup', { 'aria-hidden': 'true' }, h('ul', {}, EV.map((e) => row(e)))))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-lf { display: grid; gap: clamp(2rem, 5vw, 3.5rem); align-items: center; }
      @media (min-width: 60em) { .dev-lf { grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr); } }
      .dev-lf__copy { display: grid; gap: 1rem; justify-items: start; }
      .dev-lf__stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; width: 100%; margin: .75rem 0 0; padding-top: 1.25rem; border-top: var(--al-hair) solid var(--al-border); }
      .dev-lf__stats div { display: flex; flex-direction: column-reverse; gap: .25rem; } .dev-lf__stats dd { margin: 0; font: var(--al-h-weight) clamp(1.5rem, 4vw, 2.25rem) / 1 var(--al-font-display); letter-spacing: var(--al-h-track); } .dev-lf__stats dt { font-size: .8125rem; }
      ${WIN}
      .dev-lf__live { display: inline-flex; align-items: center; gap: .4rem; margin-inline-start: auto; color: var(--al-success); font: 700 .75rem / 1 var(--al-font-mono); } .dev-lf__live i { inline-size: .5rem; block-size: .5rem; border-radius: 50%; background: var(--al-success); }
      .dev-feed { position: relative; block-size: 20rem; overflow: hidden; mask-image: linear-gradient(to bottom, transparent, var(--al-fg) 12%, var(--al-fg) 88%, transparent); }
      .dev-feed__list, .dev-feed__dup ul { display: grid; margin: 0; padding: 0; list-style: none; } .dev-feed__dup { display: contents; }
      .dev-ev { display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: .15rem .75rem; align-items: baseline; padding: .7rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); font: .8125rem / 1.5 var(--al-font-mono); }
      .dev-ev__time { color: var(--al-muted); } .dev-ev__dot { inline-size: .5rem; block-size: .5rem; border-radius: 50%; background: var(--al-success); align-self: center; } .dev-ev--warn .dev-ev__dot { background: var(--al-warning); } .dev-ev--err .dev-ev__dot { background: var(--al-danger); }
      .dev-ev__name { color: var(--al-fg); font-weight: 700; } .dev-ev--err .dev-ev__name { color: color-mix(in oklab, var(--al-danger) 60%, var(--al-fg)); }
      .dev-ev__meta { grid-column: 3; color: var(--al-muted); overflow-wrap: anywhere; }
    `,
    motion: `
      .dev-win { animation: pop .7s ${EASE} both; }
      .dev-feed > .dev-feed__list { animation: dev-feed 22s linear infinite; }
      .dev-feed:hover > .dev-feed__list { animation-play-state: paused; }
      .dev-lf__live i { animation: pulse 1.4s ease-in-out infinite; }
      @keyframes dev-feed { from { translate: 0 0; } to { translate: 0 -50%; } }
    `,
  },

  // 8 ---------------------------------------------------------------------------------------------------------------------------------
  {
    id: 'developers-status-uptime', name: 'Status board with an uptime strip',
    blurb: 'An all systems operational banner with a pulsing dot, a sixty day uptime strip where each day is a bar (two amber ones mark small incidents), and a service list with status badges and uptime figures.',
    tags: ['status', 'uptime', 'reliability', 'trust'],
    build: () => {
      const DAYS = Array.from({ length: 60 }, (_, i) => i);
      const BAD = { 14: 'Degraded for 12 minutes', 43: 'Degraded for 7 minutes' };
      const SVC = [['API', '99.99%'], ['Dashboard', '99.98%'], ['Webhooks', '99.99%'], ['Edge network', '100%'], ['Build pipeline', '99.97%']];
      return h('section', {}, h('div.al-container.dev-up', {},
        h('header.dev-up__head', {}, ...intro('Status', 0, 'status')),
        h('div.al-card.dev-up__card', {},
          h('div.dev-up__banner', {}, h('span.dev-up__dot', { 'aria-hidden': 'true' }, h('i', {})), h('div', {}, h('b', {}, 'All systems operational'), h('span.al-muted', {}, 'Updated a minute ago'))),
          h('div.dev-up__strip', { role: 'img', 'aria-label': 'Uptime over the last 60 days: two short incidents, otherwise 100 percent' },
            DAYS.map((i) => h('i', { class: [BAD[i] && 'dev-up__bad'], title: BAD[i] || 'No incidents', style: `--i:${i}` }))),
          h('div.dev-up__legend', {}, h('span.al-muted', {}, '60 days ago'), h('span.al-muted', {}, '99.99% uptime'), h('span.al-muted', {}, 'Today')),
          h('ul.dev-up__list', {}, SVC.map(([name, pct], i) => h('li', { style: `--i:${i}` }, h('span.dev-up__name', {}, name), h('span.al-badge.al-badge--success', {}, icon('circle-check', { size: 14 }), 'Operational'), h('b.dev-up__pct', {}, pct)))))));
    },
    css: `
      padding-block: var(--al-section-y);
      .dev-up { display: grid; gap: clamp(2rem, 5vw, 3rem); }
      .dev-up__head { display: grid; gap: .75rem; justify-items: center; max-width: 42rem; margin-inline: auto; text-align: center; }
      .dev-up__card { display: grid; gap: 1.25rem; width: min(100%, 52rem); margin-inline: auto; padding: clamp(1.1rem, 3vw, 1.75rem); }
      .dev-up__banner { display: flex; align-items: center; gap: .85rem; } .dev-up__banner div { display: grid; gap: .1rem; }
      .dev-up__dot { position: relative; display: grid; place-items: center; inline-size: 1.5rem; block-size: 1.5rem; } .dev-up__dot i { position: relative; inline-size: .75rem; block-size: .75rem; border-radius: 50%; background: var(--al-success); }
      .dev-up__dot::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: color-mix(in oklab, var(--al-success) 35%, transparent); }
      .dev-up__strip { display: grid; grid-template-columns: repeat(60, minmax(0, 1fr)); gap: 2px; block-size: 3rem; align-items: stretch; }
      .dev-up__strip i { display: block; border-radius: var(--al-radius-sm); background: var(--al-success); transform-origin: bottom; } .dev-up__strip .dev-up__bad { background: var(--al-warning); }
      .dev-up__legend { display: flex; justify-content: space-between; gap: 1rem; font-size: .8125rem; }
      .dev-up__list { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); }
      .dev-up__list li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: .75rem; align-items: center; padding-block: .85rem; border-bottom: var(--al-hair) solid var(--al-border); }
      .dev-up__name { font-weight: 600; } .dev-up__pct { min-width: 4rem; text-align: end; font: 700 .9375rem / 1 var(--al-font-mono); font-variant-numeric: tabular-nums; }
    `,
    motion: `
      .dev-up__strip i { animation: dev-up-bar .5s ${EASE} both; animation-delay: calc(var(--i, 0) * 14ms); }
      .dev-up__dot::before { animation: ping 2s ease-out infinite; }
      .dev-up__list li { animation: rise .6s ${EASE} both; animation-delay: calc(.5s + var(--i, 0) * .08s); }
      @keyframes dev-up-bar { from { scale: 1 0; opacity: 0; } to { scale: 1 1; opacity: 1; } }
    `,
  },
];
