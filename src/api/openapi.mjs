// The OpenAPI 3.1 document, generated from the route table (src/api/routes.mjs) so it always matches what the handler does.
import { ROUTES } from './routes.mjs';
import { VERSION, LIMITS } from './core.mjs';
import { SITE } from '../../site/config.mjs';

const MEDIA = { json: 'application/json', markdown: 'text/markdown', text: 'text/plain', html: 'text/html', zip: 'application/zip' };
const str = { type: 'string' };
const strs = { type: 'array', items: str };
const ref = (n) => ({ $ref: `#/components/schemas/${n}` });

const SCHEMAS = {
  Error: {
    type: 'object', required: ['error'],
    properties: { error: { type: 'object', required: ['code', 'message'], properties: { code: str, message: str, valid: strs, files: strs }, additionalProperties: true } },
  },
  LayoutSummary: {
    type: 'object', required: ['id', 'name', 'family', 'category', 'group', 'blurb', 'tags', 'animated', 'phone'],
    properties: { id: str, name: str, family: { ...str, description: 'Category id.' }, category: { ...str, description: 'Category name.' }, group: str, blurb: str, tags: strs, animated: { type: 'boolean' }, phone: { type: 'boolean', description: 'A mobile app screen.' } },
  },
  LayoutPage: {
    type: 'object', required: ['total', 'count', 'limit', 'next', 'items'],
    properties: { total: { type: 'integer' }, count: { type: 'integer' }, limit: { type: 'integer' }, cursor: str, next: { type: ['string', 'null'], description: 'Pass as cursor to get the next page. null on the last page.' }, items: { type: 'array', items: ref('LayoutSummary') } },
  },
  Layout: {
    allOf: [ref('LayoutSummary'), {
      type: 'object',
      properties: { styles: strs, modes: strs, designs: { type: 'integer', description: 'Styles x modes.' }, targets: strs, nativeTargets: { type: 'array', items: { type: 'object' } }, related: strs, links: { type: 'object', additionalProperties: str, description: 'Relative to the API base URL.' } },
    }],
  },
  File: { type: 'object', required: ['name', 'lang', 'code'], properties: { name: str, lang: str, code: str, note: str } },
  Code: {
    type: 'object',
    properties: { layout: str, target: str, style: str, mode: str, colorway: str, motion: { type: 'boolean' }, copy: str, files: { type: 'array', items: ref('File') } },
  },
  SiteSpec: {
    type: 'object', required: ['sections'],
    properties: {
      name: { ...str, maxLength: LIMITS.name }, kind: { type: 'string', enum: ['web', 'app'] }, target: { type: 'string', enum: ['html', 'react', 'nextjs', 'svelte', 'php', 'rust', 'wc'] },
      style: str, mode: { type: 'string', enum: ['light', 'dark', 'both'] }, colorway: str, motion: { type: 'boolean' }, copy: { type: 'string', enum: ['lorem', 'sample'] }, auth: { type: 'boolean' },
      industry: str, description: str,
      overrides: { type: 'object', properties: { colors: { type: 'object', additionalProperties: str }, fonts: { type: 'object', additionalProperties: str }, radiusScale: { type: 'number', minimum: 0, maximum: 3 } } },
      sections: { type: 'array', minItems: 1, maxItems: LIMITS.sections, items: { type: 'object', required: ['layout'], properties: { layout: str, style: str } } },
    },
  },
};

const tagOf = (r) => (r.path.startsWith('/layouts') ? 'designs' : r.path.startsWith('/sites') || r.path === '/random' ? 'sites' : 'reference');
const errors = { 400: 'The request was understood but a value is not valid. The body has an error code.', 404: 'Unknown design, category or preset.', 405: 'The method is not allowed on this path.', 413: 'The body is too large.', 415: 'Send JSON.', 501: 'This target is not available yet.' };

export function openapi({ server = '/api/v1', routes = ROUTES } = {}) {
  const paths = {};
  for (const r of routes) {
    const media = MEDIA[r.returns.type] || 'application/json';
    const ok = { description: 'OK', content: { [media]: r.returns.schema ? { schema: ref(r.returns.schema) } : { schema: r.returns.type === 'json' ? {} : str } } };
    const op = {
      operationId: r.id, summary: r.summary, tags: [tagOf(r)],
      parameters: r.params.map((p) => ({ name: p.name, in: p.in, required: !!p.required, description: p.description, schema: p.schema })),
      responses: { 200: ok },
    };
    if (r.description) op.description = r.description;
    if (r.method === 'GET') op.responses[304] = { description: 'Not modified (send If-None-Match with the ETag).' };
    if (r.body) op.requestBody = { required: true, description: r.body.description, content: { 'application/json': { schema: ref('SiteSpec'), example: r.body.example } } };
    for (const [code, description] of Object.entries(errors)) {
      if (code === '415' && !r.body) continue;
      if (code === '413' && !r.body) continue;
      if (['501'].includes(code) && !['code', 'prompt', 'site', 'sitePrompt', 'sitePreview', 'random'].includes(r.id)) continue;
      if (code === '404' && !r.path.includes('{') && !['layouts', 'families', 'random'].includes(r.id)) continue;
      op.responses[code] = { description, content: { 'application/json': { schema: ref('Error') } } };
    }
    (paths[r.path] ||= {})[r.method.toLowerCase()] = op;
  }
  return {
    openapi: '3.1.0',
    info: {
      title: 'anotherlibrary API', version: VERSION,
      description: 'List designs, get code in every language, get the AI prompt that rebuilds a design, render previews and generate whole sites. Read only, no keys, CORS open. The slop style is never served.',
      license: { name: 'MIT', url: 'https://opensource.org/license/mit' }, contact: { name: SITE.name, url: SITE.repo },
    },
    servers: [{ url: server }],
    tags: [{ name: 'designs', description: 'Browse designs and get their code, prompt and preview.' }, { name: 'sites', description: 'Generate whole sites.' }, { name: 'reference', description: 'Styles, colorways, targets and categories.' }],
    paths,
    components: { schemas: SCHEMAS },
  };
}
