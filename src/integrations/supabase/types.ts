export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      contact_inquiries: {
        Row: {
          created_at: string
          email: string
          id: string
          inquiry_type: string
          message: string
          name: string
          organization: string | null
          phone: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          inquiry_type: string
          message: string
          name: string
          organization?: string | null
          phone?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          inquiry_type?: string
          message?: string
          name?: string
          organization?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      inquiry_board: {
        Row: {
          attachment_url: string | null
          author_email: string
          author_name: string
          content: string
          created_at: string
          id: string
          is_answered: boolean
          like_count: number
          password: string
          title: string
          updated_at: string
          view_count: number
        }
        Insert: {
          attachment_url?: string | null
          author_email: string
          author_name: string
          content: string
          created_at?: string
          id?: string
          is_answered?: boolean
          like_count?: number
          password: string
          title: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          attachment_url?: string | null
          author_email?: string
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          is_answered?: boolean
          like_count?: number
          password?: string
          title?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: []
      }
      inquiry_replies: {
        Row: {
          author_name: string
          content: string
          created_at: string
          id: string
          inquiry_id: string
          is_admin: boolean
        }
        Insert: {
          author_name: string
          content: string
          created_at?: string
          id?: string
          inquiry_id: string
          is_admin?: boolean
        }
        Update: {
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          inquiry_id?: string
          is_admin?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "inquiry_replies_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiry_board"
            referencedColumns: ["id"]
          },
        ]
      }
      news: {
        Row: {
          content_points: string[]
          created_at: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          display_tab: Database["public"]["Enums"]["news_tab"]
          id: string
          kaec_comment_action: string
          kaec_comment_impact: string
          kaec_comment_importance: string
          published_at: string
          read_time_minutes: number
          related_news_ids: string[]
          source_name: string
          source_type: string
          source_url: string | null
          summary: string
          thumbnail_url: string | null
          title: string
          topic: Database["public"]["Enums"]["news_topic"]
          updated_at: string
        }
        Insert: {
          content_points?: string[]
          created_at?: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          display_tab?: Database["public"]["Enums"]["news_tab"]
          id?: string
          kaec_comment_action: string
          kaec_comment_impact: string
          kaec_comment_importance: string
          published_at?: string
          read_time_minutes?: number
          related_news_ids?: string[]
          source_name?: string
          source_type?: string
          source_url?: string | null
          summary: string
          thumbnail_url?: string | null
          title: string
          topic: Database["public"]["Enums"]["news_topic"]
          updated_at?: string
        }
        Update: {
          content_points?: string[]
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          display_tab?: Database["public"]["Enums"]["news_tab"]
          id?: string
          kaec_comment_action?: string
          kaec_comment_impact?: string
          kaec_comment_importance?: string
          published_at?: string
          read_time_minutes?: number
          related_news_ids?: string[]
          source_name?: string
          source_type?: string
          source_url?: string | null
          summary?: string
          thumbnail_url?: string | null
          title?: string
          topic?: Database["public"]["Enums"]["news_topic"]
          updated_at?: string
        }
        Relationships: []
      }
      videos: {
        Row: {
          ai_reason: string | null
          channel_name: string
          created_at: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          duration: string
          duration_seconds: number | null
          id: string
          is_todays_pick: boolean
          is_weekly_pick: boolean
          job_tags: string[]
          kaec_commentary: string
          purpose_tags: string[]
          related_video_ids: string[]
          source_type: string
          summary: string
          thumbnail_url: string
          title: string
          tool_tags: string[]
          updated_at: string
          youtube_id: string | null
          youtube_url: string
        }
        Insert: {
          ai_reason?: string | null
          channel_name: string
          created_at?: string
          difficulty: Database["public"]["Enums"]["difficulty_level"]
          duration: string
          duration_seconds?: number | null
          id?: string
          is_todays_pick?: boolean
          is_weekly_pick?: boolean
          job_tags?: string[]
          kaec_commentary: string
          purpose_tags?: string[]
          related_video_ids?: string[]
          source_type?: string
          summary: string
          thumbnail_url: string
          title: string
          tool_tags?: string[]
          updated_at?: string
          youtube_id?: string | null
          youtube_url: string
        }
        Update: {
          ai_reason?: string | null
          channel_name?: string
          created_at?: string
          difficulty?: Database["public"]["Enums"]["difficulty_level"]
          duration?: string
          duration_seconds?: number | null
          id?: string
          is_todays_pick?: boolean
          is_weekly_pick?: boolean
          job_tags?: string[]
          kaec_commentary?: string
          purpose_tags?: string[]
          related_video_ids?: string[]
          source_type?: string
          summary?: string
          thumbnail_url?: string
          title?: string
          tool_tags?: string[]
          updated_at?: string
          youtube_id?: string | null
          youtube_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      difficulty_level: "입문" | "기초" | "실전" | "심화"
      news_tab: "today" | "weekly" | "tools"
      news_topic:
        | "generative_ai"
        | "work_automation"
        | "policy"
        | "tools"
        | "prompt"
        | "video_ai"
        | "education"
        | "research"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      difficulty_level: ["입문", "기초", "실전", "심화"],
      news_tab: ["today", "weekly", "tools"],
      news_topic: [
        "generative_ai",
        "work_automation",
        "policy",
        "tools",
        "prompt",
        "video_ai",
        "education",
        "research",
      ],
    },
  },
} as const
