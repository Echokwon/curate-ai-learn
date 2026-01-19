import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, ExternalLink, Loader2, Newspaper } from "lucide-react";
import { 
  useAllNews, 
  useAddNews, 
  useUpdateNews, 
  useDeleteNews, 
  type NewsFormData,
  type NewsDbItem,
  type NewsSourceType,
  dbToDifficulty 
} from "@/hooks/useNewsAdmin";
import { topicLabels, type NewsTopic, type NewsTab, type DifficultyLevel } from "@/data/dummyNews";

const difficulties: DifficultyLevel[] = ["입문", "기초", "실전", "심화"];
const tabs: { value: NewsTab; label: string }[] = [
  { value: "today", label: "오늘의 핵심" },
  { value: "weekly", label: "주간 정리" },
  { value: "tools", label: "툴/업데이트" },
];
const sourceTypes: { value: NewsSourceType; label: string }[] = [
  { value: "kaec_pick", label: "KAEC PICK" },
  { value: "ai_auto", label: "AI 추천" },
];

const topicOptions = Object.entries(topicLabels) as [NewsTopic, string][];

const emptyFormData: NewsFormData = {
  title: "",
  summary: "",
  content_points: ["", "", ""],
  thumbnail_url: "",
  topic: "generative_ai",
  difficulty: "기초",
  published_at: new Date().toISOString().split("T")[0],
  read_time_minutes: 3,
  source_name: "Tech News Desk",
  source_url: "",
  kaec_comment_importance: "",
  kaec_comment_impact: "",
  kaec_comment_action: "",
  display_tab: "today",
  source_type: "kaec_pick",
};

const tabColors: Record<NewsTab, string> = {
  today: "bg-primary/10 text-primary",
  weekly: "bg-amber-500/10 text-amber-600",
  tools: "bg-emerald-500/10 text-emerald-600",
};

