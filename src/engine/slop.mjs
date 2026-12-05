// Slop: what generic, machine-made UI looks like, drawn on purpose so you can see it next to the refined designs and learn to spot it.
//
// View only. It is never in STYLES, never counted, never in a thumbnail, preset, random pick, API answer, prompt or export (the guards are in
// build.mjs, project.mjs, prompt.mjs and src/api/core.mjs, and tests/api.test.mjs checks them). A slop preview is made of three parts:
//   1. the style      src/styles/slop.mjs      purple to pink gradients, glass, glow, gradient headlines, big pills
//   2. the copy       SLOP_COPY (below)        "Supercharge your workflow with the power of AI", "Sarah Johnson, CEO at TechCorp", "10K+ users"
//   3. the markup     slopify(tree)            emoji instead of icons, the "Introducing" pill, "Most Popular" stickers
// Each tell it uses is listed in SLOP_TELLS with the refined alternative, and the website shows the ones present in the design you are looking at.
import { walk, clone, isEl } from './tree.mjs';
import { parse } from './cssutil.mjs';

const pick = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length];

export const SLOP_COPY = {
  h1: ['Supercharge Your Workflow with the Power of AI', 'Reimagine the Way You Work. Effortlessly.', 'Unlock the Future of Productivity Today', 'Transform Your Ideas Into Reality, Instantly', 'The Ultimate All-in-One Platform for Modern Teams', 'Elevate Your Business to the Next Level', 'Scale Your Vision Seamlessly with AI-Powered Insights'],
  h2: ['Why Choose Us?', 'Everything You Need to Succeed', 'Powerful Features, Limitless Possibilities', 'Built for the Future', 'Loved by Thousands of Happy Customers', 'Simple, Transparent Pricing', 'Ready to Transform Your Workflow?', 'Frequently Asked Questions'],
  h3: ['Lightning Fast', 'Secure by Design', 'Seamless Integration', 'AI-Powered Insights', 'Scale Effortlessly', 'Beautiful Dashboards', '24/7 Support', 'Next-Gen Analytics'],
  lead: ['Our cutting-edge, AI-powered platform seamlessly empowers teams to unlock their full potential, streamline workflows and drive unprecedented growth, all in one place.', 'Leverage the power of next-generation technology to supercharge productivity, eliminate friction and deliver game-changing results at scale.', 'Join thousands of forward-thinking teams who are already revolutionizing the way they work with our innovative solution.'],
  p: ['Harness the power of AI to automate repetitive tasks and unlock actionable insights in real time.', 'Enterprise-grade security keeps your data safe, so you can focus on what matters most.', 'Seamlessly integrate with your favorite tools and elevate your workflow to new heights.', 'Experience blazing-fast performance that scales effortlessly with your growing business.', 'Intuitive, beautiful and powerful: everything you need to take your team to the next level.'],
  long: ['In today\'s fast-paced digital landscape, staying ahead of the curve is more important than ever. Our robust, scalable solution empowers you to leverage cutting-edge technology and unlock your true potential.', 'Whether you\'re a startup or an enterprise, our all-in-one platform seamlessly adapts to your needs, helping you streamline operations and deliver exceptional results.'],
  q: ['What makes your platform different?', 'Is my data safe and secure?', 'Can I cancel anytime?', 'Do you offer a free trial?', 'How does the AI-powered automation work?', 'Is there an enterprise plan?', 'Do you integrate with my favorite tools?', 'Who is this for?'],
  a: ['Great question! Our cutting-edge platform leverages advanced AI to deliver unparalleled results while seamlessly fitting into your existing workflow.', 'Absolutely! We take security seriously and use enterprise-grade encryption to keep your data safe at all times.', 'Of course! You can cancel anytime with just one click. No questions asked, no hidden fees.', 'Yes! Start your free 14-day trial today. No credit card required. Experience the power of AI for yourself.'],
  quote: ['This product has completely transformed the way we work. It\'s a total game-changer!', 'Absolutely love it! The AI-powered features have saved us countless hours every single week.', 'Hands down the best tool we\'ve ever used. Highly recommend to anyone looking to level up!', 'A must-have for any modern team. 10/10 would recommend, five stars!'],
  nav: ['Features', 'Solutions', 'Pricing', 'Resources', 'About', 'Blog', 'Contact', 'Docs'],
  cta: ['Get Started Free', 'Start Your Free Trial', 'Book a Demo', 'Learn More', 'Watch Demo', 'Join the Waitlist', 'Unlock Now', 'Try It Free'],
  people: [['Sarah Johnson', 'CEO at TechCorp'], ['Michael Chen', 'CTO at InnovateCo'], ['Emily Rodriguez', 'Product Manager at StartupXYZ'], ['David Kim', 'Founder at NextGen Labs'], ['Jessica Williams', 'VP of Marketing at GrowthIO'], ['Alex Thompson', 'Head of Design at PixelPerfect']],
  stats: [['10K+', 'Active Users'], ['99.9%', 'Uptime'], ['50+', 'Countries'], ['24/7', 'Support'], ['4.9★', 'Rating'], ['1M+', 'Tasks Automated']],
  tiers: [
    { name: 'Starter', price: ['0', '0'], blurb: 'Everything you need to get started.', features: ['Up to 3 projects', 'Basic analytics', 'Community support', '1 GB storage'] },
    { name: 'Professional', price: ['29', '24'], blurb: 'Unlock the full power of the platform.', features: ['Unlimited projects', 'AI-powered insights', 'Priority support', '100 GB storage', 'Custom integrations'] },
    { name: 'Enterprise', price: ['99', '79'], blurb: 'Scale without limits.', features: ['Everything in Professional', 'Advanced security', 'Dedicated success manager', 'Unlimited storage', 'Custom contracts', '99.9% SLA'] },
  ],
  // announcement pills ("Introducing ...") and stickers
  pill: ['✨ Introducing Brand 2.0: now with AI', '🚀 Now with AI-powered insights', '🔥 New: AI Copilot is here', '⚡ Just launched: lightning-fast workflows'],
  sticker: { popular: '🔥 Most Popular', best: '⭐ Best Value', free: '🎁 Free' },
  emoji: ['⚡', '🔒', '🚀', '✨', '🤖', '📈', '🎯', '💡', '🔥', '🌟', '💎', '🛡️', '🎨', '⚙️', '🌍', '💬'],
  proj: [['Project Nova', 'Silicon Valley', 'AI'], ['Quantum Leap', 'New York', 'Fintech'], ['NextGen Hub', 'London', 'SaaS'], ['Synergy Cloud', 'Singapore', 'Cloud']],
  step: [['Sign Up', 'Create your free account in seconds.'], ['Connect', 'Seamlessly integrate with your favorite tools.'], ['Automate', 'Let AI do the heavy lifting for you.'], ['Grow', 'Watch your business reach new heights.']],
  area: ['Worldwide', 'Remote-first', 'Global', 'Everywhere'],
};
export const slopPick = pick;

