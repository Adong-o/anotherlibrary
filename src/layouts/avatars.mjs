import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { avatar, avatars } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';
import { specRows, SPEC_CSS } from './_ui-kit.mjs';

const P = 'avt';
const initials = (n) => h('span', { class: `al-avatar al-avatar--${n + 1}`, 'aria-hidden': 'true' }, ['AY', 'DM', 'SL', 'KW'][n]);

export default [
  {
    id: 'avatars-sizes', name: 'Sizes, shapes and rings',
    blurb: 'Real portrait avatars in four sizes, circle and rounded-square shapes, initials as the fallback, a focus ring and a gradient story ring.',
    tags: ['sizes', 'shapes', 'initials', 'ring'],
    build: () => h('div', {}, specRows(P, [
      ['Sizes', avatar(0, 'sm'), avatar(1), avatar(2, 'lg'), avatar(3, 'xl')],
      ['Shapes', avatar(4, 'lg'), h('span.avt-sq', {}, avatar(5, 'lg')), h('span.avt-sq.avt-sq--soft', {}, avatar(6, 'lg'))],
      ['Initials', initials(0), initials(1), initials(2), initials(3)],
      ['Rings', h('span.avt-ring', {}, avatar(7, 'lg')), h('span.avt-story', {}, avatar(8, 'lg'))],
    ])),
    css: `${SPEC_CSS(P)}
      .avt-sq .al-avatar { border-radius: var(--al-radius-sm); }
      .avt-sq--soft .al-avatar { border-radius: calc(var(--al-radius) * 1.4); }
      .avt-ring { display: inline-flex; border-radius: 50%; box-shadow: 0 0 0 2px var(--al-bg), 0 0 0 4px var(--al-accent); }
      .avt-story { display: inline-flex; padding: 3px; border-radius: 50%; background: linear-gradient(135deg, var(--al-accent), var(--al-accent-2)); }
      .avt-story .al-avatar { box-shadow: 0 0 0 3px var(--al-bg); }`,
  },
  {
    id: 'avatars-stacks', name: 'Avatar stacks and groups',
    blurb: 'Overlapping avatar groups: a stack with an overflow counter, a stack that spreads on hover, one with a text summary and one with an add collaborator button.',
    tags: ['stack', 'group', 'overflow'],
    build: () => h('div', {}, specRows(P, [
      ['Stack', h('div.avt-group', {}, avatars(4, 0), h('span.avt-more', { 'aria-label': '12 more people' }, '+12'))],
      ['On hover', h('div.avt-spread', {}, avatars(5, 2))],
      ['With label', h('div.avt-group', {}, avatars(3, 4), h('p.avt-note', {}, 'Amina, Daniel and 3 others')),],
      ['Add', h('div.avt-group', {}, avatars(3, 1), h('button.avt-add', { type: 'button', 'aria-label': 'Add collaborator' }, icon('plus', { size: 18 })))],
    ])),
    css: `${SPEC_CSS(P)}
      .avt-group { display: inline-flex; align-items: center; gap: .6rem; }
      .avt-more { display: grid; place-items: center; min-width: 2.5rem; height: 2.5rem; margin-inline-start: -.6rem; padding-inline: .4rem; border-radius: 999px; background: var(--al-surface-2); color: var(--al-muted); font-size: .8125rem; font-weight: 700; box-shadow: 0 0 0 2px var(--al-bg); }
      .avt-spread .al-avatars .al-avatar { transition: margin .25s ease; }
      .avt-spread:hover .al-avatars .al-avatar + .al-avatar, .avt-spread:focus-within .al-avatars .al-avatar + .al-avatar { margin-inline-start: .15rem; }
      .avt-note { margin: 0; font-size: .875rem; color: var(--al-muted); }
      .avt-add { display: grid; place-items: center; width: 2.5rem; height: 2.5rem; margin-inline-start: -.2rem; border: var(--al-border-w) dashed var(--al-border-strong); border-radius: 50%; background: var(--al-surface); color: var(--al-muted); cursor: pointer; transition: border-color .15s ease, color .15s ease; }
      .avt-add:hover { border-color: var(--al-accent); color: var(--al-accent-ink); }`,
  },
  {
    id: 'avatars-presence', name: 'Team presence list',
    blurb: 'A team card where every portrait carries a presence dot (online, away, busy, offline) next to the person name and a human readable status line.',
    tags: ['presence', 'status', 'team'],
    build: () => h('div.al-card', {}, h('p.avt-head', {}, 'Team'), h('ul.avt-rows', {}, [['online', 'Active now', 0], ['away', 'Away for 20 minutes', 1], ['busy', 'In a meeting until 3 pm', 2], ['offline', 'Last seen yesterday', 3]].map(([s, t, i]) =>
      h('li', {}, h('span.avt-wrap', {}, avatar(i), h('span', { class: `avt-dot avt-dot--${s}`, role: 'img', 'aria-label': s })), h('div', {}, h('p.avt-name', {}, T.person(i).name), h('p.al-small.al-muted', {}, t)))))),
    css: `
      width: min(100%, 24rem); padding: clamp(1rem, 4vw, 1.4rem);
      .avt-head { margin: 0 0 .5rem; font-weight: 700; }
      .avt-rows { display: grid; margin: 0; padding: 0; list-style: none; }
      .avt-rows li { display: flex; align-items: center; gap: .85rem; padding-block: .7rem; }
      .avt-rows li + li { border-top: var(--al-hair) solid var(--al-border); }
      .avt-name { margin: 0; font-weight: 600; line-height: 1.3; } .avt-rows p + p { margin: 0; }
      .avt-wrap { position: relative; display: inline-flex; }
      .avt-dot { position: absolute; inset-block-end: -1px; inset-inline-end: -1px; width: .8rem; height: .8rem; border-radius: 50%; box-shadow: 0 0 0 2px var(--al-surface); }
      .avt-dot--online { background: var(--al-success); } .avt-dot--away { background: var(--al-warning); } .avt-dot--busy { background: var(--al-danger); } .avt-dot--offline { background: var(--al-border-strong); }`,
  },
  {
    id: 'avatars-profile-card', name: 'Profile card with cover photo',
    blurb: 'A profile card with a wide real cover photo, an extra large portrait overlapping its edge, name and role, follow and message buttons and a three-number stat row.',
    tags: ['profile', 'cover', 'photo'],
    build: () => h('article.al-card', {}, photo({ theme: 'nature', n: 4, ratio: '3 / 1', cls: 'al-photo--flat', sizes: '(min-width: 30em) 26rem, 100vw', w: 900 }),
      h('div.avt-body', {}, h('span.avt-big', {}, avatar(0, 'xl')),
        h('div.avt-who', {}, h('h3.avt-n', {}, T.person(0).name), h('p.al-muted', {}, `${T.person(0).role} at Northgate`)),
        h('div.avt-acts', {}, h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, icon('user-plus', { size: 16 }), 'Follow'), h('button.al-btn.al-btn--secondary.al-btn--sm', { type: 'button' }, icon('mail', { size: 16 }), 'Message')),
        h('dl.avt-stats', {}, [['Posts', '128'], ['Followers', '4.2k'], ['Following', '312']].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))))),
    css: `
      width: min(100%, 26rem); padding: 0; overflow: clip;
      .avt-body { display: grid; justify-items: start; gap: .75rem; padding: 0 clamp(1rem, 4vw, 1.5rem) clamp(1rem, 4vw, 1.5rem); }
      .avt-big { display: inline-flex; margin-top: -2.5rem; border-radius: 50%; box-shadow: 0 0 0 4px var(--al-surface); position: relative; z-index: 3; }
      .avt-n { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -.01em; }
      .avt-who p { margin: .1rem 0 0; }
      .avt-acts { display: flex; flex-wrap: wrap; gap: .5rem; }
      .avt-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; width: 100%; margin: .5rem 0 0; padding-top: 1rem; border-top: var(--al-hair) solid var(--al-border); }
      .avt-stats dt { font-size: .8125rem; color: var(--al-muted); }
      .avt-stats dd { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -.02em; }`,
  },
  {
    id: 'avatars-invite-list', name: 'Invite teammates',
    blurb: 'An invite panel: an email field with a role select and an Invite button, then the people already added with portrait, address, role select and remove button.',
    tags: ['invite', 'team', 'list'],
    build: (c) => h('div.al-card', {},
      h('p.avt-head', {}, 'Invite your team'),
      h('form.avt-form', { action: '/invite', method: 'post' }, h('label.al-sr', { for: c.id('em') }, 'Email address'), h('input.al-input', { id: c.id('em'), type: 'email', name: 'email', placeholder: 'name@company.com' }),
        h('label.al-sr', { for: c.id('role') }, 'Role'), h('select.al-select.avt-role', { id: c.id('role'), name: 'role' }, ['Editor', 'Viewer', 'Admin'].map((r) => h('option', {}, r))), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Invite')),
      h('ul.avt-rows', {}, [0, 1, 2].map((i) => h('li', {}, avatar(i * 2 + 1), h('div.avt-grow', {}, h('p.avt-name', {}, T.person(i * 2 + 1).name), h('p.al-small.al-muted', {}, `${T.person(i * 2 + 1).name.split(' ')[0].toLowerCase()}@company.com`)),
        h('select.al-select.avt-role', { 'aria-label': `Role for ${T.person(i * 2 + 1).name}` }, ['Editor', 'Viewer', 'Admin'].map((r, k) => h('option', { value: r, selected: k === i % 2 }, r))),
        h('button.al-btn.al-btn--ghost.al-btn--icon.al-btn--sm', { type: 'button', 'aria-label': `Remove ${T.person(i * 2 + 1).name}` }, icon('x', { size: 16 })))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 36rem); padding: clamp(1rem, 4vw, 1.5rem);
      .avt-head { margin: 0; font-size: 1.0625rem; font-weight: 700; }
      .avt-form { display: grid; gap: .5rem; grid-template-columns: minmax(0, 1fr); }
      @media (min-width: 36em) { .avt-form { grid-template-columns: minmax(0, 1fr) auto auto; } }
      .avt-role { width: auto; min-width: 7rem; }
      .avt-rows { display: grid; margin: 0; padding: 0; list-style: none; }
      .avt-rows li { display: flex; align-items: center; gap: .75rem; padding-block: .75rem; border-top: var(--al-hair) solid var(--al-border); }
      .avt-grow { flex: 1; min-width: 0; }
      .avt-name { margin: 0; font-weight: 600; line-height: 1.3; } .avt-grow p + p { margin: 0; overflow-wrap: anywhere; }`,
  },
];
