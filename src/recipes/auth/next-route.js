// app/api/auth/[action]/route.js: the auth endpoints as Next.js route handlers.
// Users are stored in .data/users.json (fine for local work and a single server).
// On serverless hosts such as Vercel the filesystem is not persistent: swap the store in
// lib/auth-core.mjs for your database (Postgres, Supabase, PlanetScale...) before deploying.
import path from "node:path";
import { NextResponse } from "next/server";
import { createAuth } from "../../../../lib/auth-core.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const auth = createAuth({
  dataDir: path.join(process.cwd(), ".data"),
  secret: process.env.SESSION_SECRET,
  secure: process.env.NODE_ENV === "production",
});

async function run(request, { params }) {
  const { action } = await params;
  const json = /application\/json/i.test(request.headers.get("content-type") || "");
  const body = request.method === "POST" && json ? await request.json().catch(() => null) : null;
  const result = await auth.handle(action, {
    method: request.method,
    body,
    cookie: request.headers.get("cookie"),
    origin: request.headers.get("origin"),
    host: request.headers.get("host"),
    ip: (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "local",
  });
  const response = NextResponse.json(result.json, { status: result.status, headers: { "Cache-Control": "no-store" } });
  if (result.cookie) response.headers.set("Set-Cookie", result.cookie);
  return response;
}

export const GET = run;
export const POST = run;
