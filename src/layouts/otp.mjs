import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';

const cell = (i, v, first) => h('input.otp-cell', { type: 'text', name: `digit${i + 1}`, inputmode: 'numeric', pattern: '[0-9]*', maxlength: '1', value: v || undefined, autocomplete: first ? 'one-time-code' : 'off', 'aria-label': `Digit ${i + 1} of 6` });
const CELL_CSS = `
      .otp-cell { flex: 1 1 0; min-width: 0; max-width: 3.25rem; aspect-ratio: 5 / 6; padding: 0; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); background: var(--al-surface); color: var(--al-fg); font: inherit; font-size: clamp(1.25rem, 6vw, 1.625rem); font-weight: 700; text-align: center; font-variant-numeric: tabular-nums; transition: border-color .15s ease, box-shadow .15s ease; }
      .otp-cell:focus { outline: none; border-color: var(--al-accent); box-shadow: 0 0 0 3px var(--al-accent-soft); }
      .otp-cell:not(:placeholder-shown), .otp-cell[value] { border-color: var(--al-accent); }`;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export default [
  {
    id: 'otp-boxes', name: 'Six digit boxes',
    blurb: 'A one-time code entry with six square digit boxes that shrink to fit any phone, a focus ring on the active box, a resend timer and a Verify button.',
    tags: ['code', 'boxes', 'verification'],
    build: () => h('form', { action: '/verify', method: 'post' },
      h('p.otp-q', {}, 'Enter the 6 digit code'),
      h('div.otp-row', { role: 'group', 'aria-label': 'Verification code' }, [0, 1, 2, 3, 4, 5].map((i) => cell(i, ['4', '8', '2'][i], i === 0))),
      h('p.otp-help', {}, 'Resend code in ', h('b', {}, '0:42')),
      h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Verify')),
    css: `
      display: grid; gap: 1rem; width: min(100%, 24rem);
      .otp-q { margin: 0; font-weight: 600; }
      .otp-row { display: flex; gap: clamp(.25rem, 1.8vw, .5rem); min-width: 0; }${CELL_CSS}
      .otp-help { margin: 0; font-size: .875rem; color: var(--al-muted); } .otp-help b { color: var(--al-fg); font-variant-numeric: tabular-nums; }`,
  },
  {
    id: 'otp-single-field', name: 'Single field with underlines',
    blurb: 'One real input that looks like six underlined slots using a repeating gradient and letter spacing, so paste, autofill and the SMS suggestion all work with no script.',
    tags: ['single-input', 'autofill', 'paste'],
    build: (c) => h('form', { action: '/verify', method: 'post' },
      h('label.otp-q', { for: c.id('code') }, 'Verification code'),
      h('input.otp-field', { id: c.id('code'), type: 'text', name: 'code', inputmode: 'numeric', pattern: '[0-9]{6}', maxlength: '6', autocomplete: 'one-time-code', value: '482', placeholder: '000000' }),
      h('p.otp-help', {}, 'We sent a 6 digit code to your phone. It expires in 10 minutes.'),
      h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Continue')),
    css: `
      display: grid; justify-items: start; gap: .9rem; width: min(100%, 24rem);
      .otp-q { font-weight: 600; }
      .otp-field { --cell: clamp(2.25rem, 11vw, 2.75rem); --gap: clamp(.35rem, 2vw, .75rem); box-sizing: content-box; width: calc(6 * var(--cell) + 5 * var(--gap)); max-width: 100%; padding: 0 0 .35rem; border: 0; border-radius: 0; background: repeating-linear-gradient(90deg, var(--al-border-strong) 0, var(--al-border-strong) var(--cell), transparent var(--cell), transparent calc(var(--cell) + var(--gap))) bottom / 100% 2px no-repeat; color: var(--al-fg); font: 700 clamp(1.5rem, 7vw, 2rem)/1.3 var(--al-font-mono); letter-spacing: calc(var(--cell) + var(--gap) - 1ch); text-indent: calc((var(--cell) - 1ch) / 2); caret-color: var(--al-accent); }
      .otp-field::placeholder { color: var(--al-border-strong); opacity: 1; }
      .otp-field:focus { outline: none; background-image: repeating-linear-gradient(90deg, var(--al-accent) 0, var(--al-accent) var(--cell), transparent var(--cell), transparent calc(var(--cell) + var(--gap))); }
      .otp-help { margin: 0; font-size: .875rem; color: var(--al-muted); text-wrap: pretty; }`,
  },
  {
    id: 'otp-verify-card', name: 'Verification card',
    blurb: 'A full verification step: a mail icon, a masked email address, the code split into groups of three with a dash, a Verify button, a resend link and a wrong email escape.',
    tags: ['card', 'email', 'grouped'],
    build: () => h('form.al-card', { action: '/verify', method: 'post' },
      h('span.al-ico.al-ico--round', {}, icon('mail-check', { size: 22 })),
      h('h3.otp-title', {}, 'Check your email'),
      h('p.otp-text', {}, 'We sent a 6 digit code to ', h('b', {}, 'a***@company.com'), '.'),
      h('div.otp-row', { role: 'group', 'aria-label': 'Verification code' }, [0, 1, 2].map((i) => cell(i, ['7', '1'][i], i === 0)), h('span.otp-dash', { 'aria-hidden': 'true' }), [3, 4, 5].map((i) => cell(i))),
      h('button.al-btn.al-btn--primary.al-btn--block.al-btn--lg', { type: 'submit' }, 'Verify and continue'),
      h('p.otp-foot', {}, 'Did not get it? ', h('a.al-link', { href: '#resend' }, 'Resend code'), h('span.otp-sep', { 'aria-hidden': 'true' }, '·'), h('a.al-link.al-link--plain', { href: '#change' }, 'Wrong email?'))),
    css: `
      display: grid; justify-items: center; gap: .9rem; width: min(100%, 26rem); padding: clamp(1.5rem, 5vw, 2.25rem) clamp(1.25rem, 5vw, 2rem); text-align: center;
      .otp-title { margin: .25rem 0 0; font-size: 1.375rem; font-weight: 700; letter-spacing: -.02em; }
      .otp-text { margin: 0; color: var(--al-muted); overflow-wrap: anywhere; } .otp-text b { color: var(--al-fg); }
      .otp-row { display: flex; align-items: center; justify-content: center; gap: clamp(.25rem, 1.6vw, .45rem); width: 100%; min-width: 0; margin-block: .5rem; }${CELL_CSS}
      .otp-dash { flex: none; width: clamp(.5rem, 2.5vw, .9rem); height: 2px; background: var(--al-border-strong); }
      .otp-foot { margin: 0; font-size: .875rem; color: var(--al-muted); } .otp-sep { margin-inline: .5rem; }`,
  },
  {
    id: 'otp-pin-keypad', name: 'PIN with numeric keypad',
    blurb: 'A four dot passcode screen for apps: filled and empty dots above a three by four keypad of large round keys with a backspace button and a Face ID shortcut.',
    tags: ['pin', 'keypad', 'mobile'],
    build: () => h('div', {},
      h('p.otp-title', {}, 'Enter your passcode'),
      h('div.otp-dots', { role: 'img', 'aria-label': '2 of 4 digits entered' }, [1, 1, 0, 0].map((on) => h('span', { class: on ? 'otp-dot otp-dot--on' : 'otp-dot' }))),
      h('div.otp-pad', {}, KEYS.map((k) => h('button.otp-key', { type: 'button' }, k)), h('button.otp-key.otp-key--ghost', { type: 'button', 'aria-label': 'Use Face ID' }, icon('scan-face', { size: 24 })), h('button.otp-key', { type: 'button' }, '0'), h('button.otp-key.otp-key--ghost', { type: 'button', 'aria-label': 'Delete' }, icon('delete', { size: 24 }))),
      h('a.al-link.al-link--plain', { href: '#forgot' }, 'Forgot passcode?')),
    css: `
      display: grid; justify-items: center; gap: 1.5rem; width: min(100%, 20rem); text-align: center;
      .otp-title { margin: 0; font-size: 1.25rem; font-weight: 700; letter-spacing: -.02em; }
      .otp-dots { display: flex; gap: 1rem; }
      .otp-dot { width: .9rem; height: .9rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: 50%; transition: background-color .15s ease, scale .15s ease; }
      .otp-dot--on { background: var(--al-accent); border-color: var(--al-accent); scale: 1.1; }
      .otp-pad { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(.6rem, 4vw, 1rem); width: 100%; }
      .otp-key { display: grid; place-items: center; aspect-ratio: 1; max-height: 4.75rem; border: var(--al-border-w) solid var(--al-border); border-radius: 50%; background: var(--al-surface); color: var(--al-fg); font: inherit; font-size: 1.625rem; font-weight: 600; font-variant-numeric: tabular-nums; cursor: pointer; transition: background-color .12s ease, scale .12s ease; }
      .otp-key:hover { background: var(--al-surface-2); } .otp-key:active { scale: .94; background: var(--al-accent-soft); }
      .otp-key:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 2px; }
      .otp-key--ghost { border-color: transparent; background: transparent; color: var(--al-muted); }`,
  },
];
