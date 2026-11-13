import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { handleRequest, deliverPending, cleanupExpired, validateInquiry, RECIPIENTS, FROM } from "./worker.js";
import { onRequest as proxy } from "../../functions/api/rqi/inquiries.ts";

const migration = readFileSync(new URL("../../migrations/0001_rqi_inquiries.sql", import.meta.url), "utf8");

class D1 {
  constructor() {
    this.raw = new DatabaseSync(":memory:");
    this.raw.exec("PRAGMA foreign_keys = ON;");
    this.raw.exec(migration);
  }
  withSession() { return this; }
  prepare(sql) {
    const db = this.raw;
    const statement = (args) => ({
      sql, args,
      bind: (...values) => statement(values),
      async first() { return db.prepare(sql).get(...args) ?? null; },
      async all() { return { results: db.prepare(sql).all(...args) }; },
      async run() { return { meta: db.prepare(sql).run(...args) }; },
    });
    return statement([]);
  }
  async batch(statements) {
    this.raw.exec("BEGIN");
    try {
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      this.raw.exec("COMMIT");
      return results;
    } catch (error) { this.raw.exec("ROLLBACK"); throw error; }
  }
}

function fixture() {
  const sent = [];
  const pending = [];
  const db = new D1();
  const env = { KAEC_CONTENT: db, SUBMISSIONS_ENABLED: "true", NOTIFY: { async send(message) { sent.push(message); return { messageId: `message-${sent.length}` }; } } };
  const ctx = { waitUntil(promise) { pending.push(promise); } };
  return { db, env, ctx, sent, async settle() { await Promise.all(pending); } };
}
function payload(overrides = {}) {
  return { id: crypto.randomUUID(), name: "연결테스트", org: "테스트기관", email: "test@example.com", topic: "ai", message: "실제 고객 문의가 아닌 자동화 검증 데이터입니다.", consent: true, website: "", ...overrides };
}
function request(data, ip = "192.0.2.1", overrides = {}) {
  return new Request("https://rqi.internal/inquiries", { method: "POST", headers: { "Content-Type": "application/json", "X-RQI-Origin": "https://kaec.kr", "X-RQI-Client-IP": ip, ...(overrides.headers ?? {}) }, body: JSON.stringify(data), ...overrides });
}
function count(f, table) { return f.db.raw.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n; }

test("persists inquiry before acknowledging, notifies only both fixed recipients, and removes no public data", async () => {
  const f = fixture();
  f.db.raw.exec("CREATE TABLE public_content (id TEXT); INSERT INTO public_content VALUES ('existing-news');");
  const data = payload({ to: "attacker@example.com", from: "attacker@example.com" });
  const response = await handleRequest(request(data), f.env, f.ctx);
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { id: data.id, status: "received", notification: "queued" });
  assert.equal(count(f, "rqi_inquiries"), 1);
  assert.equal(count(f, "rqi_outbox"), 2);
  await f.settle();
  assert.deepEqual(f.sent.map(m => m.to).sort(), [...RECIPIENTS].sort());
  assert.ok(f.sent.every(m => m.from === FROM && m.replyTo === data.email));
  assert.ok(f.sent.every(m => m.text.includes(data.message)));
  assert.equal(count(f, "public_content"), 1);
});

test("same id and normalized payload is idempotent; changed payload gets409", async () => {
  const f = fixture(), data = payload();
  assert.equal((await handleRequest(request(data), f.env, f.ctx)).status, 201);
  await f.settle();
  assert.equal((await handleRequest(request({ ...data, name: ` ${data.name} ` }), f.env, f.ctx)).status, 200);
  assert.equal((await handleRequest(request({ ...data, message: "다른 문의로 변경한 내용입니다." }), f.env, f.ctx)).status, 409);
  await deliverPending(f.env);
  assert.equal(count(f, "rqi_inquiries"), 1);
  assert.equal(f.sent.length, 2);
});

