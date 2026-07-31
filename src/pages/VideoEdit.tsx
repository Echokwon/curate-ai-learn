import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Save, Sparkles, Loader2, ExternalLink } from "lucide-react";
import { useVideo, Video } from "@/hooks/useVideos";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const difficulties = ["입문", "기초", "실전", "심화"] as const;

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s]+)/);
  return match ? match[1] : null;
}

function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

const VideoEdit = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: video, isLoading } = useVideo(id || "");

  const jobTagOptions = ["직장인", "자영업", "교육자", "학생", "프리랜서", "부모/아이"];

  const [formData, setFormData] = useState({
    title: "",
    youtubeUrl: "",
    channelName: "",
    duration: "",
    difficulty: "입문" as Video["difficulty"],
    summary: "",
    kaecCommentary: "",
    toolTags: [] as string[],
    purposeTags: [] as string[],
    jobTags: [] as string[],
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [thumbnailKey, setThumbnailKey] = useState(Date.now());

  useEffect(() => {
    if (video) {
      setFormData({
        title: video.title,
        youtubeUrl: video.youtubeUrl,
        channelName: video.channelName,
        duration: video.duration,
        difficulty: video.difficulty,
        summary: video.summary,
        kaecCommentary: video.kaecCommentary,
        toolTags: video.toolTags,
        purposeTags: video.purposeTags,
        jobTags: video.jobTags,
      });
    }
  }, [video]);

  const handleUrlChange = async (url: string) => {
    setFormData((prev) => ({ ...prev, youtubeUrl: url }));
    
    const videoId = extractYouTubeId(url);
    if (videoId && url !== video?.youtubeUrl) {
      setThumbnailKey(Date.now());
      toast({
        title: "영상 URL 변경됨",
        description: "저장 시 썸네일이 자동으로 업데이트됩니다.",
      });
    }
  };

  const handleGenerateSummary = async () => {
    if (!formData.title) {
      toast({
        title: "제목 필요",
        description: "AI 요약을 생성하려면 먼저 제목을 입력해주세요.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("summarize-video", {
        body: {
          title: formData.title,
          channelName: formData.channelName,
          difficulty: formData.difficulty,
        },
      });

      if (error) throw error;

      if (data?.success) {
        setFormData((prev) => ({
          ...prev,
          summary: data.summary || prev.summary,
          kaecCommentary: data.kaecCommentary || prev.kaecCommentary,
          toolTags: data.toolTags || prev.toolTags,
          purposeTags: data.purposeTags || prev.purposeTags,
        }));
        toast({
          title: "AI 요약 생성 완료",
          description: "영상 정보가 AI에 의해 자동 생성되었습니다.",
        });
      }
    } catch (error) {
      console.error("Generate summary error:", error);
      toast({
        title: "요약 생성 실패",
        description: "AI 요약 생성 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!id) return;

    setIsSaving(true);
    try {
      const videoId = extractYouTubeId(formData.youtubeUrl);
      const thumbnailUrl = videoId ? getYouTubeThumbnail(videoId) : video?.thumbnailUrl;

      const { error } = await supabase
        .from("videos")
        .update({
          title: formData.title,
          youtube_url: formData.youtubeUrl,
          youtube_id: videoId,
          channel_name: formData.channelName,
          duration: formData.duration,
          difficulty: formData.difficulty,
          summary: formData.summary,
          kaec_commentary: formData.kaecCommentary,
          tool_tags: formData.toolTags,
          purpose_tags: formData.purposeTags,
          job_tags: formData.jobTags,
          thumbnail_url: thumbnailUrl,
        })
        .eq("id", id);

      if (error) throw error;

      queryClient.invalidateQueries({ queryKey: ["videos"] });
      toast({
        title: "저장 완료",
        description: "영상 정보가 성공적으로 저장되었습니다.",
      });
      navigate(`/video/${id}`);
    } catch (error) {
      console.error("Save error:", error);
      toast({
        title: "저장 실패",
        description: "영상 정보 저장 중 오류가 발생했습니다.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const addTag = (type: "toolTags" | "purposeTags") => {
    if (!newTag.trim()) return;
    setFormData((prev) => ({
      ...prev,
      [type]: [...prev[type], newTag.trim()],
    }));
    setNewTag("");
  };

  const removeTag = (type: "toolTags" | "purposeTags", index: number) => {
    setFormData((prev) => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index),
    }));
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container-kaec py-8">
          <Skeleton className="h-8 w-48 mb-6" />
          <Skeleton className="h-96 w-full" />
        </div>
      </Layout>
    );
  }

  if (!video) {
    return (
      <Layout>
        <div className="container-kaec py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">영상을 찾을 수 없습니다</h1>
          <Link to="/">
            <Button>홈으로 돌아가기</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const previewVideoId = extractYouTubeId(formData.youtubeUrl);

  return (
    <Layout>
      <div className="min-h-screen bg-muted/30">
        {/* Header */}
        <div className="border-b bg-background">
          <div className="container-kaec py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link to={`/video/${id}`}>
                  <Button variant="ghost" size="sm">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    돌아가기
                  </Button>
                </Link>
                <h1 className="text-xl font-bold">영상 편집</h1>
              </div>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                저장
              </Button>
            </div>
          </div>
        </div>

        <div className="container-kaec py-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Form */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    기본 정보
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleGenerateSummary}
                      disabled={isGenerating}
                    >
                      {isGenerating ? (
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      AI 요약 생성
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="youtubeUrl">유튜브 URL *</Label>
                    <Input
                      id="youtubeUrl"
                      value={formData.youtubeUrl}
                      onChange={(e) => handleUrlChange(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      URL을 변경하면 썸네일이 자동으로 업데이트됩니다.
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="title">제목 *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="channelName">채널명</Label>
                      <Input
                        id="channelName"
                        value={formData.channelName}
                        onChange={(e) => setFormData((prev) => ({ ...prev, channelName: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">재생시간</Label>
                      <Input
                        id="duration"
                        value={formData.duration}
                        onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                        placeholder="10:30"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>난이도</Label>
                    <Select
                      value={formData.difficulty}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, difficulty: value as Video["difficulty"] }))}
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
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>콘텐츠 설명</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="summary">한 줄 요약</Label>
                    <Input
                      id="summary"
                      value={formData.summary}
                      onChange={(e) => setFormData((prev) => ({ ...prev, summary: e.target.value }))}
                    />
                  </div>

                  <div>
                    <Label htmlFor="kaecCommentary">KAEC 코멘터리</Label>
                    <Textarea
                      id="kaecCommentary"
                      value={formData.kaecCommentary}
                      onChange={(e) => setFormData((prev) => ({ ...prev, kaecCommentary: e.target.value }))}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>태그</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>직업 태그</Label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {jobTagOptions.map((tag) => (
                        <Button
                          key={tag}
                          variant={formData.jobTags.includes(tag) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            setFormData((prev) => ({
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
                    <Label>도구 태그</Label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {formData.toolTags.map((tag, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="cursor-pointer"
                          onClick={() => removeTag("toolTags", i)}
                        >
                          {tag} ×
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="새 태그 입력"
                        onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag("toolTags"))}
                      />
                      <Button variant="outline" onClick={() => addTag("toolTags")}>추가</Button>
                    </div>
                  </div>

                  <div>
                    <Label>목적 태그</Label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {formData.purposeTags.map((tag, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="cursor-pointer"
                          onClick={() => removeTag("purposeTags", i)}
                        >
                          {tag} ×
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {["업무", "학습", "돈", "취미"].map((tag) => (
                        <Button
                          key={tag}
                          variant={formData.purposeTags.includes(tag) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            if (formData.purposeTags.includes(tag)) {
                              setFormData((prev) => ({
                                ...prev,
                                purposeTags: prev.purposeTags.filter((t) => t !== tag),
                              }));
                            } else {
                              setFormData((prev) => ({
                                ...prev,
                                purposeTags: [...prev.purposeTags, tag],
                              }));
                            }
                          }}
                        >
                          {tag}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>미리보기</CardTitle>
                </CardHeader>
                <CardContent>
                  {previewVideoId ? (
                    <div className="space-y-4">
                      <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                        <iframe
                          src={`https://www.youtube.com/embed/${previewVideoId}`}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <a
                        href={formData.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                      >
                        <ExternalLink className="h-4 w-4" />
                        유튜브에서 보기
                      </a>
                    </div>
                  ) : (
                    <div className="aspect-video rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                      유효한 유튜브 URL을 입력해주세요
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>썸네일 미리보기</CardTitle>
                </CardHeader>
                <CardContent>
                  {previewVideoId ? (
                    <img
                      key={`${previewVideoId}-${thumbnailKey}`}
                      src={`${getYouTubeThumbnail(previewVideoId)}?t=${thumbnailKey}`}
                      alt="Thumbnail preview"
                      className="w-full rounded-lg"
                    />
                  ) : (
                    <div className="aspect-video rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                      썸네일 없음
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VideoEdit;
