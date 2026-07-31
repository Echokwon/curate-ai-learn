import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, Loader2, Image as ImageIcon, Eye, EyeOff } from "lucide-react";
import {
  Infographic,
  useInfographics,
  useCreateInfographic,
  useUpdateInfographic,
  useDeleteInfographic,
} from "@/hooks/useInfographics";
import { useToast } from "@/hooks/use-toast";
import { ImageUpload } from "./ImageUpload";

const empty = {
  title: "",
  description: "",
  image_url: "",
  display_order: 0,
  is_visible: true,
};

export function InfographicsManager() {
  const { toast } = useToast();
  const { data: items = [], isLoading } = useInfographics();
  const create = useCreateInfographic();
  const update = useUpdateInfographic();
  const remove = useDeleteInfographic();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Infographic | null>(null);
  const [form, setForm] = useState({ ...empty });

  const reset = () => { setForm({ ...empty }); setEditing(null); };

  const openEdit = (it: Infographic) => {
    setEditing(it);
    setForm({
      title: it.title,
      description: it.description || "",
      image_url: it.image_url,
      display_order: it.display_order,
      is_visible: it.is_visible,
    });
    setOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.image_url) {
      toast({ title: "필수 정보 누락", description: "제목과 이미지는 필수입니다.", variant: "destructive" });
      return;
    }
    const payload = {
      title: form.title,
      description: form.description || null,
      image_url: form.image_url,
      display_order: form.display_order,
      is_visible: form.is_visible,
    };
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...payload });
        toast({ title: "수정 완료" });
      } else {
        await create.mutateAsync(payload);
        toast({ title: "추가 완료" });
      }
      setOpen(false); reset();
    } catch {
      toast({ title: "저장 실패", variant: "destructive" });
    }
  };

  const toggle = async (it: Infographic) => {
    await update.mutateAsync({ id: it.id, is_visible: !it.is_visible });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5 text-primary" />
            AI 인포그래픽스 ({items.length})
          </CardTitle>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset(); }}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" />인포그래픽 추가</Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editing ? "인포그래픽 수정" : "새 인포그래픽 추가"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label>제목 *</Label>
                  <Input value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="AI 트렌드 2026" />
                </div>
                <ImageUpload
                  value={form.image_url || null}
                  onChange={(url) => setForm((p) => ({ ...p, image_url: url || "" }))}
                  folder="infographics"
                  label="인포그래픽 이미지 *"
                />
                <div>
                  <Label>설명</Label>
                  <Textarea value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} rows={3} placeholder="인포그래픽에 대한 간단한 설명" />
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Label>정렬 순서</Label>
                    <Input type="number" value={form.display_order} onChange={(e) => setForm((p) => ({ ...p, display_order: parseInt(e.target.value) || 0 }))} />
                  </div>
                  <div className="flex items-center gap-2 pt-6">
                    <Switch checked={form.is_visible} onCheckedChange={(c) => setForm((p) => ({ ...p, is_visible: c }))} />
                    <Label>공개</Label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">취소</Button></DialogClose>
                <Button onClick={handleSave} disabled={create.isPending || update.isPending}>
                  {(create.isPending || update.isPending) && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  {editing ? "수정" : "추가"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-56 rounded-lg" />)}
            </div>
          ) : items.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">등록된 인포그래픽이 없습니다.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((it) => (
                <div key={it.id} className="rounded-lg border border-border bg-card overflow-hidden">
                  <img src={it.image_url} alt={it.title} className="w-full h-40 object-cover" />
                  <div className="p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-foreground line-clamp-1">{it.title}</h4>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${it.is_visible ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                        {it.is_visible ? "공개" : "비공개"}
                      </span>
                    </div>
                    {it.description && <p className="text-xs text-muted-foreground line-clamp-2">{it.description}</p>}
                    <div className="flex items-center justify-end gap-1 pt-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toggle(it)}>
                        {it.is_visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(it)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>인포그래픽 삭제</AlertDialogTitle>
                            <AlertDialogDescription>정말 삭제하시겠습니까?</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>취소</AlertDialogCancel>
                            <AlertDialogAction onClick={() => remove.mutate(it.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">삭제</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
