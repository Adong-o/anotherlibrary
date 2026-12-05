// 404 inside the app (the prerenderer also writes a real 404.html).
import { el, ico, pick } from '../util.mjs';
import { href } from '../router.mjs';
import { LAYOUTS } from '../../src/engine/index.mjs';

export default function page() {
  const lay = LAYOUTS.length ? pick(LAYOUTS) : null;
  return {
    title: 'Page not found',
    description: 'This page does not exist.',
    el: el('div.container.container--narrow.page.nf',
      el('p.nf__code', { 'aria-hidden': 'true' }, '404'),
      el('h1.h1', 'This page is not here.'),
      el('p.lead', 'The link may be old or mistyped. Here is where to go instead.'),
      el('div.page__btns',
        el('a.btn.btn--primary', { href: href('/library') }, ico('layout-grid', 16), 'Browse the library'),
        el('a.btn.btn--ghost', { href: href('/generator') }, ico('wand-sparkles', 16), 'Generate a site'),
        el('a.btn.btn--ghost', { href: href('/docs') }, ico('book-open', 16), 'Read the docs'),
        lay && el('a.btn.btn--ghost', { href: href(`/c/${lay.id}`) }, ico('dices', 16), 'Surprise me'))),
  };
}
