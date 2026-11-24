import { sessionCookie } from "../../../server/adminAuth";

/** POST → clears the admin session cookie. */
export async function onRequestPost({ request }: { request: Request }) {
  return Response.json({ ok: true }, { headers: { "Set-Cookie": sessionCookie("", request, 0) } });
}
