import { checkAdmin, type AdminEnv } from "../../../server/adminAuth";

interface Context {
  request: Request;
  env: AdminEnv;
  data: Record<string, unknown>;
  next(): Promise<Response>;
}

const json = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });

/** login/logout must work while signed out; everything else needs a valid admin session. */
const openPaths = new Set(["/api/admin/login", "/api/admin/logout"]);

export async function onRequest(context: Context) {
  const { request } = context;
  // A custom header cannot be sent cross-site without a CORS preflight, which this
  // API never grants, so a page on another site cannot act with the admin cookie.
  if (request.method !== "GET" && request.headers.get("X-KAEC-Admin") !== "1") {
    return json({ error: "허용되지 않은 요청입니다." }, 403);
  }
  if (!openPaths.has(new URL(request.url).pathname)) {
    const result = await checkAdmin(request, context.env);
    if (!result.ok) return json({ error: result.message }, result.status);
  }
  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "no-store");
  return new Response(response.body, { status: response.status, headers });
}
