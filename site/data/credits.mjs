// Content of the Credits and declaration page. Edit this file to change what the page says (it is plain data).
import { FONT_FAMILIES } from '../../src/engine/index.mjs';

export const AUTHOR = {
  name: 'Adongo',
  role: 'Designer and developer. Directs, publishes and maintains anotherlibrary.',
};

// Each item: h = heading, p = text. Keep them short and true.
export const DECLARATION = [
  { h: 'Original work', p: 'Every design in this library was written for this project. Patterns that are common across the web (a pricing table, a sidebar dashboard, a sign-in card) are re-implemented from scratch with the project\'s own tokens, spacing and markup. No code, copy or layout was copied from a brand, a paid UI kit or another library. The only parts that are not original are the icon artwork (Lucide), the fonts and the photographs, each credited on this page.' },
  { h: 'No brands', p: 'Names, logos and products that appear in previews (Lumen, Northwind and so on) are invented placeholders. Sign-in and social buttons say "SSO", "Passkey" or "Magic link", never a company name. Nothing here is affiliated with, or endorsed by, any company.' },
  { h: 'How the designs are made', p: 'Each layout is described once, as a tree of elements plus CSS, and an engine writes it out for every language. That is why the markup is identical in HTML, React, Next.js, Svelte, PHP, Rust and Web Components. The number of designs is layouts times styles times two modes; colorways, fonts and animation are extra options and are not counted.' },
  { h: 'Photographs', p: 'Designs with pictures use real photographs from Unsplash, hotlinked from its servers and never copied into this project. Each photo shows its credit ("Photo: name / Unsplash"), which you can hide, change or replace in the editor, and every exported project includes a CREDITS.md listing each photographer and photo page. Portraits in avatars are photographs of real people who published them on Unsplash; they stand in for a person and are not meant to represent them. Replace them with your own images before you launch.' },
  { h: 'Placeholder content', p: 'Text is lorem ipsum or invented sample text. People, companies, prices, reviews and numbers in previews are fictional and meant to be replaced with your own.' },
  { h: 'Made with AI assistance', p: 'anotherlibrary is directed and published by Adongo and was written with the help of Claude, an AI model by Anthropic. The output was built, tested in real browsers and checked for responsiveness, contrast and accessibility, but no software is perfect. If you find a problem, please report it.' },
  { h: 'License', p: 'MIT: use it, change it, sell what you build with it. Keep the license text with code you copy in bulk. Fonts keep their own open licenses and icons are ISC, both listed below.' },
  { h: 'Your data', p: 'The website uses no cookies, analytics or accounts. The generator and every preview run in your browser; nothing you build is uploaded. Your language choice is remembered in your browser\'s local storage.' },
];

export const FONTS = { license: 'SIL Open Font License 1.1', via: 'Fontsource', families: FONT_FAMILIES };

export const TOOLS = [
  { name: 'Lucide', what: 'The icon library and the icons inlined as SVG into every design (some derived from Feather, MIT)', license: 'ISC', href: 'https://lucide.dev' },
  { name: 'Unsplash', what: 'Photographs in previews and exported sites, hotlinked with credit', license: 'Unsplash License', href: 'https://unsplash.com/license' },
  { name: 'Fontsource', what: 'The open fonts, packaged for self hosting', license: 'MIT (fonts: OFL 1.1)', href: 'https://fontsource.org' },
  { name: 'esbuild', what: 'Bundles the website into one file that works from a folder', license: 'MIT', href: 'https://esbuild.github.io' },
  { name: 'Puppeteer', what: 'Development only: screenshots and layout checks at 320 to 1280 pixels', license: 'Apache-2.0', href: 'https://pptr.dev' },
  { name: 'React and Svelte', what: 'Development only: used to compile-test the exported projects', license: 'MIT', href: 'https://svelte.dev' },
];

export const STANDARDS = [
  { name: 'WCAG 2.2', what: 'Contrast, target size, focus visibility and reduced motion', href: 'https://www.w3.org/TR/WCAG22/' },
  { name: 'WAI-ARIA Authoring Practices', what: 'Patterns for disclosure, dialog, tabs and menus', href: 'https://www.w3.org/WAI/ARIA/apg/' },
  { name: 'MDN Web Docs', what: 'Reference for nesting, container queries, Popover API and color-mix()', href: 'https://developer.mozilla.org' },
];
