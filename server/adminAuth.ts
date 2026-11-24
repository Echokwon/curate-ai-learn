/**
 * Admin sign-in for /api/admin/* — password + signed session cookie (no paid services).
 *
 * - ADMIN_PASSWORD (Pages secret) is the only credential. Nothing else is stored.
 * - A successful login sets `kaec_admin=<expiry>.<HMAC>` (HttpOnly, Secure, SameSite=Strict).
 *   The HMAC key is derived from the password, so changing the password signs everyone out.
 * - Failed logins are counted per IP in D1; 5 failures in 15 minutes lock that IP for 15 minutes.
 */

export interface AdminEnv {
  ADMIN_PASSWORD?: string;
  /** Local development only: honoured on localhost/127.0.0.1, ignored everywhere else. */
  ADMIN_DEV_BYPASS?: string;
  KAEC_CONTENT?: D1Like;
}
interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<unknown>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}
interface D1Like {
  prepare(sql: string): D1Statement;
}

export const SESSION_COOKIE = "kaec_admin";
export const SESSION_SECONDS = 60 * 60 * 24;
const MAX_FAILS = 5;
const WINDOW_SECONDS = 15 * 60;
const LOCK_SECONDS = 15 * 60;

const encoder = new TextEncoder();

function toBase64Url(bytes: ArrayBuffer) {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sessionKey(password: string) {
  const material = await crypto.subtle.digest("SHA-256", encoder.encode(`kaec-admin-session:${password}`));
  return crypto.subtle.importKey("raw", material, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
}

async function sign(password: string, expiry: number) {
  const key = await sessionKey(password);
  return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(`admin:${expiry}`)));
}

/** Compares two strings in constant time by hashing both first. */
async function sameSecret(a: string, b: string) {
  const [x, y] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(a)),
    crypto.subtle.digest("SHA-256", encoder.encode(b)),
  ]);
  const xa = new Uint8Array(x);
  const ya = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < xa.length; i += 1) diff |= xa[i] ^ ya[i];
  return diff === 0;
}

function readCookie(request: Request, name: string) {
  const header = request.headers.get("Cookie") ?? "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

function isLocal(request: Request) {
  const host = new URL(request.url).hostname;
  return host === "localhost" || host === "127.0.0.1";
}

export function sessionCookie(value: string, request: Request, maxAge = SESSION_SECONDS) {
  // `Secure` cookies are dropped on plain-http localhost, so it is only left off there.
  const secure = isLocal(request) && new URL(request.url).protocol === "http:" ? "" : "; Secure";
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export async function createSession(password: string) {
  const expiry = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expiry}.${await sign(password, expiry)}`;
}

export type AdminCheck = { ok: true } | { ok: false; status: number; message: string };

export async function checkAdmin(request: Request, env: AdminEnv): Promise<AdminCheck> {
  if (env.ADMIN_DEV_BYPASS === "1" && isLocal(request)) return { ok: true };
  if (!env.ADMIN_PASSWORD) {
    return { ok: false, status: 503, message: "관리자 비밀번호가 아직 설정되지 않았습니다." };
  }
  const cookie = readCookie(request, SESSION_COOKIE);
  if (!cookie) return { ok: false, status: 401, message: "관리자 로그인이 필요합니다." };
  const [expiryText, signature] = cookie.split(".");
  const expiry = Number(expiryText);
  if (!expiry || !signature || expiry < Math.floor(Date.now() / 1000)) {
    return { ok: false, status: 401, message: "로그인 시간이 지났습니다. 다시 로그인해 주세요." };
  }
  const expected = await sign(env.ADMIN_PASSWORD, expiry);
  if (!(await sameSecret(signature, expected))) {
    return { ok: false, status: 401, message: "관리자 로그인이 필요합니다." };
  }
  return { ok: true };
}

/* ───────── 로그인 시도 제한 ───────── */

async function ensureAttemptsTable(db: D1Like) {
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS admin_login_attempts (ip TEXT PRIMARY KEY, fails INTEGER NOT NULL, window_start INTEGER NOT NULL, locked_until INTEGER NOT NULL DEFAULT 0)",
    )
    .run();
}

export async function lockedFor(db: D1Like | undefined, ip: string) {
  if (!db) return 0;
  await ensureAttemptsTable(db);
  const row = await db
    .prepare("SELECT locked_until FROM admin_login_attempts WHERE ip = ?1")
    .bind(ip)
    .first<{ locked_until: number }>();
  const now = Math.floor(Date.now() / 1000);
  return row && row.locked_until > now ? row.locked_until - now : 0;
}

export async function recordFailure(db: D1Like | undefined, ip: string) {
  if (!db) return;
  const now = Math.floor(Date.now() / 1000);
  const row = await db
    .prepare("SELECT fails, window_start FROM admin_login_attempts WHERE ip = ?1")
    .bind(ip)
    .first<{ fails: number; window_start: number }>();
  const inWindow = row && now - row.window_start < WINDOW_SECONDS;
  const fails = inWindow ? row!.fails + 1 : 1;
  const windowStart = inWindow ? row!.window_start : now;
  const lockedUntil = fails >= MAX_FAILS ? now + LOCK_SECONDS : 0;
  await db
    .prepare(
      "INSERT INTO admin_login_attempts (ip, fails, window_start, locked_until) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(ip) DO UPDATE SET fails = ?2, window_start = ?3, locked_until = ?4",
    )
    .bind(ip, fails, windowStart, lockedUntil)
    .run();
}

export async function clearFailures(db: D1Like | undefined, ip: string) {
  if (!db) return;
  await db.prepare("DELETE FROM admin_login_attempts WHERE ip = ?1").bind(ip).run();
}

export async function passwordMatches(input: string, env: AdminEnv) {
  return !!env.ADMIN_PASSWORD && (await sameSecret(input, env.ADMIN_PASSWORD));
}
