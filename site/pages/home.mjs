// The home page. Route: /
import { el, ico, fmt, copyText } from '../util.mjs';
import { href } from '../router.mjs';
import { SITE } from '../config.mjs';
import { LAYOUTS, FAMILIES, GROUPS, STYLES, totalDesigns, build, getLayout, promptFor } from '../../src/engine/index.mjs';
import { thumb } from '../ui/preview.mjs';
import { codeBlock } from '../ui/code.mjs';
import { langSlider, langsFor, codeFor, setLang, langLabel, slide } from '../ui/langs.mjs';

// The demo shows real output of the engine. HTML is deliberately not in this list: the home page leads with the frameworks.
const DEMO_LANGS = langsFor(false).filter((l) => l.id !== 'html');
const DEMOS = [
  { label: 'Hero', id: 'hero-centered', style: 'editorial', mode: 'light' },
  { label: 'Pricing', id: 'pricing-tiers-toggle', style: 'bento', mode: 'light' },
  { label: 'Sign in', id: 'auth-login-card', style: 'soft', mode: 'dark' },
  { label: 'Stats', id: 'stats-trend-cards', style: 'plain', mode: 'dark' },
  { label: 'App screen', id: 'mobile-home-feed', style: 'pulse', mode: 'light' },
].filter((d) => getLayout(d.id));

const STACK = ['nav-simple', 'hero-centered', 'features-grid', 'pricing-tiers-toggle'].filter((id) => getLayout(id));
const step = (icon, title, body) => el('li.home-step', el('span.home-step__ico', ico(icon, 22)), el('h3.h4', title), el('p.muted', body));

