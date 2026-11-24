/**
 * One 교육 문의 post.
 * GET  → readable (non-secret) post, or { secret: true }.
 * POST { action: "view" | "edit" | "delete", password, ... } → needs the post password.
 */
import {
  clean,
  ensureTables,
  ipHash,
  isLimited,
  json,
  linkCount,
  LIMITS,
  passwordOk,
  publicPost,
  takeToken,
  type InquiryEnv,
  type InquiryRow,
} from "../../../server/inquiry";

interface Context {
  request: Request;
  params: { id: string };
  env: InquiryEnv;
}

async function load(env: InquiryEnv, id: string) {
  const db = env.KAEC_CONTENT!;
  await ensureTables(db);
  return db.prepare("SELECT * FROM inquiry_posts WHERE id = ?1 AND is_hidden = 0").bind(id).first<InquiryRow>();
}

export async function onRequestGet({ params, env }: Context) {
  if (!env.KAEC_CONTENT) return json({ error: "글을 불러오지 못했습니다." }, 503);
  const row = await load(env, params.id);
  if (!row) return json({ error: "글을 찾을 수 없습니다." }, 404);
  if (row.is_secret) {
    return json({
      secret: true,
      post: { id: row.id, author_name: row.author_name, created_at: row.created_at, answered: !!row.answer },
    });
  }
  await env.KAEC_CONTENT.prepare("UPDATE inquiry_posts SET view_count = view_count + 1 WHERE id = ?1").bind(row.id).run();
  return json({ secret: false, post: publicPost({ ...row, view_count: row.view_count + 1 }) });
}

export async function onRequestPost({ request, params, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "글을 불러오지 못했습니다." }, 503);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return json({ error: "보낸 내용을 읽지 못했습니다." }, 400);
  }
  const row = await load(env, params.id);
  if (!row) return json({ error: "글을 찾을 수 없습니다." }, 404);

  // Password guessing limit: 5 wrong tries per person per post in 15 minutes.
  const bucket = `pw:${await ipHash(request)}:${row.id}`;
  if (await isLimited(db, bucket, 5)) {
    return json({ error: "비밀번호를 여러 번 틀렸습니다. 15분 뒤에 다시 시도해 주세요." }, 429);
  }
  const password = typeof body.password === "string" ? body.password.slice(0, LIMITS.passwordMax) : "";
  if (!password || !(await passwordOk(password, row))) {
    await takeToken(db, bucket, 5, 900);
    return json({ error: "글 비밀번호가 맞지 않습니다." }, 401);
  }

  if (body.action === "view") {
    await db.prepare("UPDATE inquiry_posts SET view_count = view_count + 1 WHERE id = ?1").bind(row.id).run();
    return json({ post: publicPost({ ...row, view_count: row.view_count + 1 }) });
  }
  if (body.action === "edit") {
    if (row.answer) return json({ error: "답변이 달린 글은 고칠 수 없습니다. 새 글로 남겨 주세요." }, 409);
    const title = clean(body.title, LIMITS.title + 1);
    const content = clean(body.content, LIMITS.content + 1);
    if (!title || title.length > LIMITS.title) return json({ error: `제목은 1~${LIMITS.title}자로 써 주세요.` }, 400);
    if (!content || content.length > LIMITS.content) return json({ error: `내용은 1~${LIMITS.content}자로 써 주세요.` }, 400);
    if (linkCount(`${title} ${content}`) > LIMITS.links) {
      return json({ error: `링크는 ${LIMITS.links}개까지만 넣을 수 있습니다.` }, 400);
    }
    const isSecret = body.is_secret === false ? 0 : 1;
    const now = new Date().toISOString();
    await db
      .prepare("UPDATE inquiry_posts SET title = ?1, content = ?2, is_secret = ?3, updated_at = ?4 WHERE id = ?5")
      .bind(title, content, isSecret, now, row.id)
      .run();
    return json({ post: publicPost({ ...row, title, content, is_secret: isSecret, updated_at: now }) });
  }
  if (body.action === "delete") {
    await db.prepare("DELETE FROM inquiry_posts WHERE id = ?1").bind(row.id).run();
    return json({ ok: true });
  }
  return json({ error: "알 수 없는 요청입니다." }, 400);
}
