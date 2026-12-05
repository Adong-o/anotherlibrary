import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import more from './_modal-more.mjs';

// Modals use the native Popover API: a button with popovertarget opens a [popover] in the top layer.
// Esc and click outside close it, no JavaScript. The preview page opens the first popover automatically.
const base = [
  {
    id: 'modal-confirm',
    name: 'Destructive confirmation',
    blurb: 'A confirmation dialog for a destructive action, built on the native popover API with clear cancel and delete buttons.',
    tags: ['dialog', 'confirm', 'danger'],
    build: (c) => h('div', {},
      h('button.al-btn.al-btn--danger', { type: 'button', popovertarget: c.id('dialog') }, icon('trash-2'), 'Delete project'),
      h('div.al-pop.modal-box', { id: c.id('dialog'), popover: 'auto', role: 'alertdialog', 'aria-labelledby': c.id('title'), 'aria-describedby': c.id('desc') },
        h('div.modal-body', {},
          h('span.al-ico.al-ico--danger.al-ico--round', {}, icon('triangle-alert')),
          h('div.modal-copy', {},
            h('h2.al-h3', { id: c.id('title') }, 'Delete this project?'),
            h('p.al-muted', { id: c.id('desc') }, T.p(1)))),
        h('div.modal-actions', {},
          h('button.al-btn.al-btn--secondary', { type: 'button', popovertarget: c.id('dialog'), popovertargetaction: 'hide' }, 'Cancel'),
          h('button.al-btn.al-btn--danger', { type: 'button', popovertarget: c.id('dialog'), popovertargetaction: 'hide' }, 'Delete')))),
    css: `
      display: grid;
      place-items: center;
      background: transparent;
      .modal-box { width: min(28rem, calc(100vw - 2rem)); padding: clamp(1.25rem, 1rem + 1.5vw, 1.75rem); }
      .modal-body { display: grid; gap: 1rem; }
      .modal-copy { display: grid; gap: .5rem; }
      .modal-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .6rem; margin-top: 1.5rem; }
      .modal-actions .al-btn { flex: 1 1 8rem; }
      @media (min-width: 40em) {
        .modal-body { grid-template-columns: auto 1fr; align-items: start; }
        .modal-actions .al-btn { flex: 0 0 auto; }
      }
    `,
  },
];

export default [...base, ...more];
