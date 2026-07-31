import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
 import { Plus, Pencil, Trash2, Eye, EyeOff, Search, BookOpen, ExternalLink } from "lucide-react";
 import { useNavigate } from "react-router-dom";
import {
  useAllBlogPosts,
  useUpdateBlogPost,
  useDeleteBlogPost,
  type BlogPost,
} from "@/hooks/useBlog";

export function BlogManager() {
   const navigate = useNavigate();
  const { data: posts = [], isLoading } = useAllBlogPosts();
  const updatePost = useUpdateBlogPost();
  const deletePost = useDeleteBlogPost();

  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = posts.filter((post) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.summary.toLowerCase().includes(query)
    );
  });

   const handleTogglePublish = (post: BlogPost) => {
     updatePost.mutate({
       id: post.id,
       formData: {
         title: post.title,
         summary: post.summary,
         content: post.content,
         thumbnail_url: post.thumbnail_url || undefined,
         is_published: !post.is_published,
       },
    });
  };

  const handleDelete = (id: string) => {
    deletePost.mutate(id);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-40" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            AI 가이드 관리
          </CardTitle>
           <Button onClick={() => navigate('/blog/write')}>
             <Plus className="h-4 w-4 mr-2" />
             새 글 작성
           </Button>
        </div>
         <p className="text-sm text-muted-foreground mt-1">
           글 작성 및 수정은 블로그 페이지에서 진행됩니다.
         </p>
      </CardHeader>
      <CardContent>
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="제목 또는 요약으로 검색..."
            className="pl-10"
          />
        </div>

        {/* Table */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <BookOpen className="h-10 w-10 mx-auto mb-3 opacity-50" />
            <p>등록된 글이 없습니다.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[300px]">제목</TableHead>
                  <TableHead className="w-[100px]">상태</TableHead>
                  <TableHead className="w-[120px]">작성일</TableHead>
                  <TableHead className="w-[100px] text-right">관리</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPosts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {post.thumbnail_url && (
                          <img
                            src={post.thumbnail_url}
                            alt=""
                            className="w-16 h-10 rounded object-cover flex-shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium truncate">{post.title}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {post.summary}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                       <div className="flex items-center gap-2">
                         <Switch
                           checked={post.is_published}
                           onCheckedChange={() => handleTogglePublish(post)}
                           disabled={updatePost.isPending}
                         />
                         {post.is_published ? (
                           <Badge className="bg-primary/10 text-primary border-primary/20">
                             <Eye className="h-3 w-3 mr-1" />
                             공개
                           </Badge>
                         ) : (
                           <Badge variant="secondary">
                             <EyeOff className="h-3 w-3 mr-1" />
                             비공개
                           </Badge>
                         )}
                       </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(post.created_at).toLocaleDateString('ko-KR')}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                         <Button
                           variant="ghost"
                           size="icon"
                           onClick={() => window.open(`/blog/${post.id}`, '_blank')}
                           title="보기"
                        >
                           <ExternalLink className="h-4 w-4" />
                         </Button>
                         <Button
                           variant="ghost"
                           size="icon"
                           onClick={() => navigate(`/blog/write/${post.id}`)}
                           title="수정"
                         >
                           <Pencil className="h-4 w-4" />
                         </Button>

                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                             <Button variant="ghost" size="icon" title="삭제">
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>글 삭제</AlertDialogTitle>
                              <AlertDialogDescription>
                                "{post.title}"을(를) 삭제하시겠습니까? 이 작업은
                                되돌릴 수 없습니다.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>취소</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(post.id)}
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
