import { useState, useEffect, useMemo } from "react";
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
import { IFRAME_ICON_DEFINITIONS } from "@/components/playground/iframeIcons";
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

          {/* Live Preview */}
          {content && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  실시간 미리보기
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LivePreview content={content} />
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

// Live iframe preview component
function LivePreview({ content }: { content: string }) {
  const transformCodeForBrowser = (code: string): string => {
    let transformed = code;
    transformed = transformed.replace(/^import\s+.*?['"];?\s*$/gm, '');
    transformed = transformed.replace(/export\s+default\s+function\s+/g, 'function ');
    transformed = transformed.replace(/export\s+default\s+class\s+/g, 'class ');
    transformed = transformed.replace(/export\s+default\s+(\w+)\s*;?\s*$/gm, '// Default export: $1');
    transformed = transformed.replace(/export\s+(const|let|var)\s+/g, '$1 ');
    transformed = transformed.replace(/export\s+function\s+/g, 'function ');
    transformed = transformed.replace(/export\s+class\s+/g, 'class ');
    return transformed;
  };

  const getDefaultExportName = (code: string): string | null => {
    const funcMatch = code.match(/export\s+default\s+function\s+(\w+)/);
    if (funcMatch) return funcMatch[1];
    const classMatch = code.match(/export\s+default\s+class\s+(\w+)/);
    if (classMatch) return classMatch[1];
    const nameMatch = code.match(/export\s+default\s+(\w+)\s*;?\s*$/m);
    if (nameMatch) return nameMatch[1];
    return null;
  };

  const iframeContent = useMemo(() => {
    if (!content) return "";
    const defaultExport = getDefaultExportName(content);
    const transformedCode = transformCodeForBrowser(content);
    const fallbackNames = ['App', 'Game', 'Main', 'Component'];
    const candidateList = defaultExport
      ? [defaultExport, ...fallbackNames.filter(n => n !== defaultExport)]
      : fallbackNames;
    const candidateChecks = candidateList
      .map(name => `typeof ${name} !== 'undefined' ? ${name} : null`)
      .join(',\n        ');

    return `<!DOCTYPE html>
<html><head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"><\/script>
  <script src="https://cdn.tailwindcss.com"><\/script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: #1a1a2e; }
    #root { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; }
  </style>
</head><body>
  <div id="root"><p style="color:white;font-family:sans-serif;">로딩 중...</p></div>
  <script type="text/babel" data-presets="react">
    const { useState, useEffect, useCallback, useRef, useMemo, useReducer, useContext, createContext, Fragment } = React;
    ${IFRAME_ICON_DEFINITIONS}
    try {
      ${transformedCode}
      const componentCandidates = [${candidateChecks}].filter(Boolean);
      const MainComponent = componentCandidates[0];
      if (MainComponent) {
        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(MainComponent));
      } else {
        document.getElementById('root').innerHTML = '<div style="color:#ff6b6b;padding:20px;font-family:sans-serif;text-align:center;"><h3>컴포넌트를 찾을 수 없습니다</h3></div>';
      }
    } catch (err) {
      document.getElementById('root').innerHTML = '<div style="color:#ff6b6b;padding:20px;font-family:sans-serif;text-align:center;"><h3>실행 오류</h3><p style="margin-top:10px;color:#aaa;">' + err.message + '</p></div>';
    }
  <\/script>
</body></html>`;
  }, [content]);

  return (
    <div className="w-full bg-muted rounded-lg overflow-hidden border">
      <iframe
        srcDoc={iframeContent}
        className="w-full aspect-video"
        sandbox="allow-scripts allow-same-origin"
        title="미리보기"
      />
    </div>
  );
}

export default AiPlaygroundWrite;
