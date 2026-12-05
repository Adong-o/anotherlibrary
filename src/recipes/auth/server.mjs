// Tiny static + auth server with zero dependencies (Node 20+).
//   node server/server.mjs
// Serves the project folder (or STATIC_DIR) and the /api/auth/* endpoints on http://localhost:3001.
// Environment: PORT, STATIC_DIR (relative to this folder), SPA=1 (send index.html for unknown paths),
// SESSION_SECRET (otherwise one is generated in server/data/secret.key), NODE_ENV=production.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createAuth } from "./auth-core.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3001);
const ROOT = path.resolve(here, process.env.STATIC_DIR || "..");
const SPA = process.env.SPA === "1";
const PROD = process.env.NODE_ENV === "production";
const auth = createAuth({ dataDir: path.join(here, "data"), secret: process.env.SESSION_SECRET, secure: PROD });

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml",
  ".webmanifest": "application/manifest+json", ".wasm": "application/wasm", ".map": "application/json",
};
const HIDDEN = /(^|\/)(\.|server\/|node_modules\/|data\/|package(-lock)?\.json$)/;

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "same-origin", ...headers });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 16 * 1024) { resolve(null); req.destroy(); } else chunks.push(chunk);
    });
    req.on("end", () => {
      if (!/application\/json/i.test(req.headers["content-type"] || "")) return resolve(null);
      try { resolve(JSON.parse(Buffer.concat(chunks).toString() || "{}")); } catch { resolve(null); }
    });
    req.on("error", () => resolve(null));
  });
}

async function api(req, res, action) {
  const result = await auth.handle(action, {
    method: req.method,
    body: req.method === "POST" ? await readBody(req) : null,
    cookie: req.headers.cookie,
    origin: req.headers.origin,
    host: req.headers.host,
    ip: req.socket.remoteAddress,
  });
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (result.cookie) headers["Set-Cookie"] = result.cookie;
  send(res, result.status, JSON.stringify(result.json), headers);
}

function resolveFile(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "");
  const file = path.join(ROOT, clean);
  if (!file.startsWith(ROOT) || HIDDEN.test(clean.replace(/\\/g, "/"))) return null;
  const tries = [file, path.join(file, "index.html"), `${file}.html`];
  return tries.find((f) => fs.existsSync(f) && fs.statSync(f).isFile()) || null;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const match = /^\/api\/auth\/([a-z]+)\/?$/.exec(url.pathname);
    if (match) return await api(req, res, match[1]);
    if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "Method not allowed");
    let file = resolveFile(url.pathname);
    if (!file && SPA && !path.extname(url.pathname)) file = resolveFile("/index.html");
    if (!file) {
      const notFound = resolveFile("/404.html");
      return notFound ? send(res, 404, fs.readFileSync(notFound), { "Content-Type": TYPES[".html"] }) : send(res, 404, "Not found", { "Content-Type": "text/plain" });
    }
    const type = TYPES[path.extname(file).toLowerCase()];
    if (!type) return send(res, 404, "Not found", { "Content-Type": "text/plain" });
    send(res, 200, req.method === "HEAD" ? undefined : fs.readFileSync(file), { "Content-Type": type, "Cache-Control": PROD ? "public, max-age=300" : "no-cache" });
  } catch (error) {
    console.error(error);
    send(res, 500, "Server error", { "Content-Type": "text/plain" });
  }
});

server.listen(PORT, () => console.log(`Serving ${ROOT} on http://localhost:${PORT}`));
