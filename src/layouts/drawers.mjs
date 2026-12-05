// Drawers and sheets: right detail panel, left navigation, cart, filters, notifications, display settings, comments, bottom share sheet.
// Native Popover API (the same as modals): a button with popovertarget opens a [popover] in the top layer. Esc and a click outside close it.
// The preview opens the first drawer automatically. Radios drive the notification tabs and the theme choice.
import { h } from '../engine/tree.mjs';
import { icon } from '../engine/icon.mjs';
import { avatar } from '../engine/parts.mjs';
import { photo } from '../engine/photos.mjs';

const slug = (t) => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const FOCUS = 'outline: 2px solid var(--al-ring); outline-offset: 2px;';
const ROOT = 'display: grid; place-items: center; background: transparent;';
const hide = (c) => ({ popovertarget: c.id('drawer'), popovertargetaction: 'hide' });
const closeBtn = (c, label = 'Close') => h('button.al-btn.al-btn--ghost.al-btn--icon.drw-x', { type: 'button', 'aria-label': label, ...hide(c) }, icon('x', { size: 20 }));
const trig = (c, label, ic, cls = 'al-btn--primary') => h(`button.al-btn.${cls}`, { type: 'button', popovertarget: c.id('drawer') }, ic ? icon(ic, { size: 18 }) : null, label);
const drawer = (c, kind, ...kids) => h(`div.al-pop.${kind}.drw-box`, { id: c.id('drawer'), popover: 'auto', role: 'dialog', 'aria-labelledby': c.id('title') }, ...kids);
const head = (c, title, extra) => h('header.drw-head', {}, h('div.drw-title', {}, h('h2.al-h4', { id: c.id('title') }, title), extra || null), closeBtn(c));
const SHELL = `
  .drw-box { width: min(26rem, 100vw); }
  .drw-in { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; height: 100%; }
  .drw-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .85rem 1.25rem; border-bottom: var(--al-hair) solid var(--al-border); }
  .drw-title { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem .75rem; min-width: 0; } .drw-title > * { margin: 0; } .drw-x { flex: none; margin-inline-end: -.5rem; }
  .drw-main { display: grid; align-content: start; gap: 1.5rem; min-height: 0; padding: 1.25rem; overflow-y: auto; }`;
const FOOT = '.drw-foot { display: flex; flex-wrap: wrap; gap: .6rem; padding: 1rem 1.25rem; border-top: var(--al-hair) solid var(--al-border); background: var(--al-surface); } .drw-foot > .al-btn { flex: 1 1 9rem; justify-content: center; }';
const LABEL = '.drw-label { margin: 0 0 .6rem; color: var(--al-muted); font-size: .75rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }';
const ROWS = '.drw-rows { display: grid; margin: 0; padding: 0; list-style: none; } .drw-rows > li { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: .7rem; border-top: var(--al-hair) solid var(--al-border); } .drw-rows > li:first-child { border-top: 0; } .drw-rows small { display: block; color: var(--al-muted); }';
const SUM = '.drw-sum { display: grid; gap: .5rem; margin: 0; } .drw-sum > div { display: flex; justify-content: space-between; gap: 1rem; } .drw-sum dt { color: var(--al-muted); } .drw-sum dd { margin: 0; font-variant-numeric: tabular-nums; } .drw-sum .drw-total { padding-top: .7rem; border-top: var(--al-hair) solid var(--al-border-strong); font-weight: 700; } .drw-total dt { color: var(--al-fg); }';

