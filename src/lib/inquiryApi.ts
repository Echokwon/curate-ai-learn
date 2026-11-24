/** Small client for /api/inquiries (교육 문의 게시판). */

export interface InquiryListItem {
  id: string;
  title: string | null;
  author_name: string;
  is_secret: boolean;
  answered: boolean;
  view_count: number;
  created_at: string;
}
export interface InquiryPost {
  id: string;
  title: string;
  content: string;
  author_name: string;
  is_secret: boolean;
  answer: string | null;
  answered_at: string | null;
  view_count: number;
  created_at: string;
  updated_at: string;
}

async function call<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { cache: "no-store", ...init });
  } catch {
    throw new Error("인터넷 연결을 확인해 주세요.");
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "요청을 처리하지 못했습니다.");
  return body as T;
}

const post = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export const inquiryApi = {
  config: () => call<{ turnstileSiteKey: string | null }>("/api/inquiries/config"),
  list: (page: number) =>
    call<{ page: number; pageSize: number; total: number; items: InquiryListItem[] }>(`/api/inquiries?page=${page}`),
  create: (data: Record<string, unknown>) => call<{ ok: boolean; id: string | null; post?: InquiryPost }>("/api/inquiries", post(data)),
  get: (id: string) =>
    call<{ secret: boolean; post: InquiryPost | { id: string; author_name: string; created_at: string; answered: boolean } }>(
      `/api/inquiries/${encodeURIComponent(id)}`,
    ),
  act: <T>(id: string, body: Record<string, unknown>) => call<T>(`/api/inquiries/${encodeURIComponent(id)}`, post(body)),
};

/** Stored times are UTC; show the visitor's local (Korean) date. */
export const formatDate = (value: string) => {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
};
