import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';

// Rule blocks are assembled per layout so no layout ships CSS for classes it does not use.
const R = {
  wrap: `.tip-wrap { position: relative; }`,
  bubble: `.tip-bubble { position: absolute; z-index: 10; width: max-content; max-width: min(15rem, 70vw); padding: .4rem .65rem; border-radius: var(--al-radius-sm); background: var(--al-fg); color: var(--al-bg); font-size: .8125rem; font-weight: 500; line-height: 1.35; text-align: center; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .15s ease, visibility .15s; }
  .tip-bubble::after { content: ''; position: absolute; width: .5rem; height: .5rem; background: inherit; rotate: 45deg; }
  .tip-wrap:hover .tip-bubble, .tip-wrap:focus-within .tip-bubble, .tip-wrap.tip-show .tip-bubble { opacity: 1; visibility: visible; }`,
  top: `.tip--top .tip-bubble { bottom: calc(100% + .55rem); inset-inline-start: 50%; translate: -50% 0; }
  .tip--top .tip-bubble::after { inset-block-end: -.25rem; inset-inline-start: calc(50% - .25rem); }`,
  bottom: `.tip--bottom .tip-bubble { top: calc(100% + .55rem); inset-inline-start: 50%; translate: -50% 0; }
  .tip--bottom .tip-bubble::after { inset-block-start: -.25rem; inset-inline-start: calc(50% - .25rem); }`,
  left: `.tip--left .tip-bubble { inset-inline-end: calc(100% + .55rem); top: 50%; translate: 0 -50%; max-width: 8rem; }
  .tip--left .tip-bubble::after { inset-inline-end: -.25rem; top: calc(50% - .25rem); }`,
  right: `.tip--right .tip-bubble { inset-inline-start: calc(100% + .55rem); top: 50%; translate: 0 -50%; max-width: 8rem; }
  .tip--right .tip-bubble::after { inset-inline-start: -.25rem; top: calc(50% - .25rem); }`,
};
const css = (...k) => k.map((x) => R[x]).join('\n      ');

