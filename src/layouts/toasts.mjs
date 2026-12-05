import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar } from '../engine/parts.mjs';

const TONE = { success: ['circle-check', 'success'], info: ['info', 'accent'], danger: ['circle-alert', 'danger'], warning: ['triangle-alert', 'warning'] };
const BASE = `
  .tst-toast { --_c: var(--al-accent); position: relative; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: .75rem; padding: .9rem 1rem; background: var(--al-surface); color: var(--al-fg); border: var(--al-border-w) solid var(--al-border); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); overflow: clip; }
  .tst-ico { margin-top: .1rem; color: var(--_c); }
  .tst-t { margin: 0; font-size: .9375rem; font-weight: 600; line-height: 1.35; }
  .tst-p { margin: .15rem 0 0; font-size: .875rem; color: var(--al-muted); line-height: 1.4; }
  .tst-x { display: grid; place-items: center; width: 2rem; height: 2rem; margin: -.35rem -.5rem 0 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; }
  .tst-x:hover { background: var(--al-surface-2); color: var(--al-fg); }`;
const tone = (k) => `.tst--${k} { --_c: var(--al-${k === 'info' ? 'accent' : k}); }`;
const x = (label = 'Dismiss notification') => h('button.tst-x', { type: 'button', 'aria-label': label }, icon('x', { size: 16 }));
const toast = (k, title, text, o = {}) => h('div', { class: ['tst-toast', `tst--${k}`], role: k === 'danger' ? 'alert' : 'status' }, icon(TONE[k][0], { class: 'tst-ico', size: 20 }),
  h('div', {}, h('p.tst-t', {}, title), text ? h('p.tst-p', {}, text) : null, o.action || null), x(), o.timer ? h('span.tst-timer', { style: `--w:${o.timer}%`, 'aria-hidden': 'true' }) : null);

