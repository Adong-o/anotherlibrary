// Contact: split with form, support cards, centered form, offices with photos, topic picker, big email.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { T } from '../engine/copy.mjs';
import { photo } from '../engine/photos.mjs';

const field = (c, id, label, o = {}) => h('div.al-field', {}, h('label.al-label', { for: c.id(id) }, label),
  o.area ? h('textarea.al-textarea', { id: c.id(id), name: id, rows: '5', placeholder: o.ph, required: true })
    : h('input.al-input', { id: c.id(id), name: id, type: o.type || 'text', placeholder: o.ph, autocomplete: o.ac, required: true }));
const head = (i, center) => h('header.contact-head', { class: center ? 'contact-head--center' : undefined }, h('h2.al-h2', {}, T.sec('contact', i)), h('p.al-lead', {}, T.secLead('contact', i)));
const HEAD = '.contact-wrap { display: grid; gap: clamp(2rem, 5vw, 3.5rem); } .contact-head { display: grid; gap: 1rem; max-width: 40rem; } .contact-head > * { margin: 0; } .contact-head--center { justify-items: center; margin-inline: auto; text-align: center; }';
const FORM = '.contact-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.1rem; min-width: 0; padding: clamp(1.5rem, 4vw, 2.25rem); } .contact-two { display: grid; gap: 1.1rem; } @media (min-width: 40em) { .contact-two { grid-template-columns: repeat(2, minmax(0, 1fr)); } }';
const DETAILS = [['mail', 'Email', T.email], ['phone', 'Phone', '+1 (555) 014 2200'], ['map-pin', 'Office', '120 Market Street, Suite 4']];
const OPTS = [['badge-check', 'Sales', 'Plans, pricing and demos'], ['life-buoy', 'Support', 'Help with your account'], ['newspaper', 'Press', 'Interviews and assets'], ['handshake', 'Partners', 'Integrations and resellers']];
const OPT_CSS = OPTS.map((_, i) => `.contact-form:has(.contact-r${i + 1}:focus-visible) .contact-opt:nth-child(${i + 1}) { outline: 2px solid var(--al-ring); outline-offset: 2px; }`).join(' ');