const NAV = [['house', 'Home', 0, true], ['folder-kanban', 'Projects'], ['inbox', 'Inbox', 4], ['calendar', 'Calendar'], ['chart-column', 'Reports'], ['users', 'Team']];
const CART = [['Linen overshirt', 'Sand, size M', 89, 'fashion', 0], ['Canvas weekender', 'Olive', 124, 'fashion', 2], ['Wool beanie', 'Charcoal', 32, 'fashion', 4]];
const ALERTS = [[1, 'Sofia', 'commented on Q4 roadmap', '2m ago', false], [2, 'Daniel', 'assigned you to Checkout redesign', '18m ago', false], [3, 'Amina', 'approved the pricing page', '1h ago', false], [4, 'Leila', 'invited you to Brand refresh', 'Yesterday', true], [5, 'Omar', 'shared a file with you', 'Mon', true]];
const THREAD = [[2, 'Sofia Rossi', '12 min ago', 'Can we make the headline shorter? It wraps on small phones.'], [1, 'Daniel Kimani', '9 min ago', 'Agreed. I tried “Ship faster, together” and it fits on one line.'], [3, 'Leila Hassan', '3 min ago', 'Love that. Updating the hero now.']];
const SHARE = [['message-circle', 'Messages'], ['mail', 'Email'], ['link', 'Copy link'], ['qr-code', 'QR code'], ['ellipsis', 'More']];

