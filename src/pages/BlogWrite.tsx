 import { useState, useEffect } from "react";
 import { useNavigate, useParams } from "react-router-dom";
 import { Layout } from "@/components/layout/Layout";
 import { Button } from "@/components/ui/button";
 import { Input } from "@/components/ui/input";
 import { Switch } from "@/components/ui/switch";
 import { Label } from "@/components/ui/label";
 import { Skeleton } from "@/components/ui/skeleton";
 import { BlogRichEditor } from "@/components/blog/BlogRichEditor";
 import { useBlogPost, useAddBlogPost, useUpdateBlogPost } from "@/hooks/useBlog";
 import { useAuth } from "@/hooks/useAuth";
 import { ArrowLeft, Save, Eye, EyeOff } from "lucide-react";
 import { Helmet } from "react-helmet-async";
 
 export default function BlogWrite() {
   const navigate = useNavigate();
   const { id } = useParams<{ id: string }>();
   const isEditMode = !!id;
   const { isAdmin, isLoading: authLoading } = useAuth();
 
   const { data: existingPost, isLoading: postLoading } = useBlogPost(id);
   const addPost = useAddBlogPost();
   const updatePost = useUpdateBlogPost();
 
   const [title, setTitle] = useState("");
   const [content, setContent] = useState("");
   const [isPublished, setIsPublished] = useState(false);
 
   // Load existing post data in edit mode
   useEffect(() => {
     if (existingPost) {
       setTitle(existingPost.title);
       setContent(existingPost.content);
       setIsPublished(existingPost.is_published);
     }
   }, [existingPost]);
 
   // Redirect if not admin
   useEffect(() => {
     if (!authLoading && !isAdmin) {
       navigate('/blog');
     }
   }, [isAdmin, authLoading, navigate]);
 
   // Generate summary from content (first 100 chars of plain text)
   const generateSummary = (htmlContent: string): string => {
     const div = document.createElement('div');
     div.innerHTML = htmlContent;
     const text = div.textContent || div.innerText || '';
     return text.slice(0, 150).trim() + (text.length > 150 ? '...' : '');
   };
 
   // Extract first image from content as thumbnail
   const extractThumbnail = (htmlContent: string): string | undefined => {
     const match = htmlContent.match(/<img[^>]+src="([^">]+)"/);
     return match?.[1];
   };
 
   const handleSave = async (publish: boolean) => {
     if (!title.trim()) {
       alert("제목을 입력해주세요.");
       return;
     }
 
     const formData = {
       title: title.trim(),
       summary: generateSummary(content),
       content,
       thumbnail_url: extractThumbnail(content),
       is_published: publish,
     };
 
     try {
       if (isEditMode && id) {
         await updatePost.mutateAsync({ id, formData });
       } else {
         await addPost.mutateAsync(formData);
       }
       navigate('/blog');
     } catch (error) {
       console.error('Save error:', error);
     }
   };
 
   if (authLoading || (isEditMode && postLoading)) {
     return (
       <Layout>
         <div className="container-kaec py-12">
           <Skeleton className="h-12 w-2/3 mb-8" />
           <Skeleton className="h-[500px] w-full" />
         </div>
       </Layout>
     );
   }
 
   if (!isAdmin) {
     return null;
   }
 
   return (
     <Layout>
       <Helmet>
         <title>{isEditMode ? "글 수정" : "새 글 작성"} | 울산AI에듀센터 AI 가이드</title>
       </Helmet>
 
       {/* Header Bar */}
       <div className="sticky top-0 z-20 bg-background/95 backdrop-blur border-b">
         <div className="container-kaec py-3 flex items-center justify-between gap-4">
           <Button
             variant="ghost"
             size="sm"
             onClick={() => navigate('/blog')}
             className="gap-2"
           >
             <ArrowLeft className="h-4 w-4" />
             목록으로
           </Button>
 
           <div className="flex items-center gap-4">
             <div className="flex items-center gap-2">
               <Switch
                 id="publish-toggle"
                 checked={isPublished}
                 onCheckedChange={setIsPublished}
               />
               <Label htmlFor="publish-toggle" className="flex items-center gap-1 text-sm">
                 {isPublished ? (
                   <>
                     <Eye className="h-4 w-4 text-primary" />
                     공개
                   </>
                 ) : (
                   <>
                     <EyeOff className="h-4 w-4 text-muted-foreground" />
                     비공개
                   </>
                 )}
               </Label>
             </div>
 
             <Button
               onClick={() => handleSave(isPublished)}
               disabled={addPost.isPending || updatePost.isPending}
               className="gap-2"
             >
               <Save className="h-4 w-4" />
               {addPost.isPending || updatePost.isPending ? "저장 중..." : "저장"}
             </Button>
           </div>
         </div>
       </div>
 
       {/* Editor Area */}
       <div className="py-8 md:py-12 bg-muted/20 min-h-screen">
         <div className="max-w-3xl mx-auto px-4">
           {/* Title Input */}
           <Input
             type="text"
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             placeholder="제목을 입력하세요"
             className="text-2xl md:text-3xl font-bold border-0 border-b rounded-none bg-transparent px-0 py-4 focus-visible:ring-0 focus-visible:border-primary placeholder:text-muted-foreground/50"
           />
 
           {/* Rich Text Editor */}
           <div className="mt-6">
             <BlogRichEditor
               content={content}
               onChange={setContent}
               placeholder="본문을 작성하세요. 이미지는 Ctrl+V로 붙여넣거나 툴바에서 업로드할 수 있습니다."
             />
           </div>
         </div>
       </div>
     </Layout>
   );
 }