// Placeholder copy. Deterministic (never random) so previews, tests and exports are stable.
// Two banks for everyone: "lorem" (default, Latin filler) and "sample" (believable SaaS copy). A third, "slop", exists only for the view-only slop preview
// (src/engine/slop.mjs); the API and the exporters refuse it.
// UI chrome (nav labels, button labels, plan names) is real words in both banks.

import { IND_COPY } from './copy-industry.mjs';
import { SLOP_COPY } from './slop.mjs';

const ctx = { mode: 'lorem', brand: 'Brand', industry: '' };
export const setCopy = (o) => { Object.assign(ctx, o); };
export const getCopy = () => ({ ...ctx });

const CORPUS = ('lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ' +
  'ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in ' +
  'reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in ' +
  'culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis ' +
  'et commodo pharetra est eros bibendum elit nec luctus magna felis sollicitudin mauris integer in mauris eu nibh euismod gravida').split(' ');

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
function words(n, start) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(CORPUS[(start + i) % CORPUS.length]);
  return out.join(' ');
}
const pick = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length];

const S = {
  h1: ['Ship your best work, faster', 'The calm way to run your team', 'Build products people love', 'Everything your team needs, in one place', 'Turn ideas into shipped features', 'Software that gets out of your way'],
  h2: ['Everything you need to grow', 'Built for teams that ship', 'Simple, transparent pricing', 'Loved by teams worldwide', 'Powerful, yet easy to use', 'Designed to scale with you', 'Answers to common questions', 'Start building today'],
  h3: ['Fast by default', 'Secure from day one', 'Works with your stack', 'Automate the busywork', 'Insights in real time', 'Collaborate without friction', 'Customize everything', 'Always in sync'],
  lead: ['Plan, build and launch in one workspace, with the tools your team already knows and none of the clutter.', 'A faster way to move from idea to launch, with sensible defaults and room to customize every detail.', 'Join thousands of teams who replaced a pile of tools with one calm, reliable platform.'],
  p: ['Set it up in minutes and invite your team. Everything works out of the box.', 'Connect the tools you already use and keep every project moving in the same direction.', 'Track progress with live dashboards that update the moment something changes.', 'Keep your data safe with encryption, audit logs and fine grained permissions.', 'Start free, upgrade when you need more, and cancel whenever you like.'],
  long: ['Spend less time on busywork and more time on what matters. Automations handle the repetitive steps while your team stays focused on the work that moves the needle.', 'Every plan includes unlimited projects, real time collaboration and priority support, so you never have to choose between growing and staying organized.'],
  q: ['How does the free trial work?', 'Can I change plans later?', 'Is my data secure?', 'Do you offer discounts for startups?', 'Which integrations are supported?', 'How do I cancel my subscription?', 'Can I invite my whole team?', 'Where can I get help?'],
  a: ['You get full access for 14 days with no credit card required. Pick a plan when you are ready.', 'Yes. Upgrade, downgrade or cancel at any time from your billing settings and changes apply instantly.', 'Everything is encrypted in transit and at rest, and you can export or delete your data whenever you want.', 'We offer generous discounts for early stage startups and non profits. Reach out and we will sort it out.'],
  close: ['Start building today', 'Ready when you are', 'Try it with your team this week', 'Make your next launch your best one', 'See it work on your own project', 'Bring the whole team along', 'Your next release starts here', 'Join the teams already shipping'],
  quote: ['It replaced three tools and our team has never been more in sync. Onboarding took an afternoon.', 'The attention to detail is obvious. We shipped our launch two weeks earlier than planned.', 'Simple enough for the whole company, powerful enough for our engineers. Rare combination.', 'Support answered in minutes and the product just keeps getting better every month.'],
};

const L = {
  h1: (i) => cap(words(5 + (i % 3), 3 + i * 11)),
  h2: (i) => cap(words(3 + (i % 3), 9 + i * 7)),
  h3: (i) => cap(words(2 + (i % 2), 14 + i * 5)),
  lead: (i) => cap(words(16 + (i % 3) * 3, 20 + i * 13)) + '.',
  p: (i) => cap(words(11 + (i % 4) * 2, 6 + i * 9)) + '.',
  long: (i) => cap(words(15, 4 + i * 17)) + '. ' + cap(words(12, 31 + i * 17)) + '.',
  q: (i) => cap(words(5 + (i % 3), 2 + i * 6)) + '?',
  a: (i) => cap(words(18 + (i % 3) * 4, 12 + i * 10)) + '.',
  quote: (i) => cap(words(17 + (i % 4) * 3, 8 + i * 19)) + '.',
};

