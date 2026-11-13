// Private service: no workers.dev URL, preview URL, or public route.
// Pages is the only public entry point; inquiry contents never have a GET API.
export const RECIPIENTS = Object.freeze(["jjk2469@naver.com", "kmg98a@gmail.com"]);
export const FROM = Object.freeze({ email: "inquiries@kaec.kr", name: "바른질문연구소" });
const ORIGINS = new Set(["https://kaec.kr", "https://www.kaec.kr"]);
const TOPICS = Object.freeze({ civic: "시민·민주 교육", ai: "AI 시대의 판단력", public: "지역·공공 질문 설계", org: "조직의 질문 습관", content: "강의·콘텐츠 설계", other: "기타 문의" });
const MAX_BYTES = 16 * 1024;
const MAX_ATTEMPTS = 5;
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const FIVE_MINUTES = 5 * 60 * 1000;
const CONSENT_VERSION = "rqi-inquiry-2026-11-13";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers } });
}

async function digest(value) {
  return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)))].map(x => x.toString(16).padStart(2, "0")).join("");
}

export function validateInquiry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  if (input.consent !== true || typeof input.website !== "string" || input.website !== "") return null;
  if (typeof input.id !== "string" || !UUID.test(input.id)) return null;
  for (const key of ["name", "org", "email", "topic", "message"]) if (typeof input[key] !== "string") return null;
  const data = {
    id: input.id.toLowerCase(),
    name: input.name.trim(),
    org: input.org.trim(),
    email: input.email.trim(),
    topic: input.topic,
    message: input.message.trim().replace(/\r\n?/g, "\n"),
  };
  if (data.name.length < 2 || data.name.length > 80 || data.org.length < 2 || data.org.length > 120) return null;
  if (data.email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)) return null;
  if (!Object.hasOwn(TOPICS, data.topic) || data.message.length < 10 || data.message.length > 2000) return null;
  // Prevent header/control injection while allowing ordinary newlines in the message.
  if (/[\u0000-\u001f\u007f]/.test(data.name + data.org + data.email) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(data.message)) return null;
  return data;
}

async function boundedJSON(request) {
  if (Number(request.headers.get("Content-Length")) > MAX_BYTES) return { error: 413 };
  const reader = request.body?.getReader();
  if (!reader) return { error: 400 };
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) { await reader.cancel(); return { error: 413 }; }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  try { return { input: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) }; }
  catch { return { error: 400 }; }
}

function database(env) {
  // D1 sessions preserve read-after-write consistency when read replication is enabled.
  return typeof env.KAEC_CONTENT.withSession === "function" ? env.KAEC_CONTENT.withSession("first-primary") : env.KAEC_CONTENT;
}

async function reserveQuota(db, ip, now) {
  const day = Math.floor(now / 86400000);
  const saltKey = `salt:${day}`;
  const expiry = (day + 2) * 86400000;
  await db.prepare("INSERT OR IGNORE INTO rqi_rate_limits (bucket_key, count, salt, expires_at) VALUES (?, 0, ?, ?)")
    .bind(saltKey, crypto.randomUUID(), expiry).run();
  const salt = await db.prepare("SELECT salt FROM rqi_rate_limits WHERE bucket_key = ?").bind(saltKey).first();
  const ipKey = `ip:${Math.floor(now / 3600000)}:${await digest(`${salt.salt}\0${ip}`)}`;
  // Each capped UPSERT is atomic. A global-limit rejection may consume an IP slot,
  // but can never let a concurrent request exceed either cap.
  const perIP = await db.prepare("INSERT INTO rqi_rate_limits (bucket_key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1 WHERE count < 5 RETURNING count")
    .bind(ipKey, expiry).first();
  if (!perIP) return false;
  const global = await db.prepare("INSERT INTO rqi_rate_limits (bucket_key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1 WHERE count < 100 RETURNING count")
    .bind(`global:${day}`, expiry).first();
  return Boolean(global);
}

function errorCode(error) {
  // Retain operational categories only; provider messages may contain addresses.
  return typeof error?.code === "string" && /^[A-Z0-9_]{1,80}$/.test(error.code) ? error.code : "SEND_FAILED";
}

