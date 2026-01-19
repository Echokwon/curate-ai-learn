import { useState } from "react";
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
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Plus, MessageCircle, ChevronDown, ChevronUp, Lock } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";

// Form schemas
const inquirySchema = z.object({
  title: z.string().trim().min(1, "제목을 입력해주세요").max(200, "제목은 200자 이내로 입력해주세요"),
  content: z.string().trim().min(10, "내용은 최소 10자 이상 입력해주세요").max(2000, "내용은 2000자 이내로 입력해주세요"),
  author_name: z.string().trim().min(1, "이름을 입력해주세요").max(100, "이름은 100자 이내로 입력해주세요"),
  author_email: z.string().trim().email("올바른 이메일을 입력해주세요").max(255, "이메일은 255자 이내로 입력해주세요"),
  password: z.string().min(4, "비밀번호는 4자 이상 입력해주세요").max(50, "비밀번호는 50자 이내로 입력해주세요"),
});

const replySchema = z.object({
  content: z.string().trim().min(1, "답변 내용을 입력해주세요").max(2000, "답변은 2000자 이내로 입력해주세요"),
  author_name: z.string().trim().min(1, "이름을 입력해주세요").max(100, "이름은 100자 이내로 입력해주세요"),
  password: z.string().min(4, "비밀번호를 입력해주세요"),
});

type InquiryFormData = z.infer<typeof inquirySchema>;
type ReplyFormData = z.infer<typeof replySchema>;

interface Inquiry {
  id: string;
  title: string;
  content: string;
  author_name: string;
  author_email: string;
  is_answered: boolean;
  created_at: string;
}

interface Reply {
  id: string;
  inquiry_id: string;
  content: string;
  is_admin: boolean;
  author_name: string;
  created_at: string;
}