const slop = () => ctx.mode === 'slop';
// In the sample bank, a site that has an industry (barbershop, bakery, law firm...) gets that industry's words from every family, not SaaS copy.
const indC = () => (ctx.industry && ctx.mode === 'sample' && !slop() ? IND_COPY[ctx.industry] : null);
function indBank(k, i) {
  const c = indC(); if (!c) return null;
  switch (k) {
    case 'h1': return pick(c.h1, i);
    case 'h2': return pick(c.h2, i);
    case 'h3': return pick(c.svc, i)[0];
    case 'lead': return pick(c.lead, i);
    case 'p': return pick(c.p, i);
    case 'long': return pick(c.lead, i) + ' ' + pick(c.p, i + 1);
    case 'q': return pick(c.q, i);
    case 'a': return pick(c.a, i);
    case 'quote': return pick(c.quote, i)[0];
    default: return null;
  }
}
const bank = (k, i) => (slop() ? pick(SLOP_COPY[k], i) : ctx.mode === 'sample' ? (indBank(k, i) ?? pick(S[k], i)) : L[k](i));

const NAV = ['Product', 'Features', 'Solutions', 'Pricing', 'Resources', 'Docs', 'Blog', 'About', 'Contact', 'Changelog'];
const IND_NAV = ['Services', 'Team', 'Gallery', 'Reviews', 'Visit', 'FAQ', 'About', 'Contact', 'Blog', 'Book'];
const CTA = ['Get started', 'Start free trial', 'Book a demo', 'Contact sales', 'Learn more', 'See how it works', 'Join the waitlist', 'Create account'];
const PEOPLE = [
  ['Amina Yusuf', 'Head of Product'], ['Daniel Mwangi', 'Engineering Lead'], ['Sofia Lindqvist', 'Design Director'], ['Kenji Watanabe', 'Founder'],
  ['Priya Nair', 'Operations Manager'], ['Tomás Herrera', 'CTO'], ['Chloe Martin', 'Marketing Lead'], ['Noah Okoye', 'Customer Success'],
];
const STATS = [['10k+', 'Active teams'], ['99.9%', 'Uptime'], ['4.9/5', 'Average rating'], ['150+', 'Integrations'], ['24/7', 'Support'], ['2.4M', 'Tasks completed']];
const TIERS = [
  { name: 'Starter', price: ['0', '0'], blurb: 'For individuals and small projects.', features: ['Up to 3 projects', 'Community support', 'Basic analytics', '1 GB storage'] },
  { name: 'Pro', price: ['24', '19'], blurb: 'For growing teams that need more.', features: ['Unlimited projects', 'Priority support', 'Advanced analytics', '100 GB storage', 'Custom domains'] },
  { name: 'Business', price: ['79', '64'], blurb: 'For companies that need control.', features: ['Everything in Pro', 'SSO and audit logs', 'Dedicated manager', '1 TB storage', 'Uptime SLA', 'Custom contracts'] },
];

// Where each shared heading belongs: 0 what it does, 1 who we are, 2 pricing, 3 proof, 4 what it does (again), 5 how it grows, 6 questions, 7 closing.
// A section asks for its kind and gets a heading that fits it; `i` only chooses between lines that fit equally well.
const SEC_FIT = { features: [0, 4, 5], services: [0, 4], about: [1], team: [1], pricing: [2], proof: [3], stats: [3, 5], faq: [6], contact: [7] };
// Kinds the eight headings do not cover get lines of their own (sample copy only: lorem stays lorem and slop keeps its buzzwords).
const SEC_OWN = {
  blog: ['From the journal', 'Latest writing', 'Notes from the team', 'Worth reading'],
  careers: ['Open roles', 'Join the team', 'Work with us', 'Come and build with us'],
  timeline: ['How we got here', 'Our story so far', 'The road so far', 'Milestones'],
  newsletter: ['Get the letter', 'Stay in the loop', 'One short email a week', 'Join the list'],
  waitlist: ['Get early access', 'Join the waitlist', 'Be first in line', 'Reserve your spot'],
  integrations: ['Works with your tools', 'Connects to what you already use', 'Plays well with others', 'Everything connects'],
  press: ['As seen in', 'In the press', 'Press and mentions', 'What the press says'],
  casestudies: ['Customer stories', 'Real results', 'How teams use it', 'Work we are proud of'],
  compare: ['How we compare', 'Compare the options', 'Side by side', 'Why teams switch'],
  gallery: ['Take a look', 'A closer look', 'Recent work', 'In pictures'],
  video: ['See it in action', 'Watch how it works', 'A two minute tour', 'See it for yourself'],
  download: ['Get the app', 'Take it with you', 'Download for every device', 'Install in seconds'],
  steps: ['How it works', 'Three simple steps', 'What happens next', 'From first message to finished work'],
  api: ['One request, one answer', 'An API that stays predictable', 'Requests you can read', 'Built to be called'],
  changelog: ['What we shipped', 'What changed lately', 'Shipping every week', 'Release notes'],
  observe: ['See every request', 'Know what happened and why', 'Logs that make sense', 'Nothing hidden'],
  status: ['Open about uptime', 'Always on, in the open', 'Status you can check', 'Reliability, in numbers'],
};

