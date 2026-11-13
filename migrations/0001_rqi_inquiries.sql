-- Additive, private RQI intake tables. Existing public_content is untouched.
-- Apply explicitly before enabling the inquiry Worker; never from a request.
CREATE TABLE IF NOT EXISTS rqi_inquiries (
  id TEXT PRIMARY KEY,
  fingerprint TEXT NOT NULL,
  name TEXT NOT NULL,
  org TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL CHECK (topic IN ('civic','ai','public','org','content','other')),
  message TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS rqi_inquiries_expiry ON rqi_inquiries(expires_at);

CREATE TABLE IF NOT EXISTS rqi_outbox (
  inquiry_id TEXT NOT NULL REFERENCES rqi_inquiries(id) ON DELETE CASCADE,
  recipient TEXT NOT NULL CHECK (recipient IN ('jjk2469@naver.com','kmg98a@gmail.com')),
  state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','sending','sent','failed')),
  attempts INTEGER NOT NULL DEFAULT 0,
  next_attempt_at INTEGER NOT NULL,
  lease_token TEXT,
  lease_until INTEGER,
  message_id TEXT,
  sent_at INTEGER,
  last_error TEXT,
  PRIMARY KEY (inquiry_id, recipient)
);
CREATE INDEX IF NOT EXISTS rqi_outbox_due ON rqi_outbox(state, next_attempt_at);

CREATE TABLE IF NOT EXISTS rqi_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  salt TEXT,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS rqi_rate_limits_expiry ON rqi_rate_limits(expires_at);
