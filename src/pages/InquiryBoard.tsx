import { useState, useRef, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Eye, Heart, Paperclip, X, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useNavigate } from "react-router-dom";

const ITEMS_PER_PAGE = 10;

// Form schema
const inquirySchema = z.object({
  title: z.string().trim().min(1, "제목을 입력해주세요").max(200, "제목은 200자 이내로 입력해주세요"),
  content: z.string().trim().min(10, "내용은 최소 10자 이상 입력해주세요").max(2000, "내용은 2000자 이내로 입력해주세요"),
  author_name: z.string().trim().min(1, "글쓴이를 입력해주세요").max(100, "글쓴이는 100자 이내로 입력해주세요"),
  password: z.string().min(4, "비밀번호는 4자 이상 입력해주세요").max(50, "비밀번호는 50자 이내로 입력해주세요"),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

interface Inquiry {
  id: string;
  title: string;
  content: string;
  author_name: string;
  author_email: string;
  is_answered: boolean;
  view_count: number;
  like_count: number;
  attachment_url: string | null;
  created_at: string;
}

const InquiryBoard = () => {
  const [isWriting, setIsWriting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // Fetch inquiries
  const { data: inquiries = [], isLoading } = useQuery({
    queryKey: ["inquiries"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("inquiry_board")
        .select("id, title, content, author_name, author_email, is_answered, view_count, like_count, attachment_url, created_at")
        .order("created_at", { ascending: false });
      
      if (error) throw error;
      return data as Inquiry[];
    },
  });

  // Create inquiry mutation
  const createInquiry = useMutation({
    mutationFn: async (data: InquiryFormData & { attachment_url?: string }) => {
      const { error } = await supabase
        .from("inquiry_board")
        .insert({
          title: data.title,
          content: data.content,
          author_name: data.author_name,
          author_email: "",
          password: data.password,
          attachment_url: data.attachment_url || null,
        });
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inquiries"] });
      setIsWriting(false);
      setSelectedFile(null);
      form.reset();
      toast.success("문의가 등록되었습니다.");
    },
    onError: () => {
      toast.error("문의 등록 중 오류가 발생했습니다.");
    },
  });

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      title: "",
      content: "",
      author_name: "",
      password: "",
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast.error("파일 크기는 10MB 이하여야 합니다.");
        return;
      }
      setSelectedFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (data: InquiryFormData) => {
    setIsUploading(true);
    try {
      let attachmentUrl: string | undefined;

      if (selectedFile) {
        const fileExt = selectedFile.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from("inquiry-attachments")
          .upload(fileName, selectedFile);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("inquiry-attachments")
          .getPublicUrl(fileName);

        attachmentUrl = urlData.publicUrl;
      }

      createInquiry.mutate({ ...data, attachment_url: attachmentUrl });
    } catch (error) {
      toast.error("파일 업로드 중 오류가 발생했습니다.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRowClick = async (inquiry: Inquiry) => {
    // Increment view count
    await supabase
      .from("inquiry_board")
      .update({ view_count: inquiry.view_count + 1 })
      .eq("id", inquiry.id);
    
    navigate(`/inquiry/${inquiry.id}`);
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
        <div className="container mx-auto px-4 max-w-5xl">
          {/* Write Form */}
          {isWriting ? (
            <div className="bg-card rounded-xl border border-border p-6 mb-8">
              <h2 className="text-xl font-bold mb-6">문의 작성</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>제목 <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="문의 제목을 입력하세요" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="content"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>내용 <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="문의 내용을 입력해주세요" 
                            className="min-h-[200px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="author_name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>글쓴이 <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="이름" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>비밀번호 <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="수정/삭제 시 필요" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">첨부파일</label>
                    <div className="flex items-center gap-3">
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileSelect}
                        className="hidden"
                        accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        파일 선택
                      </Button>
                      {selectedFile && (
                        <div className="flex items-center gap-2 text-sm bg-muted px-3 py-1.5 rounded-lg">
                          <Paperclip className="w-4 h-4 text-muted-foreground" />
                          <span className="truncate max-w-[200px]">{selectedFile.name}</span>
                          <button type="button" onClick={removeFile} className="text-muted-foreground hover:text-foreground">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      최대 10MB (이미지, PDF, 문서, 압축파일)
                    </p>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="submit" disabled={createInquiry.isPending || isUploading}>
                      {isUploading ? "업로드 중..." : createInquiry.isPending ? "등록 중..." : "등록하기"}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => {
                      setIsWriting(false);
                      setSelectedFile(null);
                      form.reset();
                    }}>
                      취소
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          ) : (
            <div className="flex justify-end mb-6">
              <Button onClick={() => setIsWriting(true)}>
                문의 작성
              </Button>
            </div>
          )}

          {/* Inquiry Table */}
          {(() => {
            const totalPages = Math.ceil(inquiries.length / ITEMS_PER_PAGE);
            const paginatedInquiries = inquiries.slice(
              (currentPage - 1) * ITEMS_PER_PAGE,
              currentPage * ITEMS_PER_PAGE
            );
            const startNumber = inquiries.length - (currentPage - 1) * ITEMS_PER_PAGE;

            return (
              <>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="w-20 text-center">번호</TableHead>
                        <TableHead>제목</TableHead>
                        <TableHead className="w-28 text-center">글쓴이</TableHead>
                        <TableHead className="w-32 text-center">작성일</TableHead>
                        <TableHead className="w-24 text-center">조회수</TableHead>
                        <TableHead className="w-24 text-center">좋아요</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                          <TableRow key={i}>
                            <TableCell><Skeleton className="h-4 w-10 mx-auto" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-full" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-16 mx-auto" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-20 mx-auto" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                            <TableCell><Skeleton className="h-4 w-12 mx-auto" /></TableCell>
                          </TableRow>
                        ))
                      ) : inquiries.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="text-center py-16 text-muted-foreground">
                            등록된 문의가 없습니다.
                          </TableCell>
                        </TableRow>
                      ) : (
                        paginatedInquiries.map((inquiry, index) => (
                          <TableRow 
                            key={inquiry.id} 
                            className="cursor-pointer hover:bg-muted/50 transition-colors"
                            onClick={() => handleRowClick(inquiry)}
                          >
                            <TableCell className="text-center text-muted-foreground">
                              {startNumber - index}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className="font-medium hover:text-primary transition-colors">
                                  {inquiry.title}
                                </span>
                                {inquiry.attachment_url && (
                                  <Paperclip className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                                )}
                                {inquiry.is_answered && (
                                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded flex-shrink-0">
                                    답변완료
                                  </span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="text-center">{inquiry.author_name}</TableCell>
                            <TableCell className="text-center text-muted-foreground text-sm">
                              {format(new Date(inquiry.created_at), "yyyy.MM.dd", { locale: ko })}
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                                <Eye className="w-4 h-4" />
                                <span>{inquiry.view_count}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-center">
                              <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                                <Heart className="w-4 h-4" />
                                <span>{inquiry.like_count}</span>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-6">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="h-9 w-9"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        size="icon"
                        onClick={() => setCurrentPage(page)}
                        className="h-9 w-9"
                      >
                        {page}
                      </Button>
                    ))}

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="h-9 w-9"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            );
          })()}
        </div>
      </section>
    </Layout>
  );
};

export default InquiryBoard;