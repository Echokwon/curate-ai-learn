import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface CourseFeature {
  icon: string;
  title: string;
  desc: string;
}

export interface CourseCurriculumItem {
  week: number;
  date: string;
  topic: string;
  detail: string;
}

export interface CourseRow {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  open_date: string;
  period: string;
  schedule: string;
  seats: string;
  total_weeks: number;
  total_hours: string;
  time: string;
  location: string;
  features: CourseFeature[];
  curriculum: CourseCurriculumItem[];
  is_visible: boolean;
  display_order: number;
}

export const useCourses = (includeHidden = false) => {
  return useQuery({
    queryKey: ["courses", { includeHidden }],
    queryFn: async () => {
      let q = supabase.from("courses").select("*").order("display_order", { ascending: true });
      if (!includeHidden) q = q.eq("is_visible", true);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as unknown as CourseRow[];
    },
  });
};

export const useCourseBySlug = (slug?: string) => {
  return useQuery({
    queryKey: ["course", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("slug", slug!)
        .maybeSingle();
      if (error) throw error;
      return (data ?? null) as unknown as CourseRow | null;
    },
  });
};
