import {
  clearFailures,
  createSession,
  lockedFor,
  passwordMatches,
  recordFailure,
  sessionCookie,
  type AdminEnv,
} from "../../../server/adminAuth";

interface Context {
  request: Request;
  env: AdminEnv;
}

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers });

/** POST { password } → sets the admin session cookie. */
export async function onRequestPost({ request, env }: Context) {
  if (!env.ADMIN_PASSWORD) return json({ error: "관리자 비밀번호가 아직 설정되지 않았습니다." }, 503);
  const ip = request.headers.get("CF-Connecting-IP") ?? "local";
  const wait = await lockedFor(env.KAEC_CONTENT, ip);
  if (wait > 0) {
    return json({ error: `비밀번호를 여러 번 틀려 잠시 막혔습니다. ${Math.ceil(wait / 60)}분 뒤에 다시 시도해 주세요.` }, 429);
  }
  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return json({ error: "보낸 내용을 읽지 못했습니다." }, 400);
  }
  if (!password || password.length > 200 || !(await passwordMatches(password, env))) {
    await recordFailure(env.KAEC_CONTENT, ip);
    return json({ error: "비밀번호가 맞지 않습니다." }, 401);
  }
  await clearFailures(env.KAEC_CONTENT, ip);
  return json({ ok: true }, 200, { "Set-Cookie": sessionCookie(await createSession(env.ADMIN_PASSWORD), request) });
}
