// Toolbars and editors: formatting bars, a selection bubble, a bulk action bar, an app header, a markdown editor with a preview tab,
// a slash menu, an image tool rail, a floating dock and a message composer. Toggles are checkboxes or radios, so they work with no script.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
// An icon button, an icon toggle (checkbox or radio inside a label), a divider and a scrolling bar.
const BTN = `.tbar-b { display: inline-grid; place-items: center; flex: none; width: 2.5rem; height: 2.5rem; padding: 0; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: inherit; cursor: pointer; transition: background-color .15s ease, color .15s ease; } .tbar-b:hover { background: color-mix(in oklab, currentColor 12%, transparent); } .tbar-b:focus-visible { ${FOCUS} }`;
const TOG = `.tbar-t { position: relative; display: inline-grid; flex: none; cursor: pointer; } .tbar-t > span { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: var(--al-radius-sm); color: var(--al-fg); transition: background-color .15s ease, color .15s ease; } .tbar-t:hover > span { background: var(--al-surface-2); } .tbar-t input:checked + span { background: var(--al-accent-soft); color: var(--al-accent-ink); } .tbar-t input:focus-visible + span { ${FOCUS} }`;
const SEP = '.tbar-sep { flex: none; align-self: center; width: 0; height: 1.5rem; margin-inline: .35rem; border-inline-start: var(--al-hair) solid var(--al-border-strong); }';
const BAR = '.tbar-bar { display: flex; align-items: center; gap: .15rem; padding: .35rem; overflow-x: auto; scrollbar-width: thin; }';
const sep = () => h('span.tbar-sep', { role: 'separator', 'aria-orientation': 'vertical' });
const btn = ([ic, t]) => h('button.tbar-b', { type: 'button', 'aria-label': t }, icon(ic, { size: 18 }));
const tog = (name, type = 'checkbox') => ([ic, t], i) => h('label.tbar-t', {}, h('input.al-sr', { type, name, value: slug(t), 'aria-label': t, checked: type === 'radio' && i === 0 }), h('span', {}, icon(ic, { size: 18 })));

const FILES = [['Brand guidelines.pdf', '2.4 MB', 'file-text'], ['Homepage-v3.fig', '18 MB', 'file'], ['Launch video.mp4', '240 MB', 'video'], ['Pricing sheet.xlsx', '96 KB', 'table'], ['Team photo.jpg', '3.1 MB', 'image']];
const BLOCKS = [['type', 'Text', 'Plain text, just start writing'], ['heading-1', 'Heading 1', 'Big section heading'], ['heading-2', 'Heading 2', 'Medium section heading'], ['list-todo', 'To-do list', 'Track tasks with checkboxes'], ['list', 'Bulleted list', 'A simple bulleted list'], ['quote', 'Quote', 'Capture a quote'], ['code', 'Code', 'A code snippet with highlighting']];

