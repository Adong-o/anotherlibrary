// Previews: every preview is an iframe whose srcdoc is built by the engine (previewDoc).
//   thumb({ id, key, overrides, copy, brand, motion })  small scaled card preview, loads when near the viewport
//   liveFrame({ id, key, ..., device })                 large preview with device widths and auto height
import { build, previewDoc, getFamily, getLayout } from '../../src/engine/index.mjs';
import { el, debounce } from '../util.mjs';

export const FONTS_HREF = 'assets/fonts/fonts.css';
export const DEVICES = [
  { id: 'phone', label: 'Phone', width: 390, icon: 'smartphone' },
  { id: 'tablet', label: 'Tablet', width: 768, icon: 'tablet' },
  { id: 'laptop', label: 'Laptop', width: 1280, icon: 'laptop' },
  { id: 'wide', label: 'Wide', width: 1600, icon: 'monitor' },
];

/** 'aurora-dark' -> 'slop-dark': the joke style in the same mode. Preview only. */
export const slopKey = (key) => 'slop-' + (/-dark$/.test(key || '') ? 'dark' : 'light');

/** The preview document for a layout. o: { id, key: 'aurora-dark', overrides, copy: 'lorem'|'sample', brand, motion, slop } */
export function previewHtml(o) {
  try {
    const b = build(o.id, { key: o.slop ? slopKey(o.key) : (o.key || 'plain-light'), overrides: o.overrides, copy: o.copy || 'lorem', brand: o.brand, edit: o.edit, mark: !!o.editor, industry: o.industry });
    return previewDoc(b, { fontsHref: FONTS_HREF, motion: !!o.motion, editor: o.editor ? { sel: o.sel || '' } : null });
  } catch (e) {
    return `<!doctype html><meta charset="utf-8"><body style="font:14px system-ui;padding:1rem;color:#a00">Preview failed: ${String(e.message).replace(/</g, '&lt;').slice(0, 240)}`;
  }
}

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => { for (const e of entries) { const t = e.target.__thumb; if (t) (e.isIntersecting ? t.show() : t.hide()); } }, { rootMargin: '700px 0px' })
  : null;

export function thumb(opts) {
  const lay = getLayout(opts.id);
  const fam = lay && getFamily(lay.family);
  let o = { width: (fam && fam.tw) || 1280, ...opts };
  const height = o.height || (lay && lay.h) || (fam && fam.h) || 760;
  let frame = null;
  const box = el('div.thumb', { style: { aspectRatio: `${o.width} / ${height}` }, 'aria-hidden': 'true' });
  const fit = () => box.style.setProperty('--s', String(box.clientWidth / o.width));
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(box);
  const show = () => {
    if (frame) return;
    fit();
    frame = el('iframe.thumb__frame', { tabindex: '-1', title: '', srcdoc: previewHtml(o), style: { width: o.width + 'px', height: height + 'px' } });
    box.append(frame); box.classList.add('is-live');
  };
  const hide = () => { if (!frame) return; frame.remove(); frame = null; box.classList.remove('is-live'); };
  box.__thumb = { show, hide };
  if (io) io.observe(box); else show();
  return Object.assign(box, { update(patch) { o = { ...o, ...patch }; if (frame) frame.srcdoc = previewHtml(o); } });
}

export function liveFrame(opts) {
  let o = { device: 'laptop', ...opts };
  const name = 'lf' + Math.random().toString(36).slice(2, 8);
  const lay = getLayout(o.id);
  const fam = lay && getFamily(lay.family);
  const minH = ((lay && lay.stage) || (fam && fam.stage)) === 'center' ? ((lay && lay.h) || (fam && fam.h) || 720) : 280;
  let height = minH;
  const frame = el('iframe.live__frame', { name, title: 'Live component preview' });
  const stage = el('div.live__stage', frame);
  const wrap = el('div.live', stage);
  let customW = 0;
  const width = () => customW || (DEVICES.find((d) => d.id === o.device) || DEVICES[2]).width;
  const layout = () => {
    const w = width(), maxH = o.maxH ? Math.max(240, o.maxH()) : Infinity, k = Math.min(1, (wrap.clientWidth || w) / w, maxH / height);
    frame.style.width = w + 'px'; frame.style.height = height + 'px'; frame.style.transform = `scale(${k})`;
    stage.style.width = w * k + 'px'; stage.style.height = height * k + 'px';
  };
  let keepNext = false;
  const render = () => { if (!keepNext) height = minH; keepNext = false; frame.srcdoc = previewHtml(o); layout(); };
  const renderSoon = debounce(render, 90);
  const onMsg = (e) => { if (e.data && e.data.name === name && typeof e.data.adH === 'number') { height = Math.max(minH, Math.ceil(e.data.adH)); layout(); } };
  window.addEventListener('message', onMsg);
  const ro = 'ResizeObserver' in window ? new ResizeObserver(layout) : null;
  if (ro) ro.observe(wrap);
  if (o.maxH) window.addEventListener('resize', layout);
  render();
  return {
    el: wrap,
    set(patch, opts) { if (opts && opts.keep) keepNext = true; o = { ...o, ...patch }; renderSoon(); },
    get frame() { return frame; }, get name() { return name; },
    setDevice(device) { o.device = device; customW = 0; layout(); },
    setWidth(w) { customW = Math.max(280, Math.min(2000, Math.round(w))); layout(); },
    get width() { return width(); },
    destroy() { window.removeEventListener('message', onMsg); window.removeEventListener('resize', layout); if (ro) ro.disconnect(); renderSoon.cancel(); },
  };
}

/**
 * A device-width preview of any HTML document string (the generator's whole-site preview).
 *   const f = docFrame({ device: 'laptop' });  f.el  f.set(htmlString)  f.setDevice('phone')  f.setWidth(900)  f.destroy()
 * The document must post { adH, name } to its parent (the engine's preview script does); the frame keeps its old height until the new one arrives, so the scroll position survives edits.
 */
export function docFrame({ device = 'laptop', minH = 360 } = {}) {
  let dev = device, customW = 0, height = minH, html = '';
  const name = 'df' + Math.random().toString(36).slice(2, 8);
  const frame = el('iframe.live__frame', { name, title: 'Live preview of your website' });
  const stage = el('div.live__stage', frame);
  const wrap = el('div.live', stage);
  const width = () => customW || (DEVICES.find((d) => d.id === dev) || DEVICES[2]).width;
  const layout = () => {
    const w = width(), k = Math.min(1, (wrap.clientWidth || w) / w);
    frame.style.width = w + 'px'; frame.style.height = height + 'px'; frame.style.transform = `scale(${k})`;
    stage.style.width = w * k + 'px'; stage.style.height = height * k + 'px';
  };
  const onMsg = (e) => { if (e.data && e.data.name === name && typeof e.data.adH === 'number') { height = Math.max(minH, Math.ceil(e.data.adH)); layout(); } };
  window.addEventListener('message', onMsg);
  const ro = 'ResizeObserver' in window ? new ResizeObserver(layout) : null;
  if (ro) ro.observe(wrap);
  return {
    el: wrap,
    set(next) { if (next === html) return; html = next; frame.srcdoc = next; layout(); },
    get frame() { return frame; }, get name() { return name; },
    setDevice(d) { dev = d; customW = 0; layout(); },
    setWidth(w) { customW = Math.max(280, Math.min(2000, Math.round(w))); layout(); },
    get width() { return width(); },
    destroy() { window.removeEventListener('message', onMsg); if (ro) ro.disconnect(); },
  };
}