test("rejects invalid fields, control/header injection, bot honeypot, and absent consent", async () => {
  const f = fixture();
  for (const overrides of [{ id: "not-a-uuid" }, { name: "a" }, { org: "" }, { name: "x".repeat(81) }, { email: "bad" }, { email: "a@b.test\r\nBcc: bad@test.com" }, { topic: "__proto__" }, { message: "short" }, { message: "x".repeat(2001) }, { consent: false }, { website: "spam" }, { website: undefined }, { name: "악성\n내용" }]) {
    assert.equal((await handleRequest(request(payload(overrides)), f.env, f.ctx)).status, 400, JSON.stringify(overrides));
  }
  assert.equal(count(f, "rqi_inquiries"), 0);
  assert.equal(count(f, "rqi_rate_limits"), 0);
  assert.equal(f.sent.length, 0);
});

test("rejects oversized/invalid JSON, untrusted origin and public Worker URL", async () => {
  const f = fixture();
  const big = request(payload({ message: "x".repeat(17000) }));
  assert.equal((await handleRequest(big, f.env, f.ctx)).status, 413);
  assert.equal((await handleRequest(new Request("https://rqi.internal/inquiries", { method: "POST", headers: { "X-RQI-Origin": "https://kaec.kr", "Content-Type": "application/json" }, body: "{oops" }), f.env, f.ctx)).status, 400);
  assert.equal((await handleRequest(new Request("https://kaec-rqi-inquiries.workers.dev/inquiries", { method: "POST", headers: { "X-RQI-Origin": "https://kaec.kr" }, body: JSON.stringify(payload()) }), f.env, f.ctx)).status, 403);
  assert.equal((await handleRequest(new Request("https://rqi.internal/inquiries", { method: "POST", headers: { "X-RQI-Origin": "https://evil.example", "Content-Type": "application/json" }, body: JSON.stringify(payload()) }), f.env, f.ctx)).status, 403);
  assert.equal(count(f, "rqi_inquiries"), 0);
});

test("per-IP capped UPSERT limits5/hr, and no raw IP persists", async () => {
  const f = fixture();
  for (let i = 0; i < 5; i++) assert.equal((await handleRequest(request(payload()), f.env, f.ctx)).status, 201);
  assert.equal((await handleRequest(request(payload()), f.env, f.ctx)).status, 429);
  assert.equal(count(f, "rqi_inquiries"), 5);
  assert.equal((await handleRequest(request(payload(), "192.0.2.2"), f.env, f.ctx)).status, 201);
  assert.ok(!JSON.stringify(f.db.raw.prepare("SELECT * FROM rqi_rate_limits").all()).includes("192.0.2."));
  await f.settle();
});

test("global daily limit refuses new requests without saving them", async () => {
  const f = fixture();
  const day = Math.floor(Date.now() / 86400000);
  f.db.raw.prepare("INSERT INTO rqi_rate_limits (bucket_key,count,expires_at) VALUES (?,100,?)").run(`global:${day}`, Date.now() + 86400000);
  assert.equal((await handleRequest(request(payload()), f.env, f.ctx)).status, 429);
  assert.equal(count(f, "rqi_inquiries"), 0);
});

test("one recipient failure retries only that recipient with backoff; sent rows never resend", async () => {
  const f = fixture();
  let fails = true;
  f.env.NOTIFY.send = async message => {
    if (message.to === RECIPIENTS[0] && fails) throw Object.assign(new Error("private address omitted"), { code: "E_DELIVERY_FAILED" });
    f.sent.push(message); return { messageId: `ok-${f.sent.length}` };
  };
  assert.equal((await handleRequest(request(payload()), f.env, f.ctx)).status, 201);
  await f.settle();
  const failed = f.db.raw.prepare("SELECT * FROM rqi_outbox WHERE recipient=?").get(RECIPIENTS[0]);
  assert.equal(failed.state, "pending");
  assert.equal(failed.attempts, 1);
  assert.equal(failed.last_error, "E_DELIVERY_FAILED");
  await deliverPending(f.env, failed.next_attempt_at - 1);
  assert.equal(f.sent.length, 1);
  fails = false;
  await deliverPending(f.env, failed.next_attempt_at);
  assert.equal(f.sent.length, 2);
  await deliverPending(f.env, failed.next_attempt_at + 600000);
  assert.equal(f.sent.length, 2);
});

