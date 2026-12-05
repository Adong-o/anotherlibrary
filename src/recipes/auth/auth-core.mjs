// anotherlibrary auth core: sign up, sign in, sign out, forgot and reset password, "who am I".
// No dependencies, Node 20+. Passwords use scrypt with a per-user salt. Sessions are signed,
// HttpOnly, SameSite=Lax cookies. Storage is a JSON file so the project runs anywhere:
// replace the `store` object with your database before you go to production.
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const scrypt = promisify(crypto.scrypt);
const COOKIE = "al_session";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const RESET_SECONDS = 60 * 60;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMIT = { windowMs: 10 * 60 * 1000, max: 12 };

const clean = (value, max) => String(value ?? "").trim().slice(0, max);
const sha = (text) => crypto.createHash("sha256").update(text).digest("hex");

async function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(password, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$16384$8$1$${salt.toString("base64")}$${key.toString("base64")}`;
}

async function verifyPassword(password, stored) {
  const [alg, N, r, p, salt, hash] = String(stored).split("$");
  if (alg !== "scrypt") return false;
  const key = await scrypt(password, Buffer.from(salt, "base64"), 64, { N: +N, r: +r, p: +p });
  const good = Buffer.from(hash, "base64");
  return key.length === good.length && crypto.timingSafeEqual(key, good);
}

function jsonStore(dir) {
  const file = (name) => path.join(dir, `${name}.json`);
  return {
    read(name) {
      try { return JSON.parse(fs.readFileSync(file(name), "utf8")); } catch { return []; }
    },
    write(name, value) {
      const tmp = `${file(name)}.${process.pid}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(value, null, 2), { mode: 0o600 });
      fs.renameSync(tmp, file(name));
    },
  };
}

function loadSecret(dir) {
  const file = path.join(dir, "secret.key");
  try { return fs.readFileSync(file, "utf8"); } catch { /* first run */ }
  const secret = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(file, secret, { mode: 0o600 });
  return secret;
}

/**
 * createAuth({ dataDir, secret?, secure?, log?, redirects? }) returns { handle }.
 * handle(action, { method, body, cookie, origin, host, ip }) resolves to { status, json, cookie? }
 * where `cookie` is a ready-to-send Set-Cookie header value. Adapters (Node http, Next.js) stay tiny.
 */
