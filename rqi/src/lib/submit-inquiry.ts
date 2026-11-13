import type { TopicId } from "./content";

export type InquiryValues = { name: string; org: string; email: string; topic: TopicId; message: string };
export type InquiryRequest = InquiryValues & { id: string; consent: true; website: string };
export type PendingInquiry = { createdAt: number; payload: InquiryRequest };
export type InquiryReceipt = { id: string; status: "received"; notification: string };

const pendingKey = "kaec-rqi-pending-inquiry-v1";
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const topicIds = new Set(["civic", "ai", "public", "org", "content", "other"]);

export function normalizeInquiry(values: InquiryValues): InquiryValues {
  return {
    name: values.name.trim(), org: values.org.trim(), email: values.email.trim(), topic: values.topic,
    message: values.message.trim().replace(/\r\n?/g, "\n"),
  };
}

export function inquiryFingerprint(values: InquiryValues) {
  const current = normalizeInquiry(values);
  return JSON.stringify([current.name, current.org, current.email, current.topic, current.message]);
}

export function loadPendingInquiry(): PendingInquiry | null {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(pendingKey) || "null");
    const payload = parsed?.payload;
    if (
      !payload || !Number.isFinite(parsed.createdAt) ||
      typeof payload.id !== "string" || !uuid.test(payload.id) ||
      typeof payload.name !== "string" || payload.name.length > 80 ||
      typeof payload.org !== "string" || payload.org.length > 120 ||
      typeof payload.email !== "string" || payload.email.length > 254 ||
      typeof payload.message !== "string" || payload.message.length > 2000 ||
      !topicIds.has(payload.topic) || payload.consent !== true || payload.website !== ""
    ) return null;
    return { createdAt: parsed.createdAt, payload: { ...normalizeInquiry(payload), id: payload.id.toLowerCase(), consent: true, website: "" } };
  } catch { return null; }
}

export function savePendingInquiry(pending: PendingInquiry) {
  try { sessionStorage.setItem(pendingKey, JSON.stringify(pending)); return true; }
  catch { return false; }
}

export function clearPendingInquiry(id: string) {
  try {
    // A receipt must not clear another mounted form's newer pending submission.
    if (loadPendingInquiry()?.payload.id === id) sessionStorage.removeItem(pendingKey);
  } catch { /* Server receipt remains valid when browser storage is unavailable. */ }
}

export async function inquiryAvailability(signal?: AbortSignal): Promise<boolean> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal?.addEventListener("abort", abort, { once: true });
  if (signal?.aborted) controller.abort();
  const timer = setTimeout(abort, 8000);
  try {
    const response = await fetch("/api/rqi/inquiries", { cache: "no-store", credentials: "same-origin", signal: controller.signal });
    if (!response.ok) return false;
    const data: unknown = await response.json();
    return Boolean(data && typeof data === "object" && "available" in data && data.available === true);
  } catch { return false; }
  finally { clearTimeout(timer); signal?.removeEventListener("abort", abort); }
}

export async function submitInquiry(payload: InquiryRequest): Promise<InquiryReceipt> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch("/api/rqi/inquiries", {
      method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
      cache: "no-store", signal: controller.signal, body: JSON.stringify(payload),
    });
    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const messages: Record<number, string> = {
        400: "입력 내용과 개인정보 수집·이용 동의를 다시 확인해 주세요.",
        403: "접수 주소를 확인하지 못했습니다. kaec.kr/rqi에서 다시 시도해 주세요.",
        409: "이 접수번호로 다른 내용이 확인되었습니다. 내용을 임시저장한 뒤 이메일로 문의해 주세요.",
        429: "잠시 동안 접수 요청이 많습니다. 내용을 보관한 뒤 잠시 후 다시 시도해 주세요.",
        503: "온라인 접수가 일시적으로 연결되지 않습니다. 작성한 내용은 유지됩니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.",
      };
      throw new Error(messages[response.status] || "접수 결과를 확인하지 못했습니다. 내용을 유지한 채 다시 시도해 주세요.");
    }
    if (!data || typeof data !== "object" || !("id" in data) || data.id !== payload.id || !("status" in data) || data.status !== "received") {
      throw new Error("접수 결과를 확인하지 못했습니다. 같은 내용으로 다시 시도해 주세요.");
    }
    return { id: payload.id, status: "received", notification: "notification" in data && typeof data.notification === "string" ? data.notification : "queued" };
  } catch (error) {
    if (controller.signal.aborted || error instanceof TypeError) {
      throw new Error("연결이 지연되어 접수 결과를 확인하지 못했습니다. 작성한 내용은 유지됩니다. 다시 누르면 같은 접수번호로 확인합니다.");
    }
    throw error;
  } finally { clearTimeout(timer); }
}