export default [
  {
    id: 'toasts-stack', name: 'Stacked toasts with timers',
    blurb: 'Three stacked notifications (success, information and error) each with a close button and a thin countdown line along the bottom edge.',
    tags: ['stack', 'timer', 'status'],
    build: () => h('div', {},
      toast('success', 'Project published', 'Your site is live at example.com.', { timer: 80 }),
      toast('info', 'New comment from Daniel', T.p(1), { timer: 55, action: h('a.al-link.al-small.tst-link', { href: '/comments' }, 'View thread') }),
      toast('danger', 'Upload failed', 'The file is larger than the 25 MB limit.', { timer: 30, action: h('a.al-link.al-small.tst-link', { href: '/upload' }, 'Try again') })),
    css: `
      display: grid; gap: .75rem; width: min(100%, 24rem);
      ${BASE}
      ${['success', 'info', 'danger'].map(tone).join('\n      ')}
      .tst-link { display: inline-block; margin-top: .4rem; font-weight: 600; }
      .tst-timer { position: absolute; inset: auto 0 0 0; height: .1875rem; width: var(--w); background: var(--_c); border-radius: 0 999px 999px 0; }`,
    motion: '.tst-toast { animation: rise .4s cubic-bezier(.2, .7, .2, 1) both; } .tst-toast:nth-child(2) { animation-delay: .08s; } .tst-toast:nth-child(3) { animation-delay: .16s; }',
  },
  {
    id: 'toasts-undo-progress', name: 'Undo and upload toasts',
    blurb: 'Two high-contrast toasts on an inverted surface: an archive confirmation with an Undo action and an upload toast with a live progress bar and Cancel.',
    tags: ['undo', 'progress', 'inverse'],
    build: () => h('div', {},
      h('div.tst-bar', { role: 'status' }, h('p.tst-msg', {}, 'Conversation archived'), h('button.tst-act', { type: 'button' }, 'Undo'), h('button.tst-x', { type: 'button', 'aria-label': 'Dismiss' }, icon('x', { size: 16 }))),
      h('div.tst-bar.tst-bar--col', { role: 'status' }, h('div.tst-row', {}, icon('upload', { size: 18 }), h('p.tst-msg', {}, 'Uploading 3 files'), h('span.tst-pct', {}, '64%'), h('button.tst-act', { type: 'button' }, 'Cancel')),
        h('div.tst-track', { role: 'progressbar', 'aria-valuenow': '64', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': 'Upload progress' }, h('span.tst-fill', { style: '--v:64%' })))),
    css: `
      display: grid; gap: .75rem; width: min(100%, 26rem);
      .tst-bar { display: flex; align-items: center; gap: .75rem; padding: .75rem .75rem .75rem 1.1rem; background: var(--al-fg); color: var(--al-bg); border-radius: var(--al-radius); box-shadow: var(--al-shadow-lg); }
      .tst-bar--col { flex-direction: column; align-items: stretch; gap: .75rem; padding: .9rem 1.1rem; }
      .tst-row { display: flex; align-items: center; gap: .65rem; }
      .tst-msg { flex: 1; margin: 0; font-size: .9375rem; font-weight: 500; min-width: 0; }
      .tst-pct { font-size: .875rem; font-variant-numeric: tabular-nums; opacity: .75; }
      .tst-act { min-height: 2.25rem; padding-inline: .75rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: inherit; font: inherit; font-size: .875rem; font-weight: 700; text-decoration: underline; text-underline-offset: .2em; cursor: pointer; }
      .tst-act:hover { background: color-mix(in oklab, var(--al-bg) 14%, transparent); }
      .tst-x { display: grid; place-items: center; width: 2rem; height: 2rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: inherit; cursor: pointer; opacity: .75; }
      .tst-x:hover { opacity: 1; background: color-mix(in oklab, var(--al-bg) 14%, transparent); }
      .tst-track { height: .3125rem; border-radius: 999px; background: color-mix(in oklab, var(--al-bg) 24%, transparent); overflow: clip; }
      .tst-fill { display: block; width: var(--v); height: 100%; border-radius: inherit; background: var(--al-bg); }`,
  },
  {
    id: 'toasts-snackbar', name: 'Snackbars on a screen',
    blurb: 'Two mini app screens each with a snackbar docked to the bottom: a one-line message with a single action and a two-line message with stacked actions.',
    tags: ['snackbar', 'mobile', 'docked'],
    build: () => {
      const lines = () => [h('span.al-sk.al-sk--w70'), h('span.al-sk'), h('span.al-sk.al-sk--w50'), h('span.al-sk')];
      return h('div', {},
        h('div.tst-screen', {}, lines(), h('div.tst-snack', { role: 'status' }, h('p.tst-msg', {}, 'Message sent'), h('a.tst-act', { href: '/sent' }, 'View'))),
        h('div.tst-screen', {}, lines(), h('div.tst-snack.tst-snack--tall', { role: 'status' }, h('p.tst-msg', {}, 'Connection lost. We will keep trying to sync your changes in the background.'), h('div.tst-btns', {}, h('button.tst-act', { type: 'button' }, 'Dismiss'), h('button.tst-act', { type: 'button' }, 'Retry now')))));
    },
    css: `
      display: grid; gap: 1rem; width: min(100%, 36rem); grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
      .tst-screen { position: relative; display: grid; align-content: start; gap: .75rem; min-height: 17rem; padding: 1.25rem; background: var(--al-surface-2); border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); overflow: hidden; }
      .tst-snack { position: absolute; inset: auto .75rem .75rem; display: flex; align-items: center; gap: .5rem; padding: .6rem .6rem .6rem 1rem; background: var(--al-fg); color: var(--al-bg); border-radius: var(--al-radius-sm); box-shadow: var(--al-shadow-lg); }
      .tst-snack--tall { flex-direction: column; align-items: stretch; gap: .35rem; padding: .85rem 1rem .5rem; }
      .tst-msg { flex: 1; margin: 0; font-size: .875rem; line-height: 1.4; }
      .tst-btns { display: flex; justify-content: flex-end; gap: .25rem; margin-inline: -.5rem; }
      .tst-act { display: inline-flex; align-items: center; min-height: 2.25rem; padding-inline: .75rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: inherit; font: inherit; font-size: .875rem; font-weight: 700; cursor: pointer; }
      .tst-act:hover { background: color-mix(in oklab, var(--al-bg) 14%, transparent); }`,
  },
  {
    id: 'toasts-rich', name: 'Message, invite and meeting toasts',
    blurb: 'Notifications with real content and actions: a chat message with Reply, a workspace invite with Accept and Decline, and a meeting reminder with Join.',
    tags: ['rich', 'avatar', 'actions'],
    build: () => h('div', {},
      h('div.tst-toast', { role: 'status' }, avatar(0), h('div', {}, h('p.tst-t', {}, 'Amina Yusuf ', h('span.tst-time', {}, 'now')), h('p.tst-p', {}, 'Can you review the new onboarding flow before 3 pm?'), h('div.tst-btns', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Reply'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Mark as read'))), x()),
      h('div.tst-toast', { role: 'status' }, avatar(2), h('div', {}, h('p.tst-t', {}, 'Sofia invited you to Roadmap Q1'), h('p.tst-p', {}, 'You will be able to view and comment.'), h('div.tst-btns', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, 'Accept'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Decline'))), x()),
      h('div.tst-toast.tst--warning', { role: 'status' }, icon('video', { class: 'tst-ico', size: 20 }), h('div', {}, h('p.tst-t', {}, 'Design review starts in 5 minutes'), h('p.tst-p', {}, '2:30 pm · Studio room'), h('div.tst-btns', {}, h('a.al-btn.al-btn--primary.al-btn--sm', { href: '/meet/design-review' }, 'Join now'))), x())),
    css: `
      display: grid; gap: .75rem; width: min(100%, 26rem);
      ${BASE}
      .tst-toast > .al-avatar { margin-top: .1rem; }
      ${tone('warning')}
      .tst-time { margin-inline-start: .4rem; font-size: .75rem; font-weight: 500; color: var(--al-muted); }
      .tst-btns { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .65rem; }`,
  },
  {
    id: 'toasts-trigger', name: 'Toast opened by a button',
    blurb: 'A working toast: the button opens a native popover docked bottom right, and its own close button dismisses it, with no JavaScript.',
    tags: ['popover', 'trigger', 'interactive'],
    build: (c) => h('div', {},
      h('button.al-btn.al-btn--primary', { type: 'button', popovertarget: c.id('toast') }, icon('save', { size: 18 }), 'Save changes'),
      h('div.tst-toast.tst--success.tst-pop', { id: c.id('toast'), popover: 'manual', role: 'status' }, icon('circle-check', { class: 'tst-ico', size: 20 }), h('div', {}, h('p.tst-t', {}, 'Changes saved'), h('p.tst-p', {}, 'Everyone on the project can see your update.')),
        h('button.tst-x', { type: 'button', popovertarget: c.id('toast'), popovertargetaction: 'hide', 'aria-label': 'Dismiss notification' }, icon('x', { size: 16 })))),
    css: `
      display: grid; justify-items: center; min-height: 12rem; align-content: center;
      ${BASE}
      ${tone('success')}
      .tst-pop { inset: auto 1rem 1rem auto; margin: 0; width: min(24rem, calc(100vw - 2rem)); }
      .tst-pop:not(:popover-open) { display: none; }`,
    motion: '.tst-pop:popover-open { animation: rise .35s cubic-bezier(.2, .7, .2, 1) both; }',
  },
];