export default [
  {
    id: 'drawers-details-right', name: 'Record details panel',
    blurb: 'A right-hand details drawer for an order: title with a status badge, customer, line items, a summary with the total and the shipping address, and a pinned footer with Print and Mark delivered.',
    tags: ['drawer', 'details', 'order', 'right'],
    build: (c) => h('div', {}, trig(c, 'View order', 'panel-right-open'),
      drawer(c, 'al-pop--drawer', h('div.drw-in', {},
        head(c, 'Order #20418', h('span.al-badge.al-badge--success', {}, 'Shipped')),
        h('div.drw-main', {},
          h('section', {}, h('h3.drw-label', {}, 'Customer'), h('div.drw-person', {}, avatar(1), h('span', {}, h('b', {}, 'Daniel Kimani'), h('small', {}, 'daniel@example.com')))),
          h('section', {}, h('h3.drw-label', {}, 'Items'), h('ul.drw-rows', {}, [['Linen overshirt', 'Qty 1', '$89.00'], ['Canvas weekender', 'Qty 1', '$124.00'], ['Wool beanie', 'Qty 2', '$64.00']].map(([n, q, p]) => h('li', {}, h('span', {}, h('b', {}, n), h('small', {}, q)), h('span.drw-price', {}, p))))),
          h('section', {}, h('h3.drw-label', {}, 'Summary'), h('dl.drw-sum', {}, h('div', {}, h('dt', {}, 'Subtotal'), h('dd', {}, '$277.00')), h('div', {}, h('dt', {}, 'Shipping'), h('dd', {}, '$0.00')), h('div.drw-total', {}, h('dt', {}, 'Total'), h('dd', {}, '$277.00')))),
          h('section', {}, h('h3.drw-label', {}, 'Ship to'), h('address.drw-addr', {}, h('span', {}, '14 Orchard Lane'), h('span', {}, 'Karen, Nairobi 00502'), h('span', {}, 'Kenya')))),
        h('footer.drw-foot', {}, h('button.al-btn.al-btn--secondary', { type: 'button' }, icon('printer', { size: 18 }), 'Print invoice'), h('button.al-btn.al-btn--primary', { type: 'button' }, 'Mark delivered'))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT} ${LABEL} ${ROWS} ${SUM}
      .drw-person { display: flex; align-items: center; gap: .75rem; } .drw-person > span { display: grid; min-width: 0; } .drw-person small { overflow-wrap: anywhere; color: var(--al-muted); }
      .drw-price { font-variant-numeric: tabular-nums; } .drw-addr { display: grid; color: var(--al-muted); font-style: normal; line-height: 1.6; }
    `,
  },
  {
    id: 'drawers-nav-left', name: 'Navigation drawer',
    blurb: 'A left slide-in navigation for small screens: brand mark, six links with icons and an unread count, the current page highlighted, and the signed-in account pinned at the bottom.',
    tags: ['drawer', 'navigation', 'mobile', 'left'],
    build: (c) => h('div', {}, trig(c, 'Menu', 'menu', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer-left', h('div.drw-in', {},
        h('header.drw-head', {}, h('div.drw-title', {}, h('span.drw-mark', { 'aria-hidden': 'true' }, icon('layers', { size: 20 })), h('h2.al-h4', { id: c.id('title') }, 'Northwind')), closeBtn(c, 'Close menu')),
        h('nav.drw-main', { 'aria-label': 'Main' }, h('ul.drw-links', {}, NAV.map(([ic, t, n, cur]) => h('li', {}, h('a.drw-link', { href: `/${slug(t)}`, 'aria-current': cur ? 'page' : undefined }, icon(ic, { size: 20 }), h('span', {}, t), typeof n === 'number' ? h('span.al-badge.al-badge--solid', {}, String(n)) : null))))),
        h('footer.drw-foot.drw-account', {}, avatar(0), h('span', {}, h('b', {}, 'Amina Yusuf'), h('small', {}, 'Owner')), h('a.al-btn.al-btn--ghost.al-btn--icon', { href: '/settings', 'aria-label': 'Settings' }, icon('settings', { size: 20 })))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT}
      .drw-mark { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: var(--al-radius-sm); background: var(--al-accent); color: var(--al-accent-fg); }
      .drw-links { display: grid; gap: .15rem; margin: 0; padding: 0; list-style: none; }
      .drw-link { display: flex; align-items: center; gap: .85rem; min-height: 2.75rem; padding-inline: .75rem; border-radius: var(--al-radius-sm); color: var(--al-fg); font-weight: 500; text-decoration: none; transition: background-color .15s ease; } .drw-link > span:first-of-type { flex: 1; }
      .drw-link > .al-icon { color: var(--al-muted); } .drw-link:hover { background: var(--al-surface-2); } .drw-link:focus-visible { ${FOCUS} }
      .drw-link[aria-current='page'] { background: var(--al-accent-soft); color: var(--al-accent-ink); font-weight: 600; } .drw-link[aria-current='page'] > .al-icon { color: inherit; }
      .drw-account { flex-wrap: nowrap; align-items: center; } .drw-account > span { display: grid; flex: 1; min-width: 0; } .drw-account small { color: var(--al-muted); } .drw-account > .al-btn { flex: none; }
    `,
  },
  {
    id: 'drawers-cart', name: 'Shopping cart drawer',
    blurb: 'A cart drawer: a free-shipping progress bar, three items with photo thumbnails, variant text, a quantity field and price, then a pinned footer with the subtotal, Checkout and Continue shopping.',
    tags: ['drawer', 'cart', 'shop', 'photo'],
    build: (c) => h('div', {}, trig(c, 'Cart', 'shopping-bag', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer', h('div.drw-in', {},
        head(c, 'Your cart', h('span.al-badge', {}, '3 items')),
        h('div.drw-main', {},
          h('div.drw-ship', {}, h('p', {}, 'You’re ', h('b', {}, '$18'), ' away from free shipping'), h('div.drw-bar', { role: 'progressbar', 'aria-label': 'Progress to free shipping', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': 86 }, h('span'))),
          h('ul.drw-lines', {}, CART.map(([n, v, p, theme, i], k) => h('li.drw-line', {}, photo({ theme, n: i, ratio: '1 / 1', cls: 'al-photo--flat drw-thumb', sizes: '5rem' }),
            h('div.drw-info', {}, h('b', {}, n), h('small', {}, v), h('div.drw-buy', {}, h('label.al-sr', { for: c.id(`q${k}`) }, `Quantity for ${n}`), h('input.al-input.drw-qty', { id: c.id(`q${k}`), type: 'number', name: `qty-${k}`, min: 1, max: 9, value: '1', inputmode: 'numeric' }), h('span.drw-price', {}, `$${p}.00`))))))),
        h('footer.drw-foot.drw-pay', {}, h('p.drw-sub', {}, h('span', {}, 'Subtotal'), h('b', {}, '$245.00')), h('a.al-btn.al-btn--primary.al-btn--lg', { href: '/checkout' }, 'Checkout'), h('button.al-btn.al-btn--ghost', { type: 'button', ...hide(c) }, 'Continue shopping'))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT}
      .drw-ship { display: grid; gap: .5rem; } .drw-ship p { margin: 0; font-size: .9375rem; }
      .drw-bar { height: .45rem; overflow: hidden; border-radius: 999px; background: var(--al-border); } .drw-bar > span { display: block; width: 86%; height: 100%; border-radius: inherit; background: var(--al-accent); }
      .drw-lines { display: grid; gap: 1rem; margin: 0; padding: 0; list-style: none; }
      .drw-line { display: grid; grid-template-columns: 5rem minmax(0, 1fr); gap: .9rem; } .drw-thumb { border-radius: var(--al-radius-sm); }
      .drw-info { display: grid; align-content: start; gap: .15rem; min-width: 0; } .drw-info small { color: var(--al-muted); }
      .drw-buy { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-top: .5rem; } .drw-qty { width: 4.5rem; padding-inline: .6rem; } .drw-price { font-weight: 600; font-variant-numeric: tabular-nums; }
      .drw-pay { display: grid; } .drw-pay > .al-btn { width: 100%; }
      .drw-sub { display: flex; justify-content: space-between; margin: 0; font-size: 1.0625rem; } .drw-sub span { color: var(--al-muted); }
    `,
  },
  {
    id: 'drawers-filters', name: 'Filter drawer',
    blurb: 'A mobile filter drawer: collapsible groups for category, price band and size chips, a Clear link in the header and a pinned Show results button, so one hand can reach everything.',
    tags: ['drawer', 'filters', 'mobile', 'details'],
    build: (c) => h('div', {}, trig(c, 'Filters', 'sliders-horizontal', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer', h('form.drw-in', { action: '/shop', method: 'get' },
        h('header.drw-head', {}, h('div.drw-title', {}, h('h2.al-h4', { id: c.id('title') }, 'Filters'), h('a.al-link.al-small', { href: '/shop' }, 'Clear all')), closeBtn(c)),
        h('div.drw-main', {},
          h('details.drw-group', { open: true }, h('summary.drw-sum2', {}, h('span', {}, 'Category'), icon('chevron-down', { size: 18 })),
            h('ul.drw-opts', {}, [['Dresses', true], ['Knitwear', true], ['Shoes', false], ['Bags', false]].map(([t, on]) => h('li', {}, h('label.al-check.drw-opt', {}, h('input', { type: 'checkbox', name: 'category', value: slug(t), checked: on }), h('span', {}, t)))))),
          h('details.drw-group', { open: true }, h('summary.drw-sum2', {}, h('span', {}, 'Price'), icon('chevron-down', { size: 18 })),
            h('ul.drw-opts', {}, ['Any price', 'Under $30', '$30 to $60', '$60 and over'].map((t, i) => h('li', {}, h('label.al-check.drw-opt', {}, h('input', { type: 'radio', name: 'price', value: slug(t), checked: i === 2 }), h('span', {}, t)))))),
          h('details.drw-group', { open: true }, h('summary.drw-sum2', {}, h('span', {}, 'Size'), icon('chevron-down', { size: 18 })),
            h('div.drw-sizes', {}, ['XS', 'S', 'M', 'L', 'XL'].map((t) => h('label.drw-size', {}, h('input.al-sr', { type: 'checkbox', name: 'size', value: slug(t), checked: t === 'M' }), t))))),
        h('footer.drw-foot', {}, h('button.al-btn.al-btn--primary.al-btn--lg', { type: 'submit' }, 'Show 128 results'))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT}
      .drw-main { gap: 0; } .drw-group { border-top: var(--al-hair) solid var(--al-border); } .drw-group:first-child { border-top: 0; }
      .drw-sum2 { display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3rem; list-style: none; font-weight: 600; cursor: pointer; border-radius: var(--al-radius-sm); } .drw-sum2::-webkit-details-marker { display: none; } .drw-sum2:focus-visible { ${FOCUS} }
      .drw-sum2 > .al-icon { color: var(--al-muted); transition: rotate .2s ease; } .drw-group[open] .drw-sum2 > .al-icon { rotate: 180deg; }
      .drw-opts { display: grid; margin: 0; padding: 0 0 .75rem; list-style: none; } .drw-opt { align-items: center; min-height: 2.75rem; } .drw-opt input { margin: 0; }
      .drw-sizes { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .4rem; padding-bottom: 1rem; }
      .drw-size { position: relative; display: grid; place-items: center; min-height: 2.75rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius-sm); font-weight: 600; cursor: pointer; transition: background-color .15s ease, border-color .15s ease; }
      .drw-size:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent); color: var(--al-accent-fg); } .drw-size:has(input:focus-visible) { ${FOCUS} }
    `,
  },
  {
    id: 'drawers-notifications', name: 'Notifications panel',
    blurb: 'A notifications drawer with All and Unread tabs, five items with avatars, relative times and unread dots, and a Mark all as read button. The Unread tab filters the list with CSS only.',
    tags: ['drawer', 'notifications', 'tabs', 'list'],
    build: (c) => h('div', {}, trig(c, 'Notifications', 'bell', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer', h('div.drw-in', {},
        [1, 2].map((n) => h(`input.al-sr.drw-r${n}`, { type: 'radio', name: c.id('tab'), id: c.id(`t${n}`), 'aria-label': n === 1 ? 'Show all notifications' : 'Show unread notifications', checked: n === 1 })),
        head(c, 'Notifications'),
        h('div.drw-main', {},
          h('div.drw-bar2', {}, h('div.al-seg', { 'aria-hidden': 'true' }, h('label', { for: c.id('t1') }, h('span', {}, 'All')), h('label', { for: c.id('t2') }, h('span', {}, 'Unread · 3'))), h('button.al-btn.al-btn--ghost.al-btn--sm', { type: 'button' }, icon('check-check', { size: 16 }), 'Mark all read')),
          h('ul.drw-alerts', {}, ALERTS.map(([i, who, what, when, read]) => h('li', { class: read ? 'drw-alert drw-read' : 'drw-alert' }, avatar(i), h('p', {}, h('b', {}, who), ` ${what}`, h('small', {}, when)), read ? null : h('span.drw-dot', { role: 'img', 'aria-label': 'Unread' })))))))),
    css: `
      ${ROOT} ${SHELL}
      .drw-bar2 { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem; } .al-seg label { cursor: pointer; }
      .drw-alerts { display: grid; margin: 0; padding: 0; list-style: none; } .drw-alert { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: start; gap: .75rem; padding-block: .85rem; border-top: var(--al-hair) solid var(--al-border); }
      .drw-alert p { display: grid; gap: .15rem; margin: 0; font-size: .9375rem; line-height: 1.45; } .drw-alert small { color: var(--al-muted); font-size: .8125rem; }
      .drw-dot { width: .6rem; height: .6rem; margin-top: .5rem; border-radius: 50%; background: var(--al-accent); }
      &:has(.drw-r1:checked) .al-seg label:nth-child(1) span, &:has(.drw-r2:checked) .al-seg label:nth-child(2) span { background: var(--al-surface); color: var(--al-fg); box-shadow: var(--al-shadow-sm); }
      &:has(.drw-r2:checked) .drw-read { display: none; } &:has(.drw-r1:focus-visible) .al-seg label:nth-child(1) span, &:has(.drw-r2:focus-visible) .al-seg label:nth-child(2) span { ${FOCUS} }
    `,
  },
  {
    id: 'drawers-settings', name: 'Display settings drawer',
    blurb: 'A display settings drawer: theme as three radio cards (light, dark, system), a density segmented control, two switch rows and a language select, with Reset and Save in a pinned footer.',
    tags: ['drawer', 'settings', 'theme', 'switch'],
    build: (c) => h('div', {}, trig(c, 'Display', 'settings-2', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer', h('form.drw-in', { action: '/settings/display', method: 'post' },
        head(c, 'Display settings'),
        h('div.drw-main', {},
          h('fieldset.drw-set', {}, h('legend.drw-label', {}, 'Theme'), h('div.drw-themes', {}, [['sun', 'Light'], ['moon', 'Dark'], ['monitor', 'System']].map(([ic, t], i) => h('label.drw-theme', {}, h('input.al-sr', { type: 'radio', name: c.id('theme'), value: slug(t), checked: i === 2 }), icon(ic, { size: 22 }), h('span', {}, t))))),
          h('fieldset.drw-set', {}, h('legend.drw-label', {}, 'Density'), h('div.al-seg', { role: 'radiogroup', 'aria-label': 'Density' }, ['Compact', 'Comfortable', 'Spacious'].map((t, i) => h('label', {}, h('input', { type: 'radio', name: c.id('density'), value: slug(t), checked: i === 1 }), h('span', {}, t))))),
          h('ul.drw-switches', {}, [['Reduce motion', 'Turn off animated transitions', false], ['Show keyboard hints', 'Display shortcuts next to actions', true]].map(([t, d, on], i) => h('li', {}, h('label.drw-sw', {}, h('span', {}, h('b', {}, t), h('small', {}, d)), h('input.al-sr', { type: 'checkbox', role: 'switch', name: c.id(`sw${i}`), checked: on }), h('span.drw-track', { 'aria-hidden': 'true' }))))),
          h('div.al-field', {}, h('label.al-label', { for: c.id('lang') }, 'Language'), h('select.al-select', { id: c.id('lang'), name: 'lang' }, ['English', 'Français', 'Kiswahili', 'Português'].map((t, i) => h('option', { value: slug(t), selected: i === 0 }, t))))),
        h('footer.drw-foot', {}, h('button.al-btn.al-btn--secondary', { type: 'reset' }, 'Reset'), h('button.al-btn.al-btn--primary', { type: 'submit' }, 'Save changes'))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT} ${LABEL}
      .drw-set { min-width: 0; margin: 0; padding: 0; border: 0; } .drw-set > legend { padding: 0; }
      .drw-themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }
      .drw-theme { position: relative; display: grid; justify-items: center; gap: .4rem; padding: .8rem .25rem; border: var(--al-border-w) solid var(--al-border-strong); border-radius: var(--al-radius); font-size: .875rem; font-weight: 600; cursor: pointer; transition: border-color .15s ease, background-color .15s ease; }
      .drw-theme:hover { border-color: var(--al-accent); } .drw-theme:has(input:checked) { border-color: var(--al-accent); background: var(--al-accent-soft); color: var(--al-accent-ink); } .drw-theme:has(input:focus-visible) { ${FOCUS} }
      .drw-set .al-seg { display: flex; } .drw-set .al-seg label { flex: 1; } .drw-set .al-seg span { text-align: center; padding-inline: .4rem; }
      .drw-switches { display: grid; margin: 0; padding: 0; list-style: none; border-top: var(--al-hair) solid var(--al-border); } .drw-switches li { border-bottom: var(--al-hair) solid var(--al-border); }
      .drw-sw { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 1rem; min-height: 3.5rem; padding-block: .6rem; cursor: pointer; } .drw-sw > span:first-child { display: grid; min-width: 0; } .drw-sw small { color: var(--al-muted); line-height: 1.4; }
      .drw-track { position: relative; flex: none; width: 2.75rem; height: 1.6rem; border-radius: 999px; background: var(--al-border-strong); transition: background-color .2s ease; }
      .drw-track::after { content: ''; position: absolute; inset: .2rem auto .2rem .2rem; aspect-ratio: 1; border-radius: 50%; background: var(--al-surface); box-shadow: var(--al-shadow-sm); transition: translate .2s ease; }
      .drw-sw input:checked ~ .drw-track { background: var(--al-accent); } .drw-sw input:checked ~ .drw-track::after { translate: 1.15rem 0; } .drw-sw input:focus-visible ~ .drw-track { ${FOCUS} }
    `,
  },
  {
    id: 'drawers-comments', name: 'Comments panel',
    blurb: 'A comments drawer for a document: a thread of three replies with avatars and times, a Resolve button and a composer pinned at the bottom with a text area and Comment button.',
    tags: ['drawer', 'comments', 'thread', 'composer'],
    build: (c) => h('div', {}, trig(c, 'Comments', 'message-square', 'al-btn--secondary'),
      drawer(c, 'al-pop--drawer', h('div.drw-in', {},
        head(c, 'Comments', h('span.al-badge', {}, '3')),
        h('div.drw-main', {}, h('ol.drw-thread', {}, THREAD.map(([i, who, when, text]) => h('li.drw-msg', {}, avatar(i), h('div', {}, h('p.drw-by', {}, h('b', {}, who), h('time', {}, when)), h('p.drw-text', {}, text))))),
          h('button.al-btn.al-btn--secondary.al-btn--sm.drw-resolve', { type: 'button' }, icon('check', { size: 16 }), 'Resolve thread')),
        h('form.drw-foot.drw-compose', { action: '/comments', method: 'post' }, h('label.al-sr', { for: c.id('reply') }, 'Write a reply'), h('textarea.al-textarea', { id: c.id('reply'), name: 'reply', rows: 2, placeholder: 'Write a reply. Use @ to mention someone.' }),
          h('div.drw-send', {}, h('span.al-small.al-muted', {}, 'Markdown supported'), h('button.al-btn.al-btn--primary', { type: 'submit' }, icon('send', { size: 16 }), 'Comment')))))),
    css: `
      ${ROOT} ${SHELL} ${FOOT}
      .drw-thread { display: grid; gap: 1.25rem; margin: 0; padding: 0; list-style: none; } .drw-msg { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: .75rem; } .drw-msg > div { display: grid; gap: .2rem; min-width: 0; }
      .drw-by { display: flex; flex-wrap: wrap; align-items: baseline; gap: .1rem .6rem; margin: 0; } .drw-by time { color: var(--al-muted); font-size: .8125rem; } .drw-text { margin: 0; line-height: 1.55; }
      .drw-resolve { justify-self: start; }
      .drw-compose { display: grid; gap: .6rem; } .drw-send { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem; }
    `,
  },
  {
    id: 'drawers-bottom-share', name: 'Bottom share sheet',
    blurb: 'A bottom sheet with a grab handle: a title, five round share targets (messages, email, copy link, QR code, more), a selectable link field and a Cancel button. It slides up and fills phone width.',
    tags: ['sheet', 'share', 'bottom', 'mobile'],
    build: (c) => h('div', {}, trig(c, 'Share recipe', 'share-2', 'al-btn--secondary'),
      drawer(c, 'al-pop--bottom', h('div.drw-body', {},
        h('span.drw-grab', { 'aria-hidden': 'true' }),
        h('header.drw-top', {}, h('h2.al-h4', { id: c.id('title') }, 'Share this recipe'), closeBtn(c)),
        h('ul.drw-targets', {}, SHARE.map(([ic, t]) => h('li', {}, h('a.drw-target', { href: `/share/${slug(t)}` }, h('span.drw-circle', {}, icon(ic, { size: 22 })), h('span', {}, t))))),
        h('div.al-field', {}, h('label.al-label', { for: c.id('url') }, 'Link'), h('input.al-input.drw-url', { id: c.id('url'), type: 'text', readonly: true, value: 'https://example.com/r/lemon-ricotta-pasta' })),
        h('button.al-btn.al-btn--secondary.al-btn--block', { type: 'button', ...hide(c) }, 'Cancel')))),
    css: `
      ${ROOT}
      .drw-box { width: 100vw; max-width: 32rem; margin: auto auto 0; padding: 0; border-radius: var(--al-radius) var(--al-radius) 0 0; border-bottom: 0; transform: translateY(100%); }
      .drw-box:popover-open { transform: none; @starting-style { transform: translateY(100%); } }
      .drw-body { display: grid; gap: 1.1rem; padding: .6rem 1.25rem 1.25rem; }
      .drw-grab { justify-self: center; width: 2.5rem; height: .3rem; border-radius: 999px; background: var(--al-border-strong); }
      .drw-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; } .drw-top > h2 { margin: 0; } .drw-x { margin-inline-end: -.5rem; }
      .drw-targets { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .25rem; margin: 0; padding: 0; list-style: none; }
      .drw-target { display: grid; justify-items: center; gap: .4rem; padding: .25rem 0; color: var(--al-fg); font-size: .75rem; font-weight: 600; text-align: center; text-decoration: none; border-radius: var(--al-radius-sm); } .drw-target:focus-visible { ${FOCUS} }
      .drw-circle { display: grid; place-items: center; width: 3.25rem; height: 3.25rem; border-radius: 50%; background: var(--al-accent-soft); color: var(--al-accent-ink); transition: background-color .15s ease, color .15s ease; } .drw-target:hover .drw-circle { background: var(--al-accent); color: var(--al-accent-fg); }
      .drw-url { user-select: all; text-overflow: ellipsis; }
    `,
  },
];