export default [
  {
    id: 'tooltips-basic', name: 'Four positions',
    blurb: 'Dark tooltip bubbles with a small arrow on the top, right, bottom and left of an icon button, shown on hover and keyboard focus and linked with aria-describedby.',
    tags: ['positions', 'arrow', 'basic'],
    build: (c) => h('div', {}, [['Top', 'top', 'link', 'Copy link'], ['Right', 'right', 'settings', 'Settings'], ['Bottom', 'bottom', 'download', 'Download file'], ['Left', 'left', 'plus', 'Add to list']].map(([label, pos, ic, text]) => {
      const id = c.id(pos);
      return h('div.tip-cell', {}, h('span.tip-label', {}, label),
        h('span', { class: `tip-wrap tip--${pos} tip-show` }, h('button.al-btn.al-btn--secondary.al-btn--icon', { type: 'button', 'aria-label': text, 'aria-describedby': id }, icon(ic, { size: 18 })), h('span.tip-bubble', { id, role: 'tooltip' }, text)));
    })),
    css: `
      display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: .75rem; width: min(100%, 40rem);
      ${css('wrap', 'bubble', 'top', 'bottom', 'left', 'right')}
      .tip-wrap { display: inline-flex; }
      .tip-cell { position: relative; display: grid; place-items: center; min-height: 9.5rem; background: var(--al-surface); border: var(--al-hair) dashed var(--al-border-strong); border-radius: var(--al-radius); }
      .tip-label { position: absolute; inset-block-start: .6rem; inset-inline-start: .8rem; font-size: .75rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--al-muted); }`,
  },
  {
    id: 'tooltips-hover-card', name: 'Profile hover card',
    blurb: 'A rich card that opens under a person link: portrait, name, role, a short bio and two counters, in a surface with a soft shadow that appears on hover and focus.',
    tags: ['hover-card', 'profile', 'rich'],
    build: (c) => {
      const id = c.id('card');
      return h('div', {}, h('div.al-card.tip-panel', {},
        h('p.tip-title', {}, T.h3(2)),
        h('div.tip-row', {}, h('span.tip-k', {}, 'Reviewer'),
          h('span.tip-wrap.tip-show', {}, h('a.tip-user', { href: '#profile', 'aria-describedby': id }, avatar(0), T.person(0).name),
            h('span.tip-card', { id, role: 'tooltip' },
              h('span.tip-head', {}, avatar(0, 'lg'), h('span', {}, h('b', {}, T.person(0).name), h('small', {}, T.person(0).role))),
              h('span.tip-bio', {}, T.p(1)),
              h('span.tip-meta', {}, h('span', {}, h('b', {}, '128'), ' reviews'), h('span', {}, h('b', {}, '4.2k'), ' followers'))))),
        h('div.tip-row', {}, h('span.tip-k', {}, 'Due'), h('span', {}, 'Friday, 4 pm'))));
    },
    css: `
      min-height: 25rem; width: min(100%, 26rem);
      .tip-panel { display: grid; gap: 1rem; padding: clamp(1rem, 4vw, 1.4rem); }
      .tip-title { margin: 0; font-size: 1.0625rem; font-weight: 700; }
      .tip-row { position: relative; display: flex; align-items: center; gap: 1rem; }
      .tip-k { width: 5rem; flex: none; font-size: .875rem; color: var(--al-muted); }
      .tip-user { display: inline-flex; align-items: center; gap: .5rem; font-weight: 600; color: var(--al-fg); border-radius: var(--al-radius-sm); }
      .tip-user:hover { color: var(--al-accent-ink); }
      .tip-user:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 3px; }
      .tip-card { position: absolute; z-index: 10; top: calc(100% + .6rem); inset-inline-start: 0; display: grid; gap: .7rem; width: min(19rem, calc(100vw - 3rem)); padding: 1rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); font-size: .875rem; line-height: 1.45; opacity: 0; visibility: hidden; transition: opacity .15s ease, visibility .15s; }
      .tip-wrap:hover .tip-card, .tip-wrap:focus-within .tip-card, .tip-wrap.tip-show .tip-card { opacity: 1; visibility: visible; }
      .tip-head { display: flex; align-items: center; gap: .75rem; }
      .tip-head b { display: block; font-size: .9375rem; } .tip-head small { display: block; color: var(--al-muted); }
      .tip-bio { color: var(--al-muted); }
      .tip-meta { display: flex; gap: 1.25rem; color: var(--al-muted); } .tip-meta b { color: var(--al-fg); }`,
  },
  {
    id: 'tooltips-field-help', name: 'Field help tips',
    blurb: 'Form fields with a small help button at the end of the label; its multi-line explanation opens above the field and stays inside the form on narrow screens.',
    tags: ['form', 'help', 'multi-line'],
    build: (c) => {
      const field = (key, label, help, type, ph, show) => {
        const tid = c.id(`${key}-tip`), fid = c.id(key);
        return h('div.al-field', {}, h('div.tip-lbl', {}, h('label.al-label', { for: fid }, label),
          h('span', { class: show ? 'tip-wrap tip--top tip-show' : 'tip-wrap tip--top' }, h('button.tip-help', { type: 'button', 'aria-label': `About ${label}`, 'aria-describedby': tid }, icon('circle-help', { size: 16 })), h('span.tip-bubble', { id: tid, role: 'tooltip' }, help))),
          h('input.al-input', { id: fid, type, name: key, placeholder: ph }));
      };
      return h('form', { action: '/settings', method: 'post' },
        field('apikey', 'API key', 'Used to sign requests from your server. Keep it secret and rotate it if it leaks.', 'password', '••••••••••••', true),
        field('webhook', 'Webhook URL', 'We send a POST request here whenever an event happens in your workspace.', 'url', 'https://example.com/hooks'));
    },
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 26rem); padding-top: 5rem;
      ${css('wrap', 'bubble', 'top')}
      .tip-wrap { position: static; }
      .tip-lbl { position: relative; display: flex; align-items: center; justify-content: space-between; gap: .75rem; }
      .tip-help { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; padding: 0; border: 0; border-radius: 50%; background: transparent; color: var(--al-muted); cursor: pointer; }
      .tip-help:hover { color: var(--al-fg); background: var(--al-surface-2); }
      .tip-help:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .tip--top .tip-bubble { inset-inline-start: auto; inset-inline-end: 0; translate: none; width: min(16rem, 100%); max-width: none; text-align: start; }
      .tip--top .tip-bubble::after { inset-inline-start: auto; inset-inline-end: .65rem; }`,
  },
  {
    id: 'tooltips-shortcuts', name: 'Toolbar with shortcut hints',
    blurb: 'An editor toolbar of icon buttons whose tooltips name the action and show its keyboard shortcut in a key cap, so every icon is explained on hover and focus.',
    tags: ['toolbar', 'keyboard', 'shortcuts'],
    build: (c) => h('div', {}, h('div.tip-bar', { role: 'toolbar', 'aria-label': 'Text formatting' }, [['bold', 'Bold', '⌘B'], ['italic', 'Italic', '⌘I'], ['underline', 'Underline', '⌘U'], ['link', 'Add link', '⌘K'], ['list', 'Bullet list', '⌘⇧8']].map(([ic, t, k], i) => {
      const id = c.id(`k${i}`);
      return h('span', { class: i === 2 ? 'tip-wrap tip--top tip-show' : 'tip-wrap tip--top' }, h('button.tip-tool', { type: 'button', 'aria-label': t, 'aria-describedby': id }, icon(ic, { size: 18 })), h('span.tip-bubble', { id, role: 'tooltip' }, t, h('kbd.tip-key', {}, k)));
    }))),
    css: `
      display: grid; justify-items: center; align-content: end; min-height: 10rem; width: min(100%, 26rem);
      ${css('wrap', 'bubble', 'top')}
      .tip-wrap { display: inline-flex; }
      .tip-bar { display: flex; flex-wrap: wrap; gap: .25rem; padding: .3rem; background: var(--al-surface); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-sm); }
      .tip-tool { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-fg); cursor: pointer; }
      .tip-tool:hover { background: var(--al-surface-2); }
      .tip-tool:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; }
      .tip-bubble { display: inline-flex; align-items: center; gap: .5rem; white-space: nowrap; }
      .tip-key { padding: .05rem .35rem; border-radius: var(--al-radius-sm); background: color-mix(in oklab, var(--al-bg) 22%, transparent); font: 600 .75rem/1.4 var(--al-font-mono); }
      .tip-wrap:nth-child(-n+2) .tip-bubble { inset-inline-start: 0; translate: none; }
      .tip-wrap:nth-child(-n+2) .tip-bubble::after { inset-inline-start: .95rem; }
      .tip-wrap:nth-last-child(-n+2) .tip-bubble { inset-inline-start: auto; inset-inline-end: 0; translate: none; }
      .tip-wrap:nth-last-child(-n+2) .tip-bubble::after { inset-inline-start: auto; inset-inline-end: .95rem; }`,
  },
  {
    id: 'tooltips-chart', name: 'Chart data tooltip',
    blurb: 'A column chart where each bar is focusable; hovering or tabbing to a bar lifts its color and shows the value and month in a bubble that stays inside the card at the edges.',
    tags: ['chart', 'data', 'hover'],
    build: (c) => {
      const DATA = [['Jan', 32], ['Feb', 45], ['Mar', 38], ['Apr', 62], ['May', 54], ['Jun', 78], ['Jul', 70]];
      return h('div.al-card', {},
        h('p.tip-title', {}, 'Monthly revenue'), h('p.tip-sub', {}, 'Last seven months, in thousands'),
        h('div.tip-chart', {}, DATA.map(([m, v], i) => {
          const id = c.id(`b${i}`);
          return h('div.tip-col', {}, h('span', { class: i === 3 ? 'tip-wrap tip--top tip-stack tip-show' : 'tip-wrap tip--top tip-stack', style: `--h:${v}%` },
            h('button.tip-bar', { type: 'button', 'aria-label': `${m}: $${v}k`, 'aria-describedby': id }), h('span.tip-bubble', { id, role: 'tooltip' }, h('b', {}, `$${v}k`), h('small', {}, m))), h('span.tip-m', {}, m));
        })));
    },
    css: `
      display: grid; gap: .25rem; width: min(100%, 32rem); padding: clamp(1rem, 4vw, 1.5rem);
      ${css('wrap', 'bubble', 'top')}
      .tip-title { margin: 0; font-weight: 700; } .tip-sub { margin: 0 0 1.5rem; font-size: .875rem; color: var(--al-muted); }
      .tip-chart { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .5rem; align-items: end; height: 13rem; padding-top: 2.5rem; }
      .tip-col { display: grid; grid-template-rows: minmax(0, 1fr) auto; justify-items: center; gap: .5rem; height: 100%; }
      .tip-stack { align-self: end; width: 100%; max-width: 2.5rem; height: var(--h); }
      .tip-bar { display: block; width: 100%; height: 100%; padding: 0; border: 0; border-radius: var(--al-radius-sm) var(--al-radius-sm) 0 0; background: var(--al-accent-soft); cursor: pointer; transition: background-color .15s ease; }
      .tip-wrap:hover .tip-bar, .tip-wrap.tip-show .tip-bar, .tip-bar:focus-visible { background: var(--al-accent); }
      .tip-bar:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .tip-m { font-size: .75rem; color: var(--al-muted); }
      .tip-bubble b { display: block; font-size: .875rem; } .tip-bubble small { display: block; font-size: .75rem; opacity: .75; }
      .tip-col:nth-child(-n+2) .tip-bubble { inset-inline-start: 0; translate: none; }
      .tip-col:nth-child(-n+2) .tip-bubble::after { inset-inline-start: .85rem; }
      .tip-col:nth-last-child(-n+2) .tip-bubble { inset-inline-start: auto; inset-inline-end: 0; translate: none; }
      .tip-col:nth-last-child(-n+2) .tip-bubble::after { inset-inline-start: auto; inset-inline-end: .85rem; }`,
  },
];
