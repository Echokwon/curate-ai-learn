/**
 * Admin view of 교육 문의 게시판. Auth runs in ./_middleware.ts.
 * GET → every post (secret and hidden included). POST { action, id, answer? }.
 */
import { clean, ensureTables, json, type InquiryEnv, type InquiryRow } from "../../../server/inquiry";

interface Context {
  request: Request;
  env: InquiryEnv;
}

export async function onRequestGet({ env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "게시판을 불러오지 못했습니다." }, 503);
  await ensureTables(db);
  const { results } = await db
    .prepare(
      "SELECT id, title, content, author_name, is_secret, is_hidden, answer, answered_at, view_count, created_at, updated_at FROM inquiry_posts ORDER BY created_at DESC LIMIT 500",
    )
    .all<Omit<InquiryRow, "password_hash" | "password_salt">>();
  return json({
    items: results.map((row) => ({ ...row, is_secret: !!row.is_secret, is_hidden: !!row.is_hidden })),
  });
}

export async function onRequestPost({ request, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "게시판을 불러오지 못했습니다." }, 503);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return json({ error: "보낸 내용을 읽지 못했습니다." }, 400);
  }
  const id = typeof body.id === "string" ? body.id : "";
  if (!id) return json({ error: "글을 찾지 못했습니다." }, 400);
  await ensureTables(db);
  const now = new Date().toISOString();
  let sql = "";
  let values: unknown[] = [];
  if (body.action === "answer") {
    const answer = clean(body.answer, 5000);
    if (answer) {
      sql = "UPDATE inquiry_posts SET answer = ?1, answered_at = ?2 WHERE id = ?3";
      values = [answer, now, id];
    } else {
      sql = "UPDATE inquiry_posts SET answer = NULL, answered_at = NULL WHERE id = ?1";
      values = [id];
    }
  } else if (body.action === "hide" || body.action === "unhide") {
    sql = "UPDATE inquiry_posts SET is_hidden = ?1 WHERE id = ?2";
    values = [body.action === "hide" ? 1 : 0, id];
  } else if (body.action === "delete") {
    sql = "DELETE FROM inquiry_posts WHERE id = ?1";
    values = [id];
  } else {
    return json({ error: "알 수 없는 요청입니다." }, 400);
  }
  const result = await db.prepare(sql).bind(...values).run();
  if (result.meta?.changes === 0) return json({ error: "글을 찾지 못했습니다." }, 404);
  return json({ ok: true });
}
