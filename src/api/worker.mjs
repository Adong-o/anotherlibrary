// Entry for platforms that speak the web fetch standard. tools/build-api.mjs bundles this file into api/handler.js.
//
//   Cloudflare Workers, Deno, Bun:   export default { fetch }          (set API_BASE in the environment to mount it somewhere else)
//   Next.js route handlers, Vercel:  export { GET, POST, HEAD, OPTIONS }
import { createHandler } from './handler.mjs';

const handlers = new Map();
const handlerFor = (base) => {
  if (!handlers.has(base)) handlers.set(base, createHandler({ base }));
  return handlers.get(base);
};
const handle = (request, env) => handlerFor((env && env.API_BASE) || '/api/v1')(request);

export default { fetch: handle };
export const GET = (request) => handle(request);
export const POST = GET;
export const HEAD = GET;
export const OPTIONS = GET;
export { createHandler };
