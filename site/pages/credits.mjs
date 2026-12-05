// Credits and declaration: what this project is, who made it, what it stands on.
import { el, ico } from '../util.mjs';
import { href } from '../router.mjs';
import { SITE } from '../config.mjs';
import { totalDesigns, LAYOUTS, STYLES, contributorsOf } from '../../src/engine/index.mjs';
import { AUTHOR, DECLARATION, FONTS, TOOLS, STANDARDS } from '../data/credits.mjs';

const ext = (h, children) => el('a', { href: h, target: '_blank', rel: 'noopener' }, children);

export default function page() {
  const L = SITE.links;
  const links = [['globe', L.portfolio], ['at-sign', L.x], ['code-xml', L.github], ['mail', L.email]];
  return {
    title: 'Credits and declaration',
    el: el('div.container.container--narrow.page',
      el('header.page__head', el('p.eyebrow', 'Credits and declaration'), el('h1.h1', 'Who made this, and what it stands on.'),
        el('p.lead', `${SITE.name} is free and open source. This page says plainly where the designs come from, how they are counted and what we use.`)),
      el('section.page__sec', el('h2.h3', 'Made by'),
        el('div.credit-author', el('div.credit-author__mark', { 'aria-hidden': 'true' }, AUTHOR.name.slice(0, 1)),
          el('div', el('b', AUTHOR.name), el('p.muted', AUTHOR.role))),
        el('ul.linklist', links.map(([i, l]) => el('li', ext(l.href, [ico(i, 17), el('span', l.label)]))))),
      el('section.page__sec', el('h2.h3', 'Contributors'),
        contributorsOf(LAYOUTS).length
          ? el('ul.credit-list', contributorsOf(LAYOUTS).map((c) => el('li', el('div', c.url ? ext(c.url, el('b', c.name)) : el('b', c.name), el('span.muted', ` ${c.designs.length} design${c.designs.length === 1 ? '' : 's'}`)))))
          : el('p', 'No contributed designs yet. Every design file carries its designer\'s name, so yours would appear here. ', el('a', { href: href('/contribute') }, 'Add one')),
        el('p.muted', 'There is no database: names live in the design files themselves.')),
      el('section.page__sec', el('h2.h3', 'Declaration'),
        el('div.decl', DECLARATION.map((d, i) => el('article.decl__item', el('span.decl__n', String(i + 1).padStart(2, '0')), el('div', el('h3', d.h), el('p', d.p)))))),
      el('section.page__sec', el('h2.h3', 'The numbers'),
        el('p', `Right now: ${LAYOUTS.length} layouts × ${STYLES.length} styles × 2 modes = `, el('b', totalDesigns().toLocaleString('en-US')), ' designs. ', el('a', { href: href('/docs/counting') }, 'How designs are counted'), '.')),
      el('section.page__sec', el('h2.h3', 'Fonts'),
        el('p', `${FONTS.families.length} families, all under the ${FONTS.license}, served through ${FONTS.via}.`),
        el('p.chips-text', FONTS.families.map((f) => el('span.tag', f)))),
      el('section.page__sec', el('h2.h3', 'Tools and icons'),
        el('ul.credit-list', TOOLS.map((t) => el('li', el('div', ext(t.href, el('b', t.name)), el('span.muted', ` ${t.what}`)), el('span.tag', t.license))))),
      el('section.page__sec', el('h2.h3', 'Standards we follow'),
        el('ul.credit-list', STANDARDS.map((t) => el('li', el('div', ext(t.href, el('b', t.name)), el('span.muted', ` ${t.what}`)))))),
      el('section.page__sec.page__cta', el('h2.h3', 'Found a problem, or want to add something?'),
        el('p', 'Open an issue or send a pull request. The guide is short.'),
        el('div.page__btns', el('a.btn.btn--primary', { href: href('/contribute') }, 'Contribute'), el('a.btn.btn--ghost', { href: `mailto:${L.email.label}` }, ico('mail', 16), 'Email us')))),
  };
}
