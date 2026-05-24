import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, ExternalLink, Sparkles, Bot, Loader2, Newspaper, Video as VideoIcon, Search, ArrowUpDown, ArrowUp, ArrowDown, Award, Megaphone, BookOpen, Users, Mail, Image as ImageIcon, MessageSquare, BookMarked, GraduationCap, Radio } from "lucide-react";
import { InfographicsManager } from "@/components/cms/InfographicsManager";
import { CourseManager } from "@/components/cms/CourseManager";
import { LiveManager } from "@/components/cms/LiveManager";
import { ReviewsManager } from "@/components/cms/ReviewsManager";
import { GlossaryManager } from "@/components/cms/GlossaryManager";
import { UserManagement } from "@/components/admin/UserManagement";
import { useKaecPickVideos, useAiRecommendedVideos } from "@/hooks/useAiRecommendations";
import { getDifficultyColor, Video } from "@/hooks/useVideos";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { NewsManager } from "@/components/cms/NewsManager";
import { RecordsManager } from "@/components/cms/RecordsManager";
import { SponsorManager } from "@/components/cms/SponsorManager";
import { BlogManager } from "@/components/cms/BlogManager";
import { NewsletterManager } from "@/components/cms/NewsletterManager";
import { useAllNews } from "@/hooks/useNewsAdmin";
import { useAllBlogPosts } from "@/hooks/useBlog";

const difficulties = ["입문", "기초", "실전", "심화"] as const;

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  return match ? match[1] : null;
}

type SortField = "title" | "difficulty" | "channelName" | "duration" | null;
type SortDirection = "asc" | "desc";

const difficultyOrder = ["입문", "기초", "실전", "심화"];

