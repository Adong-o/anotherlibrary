// Docs: a menu of topics on the left, one article on the right. Content lives in site/data/docs.mjs.
import { el, ico, copyText } from '../util.mjs';
import { href } from '../router.mjs';
import { TOPICS, GROUPS, topicBySlug } from '../data/docs.mjs';
import { highlight } from '../ui/code.mjs';

const HL = { js: 'js', json: 'js', html: 'html', css: 'css', jsx: 'jsx', svelte: 'svelte', php: 'php', rust: 'rust' };

/** Turn the static article HTML into a living one: app links, highlighted code with copy buttons. */
function enhance(root) {
  for (const a of root.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href');
    if (/^(https?:|mailto:|#)/.test(h)) { if (/^https?:/.test(h)) { a.target = '_blank'; a.rel = 'noopener'; } continue; }
    a.setAttribute('href', href('/' + h.replace(/^\/+|\/+$/g, '').replace(/^$/, '')));
  }
  for (const pre of root.querySelectorAll('pre')) {
    const c = pre.querySelector('code');
    if (!c) continue;
    const text = c.textContent, lang = ((c.className.match(/lang-(\w+)/) || [])[1]) || 'plain';
    c.innerHTML = highlight(text, HL[lang] || 'plain');
    const wrap = el('div.doc-code', el('span.doc-code__lang', lang === 'plain' ? 'text' : lang),
      el('button.btn.btn--sm.btn--ghost.doc-code__copy', { type: 'button', 'aria-label': 'Copy code', onclick: () => copyText(text) }, ico('copy', 14), 'Copy'));
    pre.replaceWith(wrap); wrap.append(pre);
  }
  for (const t of root.querySelectorAll('.doc-table')) t.setAttribute('tabindex', '0');
}

export default function page({ params }) {
  const topic = params.topic ? topicBySlug(params.topic) : null;
  const menu = el('nav.docs-nav', { 'aria-label': 'Documentation' }, GROUPS.map((g) => el('div.docs-nav__group', el('h2', g),
    el('ul', TOPICS.filter((t) => t.group === g).map((t) => el('li', el('a', { href: href(`/docs/${t.slug}`), 'aria-current': topic && topic.slug === t.slug ? 'page' : false }, t.title)))))));
  const mobile = el('details.docs-menu', el('summary', ico('menu', 16), el('span', topic ? topic.title : 'All topics')), menu.cloneNode(true));

  let main;
  if (!topic) {
    main = el('div.docs-main',
      params.topic ? el('div', el('h1.h2', 'That topic does not exist'), el('p.muted', 'Pick one from the list.')) : el('header.page__head', el('p.eyebrow', 'Docs'), el('h1.h1', 'Everything you need to use it.'),
        el('p.lead', 'Copy a component, change its look, build a whole site, call the API. Short guides, no filler.')),
      GROUPS.map((g) => el('section.page__sec', el('h2.h4', g), el('div.docs-cards', TOPICS.filter((t) => t.group === g).map((t) => el('a.card.docs-card', { href: href(`/docs/${t.slug}`) }, el('b', t.title), el('span.muted', t.description)))))));
  } else {
    const i = TOPICS.indexOf(topic), prev = TOPICS[i - 1], next = TOPICS[i + 1];
    const body = el('div.prose', { html: topic.body });
    enhance(body);
    const nav = (t, dir) => t ? el('a.card.docs-pn' + (dir > 0 ? '.is-next' : ''), { href: href(`/docs/${t.slug}`) }, el('span.muted', dir > 0 ? 'Next' : 'Previous'), el('b', t.title)) : el('span');
    main = el('article.docs-main',
      el('header.docs-head', el('p.eyebrow', topic.group), el('h1.h1', topic.title), el('p.lead', topic.description)),
      body, el('div.docs-pn-row', nav(prev, -1), nav(next, 1)));
  }
  return {
    title: topic ? topic.title + ' (docs)' : 'Docs',
    description: topic ? topic.description : 'How to copy components, change colors and fonts, use the exported code in your stack, call the API and deploy.',
    el: el('div.container.container--wide.docs', mobile, el('aside.docs-side', menu), main),
  };
}
