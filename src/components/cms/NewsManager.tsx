import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Plus, Pencil, Trash2, ExternalLink, Loader2, Newspaper, Sparkles, PenLine } from "lucide-react";
import { 
  useAllNews, 
  useAddNews, 
  useUpdateNews, 
  useDeleteNews, 
  type NewsFormData,
  type NewsDbItem,
} from "@/hooks/useNewsAdmin";
import { topicLabels, type NewsTab } from "@/data/dummyNews";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const tabs: { value: NewsTab; label: string }[] = [
  { value: "today", label: "오늘의 핵심" },
  { value: "weekly", label: "주간 정리" },
  { value: "tools", label: "툴/업데이트" },
  { value: "ceo_column", label: "CEO 칼럼" },
];

const tabColors: Record<NewsTab, string> = {
  today: "bg-primary/10 text-primary",
  weekly: "bg-amber-500/10 text-amber-600",
  tools: "bg-emerald-500/10 text-emerald-600",
  ceo_column: "bg-violet-500/10 text-violet-600",
};

export function NewsManager() {
  const { data: newsList = [], isLoading } = useAllNews();
  const addNews = useAddNews();
  const updateNews = useUpdateNews();
  const deleteNews = useDeleteNews();
  const { toast } = useToast();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newsUrl, setNewsUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleOpenAdd = () => {
    setNewsUrl("");
    setIsAddDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!newsUrl.trim()) {
      toast({
        title: "URL을 입력해주세요",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Call the edge function to scrape and process the news
      const { data, error } = await supabase.functions.invoke('scrape-news', {
        body: { url: newsUrl }
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to process news');
      }

      // Add the news to the database
      const newsData: NewsFormData = {
        title: data.data.title,
        summary: data.data.summary,
        content_points: data.data.content_points,
        thumbnail_url: data.data.thumbnail_url || "",
        topic: data.data.topic,
        difficulty: data.data.difficulty,
        published_at: data.data.published_at,
        read_time_minutes: data.data.read_time_minutes,
        source_name: data.data.source_name,
        source_url: data.data.source_url,
        kaec_comment_importance: data.data.kaec_comment_importance,
        kaec_comment_impact: data.data.kaec_comment_impact,
        kaec_comment_action: data.data.kaec_comment_action,
        display_tab: data.data.display_tab,
        source_type: data.data.source_type,
      };

      await addNews.mutateAsync(newsData);
      setIsAddDialogOpen(false);
      setNewsUrl("");
      
      toast({
        title: "뉴스가 추가되었습니다",
        description: newsData.title,
      });

    } catch (error) {
      console.error('Error processing news:', error);
      toast({
        title: "뉴스 처리 실패",
        description: error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteNews.mutateAsync(id);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            AI News 관리
          </CardTitle>

          <div className="flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link to="/news/ceo-column/write">
                <PenLine className="h-4 w-4 mr-2" />
                CEO 칼럼 작성
              </Link>
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleOpenAdd}>
                  <Plus className="h-4 w-4 mr-2" />
                  새 뉴스 추가
                </Button>
              </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI로 뉴스 추가
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <p className="text-sm text-muted-foreground">
                  뉴스 링크만 입력하면 AI가 자동으로 제목, 요약, 핵심 포인트를 생성합니다.
                </p>
                <Input
                  value={newsUrl}
                  onChange={(e) => setNewsUrl(e.target.value)}
                  placeholder="https://example.com/news-article"
                  disabled={isProcessing}
                />
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" disabled={isProcessing}>취소</Button>
                </DialogClose>
                <Button onClick={handleSubmit} disabled={isProcessing || !newsUrl.trim()}>
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      AI 분석 중...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      AI로 추가
                    </>
                  )}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : newsList.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            등록된 뉴스가 없습니다.
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">썸네일</TableHead>
                  <TableHead>제목</TableHead>
                  <TableHead className="w-[100px]">탭</TableHead>
                  <TableHead className="w-[80px]">주제</TableHead>
                  <TableHead className="w-[80px]">난이도</TableHead>
                  <TableHead className="w-[100px]">발행일</TableHead>
                  <TableHead className="w-[80px] text-right">액션</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {newsList.map((news) => (
                  <TableRow key={news.id}>
                    <TableCell>
                      {news.display_tab === 'ceo_column' ? (
                        <div className="w-16 h-10 rounded bg-muted flex items-center justify-center text-xs text-muted-foreground">칼럼</div>
                      ) : (
                        <img
                          src={news.thumbnail_url || "/placeholder.svg"}
                          alt={news.title}
                          className="w-16 h-10 object-cover rounded"
                        />
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium truncate max-w-[250px]">{news.title}</p>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={tabColors[news.display_tab]}>
                        {tabs.find(t => t.value === news.display_tab)?.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-xs">
                        {topicLabels[news.topic]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs">
                        {news.difficulty}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(news.published_at).toLocaleDateString("ko-KR")}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Link to={`/news/${news.id}`} target="_blank">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>뉴스 삭제</AlertDialogTitle>
                              <AlertDialogDescription>
                                "{news.title}"을(를) 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>취소</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(news.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                삭제
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
