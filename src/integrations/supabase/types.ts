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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          created_at: string
          granted: boolean
          id: string
          required_roles: string[] | null
          route: string
          user_agent: string | null
          user_email: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted: boolean
          id?: string
          required_roles?: string[] | null
          route: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          granted?: boolean
          id?: string
          required_roles?: string[] | null
          route?: string
          user_agent?: string | null
          user_email?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_analysis_history: {
        Row: {
          analysis_result: NonNullable<Json>
          analysis_type: string
          attempt_id: string | null
          created_at: string
          id: string
          model_used: string | null
          participant_id: string | null
          test_id: string | null
        }
        ComputedFields: never
        Insert: {
          analysis_result?: NonNullable<Json>
          analysis_type?: string
          attempt_id?: string | null
          created_at?: string
          id?: string
          model_used?: string | null
          participant_id?: string | null
          test_id?: string | null
        }
        Update: {
          analysis_result?: NonNullable<Json>
          analysis_type?: string
          attempt_id?: string | null
          created_at?: string
          id?: string
          model_used?: string | null
          participant_id?: string | null
          test_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_analysis_history_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "test_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_analysis_history_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_finetune_jobs: {
        Row: {
          base_model: string
          created_at: string
          created_by: string | null
          error: string | null
          examples_count: number
          fine_tuned_model: string | null
          id: string
          provider_id: string | null
          provider_job_id: string | null
          status: string
          subject_id: string | null
          training_file_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_model: string
          created_at?: string
          created_by?: string | null
          error?: string | null
          examples_count?: number
          fine_tuned_model?: string | null
          id?: string
          provider_id?: string | null
          provider_job_id?: string | null
          status?: string
          subject_id?: string | null
          training_file_id?: string | null
          updated_at?: string
        }
        Update: {
          base_model?: string
          created_at?: string
          created_by?: string | null
          error?: string | null
          examples_count?: number
          fine_tuned_model?: string | null
          id?: string
          provider_id?: string | null
          provider_job_id?: string | null
          status?: string
          subject_id?: string | null
          training_file_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_finetune_jobs_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "ai_providers"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_mistake_explanations: {
        Row: {
          attempt_id: string
          created_at: string
          explanation: NonNullable<Json>
          id: string
          question_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          created_at?: string
          explanation: NonNullable<Json>
          id?: string
          question_id: string
          user_id: string
        }
        Update: {
          attempt_id?: string
          created_at?: string
          explanation?: NonNullable<Json>
          id?: string
          question_id?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_providers: {
        Row: {
          api_key: string
          base_url: string
          created_at: string
          id: string
          is_active: boolean
          model: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_key: string
          base_url: string
          created_at?: string
          id?: string
          is_active?: boolean
          model: string
          name: string
          updated_at?: string
        }
        Update: {
          api_key?: string
          base_url?: string
          created_at?: string
          id?: string
          is_active?: boolean
          model?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_study_plans: {
        Row: {
          created_at: string
          id: string
          plan: NonNullable<Json>
          subject: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          plan: NonNullable<Json>
          subject?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          plan?: NonNullable<Json>
          subject?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_tutor_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          role: string
          subject: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          role: string
          subject?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          role?: string
          subject?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_usage: {
        Row: {
          count: number
          day: string
          tool: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          day?: string
          tool: string
          user_id: string
        }
        Update: {
          count?: number
          day?: string
          tool?: string
          user_id?: string
        }
        Relationships: []
      }
      al_xorazmiy_chat_messages: {
        Row: {
          attempt_id: string | null
          content: string
          created_at: string
          id: string
          participant_id: string
          role: string
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          content: string
          created_at?: string
          id?: string
          participant_id: string
          role: string
        }
        Update: {
          attempt_id?: string | null
          content?: string
          created_at?: string
          id?: string
          participant_id?: string
          role?: string
        }
        Relationships: []
      }
      attempt_analytics_applied: {
        Row: {
          applied_at: string
          attempt_id: string
        }
        ComputedFields: never
        Insert: {
          applied_at?: string
          attempt_id: string
        }
        Update: {
          applied_at?: string
          attempt_id?: string
        }
        Relationships: []
      }
      exam_violations: {
        Row: {
          attempt_id: string | null
          created_at: string
          details: string | null
          id: string
          participant_id: string | null
          session_id: string | null
          user_id: string | null
          violation_type: string
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          participant_id?: string | null
          session_id?: string | null
          user_id?: string | null
          violation_type: string
        }
        Update: {
          attempt_id?: string | null
          created_at?: string
          details?: string | null
          id?: string
          participant_id?: string | null
          session_id?: string | null
          user_id?: string | null
          violation_type?: string
        }
        Relationships: []
      }
      feedback: {
        Row: {
          created_at: string
          email: string | null
          id: string
          message: string
          name: string | null
          page: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          message: string
          name?: string | null
          page?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          message?: string
          name?: string | null
          page?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      live_participants: {
        Row: {
          attempt_id: string | null
          created_at: string
          display_name: string
          finished_at: string | null
          id: string
          joined_at: string
          participant_id: string
          session_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          created_at?: string
          display_name: string
          finished_at?: string | null
          id?: string
          joined_at?: string
          participant_id: string
          session_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          attempt_id?: string | null
          created_at?: string
          display_name?: string
          finished_at?: string | null
          id?: string
          joined_at?: string
          participant_id?: string
          session_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "live_participants_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "live_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      live_sessions: {
        Row: {
          code: string
          created_at: string
          duration_seconds: number
          ends_at: string | null
          host_user_id: string
          id: string
          published_at: string | null
          starts_at: string
          status: Database["public"]["Enums"]["live_session_status"]
          test_id: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          created_at?: string
          duration_seconds?: number
          ends_at?: string | null
          host_user_id: string
          id?: string
          published_at?: string | null
          starts_at: string
          status?: Database["public"]["Enums"]["live_session_status"]
          test_id: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          code?: string
          created_at?: string
          duration_seconds?: number
          ends_at?: string | null
          host_user_id?: string
          id?: string
          published_at?: string | null
          starts_at?: string
          status?: Database["public"]["Enums"]["live_session_status"]
          test_id?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_sessions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      live_settings: {
        Row: {
          auto_delete_enabled: boolean
          default_duration_minutes: number
          id: boolean
          retention_days: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_delete_enabled?: boolean
          default_duration_minutes?: number
          id?: boolean
          retention_days?: number
          updated_at?: string
        }
        Update: {
          auto_delete_enabled?: boolean
          default_duration_minutes?: number
          id?: boolean
          retention_days?: number
          updated_at?: string
        }
        Relationships: []
      }
      payment_settings: {
        Row: {
          bank_name: string
          card_holder: string
          card_number: string
          id: boolean
          instructions: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          bank_name?: string
          card_holder?: string
          card_number?: string
          id?: boolean
          instructions?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          bank_name?: string
          card_holder?: string
          card_number?: string
          id?: boolean
          instructions?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      plan_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          provider: string
          status: string
          test_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          provider?: string
          status?: string
          test_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          provider?: string
          status?: string
          test_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      plan_settings: {
        Row: {
          mocks_limit: number
          monthly_price: number
          plan: Database["public"]["Enums"]["subscription_plan"]
          updated_at: string
          yearly_price: number
        }
        ComputedFields: never
        Insert: {
          mocks_limit?: number
          monthly_price?: number
          plan: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          yearly_price?: number
        }
        Update: {
          mocks_limit?: number
          monthly_price?: number
          plan?: Database["public"]["Enums"]["subscription_plan"]
          updated_at?: string
          yearly_price?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
          username?: string | null
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
          username?: string | null
        }
        Relationships: []
      }
      question_analyses: {
        Row: {
          ai_feedback: Json | null
          attempt_id: string
          created_at: string
          id: string
          is_correct: boolean | null
          max_points: number | null
          p_correct: number | null
          points_earned: number | null
          question_id: string
          question_type: string
          rasch_points: number | null
          user_answer: Json | null
        }
        ComputedFields: never
        Insert: {
          ai_feedback?: Json | null
          attempt_id: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          max_points?: number | null
          p_correct?: number | null
          points_earned?: number | null
          question_id: string
          question_type: string
          rasch_points?: number | null
          user_answer?: Json | null
        }
        Update: {
          ai_feedback?: Json | null
          attempt_id?: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          max_points?: number | null
          p_correct?: number | null
          points_earned?: number | null
          question_id?: string
          question_type?: string
          rasch_points?: number | null
          user_answer?: Json | null
        }
        Relationships: []
      }
      question_analytics: {
        Row: {
          avg_time_seconds: number | null
          correct_count: number
          difficulty_score: number | null
          discrimination_index: number | null
          id: string
          incorrect_count: number
          question_id: string
          skipped_count: number
          test_id: string
          total_attempts: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avg_time_seconds?: number | null
          correct_count?: number
          difficulty_score?: number | null
          discrimination_index?: number | null
          id?: string
          incorrect_count?: number
          question_id: string
          skipped_count?: number
          test_id: string
          total_attempts?: number
          updated_at?: string
        }
        Update: {
          avg_time_seconds?: number | null
          correct_count?: number
          difficulty_score?: number | null
          discrimination_index?: number | null
          id?: string
          incorrect_count?: number
          question_id?: string
          skipped_count?: number
          test_id?: string
          total_attempts?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "question_analytics_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: true
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_analytics_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: true
            referencedRelation: "questions_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_analytics_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      question_bank: {
        Row: {
          created_at: string
          has_figure: boolean
          id: string
          items: Json | null
          options: Json | null
          parts: Json | null
          q_type: string
          qnum: number
          quality: string
          source_date: string | null
          source_id: string
          source_kind: string
          subject_key: string
          text: string | null
          text_reliable: boolean
          topic: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          has_figure?: boolean
          id: string
          items?: Json | null
          options?: Json | null
          parts?: Json | null
          q_type: string
          qnum: number
          quality?: string
          source_date?: string | null
          source_id: string
          source_kind?: string
          subject_key?: string
          text?: string | null
          text_reliable?: boolean
          topic?: string | null
        }
        Update: {
          created_at?: string
          has_figure?: boolean
          id?: string
          items?: Json | null
          options?: Json | null
          parts?: Json | null
          q_type?: string
          qnum?: number
          quality?: string
          source_date?: string | null
          source_id?: string
          source_kind?: string
          subject_key?: string
          text?: string | null
          text_reliable?: boolean
          topic?: string | null
        }
        Relationships: []
      }
      questions: {
        Row: {
          condition_a_ru: string | null
          condition_a_uz: string | null
          condition_b_ru: string | null
          condition_b_uz: string | null
          correct_option: number
          created_at: string
          id: string
          image_url: string | null
          max_points: number | null
          model_answer_en: string | null
          model_answer_ru: string | null
          model_answer_uz: string | null
          options: NonNullable<Json>
          order_index: number
          points: number
          points_a: number | null
          points_b: number | null
          question_text_en: string | null
          question_text_ru: string | null
          question_text_uz: string
          question_type: Database["public"]["Enums"]["question_type"]
          rubric_ru: string | null
          rubric_uz: string | null
          test_id: string
        }
        ComputedFields: never
        Insert: {
          condition_a_ru?: string | null
          condition_a_uz?: string | null
          condition_b_ru?: string | null
          condition_b_uz?: string | null
          correct_option: number
          created_at?: string
          id?: string
          image_url?: string | null
          max_points?: number | null
          model_answer_en?: string | null
          model_answer_ru?: string | null
          model_answer_uz?: string | null
          options?: NonNullable<Json>
          order_index?: number
          points?: number
          points_a?: number | null
          points_b?: number | null
          question_text_en?: string | null
          question_text_ru?: string | null
          question_text_uz: string
          question_type?: Database["public"]["Enums"]["question_type"]
          rubric_ru?: string | null
          rubric_uz?: string | null
          test_id: string
        }
        Update: {
          condition_a_ru?: string | null
          condition_a_uz?: string | null
          condition_b_ru?: string | null
          condition_b_uz?: string | null
          correct_option?: number
          created_at?: string
          id?: string
          image_url?: string | null
          max_points?: number | null
          model_answer_en?: string | null
          model_answer_ru?: string | null
          model_answer_uz?: string | null
          options?: NonNullable<Json>
          order_index?: number
          points?: number
          points_a?: number | null
          points_b?: number | null
          question_text_en?: string | null
          question_text_ru?: string | null
          question_text_uz?: string
          question_type?: Database["public"]["Enums"]["question_type"]
          rubric_ru?: string | null
          rubric_uz?: string | null
          test_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "questions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      rasch_settings: {
        Row: {
          id: boolean
          p_max: number
          p_min: number
          prior_mean: number
          prior_strength: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          p_max?: number
          p_min?: number
          prior_mean?: number
          prior_strength?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          p_max?: number
          p_min?: number
          prior_mean?: number
          prior_strength?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      student_rankings: {
        Row: {
          avg_score: number
          best_score: number
          full_name: string
          grade: string | null
          id: string
          last_test_at: string | null
          participant_id: string
          rank_position: number | null
          total_score: number
          total_tests: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avg_score?: number
          best_score?: number
          full_name: string
          grade?: string | null
          id?: string
          last_test_at?: string | null
          participant_id: string
          rank_position?: number | null
          total_score?: number
          total_tests?: number
          updated_at?: string
        }
        Update: {
          avg_score?: number
          best_score?: number
          full_name?: string
          grade?: string | null
          id?: string
          last_test_at?: string | null
          participant_id?: string
          rank_position?: number | null
          total_score?: number
          total_tests?: number
          updated_at?: string
        }
        Relationships: []
      }
      subjects: {
        Row: {
          created_at: string
          enabled: boolean | null
          id: string
          name_en: string | null
          name_qq: string | null
          name_ru: string | null
          name_uz: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean | null
          id?: string
          name_en?: string | null
          name_qq?: string | null
          name_ru?: string | null
          name_uz: string
        }
        Update: {
          created_at?: string
          enabled?: boolean | null
          id?: string
          name_en?: string | null
          name_qq?: string | null
          name_ru?: string | null
          name_uz?: string
        }
        Relationships: []
      }
      sunday_free_redemptions: {
        Row: {
          id: string
          redeemed_at: string
          test_id: string
          user_id: string
          weekday_tashkent: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          redeemed_at?: string
          test_id: string
          user_id: string
          weekday_tashkent: number
        }
        Update: {
          id?: string
          redeemed_at?: string
          test_id?: string
          user_id?: string
          weekday_tashkent?: number
        }
        Relationships: [
          {
            foreignKeyName: "sunday_free_redemptions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      test_attempts: {
        Row: {
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          correct_answers: number | null
          evaluation_status: string | null
          finished_at: string | null
          id: string
          mcq_score: number | null
          participant_id: string
          score: number | null
          session_id: string | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          test_id: string
          total_questions: number | null
          written_answers: Json | null
          written_score: number | null
        }
        ComputedFields: never
        Insert: {
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          correct_answers?: number | null
          evaluation_status?: string | null
          finished_at?: string | null
          id?: string
          mcq_score?: number | null
          participant_id: string
          score?: number | null
          session_id?: string | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          test_id: string
          total_questions?: number | null
          written_answers?: Json | null
          written_score?: number | null
        }
        Update: {
          ai_evaluation?: Json | null
          answers?: NonNullable<Json>
          correct_answers?: number | null
          evaluation_status?: string | null
          finished_at?: string | null
          id?: string
          mcq_score?: number | null
          participant_id?: string
          score?: number | null
          session_id?: string | null
          started_at?: string
          status?: Database["public"]["Enums"]["attempt_status"]
          test_id?: string
          total_questions?: number | null
          written_answers?: Json | null
          written_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "test_attempts_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "test_participants"
            referencedColumns: ["participant_id"]
          },
          {
            foreignKeyName: "test_attempts_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "live_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "test_attempts_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      test_participants: {
        Row: {
          created_at: string
          full_name: string
          id: string
          participant_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          participant_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          participant_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      test_pricing: {
        Row: {
          is_free: boolean
          price_uzs: number
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          is_free?: boolean
          price_uzs?: number
          test_id: string
          updated_at?: string
        }
        Update: {
          is_free?: boolean
          price_uzs?: number
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "test_pricing_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: true
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      test_purchases: {
        Row: {
          amount: number
          created_at: string
          id: string
          test_id: string
          txn_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          test_id: string
          txn_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          test_id?: string
          txn_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tests: {
        Row: {
          allow_retry: boolean
          created_at: string
          created_by: string | null
          description_uz: string | null
          duration_minutes: number
          id: string
          is_sunday_free: boolean
          negative_marking: boolean
          randomize_options: boolean
          randomize_questions: boolean
          scheduled_start: string | null
          subject_id: string | null
          test_code: string | null
          test_format: string | null
          title_en: string | null
          title_ru: string | null
          title_uz: string
          updated_at: string
          visibility: Database["public"]["Enums"]["test_visibility"]
        }
        ComputedFields: never
        Insert: {
          allow_retry?: boolean
          created_at?: string
          created_by?: string | null
          description_uz?: string | null
          duration_minutes?: number
          id?: string
          is_sunday_free?: boolean
          negative_marking?: boolean
          randomize_options?: boolean
          randomize_questions?: boolean
          scheduled_start?: string | null
          subject_id?: string | null
          test_code?: string | null
          test_format?: string | null
          title_en?: string | null
          title_ru?: string | null
          title_uz: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["test_visibility"]
        }
        Update: {
          allow_retry?: boolean
          created_at?: string
          created_by?: string | null
          description_uz?: string | null
          duration_minutes?: number
          id?: string
          is_sunday_free?: boolean
          negative_marking?: boolean
          randomize_options?: boolean
          randomize_questions?: boolean
          scheduled_start?: string | null
          subject_id?: string | null
          test_code?: string | null
          test_format?: string | null
          title_en?: string | null
          title_ru?: string | null
          title_uz?: string
          updated_at?: string
          visibility?: Database["public"]["Enums"]["test_visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "tests_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      trigger_error_log: {
        Row: {
          attempt_id: string | null
          created_at: string
          detail: string | null
          id: string
          message: string | null
          source: string
          sqlstate: string | null
          test_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_id?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          message?: string | null
          source: string
          sqlstate?: string | null
          test_id?: string | null
        }
        Update: {
          attempt_id?: string | null
          created_at?: string
          detail?: string | null
          id?: string
          message?: string | null
          source?: string
          sqlstate?: string | null
          test_id?: string | null
        }
        Relationships: []
      }
      usage_counters: {
        Row: {
          ai_requests: number
          id: string
          image_uploads: number
          mocks_taken: number
          period_month: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_requests?: number
          id?: string
          image_uploads?: number
          mocks_taken?: number
          period_month: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_requests?: number
          id?: string
          image_uploads?: number
          mocks_taken?: number
          period_month?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_plans: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          started_at?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          plan?: Database["public"]["Enums"]["subscription_plan"]
          started_at?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      wallet_transactions: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          paid_at: string | null
          provider: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id: string | null
          status: Database["public"]["Enums"]["wallet_txn_status"]
          type: Database["public"]["Enums"]["wallet_txn_type"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          paid_at?: string | null
          provider: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id?: string | null
          status?: Database["public"]["Enums"]["wallet_txn_status"]
          type?: Database["public"]["Enums"]["wallet_txn_type"]
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          metadata?: NonNullable<Json>
          paid_at?: string | null
          provider?: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id?: string | null
          status?: Database["public"]["Enums"]["wallet_txn_status"]
          type?: Database["public"]["Enums"]["wallet_txn_type"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      wallets: {
        Row: {
          balance: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          currency?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          currency?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      questions_public: {
        Row: {
          condition_a_ru: string | null
          condition_a_uz: string | null
          condition_b_ru: string | null
          condition_b_uz: string | null
          created_at: string | null
          id: string | null
          image_url: string | null
          max_points: number | null
          options: Json | null
          order_index: number | null
          points: number | null
          question_text_en: string | null
          question_text_ru: string | null
          question_text_uz: string | null
          question_type: Database["public"]["Enums"]["question_type"] | null
          test_id: string | null
        }
        ComputedFields: never
        Insert: {
          condition_a_ru?: string | null
          condition_a_uz?: string | null
          condition_b_ru?: string | null
          condition_b_uz?: string | null
          created_at?: string | null
          id?: string | null
          image_url?: string | null
          max_points?: number | null
          options?: Json | null
          order_index?: number | null
          points?: number | null
          question_text_en?: string | null
          question_text_ru?: string | null
          question_text_uz?: string | null
          question_type?: Database["public"]["Enums"]["question_type"] | null
          test_id?: string | null
        }
        Update: {
          condition_a_ru?: string | null
          condition_a_uz?: string | null
          condition_b_ru?: string | null
          condition_b_uz?: string | null
          created_at?: string | null
          id?: string | null
          image_url?: string | null
          max_points?: number | null
          options?: Json | null
          order_index?: number | null
          points?: number | null
          question_text_en?: string | null
          question_text_ru?: string | null
          question_text_uz?: string | null
          question_type?: Database["public"]["Enums"]["question_type"] | null
          test_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "questions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      admin_set_user_plan: {
        Args: {
          _months?: number
          _plan: Database["public"]["Enums"]["subscription_plan"]
          _user_id: string
        }
        Returns: {
          created_at: string
          expires_at: string | null
          id: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_plans"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      admin_test_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          attempts: number
          avg_score: number
          is_sunday_free: boolean
          sunday_redemptions: number
          test_id: string
          title: string
          unique_participants: number
        }[]
      }
      admin_users_overview: {
        Args: { _limit?: number; _search?: string }
        Returns: {
          balance: number
          email: string
          expires_at: string
          full_name: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          user_id: string
          username: string
        }[]
      }
      admin_wallet_transactions: {
        Args: { _limit?: number; _status?: string }
        Returns: {
          amount: number
          created_at: string
          currency: string
          email: string
          full_name: string
          id: string
          metadata: Json
          paid_at: string
          provider: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id: string
          status: Database["public"]["Enums"]["wallet_txn_status"]
          type: Database["public"]["Enums"]["wallet_txn_type"]
          user_id: string
          username: string
        }[]
      }
      bump_ai_usage: {
        Args: { _day: string; _tool: string; _user_id: string }
        Returns: number
      }
      can_start_attempt: { Args: { _test_id: string }; Returns: boolean }
      cancel_wallet_transaction: {
        Args: { _reason?: string; _txn_id: string }
        Returns: {
          amount: number
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          paid_at: string | null
          provider: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id: string | null
          status: Database["public"]["Enums"]["wallet_txn_status"]
          type: Database["public"]["Enums"]["wallet_txn_type"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallet_transactions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      cleanup_old_live_sessions: { Args: { _force?: boolean }; Returns: number }
      credit_wallet_for_transaction: {
        Args: { _provider_txn_id?: string; _txn_id: string }
        Returns: {
          amount: number
          created_at: string
          currency: string
          id: string
          metadata: NonNullable<Json>
          paid_at: string | null
          provider: Database["public"]["Enums"]["wallet_provider"]
          provider_txn_id: string | null
          status: Database["public"]["Enums"]["wallet_txn_status"]
          type: Database["public"]["Enums"]["wallet_txn_type"]
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallet_transactions"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      ensure_profile: {
        Args: { _username?: string }
        Returns: {
          created_at: string
          full_name: string | null
          id: string
          updated_at: string
          user_id: string
          username: string | null
        }
        SetofOptions: {
          from: "*"
          to: "profiles"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      ensure_wallet: {
        Args: { _user_id: string }
        Returns: {
          balance: number
          created_at: string
          currency: string
          id: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "wallets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      find_live_session_by_code: {
        Args: { _code: string }
        Returns: {
          code: string
          ends_at: string
          id: string
          starts_at: string
          status: string
          test_id: string
        }[]
      }
      generate_participant_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_session_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_test_code: { Args: Record<PropertyKey, never>; Returns: string }
      get_attempt_status: {
        Args: { _participant_id?: string; p_attempt_id: string }
        Returns: {
          ai_evaluation: Json
          evaluation_status: string
          score: number
          written_score: number
        }[]
      }
      get_live_participants: {
        Args: { _session_id: string }
        Returns: {
          attempt_id: string
          display_name: string
          finished_at: string
          id: string
          joined_at: string
          participant_id: string
          session_id: string
        }[]
      }
      get_live_session_code: { Args: { _session_id: string }; Returns: string }
      get_public_questions: {
        Args: { p_test_id: string }
        Returns: {
          condition_a_ru: string
          condition_a_uz: string
          condition_b_ru: string
          condition_b_uz: string
          created_at: string
          id: string
          image_url: string
          max_points: number
          options: Json
          order_index: number
          points: number
          question_text_en: string
          question_text_ru: string
          question_text_uz: string
          question_type: Database["public"]["Enums"]["question_type"]
          test_id: string
        }[]
      }
      get_test_attempt_by_id: {
        Args: { _participant_id?: string; p_attempt_id: string }
        Returns: {
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          correct_answers: number | null
          evaluation_status: string | null
          finished_at: string | null
          id: string
          mcq_score: number | null
          participant_id: string
          score: number | null
          session_id: string | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          test_id: string
          total_questions: number | null
          written_answers: Json | null
          written_score: number | null
        }[]
        SetofOptions: {
          from: "*"
          to: "test_attempts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_user_plan: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["subscription_plan"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_usage_counter: {
        Args: { _field: string }
        Returns: {
          ai_requests: number
          id: string
          image_uploads: number
          mocks_taken: number
          period_month: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "usage_counters"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      is_known_participant: {
        Args: { _participant_id: string }
        Returns: boolean
      }
      link_my_participants: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      log_admin_audit: {
        Args: {
          _granted: boolean
          _required_roles: string[]
          _route: string
          _user_agent?: string
        }
        Returns: undefined
      }
      log_exam_violation: {
        Args: {
          _attempt_id: string
          _details?: string
          _participant_id?: string
          _session_id?: string
          _violation_type?: string
        }
        Returns: string
      }
      log_trigger_error: {
        Args: {
          _attempt_id: string
          _detail: string
          _message: string
          _source: string
          _sqlstate: string
          _test_id: string
        }
        Returns: undefined
      }
      lookup_email_by_username: { Args: { _username: string }; Returns: string }
      purchase_plan_with_wallet: {
        Args: {
          _billing: string
          _plan: Database["public"]["Enums"]["subscription_plan"]
        }
        Returns: {
          created_at: string
          expires_at: string | null
          id: string
          plan: Database["public"]["Enums"]["subscription_plan"]
          started_at: string
          status: string
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "user_plans"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      purchase_test_with_wallet: {
        Args: { _test_id: string }
        Returns: {
          amount: number
          created_at: string
          id: string
          test_id: string
          txn_id: string | null
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "test_purchases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      start_test_attempt: {
        Args: {
          _full_name: string
          _participant_id: string
          _session_id?: string
          _test_id: string
          _total_questions?: number
        }
        Returns: {
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          correct_answers: number | null
          evaluation_status: string | null
          finished_at: string | null
          id: string
          mcq_score: number | null
          participant_id: string
          score: number | null
          session_id: string | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          test_id: string
          total_questions: number | null
          written_answers: Json | null
          written_score: number | null
        }
        SetofOptions: {
          from: "*"
          to: "test_attempts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      update_test_attempt: {
        Args: {
          _answers: Json
          _attempt_id: string
          _finish?: boolean
          _participant_id: string
          _written_answers: Json
        }
        Returns: {
          ai_evaluation: Json | null
          answers: NonNullable<Json>
          correct_answers: number | null
          evaluation_status: string | null
          finished_at: string | null
          id: string
          mcq_score: number | null
          participant_id: string
          score: number | null
          session_id: string | null
          started_at: string
          status: Database["public"]["Enums"]["attempt_status"]
          test_id: string
          total_questions: number | null
          written_answers: Json | null
          written_score: number | null
        }
        SetofOptions: {
          from: "*"
          to: "test_attempts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      user_has_purchased_test: {
        Args: { _test_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "super_admin" | "editor" | "analyst"
      attempt_status: "in_progress" | "finished"
      live_session_status: "scheduled" | "lobby" | "running" | "ended"
      question_type: "single_choice" | "written"
      subscription_plan: "free" | "pro" | "premium"
      test_visibility: "public" | "private" | "paid"
      wallet_provider: "payme" | "click" | "manual"
      wallet_txn_status:
        | "pending"
        | "paid"
        | "failed"
        | "cancelled"
        | "refunded"
      wallet_txn_type: "topup" | "spend" | "refund" | "adjustment"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "user", "super_admin", "editor", "analyst"],
      attempt_status: ["in_progress", "finished"],
      live_session_status: ["scheduled", "lobby", "running", "ended"],
      question_type: ["single_choice", "written"],
      subscription_plan: ["free", "pro", "premium"],
      test_visibility: ["public", "private", "paid"],
      wallet_provider: ["payme", "click", "manual"],
      wallet_txn_status: ["pending", "paid", "failed", "cancelled", "refunded"],
      wallet_txn_type: ["topup", "spend", "refund", "adjustment"],
    },
  },
} as const
