import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface EducationRecord {
  id: string;
  topic: string;
  title: string;
  date: string;
  thumbnail_url: string | null;
  tags: string[];
  description: string | null;
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface ConsultingRecord {
  id: string;
  date: string;
  content: string;
  thumbnail_url: string | null;
  description: string | null;
  tags: string[];
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

// Education Records
export function useEducationRecords() {
  return useQuery({
    queryKey: ["education-records"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("education_records")
        .select("*")
        .order("display_order", { ascending: true })
        .order("date", { ascending: false });

      if (error) throw error;
      return data as EducationRecord[];
    },
  });
}

export function useVisibleEducationRecords() {
  return useQuery({
    queryKey: ["education-records", "visible"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("education_records")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true })
        .order("date", { ascending: false });

      if (error) throw error;
      return data as EducationRecord[];
    },
  });
}

export function useCreateEducationRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (record: Omit<EducationRecord, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("education_records")
        .insert(record)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["education-records"] });
    },
  });
}

export function useUpdateEducationRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...record }: Partial<EducationRecord> & { id: string }) => {
      const { data, error } = await supabase
        .from("education_records")
        .update(record)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["education-records"] });
    },
  });
}

export function useDeleteEducationRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("education_records")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["education-records"] });
    },
  });
}

// Consulting Records
export function useConsultingRecords() {
  return useQuery({
    queryKey: ["consulting-records"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("consulting_records")
        .select("*")
        .order("display_order", { ascending: true })
        .order("date", { ascending: false });

      if (error) throw error;
      return data as ConsultingRecord[];
    },
  });
}

export function useVisibleConsultingRecords() {
  return useQuery({
    queryKey: ["consulting-records", "visible"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("consulting_records")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true })
        .order("date", { ascending: false });

      if (error) throw error;
      return data as ConsultingRecord[];
    },
  });
}

export function useCreateConsultingRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (record: Omit<ConsultingRecord, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase
        .from("consulting_records")
        .insert(record)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["consulting-records"] });
    },
  });
}

export function useUpdateConsultingRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...record }: Partial<ConsultingRecord> & { id: string }) => {
      const { data, error } = await supabase
        .from("consulting_records")
        .update(record)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["consulting-records"] });
    },
  });
}

export function useDeleteConsultingRecord() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("consulting_records")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["consulting-records"] });
    },
  });
}
