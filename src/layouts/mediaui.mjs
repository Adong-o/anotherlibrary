// Media players: audio, mini bar, video, podcast episode, playlist, voice messages, recorder and video cards.
// Play and pause is a checkbox that swaps two icons, so the controls show a state with no script. Seek bars are real range inputs.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const RISE = 'animation: rise .7s cubic-bezier(.2, .7, .2, 1) both;';
const BTN = `.media-btn { display: inline-grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; padding: 0; border: 0; border-radius: 50%; background: transparent; color: inherit; cursor: pointer; transition: background-color .15s ease; } .media-btn:hover { background: color-mix(in oklab, currentColor 12%, transparent); } .media-btn:focus-visible { ${FOCUS} }`;
const PLAY = (s = '3.5rem') => `.media-play { position: relative; display: inline-grid; place-items: center; flex: none; width: ${s}; height: ${s}; border-radius: 50%; background: var(--al-accent); color: var(--al-accent-fg); cursor: pointer; transition: scale .15s ease; } .media-play:hover { scale: 1.06; } .media-play svg { grid-area: 1 / 1; } .media-play svg:nth-of-type(2) { display: none; } .media-play:has(input:checked) svg:nth-of-type(1) { display: none; } .media-play:has(input:checked) svg:nth-of-type(2) { display: block; } .media-play:has(input:focus-visible) { ${FOCUS} }`;
const SEEK = '.media-seek { display: block; width: 100%; height: 1.5rem; margin: 0; accent-color: var(--al-accent); cursor: pointer; } .media-seek:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; border-radius: 999px; }';
const ELLIPSIS = 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;';
const ctl = (ic, t) => h('button.media-btn', { type: 'button', 'aria-label': t }, icon(ic, { size: 20 }));
const play = (name, label, size = 24) => h('label.media-play', {}, h('input.al-sr', { type: 'checkbox', name, 'aria-label': label }), icon('play', { size }), icon('pause', { size }));

const TRACKS = [['Midnight Drive', 'The Lowlands', 'Night Signals', '3:42'], ['Paper Planes', 'Odeon', 'Small Hours', '4:05'], ['Harbour Lights', 'Mina Okafor', 'Salt', '2:58'], ['Slow Burn', 'The Lowlands', 'Night Signals', '3:31'], ['Afterglow', 'Odeon', 'Small Hours', '5:12']];
const WAVE = [4, 9, 6, 14, 10, 18, 12, 8, 16, 20, 11, 7, 13, 17, 9, 5, 12, 15, 8, 11, 6, 10, 14, 7, 5, 9, 4, 6];
const WAVE_RULES = WAVE.map((v, i) => `.media-wave i:nth-child(${i + 1}) { height: ${(v / 16).toFixed(3)}rem; }`).join(' ');
const LIVE = Array.from({ length: 30 }, (_, i) => 22 + ((i * 37) % 60));
const LIVE_RULES = LIVE.map((v, i) => `.media-live i:nth-child(${i + 1}) { height: ${v}%; animation-delay: ${((i * 70) % 700) / 1000}s; }`).join(' ');
const VIDEOS = [['Designing a calmer inbox', 'Studio Nine', '48K views', '2 weeks ago', '12:04', 'workspace'], ['Why we rebuilt our pricing page', 'Northwind', '120K views', '1 month ago', '8:31', 'office'], ['A weekend in Lisbon', 'Wander Notes', '9.4K views', '3 days ago', '15:47', 'travel']];

