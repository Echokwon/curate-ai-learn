/** 교육 문의 게시판: GET list, POST new post (no login; name + post password). */
import {
  clean,
  ensureTables,
  hashPassword,
  ipHash,
  json,
  linkCount,
  LIMITS,
  takeToken,
  turnstileOk,
  type InquiryEnv,
} from "../../../server/inquiry";

interface Context {
  request: Request;
  env: InquiryEnv;
}
const PAGE_SIZE = 15;

export async function onRequestGet({ request, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "게시판을 불러오지 못했습니다." }, 503);
  await ensureTables(db);
  const page = Math.max(1, Math.min(500, Number(new URL(request.url).searchParams.get("page")) || 1));
  const total = await db
    .prepare("SELECT COUNT(*) AS n FROM inquiry_posts WHERE is_hidden = 0")
    .first<{ n: number }>();
  const { results } = await db
    .prepare(
      "SELECT id, title, author_name, is_secret, answer IS NOT NULL AS answered, view_count, created_at FROM inquiry_posts WHERE is_hidden = 0 ORDER BY created_at DESC LIMIT ?1 OFFSET ?2",
    )
    .bind(PAGE_SIZE, (page - 1) * PAGE_SIZE)
    .all<{ id: string; title: string; author_name: string; is_secret: number; answered: number; view_count: number; created_at: string }>();
  return json({
    page,
    pageSize: PAGE_SIZE,
    total: total?.n ?? 0,
    items: results.map((row) => ({
      id: row.id,
      // A secret post's title is not shown to everyone either.
      title: row.is_secret ? null : row.title,
      author_name: row.author_name,
      is_secret: !!row.is_secret,
      answered: !!row.answered,
      view_count: row.view_count,
      created_at: row.created_at,
    })),
  });
}

export async function onRequestPost({ request, env }: Context) {
  const db = env.KAEC_CONTENT;
  if (!db) return json({ error: "글을 저장하지 못했습니다." }, 503);
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 20_000) return json({ error: "내용이 너무 깁니다." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "보낸 내용을 읽지 못했습니다." }, 400);
  }
  // Hidden field humans never fill; simple bots often do.
  if (clean(body.website, 200)) return json({ ok: true, id: null });

  const title = clean(body.title, LIMITS.title + 1);
  const content = clean(body.content, LIMITS.content + 1);
  const name = clean(body.author_name, LIMITS.name + 1);
  const password = typeof body.password === "string" ? body.password : "";
  if (!title || title.length > LIMITS.title) return json({ error: `제목은 1~${LIMITS.title}자로 써 주세요.` }, 400);
  if (!content || content.length > LIMITS.content) return json({ error: `내용은 1~${LIMITS.content}자로 써 주세요.` }, 400);
  if (!name || name.length > LIMITS.name) return json({ error: `이름은 1~${LIMITS.name}자로 써 주세요.` }, 400);
  if (password.length < LIMITS.passwordMin || password.length > LIMITS.passwordMax) {
    return json({ error: `글 비밀번호는 ${LIMITS.passwordMin}~${LIMITS.passwordMax}자로 정해 주세요.` }, 400);
  }
  if (linkCount(`${title} ${content}`) > LIMITS.links) {
    return json({ error: `링크는 ${LIMITS.links}개까지만 넣을 수 있습니다.` }, 400);
  }
  if (!(await turnstileOk(env, body.turnstile_token, request))) {
    return json({ error: "자동 입력 방지 확인에 실패했습니다. 잠시 후 다시 시도해 주세요." }, 400);
  }

  await ensureTables(db);
  const who = await ipHash(request);
  const shortOk = await takeToken(db, `post10m:${who}`, 3, 600);
  const dayOk = shortOk && (await takeToken(db, `post1d:${who}`, 10, 86_400));
  const allOk = dayOk && (await takeToken(db, "post1h:all", 60, 3600));
  if (!allOk) return json({ error: "글을 너무 자주 올렸습니다. 잠시 후 다시 시도해 주세요." }, 429);

  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const { hash, salt } = await hashPassword(password);
  await db
    .prepare(
      "INSERT INTO inquiry_posts (id, title, content, author_name, password_hash, password_salt, is_secret, is_hidden, view_count, ip_hash, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 0, 0, ?8, ?9, ?9)",
    )
    .bind(id, title, content, name, hash, salt, body.is_secret === false ? 0 : 1, who, now)
    .run();
  const isPublic = body.is_secret === false;
  return json({
    ok: true,
    id,
    post: { id, title, content, author_name: name, is_secret: !isPublic, answer: null, answered_at: null, view_count: 0, created_at: now, updated_at: now },
  });
}