export default [
  {
    id: 'contact-split-form', name: 'Details beside form',
    blurb: 'Headline and three contact details with icons on the left, a form card on the right: name and email side by side, a message and one send button. One column on phones with the form first.',
    tags: ['split', 'form', 'details', 'two-column'],
    build: (c) => h('section', {}, h('div.al-container.contact-split', {},
      h('div.contact-info', {}, h('h2.al-h2', {}, T.sec('contact', 0)), h('p.al-lead', {}, T.secLead('contact', 1)),
        h('ul.contact-list', {}, DETAILS.map(([ic, l, v]) => h('li', {}, h('span.al-ico', {}, icon(ic)), h('div', {}, h('b', {}, l), h('span.al-muted', {}, v)))))),
      h('form.al-card.contact-form', { action: '/contact', method: 'post' },
        h('div.contact-two', {}, field(c, 'name', 'Name', { ph: 'Your name', ac: 'name' }), field(c, 'email', 'Email', { type: 'email', ph: T.email, ac: 'email' })),
        field(c, 'message', 'Message', { area: true, ph: 'How can we help?' }),
        h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send message', icon('send', { size: 18 }))))),
    css: `
      padding-block: var(--al-section-y);
      .contact-split { display: grid; gap: clamp(2rem, 5vw, 4rem); align-items: start; } @media (min-width: 56em) { .contact-split { grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); } }
      .contact-info { display: grid; gap: 1.1rem; min-width: 0; } .contact-info > * { margin: 0; } .contact-form { order: 2; } @media (min-width: 56em) { .contact-form { order: 0; } }
      .contact-list { display: grid; gap: 1.1rem; margin: .75rem 0 0; padding: 0; list-style: none; } .contact-list li { display: flex; align-items: center; gap: 1rem; } .contact-list div { display: grid; min-width: 0; } .contact-list span { overflow-wrap: anywhere; }
      ${FORM}
      .contact-form .al-btn { justify-self: start; }
    `,
  },
  {
    id: 'contact-support-cards', name: 'Support channel cards',
    blurb: 'Three cards for the ways to reach you, chat, support and visit, each with an icon, one line and a link, plus a fallback email line. No form to maintain; one column on phones.',
    tags: ['cards', 'channels', 'icons', 'no-form'],
    build: () => h('section', {}, h('div.al-container.contact-wrap', {}, head(7, true),
      h('div.contact-cards', {}, [['message-circle', 'Chat with sales', 'Talk to a person about plans, pricing and a tailored demo.', 'Start a chat'], ['headset', 'Get support', 'Our help team answers within a few hours, every day.', 'Open a ticket'], ['map-pin', 'Visit the office', '120 Market Street, Suite 4. Coffee is on us.', 'Get directions']].map(([ic, t, d, a]) =>
        h('article.al-card.contact-card', {}, h('span.al-ico', {}, icon(ic)), h('h3.al-h4', {}, t), h('p.al-muted', {}, d), h('a.al-link', { href: '#' + a.toLowerCase().replace(/ /g, '-') }, a, icon('arrow-right', { size: 16 }))))),
      h('p.contact-or.al-muted', {}, 'Prefer email? Write to ', h('a.al-link', { href: `mailto:${T.email}` }, T.email)))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .contact-cards { display: grid; gap: 1.25rem; } @media (min-width: 48em) { .contact-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .contact-card { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; justify-items: start; gap: .7rem; min-width: 0; } .contact-card > * { margin: 0; } .contact-card .al-ico { margin-bottom: .4rem; }
      .contact-or { margin: 0; text-align: center; overflow-wrap: anywhere; }
    `,
    motion: '.contact-card { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .contact-card:nth-child(2) { animation-delay: .08s; } .contact-card:nth-child(3) { animation-delay: .16s; }',
  },
  {
    id: 'contact-centered-form', name: 'Centered form card',
    blurb: 'A narrow centered card with the heading above, first and last name in one row, email, a message, a consent checkbox and a full-width send button. The simplest dependable contact page.',
    tags: ['centered', 'form', 'card', 'consent'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.contact-wrap', {}, head(7, true),
      h('form.al-card.contact-form', { action: '/contact', method: 'post' },
        h('div.contact-two', {}, field(c, 'first', 'First name', { ph: 'Ada', ac: 'given-name' }), field(c, 'last', 'Last name', { ph: 'Lovelace', ac: 'family-name' })),
        field(c, 'email', 'Email', { type: 'email', ph: T.email, ac: 'email' }), field(c, 'message', 'Message', { area: true, ph: 'Tell us a little about your project' }),
        h('label.al-check', {}, h('input', { type: 'checkbox', name: 'consent', required: true }), h('span', {}, 'I agree to be contacted about my request.')),
        h('button.al-btn.al-btn--primary.al-btn--block', { type: 'submit' }, 'Send message')))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${FORM}
    `,
  },
  {
    id: 'contact-offices', name: 'Offices with photos',
    blurb: 'Three offices as photo cards with city, address, opening hours and a directions link. Real photographs of buildings and workspaces give the page a physical, trustworthy feel.',
    tags: ['offices', 'locations', 'photo', 'hours'],
    build: () => h('section', {}, h('div.al-container.contact-wrap', {}, head(7, true),
      h('div.contact-offices', {}, [['skyline', 'Nairobi', 'Westlands Road 14', '8:00 to 17:30'], ['architecture', 'Lisbon', 'Rua da Prata 88', '9:00 to 18:00'], ['office', 'Toronto', 'King Street West 220', '8:30 to 17:00']].map(([theme, city, addr, hours], i) =>
        h('article.al-card.contact-office', {}, photo({ theme, n: i, ratio: '16 / 10', cls: 'al-photo--flat', sizes: '(min-width: 56em) 30vw, 100vw' }),
          h('div.contact-office__body', {}, h('h3.al-h4', {}, city), h('p.al-muted', {}, addr), h('p.contact-hours', {}, icon('clock', { size: 16 }), hours), h('a.al-link', { href: `#${city.toLowerCase()}` }, 'Get directions', icon('arrow-right', { size: 16 })))))))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD}
      .contact-offices { display: grid; gap: 1.25rem; } @media (min-width: 56em) { .contact-offices { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .contact-office { display: grid; grid-template-rows: auto 1fr; min-width: 0; padding: 0; overflow: hidden; }
      .contact-office__body { display: grid; align-content: start; justify-items: start; gap: .5rem; padding: 1.25rem 1.4rem 1.5rem; } .contact-office__body > * { margin: 0; }
      .contact-hours { display: flex; align-items: center; gap: .5rem; font-size: .9375rem; }
    `,
    motion: '.contact-office { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .contact-office:nth-child(2) { animation-delay: .08s; } .contact-office:nth-child(3) { animation-delay: .16s; }',
  },
  {
    id: 'contact-topic-picker', name: 'Topic picker with form',
    blurb: 'Four selectable topic cards (sales, support, press, partners) above the message form. The chosen card is highlighted using a radio input, so the choice is submitted with the form.',
    tags: ['radio-cards', 'topics', 'form', 'routing'],
    build: (c) => h('section', {}, h('div.al-container.al-container--narrow.contact-wrap', {}, head(7, true),
      h('form.al-card.contact-form', { action: '/contact', method: 'post' },
        h('fieldset.contact-topics', {}, h('legend.al-label', {}, 'What can we help with?'),
          h('div.contact-opts', {}, OPTS.map(([ic, t, d], i) => h('label.contact-opt', {}, h(`input.al-sr.contact-r${i + 1}`, { type: 'radio', name: 'topic', value: t.toLowerCase(), checked: i === 0 }),
            h('span.al-ico', {}, icon(ic)), h('span.contact-opt__t', {}, h('b', {}, t), h('small', {}, d)))))),
        h('div.contact-two', {}, field(c, 'name', 'Name', { ph: 'Your name', ac: 'name' }), field(c, 'email', 'Email', { type: 'email', ph: T.email, ac: 'email' })),
        field(c, 'message', 'Message', { area: true, ph: 'How can we help?' }),
        h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Send message')))),
    css: `
      padding-block: var(--al-section-y);
      ${HEAD} ${FORM}
      .contact-form { position: relative; } .contact-form .al-btn { justify-self: start; }
      .contact-topics { min-width: 0; margin: 0; padding: 0; border: 0; } .contact-topics legend { margin-bottom: .6rem; padding: 0; }
      .contact-opts { display: grid; gap: .6rem; } @media (min-width: 40em) { .contact-opts { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
      .contact-opt { position: relative; display: flex; align-items: center; gap: .9rem; min-height: 3.5rem; padding: .8rem 1rem; border: var(--al-hair) solid var(--al-border-strong); border-radius: var(--al-radius); cursor: pointer; transition: border-color .15s ease, background-color .15s ease; }
      .contact-opt:hover { border-color: var(--al-fg); } .contact-opt:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); box-shadow: inset 0 0 0 1px var(--al-accent); }
      .contact-opt__t { display: grid; min-width: 0; } .contact-opt small { color: var(--al-muted); font-size: .8125rem; }
      ${OPT_CSS}
    `,
  },
  {
    id: 'contact-big-email', name: 'Oversized email with departments',
    blurb: 'The address itself set in huge display type as the call to action, with three department columns (sales, press, careers) and response time underneath. Minimal and confident.',
    tags: ['typographic', 'email', 'minimal', 'departments'],
    build: () => h('section', {}, h('div.al-container.contact-big', {},
      h('p.al-kicker', {}, 'Say hello'), h('a.contact-mail', { href: `mailto:${T.email}` }, T.email),
      h('dl.contact-depts', {}, [['Sales', 'sales@example.com'], ['Press', 'press@example.com'], ['Careers', 'jobs@example.com']].map(([d, m]) => h('div', {}, h('dt', {}, d), h('dd', {}, h('a.al-link.al-link--plain', { href: `mailto:${m}` }, m))))),
      h('p.al-small.al-muted', {}, 'We answer every message within one working day.'))),
    css: `
      padding-block: var(--al-section-y);
      .contact-big { display: grid; gap: clamp(1.25rem, 3vw, 2rem); } .contact-big > p { margin: 0; }
      .contact-mail { display: block; max-width: 100%; color: var(--al-fg); font: var(--al-h-weight) clamp(1.5rem, .4rem + 5.2vw, 4.75rem) / 1.05 var(--al-font-display); letter-spacing: var(--al-h-track); overflow-wrap: anywhere; text-decoration: underline; text-decoration-thickness: .06em; text-decoration-color: var(--al-border-strong); text-underline-offset: .12em; transition: text-decoration-color .2s ease, color .2s ease; }
      .contact-mail:hover { color: var(--al-accent-ink); text-decoration-color: currentColor; } .contact-mail:focus-visible { outline: 2px solid var(--al-ring); outline-offset: 6px; }
      .contact-depts { display: grid; gap: 1.25rem; margin: clamp(1rem, 3vw, 2rem) 0 0; padding-top: 1.5rem; border-top: var(--al-hair) solid var(--al-border-strong); } @media (min-width: 40em) { .contact-depts { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
      .contact-depts dt { color: var(--al-muted); font-size: .875rem; } .contact-depts dd { margin: .25rem 0 0; font-weight: 600; overflow-wrap: anywhere; }
    `,
    motion: '.contact-big > * { animation: rise .7s cubic-bezier(.2, .7, .2, 1) both; } .contact-big > :nth-child(2) { animation-delay: .06s; } .contact-big > :nth-child(3) { animation-delay: .12s; }',
  },
];
