// File uploads: a dropzone, an upload queue with progress, avatar and cover uploaders, an image grid, inline attachments,
// a progress ring, a CSV import step and document slots. The file input covers its zone, so click and drag and drop both work natively.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
// The real file input, stretched over the zone and made invisible.
const FILE = '.upl-file { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }';
const ZONE = `.upl-zone { position: relative; display: grid; justify-items: center; gap: .5rem; padding: 2rem 1.25rem; border: 2px dashed var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface-2); text-align: center; transition: border-color .15s ease, background-color .15s ease; } .upl-zone:hover, .upl-zone:has(.upl-file:focus-visible) { border-color: var(--al-accent); background: var(--al-accent-soft); } .upl-zone:has(.upl-file:focus-visible) { ${FOCUS} }`;
// A native progress element, styled for WebKit and Firefox in separate rules.
const BAR = '.upl-bar { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: .4rem; overflow: hidden; border: 0; border-radius: 999px; background: var(--al-border-strong); } .upl-bar::-webkit-progress-bar { background: transparent; } .upl-bar::-webkit-progress-value { border-radius: 999px; background: var(--al-accent); } .upl-bar::-moz-progress-bar { border-radius: 999px; background: var(--al-accent); }';
const X = `.upl-x { position: relative; display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--al-fg); color: var(--al-bg); cursor: pointer; transition: scale .15s ease; } .upl-x:hover { scale: 1.1; } .upl-x:has(input:focus-visible) { ${FOCUS} }`;
const PICK = `.upl-pick { position: relative; cursor: pointer; } .upl-pick:has(input:focus-visible) { ${FOCUS} }`;
const HEAD = '.upl-head { display: grid; gap: .2rem; } .upl-head > * { margin: 0; }';

const QUEUE = [['Brand guidelines.pdf', '2.4 MB', 'file-text', 'uploading', 62], ['Team photo.jpg', '3.1 MB', 'image', 'done', 100], ['Pricing sheet.xlsx', '96 MB', 'table', 'failed', 0]];
const CHIPS = [['Q4-report.pdf', '1.2 MB', 'file-text'], ['Mockups.zip', '14 MB', 'archive']];
const SLOTS = [['Government ID, front', 'id-front.jpg · 1.8 MB', 'done'], ['Government ID, back', 'Required', 'todo'], ['Proof of address', 'A utility bill or bank statement from the last 3 months', 'todo']];

