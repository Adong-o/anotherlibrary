// The frame around every page: skip link, header, <main>, footer.
//   const shell = buildShell();  app.append(...shell.nodes);  shell.outlet  shell.setActive(path)
import { el, ico, fmt } from '../util.mjs';
import { SITE } from '../config.mjs';
import { href } from '../router.mjs';
import { LAYOUTS, STYLES } from '../../src/engine/index.mjs';

const NAV = [
  { path: '/library', label: 'Library' },
  { path: '/generator', label: 'Generator' },
  { path: '/icons', label: 'Icons' },
  { path: '/auth-kit', label: 'Auth kit' },
  { path: '/docs', label: 'Docs' },
  { path: '/contribute', label: 'Contribute' },
];

const MARK = '<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true" focusable="false"><rect width="64" height="64" rx="16" class="mark__bg"/><rect x="12" y="22" width="9" height="28" rx="2.5" class="mark__fg"/><rect x="24" y="14" width="9" height="36" rx="2.5" class="mark__fg"/><rect x="44" y="17" width="9" height="33" rx="2.5" transform="rotate(-14 44 50)" class="mark__acc"/></svg>';

// One uniform, single-weight wordmark (weight and size live in .brand in site/css/ui.css).
export const brandLink = () => el('a.brand', { href: href('/'), 'aria-label': `${SITE.name}, home` }, el('span.brand__mark', { html: MARK }), el('span.brand__name', SITE.name));

const personal = [
  { key: 'portfolio', icon: 'globe' },
  { key: 'x', icon: 'at-sign' },
  { key: 'github', icon: 'code-xml' },
  { key: 'email', icon: 'mail' },
];

export function personalLinks(cls = 'plinks') {
  return el('ul', { class: cls }, personal.map((p) => {
    const l = SITE.links[p.key];
    return el('li', el('a', { href: l.href, rel: 'noopener', ...(p.key === 'email' ? {} : { target: '_blank' }) }, ico(p.icon, 16), el('span', l.label)));
  }));
}

export function buildShell() {
  const links = NAV.map((n) => el('a', { href: href(n.path), 'data-path': n.path }, n.label));
  const menu = el('details.hmenu', el('summary', { 'aria-label': 'Menu' }, el('span.hmenu__open', ico('menu', 20)), el('span.hmenu__close', ico('x', 20))),
    el('div.hmenu__sheet', el('nav', { 'aria-label': 'Mobile' }, NAV.map((n) => el('a', { href: href(n.path), 'data-path': n.path, onclick: () => menu.removeAttribute('open') }, n.label))),
      el('a.btn.btn--primary.btn--block', { href: href('/generator'), onclick: () => menu.removeAttribute('open') }, ico('wand-sparkles', 16), 'Generate a website')));
  const header = el('header.site-header', el('div.container.site-header__in',
    brandLink(),
    el('nav.hnav', { 'aria-label': 'Primary' }, links),
    el('div.site-header__end',
      el('a.btn.btn--primary.btn--sm.hide-sm', { href: href('/generator') }, ico('wand-sparkles', 15), 'Generate a site'),
      menu)));

  const total = LAYOUTS.length * STYLES.length * 2;
  const footer = el('footer.site-footer', el('div.container',
    el('div.foot-grid',
      el('div.foot-about', brandLink(),
        el('p.muted', SITE.tagline + '. Free to use, copy and change.'),
        el('p.foot-count', el('b', fmt(total)), ' ready-made designs from ', el('b', fmt(LAYOUTS.length)), ' layouts and ', el('b', String(STYLES.length)), ' styles, each in light and dark.')),
      el('nav.foot-col', { 'aria-label': 'Explore' }, el('h2.foot-h', 'Explore'),
        el('a', { href: href('/library') }, 'Component library'), el('a', { href: href('/icons') }, 'Icons'), el('a', { href: href('/generator') }, 'Website generator'), el('a', { href: href('/auth-kit') }, 'Auth kit'), el('a', { href: href('/docs') }, 'Docs')),
      el('nav.foot-col', { 'aria-label': 'Project' }, el('h2.foot-h', 'Project'),
        el('a', { href: href('/credits') }, 'Credits and declaration'), el('a', { href: href('/contribute') }, 'Contribute'), el('a', { href: href('/check') }, 'Design checker'), el('a', { href: SITE.repo, target: '_blank', rel: 'noopener' }, 'Source code'), el('a', { href: href('/credits'), 'data-anchor': 'license' }, 'MIT license')),
      el('div.foot-col', el('h2.foot-h', 'Find me'), personalLinks('plinks plinks--col'))),
    el('div.foot-base', el('span', `© ${new Date().getFullYear()} ${SITE.name} contributors. ${SITE.license} licensed.`),
      el('span.muted', 'Designs are compiled and original work, not affiliated with any brand. See Credits.'))));

  const outlet = el('main#main', { tabindex: '-1' });
  const skip = el('a.skip', { href: '#main', onclick: (e) => { e.preventDefault(); outlet.focus(); } }, 'Skip to content');

  const setActive = (path) => {
    for (const a of document.querySelectorAll('.hnav a, .hmenu__sheet nav a')) {
      const on = path === a.dataset.path || path.startsWith(a.dataset.path + '/') || (a.dataset.path === '/library' && path.startsWith('/c/'));
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    document.documentElement.dataset.route = path === '/' ? 'home' : path.split('/')[1] || 'home';
  };
  return { nodes: [skip, header, outlet, footer], outlet, setActive };
}
