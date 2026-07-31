import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useCourses, type CourseRow, type CourseFeature, type CourseCurriculumItem } from "@/hooks/useCourses";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff, GripVertical } from "lucide-react";

const ICON_OPTIONS = ["Lightbulb", "TrendingUp", "Globe", "UserCheck", "Sparkles", "Award", "Bot", "Rocket", "Star", "Target", "Zap", "Heart", "Shield", "BookOpen"];

type EditableCourse = Omit<CourseRow, "id"> & { id?: string };

const blankCourse: EditableCourse = {
  slug: "",
  title: "",
  subtitle: "",
  open_date: "",
  period: "",
  schedule: "",
  seats: "",
  total_weeks: 0,
  total_hours: "",
  time: "",
  location: "한국AI에듀센터",
  features: [],
  curriculum: [],
  is_visible: true,
  display_order: 0,
};

export const CourseManager = () => {
  const { toast } = useToast();
  const qc = useQueryClient();
  const { data: courses = [], isLoading } = useCourses(true);
  const [editing, setEditing] = useState<EditableCourse | null>(null);
  const [saving, setSaving] = useState(false);

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["courses"] });
    qc.invalidateQueries({ queryKey: ["course"] });
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.slug.trim() || !editing.title.trim()) {
      toast({ title: "필수 정보 누락", description: "슬러그와 제목은 필수입니다.", variant: "destructive" });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        slug: editing.slug.trim(),
        title: editing.title,
        subtitle: editing.subtitle,
        open_date: editing.open_date,
        period: editing.period,
        schedule: editing.schedule,
        seats: editing.seats,
        total_weeks: Number(editing.total_weeks) || 0,
        total_hours: editing.total_hours,
        time: editing.time,
        location: editing.location,
        features: editing.features as any,
        curriculum: editing.curriculum as any,
        is_visible: editing.is_visible,
        display_order: Number(editing.display_order) || 0,
      };
      if (editing.id) {
        const { error } = await supabase.from("courses").update(payload).eq("id", editing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("courses").insert(payload);
        if (error) throw error;
      }
      toast({ title: "저장 완료", description: "교육과정이 저장되었습니다." });
      refresh();
      setEditing(null);
    } catch (e: any) {
      toast({ title: "저장 실패", description: e.message ?? String(e), variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (error) {
      toast({ title: "삭제 실패", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "삭제 완료" });
    refresh();
  };

  const toggleVisible = async (c: CourseRow) => {
    const { error } = await supabase.from("courses").update({ is_visible: !c.is_visible }).eq("id", c.id);
    if (error) {
      toast({ title: "변경 실패", description: error.message, variant: "destructive" });
      return;
    }
    refresh();
  };

  // -------- features helpers --------
  const updateFeature = (idx: number, patch: Partial<CourseFeature>) => {
    if (!editing) return;
    const next = [...editing.features];
    next[idx] = { ...next[idx], ...patch };
    setEditing({ ...editing, features: next });
  };
  const addFeature = () => {
    if (!editing) return;
    setEditing({ ...editing, features: [...editing.features, { icon: "Lightbulb", title: "", desc: "" }] });
  };
  const removeFeature = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, features: editing.features.filter((_, i) => i !== idx) });
  };

  // -------- curriculum helpers --------
  const updateWeek = (idx: number, patch: Partial<CourseCurriculumItem>) => {
    if (!editing) return;
    const next = [...editing.curriculum];
    next[idx] = { ...next[idx], ...patch };
    setEditing({ ...editing, curriculum: next });
  };
  const addWeek = () => {
    if (!editing) return;
    const week = (editing.curriculum[editing.curriculum.length - 1]?.week ?? 0) + 1;
    setEditing({
      ...editing,
      curriculum: [...editing.curriculum, { week, date: `${week}주차`, topic: "", detail: "" }],
    });
  };
  const removeWeek = (idx: number) => {
    if (!editing) return;
    setEditing({ ...editing, curriculum: editing.curriculum.filter((_, i) => i !== idx) });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>교육과정 관리</CardTitle>
          <Button onClick={() => setEditing({ ...blankCourse, display_order: courses.length + 1 })}>
            <Plus className="h-4 w-4 mr-2" /> 새 과정 추가
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-muted-foreground text-sm">불러오는 중...</div>
        ) : courses.length === 0 ? (
          <div className="text-muted-foreground text-sm">등록된 교육과정이 없습니다.</div>
        ) : (
          <div className="space-y-3">
            {courses.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-4 border rounded-lg bg-card">
                <GripVertical className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-foreground">{c.title}</span>
                    <Badge variant="outline" className="text-xs">/{c.slug}</Badge>
                    {!c.is_visible && <Badge variant="secondary" className="text-xs">숨김</Badge>}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                    {c.open_date} · {c.period} · {c.schedule}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => toggleVisible(c)}>
                  {c.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setEditing(c)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>이 교육과정을 삭제할까요?</AlertDialogTitle>
                      <AlertDialogDescription>
                        '{c.title}' 과정이 영구적으로 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>취소</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleDelete(c.id)}>삭제</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ))}
          </div>
        )}

        {/* Edit Dialog */}
        <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editing?.id ? "교육과정 수정" : "새 교육과정 추가"}</DialogTitle>
            </DialogHeader>
            {editing && (
              <div className="space-y-5 py-2">
                {/* Basic */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <Label>슬러그 (URL)</Label>
                    <Input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="ai-ceo" />
                  </div>
                  <div>
                    <Label>정렬 순서</Label>
                    <Input type="number" value={editing.display_order} onChange={(e) => setEditing({ ...editing, display_order: Number(e.target.value) })} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>제목</Label>
                    <Input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <Label>부제 (줄바꿈 가능)</Label>
                    <Textarea rows={2} value={editing.subtitle} onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })} />
                  </div>
                  <div>
                    <Label>개강일</Label>
                    <Input value={editing.open_date} onChange={(e) => setEditing({ ...editing, open_date: e.target.value })} />
                  </div>
                  <div>
                    <Label>교육기간</Label>
                    <Input value={editing.period} onChange={(e) => setEditing({ ...editing, period: e.target.value })} />
                  </div>
                  <div>
                    <Label>일정</Label>
                    <Input value={editing.schedule} onChange={(e) => setEditing({ ...editing, schedule: e.target.value })} />
                  </div>
                  <div>
                    <Label>모집인원</Label>
                    <Input value={editing.seats} onChange={(e) => setEditing({ ...editing, seats: e.target.value })} />
                  </div>
                  <div>
                    <Label>총 주차</Label>
                    <Input type="number" value={editing.total_weeks} onChange={(e) => setEditing({ ...editing, total_weeks: Number(e.target.value) })} />
                  </div>
                  <div>
                    <Label>총 시간</Label>
                    <Input value={editing.total_hours} onChange={(e) => setEditing({ ...editing, total_hours: e.target.value })} />
                  </div>
                  <div>
                    <Label>시간대</Label>
                    <Input value={editing.time} onChange={(e) => setEditing({ ...editing, time: e.target.value })} />
                  </div>
                  <div>
                    <Label>장소</Label>
                    <Input value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Switch checked={editing.is_visible} onCheckedChange={(v) => setEditing({ ...editing, is_visible: v })} />
                  <Label>공개 (사용자에게 표시)</Label>
                </div>

                {/* Features */}
                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base">핵심 특징</Label>
                    <Button type="button" variant="outline" size="sm" onClick={addFeature}>
                      <Plus className="h-3 w-3 mr-1" /> 특징 추가
                    </Button>
                  </div>
                  {editing.features.map((f, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2 p-3 border rounded-md bg-muted/30">
                      <select
                        className="col-span-3 px-2 py-1 text-sm border rounded bg-background"
                        value={f.icon}
                        onChange={(e) => updateFeature(i, { icon: e.target.value })}
                      >
                        {ICON_OPTIONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                      </select>
                      <Input className="col-span-9" placeholder="제목" value={f.title} onChange={(e) => updateFeature(i, { title: e.target.value })} />
                      <Textarea className="col-span-11" rows={2} placeholder="설명" value={f.desc} onChange={(e) => updateFeature(i, { desc: e.target.value })} />
                      <Button type="button" variant="ghost" size="sm" className="col-span-1 text-destructive" onClick={() => removeFeature(i)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Curriculum */}
                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base">커리큘럼</Label>
                    <Button type="button" variant="outline" size="sm" onClick={addWeek}>
                      <Plus className="h-3 w-3 mr-1" /> 회차 추가
                    </Button>
                  </div>
                  {editing.curriculum.map((w, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2 p-3 border rounded-md bg-muted/30">
                      <Input className="col-span-2" type="number" placeholder="회차" value={w.week} onChange={(e) => updateWeek(i, { week: Number(e.target.value) })} />
                      <Input className="col-span-3" placeholder="날짜/주차" value={w.date} onChange={(e) => updateWeek(i, { date: e.target.value })} />
                      <Input className="col-span-7" placeholder="주제" value={w.topic} onChange={(e) => updateWeek(i, { topic: e.target.value })} />
                      <Textarea className="col-span-11" rows={2} placeholder="세부내용" value={w.detail} onChange={(e) => updateWeek(i, { detail: e.target.value })} />
                      <Button type="button" variant="ghost" size="sm" className="col-span-1 text-destructive" onClick={() => removeWeek(i)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditing(null)} disabled={saving}>취소</Button>
              <Button onClick={handleSave} disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                저장
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};