const InquiryBoard = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Fetch inquiries
  const { data: inquiries = [], isLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiry_board")
        .select("id, title, content, author_name, author_email, is_answered, created_at")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data as Inquiry[];
    },
  });

  // Fetch replies for expanded inquiry
  const { data: replies = [] } = useQuery({
    queryKey: ["inquiry-replies", expandedId],
    queryFn: async () => {
      if (!expandedId) return [];
      const { data, error } = await supabase
        .from("inquiry_replies")
        .select("*")
        .eq("inquiry_id", expandedId)
        .order("created_at", { ascending: true });
      
      if (error) throw error;
      return data as Reply[];
    },
    enabled: !!expandedId,
  });

  // Create inquiry mutation
  const createInquiry = useMutation({
    mutationFn: async (data: InquiryFormData) => {
      const { error } = await supabase
        .from("inquiry_board")
        .insert({
          title: data.title,
          content: data.content,
          author_name: data.author_name,
          author_email: data.author_email,
          password: data.password,
        });
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      setIsDialogOpen(false);
      toast.success("문의가 등록되었습니다.");
    },
    onError: () => {
      toast.error("문의 등록 중 오류가 발생했습니다.");
    },
  });

  // Create reply mutation
  const createReply = useMutation({
    mutationFn: async ({ inquiryId, data }: { inquiryId: string; data: ReplyFormData }) => {
      // First verify password matches the inquiry
      const { data: inquiry, error: fetchError } = await supabase
        .from("inquiry_board")
        .select("password")
        .eq("id", inquiryId)
        .maybeSingle();
      
      if (fetchError) throw fetchError;
      
      const isAdmin = inquiry?.password === data.password;
      
      const { error } = await supabase
        .from("inquiry_replies")
        .insert({
          inquiry_id: inquiryId,
          content: data.content,
          author_name: data.author_name,
          is_admin: isAdmin,
        });
      
      if (error) throw error;

      // Mark as answered if it's an admin reply
      if (isAdmin) {
        await supabase
          .from("inquiry_board")
          .update({ is_answered: true })
          .eq("id", inquiryId);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiry-replies", expandedId] });
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      toast.success("답변이 등록되었습니다.");
    },
    onError: () => {
      toast.error("답변 등록 중 오류가 발생했습니다.");
    },
  });

  const inquiryForm = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      title: "",
      content: "",
      author_name: "",
      author_email: "",
      password: "",
    },
  });

  const onSubmitInquiry = (data: InquiryFormData) => {
    createInquiry.mutate(data);
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              문의 게시판
            </h1>
            <p className="text-muted-foreground">
              궁금한 점을 질문하고 답변을 확인하세요.
            </p>
          </div>
        </div>
      </section>

      {/* Board */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Write button */}
          <div className="flex justify-end mb-6">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  문의 작성
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>새 문의 작성</DialogTitle>
                </DialogHeader>
                <Form {...inquiryForm}>
                  <form onSubmit={inquiryForm.handleSubmit(onSubmitInquiry)} className="space-y-4">
                    <FormField
                      control={inquiryForm.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>제목 <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="문의 제목" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={inquiryForm.control}
                      name="content"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>내용 <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Textarea placeholder="문의 내용을 입력해주세요" className="min-h-[120px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={inquiryForm.control}
                        name="author_name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>이름 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Input placeholder="홍길동" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={inquiryForm.control}
                        name="author_email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>이메일 <span className="text-destructive">*</span></FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="email@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={inquiryForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            비밀번호 <span className="text-destructive">*</span>
                            <span className="text-xs text-muted-foreground ml-2">(답변 작성 시 필요)</span>
                          </FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="4자 이상" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={createInquiry.isPending}>
                      {createInquiry.isPending ? "등록 중..." : "문의 등록"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Inquiry List */}
          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))
            ) : inquiries.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                등록된 문의가 없습니다.
              </div>
            ) : (
              inquiries.map((inquiry) => (
                <InquiryItem
                  key={inquiry.id}
                  inquiry={inquiry}
                  isExpanded={expandedId === inquiry.id}
                  onToggle={() => toggleExpand(inquiry.id)}
                  replies={expandedId === inquiry.id ? replies : []}
                  onSubmitReply={(data) => createReply.mutate({ inquiryId: inquiry.id, data })}
                  isSubmittingReply={createReply.isPending}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

// Inquiry Item Component
interface InquiryItemProps {
  inquiry: Inquiry;
  isExpanded: boolean;
  onToggle: () => void;
  replies: Reply[];
  onSubmitReply: (data: ReplyFormData) => void;
  isSubmittingReply: boolean;
}

const InquiryItem = ({ inquiry, isExpanded, onToggle, replies, onSubmitReply, isSubmittingReply }: InquiryItemProps) => {
  const replyForm = useForm<ReplyFormData>({
    resolver: zodResolver(replySchema),
    defaultValues: {
      content: "",
      author_name: "",
      password: "",
    },
  });

  const handleReplySubmit = (data: ReplyFormData) => {
    onSubmitReply(data);
    replyForm.reset();
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {inquiry.is_answered ? (
              <Badge variant="default" className="text-xs">답변완료</Badge>
            ) : (
              <Badge variant="secondary" className="text-xs">대기중</Badge>
            )}
            <span className="text-xs text-muted-foreground">
              {format(new Date(inquiry.created_at), "yyyy.MM.dd", { locale: ko })}
            </span>
          </div>
          <h3 className="font-medium text-foreground truncate">{inquiry.title}</h3>
          <p className="text-sm text-muted-foreground">{inquiry.author_name}</p>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        )}
      </button>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-border">
          {/* Original Content */}
          <div className="p-4 bg-muted/30">
            <p className="whitespace-pre-wrap text-foreground">{inquiry.content}</p>
          </div>

          {/* Replies */}
          {replies.length > 0 && (
            <div className="border-t border-border">
              {replies.map((reply) => (
                <div
                  key={reply.id}
                  className={`p-4 ${reply.is_admin ? "bg-primary/5" : "bg-background"}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {reply.is_admin && (
                      <Badge variant="default" className="text-xs">관리자</Badge>
                    )}
                    <span className="text-sm font-medium">{reply.author_name}</span>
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
          <div className="border-t border-border p-4">
            <Form {...replyForm}>
              <form onSubmit={replyForm.handleSubmit(handleReplySubmit)} className="space-y-3">
                <FormField
                  control={replyForm.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder="답변을 작성해주세요" className="min-h-[80px]" {...field} />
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
                          <div className="relative">
                            <Input type="password" placeholder="비밀번호 (작성자만)" {...field} />
                            <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" disabled={isSubmittingReply}>
                    <MessageCircle className="w-4 h-4 mr-2" />
                    답변
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InquiryBoard;