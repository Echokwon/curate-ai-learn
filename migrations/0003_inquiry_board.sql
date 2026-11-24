-- 교육 문의 게시판 (anonymous posts with a per-post password). Additive only.
-- The API also creates these on first use (CREATE TABLE IF NOT EXISTS).

CREATE TABLE IF NOT EXISTS inquiry_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,      -- PBKDF2-SHA256, never the password itself
  password_salt TEXT NOT NULL,
  is_secret INTEGER NOT NULL DEFAULT 1,
  is_hidden INTEGER NOT NULL DEFAULT 0, -- hidden by an admin
  answer TEXT,
  answered_at TEXT,
  view_count INTEGER NOT NULL DEFAULT 0,
  ip_hash TEXT,                     -- one-way hash, only for spam limits
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS inquiry_posts_created ON inquiry_posts (created_at);

-- Short-lived counters for posting and password-attempt limits.
CREATE TABLE IF NOT EXISTS inquiry_limits (
  bucket TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
