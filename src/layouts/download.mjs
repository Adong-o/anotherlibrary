// Download and install: package manager tabs, platform cards, app store with QR, build table.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { mock, storeButtons, qr } from '../engine/parts.mjs';

const HEAD = '.dl-wrap { display: grid; gap: clamp(2rem, 5vw, 3rem); } .dl-head { display: grid; justify-items: center; gap: 1rem; margin-inline: auto; max-width: 40rem; text-align: center; } .dl-head > * { margin: 0; }';
const head = (i) => h('header.dl-head', {}, h('h2.al-h2', {}, T.sec('download', i)), h('p.al-lead', {}, T.secLead('download', i)));
const PM = [['npm', 'npm install anotherlibrary'], ['pnpm', 'pnpm add anotherlibrary'], ['yarn', 'yarn add anotherlibrary'], ['bun', 'bun add anotherlibrary']];
const PM_CSS = PM.map((_, i) => { const n = i + 1; return `
      .dl-install:has(.dl-r${n}:checked) .dl-cmd--${n} { display: flex; }
      .dl-install:has(.dl-r${n}:checked) .dl-tab:nth-child(${n}) { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      .dl-install:has(.dl-r${n}:focus-visible) .dl-tab:nth-child(${n}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`; }).join('');
const PLATFORMS = [['laptop', 'macOS', 'Apple silicon and Intel', '84 MB'], ['monitor', 'Windows', 'Windows 10 and 11', '91 MB'], ['terminal', 'Linux', 'AppImage, deb and rpm', '78 MB']];
const BUILDS = [['macOS (Apple silicon)', '2.8.0', '84 MB', 'a41f 09c2 7be3'], ['macOS (Intel)', '2.8.0', '88 MB', '77de 3b10 c9a5'], ['Windows x64', '2.8.0', '91 MB', 'e0c8 52fa 1d66'], ['Linux AppImage', '2.8.0', '78 MB', '3b9a d7e4 06c1']];

