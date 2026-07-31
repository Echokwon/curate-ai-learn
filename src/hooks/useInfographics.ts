import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Infographic {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export function useInfographics() {
  return useQuery({
    queryKey: ["infographics"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("infographics")
        .select("*")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Infographic[];
    },
  });
}

export function useVisibleInfographics() {
  return useQuery({
    queryKey: ["infographics", "visible"],
    queryFn: async () => {
      const { data, error } = await (supabase as any)
        .from("infographics")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Infographic[];
    },
  });
}

export function useCreateInfographic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (record: Omit<Infographic, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await (supabase as any)
        .from("infographics")
        .insert(record)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["infographics"] }),
  });
}

export function useUpdateInfographic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...rest }: Partial<Infographic> & { id: string }) => {
      const { data, error } = await (supabase as any)
        .from("infographics")
        .update(rest)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["infographics"] }),
  });
}

export function useDeleteInfographic() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any).from("infographics").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["infographics"] }),
  });
}