export function NewsManager() {
  const { data: newsList = [], isLoading } = useAllNews();
  const addNews = useAddNews();
  const updateNews = useUpdateNews();
  const deleteNews = useDeleteNews();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsDbItem | null>(null);
  const [formData, setFormData] = useState<NewsFormData>(emptyFormData);

  const handleOpenAdd = () => {
    setFormData(emptyFormData);
    setEditingNews(null);
    setIsAddDialogOpen(true);
  };

  const handleOpenEdit = (news: NewsDbItem) => {
    setEditingNews(news);
    setFormData({
      title: news.title,
      summary: news.summary,
      content_points: news.content_points.length >= 3 
        ? news.content_points 
        : [...news.content_points, "", "", ""].slice(0, 3),
      thumbnail_url: news.thumbnail_url || "",
      topic: news.topic,
      difficulty: dbToDifficulty[news.difficulty],
      published_at: news.published_at,
      read_time_minutes: news.read_time_minutes,
      source_name: news.source_name,
      source_url: news.source_url || "",
      kaec_comment_importance: news.kaec_comment_importance,
      kaec_comment_impact: news.kaec_comment_impact,
      kaec_comment_action: news.kaec_comment_action,
      display_tab: news.display_tab,
      source_type: news.source_type || "kaec_pick",
    });
    setIsAddDialogOpen(true);
  };

  const handleSubmit = async () => {
    const data = {
      ...formData,
      content_points: formData.content_points.filter(p => p.trim() !== ""),
    };

    if (editingNews) {
      await updateNews.mutateAsync({ id: editingNews.id, formData: data });
    } else {
      await addNews.mutateAsync(data);
    }
    setIsAddDialogOpen(false);
    setEditingNews(null);
    setFormData(emptyFormData);
  };

  const handleDelete = async (id: string) => {
    await deleteNews.mutateAsync(id);
  };

  const updateContentPoint = (index: number, value: string) => {
    const updated = [...formData.content_points];
    updated[index] = value;
    setFormData(prev => ({ ...prev, content_points: updated }));
  };

  const isSubmitting = addNews.isPending || updateNews.isPending;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            AI News 관리
          </CardTitle>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleOpenAdd}>
                <Plus className="h-4 w-4 mr-2" />
                새 뉴스 추가
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingNews ? "뉴스 수정" : "새 뉴스 추가"}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 py-4">
                {/* Title */}
                <div>
                  <Label htmlFor="title">제목 *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="뉴스 제목"
                  />
                </div>

                {/* Summary */}
                <div>
                  <Label htmlFor="summary">요약 *</Label>
                  <Textarea
                    id="summary"
                    value={formData.summary}
                    onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                    placeholder="뉴스 요약 (1-2문장)"
                    rows={2}
                  />
                </div>

                {/* Content Points */}
                <div>
                  <Label>핵심 포인트 (최소 1개)</Label>
                  <div className="space-y-2 mt-1">
                    {[0, 1, 2].map((i) => (
                      <Input
                        key={i}
                        value={formData.content_points[i] || ""}
                        onChange={(e) => updateContentPoint(i, e.target.value)}
                        placeholder={`포인트 ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Topic & Difficulty & Tab */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>주제 *</Label>
                    <Select
                      value={formData.topic}
                      onValueChange={(v) => setFormData(prev => ({ ...prev, topic: v as NewsTopic }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {topicOptions.map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>난이도 *</Label>
                    <Select
                      value={formData.difficulty}
                      onValueChange={(v) => setFormData(prev => ({ ...prev, difficulty: v as DifficultyLevel }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {difficulties.map((d) => (
                          <SelectItem key={d} value={d}>{d}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>노출 탭 *</Label>
                    <Select
                      value={formData.display_tab}
                      onValueChange={(v) => setFormData(prev => ({ ...prev, display_tab: v as NewsTab }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {tabs.map((t) => (
                          <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Source Type */}
                <div>
                  <Label>출처 타입 *</Label>
                  <Select
                    value={formData.source_type}
                    onValueChange={(v) => setFormData(prev => ({ ...prev, source_type: v as NewsSourceType }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sourceTypes.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date & Read Time */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="published_at">발행일</Label>
                    <Input
                      id="published_at"
                      type="date"
                      value={formData.published_at}
                      onChange={(e) => setFormData(prev => ({ ...prev, published_at: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="read_time">읽기 시간 (분)</Label>
                    <Input
                      id="read_time"
                      type="number"
                      min={1}
                      value={formData.read_time_minutes}
                      onChange={(e) => setFormData(prev => ({ ...prev, read_time_minutes: parseInt(e.target.value) || 1 }))}
                    />
                  </div>
                </div>

                {/* Thumbnail & Source */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="thumbnail_url">썸네일 URL</Label>
                    <Input
                      id="thumbnail_url"
                      value={formData.thumbnail_url}
                      onChange={(e) => setFormData(prev => ({ ...prev, thumbnail_url: e.target.value }))}
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="source_name">출처명</Label>
                    <Input
                      id="source_name"
                      value={formData.source_name}
                      onChange={(e) => setFormData(prev => ({ ...prev, source_name: e.target.value }))}
                      placeholder="Tech News Desk"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="source_url">원문 링크</Label>
                  <Input
                    id="source_url"
                    value={formData.source_url}
                    onChange={(e) => setFormData(prev => ({ ...prev, source_url: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>

                {/* KAEC Comments */}
                <div className="border-t pt-4">
                  <Label className="text-base font-semibold mb-3 block">KAEC 코멘트</Label>
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="importance">왜 중요한가요? *</Label>
                      <Textarea
                        id="importance"
                        value={formData.kaec_comment_importance}
                        onChange={(e) => setFormData(prev => ({ ...prev, kaec_comment_importance: e.target.value }))}
                        placeholder="이 뉴스가 왜 중요한지 설명"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="impact">누구에게 영향이 있나요? *</Label>
                      <Textarea
                        id="impact"
                        value={formData.kaec_comment_impact}
                        onChange={(e) => setFormData(prev => ({ ...prev, kaec_comment_impact: e.target.value }))}
                        placeholder="영향을 받는 대상"
                        rows={2}
                      />
                    </div>
                    <div>
                      <Label htmlFor="action">지금 할 수 있는 행동 *</Label>
                      <Textarea
                        id="action"
                        value={formData.kaec_comment_action}
                        onChange={(e) => setFormData(prev => ({ ...prev, kaec_comment_action: e.target.value }))}
                        placeholder="독자가 지금 바로 할 수 있는 행동 1가지"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">취소</Button>
                </DialogClose>
                <Button onClick={handleSubmit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : editingNews ? (
                    <Pencil className="h-4 w-4 mr-2" />
                  ) : (
                    <Plus className="h-4 w-4 mr-2" />
                  )}
                  {editingNews ? "수정" : "추가"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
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
                  <TableHead className="w-[100px] text-right">액션</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {newsList.map((news) => (
                  <TableRow key={news.id}>
                    <TableCell>
                      <img
                        src={news.thumbnail_url || "/placeholder.svg"}
                        alt={news.title}
                        className="w-16 h-10 object-cover rounded"
                      />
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
                        {dbToDifficulty[news.difficulty]}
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
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleOpenEdit(news)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              {deleteNews.isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>뉴스 삭제</AlertDialogTitle>
                              <AlertDialogDescription>
                                정말 이 뉴스를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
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
