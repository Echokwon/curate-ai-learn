import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, Eye, Heart, Paperclip, MessageCircle } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

const replySchema = z.object({
  content: z.string().trim().min(1, "답변 내용을 입력해주세요").max(2000, "답변은 2000자 이내로 입력해주세요"),
  author_name: z.string().trim().min(1, "이름을 입력해주세요").max(100),
  password: z.string().min(4, "비밀번호를 입력해주세요"),
});

type ReplyFormData = z.infer<typeof replySchema>;

interface Inquiry {
  id: string;
  title: string;
  content: string;
  author_name: string;
  is_answered: boolean;
  view_count: number;
  like_count: number;
  attachment_url: string | null;
  created_at: string;
  // password removed - not exposed to client
}

interface Reply {
  id: string;
  inquiry_id: string;
  content: string;
  is_admin: boolean;
  author_name: string;
  created_at: string;
}

const InquiryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [hasLiked, setHasLiked] = useState(false);
  const [attachmentSignedUrl, setAttachmentSignedUrl] = useState<string | null>(null);

  // Fetch inquiry
  const { data: inquiry, isLoading } = useQuery({
    queryKey: ["inquiry", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiry_board")
        .select("id, title, content, author_name, is_answered, view_count, like_count, attachment_url, created_at")
        .eq("id", id)
        .maybeSingle();
      
      if (error) throw error;
      return data as Inquiry | null;
    },
    enabled: !!id,
  });

  // Fetch signed URL for attachment when inquiry has one
  useEffect(() => {
    async function fetchSignedUrl() {
      if (inquiry?.attachment_url) {
        // Check if it's already a full URL (legacy data) or just a file path
        if (inquiry.attachment_url.startsWith('http')) {
          setAttachmentSignedUrl(inquiry.attachment_url);
        } else {
          // Generate signed URL for private bucket
          const { data, error } = await supabase.storage
            .from('inquiry-attachments')
            .createSignedUrl(inquiry.attachment_url, 3600); // 1 hour expiry
          
          if (!error && data) {
            setAttachmentSignedUrl(data.signedUrl);
          }
        }
      }
    }
    fetchSignedUrl();
  }, [inquiry?.attachment_url]);

  const { data: replies = [] } = useQuery({
    queryKey: ["inquiry-replies", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiry_replies")
        .select("*")
        .eq("inquiry_id", id)
        .order("created_at", { ascending: true });
      
      if (error) throw error;
      return data as Reply[];
    },
    enabled: !!id,
  });

  // Like mutation
  const likeMutation = useMutation({
    mutationFn: async () => {
      if (!inquiry) return;
      const { error } = await supabase.rpc("increment_inquiry_like", { p_inquiry_id: id! });

      if (error) throw error;
    },
    onSuccess: () => {
      setHasLiked(true);
      queryClient.invalidateQueries({ queryKey: ["inquiry", id] });
      toast.success("좋아요를 눌렀습니다!");
    },
  });

  // Reply mutation - uses server-side RPC for secure admin check
  const createReply = useMutation({
    mutationFn: async (data: ReplyFormData) => {
      if (!inquiry) return;
      
      // Use server-side RPC to securely check password and create reply
      const { data: replyId, error } = await supabase
        .rpc('create_inquiry_reply', {
          p_inquiry_id: id,
          p_content: data.content,
          p_author_name: data.author_name,
          p_password: data.password,
        });
      
      if (error) throw error;
      return replyId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiry-replies", id] });
      queryClient.invalidateQueries({ queryKey: ["inquiry", id] });
      replyForm.reset();
      toast.success("답변이 등록되었습니다.");
    },
    onError: () => {
      toast.error("답변 등록 중 오류가 발생했습니다.");
    },
  });

  const replyForm = useForm<ReplyFormData>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: "",
      author_name: "",
      password: "",
    },
  });

  if (isLoading) {
    return (
      <Layout>
        <section className="py-8">
          <div className="container mx-auto px-4 max-w-4xl">
            <Skeleton className="h-8 w-32 mb-6" />
            <Skeleton className="h-12 w-full mb-4" />
            <Skeleton className="h-64 w-full" />
          </div>
        </section>
      </Layout>
    );
  }

  if (!inquiry) {
    return (
      <Layout>
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl font-bold mb-4">문의를 찾을 수 없습니다</h1>
            <Button onClick={() => navigate("/inquiry-board")}>
              목록으로 돌아가기
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back button */}
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => navigate("/inquiry-board")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            목록으로
          </Button>

          {/* Inquiry Header */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <div className="flex items-center gap-2 mb-3">
                {inquiry.is_answered && (
                  <Badge variant="default">답변완료</Badge>
                )}
              </div>
              <h1 className="text-2xl font-bold text-foreground mb-4">
                {inquiry.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{inquiry.author_name}</span>
                <span>•</span>
                <span>{format(new Date(inquiry.created_at), "yyyy.MM.dd HH:mm", { locale: ko })}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{inquiry.view_count}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{inquiry.like_count}</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="whitespace-pre-wrap text-foreground leading-relaxed">
                {inquiry.content}
              </p>

              {/* Attachment */}
              {inquiry.attachment_url && attachmentSignedUrl && (
                <div className="mt-6 pt-6 border-t border-border">
                  <a
                    href={attachmentSignedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:underline"
                  >
                    <Paperclip className="w-4 h-4" />
                    첨부파일 보기
                  </a>
                </div>
              )}
            </div>

            {/* Like button */}
            <div className="px-6 pb-6">
              <Button
                variant="outline"
                onClick={() => likeMutation.mutate()}
                disabled={hasLiked || likeMutation.isPending}
                className="gap-2"
              >
                <Heart className={`w-4 h-4 ${hasLiked ? "fill-current text-red-500" : ""}`} />
                좋아요 {inquiry.like_count}
              </Button>
            </div>
          </div>

          {/* Replies */}
          <div className="mt-8">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              댓글 {replies.length}개
            </h2>

            {replies.length > 0 && (
              <div className="space-y-4 mb-8">
                {replies.map((reply) => (
                  <div
                    key={reply.id}
                    className={`p-4 rounded-xl border ${
                      reply.is_admin 
                        ? "bg-primary/5 border-primary/20" 
                        : "bg-card border-border"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {reply.is_admin && (
                        <Badge variant="default" className="text-xs">관리자</Badge>
                      )}
                      <span className="font-medium text-sm">{reply.author_name}</span>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(reply.created_at), "yyyy.MM.dd HH:mm", { locale: ko })}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap text-foreground">{reply.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Reply Form */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-semibold mb-4">댓글 작성</h3>
              <Form {...replyForm}>
                <form onSubmit={replyForm.handleSubmit((data) => createReply.mutate(data))} className="space-y-4">
                  <FormField
                    control={replyForm.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Textarea 
                            placeholder="댓글을 입력해주세요" 
                            className="min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex gap-3">
                    <FormField
                      control={replyForm.control}
                      name="author_name"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input placeholder="이름" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={replyForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input type="password" placeholder="비밀번호 (작성자 인증용)" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={createReply.isPending}>
                      {createReply.isPending ? "등록 중..." : "등록"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    * 게시글 작성 시 설정한 비밀번호를 입력하면 관리자로 표시됩니다.
                  </p>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default InquiryDetail;