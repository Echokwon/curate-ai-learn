import { useState } from "react";
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useAllGlossary, type GlossaryTerm } from "@/hooks/useGlossary";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const empty = {
  term: "",
  slug: "",
  category: "기초",
  short_definition: "",
  long_definition: "",
  related_terms: "",
  is_published: true,
};

export const GlossaryManager = () => {
  const { data: terms = [], isLoading } = useAllGlossary();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [editing, setEditing] = useState<GlossaryTerm | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);

  const refresh = () => queryClient.invalidateQueries({ queryKey: ["glossary"] });

  const startCreate = () => {
    setForm(empty);
    setEditing(null);
    setCreating(true);
  };
  const startEdit = (t: GlossaryTerm) => {
    setForm({
      term: t.term,
      slug: t.slug,
      category: t.category,
      short_definition: t.short_definition,
      long_definition: t.long_definition ?? "",
      related_terms: t.related_terms.join(", "),
      is_published: t.is_published,
    });
    setEditing(t);
    setCreating(true);
  };

  const save = async () => {
    if (!form.term.trim() || !form.slug.trim() || !form.short_definition.trim()) {
      toast({ title: "필수값 누락", description: "용어/slug/짧은 설명은 필수입니다.", variant: "destructive" });
      return;
    }
    setBusy(true);
    const payload = {
      term: form.term.trim(),
      slug: form.slug.trim().toLowerCase().replace(/\s+/g, "-"),
      category: form.category.trim() || "기초",
      short_definition: form.short_definition.trim(),
      long_definition: form.long_definition.trim() || null,
      related_terms: form.related_terms
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      is_published: form.is_published,
    };
    const { error } = editing
      ? await supabase.from("glossary_terms").update(payload).eq("id", editing.id)
      : await supabase.from("glossary_terms").insert(payload);
    setBusy(false);
    if (error) {
      toast({ title: "저장 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: editing ? "수정 완료" : "추가 완료" });
    setCreating(false);
    setEditing(null);
    refresh();
  };

  const togglePublish = async (t: GlossaryTerm) => {
    const { error } = await supabase
      .from("glossary_terms")
      .update({ is_published: !t.is_published })
      .eq("id", t.id);
    if (error) {
      toast({ title: "변경 실패", description: error.message, variant: "destructive" });
      return;
    }
    refresh();
  };

  const remove = async (t: GlossaryTerm) => {
    if (!confirm(`"${t.term}" 용어를 삭제할까요?`)) return;
    const { error } = await supabase.from("glossary_terms").delete().eq("id", t.id);
    if (error) {
      toast({ title: "삭제 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "삭제 완료" });
    refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-foreground">AI 용어사전</h2>
          <p className="text-sm text-muted-foreground">총 {terms.length}개 용어</p>
        </div>
        <Button onClick={startCreate} className="bg-primary text-white hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-1" />
          용어 추가
        </Button>
      </div>

      {creating && (
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-bold text-foreground">{editing ? "용어 수정" : "새 용어 추가"}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input
              placeholder="용어 (예: LLM)"
              value={form.term}
              onChange={(e) => setForm({ ...form, term: e.target.value })}
            />
            <Input
              placeholder="slug (예: llm)"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
            />
            <Input
              placeholder="카테고리 (기초, 실무, 심화, 도구...)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <Textarea
            placeholder="짧은 정의 (1~2문장)"
            value={form.short_definition}
            onChange={(e) => setForm({ ...form, short_definition: e.target.value })}
            rows={2}
          />
          <Textarea
            placeholder="자세한 설명 (선택)"
            value={form.long_definition}
            onChange={(e) => setForm({ ...form, long_definition: e.target.value })}
            rows={4}
          />
          <Input
            placeholder="관련 용어 (쉼표로 구분)"
            value={form.related_terms}
            onChange={(e) => setForm({ ...form, related_terms: e.target.value })}
          />
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />
              공개
            </label>
            <div className="flex-1" />
            <Button variant="outline" onClick={() => setCreating(false)} disabled={busy}>
              취소
            </Button>
            <Button onClick={save} disabled={busy}>
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : "저장"}
            </Button>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {terms.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-4"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-foreground">{t.term}</span>
                  <Badge variant="outline" className="text-[10px]">{t.category}</Badge>
                  {!t.is_published && <Badge variant="secondary" className="text-[10px]">비공개</Badge>}
                </div>
                <p className="text-xs text-muted-foreground line-clamp-1">{t.short_definition}</p>
              </div>
              <div className="flex gap-1 shrink-0">
                <Button size="sm" variant="ghost" onClick={() => togglePublish(t)}>
                  {t.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => startEdit(t)}>
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => remove(t)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