export async function deliverPending(env, now = Date.now(), limit = 10) {
  if (env.SUBMISSIONS_ENABLED !== "true" || !env.KAEC_CONTENT || !env.NOTIFY) return;
  const db = database(env);
  // Recover only expired leases; an active request and cron cannot send the same row.
  await db.prepare("UPDATE rqi_outbox SET state = CASE WHEN attempts >= ? THEN 'failed' ELSE 'pending' END, lease_token = NULL, lease_until = NULL WHERE state = 'sending' AND lease_until <= ?")
    .bind(MAX_ATTEMPTS, now).run();
  const { results } = await db.prepare("SELECT inquiry_id, recipient FROM rqi_outbox WHERE state = 'pending' AND next_attempt_at <= ? AND attempts < ? ORDER BY next_attempt_at LIMIT ?")
    .bind(now, MAX_ATTEMPTS, Math.min(limit, 20)).all();
  for (const candidate of results) {
    if (!RECIPIENTS.includes(candidate.recipient)) continue;
    const lease = crypto.randomUUID();
    const row = await db.prepare("UPDATE rqi_outbox SET state = 'sending', attempts = attempts + 1, lease_token = ?, lease_until = ? WHERE inquiry_id = ? AND recipient = ? AND state = 'pending' AND attempts < ? AND next_attempt_at <= ? RETURNING attempts")
      .bind(lease, now + 2 * FIVE_MINUTES, candidate.inquiry_id, candidate.recipient, MAX_ATTEMPTS, now).first();
    if (!row) continue;
    const inquiry = await db.prepare("SELECT * FROM rqi_inquiries WHERE id = ? AND expires_at > ?").bind(candidate.inquiry_id, now).first();
    if (!inquiry) {
      await db.prepare("UPDATE rqi_outbox SET state = 'failed', last_error = 'INQUIRY_EXPIRED', lease_token = NULL, lease_until = NULL WHERE inquiry_id = ? AND recipient = ? AND lease_token = ?")
        .bind(candidate.inquiry_id, candidate.recipient, lease).run();
      continue;
    }
    let result;
    try {
      result = await env.NOTIFY.send({
        to: candidate.recipient,
        from: FROM,
        replyTo: inquiry.email,
        subject: `[바른질문연구소 문의] ${TOPICS[inquiry.topic]} · ${inquiry.name}`,
        text: [
          "바른질문연구소 웹사이트에 새 문의가 접수되었습니다.",
          `접수번호: ${inquiry.id}`,
          `접수일시: ${new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "medium", timeZone: "Asia/Seoul" }).format(new Date(inquiry.created_at))}`,
          `이름: ${inquiry.name}`, `소속: ${inquiry.org}`, `회신 이메일: ${inquiry.email}`,
          `관심 사업: ${TOPICS[inquiry.topic]}`, "", "문의 내용", inquiry.message, "",
          "이 메일에 답장하면 문의자가 입력한 이메일로 연결됩니다.",
          "웹 접수 기록은 90일 후 자동 삭제됩니다. 수신 메일의 보관은 수신자가 관리해 주세요.",
        ].join("\n"),
      });
    } catch (error) {
      const failed = row.attempts >= MAX_ATTEMPTS;
      await db.prepare("UPDATE rqi_outbox SET state = ?, next_attempt_at = ?, last_error = ?, lease_token = NULL, lease_until = NULL WHERE inquiry_id = ? AND recipient = ? AND lease_token = ?")
        .bind(failed ? "failed" : "pending", now + FIVE_MINUTES * (2 ** (row.attempts - 1)), errorCode(error), candidate.inquiry_id, candidate.recipient, lease).run();
      continue;
    }
    // Deliberately outside the send catch: a post-send DB outage must not be
    // treated as a provider rejection and immediately resend the same message.
    await db.prepare("UPDATE rqi_outbox SET state = 'sent', message_id = ?, sent_at = ?, last_error = NULL, lease_token = NULL, lease_until = NULL WHERE inquiry_id = ? AND recipient = ? AND lease_token = ?")
      .bind(result?.messageId || null, Date.now(), candidate.inquiry_id, candidate.recipient, lease).run();
  }
}