/** What gives slop away. `instead` is what the refined designs do. Shown next to a slop preview. */
export const SLOP_TELLS = [
  { id: 'gradient-text', title: 'Gradient text on every heading', instead: 'One ink color. Weight and size carry the hierarchy; gradients on type cut contrast.' },
  { id: 'glow', title: 'Purple to pink glow and blurred blobs', instead: 'One accent, flat surfaces and a shadow with a reason. A glow behind everything is a default, not a decision.' },
  { id: 'emoji-icons', title: 'Emoji in place of icons', instead: 'One icon set on one grid. Emoji look different on every device and clash with the type.' },
  { id: 'intro-pill', title: 'The "Introducing..." pill above the headline', instead: 'A badge is for real news. When there is none, there is no badge.' },
  { id: 'buzzwords', title: 'Buzzword copy: supercharge, revolutionize, seamless, AI-powered', instead: 'Say what the product does, in plain words, for one reader.' },
  { id: 'feature-trio', title: 'Three cards: Lightning Fast, Secure by Design, Scale Effortlessly', instead: 'Every product claims these. Show one real feature with one real detail.' },
  { id: 'fake-people', title: 'Invented praise from "Sarah Johnson, CEO at TechCorp"', instead: 'A real quote with a real name and a link, or no quote.' },
  { id: 'glass', title: 'Frosted glass cards that lift and grow on hover', instead: 'Borders and plain surfaces. Blur costs performance and hides text; movement should mean something.' },
  { id: 'arrow-cta', title: 'Gradient buttons with an arrow and a wobble', instead: 'A clear label, a solid fill, a visible focus ring.' },
  { id: 'round-all', title: 'Everything is a pill or a very round blob', instead: 'Radii by role: one for controls, one for cards, one for media.' },
  { id: 'vanity-stats', title: '"10K+ users, 99.9% uptime, 24/7 support"', instead: 'A figure you can source, or nothing.' },
  { id: 'one-font', title: 'One font, extra bold, everywhere', instead: 'A display face and a text face, each doing one job.' },
];

/**
 * The markup part of slop. Returns { tree, tells } for a layout tree (the original is untouched).
 *   - icons inside icon tiles become emoji
 *   - the first announcement badge becomes an "Introducing..." pill; "Popular" stickers get a flame
 *   - hero sections without a badge get the pill above the headline
 */