// The line under each of those headings. Sections whose meaning is fixed (a price list, a FAQ) get lines that always fit them; the others use the industry's own leads.
const SEC_LEAD = {
  pricing: ['Clear prices, written down. Pick what fits today and change it later if your needs change.', 'No hidden fees and no surprises. What is included is listed on every plan.', 'Start with what you need now and move up only when you are ready.'],
  faq: ['The questions we hear most, answered plainly.', 'Short answers to what people ask before they get in touch.', 'Still unsure? Send a message and a real person will reply.'],
  proof: ['What people say after the first few weeks.', 'Kind words from the people we work with, in their own words.', 'Real feedback from real customers.'],
  casestudies: ['A closer look at how it worked out for the people we work with.', 'The problem, what we did and what changed afterwards.', 'Stories from customers, with the numbers that matter to them.'],
  press: ['Where we have been written about and quoted.', 'Recent coverage, in the words of the people who wrote it.', 'A few places that have mentioned our work.'],
  integrations: ['Connect the tools you already use. Setup takes minutes, not a project.', 'Search the list, switch on what you need and leave the rest.', 'Everything works with what you have, with nothing to rip out.'],
  blog: ['New writing from the team, every couple of weeks.', 'Notes on what we are learning, written for people who do the work.', 'Practical articles with no filler and nothing behind a form.'],
  careers: ['We are a small team that cares about the work. Here is who we are looking for.', 'Open roles, how we hire and what the first month looks like.', 'Come and do some of your best work with people who care.'],
  timeline: ['A short history of how we got here, one step at a time.', 'The moments that shaped the way we work today.', 'From the first idea to where we are now.'],
  newsletter: ['One short email, once a week, and nothing else. Unsubscribe in a click.', 'Ideas worth your time, sent on Fridays.', 'Join the people who read it every week.'],
  waitlist: ['Leave your email and we will write the day a place opens up.', 'A small number of places open each week. Join the list to be next.', 'Early access goes to the people on the list, in the order they joined.'],
  compare: ['See what is included, side by side, before you decide.', 'Every feature listed plainly, so nothing comes as a surprise.', 'An honest look at how the options differ.'],
  gallery: ['A few recent pieces, in the order we made them.', 'Pictures say more than a paragraph. Take your time.', 'Some of our favourite recent work.'],
  video: ['A short walk through, with the sound off if you like.', 'See how it works in two minutes, before you decide anything.', 'Watch it work. No sign up needed.'],
  download: ['Free to download and made for the devices you already own.', 'Get the app for your phone or your desktop and sign in with the same account.', 'Install in seconds and pick up where you left off on any device.'],
  steps: ['Three steps from first message to finished work.', 'Here is what happens, in order, after you get in touch.', 'Simple, and we tell you what comes next at every stage.'],
  contact: ['Tell us what you need and a real person will reply within one working day.', 'Questions, bookings or a quote: send a message and we will take it from there.', 'The quickest way to reach us is below. We read every message.'],
  api: ['Every request and response shown as it is, with the real headers.', 'Predictable by design: the same shape and the same errors every time.', 'Read the request, read the answer, and you already know how it works.'],
  changelog: ['Every release written up in plain language, newest first.', 'What changed, what was fixed and what was removed.', 'We ship every week and write it down every time.'],
  observe: ['Every request, with its logs and traces, in one place.', 'When something breaks, see what happened and what caused it.', 'Search, filter and follow a request from start to finish.'],
  status: ['Live status for every region, and the history behind it.', 'Uptime is published, not promised. Check it any time.', 'Incidents are posted here first, with updates until they are resolved.'],
};

