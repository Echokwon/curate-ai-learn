import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { catLabel } from "@/data/promptLibraryData";
import { toast } from "sonner";
import type { Prompt } from "@/data/promptLibraryData";

interface PromptAddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (prompt: Prompt) => void;
}

export function PromptAddModal({ open, onOpenChange, onAdd }: PromptAddModalProps) {
  const [title, setTitle] = useState("");
  const [cat, setCat] = useState("writing");
  const [desc, setDesc] = useState("");
  const [promptText, setPromptText] = useState("");
  const [tagsStr, setTagsStr] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !promptText.trim()) {
      toast.error("제목과 프롬프트를 입력해주세요!");
      return;
    }
    const tags = tagsStr.split(",").map((t) => t.trim()).filter(Boolean);
    onAdd({
      id: Date.now(),
      title: title.trim(),
      cat,
      desc: desc.trim() || "직접 등록한 프롬프트",
      prompt: promptText.trim(),
      tags,
      likes: 0,
    });
    setTitle("");
    setCat("writing");
    setDesc("");
    setPromptText("");
    setTagsStr("");
    onOpenChange(false);
    toast.success("프롬프트가 등록되었습니다!");
  };

  const categories = Object.entries(catLabel).filter(([k]) => k !== "other").concat([["other", "기타"]]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border text-foreground max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl">새 프롬프트 등록</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            나만의 실전 프롬프트를 공유해보세요.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <label className="block font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">제목</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 전문적인 이메일 작성"
              className="bg-background border-border text-foreground focus:border-primary"
            />
          </div>
          <div>
            <label className="block font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">카테고리</label>
            <select
              value={cat}
              onChange={(e) => setCat(e.target.value)}
              className="w-full bg-background border border-border text-foreground px-3 py-2 text-sm rounded-md focus:border-primary outline-none"
            >
              {categories.map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">설명</label>
            <Input
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="어떤 상황에서 유용한 프롬프트인가요?"
              className="bg-background border-border text-foreground focus:border-primary"
            />
          </div>
          <div>
            <label className="block font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">프롬프트 본문</label>
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              rows={5}
              placeholder="실제 프롬프트를 입력하세요. [변수]는 대괄호로 표시하세요."
              className="w-full bg-background border border-border text-foreground px-3 py-2 text-sm rounded-md focus:border-primary outline-none resize-y"
            />
          </div>
          <div>
            <label className="block font-mono text-[0.65rem] tracking-[0.15em] uppercase text-muted-foreground mb-1.5">태그 (쉼표로 구분)</label>
            <Input
              value={tagsStr}
              onChange={(e) => setTagsStr(e.target.value)}
              placeholder="예: 이메일, 비즈니스, 공식"
              className="bg-background border-border text-foreground focus:border-primary"
            />
          </div>
          <Button
            onClick={handleSubmit}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono font-bold tracking-wider uppercase"
          >
            라이브러리에 등록 →
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
