// A ready-made brief for an AI assistant (or a person) that is going to write one new design. Used by the Contribute page and by
// `npm run new:design -- --brief <id>`. Pure text in, text out.
import { SITE_REPO_RAW } from './brief-const.mjs';

/**
 * family: { id, name, prefix }   id, name: the design's id and name   idea: what the person wants   existing: [{ id, name, blurb }] already in the category
 */
export function contributionBrief({ family, id, name, idea = '', existing = [] }) {
  const list = existing.length ? existing.map((l) => `- ${l.name}: ${l.blurb}`).join('\n') : '- (nothing yet)';
  return `# Add one design to anotherlibrary

anotherlibrary is an open source (MIT) library of responsive website, software and mobile interface designs. You are writing ONE new design for it.

Category: ${family.name} (${family.id})
Id: ${id}
Name: ${name}
What to design: ${idea.trim() || 'Something clearly different from every design listed below: a different structure, not the same layout with other colors or words.'}

## Already in this category (do not repeat any of these)
${list}

## Write one file: src/layouts/contrib/${id}.mjs
First read ${SITE_REPO_RAW}/src/layouts/AUTHORING.md, then look at src/layouts/${family.id}.mjs for the house style. The file exports one layout:

  import { h } from '../../engine/tree.mjs';
  import { T } from '../../engine/copy.mjs';
  export default { id: '${id}', name: '${name}', blurb: '...', tags: ['...', '...'], build: (c) => h('section', {}, ...), css: \`...\` };

Rules a linter enforces:
- The markup is a tree: h('tag.class', { attributes }, ...children). Text comes from T (T.h2(i), T.lead(i), T.p(i), T.cta(i)) so the words can switch to sample text.
- The root is one element with no local classes. Style the root with declarations at the top of css.
- Local classes start with "${family.prefix}-". Shared pieces start with "al-" (al-btn, al-card, al-badge, al-container, al-h2, al-lead...). Never invent al- classes.
- Colors, fonts, radii, shadows and spacing come only from --al-* variables. No hex or named colors, no px radii, no !important.
- Mobile first: no max-width media queries. Widen with @media (min-width: 48em) and up. It must work from 320px wide.
- Real buttons and links, labels on inputs, no href="#". No JavaScript: use native elements (details, radio or checkbox with :has(), popover).
- blurb: one sentence of 40 to 240 characters, no lorem ipsum.

Quality bar: one clear focal point, confident hierarchy, generous spacing, real-looking content, restraint. Think Linear, Stripe, Vercel. Not a generic gradient-and-glow template.

## Then run
  npm run check -- --layouts ${id}
  npm run similar -- --id ${id}
Fix everything they report, and keep the list of closest matches: it goes in the pull request.
`;
}
