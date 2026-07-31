import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Radio, Save } from "lucide-react";

interface LiveRow {
  id: string;
  is_live: boolean;
  title: string;
  embed_url: string;
  notice: string;
  vod_video_id: string | null;
  vod_url: string | null;
  started_at: string | null;
  ended_at: string | null;
}

const toEmbedUrl = (url: string): string => {
  if (!url) return "";
  // Already an embed URL
  if (url.includes("/embed/")) return url;
  // youtu.be/ID
  const short = url.match(/youtu\.be\/([^?&]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  // youtube.com/watch?v=ID
  const watch = url.match(/[?&]v=([^&]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  // youtube.com/live/ID
  const live = url.match(/youtube\.com\/live\/([^?&/]+)/);
  if (live) return `https://www.youtube.com/embed/${live[1]}`;
  return url;
};

export const LiveManager = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [row, setRow] = useState<LiveRow | null>(null);
  const [rawUrl, setRawUrl] = useState("");

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("live_settings" as never)
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (!error && data) {
        const r = data as unknown as LiveRow;
        setRow(r);
        setRawUrl(r.embed_url || "");
      }
      setLoading(false);
    };
    load();
  }, []);

  const update = (patch: Partial<LiveRow>) => {
    setRow((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const handleSave = async () => {
    if (!row) return;
    setSaving(true);
    try {
      const embed = toEmbedUrl(rawUrl);
      const wasLive = !row.is_live; // before this save context
      const payload: Partial<LiveRow> = {
        is_live: row.is_live,
        title: row.title,
        embed_url: embed,
        notice: row.notice,
        vod_url: row.vod_url,
        vod_video_id: row.vod_video_id,
      };
      // Auto-set started_at when going live, ended_at when going off
      if (row.is_live && !row.started_at) {
        (payload as { started_at?: string }).started_at = new Date().toISOString();
      }
      if (!row.is_live && row.started_at && !row.ended_at) {
        (payload as { ended_at?: string }).ended_at = new Date().toISOString();
      }

      const { error } = await supabase
        .from("live_settings" as never)
        .update(payload as never)
        .eq("id", row.id);
      if (error) throw error;
      toast({ title: "저장 완료", description: "라이브 설정이 업데이트되었습니다." });
      setRow((prev) => (prev ? { ...prev, embed_url: embed } : prev));
    } catch (e) {
      console.error(e);
      toast({ title: "저장 실패", description: "잠시 후 다시 시도해주세요.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-12 flex justify-center">
          <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!row) {
    return (
      <Card>
        <CardContent className="p-12 text-center text-muted-foreground">
          라이브 설정 데이터를 찾을 수 없습니다.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-primary" />
          라이브 강의 관리
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/40 border border-border">
          <div>
            <Label className="text-base font-semibold">라이브 ON/OFF</Label>
            <p className="text-sm text-muted-foreground">활성화하면 회원 전용 라이브 페이지에 표시되고 알림 팝업이 나타납니다.</p>
          </div>
          <Switch
            checked={row.is_live}
            onCheckedChange={(v) => update({ is_live: v })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="live-title">라이브 제목</Label>
          <Input
            id="live-title"
            value={row.title}
            onChange={(e) => update({ title: e.target.value })}
            placeholder="예: ChatGPT 활용 실전 라이브"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="live-url">YouTube Live URL</Label>
          <Input
            id="live-url"
            value={rawUrl}
            onChange={(e) => setRawUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=... 또는 https://youtu.be/..."
          />
          <p className="text-xs text-muted-foreground">
            일반 YouTube/youtu.be/live URL을 입력하면 자동으로 임베드 URL로 변환됩니다.
            저장 후 적용된 URL: <code className="text-foreground">{toEmbedUrl(rawUrl) || "—"}</code>
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="live-notice">공지 문구</Label>
          <Textarea
            id="live-notice"
            value={row.notice}
            onChange={(e) => update({ notice: e.target.value })}
            placeholder="예: 라이브 중 질문은 댓글이 아닌 별도 폼으로 받습니다."
            rows={3}
          />
        </div>

        <div className="border-t border-border pt-4 space-y-2">
          <Label className="text-sm font-semibold">라이브 종료 후 VOD 연결 (선택)</Label>
          <p className="text-xs text-muted-foreground">라이브 종료 시 회원이 다시보기를 시청할 수 있도록 영상을 연결하세요.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="vod-video-id" className="text-xs">사이트 내 영상 ID</Label>
              <Input
                id="vod-video-id"
                value={row.vod_video_id ?? ""}
                onChange={(e) => update({ vod_video_id: e.target.value || null })}
                placeholder="videos 테이블 UUID"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="vod-url" className="text-xs">또는 외부 VOD URL</Label>
              <Input
                id="vod-url"
                value={row.vod_url ?? ""}
                onChange={(e) => update({ vod_url: e.target.value || null })}
                placeholder="https://..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            저장
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
