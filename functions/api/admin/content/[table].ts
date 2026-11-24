/**
 * Admin writes for public content. Auth runs in ../_middleware.ts.
 *
 * Rows live in D1 `public_content` (collection, payload JSON) — the same table the
 * read-only /api/content/:table endpoint serves. Rows are matched by payload.id.
 */

const writableTables = new Set(["news", "education_records", "consulting_records"]);
const MAX_BODY = 1_000_000;

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ meta?: { changes?: number } }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
}
interface Env {
  KAEC_CONTENT?: { prepare(sql: string): D1Statement };
}
interface Context {
  request: Request;
  params: Record<string, string>;
  env: Env;
  data: Record<string, unknown>;
}
type Row = Record<string, unknown>;
type Body = {
  action?: "insert" | "update" | "delete" | "upsert";
  values?: Row | Row[];
  match?: { id?: unknown };
};

const json = (body: unknown, status = 200) => Response.json(body, { status });
const fail = (message: string, status = 400) => json({ error: message }, status);

let columnCache: { name: string; notnull: number; dflt_value: unknown; pk: number }[] | null = null;
async function columns(db: NonNullable<Env["KAEC_CONTENT"]>) {
  if (!columnCache) {
    const { results } = await db
      .prepare("PRAGMA table_info(public_content)")
      .all<{ name: string; notnull: number; dflt_value: unknown; pk: number }>();
    columnCache = results;
  }
  return columnCache;
}

async function insertRow(db: NonNullable<Env["KAEC_CONTENT"]>, table: string, values: Row) {
  const now = new Date().toISOString();
  const id = typeof values.id === "string" && values.id ? values.id : crypto.randomUUID();
  const payload = { created_at: now, ...values, id, updated_at: now };
  const cols = await columns(db);
  const names: string[] = [];
  const params: unknown[] = [];
  for (const col of cols) {
    if (col.name === "payload") params.push(JSON.stringify(payload));
    else if (col.name === "collection") params.push(table);
    else if (col.name === "id") params.push(id);
    else if (col.name === "created_at" || col.name === "updated_at") params.push(now);
    else if (col.notnull && col.dflt_value == null && !col.pk) {
      throw new Error(`public_content.${col.name} 칸을 채우는 방법이 정해지지 않았습니다.`);
    } else continue;
    names.push(col.name);
  }
  if (!names.includes("payload") || !names.includes("collection")) {
    throw new Error("public_content 표 구조가 예상과 다릅니다.");
  }
  await db
    .prepare(
      `INSERT INTO public_content (${names.join(", ")}) VALUES (${names.map((_, i) => `?${i + 1}`).join(", ")})`,
    )
    .bind(...params)
    .run();
  return payload;
}

async function findRow(db: NonNullable<Env["KAEC_CONTENT"]>, table: string, id: string) {
  const row = await db
    .prepare("SELECT payload FROM public_content WHERE collection = ?1 AND json_extract(payload, '$.id') = ?2")
    .bind(table, id)
    .first<{ payload: string }>();
  return row ? (JSON.parse(row.payload) as Row) : null;
}

async function updateRow(db: NonNullable<Env["KAEC_CONTENT"]>, table: string, id: string, values: Row) {
  const current = await findRow(db, table, id);
  if (!current) return null;
  const { id: _ignored, created_at: _created, ...changes } = values;
  const payload = { ...current, ...changes, id, updated_at: new Date().toISOString() };
  const cols = await columns(db);
  const touchUpdated = cols.some((col) => col.name === "updated_at");
  await db
    .prepare(
      `UPDATE public_content SET payload = ?1${touchUpdated ? ", updated_at = ?4" : ""} WHERE collection = ?2 AND json_extract(payload, '$.id') = ?3`,
    )
    .bind(JSON.stringify(payload), table, id, ...(touchUpdated ? [payload.updated_at] : []))
    .run();
  return payload;
}

/** The public endpoint caches each collection at the edge; drop it so edits show up. */
async function purgePublicCache(request: Request, table: string) {
  const edgeCache = (caches as CacheStorage & { default?: Cache }).default;
  if (!edgeCache) return;
  const url = new URL(`/api/content/${encodeURIComponent(table)}`, request.url);
  try {
    await edgeCache.delete(new Request(url.toString()));
  } catch {
    // The public cache expires within two minutes on its own.
  }
}

export async function onRequestPost(context: Context) {
  const { request, params, env } = context;
  const table = params.table;
  if (!writableTables.has(table)) return fail("이 자료는 관리자 화면에서 고칠 수 없습니다.", 404);
  const db = env.KAEC_CONTENT;
  if (!db) return fail("콘텐츠 데이터베이스가 연결되지 않았습니다.", 503);
  const length = Number(request.headers.get("Content-Length") ?? 0);
  if (length > MAX_BODY) return fail("내용이 너무 깁니다.", 413);
  let body: Body;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return fail("내용이 너무 깁니다.", 413);
    body = JSON.parse(text);
  } catch {
    return fail("보낸 내용을 읽지 못했습니다.");
  }
  const action = body.action;
  const id = typeof body.match?.id === "string" ? body.match.id : null;

  try {
    if (action === "insert" || action === "upsert") {
      const list = Array.isArray(body.values) ? body.values : body.values ? [body.values] : [];
      if (!list.length || list.length > 50) return fail("저장할 내용이 없습니다.");
      const saved: Row[] = [];
      for (const values of list) {
        if (!values || typeof values !== "object") return fail("저장할 내용이 올바르지 않습니다.");
        const existing =
          action === "upsert" && typeof values.id === "string" ? await findRow(db, table, values.id) : null;
        saved.push(
          existing ? (await updateRow(db, table, values.id as string, values))! : await insertRow(db, table, values),
        );
      }
      await purgePublicCache(request, table);
      return json({ data: saved });
    }
    if (action === "update") {
      if (!id) return fail("고칠 글을 찾지 못했습니다.");
      if (!body.values || Array.isArray(body.values)) return fail("고칠 내용이 올바르지 않습니다.");
      const saved = await updateRow(db, table, id, body.values);
      if (!saved) return fail("고칠 글을 찾지 못했습니다.", 404);
      await purgePublicCache(request, table);
      return json({ data: [saved] });
    }
    if (action === "delete") {
      if (!id) return fail("지울 글을 찾지 못했습니다.");
      const current = await findRow(db, table, id);
      if (!current) return fail("지울 글을 찾지 못했습니다.", 404);
      await db
        .prepare("DELETE FROM public_content WHERE collection = ?1 AND json_extract(payload, '$.id') = ?2")
        .bind(table, id)
        .run();
      await purgePublicCache(request, table);
      return json({ data: [current] });
    }
    return fail("알 수 없는 요청입니다.");
  } catch (error) {
    return fail(error instanceof Error ? error.message : "저장하지 못했습니다.", 500);
  }
}
