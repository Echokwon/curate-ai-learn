import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { BlogRichEditor } from "@/components/blog/BlogRichEditor";
import { ArrowLeft, Save } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

export default function CeoColumnWrite() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEditMode = !!id;
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [publishedAt, setPublishedAt] = useState(new Date().toISOString().split("T")[0]);
  const [isLoadingPost, setIsLoadingPost] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Load existing post in edit mode
  useEffect(() => {
    if (isEditMode && id) {
      setIsLoadingPost(true);
      supabase
        .from("news")
        .select("*")
        .eq("id", id)
        .single()
        .then(({ data, error }) => {
          if (!error && data) {
            setTitle(data.title);
            setContent(data.content || "");
            setFacebookUrl(data.source_url || "");
            if (data.published_at) setPublishedAt(String(data.published_at).slice(0, 10));
          }
          setIsLoadingPost(false);
        });
    }
  }, [id, isEditMode]);

  const generateSummary = (htmlContent: string): string => {
    const div = document.createElement("div");
    div.innerHTML = htmlContent;
    const text = div.textContent || div.innerText || "";
    return text.slice(0, 150).trim() + (text.length > 150 ? "..." : "");
  };

  const extractThumbnail = (htmlContent: string): string | undefined => {
    const match = htmlContent.match(/<img[^>]+src="([^">]+)"/);
    return match?.[1];
  };

  const handleSave = async () => {
    if (!title.trim()) {
      toast({ title: "제목을 입력해주세요.", variant: "destructive" });
      return;
    }

    setIsSaving(true);
    try {
      const summary = generateSummary(content);
      const newsData = {
        title: title.trim(),
        summary,
        content,
        content_points: [] as string[],
        thumbnail_url: extractThumbnail(content) || null,
        topic: "generative_ai" as const,
        difficulty: "입문" as const,
        // Editing keeps the original date; a new column is dated today.
        published_at: publishedAt,
        read_time_minutes: Math.max(1, Math.ceil((content.length || 0) / 500)),
        source_name: "권재진 CEO",
        source_url: facebookUrl.trim() || null,
        kaec_comment_importance: "",
        kaec_comment_impact: "",
        kaec_comment_action: "",
        display_tab: "ceo_column" as const,
        source_type: "kaec_pick",
      };

      if (isEditMode && id) {
        const { error } = await supabase.from("news").update(newsData).eq("id", id);
        if (error) throw error;
        toast({ title: "칼럼이 수정되었습니다." });
      } else {
        const { error } = await supabase.from("news").insert(newsData);
        if (error) throw error;
        toast({ title: "칼럼이 등록되었습니다." });
      }

      queryClient.invalidateQueries({ queryKey: ["news"] });
      queryClient.invalidateQueries({ queryKey: ["admin-news"] });
      navigate("/cms?tab=ceo");
    } catch (error) {
      console.error("Save error:", error);
      toast({
        title: "저장 실패",
        description: error instanceof Error ? error.message : (error as { message?: string })?.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingPost) {
    return (
      <Layout>
        <div className="container-kaec py-12">
          <Skeleton className="h-12 w-2/3 mb-8" />
          <Skeleton className="h-[500px] w-full" />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{isEditMode ? "칼럼 수정" : "CEO 칼럼 작성"} | 한국AI에듀센터</title>
      </Helmet>

      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b">
        <div className="container-kaec py-3 flex items-center justify-between gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate("/cms?tab=ceo")} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            관리자 화면으로
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="gap-2">
            <Save className="h-4 w-4" />
            {isSaving ? "저장 중..." : "저장"}
          </Button>
        </div>
      </div>

      <div className="py-8 md:py-12 bg-muted/20 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="칼럼 제목을 입력하세요"
            className="text-2xl md:text-3xl font-bold border-0 border-b rounded-none bg-transparent px-0 py-4 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50"
          />
          <div className="mt-5 space-y-2">
            <label htmlFor="facebook-url" className="text-sm font-medium text-foreground">
              페이스북 원문 주소 <span className="font-normal text-muted-foreground">(선택)</span>
            </label>
            <Input
              id="facebook-url"
              type="url"
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              placeholder="https://www.facebook.com/..."
            />
            <p className="text-xs text-muted-foreground">
              페이스북 게시물의 공유 링크를 붙여 넣으면 칼럼 하단에 ‘페이스북 원문 보기’ 버튼이 표시됩니다.
            </p>
          </div>
          <div className="mt-6">
            <BlogRichEditor
              content={content}
              onChange={setContent}
              placeholder="칼럼 내용을 작성하세요. 이미지는 Ctrl+V로 붙여넣거나 툴바에서 업로드할 수 있습니다."
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