export default function home() {
  let alive = true, timer = 0, touched = false, cur = 0, lang = DEMO_LANGS[0].id, visible = true;
  const total = totalDesigns();
  const live = FAMILIES.filter((f) => LAYOUTS.some((l) => l.family === f.id)).length;

  // ---- hero ---------------------------------------------------------------------------------------------------------------
  const hero = el('section.home-hero.container',
    el('p.eyebrow', 'Free and open source, MIT'),
    el('h1.home-h1', 'Interface components you can copy in any language.'),
    el('p.lead', 'Responsive sections, software screens and app screens, each in light and dark. Preview them, restyle them, then copy the code for React, Next.js, Svelte, PHP, Rust or Web Components, or the prompt that rebuilds them with AI.'),
    el('div.home-cta', el('a.btn.btn--primary.btn--lg', { href: href('/library') }, 'Browse the library', ico('arrow-right', 18)), el('a.btn.btn--lg', { href: href('/generator') }, ico('wand-sparkles', 18), 'Generate a whole website')),
    el('ul.home-facts', { 'aria-label': 'The library in numbers' },
      [[fmt(total), 'designs'], [fmt(LAYOUTS.length), 'layouts'], [String(STYLES.length), 'styles, light and dark'], [fmt(FAMILIES.length), 'categories'], ['7', 'code languages']].map(([n, t]) => el('li', el('b', n), el('span', t)))));

  // ---- live demo: code on the left (language slider), preview on the right ------------------------------------------------------
  const codeBox = codeBlock({ files: [], active: 0 });
  codeBox.el.style.setProperty('--code-max', '25rem');
  const previewHost = el('div.home-demo__view');
  const openLink = el('a.btn.btn--sm.btn--ghost', { href: href('/c/' + DEMOS[0].id) }, 'Open this component', ico('arrow-right', 15));
  const slider = langSlider({ items: DEMO_LANGS, value: lang, onChange: (id, dir) => { touch(); lang = id; setLang(id); drawCode(dir); } });
  const chips = el('div.home-demo__chips', { role: 'tablist', 'aria-label': 'Example component' });
  function drawChips() {
    chips.replaceChildren(...DEMOS.map((d, i) => el('button.chip', { type: 'button', role: 'tab', class: { 'is-on': i === cur }, 'aria-selected': String(i === cur), onclick: () => { touch(); cur = i; drawDemo(); } }, d.label)));
  }
  async function drawCode(dir = 0) {
    const d = DEMOS[cur], token = (drawCode.t = (drawCode.t || 0) + 1);
    let files;
    try { files = await codeFor(build(d.id, { key: `${d.style}-${d.mode}`, copy: 'lorem', brand: 'Brand' }), lang); } catch (e) { files = [{ name: 'error.txt', lang: 'plain', code: String((e && e.message) || e) }]; }
    if (token !== drawCode.t || !alive) return;
    codeBox.set(files, 0);
    const pre = codeBox.el.querySelector('.code__pre'), at = files[0].code.split('\n').findIndex((l) => /#\[component\]|^class\s/.test(l));
    if (pre) pre.scrollTop = at > 0 ? at * 21 : 0;   // Rust and Web Components start with CSS: scroll to the part that is the component
    if (dir) slide(codeBox.el, dir);
  }
  function drawDemo() {
    const d = DEMOS[cur], l = getLayout(d.id);
    drawChips(); slider.set(lang);
    openLink.setAttribute('href', href('/c/' + d.id));
    previewHost.replaceChildren(el('div.home-demo__stage', { class: { 'is-phone': !!(l && FAMILIES.find((f) => f.id === l.family) || {}).native } },
      thumb({ id: d.id, key: `${d.style}-${d.mode}`, copy: 'sample', brand: 'Brand' })));
    drawCode();
  }
  function touch() { touched = true; clearInterval(timer); }
  function tick() {
    if (touched || !visible || document.hidden) return;
    const i = DEMO_LANGS.findIndex((l) => l.id === lang);
    if (i === DEMO_LANGS.length - 1) { cur = (cur + 1) % DEMOS.length; lang = DEMO_LANGS[0].id; drawDemo(); } else { lang = DEMO_LANGS[i + 1].id; slider.set(lang); drawCode(1); }
  }
  const demo = el('section.home-demo.container.container--wide', { 'aria-label': 'Live example' },
    el('div.home-demo__top', chips, openLink),
    el('div.home-demo__grid', el('div.home-demo__code', el('div.home-demo__lang', slider), codeBox.el), previewHost));
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { visible = es.some((e) => e.isIntersecting); }, { threshold: 0.15 }) : null;
  if (io) io.observe(demo);
  if (DEMOS.length) { drawDemo(); timer = setInterval(tick, 3600); }

  // ---- how it works ------------------------------------------------------------------------------------------------------------
  const how = el('section.section.container', { 'aria-labelledby': 'home-how' },
    el('div.home-head', el('p.eyebrow', 'How it works'), el('h2.h2#home-how', 'Pick it, make it yours, copy it.')),
    el('ol.home-steps',
      step('search', 'Find the design', 'Search by what you need or browse every category. Each design previews live at phone, tablet and laptop widths.'),
      step('palette', 'Make it yours', 'Choose a style, a colorway, your fonts and corner radius. Animated components keep both copies in the code, static and moving.'),
      step('code-xml', 'Copy the code or the prompt', 'Get React, Next.js, Svelte, PHP, Rust or Web Components. App screens also export to React Native and Flutter.')));

  // ---- categories --------------------------------------------------------------------------------------------------------------
  const cats = el('section.section.section--sunk', { 'aria-labelledby': 'home-cats' }, el('div.container',
    el('div.home-head', el('p.eyebrow', 'Categories'), el('h2.h2#home-cats', `${fmt(FAMILIES.length)} categories, from navigation bars to mobile banking.`),
      el('p.lead', `${fmt(live)} have designs today and the rest are on the way. Each group has its own corner of the library.`)),
    el('ul.home-groups', GROUPS.map((g) => {
      const fams = FAMILIES.filter((f) => f.group === g.id), n = LAYOUTS.filter((l) => fams.some((f) => f.id === l.family)).length;
      return el('li', el('a.card.card--link.card--pad.home-group', { href: href('/library', { group: g.id }) }, el('span.home-group__ico', ico(g.icon, 22)),
        el('h3.h4', g.name), el('p.muted', g.blurb), el('span.home-group__meta', `${fams.length} categories`, n ? ` · ${fmt(n)} layout${n === 1 ? '' : 's'}` : ' · coming soon')));
    }))));

  // ---- generator ---------------------------------------------------------------------------------------------------------------
  const stack = el('div.home-page', { 'aria-hidden': 'true' }, el('div.home-page__bar', el('i'), el('i'), el('i')),
    el('div.home-page__body', STACK.map((id) => thumb({ id, key: 'editorial-light', copy: 'sample', brand: 'Brand' }))));
  const gen = el('section.section.container', { 'aria-labelledby': 'home-gen' }, el('div.home-split',
    el('div.home-split__text', el('p.eyebrow', 'Website generator'), el('h2.h2#home-gen', 'A whole website in about twenty seconds.'),
      el('p.lead', 'Name it, pick the sections or press random, choose light, dark or both, and download a zip you can unzip and run. It includes a README for the language you picked.'),
      el('ul.home-ticks', ['Reorder, swap or remove any section', 'React, Next.js, Svelte, PHP, Rust or Web Components', 'Optional sign-in pages with a small backend', 'Phone apps export to React Native and Flutter'].map((t) => el('li', ico('check', 18), t))),
      el('div.home-cta', el('a.btn.btn--primary', { href: href('/generator') }, ico('wand-sparkles', 16), 'Open the generator'), el('a.btn', { href: href('/generator', { random: '1' }) }, ico('dices', 16), 'Surprise me'))),
    stack));

  // ---- prompts and API ---------------------------------------------------------------------------------------------------------------
  let promptSample = '';
  try { promptSample = promptFor(build('pricing-tiers-toggle', { key: 'bento-light', copy: 'lorem', brand: 'Brand' }), { target: 'react', level: 'short' }).split('\n').slice(0, 15).join('\n'); } catch (e) { /* the sample is optional */ }
  const base = SITE.url.replace(/\/$/, '');
  const curl = `curl "${base}/api/v1/components/hero-centered/code?target=svelte&style=editorial&mode=dark"`;
  const cli = 'npx anotherlibrary add hero-centered --target react --style editorial';
  const snip = (title, text, msg) => el('div.home-snip', el('div.home-snip__bar', el('b', title), el('button.btn.btn--sm.btn--ghost', { type: 'button', onclick: () => copyText(text, msg) }, ico('copy', 14), 'Copy')), el('pre', el('code', text)));
  const tools = el('section.section.section--sunk', { 'aria-labelledby': 'home-tools' }, el('div.container',
    el('div.home-head', el('p.eyebrow', 'For people and for AI'), el('h2.h2#home-tools', 'Every component has a prompt and an API.')),
    el('div.home-duo',
      el('div.card.card--pad.home-tool', el('h3.h3', ico('message-square', 22), 'A prompt that rebuilds it'),
        el('p.muted', 'Each component comes with a generated prompt: intent, design tokens, structure, responsive rules and an acceptance checklist. Paste it into any AI coding tool. The Exact level includes the reference code.'),
        promptSample ? snip('Short prompt, first lines', promptSample, 'Copied') : null),
      el('div.card.card--pad.home-tool', el('h3.h3', ico('terminal', 22), 'An API and a command line'),
        el('p.muted', 'Call any component from your own tools. Static hosts serve the catalog as JSON, and the Node server returns code and prompts for any style, mode and language.'),
        snip('HTTP', curl, 'Copied'), snip('Command line', cli, 'Copied')))));

  // ---- open source ---------------------------------------------------------------------------------------------------------------
  const band = el('section.home-band', el('div.container.home-band__in',
    el('div', el('h2.h2', 'Free, open source, yours to change.'), el('p.lead', `${SITE.name} is MIT licensed. Use it in personal and commercial work, and help it grow. The designs are original and compiled with Claude; read the credits for the full declaration.`)),
    el('div.home-cta', el('a.btn.btn--primary.btn--lg', { href: SITE.repo, target: '_blank', rel: 'noopener' }, ico('code-xml', 18), 'Source on GitHub'), el('a.btn.btn--lg.btn--ghost', { href: href('/contribute') }, 'Contribute'), el('a.btn.btn--lg.btn--ghost', { href: href('/credits') }, 'Credits')),
    el('p.home-dial', 'Taste dial: refined. ', el('a', { href: href('/c/hero-centered', { slop: '1' }) }, 'Need slop? There is a switch for that.'))));

  const root = el('div.home', hero, demo, how, cats, gen, tools, band);
  return {
    el: root,
    title: `${SITE.name}: free interface components for React, Next.js, Svelte, PHP, Rust and Web Components`,
    description: `${fmt(total)} responsive designs for websites, software and mobile apps in ${STYLES.length} styles, light and dark. Copy the code in your language or the AI prompt that rebuilds it. Free and open source (MIT).`,
    destroy() { alive = false; clearInterval(timer); if (io) io.disconnect(); },
  };
}