export default [
  {
    id: 'mediaui-audio-player', name: 'Audio player card',
    blurb: 'A music player card: square cover art, title and artist with a like toggle, a seek bar with elapsed and total time, then shuffle, previous, a large play and pause button, next and repeat.',
    tags: ['audio', 'player', 'music', 'controls'],
    build: (c) => h('div.al-card', {},
      photo({ theme: 'music', n: 2, ratio: '1 / 1', cls: 'al-photo--flat', sizes: '22rem' }),
      h('div.media-info', {},
        h('span', {}, h('b.media-title', {}, 'Midnight Drive'), h('small', {}, 'The Lowlands · Night Signals')),
        h('label.media-like', {}, h('input.al-sr', { type: 'checkbox', name: c.id('like'), 'aria-label': 'Like this song' }), icon('heart', { size: 20 }))),
      h('div.media-scrub', {},
        h('label.al-sr', { for: c.id('seek') }, 'Seek'),
        h('input.media-seek', { id: c.id('seek'), type: 'range', name: 'seek', min: '0', max: '222', value: '84' }),
        h('div.media-times', {}, h('span', {}, '1:24'), h('span', {}, '3:42'))),
      h('div.media-controls', {}, ctl('shuffle', 'Shuffle'), ctl('skip-back', 'Previous song'), play(c.id('play'), 'Play'), ctl('skip-forward', 'Next song'), ctl('repeat', 'Repeat'))),
    css: `
      display: grid; gap: 1.1rem; width: min(100%, 22rem); padding: 1.25rem; ${BTN} ${PLAY()} ${SEEK}
      .media-info { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .media-info > span { display: grid; min-width: 0; } .media-title { font-family: var(--al-font-display); font-size: 1.25rem; ${ELLIPSIS} } .media-info small { color: var(--al-muted); ${ELLIPSIS} }
      .media-like { position: relative; display: grid; place-items: center; flex: none; width: 2.75rem; height: 2.75rem; border-radius: 50%; color: var(--al-muted); cursor: pointer; transition: color .15s ease; } .media-like:hover { color: var(--al-fg); } .media-like:has(input:checked) { color: var(--al-danger); } .media-like:has(input:checked) svg { fill: currentColor; } .media-like:has(input:focus-visible) { ${FOCUS} }
      .media-scrub { display: grid; gap: .1rem; } .media-times { display: flex; justify-content: space-between; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .media-controls { display: flex; align-items: center; justify-content: space-between; color: var(--al-fg); }
    `,
    motion: RISE,
  },
  {
    id: 'mediaui-mini-player', name: 'Mini player bar',
    blurb: 'A compact now playing bar: a thin progress line along the top, a small cover, the song and artist (cut with an ellipsis when long) and previous, play and next controls. Skip buttons hide on very narrow screens.',
    tags: ['mini-player', 'bar', 'now-playing', 'compact'],
    build: (c) => h('div.al-card', {},
      h('progress.media-line', { value: '38', max: '100', 'aria-label': 'Song progress' }),
      h('div.media-mini', {},
        h('div.media-thumb', {}, photo({ theme: 'music', n: 3, ratio: '1 / 1', cls: 'al-photo--fill al-photo--flat', sizes: '4rem' })),
        h('span.media-meta', {}, h('b', {}, 'Midnight Drive'), h('small', {}, 'The Lowlands')),
        h('div.media-ctl', {}, h('button.media-btn.media-skip', { type: 'button', 'aria-label': 'Previous song' }, icon('skip-back', { size: 18 })), play(c.id('play'), 'Play', 20), h('button.media-btn.media-skip', { type: 'button', 'aria-label': 'Next song' }, icon('skip-forward', { size: 18 }))))),
    css: `
      width: min(100%, 30rem); padding: 0; overflow: hidden; ${BTN} ${PLAY('2.75rem')}
      .media-line { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: .25rem; border: 0; background: var(--al-border-strong); } .media-line::-webkit-progress-bar { background: transparent; } .media-line::-webkit-progress-value { background: var(--al-accent); } .media-line::-moz-progress-bar { background: var(--al-accent); }
      .media-mini { display: flex; align-items: center; gap: .85rem; padding: .75rem 1rem; } .media-thumb { position: relative; flex: none; width: 3rem; height: 3rem; overflow: hidden; border-radius: var(--al-radius-sm); }
      .media-meta { display: grid; flex: 1; min-width: 0; } .media-meta b { ${ELLIPSIS} } .media-meta small { color: var(--al-muted); ${ELLIPSIS} } .media-ctl { display: flex; align-items: center; gap: .1rem; color: var(--al-fg); }
      .media-skip { display: none; } @media (min-width: 24em) { .media-skip { display: inline-grid; } }
    `,
    motion: RISE,
  },
  {
    id: 'mediaui-video-player', name: 'Video player with controls',
    blurb: 'A 16 by 9 video frame with a title across the top, a large centred play button and a control bar along the bottom: play, elapsed time, a seek bar, volume, captions and full screen. The big button fades when playing.',
    tags: ['video', 'player', 'controls', 'overlay'],
    build: (c) => h('div.al-onphoto', {},
      photo({ theme: 'travel', n: 6, ratio: '16 / 9', cls: 'al-photo--fill al-photo--flat', sizes: '44rem' }),
      h('div.al-scrim'),
      h('input.al-sr.media-chk', { type: 'checkbox', id: c.id('play'), name: 'play', 'aria-label': 'Play video' }),
      h('p.media-vtitle', {}, 'Introducing the new editor'),
      h('label.media-big', { for: c.id('play'), 'aria-hidden': 'true' }, icon('play', { size: 32 }), icon('pause', { size: 32 })),
      h('div.media-bar', { role: 'group', 'aria-label': 'Video controls' },
        h('label.media-btn.media-pp', { for: c.id('play'), 'aria-hidden': 'true' }, icon('play', { size: 20 }), icon('pause', { size: 20 })),
        h('span.media-time', {}, '0:42 / 3:15'),
        h('label.al-sr', { for: c.id('seek') }, 'Seek'),
        h('input.media-seek', { id: c.id('seek'), type: 'range', name: 'seek', min: '0', max: '195', value: '42' }),
        h('button.media-btn.media-vol', { type: 'button', 'aria-label': 'Volume' }, icon('volume-2', { size: 20 })),
        h('button.media-btn', { type: 'button', 'aria-label': 'Captions' }, icon('captions', { size: 20 })),
        h('button.media-btn', { type: 'button', 'aria-label': 'Full screen' }, icon('maximize', { size: 20 })))),
    css: `
      width: min(100%, 44rem); aspect-ratio: 16 / 9; min-height: 13rem; border-radius: var(--al-radius); ${BTN} ${SEEK}
      .media-vtitle { position: absolute; inset-block-start: 0; inset-inline: 0; z-index: 2; margin: 0; padding: 1rem 1.25rem; font-family: var(--al-font-display); font-size: 1.125rem; }
      .media-big { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; width: 4.5rem; height: 4.5rem; margin: auto; border-radius: 50%; background: color-mix(in oklab, var(--al-bg) 55%, transparent); color: var(--al-fg); backdrop-filter: blur(6px); cursor: pointer; transition: opacity .25s ease, scale .15s ease; } .media-big:hover { scale: 1.06; }
      .media-bar { position: absolute; inset-inline: 0; inset-block-end: 0; z-index: 2; display: flex; align-items: center; gap: .35rem; padding: .35rem .75rem .5rem; color: var(--al-fg); }
      .media-big svg, .media-pp svg { grid-area: 1 / 1; } .media-big svg:nth-of-type(2), .media-pp svg:nth-of-type(2) { display: none; }
      &:has(.media-chk:checked) .media-big svg:nth-of-type(1), &:has(.media-chk:checked) .media-pp svg:nth-of-type(1) { display: none; } &:has(.media-chk:checked) .media-big svg:nth-of-type(2), &:has(.media-chk:checked) .media-pp svg:nth-of-type(2) { display: block; } &:has(.media-chk:checked) .media-big { opacity: 0; }
      &:has(.media-chk:focus-visible) .media-pp { ${FOCUS} }
      .media-time { flex: none; font-size: .8125rem; font-variant-numeric: tabular-nums; white-space: nowrap; } .media-bar .media-seek { flex: 1; min-width: 3rem; width: auto; } .media-vol { display: none; } @media (min-width: 36em) { .media-vol { display: inline-grid; } }
    `,
  },
  {
    id: 'mediaui-podcast-episode', name: 'Podcast episode card',
    blurb: 'A podcast episode: cover art with the show name, title and date, a short description, a seek bar with time left, a Play episode button, queue, download and share buttons and a playback speed menu.',
    tags: ['podcast', 'episode', 'speed', 'queue'],
    build: (c) => h('div.al-card', {},
      h('div.media-ep', {},
        h('div.media-cover', {}, photo({ theme: 'workspace', n: 2, ratio: '1 / 1', cls: 'al-photo--fill al-photo--flat', sizes: '8rem' })),
        h('div.media-meta', {}, h('p.al-kicker', {}, 'The Product Hour'), h('h3.al-h4', {}, 'Why small teams ship faster'), h('small', {}, 'Nov 12 · 42 min'))),
      h('p.al-muted', {}, 'Three founders on cutting meetings, owning the roadmap and keeping the team small on purpose.'),
      h('div.media-scrub', {},
        h('label.al-sr', { for: c.id('seek') }, 'Seek'),
        h('input.media-seek', { id: c.id('seek'), type: 'range', name: 'seek', min: '0', max: '2520', value: '750' }),
        h('div.media-times', {}, h('span', {}, '12:30'), h('span', {}, '−29:30'))),
      h('div.media-actions', {},
        h('button.al-btn.al-btn--primary', { type: 'button' }, icon('play', { size: 16 }), 'Play episode'),
        h('div.media-ctrls', {}, ctl('list-plus', 'Add to queue'), ctl('download', 'Download episode'), ctl('share-2', 'Share episode')),
        h('label.al-sr', { for: c.id('speed') }, 'Playback speed'),
        h('select.media-speed', { id: c.id('speed'), name: 'speed' }, ['1×', '1.25×', '1.5×', '2×'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t))))),
    css: `
      display: grid; gap: 1rem; width: min(100%, 32rem); padding: 1.25rem; ${BTN} ${SEEK}
      .media-ep { display: flex; align-items: center; gap: 1rem; } .media-cover { position: relative; flex: none; width: 6rem; height: 6rem; overflow: hidden; border-radius: var(--al-radius-sm); } .media-meta { display: grid; gap: .1rem; min-width: 0; } .media-meta > * { margin: 0; } .media-meta small { color: var(--al-muted); }
      p.al-muted { margin: 0; } .media-scrub { display: grid; gap: .1rem; } .media-times { display: flex; justify-content: space-between; color: var(--al-muted); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .media-actions { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; } .media-ctrls { display: flex; flex: 1; color: var(--al-muted); } .media-speed { min-height: 2.5rem; padding: 0 .6rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); background: var(--al-surface); color: var(--al-fg); font: inherit; font-weight: 600; cursor: pointer; } .media-speed:focus-visible { ${FOCUS} }
    `,
    motion: RISE,
  },
  {
    id: 'mediaui-playlist', name: 'Playlist track list',
    blurb: 'A playlist with a header and five tracks: number, title and artist, album and length. The playing track swaps its number for animated equaliser bars. The album column appears from tablet width.',
    tags: ['playlist', 'tracks', 'equaliser', 'list'],
    build: () => h('div.al-card', {},
      h('header.media-top', {}, h('span', {}, h('h3.al-h4', {}, 'Late Night Drive'), h('small', {}, '5 songs · 19 min')), h('button.al-btn.al-btn--primary.al-btn--sm', { type: 'button' }, icon('play', { size: 14 }), 'Play all')),
      h('ol.media-tracks', {}, TRACKS.map(([title, artist, album, len], i) => h('li', {},
        h('a.media-track', { href: `/track/${slug(title)}`, 'aria-current': i === 1 ? 'true' : undefined },
          h('span.media-n', {}, i === 1 ? h('span.media-eq', { 'aria-hidden': 'true' }, h('i'), h('i'), h('i')) : String(i + 1)),
          h('span.media-meta', {}, h('b', {}, title), h('small', {}, artist)),
          h('span.media-album', {}, album),
          h('time.media-dur', {}, len)))))),
    css: `
      width: min(100%, 36rem); padding: .5rem;
      .media-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .5rem .5rem .75rem .75rem; } .media-top > span { display: grid; } h3 { margin: 0; } .media-top small { color: var(--al-muted); }
      .media-tracks { display: grid; margin: 0; padding: 0; list-style: none; }
      .media-track { display: grid; grid-template-columns: 2rem minmax(0, 1fr) auto; align-items: center; gap: .75rem; min-height: 3.5rem; padding: .35rem .75rem; border-radius: var(--al-radius-sm); color: var(--al-fg); text-decoration: none; transition: background-color .15s ease; } .media-track:hover { background: var(--al-surface-2); } .media-track:focus-visible { ${FOCUS} } .media-track[aria-current='true'] { background: var(--al-accent-soft); color: var(--al-accent-ink); }
      @media (min-width: 40em) { .media-track { grid-template-columns: 2rem minmax(0, 1.5fr) minmax(0, 1fr) auto; } .media-album { display: block; } }
      .media-n { display: grid; place-items: center; color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; } .media-meta { display: grid; min-width: 0; } .media-meta b, .media-meta small { ${ELLIPSIS} } .media-meta small { color: var(--al-muted); }
      .media-album { display: none; color: var(--al-muted); font-size: .875rem; ${ELLIPSIS} } .media-dur { color: var(--al-muted); font-size: .875rem; font-variant-numeric: tabular-nums; }
      .media-eq { display: flex; align-items: flex-end; gap: .15rem; width: 1rem; height: 1rem; } .media-eq i { display: block; flex: 1; height: 100%; border-radius: 999px; background: var(--al-accent); transform-origin: bottom; } .media-eq i:nth-child(1) { height: 60%; } .media-eq i:nth-child(3) { height: 40%; }
    `,
    motion: '.media-eq i { animation: grow-y .8s ease-in-out infinite alternate; } .media-eq i:nth-child(2) { animation-delay: .2s; } .media-eq i:nth-child(3) { animation-delay: .4s; }',
  },
  {
    id: 'mediaui-voice-message', name: 'Voice message bubbles',
    blurb: 'Two voice message bubbles in a chat, one received with an avatar and one sent: a play button, a waveform with the played part tinted, and the length. Each play button toggles on its own.',
    tags: ['voice-message', 'chat', 'waveform', 'bubble'],
    build: (c) => {
      const voice = (id, len) => h('div.media-voice', {}, play(id, 'Play voice message', 18), h('span.media-wave', { 'aria-hidden': 'true' }, WAVE.map(() => h('i'))), h('time', {}, len));
      return h('div.al-card', {},
        h('div.media-msg', {}, avatar(2, 'sm'), voice(c.id('a'), '0:24')),
        h('div.media-msg.media-msg--me', {}, voice(c.id('b'), '0:12')));
    },
    css: `
      display: grid; gap: .75rem; width: min(100%, 26rem); padding: 1.25rem; ${PLAY('2.5rem')}
      .media-msg { display: flex; align-items: flex-end; gap: .6rem; } .media-msg--me { justify-content: flex-end; }
      .media-voice { display: flex; align-items: center; gap: .75rem; min-width: 0; padding: .5rem .85rem .5rem .5rem; border-radius: 1.25rem 1.25rem 1.25rem .35rem; background: var(--al-surface-2); color: var(--al-fg); font-size: .8125rem; font-variant-numeric: tabular-nums; }
      .media-wave { display: flex; align-items: center; gap: .125rem; height: 1.5rem; } .media-wave i { display: block; width: .1875rem; border-radius: 999px; background: var(--al-border-strong); } .media-wave i:nth-child(-n + 12) { background: var(--al-accent); } ${WAVE_RULES}
      .media-msg--me .media-voice { border-radius: 1.25rem 1.25rem .35rem 1.25rem; background: var(--al-accent); color: var(--al-accent-fg); } .media-msg--me .media-play { background: var(--al-accent-fg); color: var(--al-accent); } .media-msg--me .media-wave i { background: color-mix(in oklab, var(--al-accent-fg) 40%, transparent); } .media-msg--me .media-wave i:nth-child(-n + 12) { background: var(--al-accent-fg); }
    `,
    motion: RISE,
  },
  {
    id: 'mediaui-recorder', name: 'Voice recorder',
    blurb: 'A recording screen: a pulsing red Recording label, a large timer, a live waveform that moves, and three controls (discard, a big stop button and pause). Centred, and comfortable on a phone.',
    tags: ['recorder', 'microphone', 'waveform', 'timer'],
    build: () => h('div.al-card', {},
      h('p.media-state', {}, h('span.media-rec', { 'aria-hidden': 'true' }), 'Recording'),
      h('p.media-timer', { role: 'timer', 'aria-label': 'Recording length' }, '00:12'),
      h('div.media-live', { 'aria-hidden': 'true' }, LIVE.map(() => h('i'))),
      h('div.media-recbar', {},
        h('button.media-side', { type: 'button' }, h('span.media-circle', {}, icon('trash-2', { size: 20 })), 'Discard'),
        h('button.media-stop', { type: 'button', 'aria-label': 'Stop and review' }, icon('square', { size: 26 })),
        h('button.media-side', { type: 'button' }, h('span.media-circle', {}, icon('pause', { size: 20 })), 'Pause')),
      h('p.media-hint', {}, 'Tap stop to listen before you send.')),
    css: `
      display: grid; justify-items: center; gap: 1.1rem; width: min(100%, 24rem); padding: 1.75rem 1.5rem; text-align: center;
      .media-state { display: inline-flex; align-items: center; gap: .5rem; margin: 0; color: var(--al-danger-ink); font-weight: 700; } .media-rec { width: .65rem; height: .65rem; border-radius: 50%; background: var(--al-danger); }
      .media-timer { margin: 0; font-family: var(--al-font-display); font-size: 3rem; font-weight: var(--al-h-weight); font-variant-numeric: tabular-nums; line-height: 1; }
      .media-live { display: flex; align-items: center; justify-content: center; gap: .15rem; width: 100%; height: 3.5rem; } .media-live i { display: block; width: .2rem; border-radius: 999px; background: var(--al-accent); transform-origin: center; } ${LIVE_RULES}
      .media-recbar { display: flex; align-items: center; justify-content: center; gap: 1.5rem; }
      .media-side { display: grid; justify-items: center; gap: .35rem; padding: 0; border: 0; background: none; color: var(--al-muted); font: inherit; font-size: .8125rem; font-weight: 600; cursor: pointer; } .media-side:hover { color: var(--al-fg); } .media-side:focus-visible { ${FOCUS} border-radius: var(--al-radius-sm); }
      .media-circle { display: grid; place-items: center; width: 3rem; height: 3rem; border-radius: 50%; background: var(--al-surface-2); color: var(--al-fg); }
      .media-stop { display: grid; place-items: center; width: 4.5rem; height: 4.5rem; padding: 0; border: 0; border-radius: 50%; background: var(--al-danger); color: var(--al-bg); box-shadow: 0 0 0 .4rem color-mix(in oklab, var(--al-danger) 22%, transparent); cursor: pointer; transition: scale .15s ease; } .media-stop:hover { scale: 1.05; } .media-stop:focus-visible { ${FOCUS} }
      .media-hint { margin: 0; color: var(--al-muted); font-size: .875rem; }
    `,
    motion: '.media-rec { animation: pulse 1.2s ease-in-out infinite; } .media-live i { animation: grow-y .9s ease-in-out infinite alternate; }',
  },
  {
    id: 'mediaui-video-cards', name: 'Video thumbnail cards',
    blurb: 'A grid of three video cards: a 16 by 9 thumbnail with a duration badge and a play mark on hover, then the title, channel, views and age. The whole card is one link. One column on phones, up to three.',
    tags: ['video', 'thumbnails', 'cards', 'grid'],
    build: () => h('div', {}, h('ul.media-grid', {}, VIDEOS.map(([title, channel, views, age, len, theme], i) => h('li.media-vid', {},
      h('div.media-thumb', {}, photo({ theme, n: i + 3, ratio: '16 / 9', cls: 'al-photo--flat', sizes: '20rem' }), h('span.media-ov', { 'aria-hidden': 'true' }, icon('play', { size: 22 })), h('span.al-badge.al-badge--solid.media-len', {}, len)),
      h('h3.media-t', {}, h('a.media-link', { href: `/watch/${slug(title)}` }, title)),
      h('p.media-by', {}, `${channel} · ${views} · ${age}`))))),
    css: `
      width: min(100%, 56rem);
      .media-grid { display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; } @media (min-width: 36em) { .media-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (min-width: 56em) { .media-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .media-vid { position: relative; display: grid; align-content: start; gap: .5rem; } .media-thumb { position: relative; overflow: hidden; border-radius: var(--al-radius); }
      .media-ov { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; margin: auto; width: 3.25rem; height: 3.25rem; border-radius: 50%; background: color-mix(in oklab, var(--al-bg) 70%, transparent); color: var(--al-fg); opacity: 0; scale: .85; transition: opacity .2s ease, scale .2s ease; } .media-vid:hover .media-ov, .media-vid:has(.media-link:focus-visible) .media-ov { opacity: 1; scale: 1; }
      .media-len { position: absolute; inset-block-end: .5rem; inset-inline-end: .5rem; z-index: 3; font-variant-numeric: tabular-nums; }
      .media-t { margin: 0; font-size: 1rem; line-height: 1.35; } .media-link { color: var(--al-fg); text-decoration: none; } .media-link::after { content: ''; position: absolute; inset: 0; z-index: 4; } .media-link:focus-visible { ${FOCUS} } .media-by { margin: 0; color: var(--al-muted); font-size: .875rem; }
    `,
    motion: RISE,
  },
];