const CmsDashboard = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [mainTab, setMainTab] = useState<"videos" | "news" | "records" | "sponsors" | "blog" | "users" | "newsletter" | "infographics" | "reviews" | "glossary" | "courses" | "live">("videos");
  const [activeVideoTab, setActiveVideoTab] = useState<"kaec" | "ai">("kaec");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isFetchingMetadata, setIsFetchingMetadata] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<SortField>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const jobTagOptions = ["직장인", "자영업", "교육자", "학생", "프리랜서", "부모/아이"];
  const purposeTagOptions = ["업무", "학습", "돈", "취미"];

  const [newVideo, setNewVideo] = useState({
    youtubeUrl: "",
    title: "",
    channelName: "",
    duration: "",
    durationSeconds: 0,
    difficulty: "입문" as Video["difficulty"],
    jobTags: [] as string[],
    purposeTags: [] as string[],
  });
  const [metadataFetched, setMetadataFetched] = useState(false);

  const { data: kaecVideos = [], isLoading: kaecLoading } = useKaecPickVideos(100);
  const { data: aiVideos = [], isLoading: aiLoading } = useAiRecommendedVideos(100);
  const { data: newsList = [] } = useAllNews();
  const { data: blogPosts = [] } = useAllBlogPosts();

  const rawVideos = activeVideoTab === "kaec" ? kaecVideos : aiVideos;
  const isLoading = activeVideoTab === "kaec" ? kaecLoading : aiLoading;

  // Filter and sort videos
  const videos = rawVideos
    .filter((video) => {
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      return (
        video.title.toLowerCase().includes(query) ||
        video.channelName.toLowerCase().includes(query) ||
        video.toolTags.some(tag => tag.toLowerCase().includes(query)) ||
        video.difficulty.toLowerCase().includes(query)
      );
    })
    .sort((a, b) => {
      if (!sortField) return 0;
      
      let comparison = 0;
      switch (sortField) {
        case "title":
          comparison = a.title.localeCompare(b.title, "ko");
          break;
        case "difficulty":
          comparison = difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty);
          break;
        case "channelName":
          comparison = a.channelName.localeCompare(b.channelName, "ko");
          break;
        case "duration":
          comparison = (a.durationSeconds || 0) - (b.durationSeconds || 0);
          break;
      }
      
      return sortDirection === "asc" ? comparison : -comparison;
    });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortDirection === "asc") {
        setSortDirection("desc");
      } else {
        setSortField(null);
        setSortDirection("asc");
      }
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4 ml-1 opacity-50" />;
    }
    return sortDirection === "asc" 
      ? <ArrowUp className="h-4 w-4 ml-1" />
      : <ArrowDown className="h-4 w-4 ml-1" />;
  };

  const fetchYouTubeMetadata = async (url: string) => {
    const videoId = extractYouTubeId(url);
    if (!videoId) return;

    setIsFetchingMetadata(true);
    try {
      const { data, error } = await supabase.functions.invoke('fetch-youtube-metadata', {
        body: { url }
      });

      if (error) throw error;

      if (data?.success && data.data) {
        setNewVideo(prev => ({
          ...prev,
          title: data.data.title || prev.title,
          channelName: data.data.channelName || prev.channelName,
          duration: data.data.duration || prev.duration,
          durationSeconds: data.data.durationSeconds || 0,
        }));
        setMetadataFetched(true);
        
        if (!data.data.needsManualInput) {
          toast({
            title: "메타데이터 로드 완료",
            description: "YouTube에서 영상 정보를 가져왔습니다.",
          });
        }
      }
    } catch (error) {
      console.error("Fetch metadata error:", error);
      toast({
        title: "메타데이터 로드 실패",
        description: "영상 정보를 가져오지 못했습니다. 수동으로 입력해주세요.",
        variant: "destructive",
      });
    } finally {
      setIsFetchingMetadata(false);
    }
  };

  const handleUrlChange = (url: string) => {
    setNewVideo(prev => ({ ...prev, youtubeUrl: url }));
    setMetadataFetched(false);
    
    // Auto-fetch metadata when valid URL is entered
    const videoId = extractYouTubeId(url);
    if (videoId) {
      fetchYouTubeMetadata(url);
    }
  };

  const handleAddVideo = async () => {
    if (!newVideo.youtubeUrl) {
      toast({
        title: "필수 정보 누락",
        description: "유튜브 URL은 필수입니다.",
        variant: "destructive",
      });
      return;
    }

    const videoId = extractYouTubeId(newVideo.youtubeUrl);
    if (!videoId) {
      toast({
        title: "잘못된 URL",
        description: "유효한 유튜브 URL을 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    setIsAdding(true);
    try {
      const { error } = await supabase.from("videos").insert({
        source_type: "kaec_pick",
        title: newVideo.title || "제목 없음",
        youtube_url: newVideo.youtubeUrl,
        youtube_id: videoId,
        channel_name: newVideo.channelName || "Unknown",
        duration: newVideo.duration || "0:00",
        duration_seconds: newVideo.durationSeconds || null,
        difficulty: newVideo.difficulty,
        thumbnail_url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        summary: "",
        kaec_commentary: "",
        tool_tags: [],
        purpose_tags: newVideo.purposeTags,
        job_tags: newVideo.jobTags,
      });

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["videos"] });
      toast({
        title: "영상 추가 완료",
        description: "새 영상이 성공적으로 추가되었습니다.",
      });
      setIsAddDialogOpen(false);
      setNewVideo({
        youtubeUrl: "",
        title: "",
        channelName: "",
        duration: "",
        durationSeconds: 0,
        difficulty: "입문" as Video["difficulty"],
        jobTags: [],
        purposeTags: [],
      });
      setMetadataFetched(false);
    } catch (error) {
      console.error("Add video error:", error);
      toast({
        title: "추가 실패",
        description: "영상 추가 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteVideo = async (id: string) => {
    setDeletingId(id);
    try {
      const { error } = await supabase.from("videos").delete().eq("id", id);

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["videos"] });
      toast({
        title: "삭제 완료",
        description: "영상이 성공적으로 삭제되었습니다.",
      });
    } catch (error) {
      console.error("Delete video error:", error);
      toast({
        title: "삭제 실패",
        description: "영상 삭제 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-muted/30">
        {/* Header */}
        <div className="gradient-navy py-8">
          <div className="container-kaec">
            <h1 className="text-3xl font-bold text-white mb-2">관리자 대시보드</h1>
            <p className="text-white/80">교육과정·AI 소식·CEO 칼럼·교육실적·인포그래픽 등 모든 콘텐츠를 한곳에서 관리합니다.</p>
          </div>
        </div>

        <div className="container-kaec py-8">
          {/* Main Tabs */}
          <Tabs value={mainTab} onValueChange={(v) => setMainTab(v as typeof mainTab)} className="space-y-6">
            <TabsList className="grid w-full grid-cols-12 max-w-6xl">
              <TabsTrigger value="videos" className="gap-2">
                <VideoIcon className="h-4 w-4" />
                영상
              </TabsTrigger>
              <TabsTrigger value="courses" className="gap-2">
                <GraduationCap className="h-4 w-4" />
                교육과정
              </TabsTrigger>
              <TabsTrigger value="live" className="gap-2">
                <Radio className="h-4 w-4" />
                라이브
              </TabsTrigger>
              <TabsTrigger value="news" className="gap-2">
                <Newspaper className="h-4 w-4" />
                뉴스
              </TabsTrigger>
              <TabsTrigger value="blog" className="gap-2">
                <BookOpen className="h-4 w-4" />
                가이드
              </TabsTrigger>
              <TabsTrigger value="records" className="gap-2">
                <Award className="h-4 w-4" />
                실적
              </TabsTrigger>
              <TabsTrigger value="infographics" className="gap-2">
                <ImageIcon className="h-4 w-4" />
                인포그래픽
              </TabsTrigger>
              <TabsTrigger value="reviews" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                후기
              </TabsTrigger>
              <TabsTrigger value="glossary" className="gap-2">
                <BookMarked className="h-4 w-4" />
                용어사전
              </TabsTrigger>
              <TabsTrigger value="sponsors" className="gap-2">
                <Megaphone className="h-4 w-4" />
                스폰서
              </TabsTrigger>
              <TabsTrigger value="newsletter" className="gap-2">
                <Mail className="h-4 w-4" />
                뉴스레터
              </TabsTrigger>
              <TabsTrigger value="users" className="gap-2">
                <Users className="h-4 w-4" />
                유저
              </TabsTrigger>
            </TabsList>

            <TabsContent value="videos" className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  울산AI Pick
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-accent" />
                  <span className="text-2xl font-bold">{kaecVideos.length}</span>
                  <span className="text-muted-foreground">개</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  AI 추천
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  <span className="text-2xl font-bold">{aiVideos.length}</span>
                  <span className="text-muted-foreground">개</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  AI News
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Newspaper className="h-5 w-5 text-emerald-500" />
                  <span className="text-2xl font-bold">{newsList.length}</span>
                  <span className="text-muted-foreground">개</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  AI 가이드
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold">{blogPosts.length}</span>
                  <span className="text-muted-foreground">개</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  전체 콘텐츠
                </CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-2xl font-bold">{kaecVideos.length + aiVideos.length + newsList.length + blogPosts.length}</span>
                <span className="text-muted-foreground ml-1">개</span>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button
                    variant={activeVideoTab === "kaec" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveVideoTab("kaec")}
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    울산AI Pick
                  </Button>
                  <Button
                    variant={activeVideoTab === "ai" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveVideoTab("ai")}
                  >
                    <Bot className="h-4 w-4 mr-2" />
                    AI 추천
                  </Button>
                </div>

                {activeVideoTab === "kaec" && (
                  <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        새 영상 추가
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>새 울산AI Pick 영상 추가</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <Label htmlFor="youtubeUrl">유튜브 URL *</Label>
                          <div className="relative">
                            <Input
                              id="youtubeUrl"
                              value={newVideo.youtubeUrl}
                              onChange={(e) => handleUrlChange(e.target.value)}
                              placeholder="https://www.youtube.com/watch?v=..."
                            />
                            {isFetchingMetadata && (
                              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
                            )}
                          </div>
                          {metadataFetched && newVideo.title && (
                            <p className="text-sm text-muted-foreground mt-1">
                              ✓ 메타데이터 로드됨
                            </p>
                          )}
                        </div>
                        
                        {metadataFetched && newVideo.title && (
                          <div className="rounded-lg border bg-muted/50 p-3 space-y-2">
                            <div className="flex items-start gap-3">
                              {extractYouTubeId(newVideo.youtubeUrl) && (
                                <img
                                  src={`https://img.youtube.com/vi/${extractYouTubeId(newVideo.youtubeUrl)}/mqdefault.jpg`}
                                  alt="Thumbnail"
                                  className="w-24 h-14 rounded object-cover"
                                />
                              )}
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-sm line-clamp-2">{newVideo.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  {newVideo.channelName} · {newVideo.duration}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        <div>
                          <Label>난이도 *</Label>
                          <Select
                            value={newVideo.difficulty}
                            onValueChange={(value) =>
                              setNewVideo((prev) => ({
                                ...prev,
                                difficulty: value as Video["difficulty"],
                              }))
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {difficulties.map((d) => (
                                <SelectItem key={d} value={d}>
                                  {d}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label>직업 태그</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {jobTagOptions.map((tag) => (
                              <Button
                                key={tag}
                                type="button"
                                variant={newVideo.jobTags.includes(tag) ? "default" : "outline"}
                                size="sm"
                                onClick={() => {
                                  setNewVideo((prev) => ({
                                    ...prev,
                                    jobTags: prev.jobTags.includes(tag)
                                      ? prev.jobTags.filter((t) => t !== tag)
                                      : [...prev.jobTags, tag],
                                  }));
                                }}
                              >
                                {tag}
                              </Button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label>목적 태그</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {purposeTagOptions.map((tag) => (
                              <Button
                                key={tag}
                                type="button"
                                variant={newVideo.purposeTags.includes(tag) ? "default" : "outline"}
                                size="sm"
                                onClick={() => {
                                  setNewVideo((prev) => ({
                                    ...prev,
                                    purposeTags: prev.purposeTags.includes(tag)
                                      ? prev.purposeTags.filter((t) => t !== tag)
                                      : [...prev.purposeTags, tag],
                                  }));
                                }}
                              >
                                {tag}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button variant="outline">취소</Button>
                        </DialogClose>
                        <Button onClick={handleAddVideo} disabled={isAdding}>
                          {isAdding ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Plus className="h-4 w-4 mr-2" />
                          )}
                          추가
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
              
              {/* Search Input */}
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="제목, 채널, 태그로 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-16 w-full" />
                  ))}
                </div>
              ) : videos.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  등록된 영상이 없습니다.
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[80px]">썸네일</TableHead>
                        <TableHead>
                          <button 
                            onClick={() => handleSort("title")}
                            className="flex items-center hover:text-foreground transition-colors"
                          >
                            제목
                            {getSortIcon("title")}
                          </button>
                        </TableHead>
                        <TableHead className="w-[100px]">
                          <button 
                            onClick={() => handleSort("difficulty")}
                            className="flex items-center hover:text-foreground transition-colors"
                          >
                            난이도
                            {getSortIcon("difficulty")}
                          </button>
                        </TableHead>
                        <TableHead className="w-[120px]">
                          <button 
                            onClick={() => handleSort("channelName")}
                            className="flex items-center hover:text-foreground transition-colors"
                          >
                            채널
                            {getSortIcon("channelName")}
                          </button>
                        </TableHead>
                        <TableHead className="w-[80px]">
                          <button 
                            onClick={() => handleSort("duration")}
                            className="flex items-center hover:text-foreground transition-colors"
                          >
                            시간
                            {getSortIcon("duration")}
                          </button>
                        </TableHead>
                        <TableHead className="w-[120px] text-right">액션</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {videos.map((video) => (
                        <TableRow key={video.id}>
                          <TableCell>
                            <img
                              src={video.thumbnailUrl}
                              alt={video.title}
                              className="w-16 h-10 object-cover rounded"
                            />
                          </TableCell>
                          <TableCell>
                            <div className="max-w-[300px]">
                              <p className="font-medium truncate">{video.title}</p>
                              <div className="flex gap-1 mt-1">
                                {video.toolTags.slice(0, 2).map((tag) => (
                                  <Badge key={tag} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={`${getDifficultyColor(video.difficulty)} text-white`}>
                              {video.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground truncate max-w-[120px]">
                            {video.channelName}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {video.duration}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center justify-end gap-1">
                              <a
                                href={video.youtubeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </a>
                              <Link to={`/video/${video.id}/edit`}>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Pencil className="h-4 w-4" />
                                </Button>
                              </Link>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                  >
                                    {deletingId === video.id ? (
                                      <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                      <Trash2 className="h-4 w-4" />
                                    )}
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>영상 삭제</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      정말 이 영상을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>취소</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteVideo(video.id)}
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
            </TabsContent>

            <TabsContent value="news">
              <NewsManager />
            </TabsContent>

            <TabsContent value="records">
              <RecordsManager />
            </TabsContent>

            <TabsContent value="infographics">
              <InfographicsManager />
            </TabsContent>

            <TabsContent value="sponsors">
              <SponsorManager />
            </TabsContent>

            <TabsContent value="blog">
              <BlogManager />
            </TabsContent>

            <TabsContent value="newsletter">
              <NewsletterManager />
            </TabsContent>

            <TabsContent value="reviews">
              <ReviewsManager />
            </TabsContent>

            <TabsContent value="glossary">
              <GlossaryManager />
            </TabsContent>

            <TabsContent value="users">
              <UserManagement />
            </TabsContent>

            <TabsContent value="courses">
              <CourseManager />
            </TabsContent>

            <TabsContent value="live">
              <LiveManager />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default CmsDashboard;
