import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface GlossaryTerm {
  id: string;
  term: string;
  slug: string;
  category: string;
  short_definition: string;
  long_definition: string | null;
  related_terms: string[];
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export const usePublishedGlossary = () =>
  useQuery({
    queryKey: ["glossary", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("glossary_terms")
        .select("*")
        .eq("is_published", true)
        .order("term", { ascending: true });
      if (error) throw error;
      return (data ?? []) as GlossaryTerm[];
    },
  });

export const useAllGlossary = () =>
  useQuery({
    queryKey: ["glossary", "all"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("glossary_terms")
        .select("*")
        .order("term", { ascending: true });
      if (error) throw error;
      return (data ?? []) as GlossaryTerm[];
    },
  });
