import { useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, BookOpen, Pencil, Trash2 } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useBlogPost, useDeleteBlogPost } from "@/hooks/useBlog";
import { useAuth } from "@/hooks/useAuth";
import { Helmet } from "react-helmet-async";
import { ShareButtons } from "@/components/shared/ShareButtons";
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

/**
 * Processes blog HTML to apply containerstyle/wrapperstyle as actual inline styles
 * so that float-based image layouts render correctly in the view page.
 */
function processBlogHtml(html: string): string {
  const div = document.createElement('div');
  div.innerHTML = html;
  
  // Find all img elements with containerstyle attribute
  const images = div.querySelectorAll('img[containerstyle]');
  images.forEach((img) => {
    const containerStyle = img.getAttribute('containerstyle') || '';
    const wrapperStyle = img.getAttribute('wrapperstyle') || '';
    
    const hasFloat = containerStyle.includes('float:') || wrapperStyle.includes('float:');
    
    if (hasFloat) {
      // Wrap image in a div that applies the float layout
      const wrapper = document.createElement('div');
      wrapper.setAttribute('style', wrapperStyle || containerStyle);
      wrapper.classList.add('blog-image-float-wrapper');
      
      // Apply width from containerStyle to the wrapper
      const widthMatch = containerStyle.match(/width:\s*([0-9.]+px)/);
      if (widthMatch) {
        wrapper.style.width = widthMatch[1];
        wrapper.style.maxWidth = '45%';
      }
      
      const imgClone = img.cloneNode(true) as HTMLElement;
      imgClone.setAttribute('style', 'width: 100%; height: auto; border-radius: 0.5rem;');
      imgClone.removeAttribute('containerstyle');
      imgClone.removeAttribute('wrapperstyle');
      
      wrapper.appendChild(imgClone);
      img.parentNode?.replaceChild(wrapper, img);
    } else {
      // Non-float: apply width from containerStyle directly
      const widthMatch = containerStyle.match(/width:\s*([0-9.]+px)/);
      if (widthMatch) {
        (img as HTMLElement).style.width = widthMatch[1];
        (img as HTMLElement).style.maxWidth = '100%';
      }
      (img as HTMLElement).style.height = 'auto';
      img.removeAttribute('containerstyle');
      img.removeAttribute('wrapperstyle');
    }
  });
  
  return div.innerHTML;
}

function BlogContentRenderer({ content }: { content: string }) {
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = processBlogHtml(content);
    }
  }, [content]);
  
  return (
    <div 
      ref={ref}
      className="blog-content prose prose-lg max-w-none dark:prose-invert prose-headings:font-bold prose-headings:text-foreground prose-p:text-muted-foreground prose-p:leading-relaxed prose-a:text-primary"
    />
  );
}

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading, error } = useBlogPost(id);
   const deletePost = useDeleteBlogPost();
   const { isAdmin } = useAuth();
 
   const handleDelete = async () => {
     if (id) {
       await deletePost.mutateAsync(id);
       navigate('/blog');
     }
   };

  if (isLoading) {
    return (
      <Layout>
        <div className="container-kaec py-8 max-w-4xl">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <Skeleton className="h-4 w-40 mb-8" />
          <Skeleton className="h-64 w-full mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="container-kaec py-16 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-xl font-semibold mb-2">글을 찾을 수 없습니다</h2>
          <p className="text-muted-foreground mb-6">
            요청하신 글이 존재하지 않거나 삭제되었습니다.
          </p>
          <Button onClick={() => navigate('/blog')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            목록으로 돌아가기
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Helmet>
        <title>{post.title} | AI 도구 가이드 | 울산AI에듀센터</title>
        <meta name="description" content={post.summary} />
      </Helmet>

      <article className="min-h-screen">
        {/* Hero Image */}
        {post.thumbnail_url && (
          <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden bg-muted">
            <img
              src={post.thumbnail_url}
              alt={post.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        )}

        <div className="container-kaec py-8 max-w-4xl">
          {/* Back Button */}
           <div className="flex items-center justify-between mb-6">
             <Link to="/blog">
               <Button variant="ghost" size="sm" className="-ml-2">
                 <ArrowLeft className="h-4 w-4 mr-2" />
                 목록으로
               </Button>
             </Link>
             {isAdmin && (
               <div className="flex gap-2">
                 <Button
                   variant="outline"
                   size="sm"
                   onClick={() => navigate(`/blog/write/${id}`)}
                   className="gap-1"
                 >
                   <Pencil className="h-4 w-4" />
                   수정
                 </Button>
                 <AlertDialog>
                   <AlertDialogTrigger asChild>
                     <Button variant="outline" size="sm" className="gap-1 text-destructive hover:text-destructive">
                       <Trash2 className="h-4 w-4" />
                       삭제
                     </Button>
                   </AlertDialogTrigger>
                   <AlertDialogContent>
                     <AlertDialogHeader>
                       <AlertDialogTitle>글 삭제</AlertDialogTitle>
                       <AlertDialogDescription>
                         이 글을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.
                       </AlertDialogDescription>
                     </AlertDialogHeader>
                     <AlertDialogFooter>
                       <AlertDialogCancel>취소</AlertDialogCancel>
                       <AlertDialogAction
                         onClick={handleDelete}
                         className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                       >
                         삭제
                       </AlertDialogAction>
                     </AlertDialogFooter>
                   </AlertDialogContent>
                 </AlertDialog>
               </div>
             )}
           </div>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <time>
                  {new Date(post.published_at || post.created_at).toLocaleDateString('ko-KR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
              <ShareButtons title={post.title} />
            </div>
          </header>

          {/* Summary */}
          <div className="bg-muted/50 rounded-lg p-4 mb-8 border-l-4 border-primary">
            <p className="text-muted-foreground leading-relaxed">{post.summary}</p>
          </div>

          {/* Content */}
           <BlogContentRenderer content={post.content} />

          {/* Footer Navigation */}
          <div className="mt-12 pt-8 border-t">
            <Link to="/blog">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                다른 글 보기
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </Layout>
  );
}
