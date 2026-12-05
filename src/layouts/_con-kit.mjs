// Shared parts for the construction layouts: section heading, icons, buttons.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { D } from '../engine/copy.mjs';

export const PHONE = { href: 'tel:+15550123456', text: '(555) 012 3456' };
export const SVC_ICONS = ['house', 'hammer', 'building-2', 'layers', 'construction', 'clipboard-check', 'ruler', 'drill'];
export const quoteBtn = (i = 0, cls = '') => h(`a.al-btn.al-btn--primary${cls}`, { href: '#quote' }, D.cta(i), icon('arrow-right'));
export const callBtn = (cls = '') => h(`a.al-btn.al-btn--secondary${cls}`, { href: PHONE.href }, icon('phone'), PHONE.text);
export const more = (text = 'Get a quote') => h('a.al-link', { href: '#quote' }, text, icon('arrow-right', { size: 16 }));
export const head = (kicker, title, lead, o = {}) => h('header', { class: ['con-head', o.center && 'con-head--center'] },
  kicker ? h('p.al-kicker', {}, kicker) : null, h('h2.al-h2', {}, title), lead ? h('p.al-lead', {}, lead) : null);
export const HEAD_CSS = `
  .con-head { display: grid; gap: .9rem; max-width: 44rem; margin-bottom: clamp(2rem, 5vw, 3.5rem); }
  .con-head--center { justify-items: center; margin-inline: auto; text-align: center; }`;
