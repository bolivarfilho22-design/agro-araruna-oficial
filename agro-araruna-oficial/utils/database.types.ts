export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      farmers: {
        Row: {
          address: string
          cpf: string
          created_at: string | null
          id: string
          name: string
          phone: string
          reference: string
          registration_date: string
          updated_at: string | null
        }
        Insert: {
          address: string
          cpf: string
          created_at?: string | null
          id?: string
          name: string
          phone: string
          reference: string
          registration_date: string
          updated_at?: string | null
        }
        Update: {
          address?: string
          cpf?: string
          created_at?: string | null
          id?: string
          name?: string
          phone?: string
          reference?: string
          registration_date?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          address: string
          completion_date: string | null
          cpf: string
          created_at: string | null
          farmer_id: string | null
          farmer_name: string
          id: string
          machine_operator: string | null
          machine_ownership: string | null
          observations: string | null
          reference: string
          request_date: string
          sent_date: string | null
          service_type: string
          status: string
          updated_at: string | null
        }
        Insert: {
          address: string
          completion_date?: string | null
          cpf: string
          created_at?: string | null
          farmer_id?: string | null
          farmer_name: string
          id?: string
          machine_operator?: string | null
          machine_ownership?: string | null
          observations?: string | null
          reference: string
          request_date: string
          sent_date?: string | null
          service_type: string
          status: string
          updated_at?: string | null
        }
        Update: {
          address?: string
          completion_date?: string | null
          cpf?: string
          created_at?: string | null
          farmer_id?: string | null
          farmer_name?: string
          id?: string
          machine_operator?: string | null
          machine_ownership?: string | null
          observations?: string | null
          reference?: string
          request_date?: string
          sent_date?: string | null
          service_type?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_farmer_id_fkey"
            columns: ["farmer_id"]
            isOneToOne: false
            referencedRelation: "farmers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
