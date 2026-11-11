import { topicLabel, type TopicId } from "@/lib/content";

const KEY = "kaec-rqi-inquiry-drafts-v1";

export type InquiryDraft = {
  id: string;
  name: string;
  org: string;
  email: string;
  topic: TopicId;
  message: string;
  createdAt: string;
};

function isDraft(value: unknown): value is InquiryDraft {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return (
    typeof row.id === "string" &&
    typeof row.name === "string" &&
    typeof row.org === "string" &&
    typeof row.email === "string" &&
    typeof row.topic === "string" &&
    typeof row.message === "string" &&
    typeof row.createdAt === "string" &&
    Number.isFinite(Date.parse(row.createdAt))
  );
}

export function loadDrafts(): InquiryDraft[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDraft).slice(0, 20);
  } catch {
    return [];
  }
}

export function saveDrafts(drafts: InquiryDraft[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(drafts.slice(0, 20)));
    return true;
  } catch {
    return false;
  }
}

export function formatDraft(draft: Pick<InquiryDraft, "name" | "org" | "email" | "topic" | "message">) {
  return [
    "[바른질문연구소 문의]",
    `이름: ${draft.name}`,
    `소속: ${draft.org}`,
    `이메일: ${draft.email}`,
    `관심 사업: ${topicLabel(draft.topic)}`,
    "",
    draft.message,
  ].join("\n");
}