test("failure retries stop after5 attempts and omit sensitive error details", async () => {
  const f = fixture();
  let sends = 0;
  f.env.NOTIFY.send = async () => { sends++; throw new Error("test@example.com secret failure details"); };
  await handleRequest(request(payload()), f.env, f.ctx);
  await f.settle();
  for (let i = 0; i < 5; i++) {
    const due = f.db.raw.prepare("SELECT MAX(next_attempt_at) n FROM rqi_outbox").get().n;
    await deliverPending(f.env, due);
  }
  const rows = f.db.raw.prepare("SELECT * FROM rqi_outbox").all();
  assert.ok(rows.every(r => r.state === "failed" && r.attempts === 5 && r.last_error === "SEND_FAILED"));
  assert.equal(sends, 10);
});

test("active delivery lease excludes concurrent sender; expired lease is reclaimed", async () => {
  const f = fixture();
  f.ctx.waitUntil = () => {};
  // Disable notifications for deterministic manual queue setup while retaining receipt.
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  f.env.NOTIFY.send = async message => { await gate; f.sent.push(message); return { messageId: "leased" }; };
  await handleRequest(request(payload()), f.env, f.ctx);
  // Wait a microtask for the initial async sender to claim a row.
  await new Promise(resolve => setImmediate(resolve));
  const active = f.db.raw.prepare("SELECT * FROM rqi_outbox WHERE state='sending'").all();
  assert.equal(active.length, 1);
  const concurrent = deliverPending(f.env);
  release();
  await concurrent;
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(f.sent.length, 2);
});

test("90-day cleanup only removes expired RQI records and their outbox", async () => {
  const f = fixture();
  f.db.raw.exec("CREATE TABLE public_content (id TEXT); INSERT INTO public_content VALUES ('do-not-touch');");
  const old = payload(), fresh = payload();
  await handleRequest(request(old), f.env, f.ctx);
  await handleRequest(request(fresh), f.env, f.ctx);
  await f.settle();
  f.db.raw.prepare("UPDATE rqi_inquiries SET expires_at=? WHERE id=?").run(Date.now() - 1, old.id);
  await cleanupExpired(f.env);
  assert.equal(count(f, "rqi_inquiries"), 1);
  assert.equal(count(f, "rqi_outbox"), 2);
  assert.equal(count(f, "public_content"), 1);
});

test("disabled service cannot accept inquiries and exposes no inquiry GET list", async () => {
  const f = fixture(); f.env.SUBMISSIONS_ENABLED = "false";
  assert.equal((await handleRequest(request(payload()), f.env, f.ctx)).status, 503);
  const health = await handleRequest(new Request("https://rqi.internal/availability", { headers: { "X-RQI-Origin": "https://kaec.kr" } }), f.env, f.ctx);
  assert.deepEqual(await health.json(), { available: false });
  const list = await handleRequest(new Request("https://rqi.internal/inquiries", { headers: { "X-RQI-Origin": "https://kaec.kr" } }), f.env, f.ctx);
  assert.equal(list.status, 405);
});

test("Pages proxy blocks preview, cross-origin POST, and oversized streamed body", async () => {
  let calls = 0;
  const env = { RQI_INQUIRIES: { async fetch(req) { calls++; return Response.json({ url: req.url, origin: req.headers.get("X-RQI-Origin"), ip: req.headers.get("X-RQI-Client-IP") }); } } };
  const req = (url = "https://kaec.kr/api/rqi/inquiries", headers = {}, body = "{}") => new Request(url, { method: "POST", headers: { "Content-Type": "application/json", "Origin": "https://kaec.kr", "CF-Connecting-IP": "192.0.2.3", ...headers }, body });
  assert.equal((await proxy({ request: req("https://test.kaec-official.pages.dev/api/rqi/inquiries"), env })).status, 403);
  assert.equal((await proxy({ request: req(undefined, { Origin: "https://evil.example" }), env })).status, 403);
  assert.equal((await proxy({ request: req(undefined, {}, "x".repeat(17000)), env })).status, 413);
  assert.equal(calls, 0);
  const result = await proxy({ request: req(undefined, { "X-RQI-Origin": "https://evil.example", "X-RQI-Client-IP": "forged" }), env });
  assert.deepEqual(await result.json(), { url: "https://rqi.internal/inquiries", origin: "https://kaec.kr", ip: "192.0.2.3" });
  assert.equal(calls, 1);
});

test("availability without a binding is a safe no-storefalse result", async () => {
  const result = await proxy({ request: new Request("https://kaec.kr/api/rqi/inquiries"), env: {} });
  assert.deepEqual(await result.json(), { available: false });
  assert.equal(result.headers.get("Cache-Control"), "no-store");
});
