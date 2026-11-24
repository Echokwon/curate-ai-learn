/**
 * 교육 문의 게시판 helpers: schema, password hashing, spam limits, Turnstile check.
 */

export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ meta?: { changes?: number } }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
}
export interface D1Like {
  prepare(sql: string): D1Statement;
}
export interface InquiryEnv {
  KAEC_CONTENT?: D1Like;
  /** Cloudflare Turnstile secret key. When unset, only the rate limits apply. */
  TURNSTILE_SECRET_KEY?: string;
  /** Cloudflare Turnstile site key (public), handed to the form via /api/inquiries/config. */
  TURNSTILE_SITE_KEY?: string;
}

export interface InquiryRow {
  id: string;
  title: string;
  content: string;
  author_name: string;
  password_hash: string;
  password_salt: string;
  is_secret: number;
  is_hidden: number;
  answer: string | null;
  answered_at: string | null;
  view_count: number;
  created_at: string;
  updated_at: string;
}

export const LIMITS = {
  title: 100,
  content: 3000,
  name: 20,
  passwordMin: 4,
  passwordMax: 50,
  links: 2,
};

const encoder = new TextEncoder();

export async function ensureTables(db: D1Like) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS inquiry_posts (id TEXT PRIMARY KEY, title TEXT NOT NULL, content TEXT NOT NULL, author_name TEXT NOT NULL, password_hash TEXT NOT NULL, password_salt TEXT NOT NULL, is_secret INTEGER NOT NULL DEFAULT 1, is_hidden INTEGER NOT NULL DEFAULT 0, answer TEXT, answered_at TEXT, view_count INTEGER NOT NULL DEFAULT 0, ip_hash TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
    )
    .run();
  await db
    .prepare("CREATE TABLE IF NOT EXISTS inquiry_limits (bucket TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL)")
    .run();
}

const hex = (bytes: ArrayBuffer) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");

export async function hashPassword(password: string, saltHex?: string) {
  const salt = saltHex ?? hex(crypto.getRandomValues(new Uint8Array(16)).buffer);
  const key = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 100_000 },
    key,
    256,
  );
  return { hash: hex(bits), salt };
}

export async function passwordOk(password: string, row: Pick<InquiryRow, "password_hash" | "password_salt">) {
  const { hash } = await hashPassword(password, row.password_salt);
  if (hash.length !== row.password_hash.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i += 1) diff |= hash.charCodeAt(i) ^ row.password_hash.charCodeAt(i);
  return diff === 0;
}

export async function ipHash(request: Request) {
  const ip = request.headers.get("CF-Connecting-IP") ?? "local";
  return hex(await crypto.subtle.digest("SHA-256", encoder.encode(`kaec-inquiry:${ip}`))).slice(0, 32);
}

/** Adds one to a counter; returns false once `max` is reached within `seconds`. */
export async function takeToken(db: D1Like, bucket: string, max: number, seconds: number) {
  const now = Math.floor(Date.now() / 1000);
  await db.prepare("DELETE FROM inquiry_limits WHERE expires_at <= ?1").bind(now).run();
  const row = await db
    .prepare(
      "INSERT INTO inquiry_limits (bucket, count, expires_at) VALUES (?1, 1, ?2) ON CONFLICT(bucket) DO UPDATE SET count = count + 1 WHERE count < ?3 RETURNING count",
    )
    .bind(bucket, now + seconds, max)
    .first<{ count: number }>();
  return !!row;
}

export async function isLimited(db: D1Like, bucket: string, max: number) {
  const now = Math.floor(Date.now() / 1000);
  const row = await db
    .prepare("SELECT count FROM inquiry_limits WHERE bucket = ?1 AND expires_at > ?2")
    .bind(bucket, now)
    .first<{ count: number }>();
  return !!row && row.count >= max;
}

export async function turnstileOk(env: InquiryEnv, token: unknown, request: Request) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (typeof token !== "string" || !token) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET_KEY);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  try {
    const result = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const body = (await result.json()) as { success?: boolean };
    return body.success === true;
  } catch {
    return false;
  }
}

export const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\r\n/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max) : "";

export const linkCount = (text: string) => (text.match(/https?:\/\/|www\./gi) ?? []).length;

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

/** Fields anyone may see for a readable post. Never includes password data or ip_hash. */
export const publicPost = (row: InquiryRow) => ({
  id: row.id,
  title: row.title,
  content: row.content,
  author_name: row.author_name,
  is_secret: !!row.is_secret,
  answer: row.answer,
  answered_at: row.answered_at,
  view_count: row.view_count,
  created_at: row.created_at,
  updated_at: row.updated_at,
});