export default [
  {
    id: 'upload-dropzone', name: 'Drag and drop zone',
    blurb: 'A large dashed dropzone with an upload icon, a Drop files here line with a browse link, the accepted types and a submit button. The real file input covers the zone, so click, keyboard and dropping all work.',
    tags: ['dropzone', 'file-input', 'drag-drop', 'upload'],
    build: () => h('form.al-card', { action: '/upload', method: 'post', enctype: 'multipart/form-data' },
      h('label.upl-zone', {},
        h('input.upl-file', { type: 'file', name: 'files', multiple: true, accept: 'image/*,.pdf' }),
        h('span.al-ico.al-ico--round.al-ico--lg', {}, icon('cloud-upload', { size: 26 })),
        h('span.upl-t', {}, h('b', {}, 'Drop files here'), ' or ', h('span.upl-link', {}, 'browse')),
        h('span.upl-s', {}, 'PNG, JPG or PDF, up to 10 MB each')),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Upload files')),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 32rem); padding: 1.5rem; justify-items: start; & > .upl-zone { justify-self: stretch; } ${ZONE} ${FILE}
      .upl-t { color: var(--al-muted); } .upl-t b { color: var(--al-fg); } .upl-link { color: var(--al-accent-ink); font-weight: 600; text-decoration: underline; text-underline-offset: .2em; } .upl-s { color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
  {
    id: 'upload-queue', name: 'Upload queue with progress',
    blurb: 'A list of three uploads in different states: one with a progress bar and a cancel button, one finished with a green tick, and one failed with the reason and a Retry button. Progress uses a native progress element.',
    tags: ['queue', 'progress', 'status', 'retry'],
    build: () => h('div.al-card', {},
      h('header.upl-top', {}, h('h3.al-h4', {}, 'Uploads'), h('span.al-badge', {}, '3 files')),
      h('ul.upl-queue', {}, QUEUE.map(([name, size, ic, state, pct]) => h('li.upl-item', {},
        h('span', { class: ['al-ico', state === 'done' && 'al-ico--success', state === 'failed' && 'al-ico--danger'] }, icon(state === 'done' ? 'check' : state === 'failed' ? 'triangle-alert' : ic, { size: 18 })),
        h('div.upl-meta', {},
          h('b', {}, name),
          state === 'uploading' ? h('progress.upl-bar', { value: String(pct), max: '100', 'aria-label': `Uploading ${name}` }) : null,
          h('small', { class: state === 'failed' ? 'upl-err' : undefined }, state === 'uploading' ? `${size} · ${pct}% · 12 s left` : state === 'done' ? `${size} · Uploaded` : `${size} · Too large, the limit is 25 MB`)),
        state === 'failed'
          ? h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, 'Retry')
          : h('button.upl-btn', { type: 'button', 'aria-label': state === 'done' ? `Remove ${name}` : `Cancel ${name}` }, icon(state === 'done' ? 'trash-2' : 'x', { size: 18 })))))),
    css: `
      width: min(100%, 32rem); padding: 1rem; ${BAR}
      .upl-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .25rem .5rem .75rem; } h3 { margin: 0; }
      .upl-queue { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; } .upl-item { display: flex; align-items: center; gap: .85rem; padding: .75rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); }
      .upl-meta { display: grid; flex: 1; gap: .3rem; min-width: 0; } .upl-meta b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .upl-meta small { color: var(--al-muted); } .upl-err { color: var(--al-danger-ink); }
      .upl-btn { display: grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-muted); cursor: pointer; } .upl-btn:hover { background: var(--al-surface-2); color: var(--al-fg); } .upl-btn:focus-visible { ${FOCUS} }
    `,
    motion: '.upl-item { animation: rise .6s cubic-bezier(.2, .7, .2, 1) both; } .upl-item:nth-child(2) { animation-delay: .08s; } .upl-item:nth-child(3) { animation-delay: .16s; }',
  },
  {
    id: 'upload-avatar', name: 'Profile photo uploader',
    blurb: 'A profile photo block: a large round avatar with a small camera badge, short guidelines, an Upload new button that opens the file picker and a Remove button. Stacks neatly on a narrow screen.',
    tags: ['avatar', 'profile', 'photo', 'upload'],
    build: () => h('form.al-card', { action: '/profile/photo', method: 'post', enctype: 'multipart/form-data' },
      h('div.upl-row', {},
        h('span.upl-av', {}, avatar(3, 'xl'), h('span.upl-cam', { 'aria-hidden': 'true' }, icon('camera', { size: 14 }))),
        h('div.upl-info', {},
          h('h3.al-h4', {}, 'Profile photo'),
          h('p.al-muted.al-small', {}, 'JPG or PNG, at least 400 × 400 pixels.'),
          h('div.upl-btns', {},
            h('label.al-btn.al-btn--secondary.al-btn--sm.upl-pick', {}, h('input.al-sr', { type: 'file', name: 'photo', accept: 'image/png,image/jpeg' }), icon('upload', { size: 16 }), 'Upload new'),
            h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Remove'))))),
    css: `
      width: min(100%, 28rem); padding: 1.5rem; ${PICK}
      .upl-row { display: flex; flex-wrap: wrap; align-items: center; gap: 1.25rem; } .upl-av { position: relative; display: inline-flex; } .upl-cam { position: absolute; inset-block-end: -.1rem; inset-inline-end: -.1rem; display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border: .15rem solid var(--al-surface); border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); }
      .upl-info { display: grid; flex: 1; gap: .35rem; min-width: 12rem; } .upl-info > * { margin: 0; } .upl-btns { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .35rem; }
    `,
    motion: RISE,
  },
  {
    id: 'upload-image-grid', name: 'Photo grid uploader',
    blurb: 'A grid of uploaded photos with a Cover badge on the first, a round remove button on each (tick it and the photo drops out) and a dashed Add photos tile. Two columns on phones, four on large screens.',
    tags: ['gallery', 'images', 'remove', 'multi-upload'],
    build: (c) => h('form.al-card', { action: '/listing/photos', method: 'post', enctype: 'multipart/form-data' },
      h('header.upl-head', {}, h('h3.al-h4', {}, 'Gallery photos'), h('p.al-muted.al-small', {}, 'The first photo is used as the cover.')),
      h('ul.upl-grid', {},
        [1, 2, 3, 4, 5].map((i) => h('li.upl-cell', {},
          photo({ theme: 'interior', n: i, ratio: '1 / 1', cls: 'al-photo--flat', sizes: '10rem' }),
          i === 1 ? h('span.al-badge.al-badge--solid.upl-cover', {}, 'Cover') : null,
          h('label.upl-x', {}, h('input.al-sr', { type: 'checkbox', name: c.id(`rm${i}`), 'aria-label': `Remove photo ${i}` }), icon('x', { size: 14 })))),
        h('li', {}, h('label.upl-add', {}, h('input.upl-file', { type: 'file', name: 'photos', multiple: true, accept: 'image/*' }), icon('plus', { size: 20 }), h('span', {}, 'Add photos'))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 40rem); padding: 1.25rem; ${HEAD} ${FILE} ${X}
      .upl-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 36em) { .upl-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
      .upl-cell { position: relative; overflow: hidden; border-radius: var(--al-radius-sm); } .upl-cell:has(input:checked) { display: none; } .upl-cell .upl-x { position: absolute; inset-block-start: .4rem; inset-inline-end: .4rem; z-index: 3; } .upl-cover { position: absolute; inset-block-start: .4rem; inset-inline-start: .4rem; z-index: 3; }
      .upl-add { position: relative; display: grid; place-content: center; justify-items: center; gap: .3rem; aspect-ratio: 1; border: 2px dashed var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface-2); color: var(--al-muted); font-size: .875rem; font-weight: 600; transition: border-color .15s ease, color .15s ease; } .upl-add:hover, .upl-add:has(.upl-file:focus-visible) { border-color: var(--al-accent); color: var(--al-accent-ink); } .upl-add:has(.upl-file:focus-visible) { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'upload-attachments', name: 'Inline attachments',
    blurb: 'A compact message form with an Attach files button and removable file chips beneath the text area. Each chip shows an icon, a name and a size, and a tick on its cross removes it. Chips wrap on narrow screens.',
    tags: ['attachments', 'chips', 'form', 'remove'],
    build: (c) => h('form.al-card', { action: '/support/new', method: 'post', enctype: 'multipart/form-data' },
      h('div.al-field', {}, h('label.al-label', { for: c.id('msg') }, 'How can we help?'), h('textarea.al-textarea', { id: c.id('msg'), name: 'message', rows: '3', placeholder: 'Describe the problem' })),
      h('div.upl-attach', {},
        h('label.al-btn.al-btn--secondary.al-btn--sm.upl-pick', {}, h('input.al-sr', { type: 'file', name: 'attachments', multiple: true }), icon('paperclip', { size: 16 }), 'Attach files'),
        h('ul.upl-chips', {}, CHIPS.map(([name, size, ic], i) => h('li.upl-chip', {}, icon(ic, { size: 16 }), h('span.upl-fn', {}, name), h('small', {}, size), h('label.upl-x', {}, h('input.al-sr', { type: 'checkbox', name: c.id(`a${i}`), 'aria-label': `Remove ${name}` }), icon('x', { size: 12 })))))),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send request')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 32rem); padding: 1.5rem; justify-items: start; & > .al-field { justify-self: stretch; } ${PICK} ${X}
      .upl-attach { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; }
      .upl-chips { display: flex; flex-wrap: wrap; gap: .4rem; margin: 0; padding: 0; list-style: none; } .upl-chip { display: inline-flex; align-items: center; gap: .45rem; max-width: 100%; min-height: 2.25rem; padding: .25rem .4rem .25rem .7rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: 999px; background: var(--al-surface-2); font-size: .875rem; } .upl-chip:has(input:checked) { display: none; } .upl-chip > .al-icon { flex: none; color: var(--al-muted); }
      .upl-fn { min-width: 0; overflow: hidden; font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .upl-chip small { color: var(--al-muted); } .upl-chip .upl-x { width: 1.4rem; height: 1.4rem; }
    `,
    motion: RISE,
  },
  {
    id: 'upload-progress-ring', name: 'Single upload with progress ring',
    blurb: 'One large upload in progress: a circular progress ring with the percentage in the middle, the file name, bytes sent and speed, and Pause and Cancel buttons. The ring is a plain SVG circle drawn with a dash.',
    tags: ['progress-ring', 'upload', 'pause', 'svg'],
    build: () => h('div.al-card', {},
      h('div.upl-dial', {}, h('svg.upl-ring', { viewBox: '0 0 36 36', role: 'img', 'aria-label': '68 percent uploaded' }, h('circle.upl-track', { cx: '18', cy: '18', r: '15.9155' }), h('circle.upl-arc', { cx: '18', cy: '18', r: '15.9155' })), h('span.upl-pct', { 'aria-hidden': 'true' }, '68%')),
      h('div.upl-text', {}, h('b', {}, 'Product-demo.mp4'), h('small', {}, '12.4 of 18.2 MB · 2.1 MB/s · 3 s left')),
      h('div.upl-btns', {}, h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, icon('pause', { size: 16 }), 'Pause'), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, 'Cancel'))),
    css: `
      display: grid; justify-items: center; gap: 1rem; width: min(100%, 22rem); padding: 1.75rem 1.5rem; text-align: center;
      .upl-dial { position: relative; display: grid; place-items: center; width: 6.5rem; height: 6.5rem; } .upl-ring { width: 100%; height: 100%; rotate: -90deg; }
      .upl-track { fill: none; stroke: var(--al-border-strong); stroke-width: 3; } .upl-arc { fill: none; stroke: var(--al-accent); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 68 100; }
      .upl-pct { position: absolute; color: var(--al-fg); font-family: var(--al-font-display); font-size: 1.5rem; font-weight: var(--al-h-weight); font-variant-numeric: tabular-nums; }
      .upl-text { display: grid; gap: .2rem; } .upl-text small { color: var(--al-muted); } .upl-btns { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; }
    `,
    motion: RISE,
  },
  {
    id: 'upload-csv-import', name: 'CSV import step',
    blurb: 'The first step of a data import: a three step indicator, a compact dropzone for a CSV file, a template download link, a first row option and Cancel and Next buttons. Steps are numbered with CSS counters.',
    tags: ['import', 'csv', 'wizard', 'steps'],
    build: (c) => h('form.al-card', { action: '/import', method: 'post', enctype: 'multipart/form-data' },
      h('ol.upl-steps', {}, ['Upload file', 'Map columns', 'Review'].map((t, i) => h('li', { 'aria-current': i === 0 ? 'step' : undefined }, t))),
      h('label.upl-zone', {}, h('input.upl-file', { type: 'file', name: 'csv', accept: '.csv,text/csv' }), h('span.al-ico.al-ico--round', {}, icon('file-spreadsheet', { size: 20 })), h('span.upl-t', {}, h('b', {}, 'Choose a CSV file'), ' or drop it here'), h('span.upl-s', {}, 'Up to 50,000 rows')),
      h('a.upl-tpl', { href: '/import/template.csv' }, icon('download', { size: 16 }), 'Download the CSV template'),
      h('label.al-check', {}, h('input', { type: 'checkbox', name: c.id('header'), checked: true }), h('span', {}, 'The first row contains column names')),
      h('div.upl-actions', {}, h('button.al-btn.al-btn--ghost', { type: 'reset' }, 'Cancel'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Next', icon('arrow-right', { size: 16 })))),
    css: `
      display: grid; gap: 1.25rem; width: min(100%, 34rem); padding: 1.5rem; ${ZONE} ${FILE}
      .upl-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; margin: 0; padding: 0; list-style: none; counter-reset: step; }
      .upl-steps li { display: grid; justify-items: center; gap: .35rem; color: var(--al-muted); font-size: .8125rem; font-weight: 600; text-align: center; } .upl-steps li::before { counter-increment: step; content: counter(step); display: grid; place-items: center; width: 1.75rem; height: 1.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; font-size: .8125rem; }
      .upl-steps li[aria-current='step'] { color: var(--al-fg); } .upl-steps li[aria-current='step']::before { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); }
      .upl-zone { padding: 1.5rem 1rem; } .upl-t { color: var(--al-muted); } .upl-t b { color: var(--al-fg); } .upl-s { color: var(--al-muted); font-size: .8125rem; }
      .upl-tpl { display: inline-flex; align-items: center; gap: .4rem; justify-self: start; min-height: 2.5rem; color: var(--al-accent-ink); font-weight: 600; text-decoration: none; } .upl-tpl:hover { text-decoration: underline; text-underline-offset: .2em; } .upl-tpl:focus-visible { ${FOCUS} }
      .upl-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .6rem; }
    `,
    motion: RISE,
  },
  {
    id: 'upload-cover-banner', name: 'Cover image uploader',
    blurb: 'A wide cover photo for a profile or page with a Change cover button (opens the file picker) and a Remove button laid over the image, and a line of size guidance beneath. The buttons wrap on small screens.',
    tags: ['cover', 'banner', 'image', 'change'],
    build: () => h('form.al-card', { action: '/page/cover', method: 'post', enctype: 'multipart/form-data' },
      h('div.al-onphoto.upl-cover', {},
        photo({ theme: 'nature', n: 4, ratio: '3 / 1', cls: 'al-photo--fill al-photo--flat', sizes: '40rem' }),
        h('div.upl-over', {}, h('label.al-btn.al-btn--inverse.al-btn--sm.upl-pick', {}, h('input.al-sr', { type: 'file', name: 'cover', accept: 'image/*' }), icon('image-up', { size: 16 }), 'Change cover'), h('button.al-btn.al-btn--inverse.al-btn--sm', { type: 'button' }, icon('trash-2', { size: 16 }), 'Remove'))),
      h('p.upl-hint', {}, 'Recommended size 1500 × 500 pixels. JPG or PNG, up to 5 MB.')),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden; ${PICK}
      .upl-cover { aspect-ratio: 3 / 1; min-height: 11rem; } .upl-over { position: absolute; inset-block-end: .75rem; inset-inline-end: .75rem; z-index: 3; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: .5rem; max-width: calc(100% - 1.5rem); }
      .upl-hint { margin: 0; padding: .85rem 1.1rem; color: var(--al-muted); font-size: .875rem; }
    `,
  },
  {
    id: 'upload-document-slots', name: 'Required document slots',
    blurb: 'A verification checklist with three document slots: a finished upload with a green tick and a Replace button, and two waiting slots with a primary Upload button. A progress bar shows 1 of 3 done.',
    tags: ['documents', 'verification', 'checklist', 'kyc'],
    build: () => h('form.al-card', { action: '/verify', method: 'post', enctype: 'multipart/form-data' },
      h('header.upl-head', {}, h('h3.al-h4', {}, 'Verify your identity'), h('p.al-muted.al-small', {}, 'Upload clear photos or scans. We delete them after review.')),
      h('ul.upl-slots', {}, SLOTS.map(([name, text, state]) => h('li.upl-slot', {},
        h('span', { class: ['al-ico', state === 'done' && 'al-ico--success'] }, icon(state === 'done' ? 'check' : 'file-text', { size: 18 })),
        h('div.upl-meta', {}, h('b', {}, name), h('small', {}, text)),
        h('label', { class: ['al-btn', state === 'done' ? 'al-btn--secondary' : 'al-btn--primary', 'al-btn--sm', 'upl-pick'] }, h('input.al-sr', { type: 'file', name: name.toLowerCase().replace(/[^a-z]+/g, '-'), accept: 'image/*,.pdf' }), state === 'done' ? 'Replace' : 'Upload')))),
      h('div.upl-sum', {}, h('span', {}, '1 of 3 uploaded'), h('progress.upl-bar', { value: '33', max: '100', 'aria-label': 'Documents uploaded' }))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 34rem); padding: 1.5rem; ${HEAD} ${BAR} ${PICK}
      .upl-slots { display: grid; gap: .5rem; margin: 0; padding: 0; list-style: none; } .upl-slot { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem; padding: .85rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius-sm); background: var(--al-surface); }
      .upl-meta { display: grid; flex: 1 1 10rem; gap: .15rem; min-width: 0; } .upl-meta small { color: var(--al-muted); overflow-wrap: anywhere; }
      .upl-sum { display: grid; gap: .4rem; color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
];
