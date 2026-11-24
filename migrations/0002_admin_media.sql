-- Additive tables for the admin screen. Existing public_content rows are untouched.
-- The API also creates these on first use (CREATE TABLE IF NOT EXISTS), so running this is optional.

-- Admin-uploaded photos (served at /api/media/<key>). Photos are shrunk in the browser first.
CREATE TABLE IF NOT EXISTS media (
  key TEXT PRIMARY KEY,
  content_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  data BLOB NOT NULL,
  created_at TEXT NOT NULL
);

-- Failed admin logins per IP (5 failures in 15 minutes → 15-minute lock).
CREATE TABLE IF NOT EXISTS admin_login_attempts (
  ip TEXT PRIMARY KEY,
  fails INTEGER NOT NULL,
  window_start INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);