export function slopify(tree, layout, { brand = 'Brand' } = {}) {
  const t = clone(tree);
  const found = new Set(['gradient-text', 'glow', 'buzzwords', 'round-all', 'one-font']);
  let e = 0, badges = 0, h1 = null, h1Parent = null, tiles = 0, glass = false, primary = false, avatar = false, stats = false, quote = false;
  const emoji = () => pick(SLOP_COPY.emoji, 3 + e++ * 5);
  walk(t, (n, parent) => {
    const cls = n.a.class || '';
    if (n.t === 'h1' && !h1) { h1 = n; h1Parent = parent; }
    if (/(^|\s)al-ico(\s|$)/.test(cls)) {
      const hasIcon = n.c.some((k) => isEl(k) && k.t === 'svg');
      if (hasIcon) { n.c = [{ t: 'span', a: { class: 'al-slop-emoji', 'aria-hidden': 'true' }, c: [emoji()] }]; found.add('emoji-icons'); tiles++; }
    }
    if (/(^|\s)al-card(\s|$)/.test(cls)) glass = true;
    if (/al-btn--primary/.test(cls)) primary = true;
    if (/(^|\s)al-avatar/.test(cls)) avatar = true;
    if (/(^|\s)al-badge(\s|$)/.test(cls)) {
      const i = n.c.findIndex((k) => typeof k === 'string' && k.trim());
      if (i > -1) {
        const text = n.c[i].trim();
        if (/^(most )?popular$|^best value$|^recommended$/i.test(text)) n.c[i] = /best/i.test(text) ? SLOP_COPY.sticker.best : SLOP_COPY.sticker.popular;
        else if (badges === 0 && text.length > 6) { n.c[i] = pick(SLOP_COPY.pill, 0).replace('Brand', brand); found.add('intro-pill'); }
        badges++;
      }
    }
    for (const k of n.c) if (typeof k === 'string') { if (/^\d[\d.,]*(K|M|k|m|%|\+)|^24\/7$/.test(k.trim())) stats = true; if (/^[“"].*[”"]$|game-changer|highly recommend|10\/10/.test(k.trim())) quote = true; }
  });
  if (h1 && h1Parent && badges === 0 && /^(hero|cta|about|coming)/.test(layout.family)) {
    const at = h1Parent.c.indexOf(h1);
    if (at > -1) { h1Parent.c.splice(at, 0, { t: 'span', a: { class: 'al-badge' }, c: [pick(SLOP_COPY.pill, 0).replace('Brand', brand)] }); found.add('intro-pill'); }
  }
  if (tiles >= 3 || /^(feat|benefit|service|how|process)/.test(layout.family)) found.add('feature-trio');
  if (glass) found.add('glass');
  if (primary) found.add('arrow-cta');
  if (avatar || quote) found.add('fake-people');
  if (stats) found.add('vanity-stats');
  return { tree: t, tells: SLOP_TELLS.filter((x) => found.has(x.id)).map((x) => x.id) };
}

/**
 * Slop headings are gradient text. On an area the design fills with the accent (a highlighted plan, a call-to-action band) that would vanish,
 * so those headings go back to plain white. Returns CSS to append to the layout's own CSS.
 */
export function slopContrast(css) {
  const FILLED = /^background(?:-color)?\s*:\s*(?:var\(--al-(?:btn-bg|accent|accent-strong)\)|(?:linear|radial)-gradient\([^)]*var\(--al-(?:accent|btn))/;
  const sels = new Set();
  const visit = (items, parent) => {
    for (const x of items) {
      if (x.k === 'rule') {
        const sel = parent === null ? x.sel : x.sel.includes('&') ? x.sel.replace(/&/g, parent) : `${parent} ${x.sel}`;
        if (!sel.includes(',') && !sel.includes('::') && x.items.some((d) => d.k === 'decl' && FILLED.test(d.text.replace(/\s+/g, ' ')))) sels.add(sel);
        visit(x.items, sel);
      } else if (x.k === 'at' && x.items) visit(x.items, parent);
    }
  };
  const items = parse(css || '');
  if (items.some((d) => d.k === 'decl' && FILLED.test(d.text.replace(/\s+/g, ' ')))) sels.add('&'); // the section itself is filled
  visit(items, null);
  sels.add('.al-card.al-card--accent'); // the highlighted plan and other accent cards come from the shared atoms
  return [...sels].map((s) => `${s} :is(h1, h2, h3, h4, h5, h6) { background: none; color: #fff; -webkit-text-fill-color: #fff; }`).join('\n');
}