export default [
  {
    id: 'toolbars-text-format', name: 'Rich text toolbar',
    blurb: 'A rich text toolbar above an editable document: a text style menu, bold, italic, underline and strike toggles, list toggles, link and image buttons and undo and redo. It scrolls sideways on a narrow screen.',
    tags: ['editor', 'formatting', 'toolbar', 'toggle'],
    build: (c) => h('div.al-card', {},
      h('div.tbar-bar', { role: 'toolbar', 'aria-label': 'Text formatting' },
        h('label.al-sr', { for: c.id('style') }, 'Text style'),
        h('select.tbar-sel', { id: c.id('style'), name: 'style' }, ['Paragraph', 'Heading 1', 'Heading 2', 'Quote'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t))),
        sep(),
        [['bold', 'Bold'], ['italic', 'Italic'], ['underline', 'Underline'], ['strikethrough', 'Strikethrough']].map(tog('format')),
        sep(),
        [['list', 'Bulleted list'], ['list-ordered', 'Numbered list']].map(tog('lists')),
        sep(),
        [['link', 'Insert link'], ['image', 'Insert image']].map(btn),
        h('span.tbar-grow'),
        [['undo-2', 'Undo'], ['redo-2', 'Redo']].map(btn)),
      h('label.al-sr', { for: c.id('body') }, 'Document'),
      h('textarea.tbar-doc', { id: c.id('body'), name: 'body', rows: '7', value: 'Launch notes. The new editor ships on Tuesday, with comments, version history and a faster way to share a draft with your team.' })),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden; ${BAR} ${BTN} ${TOG} ${SEP}
      .tbar-sel { flex: none; min-height: 2.5rem; padding: 0 .6rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: var(--al-fg); font: inherit; font-weight: 600; cursor: pointer; } .tbar-sel:hover { background: var(--al-surface-2); } .tbar-sel:focus-visible { ${FOCUS} }
      .tbar-grow { flex: 1; min-width: .5rem; }
      .tbar-doc { display: block; width: 100%; min-height: 9rem; padding: 1rem 1.25rem; border: 0; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface); color: var(--al-fg); font: inherit; line-height: 1.65; resize: vertical; } .tbar-doc:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
    `,
    motion: RISE,
  },
  {
    id: 'toolbars-selection-bubble', name: 'Selection bubble toolbar',
    blurb: 'A floating toolbar that sits above selected text, with bold, italic and link buttons, a divider and an Ask AI action, plus a small arrow pointing at the highlight. Leaves room above so it never clips.',
    tags: ['bubble', 'selection', 'floating', 'ai'],
    build: () => h('div.al-card', {},
      h('p.tbar-text', {},
        h('span.tbar-anchor', {},
          h('mark.tbar-mark', {}, 'Small, honest details'),
          h('span.tbar-bubble', { role: 'toolbar', 'aria-label': 'Selection formatting' },
            [['bold', 'Bold'], ['italic', 'Italic'], ['link', 'Link']].map(btn),
            sep(),
            h('button.tbar-ai', { type: 'button' }, icon('sparkles', { size: 16 }), 'Ask AI'))),
        ' make a product feel finished, even when nobody can say why.'),
      h('p.tbar-text', {}, 'Polish them one at a time, and ship the rest.')),
    css: `
      display: grid; gap: .85rem; width: min(100%, 30rem); padding: 4.25rem 1.5rem 1.75rem; ${BTN} ${SEP}
      .tbar-text { margin: 0; font-size: 1.125rem; line-height: 1.7; }
      .tbar-anchor { position: relative; white-space: nowrap; } .tbar-mark { padding: .1rem .15rem; background: var(--al-accent-soft); color: var(--al-accent-ink); }
      .tbar-bubble { position: absolute; inset-block-end: calc(100% + .75rem); inset-inline-start: 0; z-index: 2; display: inline-flex; align-items: center; gap: .1rem; padding: .25rem; border-radius: var(--al-radius-sm); background: var(--al-fg); color: var(--al-bg); box-shadow: var(--al-shadow); white-space: nowrap; }
      .tbar-bubble::after { content: ''; position: absolute; inset-block-start: 100%; inset-inline-start: 1rem; border: .4rem solid transparent; border-top-color: var(--al-fg); }
      .tbar-bubble .tbar-b { width: 2.25rem; height: 2.25rem; } .tbar-bubble .tbar-sep { border-inline-start-color: color-mix(in oklab, var(--al-bg) 35%, transparent); }
      .tbar-ai { display: inline-flex; align-items: center; gap: .35rem; min-height: 2.25rem; padding: 0 .65rem; border: 0; border-radius: var(--al-radius-sm); background: transparent; color: inherit; font: inherit; font-size: .875rem; font-weight: 600; cursor: pointer; } .tbar-ai:hover { background: color-mix(in oklab, currentColor 12%, transparent); } .tbar-ai:focus-visible { ${FOCUS} }
    `,
    motion: '.tbar-bubble { animation: pop .45s cubic-bezier(.2, .7, .2, 1) both; transform-origin: 1rem 100%; }',
  },
  {
    id: 'toolbars-bulk-actions', name: 'Bulk action bar',
    blurb: 'A file list with checkboxes and a dark action bar that appears when something is selected, counting the picked rows live and offering Archive, Move and Delete. The count is pure CSS.',
    tags: ['bulk', 'selection', 'actions', 'counter'],
    build: (c) => h('div.al-card', {},
      h('ul.tbar-rows', {}, FILES.map(([name, size, ic], i) => h('li', {},
        h('label.tbar-row', {},
          h('input', { type: 'checkbox', name: c.id(`f${i}`), checked: i < 2, 'aria-label': `Select ${name}` }),
          h('span.al-ico', {}, icon(ic, { size: 18 })),
          h('span.tbar-name', {}, name),
          h('span.tbar-size', {}, size))))),
      h('div.tbar-bulk', { role: 'toolbar', 'aria-label': 'Bulk actions' },
        h('span.tbar-count', { 'aria-live': 'polite' }),
        h('div.tbar-acts', {},
          h('button.al-btn.al-btn--inverse.al-btn--sm', { type: 'button' }, icon('archive', { size: 16 }), 'Archive'),
          h('button.al-btn.al-btn--inverse.al-btn--sm', { type: 'button' }, icon('folder-input', { size: 16 }), 'Move'),
          h('button.al-btn.al-btn--danger.al-btn--sm', { type: 'button' }, icon('trash-2', { size: 16 }), 'Delete')))),
    css: `
      width: min(100%, 34rem); padding: 0; overflow: hidden; counter-reset: sel;
      .tbar-rows { margin: 0; padding: .5rem; list-style: none; counter-reset: sel; } .tbar-rows input:checked { counter-increment: sel; }
      .tbar-row { display: flex; align-items: center; gap: .85rem; min-height: 3.25rem; padding: .35rem .75rem; border-radius: var(--al-radius-sm); cursor: pointer; transition: background-color .15s ease; } .tbar-row:hover { background: var(--al-surface-2); } .tbar-row:has(input:checked) { background: var(--al-accent-soft); } .tbar-row:has(input:focus-visible) { ${FOCUS} }
      .tbar-row input { flex: none; width: 1.15rem; height: 1.15rem; margin: 0; accent-color: var(--al-accent); }
      .tbar-name { flex: 1; min-width: 0; overflow: hidden; color: var(--al-fg); font-weight: 600; text-overflow: ellipsis; white-space: nowrap; } .tbar-size { flex: none; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .tbar-bulk { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem 1rem; margin: 0 .5rem .5rem; padding: .6rem .75rem; border-radius: var(--al-radius-sm); background: var(--al-fg); color: var(--al-bg); }
      .tbar-count::before { content: counter(sel) ' selected'; font-weight: 700; } .tbar-acts { display: flex; flex-wrap: wrap; gap: .4rem; }
      &:not(:has(.tbar-rows input:checked)) .tbar-bulk { display: none; }
    `,
    motion: '.tbar-bulk { animation: rise .45s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'toolbars-app-header', name: 'Page toolbar',
    blurb: 'A page header toolbar for a list view: title with a count, a search field, a list and grid view switch, a Filter button and a primary New project button. Everything wraps cleanly on small screens.',
    tags: ['header', 'search', 'view-switch', 'actions'],
    build: (c) => h('div.al-card', {},
      h('div.tbar-head', {},
        h('div.tbar-title', {}, h('h3.al-h4', {}, 'Projects'), h('span.al-badge', {}, '24')),
        h('div.tbar-tools', { role: 'toolbar', 'aria-label': 'Project tools' },
          h('div.tbar-search', {},
            icon('search', { size: 18 }),
            h('label.al-sr', { for: c.id('q') }, 'Search projects'),
            h('input', { id: c.id('q'), type: 'search', name: 'q', placeholder: 'Search projects', autocomplete: 'off' })),
          h('div.al-seg', { role: 'radiogroup', 'aria-label': 'View' }, [['layout-list', 'List'], ['layout-grid', 'Grid']].map(([ic, t], i) =>
            h('label', {}, h('input', { type: 'radio', name: c.id('view'), value: slug(t), 'aria-label': `${t} view`, checked: i === 0 }), h('span.tbar-v', {}, icon(ic, { size: 18 }))))),
          h('button.al-btn.al-btn--secondary', { type: 'button' }, icon('list-filter', { size: 16 }), 'Filter'),
          h('button.al-btn.al-btn--primary', { type: 'button' }, icon('plus', { size: 16 }), 'New project')))),
    css: `
      width: min(100%, 56rem); padding: 0;
      .tbar-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .85rem 1.25rem; padding: 1rem 1.25rem; } .tbar-title { display: flex; align-items: center; gap: .6rem; } h3 { margin: 0; }
      .tbar-tools { display: flex; flex: 1 1 18rem; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: .6rem; }
      .tbar-search { position: relative; display: flex; flex: 1 1 12rem; align-items: center; min-width: 0; max-width: 20rem; } .tbar-search .al-icon { position: absolute; inset-inline-start: .8rem; color: var(--al-muted); pointer-events: none; }
      .tbar-search input { width: 100%; min-height: 2.75rem; padding: 0 .9rem 0 2.5rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-btn); background: var(--al-surface); color: var(--al-fg); font: inherit; } .tbar-search input:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 1px; border-color: var(--al-accent); } .tbar-search input::placeholder { color: var(--al-muted); }
      .tbar-v { display: grid; place-items: center; padding-inline: .75rem; }
    `,
    motion: RISE,
  },
  {
    id: 'toolbars-markdown-editor', name: 'Markdown editor with preview tab',
    blurb: 'A Write and Preview switch beside a markdown toolbar (heading, bold, italic, quote, code, link, list). Switching shows the rendered result and dims the toolbar, using radios and :has() only.',
    tags: ['markdown', 'editor', 'preview', 'tabs'],
    build: (c) => h('div.al-card', {},
      h('div.tbar-top', {},
        h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Editor mode' },
          h('label', {}, h('input.tbar-w', { type: 'radio', name: c.id('mode'), value: 'write', checked: true }), h('span', {}, 'Write')),
          h('label', {}, h('input.tbar-p', { type: 'radio', name: c.id('mode'), value: 'preview' }), h('span', {}, 'Preview'))),
        h('div.tbar-bar', { role: 'toolbar', 'aria-label': 'Markdown formatting' }, [['heading', 'Heading'], ['bold', 'Bold'], ['italic', 'Italic'], ['quote', 'Quote'], ['code', 'Code'], ['link', 'Link'], ['list', 'List']].map(btn))),
      h('div.tbar-write', {},
        h('label.al-sr', { for: c.id('md') }, 'Markdown'),
        h('textarea', { id: c.id('md'), name: 'markdown', rows: '8', value: '## Release notes\n\nVersion 2.4 adds **keyboard shortcuts** and a faster search.\n\n- Press `?` to see every shortcut\n- Search now ignores typos' })),
      h('div.tbar-view', {},
        h('h4', {}, 'Release notes'),
        h('p', {}, 'Version 2.4 adds ', h('b', {}, 'keyboard shortcuts'), ' and a faster search.'),
        h('ul', {}, h('li', {}, 'Press ', h('code', {}, '?'), ' to see every shortcut'), h('li', {}, 'Search now ignores typos')))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${BAR} ${BTN}
      .tbar-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .35rem .75rem; padding: .5rem .5rem .5rem .75rem; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); } .tbar-top .tbar-bar { padding: 0; max-width: 100%; }
      .tbar-write textarea { display: block; width: 100%; min-height: 12rem; padding: 1rem 1.25rem; border: 0; background: var(--al-surface); color: var(--al-fg); font-family: var(--al-font-mono); font-size: .9375rem; line-height: 1.6; resize: vertical; } .tbar-write textarea:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .tbar-view { display: none; min-height: 12rem; padding: 1rem 1.25rem; } .tbar-view > * { margin: 0 0 .75rem; } .tbar-view h4 { font-family: var(--al-font-display); font-size: 1.375rem; } .tbar-view ul { padding-inline-start: 1.25rem; } .tbar-view code { padding: .1rem .35rem; border-radius: .25rem; background: var(--al-surface-2); font-family: var(--al-font-mono); font-size: .875em; }
      &:has(.tbar-p:checked) .tbar-view { display: block; } &:has(.tbar-p:checked) .tbar-write { display: none; } &:has(.tbar-p:checked) .tbar-top .tbar-bar { opacity: .4; pointer-events: none; } &:has(.tbar-w:checked) .tbar-view { display: none; }
    `,
  },
  {
    id: 'toolbars-slash-menu', name: 'Slash command block menu',
    blurb: 'A block picker that opens under a slash in an editor: seven block types with an icon, a title and a one-line hint, the first row highlighted and a blinking caret on the line above.',
    tags: ['slash-menu', 'blocks', 'editor', 'menu'],
    build: () => h('div.al-card', {},
      h('p.tbar-line', {}, 'Plan the launch week'),
      h('p.tbar-line', {}, h('span.tbar-typed', {}, '/'), h('span.tbar-caret', { 'aria-hidden': 'true' })),
      h('nav.tbar-menu', { 'aria-label': 'Insert block' },
        h('p.tbar-hd', {}, 'Basic blocks'),
        h('ul', {}, BLOCKS.map(([ic, title, text], i) => h('li', {},
          h('a.tbar-opt', { href: `/insert/${slug(title)}`, 'aria-current': i === 0 ? 'true' : undefined },
            h('span.al-ico', {}, icon(ic, { size: 18 })),
            h('span.tbar-opt-t', {}, h('b', {}, title), h('small', {}, text)))))))),
    css: `
      display: grid; gap: .5rem; width: min(100%, 26rem); padding: 1.25rem;
      .tbar-line { margin: 0; color: var(--al-fg); font-size: 1.0625rem; line-height: 1.6; } .tbar-typed { color: var(--al-muted); } .tbar-caret { display: inline-block; width: .125rem; height: 1.2em; margin-inline-start: .1rem; vertical-align: text-bottom; background: var(--al-accent); }
      .tbar-menu { overflow: hidden; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow); } .tbar-menu ul { display: grid; max-height: 18rem; margin: 0; padding: .25rem .4rem .4rem; overflow-y: auto; list-style: none; }
      .tbar-hd { margin: 0; padding: .6rem .85rem .3rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
      .tbar-opt { display: flex; align-items: center; gap: .75rem; min-height: 2.75rem; padding: .35rem .5rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; } .tbar-opt:hover, .tbar-opt[aria-current='true'] { background: var(--al-accent-soft); } .tbar-opt:focus-visible { ${FOCUS} }
      .tbar-opt-t { display: grid; min-width: 0; } .tbar-opt-t small { overflow: hidden; color: var(--al-muted); text-overflow: ellipsis; white-space: nowrap; }
    `,
    motion: '.tbar-caret { animation: blink 1.1s steps(1) infinite; } .tbar-menu { animation: rise .5s cubic-bezier(.2, .7, .2, 1) both; }',
  },
  {
    id: 'toolbars-image-rail', name: 'Image editor tool rail',
    blurb: 'An image editing layout: a rail of six tools (select, crop, rotate, text, draw, filters) with undo and redo, beside a photo with a crop frame and corner handles. The rail runs along the top on phones.',
    tags: ['image-editor', 'tools', 'rail', 'crop'],
    build: (c) => h('div.al-card', {},
      h('div.tbar-editor', {},
        h('div.tbar-rail', { role: 'toolbar', 'aria-label': 'Image tools' },
          [['mouse-pointer-2', 'Select'], ['crop', 'Crop'], ['rotate-cw', 'Rotate'], ['type', 'Text'], ['pen-line', 'Draw'], ['sliders-horizontal', 'Filters']].map(tog(c.id('tool'), 'radio')),
          sep(),
          [['undo-2', 'Undo'], ['redo-2', 'Redo']].map(btn)),
        h('div.al-onphoto.tbar-canvas', {},
          photo({ theme: 'travel', n: 2, ratio: '4 / 3', cls: 'al-photo--fill al-photo--flat', sizes: '28rem' }),
          h('div.tbar-crop', { 'aria-hidden': 'true' }, h('i.tbar-h'), h('i.tbar-h'), h('i.tbar-h'), h('i.tbar-h'))))),
    css: `
      width: min(100%, 40rem); padding: 0; overflow: hidden; ${BTN} ${TOG} ${SEP}
      .tbar-editor { display: grid; } @media (min-width: 36em) { .tbar-editor { grid-template-columns: auto minmax(0, 1fr); } }
      .tbar-rail { display: flex; align-items: center; gap: .15rem; padding: .4rem; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); background: var(--al-surface-2); scrollbar-width: thin; }
      @media (min-width: 36em) { .tbar-rail { flex-direction: column; overflow: visible; border-bottom: 0; border-inline-end: var(--al-hair) solid var(--al-border); } .tbar-rail .tbar-sep { width: 1.5rem; height: 0; margin: .35rem 0; border-inline-start: 0; border-top: var(--al-hair) solid var(--al-border-strong); } }
      .tbar-canvas { min-height: 14rem; aspect-ratio: 4 / 3; }
      .tbar-crop { position: absolute; inset: 14% 12%; z-index: 2; border: 2px solid var(--al-fg); box-shadow: 0 0 0 100vmax color-mix(in oklab, var(--al-bg) 55%, transparent); pointer-events: none; }
      .tbar-h { position: absolute; width: .75rem; height: .75rem; border-radius: .15rem; background: var(--al-fg); } .tbar-h:nth-child(1) { inset-block-start: -.4rem; inset-inline-start: -.4rem; } .tbar-h:nth-child(2) { inset-block-start: -.4rem; inset-inline-end: -.4rem; } .tbar-h:nth-child(3) { inset-block-end: -.4rem; inset-inline-start: -.4rem; } .tbar-h:nth-child(4) { inset-block-end: -.4rem; inset-inline-end: -.4rem; }
    `,
  },
  {
    id: 'toolbars-floating-dock', name: 'Floating canvas dock',
    blurb: 'A floating tool dock for canvas apps: select, hand, shape, pen and text tools, a zoom control and a Present button in a rounded bar anchored to the bottom of a dotted canvas. Scrolls inside itself when narrow.',
    tags: ['dock', 'canvas', 'tools', 'zoom'],
    build: (c) => h('div.al-card', {},
      h('div.tbar-stage', {},
        h('span.tbar-shape'), h('span.tbar-shape'), h('span.tbar-shape'),
        h('div.tbar-dock', { role: 'toolbar', 'aria-label': 'Canvas tools' },
          [['mouse-pointer-2', 'Select'], ['hand', 'Pan'], ['square', 'Rectangle'], ['pen-tool', 'Pen'], ['type', 'Text']].map(tog(c.id('tool'), 'radio')),
          sep(),
          h('button.tbar-b', { type: 'button', 'aria-label': 'Zoom out' }, icon('minus', { size: 18 })),
          h('span.tbar-zoom', {}, '100%'),
          h('button.tbar-b', { type: 'button', 'aria-label': 'Zoom in' }, icon('plus', { size: 18 })),
          sep(),
          h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, icon('play', { size: 14 }), 'Present')))),
    css: `
      width: min(100%, 38rem); padding: 0; overflow: hidden; ${BTN} ${TOG} ${SEP}
      .tbar-stage { position: relative; min-height: 20rem; background: var(--al-surface-2) radial-gradient(circle, var(--al-border-strong) 1px, transparent 1px) 0 0 / 1.25rem 1.25rem; }
      .tbar-shape { position: absolute; border: var(--al-border-w) solid var(--al-accent); background: var(--al-accent-soft); } .tbar-shape:nth-child(1) { inset-block-start: 14%; inset-inline-start: 10%; width: 34%; height: 28%; border-radius: var(--al-radius-sm); } .tbar-shape:nth-child(2) { inset-block-start: 22%; inset-inline-end: 12%; width: 22%; aspect-ratio: 1; border-radius: 50%; background: var(--al-surface); } .tbar-shape:nth-child(3) { inset-block-start: 46%; inset-inline-start: 34%; width: 30%; height: 16%; border-style: dashed; border-radius: var(--al-radius-sm); background: transparent; }
      .tbar-dock { position: absolute; inset-block-end: 1rem; inset-inline: 0; display: flex; align-items: center; gap: .15rem; width: max-content; max-width: calc(100% - 1.5rem); margin-inline: auto; padding: .35rem; overflow-x: auto; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); box-shadow: var(--al-shadow); scrollbar-width: none; }
      .tbar-zoom { flex: none; min-width: 3rem; color: var(--al-fg); font-size: .875rem; font-weight: 600; text-align: center; font-variant-numeric: tabular-nums; } .tbar-dock .al-btn { flex: none; }
    `,
    motion: RISE,
  },
  {
    id: 'toolbars-composer', name: 'Message composer',
    blurb: 'A chat composer: a formatting toggle row on top, a growing text area, then attach, emoji and mention buttons on the left and a keyboard hint with a Send button on the right. Wraps on narrow screens.',
    tags: ['composer', 'chat', 'formatting', 'send'],
    build: (c) => h('form.al-card', { action: '/messages', method: 'post' },
      h('div.tbar-bar', { role: 'toolbar', 'aria-label': 'Formatting' },
        [['bold', 'Bold'], ['italic', 'Italic'], ['code', 'Code']].map(tog('format')),
        sep(),
        [['list', 'Bulleted list'], ['link', 'Link']].map(tog('insert'))),
      h('label.al-sr', { for: c.id('msg') }, 'Message'),
      h('textarea.tbar-box', { id: c.id('msg'), name: 'message', rows: '3', placeholder: 'Message #design-team' }),
      h('div.tbar-foot', {},
        h('div.tbar-bar', { role: 'toolbar', 'aria-label': 'Add to message' }, [['paperclip', 'Attach a file'], ['smile', 'Add an emoji'], ['at-sign', 'Mention someone']].map(btn)),
        h('div.tbar-send', {},
          h('span.tbar-hint', {}, h('kbd', {}, '⌘'), h('kbd', {}, '↵')),
          h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'submit' }, icon('send', { size: 16 }), 'Send')))),
    css: `
      width: min(100%, 36rem); padding: 0; overflow: hidden; ${BAR} ${BTN} ${TOG} ${SEP}
      .tbar-bar:first-child { border-bottom: var(--al-hair) solid var(--al-border); }
      .tbar-box { display: block; width: 100%; min-height: 5.5rem; padding: .85rem 1.1rem; border: 0; background: var(--al-surface); color: var(--al-fg); font: inherit; line-height: 1.55; resize: vertical; } .tbar-box::placeholder { color: var(--al-muted); } .tbar-box:focus-visible { outline: 2px solid var(--al-ring); outline-offset: -2px; }
      .tbar-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .25rem .75rem; padding-inline-end: .6rem; padding-bottom: .35rem; } .tbar-foot .tbar-bar { color: var(--al-muted); }
      .tbar-send { display: flex; align-items: center; gap: .75rem; } .tbar-hint { display: inline-flex; gap: .2rem; } .tbar-hint kbd { display: inline-grid; place-items: center; min-width: 1.4rem; padding: .05rem .35rem; border: var(--al-hair) solid var(--al-border-strong); border-bottom-width: 2px; border-radius: .3rem; background: var(--al-surface-2); color: var(--al-muted); font: 600 .75rem / 1.4 var(--al-font-mono); }
    `,
    motion: RISE,
  },
];
