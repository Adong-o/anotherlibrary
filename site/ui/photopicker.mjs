// Photo picker: the credited Unsplash library (by theme, with search) or your own image URL with its credit.
import { el, ico } from '../util.mjs';
import { PHOTOS, PHOTO_THEMES, photoUrl } from '../../src/engine/index.mjs';

/** openPhotoPicker({ theme, onPick(spec) }) spec: { id } or { url, alt, by, page, source, sourceUrl } */
export function openPhotoPicker({ theme = '', onPick }) {
  const dlg = el('dialog.pp', { 'aria-label': 'Choose a photo' });
  let tab = 'library', th = theme, q = '';
  const close = () => { dlg.close(); dlg.remove(); };
  const count = el('span.pp__count.muted.small');
  const grid = el('div.pp__grid');
  const chips = el('div.pp__chips', { role: 'group', 'aria-label': 'Photo themes' });
  const drawChips = () => chips.replaceChildren(...[{ id: '', name: 'All' }, ...PHOTO_THEMES].map((t) => el('button.chip', { type: 'button', 'aria-pressed': String(th === t.id), onclick: () => { th = t.id; drawChips(); drawGrid(); } }, t.name)));
  const drawGrid = () => {
    const list = PHOTOS.filter((p) => (!th || p.theme === th) && (!q || `${p.alt} ${p.by} ${p.theme}`.toLowerCase().includes(q)));
    count.textContent = `${list.length} photo${list.length === 1 ? '' : 's'}${list.length > 90 ? ', showing 90' : ''}`;
    grid.replaceChildren(...list.slice(0, 90).map((p) => el('button.pp__item', { type: 'button', title: p.alt, onclick: () => { onPick({ id: p.id }); close(); } },
      el('img', { src: photoUrl(p, 360), alt: p.alt, loading: 'lazy' }), el('span.pp__by', p.by))));
    if (!list.length) grid.replaceChildren(el('p.muted', 'No photo matches. Try another word or theme.'));
  };
  const search = el('input.input', { type: 'search', placeholder: 'Search photos', 'aria-label': 'Search photos', oninput: () => { q = search.value.trim().toLowerCase(); drawGrid(); } });
  const library = el('div.pp__pane', el('div.pp__tools', search, count), chips, grid);

  const f = (label, ph, type = 'text') => { const i = el('input.input', { type, placeholder: ph }); return [el('label.pp__f', el('span', label), i), i]; };
  const [urlL, urlI] = f('Image address (https://…)', 'https://example.com/photo.jpg', 'url');
  const [altL, altI] = f('Describe the image (alt text)', 'A crew pouring a concrete slab');
  const [byL, byI] = f('Photographer or owner (credit)', 'Jane Doe');
  const [pageL, pageI] = f('Link for the credit (optional)', 'https://…', 'url');
  const [srcL, srcI] = f('Where it is from (optional)', 'Unsplash, Pexels, my own');
  const err = el('p.pp__err', { role: 'alert', hidden: true });
  const use = el('button.btn.btn--primary', { type: 'button', onclick: () => {
    const url = urlI.value.trim();
    if (!url || /^\s*javascript:/i.test(url) || !/^(https?:\/\/|\/|\.\/|[\w-]+\/)/i.test(url)) { err.textContent = 'Enter an image address that starts with https:// or a relative path.'; err.hidden = false; urlI.focus(); return; }
    onPick({ url, alt: altI.value.trim(), by: byI.value.trim(), page: pageI.value.trim(), source: srcI.value.trim(), sourceUrl: '' }); close();
  } }, 'Use this image');
  const own = el('div.pp__pane', el('p.muted', 'Paste the address of an image you are allowed to use. Add the credit the license asks for; it is shown as a small label on the photo and listed in CREDITS.md.'), urlL, altL, byL, pageL, srcL, err, el('div.pp__act', use));

  const tabs = el('div.pp__tabs', { role: 'tablist' });
  const body = el('div.pp__body');
  const drawTabs = () => {
    tabs.replaceChildren(...[['library', 'Photo library'], ['own', 'Your own image']].map(([id, label]) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(tab === id), onclick: () => { tab = id; drawTabs(); } }, label)));
    body.replaceChildren(tab === 'library' ? library : own);
  };
  dlg.append(el('header.pp__head', el('h2.h4', 'Choose a photo'), el('button.btn.btn--ghost.btn--icon', { type: 'button', 'aria-label': 'Close', onclick: close }, ico('x', 18))), tabs, body,
    el('p.pp__foot.muted.small', 'Library photos are free to use under the Unsplash License and are linked from Unsplash, so they need an internet connection.'));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', () => dlg.remove());
  drawChips(); drawGrid(); drawTabs();
  document.body.append(dlg); dlg.showModal(); search.focus();
}
