interface InquiryEnv {
  RQI_INQUIRIES?: { fetch(request: Request): Promise<Response> };
}

const hosts = new Set(["kaec.kr", "www.kaec.kr"]);
const maxBytes = 16 * 1024;
const responseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: responseHeaders });
}

export async function onRequest(context: { request: Request; env: InquiryEnv }) {
  const { request, env } = context;
  const url = new URL(request.url);
  // Preview deployments must never write to the production inquiry database.
  if (url.protocol !== "https:" || !hosts.has(url.hostname)) {
    return json({ error: "운영 사이트에서 문의해 주세요." }, 403);
  }
  if (request.method !== "GET" && request.method !== "POST") {
    return new Response(null, { status: 405, headers: { ...responseHeaders, Allow: "GET, POST" } });
  }
  if (!env.RQI_INQUIRIES) {
    return request.method === "GET"
      ? json({ available: false })
      : json({ error: "문의 접수를 준비하고 있습니다. 이메일로 문의해 주세요." }, 503);
  }
  if (request.method === "POST") {
    if (request.headers.get("Origin") !== url.origin || request.headers.get("Sec-Fetch-Site") === "cross-site") {
      return json({ error: "문의 페이지를 새로 열고 다시 시도해 주세요." }, 403);
    }
    if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
      return json({ error: "지원하지 않는 요청 형식입니다." }, 415);
    }
  }
  try {
    let body: Uint8Array<ArrayBuffer> | undefined;
    if (request.method === "POST") {
      const declaredLength = Number(request.headers.get("Content-Length"));
      if (declaredLength > maxBytes) return json({ error: "문의 내용이 너무 깁니다." }, 413);
      const reader = request.body?.getReader();
      if (!reader) return json({ error: "문의 내용을 입력해 주세요." }, 400);
      const chunks: Uint8Array[] = [];
      let length = 0;
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > maxBytes) {
          await reader.cancel();
          return json({ error: "문의 내용이 너무 깁니다." }, 413);
        }
        chunks.push(value);
      }
      body = new Uint8Array(length);
      let offset = 0;
      for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
    }
    const forwarded = new Request(`https://rqi.internal/${request.method === "GET" ? "availability" : "inquiries"}`, {
      method: request.method,
      headers: {
        "Content-Type": "application/json",
        "X-RQI-Origin": url.origin,
        // Only the edge-provided IP is forwarded. It is never persisted raw.
        "X-RQI-Client-IP": request.headers.get("CF-Connecting-IP") || "unknown",
      },
      body,
    });
    const result = await env.RQI_INQUIRIES.fetch(forwarded);
    return new Response(result.body, { status: result.status, headers: result.headers });
  } catch {
    // Do not log request bodies, names, email addresses or raw IP addresses.
    return json({ error: "접수 결과를 확인하지 못했습니다. 같은 내용으로 다시 시도해 주세요." }, 503);
  }
}