export function createAuth({ dataDir, secret, secure = false, log = console.log, redirects = {} }) {
  fs.mkdirSync(dataDir, { recursive: true });
  const key = Buffer.from(secret || loadSecret(dataDir));
  const store = jsonStore(dataDir);
  const hits = new Map();
  let dummy;

  const sign = (payload) => {
    const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
    return `${body}.${crypto.createHmac("sha256", key).update(body).digest("base64url")}`;
  };
  const unsign = (token) => {
    const [body, mac] = String(token).split(".");
    if (!body || !mac) return null;
    const good = crypto.createHmac("sha256", key).update(body).digest("base64url");
    const a = Buffer.from(mac), b = Buffer.from(good);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    try { const data = JSON.parse(Buffer.from(body, "base64url").toString()); return data.exp > Date.now() ? data : null; } catch { return null; }
  };
  const flags = `HttpOnly; SameSite=Lax; Path=/${secure ? "; Secure" : ""}`;
  const sessionCookie = (uid) => `${COOKIE}=${sign({ uid, exp: Date.now() + SESSION_SECONDS * 1000 })}; ${flags}; Max-Age=${SESSION_SECONDS}`;
  const clearCookie = () => `${COOKIE}=; ${flags}; Max-Age=0`;
  const readSession = (header) => {
    const hit = String(header || "").split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`));
    const data = hit && unsign(hit.slice(COOKIE.length + 1));
    return data ? data.uid : null;
  };

  const limited = (ip, action) => {
    const id = `${ip}:${action}`;
    const now = Date.now();
    const list = (hits.get(id) || []).filter((t) => now - t < LIMIT.windowMs);
    list.push(now);
    hits.set(id, list);
    return list.length > LIMIT.max;
  };

  const ok = (json = {}, status = 200, cookie) => ({ status, json: { ok: true, ...json }, cookie });
  const bad = (error, status = 400) => ({ status, json: { ok: false, error } });
  const publicUser = ({ id, name, email, createdAt }) => ({ id, name, email, createdAt });
  const passwordProblem = (password) => (password.length < 8 || password.length > 200 ? "Use a password with at least 8 characters." : null);

  const handlers = {
    async signup(body) {
      const name = clean(body.name, 80), email = clean(body.email, 254).toLowerCase(), password = String(body.password ?? "");
      if (!EMAIL.test(email)) return bad("Enter a valid email address.");
      const problem = passwordProblem(password);
      if (problem) return bad(problem);
      const users = store.read("users");
      if (users.some((u) => u.email === email)) return bad("An account with that email already exists.", 409);
      const user = { id: crypto.randomUUID(), name: name || email.split("@")[0], email, hash: await hashPassword(password), createdAt: new Date().toISOString() };
      users.push(user);
      store.write("users", users);
      return ok({ redirect: redirects.signup || "/" }, 201, sessionCookie(user.id));
    },

    async login(body) {
      const email = clean(body.email, 254).toLowerCase(), password = String(body.password ?? "");
      const user = store.read("users").find((u) => u.email === email);
      dummy ||= await hashPassword("al-dummy"); // equal work for unknown emails, so timing reveals nothing
      const good = await verifyPassword(password, user ? user.hash : dummy);
      if (!user || !good) return bad("Incorrect email or password.", 401);
      return ok({ redirect: redirects.login || "/" }, 200, sessionCookie(user.id));
    },

    async logout() {
      return ok({ redirect: redirects.logout || "/login" }, 200, clearCookie());
    },

    async forgot(body) {
      const email = clean(body.email, 254).toLowerCase();
      const user = store.read("users").find((u) => u.email === email);
      if (user) {
        const token = crypto.randomBytes(32).toString("hex");
        const resets = store.read("resets").filter((r) => r.exp > Date.now());
        resets.push({ uid: user.id, hash: sha(token), exp: Date.now() + RESET_SECONDS * 1000 });
        store.write("resets", resets);
        // Send this link with your email provider. It is printed here so you can try the flow locally.
        log(`[auth] Password reset link for ${email}: /reset-password?token=${token}`);
      }
      return ok({ message: "If that email has an account, a reset link is on its way." });
    },

    async reset(body) {
      const token = String(body.token ?? ""), password = String(body.password ?? "");
      const problem = passwordProblem(password);
      if (problem) return bad(problem);
      const resets = store.read("resets");
      const hit = resets.find((r) => r.hash === sha(token) && r.exp > Date.now());
      const users = store.read("users");
      const user = hit && users.find((u) => u.id === hit.uid);
      if (!user) return bad("This reset link is invalid or has expired.");
      user.hash = await hashPassword(password);
      store.write("users", users);
      store.write("resets", resets.filter((r) => r !== hit));
      return ok({ redirect: redirects.reset || "/login", message: "Password updated. You can sign in now." });
    },

    async me(_body, req) {
      const uid = readSession(req.cookie);
      const user = uid && store.read("users").find((u) => u.id === uid);
      return user ? ok({ user: publicUser(user) }) : bad("Not signed in.", 401);
    },
  };

  async function handle(action, req) {
    if (!Object.hasOwn(handlers, action)) return bad("Not found.", 404);
    if (action === "me") return req.method === "GET" ? handlers.me(null, req) : bad("Use GET.", 405);
    if (req.method !== "POST") return bad("Use POST.", 405);
    if (req.origin) {
      let host = "";
      try { host = new URL(req.origin).host; } catch { /* malformed */ }
      if (host !== req.host) return bad("Cross-site request blocked.", 403);
    }
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) return bad("Send a JSON body.", 415);
    if (action !== "logout" && limited(req.ip || "local", action)) return bad("Too many attempts. Try again in a few minutes.", 429);
    return handlers[action](req.body, req);
  }

  return { handle, readSession };
}
