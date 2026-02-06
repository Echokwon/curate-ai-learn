import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAiDemo, useCreateAiDemo, useUpdateAiDemo, useDeleteAiDemo } from "@/hooks/useAiDemos";
import { ArrowLeft, Save, Trash2, Upload, Eye } from "lucide-react";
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

const AiPlaygroundWrite = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = !!id;

  const { data: existingDemo, isLoading: isLoadingDemo } = useAiDemo(id || "");
  const createMutation = useCreateAiDemo();
  const updateMutation = useUpdateAiDemo();
  const deleteMutation = useDeleteAiDemo();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  useEffect(() => {
    if (existingDemo) {
      setTitle(existingDemo.title);
      setDescription(existingDemo.description || "");
      setContent(existingDemo.content);
      setThumbnailUrl(existingDemo.thumbnail_url || "");
      setIsPublished(existingDemo.is_published);
    }
  }, [existingDemo]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const fileContent = event.target?.result as string;
      setContent(fileContent);
      
      // Extract title from file name if title is empty
      if (!title) {
        const fileName = file.name.replace(/\.(tsx?|jsx?)$/, "");
        setTitle(fileName);
      }
    };
    reader.readAsText(file);
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      return;
    }

    const demoData = {
      title: title.trim(),
      description: description.trim() || undefined,
      content: content.trim(),
      thumbnail_url: thumbnailUrl.trim() || undefined,
      is_published: isPublished,
    };

    try {
      if (isEditing && id) {
        await updateMutation.mutateAsync({ id, ...demoData });
      } else {
        await createMutation.mutateAsync(demoData);
      }
      navigate("/ai-playground");
    } catch (error) {
      // Error handled by mutation
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteMutation.mutateAsync(id);
      navigate("/ai-playground");
    } catch (error) {
      // Error handled by mutation
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  if (isEditing && isLoadingDemo) {
    return (
      <Layout>
        <div className="container-kaec py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4" />
            <div className="h-64 bg-muted rounded" />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{isEditing ? "콘텐츠 수정" : "새 콘텐츠 등록"} - AI 체험관</title>
      </Helmet>

      <div className="container-kaec py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/ai-playground")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              목록으로
            </Button>
            <h1 className="text-2xl font-bold">
              {isEditing ? "콘텐츠 수정" : "새 콘텐츠 등록"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {isEditing && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">
                    <Trash2 className="w-4 h-4 mr-2" />
                    삭제
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>정말 삭제하시겠습니까?</AlertDialogTitle>
                    <AlertDialogDescription>
                      이 작업은 되돌릴 수 없습니다. 콘텐츠가 영구적으로 삭제됩니다.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>취소</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>삭제</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            <Button onClick={handleSave} disabled={isSaving || !title.trim() || !content.trim()}>
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? "저장 중..." : "저장"}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">제목 *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="예: Claude Soccer Slime"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">설명</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="콘텐츠에 대한 간단한 설명을 입력하세요"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="thumbnail">썸네일 URL</Label>
                <Input
                  id="thumbnail"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="flex items-center gap-3">
                <Switch
                  id="published"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                />
                <Label htmlFor="published">공개</Label>
              </div>
            </CardContent>
          </Card>

          {/* Code Upload */}
          <Card>
            <CardHeader>
              <CardTitle>React 컴포넌트 코드</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Label
                  htmlFor="file-upload"
                  className="flex items-center gap-2 px-4 py-2 bg-secondary hover:bg-secondary/80 rounded-md cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  파일 업로드 (.tsx, .jsx, .ts, .js)
                </Label>
                <input
                  id="file-upload"
                  type="file"
                  accept=".tsx,.jsx,.ts,.js"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                {content && (
                  <span className="text-sm text-muted-foreground">
                    {content.split("\n").length}줄의 코드가 로드됨
                  </span>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">코드 직접 입력/수정</Label>
                <Textarea
                  id="code"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="React 컴포넌트 코드를 입력하세요..."
                  rows={20}
                  className="font-mono text-sm"
                />
              </div>
              <p className="text-sm text-muted-foreground">
                * React 컴포넌트 파일을 업로드하거나 직접 코드를 붙여넣으세요. 
                컴포넌트는 App, SlimeSoccer, Game, Main 중 하나의 이름으로 export되어야 합니다.
              </p>
            </CardContent>
          </Card>

          {/* Preview */}
          {content && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  미리보기
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  저장 후 AI 체험관 페이지에서 실제 동작을 확인할 수 있습니다.
                </p>
                <div className="bg-muted rounded-lg p-4">
                  <pre className="text-xs overflow-x-auto max-h-48">
                    {content.slice(0, 500)}
                    {content.length > 500 && "..."}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AiPlaygroundWrite;
