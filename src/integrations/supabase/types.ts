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
      commercial_documents: {
        Row: {
          id: string
          document_type: string
          document_number: string
          source_quotation_id: string
          parent_document_id: string | null
          status: string
          document_data: Json
          subtotal: number
          tax_amount: number
          freight: number
          total_amount: number
          currency: string
          client: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          document_type: string
          document_number: string
          source_quotation_id: string
          parent_document_id?: string | null
          status?: string
          document_data?: Json
          subtotal?: number
          tax_amount?: number
          freight?: number
          total_amount?: number
          currency?: string
          client?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          document_type?: string
          document_number?: string
          source_quotation_id?: string
          parent_document_id?: string | null
          status?: string
          document_data?: Json
          subtotal?: number
          tax_amount?: number
          freight?: number
          total_amount?: number
          currency?: string
          client?: Json
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      document_links: {
        Row: {
          id: string
          source_type: string
          source_id: string
          target_type: string
          target_id: string
          link_type: string
          created_at: string
        }
        Insert: {
          id?: string
          source_type: string
          source_id: string
          target_type: string
          target_id: string
          link_type?: string
          created_at?: string
        }
        Update: {
          id?: string
          source_type?: string
          source_id?: string
          target_type?: string
          target_id?: string
          link_type?: string
          created_at?: string
        }
        Relationships: []
      }
      lifecycle_events: {
        Row: {
          id: string
          quotation_id: string | null
          document_id: string | null
          event_type: string
          title: string
          description: string | null
          metadata: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          quotation_id?: string | null
          document_id?: string | null
          event_type: string
          title: string
          description?: string | null
          metadata?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          quotation_id?: string | null
          document_id?: string | null
          event_type?: string
          title?: string
          description?: string | null
          metadata?: Json | null
          created_at?: string
        }
        Relationships: []
      }
      invites: {
        Row: {
          id: string
          email: string
          full_name: string
          contact_number: string
          role: "superadmin" | "owner"
          token: string
          status: string
          invited_by: string | null
          user_id: string | null
          expires_at: string
          accepted_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name: string
          contact_number?: string
          role?: "superadmin" | "owner"
          token?: string
          status?: string
          invited_by?: string | null
          user_id?: string | null
          expires_at?: string
          accepted_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          contact_number?: string
          role?: "superadmin" | "owner"
          token?: string
          status?: string
          invited_by?: string | null
          user_id?: string | null
          expires_at?: string
          accepted_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          contact_number: string
          role: "superadmin" | "owner"
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string
          contact_number?: string
          role?: "superadmin" | "owner"
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          contact_number?: string
          role?: "superadmin" | "owner"
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      quotation_records: {
        Row: {
          id: string
          quote_no: string
          parent_id: string | null
          revision_number: number
          date: string
          valid_until: string | null
          subject: string | null
          client: Json
          project_name: string | null
          reference_rfq: string | null
          prepared_by: string | null
          gst_number: string | null
          status: string
          subtotal: number
          tax_amount: number
          freight: number
          total_amount: number
          currency: string
          payment_terms: string | null
          delivery_terms: string | null
          quotation_data: Json
          branding_snapshot: Json | null
          exported_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          quote_no: string
          parent_id?: string | null
          revision_number?: number
          date?: string
          valid_until?: string | null
          subject?: string | null
          client?: Json
          project_name?: string | null
          reference_rfq?: string | null
          prepared_by?: string | null
          gst_number?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          freight?: number
          total_amount?: number
          currency?: string
          payment_terms?: string | null
          delivery_terms?: string | null
          quotation_data?: Json
          branding_snapshot?: Json | null
          exported_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          quote_no?: string
          parent_id?: string | null
          revision_number?: number
          date?: string
          valid_until?: string | null
          subject?: string | null
          client?: Json
          project_name?: string | null
          reference_rfq?: string | null
          prepared_by?: string | null
          gst_number?: string | null
          status?: string
          subtotal?: number
          tax_amount?: number
          freight?: number
          total_amount?: number
          currency?: string
          payment_terms?: string | null
          delivery_terms?: string | null
          quotation_data?: Json
          branding_snapshot?: Json | null
          exported_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          availability: string | null
          category: string | null
          created_at: string | null
          currency: string | null
          delivery_timeline: string | null
          description: string | null
          id: string
          image_url: string | null
          model: string | null
          name: string
          series: string | null
          specific_terms: string | null
          tags: string[] | null
          unit: string | null
          unit_price: number | null
          updated_at: string | null
        }
        Insert: {
          availability?: string | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_timeline?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          model?: string | null
          name: string
          series?: string | null
          specific_terms?: string | null
          tags?: string[] | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Update: {
          availability?: string | null
          category?: string | null
          created_at?: string | null
          currency?: string | null
          delivery_timeline?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          model?: string | null
          name?: string
          series?: string | null
          specific_terms?: string | null
          tags?: string[] | null
          unit?: string | null
          unit_price?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_invite_by_token: {
        Args: { p_token: string }
        Returns: {
          id: string
          email: string
          full_name: string
          role: "superadmin" | "owner"
          status: string
          expires_at: string
        }[]
      }
      get_my_role: {
        Args: Record<string, never>
        Returns: "superadmin" | "owner"
      }
    }
    Enums: {
      app_role: "superadmin" | "owner"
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
      app_role: ["superadmin", "owner"] as const,
    },
  },
} as const
