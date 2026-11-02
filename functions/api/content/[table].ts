// Private tables and mutations are never exposed by this read-only endpoint.
const tables = new Set(['news', 'videos', 'courses', 'blog_posts', 'education_records', 'consulting_records', 'ai_demos', 'glossary_terms', 'infographics', 'course_reviews', 'sponsored_content']);
interface Env { KAEC_CONTENT: { prepare(sql: string): { bind(...values: unknown[]): { all(): Promise<{ results: { payload: string }[] }> } } } }
export async function onRequest(context: { request: Request; params: Record<string, string>; env: Env }) {
  if (context.request.method !== 'GET') return Response.json({ error: '페이지 준비중입니다.' }, { status: 405 });
  const table = context.params.table;
  if (!tables.has(table)) return Response.json({ error: '페이지 준비중입니다.' }, { status: 404 });
  if (!context.env.KAEC_CONTENT) return Response.json({ error: '페이지 준비중입니다.' }, { status: 503 });
  try {
    const { results } = await context.env.KAEC_CONTENT.prepare('SELECT payload FROM public_content WHERE collection = ? ORDER BY id LIMIT 2000').bind(table).all();
    return Response.json(results.map(r => JSON.parse(r.payload)), { headers: { 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' } });
  } catch { return Response.json({ error: '콘텐츠를 불러오지 못했습니다.' }, { status: 503 }); }
}