export async function cleanupExpired(env, now = Date.now()) {
  const db = database(env);
  // Bounded batches affect these newly-created private tables only.
  await db.batch([
    db.prepare("DELETE FROM rqi_outbox WHERE inquiry_id IN (SELECT id FROM rqi_inquiries WHERE expires_at <= ? ORDER BY expires_at LIMIT 200)").bind(now),
    db.prepare("DELETE FROM rqi_inquiries WHERE id IN (SELECT id FROM rqi_inquiries WHERE expires_at <= ? ORDER BY expires_at LIMIT 200)").bind(now),
    db.prepare("DELETE FROM rqi_rate_limits WHERE bucket_key IN (SELECT bucket_key FROM rqi_rate_limits WHERE expires_at <= ? LIMIT 1000)").bind(now),
  ]);
}

export async function handleRequest(request, env, context) {
  const url = new URL(request.url);
  // The service-binding proxy constructs this URL and replaces these headers.
  if (url.origin !== "https://rqi.internal" || !ORIGINS.has(request.headers.get("X-RQI-Origin"))) return json({ error: "허용되지 않은 요청입니다." }, 403);
  const enabled = env.SUBMISSIONS_ENABLED === "true" && Boolean(env.KAEC_CONTENT && env.NOTIFY);
  if (url.pathname === "/availability" && request.method === "GET") return json({ available: enabled });
  if (url.pathname !== "/inquiries") return json({ error: "찾을 수 없습니다." }, 404);
  if (request.method !== "POST") return json({ error: "허용되지 않은 요청 방식입니다." }, 405, { Allow: "POST" });
  if (!enabled) return json({ error: "문의 접수를 준비하고 있습니다. 이메일로 문의해 주세요." }, 503);
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") return json({ error: "지원하지 않는 요청 형식입니다." }, 415);
  try {
    const parsed = await boundedJSON(request);
    if (parsed.error) return json({ error: parsed.error === 413 ? "문의 내용이 너무 깁니다." : "문의 내용을 확인해 주세요." }, parsed.error);
    const input = validateInquiry(parsed.input);
    if (!input) return json({ error: "필수 항목과 개인정보 수집 동의를 확인해 주세요." }, 400);
    const db = database(env);
    const now = Date.now();
    const fingerprint = await digest(JSON.stringify(input));
    const existing = await db.prepare("SELECT fingerprint FROM rqi_inquiries WHERE id = ?").bind(input.id).first();
    if (existing) {
      return existing.fingerprint === fingerprint
        ? json({ id: input.id, status: "received", notification: "queued" })
        : json({ error: "접수 내용이 변경되었습니다. 새 문의로 다시 접수해 주세요." }, 409);
    }
    const ip = request.headers.get("X-RQI-Client-IP") || "unknown";
    if (!(await reserveQuota(db, ip, now))) return json({ error: "잠시 뒤 다시 시도하거나 이메일로 문의해 주세요." }, 429, { "Retry-After": "3600" });
    const statements = [db.prepare("INSERT OR IGNORE INTO rqi_inquiries (id, fingerprint, name, org, email, topic, message, consent_version, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(input.id, fingerprint, input.name, input.org, input.email, input.topic, input.message, CONSENT_VERSION, now, now + RETENTION_MS)];
    for (const recipient of RECIPIENTS) {
      statements.push(db.prepare("INSERT OR IGNORE INTO rqi_outbox (inquiry_id, recipient, state, attempts, next_attempt_at) SELECT id, ?, 'pending', 0, ? FROM rqi_inquiries WHERE id = ? AND fingerprint = ?")
        .bind(recipient, now, input.id, fingerprint));
    }
    await db.batch(statements);
    const stored = await db.prepare("SELECT fingerprint FROM rqi_inquiries WHERE id = ?").bind(input.id).first();
    if (stored?.fingerprint !== fingerprint) return json({ error: "접수 내용이 변경되었습니다. 새 문의로 다시 접수해 주세요." }, 409);
    // Persistence is complete before a success response; mail retries are durable.
    context.waitUntil(deliverPending(env, now).catch(() => {}));
    return json({ id: input.id, status: "received", notification: "queued" }, 201);
  } catch {
    return json({ error: "접수 결과를 확인하지 못했습니다. 같은 내용으로 다시 시도해 주세요." }, 503);
  }
}

export default {
  fetch: handleRequest,
  async scheduled(_event, env, context) {
    context.waitUntil((async () => {
      await cleanupExpired(env);
      await deliverPending(env);
    })());
  },
};
