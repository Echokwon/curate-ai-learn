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
  session_id: string | null;
  created_at: string;
  updated_at: string;
}

export const useApprovedReviews = (
  branch: "yongin" | "ulsan",
  courseSlug?: string | null,
) =>
  useQuery({
    queryKey: ["course_reviews", "approved", branch, courseSlug ?? "all"],
    queryFn: async () => {
      let q = supabase
        .from("course_reviews")
        .select("*")
        .eq("branch", branch)
        .eq("is_approved", true)
        .order("created_at", { ascending: false });
      if (courseSlug) q = q.eq("course_slug", courseSlug);
      const { data, error } = await q;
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

export interface ReviewReport {
  id: string;
  review_id: string;
  reporter_session: string;
  reason: string;
  created_at: string;
}

export const useReviewReports = () =>
  useQuery({
    queryKey: ["review_reports", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("review_reports")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as ReviewReport[];
    },
  });
