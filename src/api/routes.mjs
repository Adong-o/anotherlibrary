// The route table. One list drives the HTTP handler, the OpenAPI document, llms.txt and the docs, so they never drift apart.
//
// A route: { id, method, path, summary, description?, params, body?, returns, cache?, run(ctx) }
//   path      '/layouts/{id}/code' (relative to the API base, /api/v1)
//   params    [{ name, in: 'query' | 'path', description, schema, required? }]
//   returns   { type: 'json' | 'markdown' | 'text' | 'html' | 'zip', schema?: name of a component schema }
//   run(ctx)  ctx = { params, query, body, method, url }  ->  { json } | { text, type? } | { html } | { bytes, type, filename }
//             throw ApiError for expected failures.
import * as core from './core.mjs';

const query = (name, description, schema = { type: 'string' }) => ({ name, in: 'query', description, schema });
const id = { name: 'id', in: 'path', required: true, description: 'A design id from GET /layouts, for example hero-centered.', schema: { type: 'string' } };
const LOOK = [
  query('style', 'A style id from GET /styles. Default: the first style (plain).'),
  query('mode', 'light (default) or dark.', { type: 'string', enum: ['light', 'dark'], default: 'light' }),
  query('colorway', 'A colorway id from GET /colorways. Replaces the accent colors of the style in both modes.'),
  query('accent', 'A hex accent color without the # (for example 0f766e). Text on it is picked for contrast.'),
  query('radius', 'Corner radius scale from 0 to 3. 1 is the style default.', { type: 'number', minimum: 0, maximum: 3 }),
  query('motion', 'Set to 1 for the animated copy. The static copy is the default.', { type: 'boolean' }),
  query('copy', 'lorem (default) or sample text.', { type: 'string', enum: ['lorem', 'sample'] }),
  query('brand', 'The brand name used in the text of the design.'),
];
const TARGET = query('target', 'html (default), react, nextjs, svelte, php, rust or wc. Mobile targets (reactnative, flutter) answer 501 until they are released.', { type: 'string', enum: ['html', 'react', 'nextjs', 'svelte', 'php', 'rust', 'wc'], default: 'html' });
const LEVEL = (dflt) => query('level', 'exact: every value, so an AI can rebuild the design faithfully. short: the brief only.', { type: 'string', enum: ['exact', 'short'], default: dflt });
const PRETTY = query('pretty', 'Set to 1 to indent the JSON.', { type: 'boolean' });

export const SPEC_EXAMPLE = {
  name: 'Lumen', target: 'react', style: 'plain', mode: 'both',
  sections: [{ layout: 'nav-simple' }, { layout: 'hero-centered' }, { layout: 'footer-minimal' }],
};
const SPEC_BODY = { description: 'The site spec: name, kind, target, style, mode (light, dark or both), sections [{ layout }], overrides, colorway, motion, copy, auth.', example: SPEC_EXAMPLE };

const list = (fn) => ({ json: fn() });

