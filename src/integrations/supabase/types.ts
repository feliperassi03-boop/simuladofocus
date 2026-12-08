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
      allowed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      assinaturas: {
        Row: {
          aluno_email: string | null
          aluno_nome: string
          asaas_customer_id: string | null
          asaas_subscription_id: string | null
          cpf: string | null
          created_at: string
          data_expiracao: string | null
          id: string
          payment_url: string | null
          plano: string
          status: Database["public"]["Enums"]["subscription_status"]
          updated_at: string
          user_id: string | null
          valor: number | null
        }
        ComputedFields: never
        Insert: {
          aluno_email?: string | null
          aluno_nome?: string
          asaas_customer_id?: string | null
          asaas_subscription_id?: string | null
          cpf?: string | null
          created_at?: string
          data_expiracao?: string | null
          id?: string
          payment_url?: string | null
          plano: string
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id?: string | null
          valor?: number | null
        }
        Update: {
          aluno_email?: string | null
          aluno_nome?: string
          asaas_customer_id?: string | null
          asaas_subscription_id?: string | null
          cpf?: string | null
          created_at?: string
          data_expiracao?: string | null
          id?: string
          payment_url?: string | null
          plano?: string
          status?: Database["public"]["Enums"]["subscription_status"]
          updated_at?: string
          user_id?: string | null
          valor?: number | null
        }
        Relationships: []
      }
      checkout_document_acceptances: {
        Row: {
          acceptance_group_id: string
          accepted_at: string
          applied_coupon: string | null
          buyer_email: string
          buyer_name: string
          document_type: string
          document_version: string
          id: string
          ip_address: unknown
          ip_source: string
          order_value: number
          payment_method: string
          plan_key: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_group_id: string
          accepted_at?: string
          applied_coupon?: string | null
          buyer_email: string
          buyer_name: string
          document_type: string
          document_version: string
          id?: string
          ip_address: unknown
          ip_source: string
          order_value: number
          payment_method: string
          plan_key: string
          user_id?: string | null
        }
        Update: {
          acceptance_group_id?: string
          accepted_at?: string
          applied_coupon?: string | null
          buyer_email?: string
          buyer_name?: string
          document_type?: string
          document_version?: string
          id?: string
          ip_address?: unknown
          ip_source?: string
          order_value?: number
          payment_method?: string
          plan_key?: string
          user_id?: string | null
        }
        Relationships: []
      }
      checkout_pre_registrations: {
        Row: {
          accepted_at: string
          address: NonNullable<Json>
          buyer_email: string
          buyer_name: string
          cpf: string
          id: string
          ip_address: string
          ip_source: string
          phone: string
          privacy_version: string
          terms_version: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          address: NonNullable<Json>
          buyer_email: string
          buyer_name: string
          cpf: string
          id?: string
          ip_address: string
          ip_source: string
          phone: string
          privacy_version: string
          terms_version: string
        }
        Update: {
          accepted_at?: string
          address?: NonNullable<Json>
          buyer_email?: string
          buyer_name?: string
          cpf?: string
          id?: string
          ip_address?: string
          ip_source?: string
          phone?: string
          privacy_version?: string
          terms_version?: string
        }
        Relationships: []
      }
      exam_completions: {
        Row: {
          completed_at: string
          exam_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string
          exam_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          exam_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_completions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_questions: {
        Row: {
          exam_id: string
          id: string
          question_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          exam_id: string
          id?: string
          question_id: string
          sort_order?: number
        }
        Update: {
          exam_id?: string
          id?: string
          question_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "exam_questions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_questions_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      exams: {
        Row: {
          created_at: string
          created_by: string
          exam_type: string
          id: string
          is_active: boolean
          password: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          exam_type?: string
          id?: string
          is_active?: boolean
          password: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string
          exam_type?: string
          id?: string
          is_active?: boolean
          password?: string
          title?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      question_doubts: {
        Row: {
          admin_response: string | null
          admin_response_image_url: string | null
          answered_at: string | null
          answered_by: string | null
          attempt_id: string | null
          created_at: string
          doubt_text: string
          exam_id: string | null
          exam_title: string
          id: string
          question_id: string
          question_number: number | null
          question_text_snapshot: string | null
          read_by_student: boolean
          status: Database["public"]["Enums"]["doubt_status"]
          student_email: string | null
          student_name: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          admin_response_image_url?: string | null
          answered_at?: string | null
          answered_by?: string | null
          attempt_id?: string | null
          created_at?: string
          doubt_text: string
          exam_id?: string | null
          exam_title?: string
          id?: string
          question_id: string
          question_number?: number | null
          question_text_snapshot?: string | null
          read_by_student?: boolean
          status?: Database["public"]["Enums"]["doubt_status"]
          student_email?: string | null
          student_name: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_response?: string | null
          admin_response_image_url?: string | null
          answered_at?: string | null
          answered_by?: string | null
          attempt_id?: string | null
          created_at?: string
          doubt_text?: string
          exam_id?: string | null
          exam_title?: string
          id?: string
          question_id?: string
          question_number?: number | null
          question_text_snapshot?: string | null
          read_by_student?: boolean
          status?: Database["public"]["Enums"]["doubt_status"]
          student_email?: string | null
          student_name?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      questions: {
        Row: {
          comment: string | null
          comment_image_url: string | null
          correct_option: string
          created_at: string
          created_by: string | null
          id: string
          image_url: string | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          question_text: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          comment_image_url?: string | null
          correct_option: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_url?: string | null
          option_a: string
          option_b: string
          option_c: string
          option_d: string
          question_text: string
          video_url?: string | null
        }
        Update: {
          comment?: string | null
          comment_image_url?: string | null
          correct_option?: string
          created_at?: string
          created_by?: string | null
          id?: string
          image_url?: string | null
          option_a?: string
          option_b?: string
          option_c?: string
          option_d?: string
          question_text?: string
          video_url?: string | null
        }
        Relationships: []
      }
      quiz_answers: {
        Row: {
          attempt_id: string
          created_at: string
          id: string
          is_correct: boolean | null
          question_id: string
          selected_option: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          question_id: string
          selected_option?: string | null
        }
        Update: {
          attempt_id?: string
          created_at?: string
          id?: string
          is_correct?: boolean | null
          question_id?: string
          selected_option?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "quiz_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "quiz_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "questions"
            referencedColumns: ["id"]
          },
        ]
      }
      quiz_attempts: {
        Row: {
          completed_at: string | null
          created_at: string
          exam_id: string | null
          guest_email: string | null
          guest_name: string | null
          id: string
          score: number | null
          total_questions: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          exam_id?: string | null
          guest_email?: string | null
          guest_name?: string | null
          id?: string
          score?: number | null
          total_questions?: number | null
          user_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          exam_id?: string | null
          guest_email?: string | null
          guest_name?: string | null
          id?: string
          score?: number | null
          total_questions?: number | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      simulado_signups: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          participant_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          participant_type: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          participant_type?: string
        }
        Relationships: []
      }
      tea_answers: {
        Row: {
          attempt_id: string
          created_at: string
          id: string
          is_correct: boolean
          student_answer: string | null
          sub_index: number
          tea_question_id: string
        }
        ComputedFields: never
        Insert: {
          attempt_id: string
          created_at?: string
          id?: string
          is_correct?: boolean
          student_answer?: string | null
          sub_index: number
          tea_question_id: string
        }
        Update: {
          attempt_id?: string
          created_at?: string
          id?: string
          is_correct?: boolean
          student_answer?: string | null
          sub_index?: number
          tea_question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tea_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "tea_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tea_answers_tea_question_id_fkey"
            columns: ["tea_question_id"]
            isOneToOne: false
            referencedRelation: "tea_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      tea_attempts: {
        Row: {
          completed_at: string | null
          correct_items: number
          created_at: string
          exam_id: string
          id: string
          score: number
          total_items: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          correct_items?: number
          created_at?: string
          exam_id: string
          id?: string
          score?: number
          total_items?: number
          user_id: string
        }
        Update: {
          completed_at?: string | null
          correct_items?: number
          created_at?: string
          exam_id?: string
          id?: string
          score?: number
          total_items?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tea_attempts_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
        ]
      }
      tea_exam_questions: {
        Row: {
          created_at: string
          exam_id: string
          id: string
          question_order: number
          tea_question_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          exam_id: string
          id?: string
          question_order?: number
          tea_question_id: string
        }
        Update: {
          created_at?: string
          exam_id?: string
          id?: string
          question_order?: number
          tea_question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tea_exam_questions_exam_id_fkey"
            columns: ["exam_id"]
            isOneToOne: false
            referencedRelation: "exams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tea_exam_questions_tea_question_id_fkey"
            columns: ["tea_question_id"]
            isOneToOne: false
            referencedRelation: "tea_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      tea_questions: {
        Row: {
          comment: string | null
          comment_image_url: string | null
          created_at: string
          exam_type: string
          id: string
          image_url: string | null
          question_text: string
          sub1_answer_key: string
          sub1_image_url: string | null
          sub1_text: string
          sub2_answer_key: string
          sub2_image_url: string | null
          sub2_text: string
          sub3_answer_key: string
          sub3_image_url: string | null
          sub3_text: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          comment_image_url?: string | null
          created_at?: string
          exam_type?: string
          id?: string
          image_url?: string | null
          question_text: string
          sub1_answer_key: string
          sub1_image_url?: string | null
          sub1_text: string
          sub2_answer_key: string
          sub2_image_url?: string | null
          sub2_text: string
          sub3_answer_key: string
          sub3_image_url?: string | null
          sub3_text: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          comment?: string | null
          comment_image_url?: string | null
          created_at?: string
          exam_type?: string
          id?: string
          image_url?: string | null
          question_text?: string
          sub1_answer_key?: string
          sub1_image_url?: string | null
          sub1_text?: string
          sub2_answer_key?: string
          sub2_image_url?: string | null
          sub2_text?: string
          sub3_answer_key?: string
          sub3_image_url?: string | null
          sub3_text?: string
          updated_at?: string
          video_url?: string | null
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
      user_sessions: {
        Row: {
          active_session_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_session_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          active_session_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      video_doubts: {
        Row: {
          admin_response: string | null
          answered_at: string | null
          created_at: string
          doubt_text: string
          id: string
          lesson_id: string | null
          lesson_title: string
          student_email: string | null
          student_name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          answered_at?: string | null
          created_at?: string
          doubt_text: string
          id?: string
          lesson_id?: string | null
          lesson_title?: string
          student_email?: string | null
          student_name?: string
          user_id: string
        }
        Update: {
          admin_response?: string | null
          answered_at?: string | null
          created_at?: string
          doubt_text?: string
          id?: string
          lesson_id?: string | null
          lesson_title?: string
          student_email?: string | null
          student_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_doubts_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "video_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      video_lessons: {
        Row: {
          created_at: string
          description: string | null
          id: string
          module_id: string
          pdf_name: string | null
          pdf_path: string | null
          sort_order: number
          title: string
          video_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          module_id: string
          pdf_name?: string | null
          pdf_path?: string | null
          sort_order?: number
          title: string
          video_path: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          module_id?: string
          pdf_name?: string | null
          pdf_path?: string | null
          sort_order?: number
          title?: string
          video_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "video_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      video_module_files: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          folder: string | null
          id: string
          module_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          folder?: string | null
          id?: string
          module_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          folder?: string | null
          id?: string
          module_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_module_files_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "video_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      video_modules: {
        Row: {
          created_at: string
          description: string | null
          id: string
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      video_progress: {
        Row: {
          lesson_id: string
          user_id: string
          watched_at: string
        }
        ComputedFields: never
        Insert: {
          lesson_id: string
          user_id: string
          watched_at?: string
        }
        Update: {
          lesson_id?: string
          user_id?: string
          watched_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "video_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_view_question: { Args: { _question_id: string }; Returns: boolean }
      get_bud5_ranking: {
        Args: Record<PropertyKey, never>
        Returns: {
          score: number
          total_questions: number
        }[]
      }
      get_bud6_ranking: {
        Args: Record<PropertyKey, never>
        Returns: {
          score: number
          total_questions: number
        }[]
      }
      has_app_role: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_email_allowed: { Args: { _email: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "student"
      doubt_status: "pending" | "answered" | "resolved" | "archived"
      subscription_status:
        | "pendente"
        | "ativo"
        | "atrasado"
        | "cancelado"
        | "estornado"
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
      app_role: ["admin", "student"],
      doubt_status: ["pending", "answered", "resolved", "archived"],
      subscription_status: [
        "pendente",
        "ativo",
        "atrasado",
        "cancelado",
        "estornado",
      ],
    },
  },
} as const
