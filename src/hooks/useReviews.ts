import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface CourseReview {
  id: string;
  branch: "yongin" | "ulsan";
  course_slug: string | null;
  author_name: string;
  rating: number;
  content: string;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export const useApprovedReviews = (branch: "yongin" | "ulsan") =>
  useQuery({
    queryKey: ["course_reviews", "approved", branch],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("course_reviews")
        .select("*")
        .eq("branch", branch)
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as CourseReview[];
    },
  });

export const useAllReviews = () =>
  useQuery({
    queryKey: ["course_reviews", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("course_reviews")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as CourseReview[];
    },
  });
