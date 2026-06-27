export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      aliases: {
        Row: {
          id: string
          user_id: string
          alias: string
          label: string | null
          is_active: boolean
          emails_received: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          alias: string
          label?: string | null
          is_active?: boolean
          emails_received?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          alias?: string
          label?: string | null
          is_active?: boolean
          emails_received?: number
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      emails: {
        Row: {
          id: string
          alias_id: string
          user_id: string
          from_email: string
          from_name: string | null
          subject: string
          body_text: string | null
          body_html: string | null
          received_at: string
          is_read: boolean
          raw_payload: Json | null
        }
        Insert: {
          id?: string
          alias_id: string
          user_id: string
          from_email: string
          from_name?: string | null
          subject: string
          body_text?: string | null
          body_html?: string | null
          received_at?: string
          is_read?: boolean
          raw_payload?: Json | null
        }
        Update: {
          id?: string
          alias_id?: string
          user_id?: string
          from_email?: string
          from_name?: string | null
          subject?: string
          body_text?: string | null
          body_html?: string | null
          received_at?: string
          is_read?: boolean
          raw_payload?: Json | null
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type Alias = Database['public']['Tables']['aliases']['Row']
export type Email = Database['public']['Tables']['emails']['Row']