export const ROUTES = [
  {
    id: 'index', method: 'GET', path: '/', summary: 'API index: counts, version and every endpoint', params: [PRETTY], returns: { type: 'json' },
    run: () => ({ json: { ...core.info(), endpoints: ROUTES.map((r) => ({ method: r.method, path: r.path, summary: r.summary })) } }),
  },
  {
    id: 'layouts', method: 'GET', path: '/layouts', summary: 'A page of designs', returns: { type: 'json', schema: 'LayoutPage' },
    description: 'Every design is a layout that can be rendered in every style and mode. Filter by category, search by words, and page with limit and cursor.',
    params: [
      query('family', 'A category id from GET /families, for example hero or pricing.'),
      query('group', 'A group id from GET /groups: marketing, components, auth, mobile, business ...'),
      query('q', 'Words to search for. Every word must match the id, name, tags, category or description.'),
      query('tag', 'One exact tag, for example split or photo.'),
      query('animated', 'true: only designs with an animated copy. false: only static ones.', { type: 'boolean' }),
      query('phone', 'true: only mobile app screens. false: only website designs.', { type: 'boolean' }),
      query('limit', 'Page size, 1 to 200 (default 50).', { type: 'integer', minimum: 1, maximum: 200, default: 50 }),
      query('cursor', 'The `next` value of the previous page.'),
      PRETTY,
    ],
    run: ({ query: q }) => ({ json: core.layouts(q) }),
  },
  {
    id: 'layout', method: 'GET', path: '/layouts/{id}', summary: 'One design with its styles, modes, targets and links', returns: { type: 'json', schema: 'Layout' },
    params: [id, PRETTY], run: ({ params, query: q }) => ({ json: core.layout(params.id, q) }),
  },
  {
    id: 'code', method: 'GET', path: '/layouts/{id}/code', summary: 'Source code for one design in one language', returns: { type: 'json', schema: 'Code' },
    description: 'Returns { files: [{ name, lang, code }] }. Add file=Hero.jsx to get a single file as plain text.',
    params: [id, TARGET, ...LOOK, query('file', 'A file name from the result. Returns just that file as text/plain.'), PRETTY],
    run: ({ params, query: q }) => {
      const r = core.code(params.id, q);
      if (!q.file) return { json: r };
      const f = core.pickFile(r.files, q.file);
      return { text: f.code, type: 'text/plain', filename: f.name.split('/').pop() };
    },
  },
  {
    id: 'prompt', method: 'GET', path: '/layouts/{id}/prompt', summary: 'The AI prompt that rebuilds this design', returns: { type: 'markdown' },
    description: 'Paste the prompt into any AI coding assistant to rebuild the design. exact lists every value; short is the brief.',
    params: [id, LEVEL('exact'), TARGET, ...LOOK], run: ({ params, query: q }) => ({ text: core.prompt(params.id, q), type: 'text/markdown' }),
  },
  {
    id: 'preview', method: 'GET', path: '/layouts/{id}/preview', summary: 'A full HTML page of the design, for an iframe', returns: { type: 'html' },
    params: [id, ...LOOK, query('script', 'Set to 1 to include the resize reporter script used by the website previews.', { type: 'boolean' })],
    run: ({ params, query: q }) => ({ html: core.preview(params.id, q) }),
  },
  { id: 'families', method: 'GET', path: '/families', summary: 'Categories', returns: { type: 'json' }, params: [query('group', 'Only this group.'), query('all', 'Set to 1 to include categories that have no designs yet.', { type: 'boolean' }), PRETTY], run: ({ query: q }) => list(() => core.families(q)) },
  { id: 'groups', method: 'GET', path: '/groups', summary: 'Category groups', returns: { type: 'json' }, params: [PRETTY], run: () => list(core.groups) },
  { id: 'styles', method: 'GET', path: '/styles', summary: 'Styles with fonts and palettes', returns: { type: 'json' }, params: [PRETTY], run: () => list(core.styles) },
  { id: 'colorways', method: 'GET', path: '/colorways', summary: 'Curated colorways', returns: { type: 'json' }, params: [PRETTY], run: () => list(core.colorways) },
  { id: 'targets', method: 'GET', path: '/targets', summary: 'Languages and frameworks', returns: { type: 'json' }, params: [PRETTY], run: () => list(core.targets) },
  { id: 'presets', method: 'GET', path: '/presets', summary: 'Site presets: the sections of a typical site per industry', returns: { type: 'json' }, params: [PRETTY], run: () => list(core.presets) },
  {
    id: 'random', method: 'GET', path: '/random', summary: 'A random site spec (never the slop style)', returns: { type: 'json', schema: 'SiteSpec' }, cache: 'none',
    description: 'The result can be sent straight to POST /sites. The same seed always returns the same site.',
    params: [query('kind', 'web (default) or app.', { type: 'string', enum: ['web', 'app'] }), query('preset', 'A preset id from GET /presets.'), query('seed', 'Any text. The same seed gives the same site.'), PRETTY],
    run: ({ query: q }) => ({ json: core.random(q), cache: q.seed ? undefined : 'none' }),
  },
  {
    id: 'site', method: 'POST', path: '/sites', summary: 'Generate a whole site as a zip', returns: { type: 'zip' }, body: SPEC_BODY, cache: 'none',
    description: 'Returns a zip with the project for the chosen target: source, README, LICENSE, CREDITS and the AI prompts (PROMPT.md and PROMPT.exact.md). format=json returns the files as JSON instead.',
    params: [query('format', 'zip (default) or json.', { type: 'string', enum: ['zip', 'json'] })],
    run: async ({ body, query: q }) => {
      if (q.format === 'json') return { json: await core.site(body) };
      const z = await core.siteZip(body);
      return { bytes: z.bytes, type: 'application/zip', filename: z.filename };
    },
  },
  {
    id: 'sitePrompt', method: 'POST', path: '/sites/prompt', summary: 'The AI prompt for a whole site', returns: { type: 'markdown' }, body: SPEC_BODY, cache: 'none',
    params: [LEVEL('short')], run: async ({ body, query: q }) => ({ text: await core.sitePrompt(body, q), type: 'text/markdown' }),
  },
  {
    id: 'sitePreview', method: 'POST', path: '/sites/preview', summary: 'One HTML page with every section, for an iframe', returns: { type: 'html' }, body: SPEC_BODY, cache: 'none',
    params: [], run: async ({ body }) => ({ html: await core.sitePreview(body) }),
  },
];
