// Cloudflare Pages Function: the live HTTP API at /api/v1/ (search, code for any language, prompts, site zips).
// Pages runs it automatically because it sits in /functions. The static files under /api/v1/ (layouts.json, prompts/*.md ...) are served as plain files.
// api/handler.js is the API as one file; `npm run build:api` (part of `npm run build:site`) rewrites it.
import handler from '../../../api/handler.js';

export const onRequest = (context) => {
  const { pathname } = new URL(context.request.url);
  if (/\.(json|md)$/.test(pathname) && context.env.ASSETS) return context.env.ASSETS.fetch(context.request);
  return handler.fetch(context.request, context.env);
};
