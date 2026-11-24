/**
 * Admin photo uploads into D1 (`media` table). Auth runs in ./_middleware.ts.
 * Files are served back from /api/media/<key>.
 */
import { ensureMediaTable, MAX_MEDIA_BYTES, type D1Like } from "../../../server/media";

interface Context {
  request: Request;
  env: { KAEC_CONTENT?: D1Like };
}

const types: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};
const json = (body: unknown, status = 200) => Response.json(body, { status });

/**
 * Callers (the Supabase-style admin screens) build unique names themselves and later ask
 * for the URL by that same name, so a given path is stored exactly as asked.
 */
function safeKey(bucket: string, path: string, ext: string) {
  const folder = bucket.replace(/[^a-z0-9-]/gi, "").slice(0, 40) || "uploads";
  const clean = path
    .replace(/\\/g, "/")
    .split("/")
    .map((part) => part.replace(/[^a-zA-Z0-9._-]/g, ""))
    .filter((part) => part && part !== "." && part !== "..")
    .join("/")
    .slice(0, 160);
  // The browser may convert a photo to a smaller format; the caller's name is kept, and the
  // real type is served from the stored content_type.
  if (clean && /\.(jpe?g|png|webp|gif)$/i.test(clean)) return `${folder}/${clean}`;
  const base = clean.replace(/\.[a-z0-9]+$/i, "") || `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  return `${folder}/${base}.${ext}`;
}

export async function onRequestPost({ request, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "콘텐츠 데이터베이스가 연결되지 않았습니다." }, 503);
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "사진을 읽지 못했습니다." }, 400);
  }
  const file = form.get("file");
  if (!(file instanceof File)) return json({ error: "올릴 사진을 골라 주세요." }, 400);
  const ext = types[file.type];
  if (!ext) return json({ error: "JPG, PNG, WEBP, GIF 사진만 올릴 수 있습니다." }, 415);
  if (file.size > MAX_MEDIA_BYTES) return json({ error: "사진이 너무 큽니다. 2MB 이하로 줄여 주세요." }, 413);
  const key = safeKey(String(form.get("bucket") ?? "uploads"), String(form.get("path") ?? ""), ext);
  await ensureMediaTable(db);
  await db
    .prepare(
      "INSERT INTO media (key, content_type, size, data, created_at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(key) DO UPDATE SET content_type = ?2, size = ?3, data = ?4, created_at = ?5",
    )
    .bind(key, file.type, file.size, await file.arrayBuffer(), new Date().toISOString())
    .run();
  return json({ key, url: `/api/media/${key}` });
}

export async function onRequestDelete({ request, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "콘텐츠 데이터베이스가 연결되지 않았습니다." }, 503);
  const key = (new URL(request.url).searchParams.get("key") ?? "").replace(/^\/?api\/media\//, "");
  if (!key || key.includes("..")) return json({ error: "지울 사진을 찾지 못했습니다." }, 400);
  await ensureMediaTable(db);
  await db.prepare("DELETE FROM media WHERE key = ?1").bind(key).run();
  return json({ ok: true });
}
