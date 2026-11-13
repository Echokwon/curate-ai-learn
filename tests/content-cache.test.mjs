import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

// Exercise the actual Pages handler without a network or a live D1 database.
const source = await readFile(new URL("../functions/api/content/[table].ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
});
const { onRequest } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
const originalCaches = Object.getOwnPropertyDescriptor(globalThis, "caches");
afterEach(() => {
  if (originalCaches) Object.defineProperty(globalThis, "caches", originalCaches);
  else delete globalThis.caches;
});

function harness({ table = "news", method = "GET", search = "", cached, matchError = false, putError = false, dbError = false, noBinding = false, noCache = false } = {}) {
  const state = { matches: [], puts: [], queries: [], waits: [] };
  const cache = {
    async match(key) {
      state.matches.push(key.url);
      if (matchError) throw new Error("cache unavailable");
      return cached;
    },
    async put(key, response) {
      state.puts.push({ key: key.url, response });
      if (putError) throw new Error("cache write unavailable");
    },
  };
  Object.defineProperty(globalThis, "caches", { configurable: true, value: noCache ? {} : { default: cache } });
  const context = {
    request: new Request(`https://kaec.kr/api/content/${table}${search}`, { method }),
    params: { table },
    env: noBinding ? {} : {
      KAEC_CONTENT: {
        prepare(sql) {
          return {
            bind(...params) {
              state.queries.push({ sql, params });
              return { async all() {
                if (dbError) throw new Error("D1 unavailable");
                return { results: [{ payload: JSON.stringify({ id: "public-record", title: "공개 콘텐츠" }) }] };
              } };
            },
          };
        },
      },
    },
    waitUntil(promise) { state.waits.push(promise); },
  };
  return { state, context, run: () => onRequest(context) };
}

test("cache hit returns public response without querying D1", async () => {
  const cached = Response.json([{ id: "cached" }]);
  const h = harness({ cached });
  const response = await h.run();
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), [{ id: "cached" }]);
  assert.equal(h.state.matches.length, 1);
  assert.equal(h.state.queries.length, 0);
  assert.equal(h.state.puts.length, 0);
  assert.equal(h.state.waits.length, 0);
});

test("cache miss reads the allowlisted collection and schedules a cloned success response", async () => {
  const h = harness({ table: "education_records", search: "?cachebust=123" });
  const response = await h.run();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Cache-Control"), "public, max-age=60, s-maxage=120");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.deepEqual(h.state.queries[0].params, ["education_records"]);
  assert.match(h.state.queries[0].sql, /WHERE collection = \?/);
  assert.equal(h.state.matches[0], "https://kaec.kr/api/content/education_records");
  assert.equal(h.state.puts[0].key, h.state.matches[0]);
  assert.equal(h.state.waits.length, 1);
  await Promise.all(h.state.waits);
  const original = await response.json();
  assert.deepEqual(await h.state.puts[0].response.json(), original);
});

for (const table of ["rqi_inquiries", "contact_inquiries", "profiles", "unknown_collection"]) {
  test(`${table} is rejected before any cache or D1 access`, async () => {
    const h = harness({ table, cached: Response.json([{ private: true }]) });
    assert.equal((await h.run()).status, 404);
    assert.deepEqual(h.state, { matches: [], puts: [], queries: [], waits: [] });
  });
}

test("POST never reads or mutates either storage system", async () => {
  const h = harness({ method: "POST" });
  assert.equal((await h.run()).status, 405);
  assert.deepEqual(h.state, { matches: [], puts: [], queries: [], waits: [] });
});

test("cache read failure falls back to D1", async () => {
  const h = harness({ matchError: true });
  const response = await h.run();
  assert.equal(response.status, 200);
  assert.equal(h.state.queries.length, 1);
  assert.equal((await response.json())[0].id, "public-record");
  await Promise.all(h.state.waits);
});

test("cache write failure does not fail the request or waitUntil", async () => {
  const h = harness({ putError: true });
  assert.equal((await h.run()).status, 200);
  assert.equal(h.state.puts.length, 1);
  await assert.doesNotReject(Promise.all(h.state.waits));
});

test("environments without the default edge cache can still read D1", async () => {
  const h = harness({ noCache: true });
  assert.equal((await h.run()).status, 200);
  assert.equal(h.state.queries.length, 1);
  assert.equal(h.state.waits.length, 0);
});

test("database failure returns 503 and never caches the error", async () => {
  const h = harness({ dbError: true });
  assert.equal((await h.run()).status, 503);
  assert.equal(h.state.puts.length, 0);
  assert.equal(h.state.waits.length, 0);
});

test("missing database binding fails closed without cache access", async () => {
  const h = harness({ noBinding: true });
  assert.equal((await h.run()).status, 503);
  assert.deepEqual(h.state, { matches: [], puts: [], queries: [], waits: [] });
});