export const T = {
  get brand() { return ctx.brand; },
  get mode() { return ctx.mode; },
  h1: (i = 0) => bank('h1', i),
  h2: (i = 0) => bank('h2', i),
  h3: (i = 0) => bank('h3', i),
  /** A closing line for a call to action band ("Start building today"); other banks use their section headings. */
  close: (i = 0) => { if (ctx.mode !== 'sample' || slop()) return bank('h2', i); const c = indC(); return c ? (c.close ? pick(c.close, i) : bank('h2', i)) : pick(S.close, i); },
  /** The heading of a kind of section ('pricing', 'blog'): the shared heading that fits it, or a line of its own where none does. */
  sec: (kind, i = 0) => { if (ctx.mode !== 'sample' || slop()) return bank('h2', i); const own = SEC_OWN[kind]; return own ? pick(own, i) : bank('h2', pick(SEC_FIT[kind] || [i], i)); },
  /** The line under a section heading from T.sec: a line that fits the kind of section, or the industry's own lead where the kind has none. */
  secLead: (kind, i = 0) => (ctx.mode !== 'sample' || slop() || !SEC_LEAD[kind] ? bank('lead', i) : pick(SEC_LEAD[kind], i)),
  lead: (i = 0) => bank('lead', i),
  p: (i = 0) => bank('p', i),
  long: (i = 0) => bank('long', i),
  q: (i = 0) => bank('q', i),
  a: (i = 0) => bank('a', i),
  quote: (i = 0) => bank('quote', i),
  feat: (i = 0) => { const c = indC(); if (c) { const [title, body] = pick(c.svc, i); return { title, body }; } return { title: T.h3(i), body: T.p(i) }; },
  nav: (i = 0) => pick(slop() ? SLOP_COPY.nav : indC() ? (indC().nav || IND_NAV) : NAV, i),
  cta: (i = 0) => pick(slop() ? SLOP_COPY.cta : indC() ? indC().cta : CTA, i),
  person: (i = 0) => { const c = indC(); const [name, role] = pick(slop() ? SLOP_COPY.people : c && c.team ? c.team : PEOPLE, i); return { name, role, initials: name.split(' ').map((w) => w[0]).join('') }; },
  stat: (i = 0) => { const c = indC(); const [v, l] = pick(slop() ? SLOP_COPY.stats : c ? c.stat : STATS, i); return { v, l }; },
  tier: (i = 0) => pick(slop() ? SLOP_COPY.tiers : TIERS, i),
  email: 'you@example.com',
};

// ---- industry copy for layouts that carry photos (construction, business, trades...). Lorem mode stays lorem; labels and numbers are real in both banks.
const ind = () => IND_COPY[ctx.industry] || IND_COPY.business;
const real = () => ctx.mode === 'sample';
const lo = (n, start) => cap(words(n, start));
const ini = (name) => name.split(' ').map((w) => w[0]).join('');
const TRIAGE_ANY = { head: ['Is it urgent?', 'How soon should you come in?'], items: [
  ['Something routine, no rush', 0, 'Book a visit this week. We confirm by message and send a reminder.', 0],
  ['A new problem, but nothing alarming', 1, 'Book within a day or two. Tell us what you have noticed and we will be ready for you.', 1],
  ['It is getting worse, or I am worried', 1, 'Call us today. We keep time free every day for exactly this.', 1],
  ['A planned job, some time from now', 0, 'Choose a date that suits you. We hold your slot and confirm the details.', 2],
  ['It cannot wait', 2, 'Call us now. We will tell you what to do and make time to see you.', 3]] };

