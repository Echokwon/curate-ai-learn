/** Tells the admin screen the session is valid. Auth runs in ./_middleware.ts. */
export async function onRequestGet() {
  return Response.json({ admin: true });
}
