/** Public form settings: the Turnstile site key (public by design), if configured. */
export async function onRequestGet({ env }: { env: { TURNSTILE_SITE_KEY?: string } }) {
  return Response.json(
    { turnstileSiteKey: env.TURNSTILE_SITE_KEY || null },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
