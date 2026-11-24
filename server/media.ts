/**
 * Admin photos stored in the free D1 database (table `media`), served at /api/media/<key>.
 * The admin screen shrinks photos in the browser first, so each row stays well under
 * D1's 2 MB value limit.
 */

export interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<unknown>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
}
export interface D1Like {
  prepare(sql: string): D1Statement;
}

export const MAX_MEDIA_BYTES = 1_900_000;

export async function ensureMediaTable(db: D1Like) {
  await db
    .prepare(
      "CREATE TABLE IF NOT EXISTS media (key TEXT PRIMARY KEY, content_type TEXT NOT NULL, size INTEGER NOT NULL, data BLOB NOT NULL, created_at TEXT NOT NULL)",
    )
    .run();
}

/** D1 may hand BLOBs back as ArrayBuffer, a typed array or a plain number array. */
export function blobBytes(raw: unknown) {
  if (raw instanceof ArrayBuffer) return new Uint8Array(raw);
  if (ArrayBuffer.isView(raw)) return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
  if (Array.isArray(raw)) return Uint8Array.from(raw as number[]);
  return null;
}