export const D = {
  get industry() { return ctx.industry; },
  h1: (i = 0) => (slop() ? pick(SLOP_COPY.h1, i) : real() ? pick(ind().h1, i) : L.h1(i)),
  h2: (i = 0) => (slop() ? pick(SLOP_COPY.h2, i) : real() ? pick(ind().h2, i) : L.h2(i)),
  lead: (i = 0) => (slop() ? pick(SLOP_COPY.lead, i) : real() ? pick(ind().lead, i) : L.lead(i)),
  p: (i = 0) => (slop() ? pick(SLOP_COPY.p, i) : real() ? pick(ind().p, i) : L.p(i)),
  svc: (i = 0) => { if (slop()) return { title: pick(SLOP_COPY.h3, i), body: pick(SLOP_COPY.p, i) }; if (real()) { const [title, body, price, mins] = pick(ind().svc, i); return { title, body, price, mins }; } const [t0, , price, mins] = pick(ind().svc, i); return { title: lo(2, 14 + i * 5), body: L.p(i), price, mins }; },
  proj: (i = 0) => { if (slop()) { const [title, place, kind] = pick(SLOP_COPY.proj, i); return { title, place, kind }; } if (real()) { const [title, place, kind] = pick(ind().proj, i); return { title, place, kind }; } return { title: lo(3, 9 + i * 7), place: lo(1, 40 + i * 3), kind: lo(1, 70 + i) }; },
  step: (i = 0) => { if (slop()) { const [title, body] = pick(SLOP_COPY.step, i); return { title, body }; } if (real()) { const [title, body] = pick(ind().step, i); return { title, body }; } return { title: lo(2, 22 + i * 4), body: L.p(i + 2) }; },
  quote: (i = 0) => { if (slop()) { const [name, role] = pick(SLOP_COPY.people, i); return { text: pick(SLOP_COPY.quote, i), name, role, initials: ini(name) }; } const [text, name, role] = pick(ind().quote, i); return { text: real() ? text : L.quote(i), name, role, initials: ini(name) }; },
  stat: (i = 0) => { const [v, l] = pick(slop() ? SLOP_COPY.stats : ind().stat, i); return { v, l }; },
  /** The star rating of the industry: its own "4.9/5" stat when it has one, a plain average rating when it does not. Always {v:'4.9/5', n:'4.9', l:'From 1,800 reviews'}. */
  rating: () => { const list = slop() ? SLOP_COPY.stats : ind().stat; const [v, l] = list.find(([x]) => /^\d(\.\d)?\/5$/.test(x)) || ['4.9/5', 'Average rating']; return { v, n: v.replace('/5', ''), l }; },
  q: (i = 0) => (slop() ? pick(SLOP_COPY.q, i) : real() ? pick(ind().q, i) : L.q(i)),
  a: (i = 0) => (slop() ? pick(SLOP_COPY.a, i) : real() ? pick(ind().a, i) : L.a(i)),
  cta: (i = 0) => pick(slop() ? SLOP_COPY.cta : ind().cta, i),
  area: (i = 0) => pick(slop() ? SLOP_COPY.area : ind().area, i),
  // for the business kits: the people, opening hours, ticker words and labels of the industry (names and numbers are real in both banks)
  team: (i = 0) => { const [name, role, spec] = pick(ind().team || PEOPLE.map((p) => [p[0], p[1], '']), i); return { name, role, spec: spec || role, initials: ini(name) }; },
  hours: (i = 0) => { const [days, time] = pick(ind().hours || [['Mon to Fri', '9 am to 6 pm'], ['Saturday', '10 am to 4 pm'], ['Sunday', 'Closed']], i); return { days, time }; },
  word: (i = 0) => pick(ind().word || ['Quality', 'Care', 'Service', 'Trust'], i),
  /** A navigation word for the kit pages: the trade's own (ind-events.mjs `labels`: tickets, speakers, programme, past years, venue, FAQ) or the usual one. */
  label: (i, usual) => (real() && ind().labels && ind().labels[i]) || usual,
  get kicker() { return ind().kicker || ''; },
  /** "Is it urgent?" answers: the trade's own, or a general set. { kicker, title, lead, note, levels: [[label, headline] x3] (all optional), items: [{ q, level (0 routine, 1 soon, 2 urgent), tip, svc, cta (which of the trade's calls to action) }] }. */
  get triage() { const t = (real() && ind().triage) || TRIAGE_ANY; return { kicker: t.head[0], title: t.head[1], lead: t.lead || '', note: t.note || '', levels: t.levels || [], items: t.items.map(([q, level, tip, svc, cta]) => ({ q, level, tip, svc, cta: cta || 0 })) }; },
  /** The "open today" chip and the first line of the facts strip: { chip, chipTime, label, value }. A trade can give its own as open: [chip, chipTime, label, value]. */
  get open() { const o = real() && ind().open; const t = this.hours(0); return { chip: o ? o[0] : 'Open today', chipTime: o ? o[1] : t.time, label: o ? o[2] : 'Open today', value: o ? o[3] : t.days + ', ' + t.time }; },
  /** What the trade sells, in its own words (the menu, classes, rooms, tickets...); "services" in lorem mode and for trades without an entry. */
  get sells() { const w = real() && ind().sells; const many = w ? w[0] : 'services'; const nav = many.replace(/^the /, ''); return { many, one: w ? w[1] : 'a service', nav: nav[0].toUpperCase() + nav.slice(1), see: 'See ' + many }; },
  get name() { return ind().name || 'Business'; },
  get brandName() { return ctx.brand; },
  get brands() { return ind().brands || []; },
  get cur() { return ctx.cur || '$'; },
  count: (k) => { const v = ind()[k]; return v ? v.length : 0; },
};
