import { useQuery, useQueryClient } from "@tanstack/react-query";

export type AdminSession =
  | { state: "ok" }
  | { state: "login" | "unconfigured" | "error"; message: string };

const adminHeaders = { "Content-Type": "application/json", "X-KAEC-Admin": "1" };

async function fetchSession(): Promise<AdminSession> {
  try {
    const response = await fetch("/api/admin/me", { credentials: "same-origin", cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    if (response.ok && body.admin) return { state: "ok" };
    if (response.status === 401) return { state: "login", message: body.error ?? "관리자 로그인이 필요합니다." };
    if (response.status === 503) {
      return { state: "unconfigured", message: body.error ?? "관리자 비밀번호가 아직 설정되지 않았습니다." };
    }
    return { state: "error", message: body.error ?? "관리자 정보를 확인하지 못했습니다." };
  } catch {
    return { state: "error", message: "관리자 정보를 확인하지 못했습니다. 인터넷 연결을 확인해 주세요." };
  }
}

export function useAdminSession() {
  return useQuery({ queryKey: ["admin-session"], queryFn: fetchSession, staleTime: 60_000, retry: false });
}

/** Login / logout helpers that refresh the session afterwards. */
export function useAdminAuth() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["admin-session"] });

  const login = async (password: string): Promise<string | null> => {
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        credentials: "same-origin",
        headers: adminHeaders,
        body: JSON.stringify({ password }),
      });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) return body.error ?? "로그인하지 못했습니다.";
      await refresh();
      return null;
    } catch {
      return "로그인하지 못했습니다. 인터넷 연결을 확인해 주세요.";
    }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin", headers: adminHeaders }).catch(
      () => undefined,
    );
    await refresh();
  };

  return { login, logout };
}