export default [
  {
    id: 'download-install-tabs', name: 'Install command with package tabs',
    blurb: 'A dark command block with four package manager tabs (npm, pnpm, yarn, bun) switched by radio inputs, a requirements line and quick links to docs and releases. Works without a script.',
    tags: ['install', 'command', 'tabs', 'developer'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.dl-wrap.dl-install', {},
      PM.map((_, i) => h(`input.al-sr.dl-r${i + 1}`, { type: 'radio', name: c.id('pm'), id: c.id(`p${i}`), checked: i === 0 })), head(2),
      h('div.dl-box', {}, h('div.dl-tabs', { role: 'group', 'aria-label': 'Package manager' }, PM.map(([n], i) => h('label.dl-tab', { for: c.id(`p${i}`) }, n))),
        PM.map(([, cmd], i) => h(`div.dl-cmd.dl-cmd--${i + 1}`, {}, h('span.dl-prompt', { 'aria-hidden': 'true' }, '$'), h('code', {}, cmd)))),
      h('p.al-small.al-muted.dl-req', {}, 'Requires Node 20 or newer. Works in any bundler.'),
      h('div.dl-links', {}, h('a.al-link', { href: '#docs' }, 'Read the docs', icon('arrow-right', { size: 16 })), h('a.al-link', { href: '#releases' }, 'Release notes', icon('arrow-right', { size: 16 }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .dl-install { position: relative; }
      .dl-box { overflow: hidden; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface-2); }
      .dl-tabs { display: flex; gap: .25rem; padding: .5rem; overflow-x: auto; border-bottom: var(--al-hair) solid var(--al-border); scrollbar-width: none; }
      .dl-tab { display: inline-flex; align-items: center; min-height: 2.5rem; padding-inline: 1rem; border-radius: var(--al-radius-sm); color: var(--al-muted); font: 600 .875rem var(--al-font-mono); cursor: pointer; transition: background-color .15s ease, color .15s ease; } .dl-tab:hover { color: var(--al-fg); }
      .dl-cmd { display: none; align-items: center; gap: .85rem; padding: 1.4rem 1.25rem; overflow-x: auto; } .dl-prompt { color: var(--al-accent-ink); font: 600 1rem var(--al-font-mono); user-select: none; } .dl-cmd code { font: 500 1rem var(--al-font-mono); white-space: nowrap; }
      .dl-req { margin: 0; text-align: center; } .dl-links { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem 2rem; }
      ${PM_CSS}
    `,
    motion: '.dl-cmd { animation: fade .3s ease both; }',
  },
  {
    id: 'download-platform-cards', name: 'Platform cards',
    blurb: 'Three cards for macOS, Windows and Linux, each with an icon, supported versions, file size and a primary download button, plus an other-downloads link. One column on phones.',
    tags: ['platforms', 'cards', 'download', 'desktop-app'],
    build: () => h('section', {}, h('div.al-container.dl-wrap', {}, head(1),
      h('div.dl-plat', {}, PLATFORMS.map(([ic, n, sub, size], i) => h('article.al-card.dl-card', {}, h('span.al-ico', {}, icon(ic)), h('div.dl-card__text', {}, h('h3.al-h4', {}, n), h('span.al-small.al-muted', {}, sub)),
        h('a', { class: ['al-btn', i === 0 ? 'al-btn--primary' : 'al-btn--secondary', 'al-btn--block'], href: `#download-${n.toLowerCase()}` }, icon('download', { size: 18 }), 'Download', h('span.al-sr', {}, ` for ${n}`)), h('span.al-small.al-muted', {}, `v2.8.0 · ${size}`)))),
      h('p.dl-other', {}, h('a.al-link', { href: '#all-downloads' }, 'Other downloads and checksums', icon('arrow-right', { size: 16 }))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .dl-plat { display: grid; gap: 1.25rem; } @media (min-width: 48em) { .dl-plat { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .dl-card { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1rem; min-width: 0; } .dl-card > .al-btn { margin-top: .5rem; } .dl-card__text { display: grid; gap: .2rem; } .dl-card__text h3 { margin: 0; }
      .dl-other { margin: 0; text-align: center; }
    `,
    motion: '.dl-card { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .dl-card:nth-child(2) { animation-delay: .08s; } .dl-card:nth-child(3) { animation-delay: .16s; }',
  },
  {
    id: 'download-store-qr', name: 'App stores with QR and phone',
    blurb: 'Headline, two store buttons and a scan-to-install QR card on the left, a phone showing the app on the right. The mobile-app download block for landing pages; the phone sits above on small screens.',
    tags: ['mobile-app', 'qr', 'store-buttons', 'phone'],
    build: () => h('section', {}, h('div.al-container.dl-split', {},
      h('div.dl-copy', {}, h('h2.al-h2', {}, T.sec('download', 0)), h('p.al-lead', {}, T.secLead('download', 1)), h('div.dl-stores', {}, storeButtons({ lg: true })),
        h('div.dl-qr', {}, h('div.dl-qr__code', { 'aria-hidden': 'true' }, qr(5)), h('p.al-small.al-muted', {}, 'Scan with your camera to install on your phone.'))),
      h('div.dl-phone', {}, mock('phone', { seed: 2 })))),
    css: `
      padding-block: var(--al-section-y);
      .dl-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: center; } @media (min-width: 56em) { .dl-split { grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); } }
      .dl-copy { display: grid; justify-items: start; gap: 1.25rem; min-width: 0; } .dl-copy > * { margin: 0; } .dl-stores { display: flex; flex-wrap: wrap; gap: .75rem; }
      .dl-qr { display: flex; align-items: center; gap: 1rem; max-width: 24rem; padding: 1rem; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); } .dl-qr p { margin: 0; } .dl-qr__code { flex: none; width: 5.5rem; color: var(--al-fg); } .dl-qr__code svg { display: block; width: 100%; height: auto; }
      .dl-phone { order: -1; width: min(100%, 17rem); justify-self: center; min-width: 0; } @media (min-width: 56em) { .dl-phone { order: 0; } }
    `,
    motion: '.dl-phone { animation: float 6s ease-in-out infinite; }',
  },
  {
    id: 'download-build-table', name: 'Release builds table',
    blurb: 'A table of the current release by platform with version, file size, a short checksum and a download button on every row. Scrolls sideways inside its frame on narrow screens.',
    tags: ['table', 'releases', 'checksums', 'builds'],
    build: () => h('section', {}, h('div.al-container.dl-wrap', {}, head(1),
      h('div.dl-scroll', {}, h('table.dl-table', {}, h('caption.al-sr', {}, 'Latest release builds'),
        h('thead', {}, h('tr', {}, ['Platform', 'Version', 'Size', 'SHA-256 (start)', ''].map((t, i) => h('th', { scope: 'col' }, t || h('span.al-sr', {}, 'Download'))))),
        h('tbody', {}, BUILDS.map(([p, v, s, sum]) => h('tr', {}, h('th', { scope: 'row' }, p), h('td', {}, v), h('td', {}, s), h('td', {}, h('code', {}, sum)),
          h('td', {}, h('a.al-btn.al-btn--secondary.al-btn--sm', { href: `#get-${p.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` }, icon('download', { size: 16 }), 'Download', h('span.al-sr', {}, ` ${p}`)))))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .dl-scroll { position: relative; overflow-x: auto; border: var(--al-hair) solid var(--al-border); border-radius: var(--al-radius); }
      .dl-table { width: 100%; min-width: 38rem; border-collapse: collapse; text-align: start; } .dl-table th, .dl-table td { padding: .9rem 1.1rem; border-bottom: var(--al-hair) solid var(--al-border); text-align: start; white-space: nowrap; }
      .dl-table thead th { background: var(--al-surface-2); color: var(--al-muted); font-size: .8125rem; font-weight: 600; letter-spacing: .02em; } .dl-table tbody tr:last-child > * { border-bottom: 0; } .dl-table td:last-child { text-align: end; } .dl-table code { color: var(--al-muted); font: 500 .875rem var(--al-font-mono); }
    `,
  },
];
