/** Public read of admin-uploaded photos stored in D1 (`media` table). */
import { blobBytes, type D1Like } from "../../../server/media";

interface Context {
  request: Request;
  params: { path?: string | string[] };
  env: { KAEC_CONTENT?: D1Like };
  waitUntil(promise: Promise<unknown>): void;
}

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

export async function onRequestGet({ request, params, env, waitUntil }: Context) {
  const key = (Array.isArray(params.path) ? params.path.join("/") : params.path ?? "").slice(0, 300);
  if (!env.KAEC_CONTENT || !key || key.includes("..")) return notFound();

  // Photos never change under the same name, so the edge keeps a copy and D1 is read rarely.
  const edgeCache = (caches as CacheStorage & { default?: Cache }).default;
  const cacheKey = new Request(new URL(request.url).origin + new URL(request.url).pathname);
  if (edgeCache) {
    const cached = await edgeCache.match(cacheKey).catch(() => undefined);
    if (cached) return cached;
  }
  let row: { content_type: string; data: unknown } | null = null;
  try {
    row = await env.KAEC_CONTENT.prepare("SELECT content_type, data FROM media WHERE key = ?1")
      .bind(key)
      .first<{ content_type: string; data: unknown }>();
  } catch {
    return notFound(); // table not created yet
  }
  const bytes = row && blobBytes(row.data);
  if (!row || !bytes) return notFound();
  const response = new Response(bytes, {
    headers: {
      "Content-Type": row.content_type,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
  if (edgeCache) waitUntil(edgeCache.put(cacheKey, response.clone()).catch(() => {}));
  return response;
}
