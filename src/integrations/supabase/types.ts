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
      ai_demos: {
        Row: {
          content: string
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      anonymous_sessions: {
        Row: {
          created_at: string
          id: string
          interest_categories: string[] | null
          last_seen_at: string
          preferred_difficulty: string | null
          session_id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          interest_categories?: string[] | null
          last_seen_at?: string
          preferred_difficulty?: string | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          interest_categories?: string[] | null
          last_seen_at?: string
          preferred_difficulty?: string | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          content: string
          created_at: string
          id: string
          is_published: boolean
          published_at: string | null
          summary: string
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          summary: string
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_published?: boolean
          published_at?: string | null
          summary?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      consulting_records: {
        Row: {
          content: string
          created_at: string
          date: string
          description: string | null
          display_order: number
          id: string
          is_visible: boolean
          tags: string[]
          thumbnail_url: string | null
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          date: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          tags?: string[]
          thumbnail_url?: string | null
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          date?: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          tags?: string[]
          thumbnail_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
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
      content_interactions: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          dwell_time_seconds: number | null
          id: string
          interaction_type: string
          session_id: string
          user_id: string | null
        }
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          dwell_time_seconds?: number | null
          id?: string
          interaction_type: string
          session_id: string
          user_id?: string | null
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          dwell_time_seconds?: number | null
          id?: string
          interaction_type?: string
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      course_reviews: {
        Row: {
          author_name: string
          branch: string
          content: string
          course_slug: string | null
          created_at: string
          id: string
          is_approved: boolean
          rating: number
          session_id: string | null
          updated_at: string
        }
        Insert: {
          author_name: string
          branch: string
          content: string
          course_slug?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          rating: number
          session_id?: string | null
          updated_at?: string
        }
        Update: {
          author_name?: string
          branch?: string
          content?: string
          course_slug?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          rating?: number
          session_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          created_at: string
          curriculum: Json
          display_order: number
          features: Json
          id: string
          is_visible: boolean
          location: string
          open_date: string
          period: string
          schedule: string
          seats: string
          slug: string
          subtitle: string
          time: string
          title: string
          total_hours: string
          total_weeks: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          curriculum?: Json
          display_order?: number
          features?: Json
          id?: string
          is_visible?: boolean
          location?: string
          open_date?: string
          period?: string
          schedule?: string
          seats?: string
          slug: string
          subtitle?: string
          time?: string
          title: string
          total_hours?: string
          total_weeks?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          curriculum?: Json
          display_order?: number
          features?: Json
          id?: string
          is_visible?: boolean
          location?: string
          open_date?: string
          period?: string
          schedule?: string
          seats?: string
          slug?: string
          subtitle?: string
          time?: string
          title?: string
          total_hours?: string
          total_weeks?: number
          updated_at?: string
        }
        Relationships: []
      }
      education_records: {
        Row: {
          created_at: string
          date: string
          description: string | null
          display_order: number
          id: string
          is_visible: boolean
          tags: string[]
          thumbnail_url: string | null
          title: string
          topic: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          date: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          tags?: string[]
          thumbnail_url?: string | null
          title: string
          topic: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          description?: string | null
          display_order?: number
          id?: string
          is_visible?: boolean
          tags?: string[]
          thumbnail_url?: string | null
          title?: string
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      glossary_terms: {
        Row: {
          category: string
          created_at: string
          display_order: number
          id: string
          is_published: boolean
          long_definition: string | null
          related_terms: string[]
          short_definition: string
          slug: string
          term: string
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          display_order?: number
          id?: string
          is_published?: boolean
          long_definition?: string | null
          related_terms?: string[]
          short_definition: string
          slug: string
          term: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          display_order?: number
          id?: string
          is_published?: boolean
          long_definition?: string | null
          related_terms?: string[]
          short_definition?: string
          slug?: string
          term?: string
          updated_at?: string
        }
        Relationships: []
      }
      infographics: {
        Row: {
          created_at: string
          description: string | null
          display_order: number
          id: string
          image_url: string
          is_visible: boolean
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url: string
          is_visible?: boolean
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          display_order?: number
          id?: string
          image_url?: string
          is_visible?: boolean
          title?: string
          updated_at?: string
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
          {
            foreignKeyName: "inquiry_replies_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "inquiry_board_public"
            referencedColumns: ["id"]
          },
        ]
      }
      live_settings: {
        Row: {
          created_at: string
          embed_url: string
          ended_at: string | null
          id: string
          is_live: boolean
          notice: string
          started_at: string | null
          title: string
          updated_at: string
          vod_url: string | null
          vod_video_id: string | null
        }
        Insert: {
          created_at?: string
          embed_url?: string
          ended_at?: string | null
          id?: string
          is_live?: boolean
          notice?: string
          started_at?: string | null
          title?: string
          updated_at?: string
          vod_url?: string | null
          vod_video_id?: string | null
        }
        Update: {
          created_at?: string
          embed_url?: string
          ended_at?: string | null
          id?: string
          is_live?: boolean
          notice?: string
          started_at?: string | null
          title?: string
          updated_at?: string
          vod_url?: string | null
          vod_video_id?: string | null
        }
        Relationships: []
      }
      news: {
        Row: {
          content: string | null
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
          content?: string | null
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
          content?: string | null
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
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          is_active: boolean
          subscribed_at: string
        }
        Insert: {
          email: string
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean
          subscribed_at?: string
        }
        Relationships: []
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page_path: string
          page_title: string | null
          referrer: string | null
          session_id: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          page_path: string
          page_title?: string | null
          referrer?: string | null
          session_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          page_path?: string
          page_title?: string | null
          referrer?: string | null
          session_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          interest_categories: string[] | null
          preferred_difficulty: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          interest_categories?: string[] | null
          preferred_difficulty?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          interest_categories?: string[] | null
          preferred_difficulty?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      review_reports: {
        Row: {
          created_at: string
          id: string
          reason: string
          reporter_session: string
          review_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          reason: string
          reporter_session: string
          review_id: string
        }
        Update: {
          created_at?: string
          id?: string
          reason?: string
          reporter_session?: string
          review_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "review_reports_review_id_fkey"
            columns: ["review_id"]
            isOneToOne: false
            referencedRelation: "course_reviews"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsor_impressions: {
        Row: {
          created_at: string
          id: string
          impression_type: string
          session_id: string
          sponsored_content_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          impression_type?: string
          session_id: string
          sponsored_content_id: string
        }
        Update: {
          created_at?: string
          id?: string
          impression_type?: string
          session_id?: string
          sponsored_content_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsor_impressions_sponsored_content_id_fkey"
            columns: ["sponsored_content_id"]
            isOneToOne: false
            referencedRelation: "sponsored_content"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsored_content: {
        Row: {
          click_count: number | null
          created_at: string
          description: string
          display_label: string | null
          end_date: string | null
          id: string
          image_url: string | null
          impression_count: number | null
          is_active: boolean
          link_url: string
          min_dwell_time_seconds: number | null
          min_views_required: number | null
          sponsor_name: string
          start_date: string | null
          target_categories: string[] | null
          target_difficulty: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          click_count?: number | null
          created_at?: string
          description: string
          display_label?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          impression_count?: number | null
          is_active?: boolean
          link_url: string
          min_dwell_time_seconds?: number | null
          min_views_required?: number | null
          sponsor_name: string
          start_date?: string | null
          target_categories?: string[] | null
          target_difficulty?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          click_count?: number | null
          created_at?: string
          description?: string
          display_label?: string | null
          end_date?: string | null
          id?: string
          image_url?: string | null
          impression_count?: number | null
          is_active?: boolean
          link_url?: string
          min_dwell_time_seconds?: number | null
          min_views_required?: number | null
          sponsor_name?: string
          start_date?: string | null
          target_categories?: string[] | null
          target_difficulty?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_video_saves: {
        Row: {
          created_at: string
          id: string
          save_type: string
          updated_at: string
          user_id: string
          video_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          save_type: string
          updated_at?: string
          user_id: string
          video_id: string
        }
        Update: {
          created_at?: string
          id?: string
          save_type?: string
          updated_at?: string
          user_id?: string
          video_id?: string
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
      inquiry_board_public: {
        Row: {
          attachment_url: string | null
          author_name: string | null
          content: string | null
          created_at: string | null
          id: string | null
          is_answered: boolean | null
          like_count: number | null
          title: string | null
          updated_at: string | null
          view_count: number | null
        }
        Insert: {
          attachment_url?: string | null
          author_name?: string | null
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_answered?: boolean | null
          like_count?: number | null
          title?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          attachment_url?: string | null
          author_name?: string | null
          content?: string | null
          created_at?: string | null
          id?: string | null
          is_answered?: boolean | null
          like_count?: number | null
          title?: string | null
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: []
      }
    }
    Functions: {
      create_inquiry_reply: {
        Args: {
          p_author_name: string
          p_content: string
          p_inquiry_id: string
          p_password: string
        }
        Returns: string
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_weekly_popular_content: {
        Args: { p_limit?: number }
        Returns: {
          content_id: string
          content_type: string
          view_count: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_inquiry_like: {
        Args: { p_inquiry_id: string }
        Returns: undefined
      }
      increment_inquiry_view: {
        Args: { p_inquiry_id: string }
        Returns: undefined
      }
      increment_sponsor_click: {
        Args: { content_id: string }
        Returns: undefined
      }
      increment_sponsor_impression: {
        Args: { content_id: string }
        Returns: undefined
      }
      kaec_email_html_escape: { Args: { value: string }; Returns: string }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      difficulty_level: "입문" | "기초" | "실전" | "심화"
      news_tab: "today" | "weekly" | "tools" | "ceo_column" | "featured"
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
      app_role: ["admin", "moderator", "user"],
      difficulty_level: ["입문", "기초", "실전", "심화"],
      news_tab: ["today", "weekly", "tools", "ceo_column", "featured"],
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
