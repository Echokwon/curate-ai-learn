# RQI private inquiry service

This Worker is only called through the production KAEC Pages service binding.
It has no `workers.dev` URL, preview URL, public route, or inquiry-list endpoint.
The existing read-only public-content endpoint does not allow any RQI table.

## Setup order

1. Review/apply `migrations/0001_rqi_inquiries.sql` to the existing `kaec-content` D1 database. It only adds three `rqi_*` tables and their indexes.
2. Configure Cloudflare Email Routing for the sending domain `kaec.kr`. Verify both destinations `jjk2469@naver.com` and `kmg98a@gmail.com`. Sending is restricted to those two addresses; sender is `inquiries@kaec.kr`.
3. Deploy this directory's Worker configuration with `SUBMISSIONS_ENABLED=false`. Keep both public URL options disabled.
   For a Git-connected Worker, use repository `Echokwon/curate-ai-learn`, root directory `workers/rqi-inquiries`, no build command, and deploy command `npm run deploy`. The pinned Wrangler dependency is development-only; there are no Worker runtime dependencies.
4. Add a production-only Pages service binding named `RQI_INQUIRIES`, targeting `kaec-rqi-inquiries`. Do not bind preview deployments to this service.
5. After migration/domain/destination verification, set `SUBMISSIONS_ENABLED=true` and deploy. Confirm `GET https://kaec.kr/api/rqi/inquiries` reports `available:true` before enabling the form.
6. Submit one clearly labelled synthetic test, confirm its persisted receipt and each recipient's notification status, then ask the user to confirm inbox delivery. API acceptance is not proof of inbox delivery.

The Worker uses a five-minute scheduled trigger for retries and retention cleanup.
No mail-service API key, frontend credential, or new package dependency is used.

## Current deployment (2026-11-13)

The initial Worker was deployed in the Cloudflare dashboard (no account-wide CI token).
Its `worker.js` matches this source. Production has `KAEC_CONTENT`, `NOTIFY`,
`SUBMISSIONS_ENABLED=true`, and the five-minute cron. Public and preview URLs are off.
The dashboard Email Service binding uses verified destinations; the application and
database constrain recipients to the two addresses above. The Wrangler configuration
additionally declares the explicit binding allowlist for future CLI deployments.
Changes to this Worker require a separate Worker deployment; Pages Git deployments
only update the website/proxy, not this Worker. Keep both copies in sync.

## Request contract

`POST /api/rqi/inquiries`, same-origin JSON, maximum16KiB:

```json
{
  "id": "client-generated-UUID-v4",
  "name": "이름",
  "org": "소속",
  "email": "reply@example.com",
  "topic": "ai",
  "message": "10자 이상의 문의 내용",
  "consent": true,
  "website": ""
}
```

Topic values: `civic`, `ai`, `public`, `org`, `content`, `other`.
Use the same ID and values on a network retry. A new edited inquiry needs a new ID.
Success201 is `{id,status:"received",notification:"queued"}` only after D1 persistence.
An identical repeated ID returns200. Conflicting values on the same ID return409.
Other errors:400 validation,403 origin/preview,413 size,415 media type,429 quota,
503 unconfigured/unavailable. Do not clear the client's entered values on failure.

## Delivery semantics and privacy

- Each recipient has a separate durable outbox row. One failing recipient does not cause the other to be sent again.
- Atomic leases prevent simultaneous cron/request senders from processing the same row.
- Failed sends retry at most five times, starting after five minutes with exponential backoff. Terminal `failed` rows remain visible to the Cloudflare account administrator in D1, not to site visitors.
- Email transport is at-least-once: a process crash after provider acceptance but before D1 confirmation can cause a delayed duplicate. The receipt ID is included for identification. Do not promise exactly-once mail delivery.
- Names, email addresses, messages and raw IP addresses are never written to logs. A daily random salt hashes IP rate keys, which expire within48hours.
- Valid requests are capped at five per IP/hour and100 across the service/day. Honeypot, strict validation and production-origin checks supplement these limits. These controls are not a substitute for authentication or a full bot challenge; add Turnstile if sustained abuse occurs.
- Web inquiries and outbox records expire after90days and are deleted in bounded cron batches. Recipient mailbox copies are separately controlled by the mailbox owner; the form must disclose this distinction.
- No visitor confirmation email is sent; sending to arbitrary visitor addresses would require separate configuration and is out of scope.

## Local tests

Requires Node24+ (built-in TypeScript stripping and SQLite). No remote DB writes or emails:

```text
node --test workers/rqi-inquiries/worker.test.mjs
```
