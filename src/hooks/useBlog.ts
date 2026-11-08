import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { Database } from "@/integrations/supabase/types";

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  thumbnail_url: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  published_at: string | null;
}

export interface BlogFormData {
  title: string;
  summary: string;
  content: string;
  thumbnail_url?: string;
  is_published: boolean;
}

// Fetch published posts for public view
export function usePublishedBlogPosts() {
  return useQuery({
    queryKey: ['blog-posts', 'published'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('is_published', true)
        .order('published_at', { ascending: false });

      if (error) throw error;
      return (data || []) as BlogPost[];
    },
  });
}

// Fetch single post for detail view
export function useBlogPost(id: string | undefined) {
  return useQuery({
    queryKey: ['blog-post', id],
    queryFn: async () => {
      if (!id) throw new Error('Post ID is required');
      
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return data as BlogPost;
    },
    enabled: !!id,
  });
}

// Fetch all posts for admin view
export function useAllBlogPosts() {
  return useQuery({
    queryKey: ['blog-posts', 'admin'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data || []) as BlogPost[];
    },
  });
}

export function useAddBlogPost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (formData: BlogFormData) => {
      const { error } = await supabase.from('blog_posts').insert({
        title: formData.title,
        summary: formData.summary,
        content: formData.content,
        thumbnail_url: formData.thumbnail_url || null,
        is_published: formData.is_published,
        published_at: formData.is_published ? new Date().toISOString() : null,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
      toast({ title: "글이 추가되었습니다." });
    },
    onError: (error) => {
      console.error('Add blog post error:', error);
      toast({ title: "글 추가 실패", variant: "destructive" });
    },
  });
}

export function useUpdateBlogPost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: BlogFormData }) => {
      const updateData: Database["public"]["Tables"]["blog_posts"]["Update"] = {
        title: formData.title,
        summary: formData.summary,
        content: formData.content,
        thumbnail_url: formData.thumbnail_url || null,
        is_published: formData.is_published,
      };

      // Set published_at when publishing for the first time
      if (formData.is_published) {
        const { data: existing } = await supabase
          .from('blog_posts')
          .select('published_at')
          .eq('id', id)
          .single();

        if (!existing?.published_at) {
          updateData.published_at = new Date().toISOString();
        }
      }

      const { error } = await supabase
        .from('blog_posts')
        .update(updateData)
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
      queryClient.invalidateQueries({ queryKey: ['blog-post'] });
      toast({ title: "글이 수정되었습니다." });
    },
    onError: (error) => {
      console.error('Update blog post error:', error);
      toast({ title: "글 수정 실패", variant: "destructive" });
    },
  });
}

export function useDeleteBlogPost() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('blog_posts').delete().eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blog-posts'] });
      toast({ title: "글이 삭제되었습니다." });
    },
    onError: (error) => {
      console.error('Delete blog post error:', error);
      toast({ title: "글 삭제 실패", variant: "destructive" });
    },
  });
}
