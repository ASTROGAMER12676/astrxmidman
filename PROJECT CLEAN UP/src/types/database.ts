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
      profiles: {
        Row: {
          id: string
          email: string | null
          username: string | null
          nickname: string | null
          avatar_url: string | null
          region: string
          role: 'user' | 'middleman' | 'moderator' | 'admin'
          reputation: number
          review_count: number
          is_online: boolean
          last_seen: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          username?: string | null
          nickname?: string | null
          avatar_url?: string | null
          region?: string
          role?: 'user' | 'middleman' | 'moderator' | 'admin'
          reputation?: number
          review_count?: number
          is_online?: boolean
          last_seen?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          username?: string | null
          nickname?: string | null
          avatar_url?: string | null
          region?: string
          role?: 'user' | 'middleman' | 'moderator' | 'admin'
          reputation?: number
          review_count?: number
          is_online?: boolean
          last_seen?: string
          updated_at?: string
        }
      }
      middleman_profiles: {
        Row: {
          id: string
          user_id: string
          bmgo_id: string | null
          languages: string[]
          fee_percentage: number
          verification_level: 'pending' | 'verified' | 'elite' | 'official' | 'suspended' | 'banned'
          presence: 'online' | 'busy' | 'in-trade' | 'offline'
          deals_completed: number
          success_rate: number
          trust_score: number
          response_speed: string
          about: string | null
          availability: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bmgo_id?: string | null
          languages?: string[]
          fee_percentage?: number
          verification_level?: 'pending' | 'verified' | 'elite' | 'official' | 'suspended' | 'banned'
          presence?: 'online' | 'busy' | 'in-trade' | 'offline'
          deals_completed?: number
          success_rate?: number
          trust_score?: number
          response_speed?: string
          about?: string | null
          availability?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          bmgo_id?: string | null
          languages?: string[]
          fee_percentage?: number
          verification_level?: 'pending' | 'verified' | 'elite' | 'official' | 'suspended' | 'banned'
          presence?: 'online' | 'busy' | 'in-trade' | 'offline'
          deals_completed?: number
          success_rate?: number
          trust_score?: number
          response_speed?: string
          about?: string | null
          availability?: string
          updated_at?: string
        }
      }
      chats: {
        Row: {
          id: string
          participant_one: string
          participant_two: string
          last_message: string | null
          last_message_time: string
          is_pinned_one: boolean
          is_pinned_two: boolean
          unread_count_one: number
          unread_count_two: number
          created_at: string
        }
        Insert: {
          id?: string
          participant_one: string
          participant_two: string
          last_message?: string | null
          last_message_time?: string
          is_pinned_one?: boolean
          is_pinned_two?: boolean
          unread_count_one?: number
          unread_count_two?: number
          created_at?: string
        }
        Update: {
          participant_one?: string
          participant_two?: string
          last_message?: string | null
          last_message_time?: string
          is_pinned_one?: boolean
          is_pinned_two?: boolean
          unread_count_one?: number
          unread_count_two?: number
        }
      }
      messages: {
        Row: {
          id: string
          chat_id: string
          sender_id: string
          content: string
          message_type: 'text' | 'image' | 'trade-request' | 'system'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          chat_id: string
          sender_id: string
          content: string
          message_type?: 'text' | 'image' | 'trade-request' | 'system'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          chat_id?: string
          sender_id?: string
          content?: string
          message_type?: 'text' | 'image' | 'trade-request' | 'system'
          is_read?: boolean
        }
      }
      trade_tickets: {
        Row: {
          id: string
          buyer_id: string | null
          seller_id: string | null
          middleman_id: string | null
          amount: string
          item_details: string
          status: 'pending' | 'active' | 'completed' | 'disputed' | 'cancelled'
          evidence_urls: string[] | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          buyer_id?: string | null
          seller_id?: string | null
          middleman_id?: string | null
          amount: string
          item_details: string
          status?: 'pending' | 'active' | 'completed' | 'disputed' | 'cancelled'
          evidence_urls?: string[] | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          buyer_id?: string | null
          seller_id?: string | null
          middleman_id?: string | null
          amount?: string
          item_details?: string
          status?: 'pending' | 'active' | 'completed' | 'disputed' | 'cancelled'
          evidence_urls?: string[] | null
          updated_at?: string
        }
      }
      reviews: {
        Row: {
          id: string
          middleman_id: string
          reviewer_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          middleman_id: string
          reviewer_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          middleman_id?: string
          reviewer_id?: string
          rating?: number
          comment?: string | null
        }
      }
      reports: {
        Row: {
          id: string
          reporter_id: string | null
          target_id: string | null
          reason: string
          description: string | null
          evidence_urls: string[] | null
          status: 'open' | 'investigating' | 'resolved' | 'dismissed'
          admin_notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          reporter_id?: string | null
          target_id?: string | null
          reason: string
          description?: string | null
          evidence_urls?: string[] | null
          status?: 'open' | 'investigating' | 'resolved' | 'dismissed'
          admin_notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          reporter_id?: string | null
          target_id?: string | null
          reason?: string
          description?: string | null
          evidence_urls?: string[] | null
          status?: 'open' | 'investigating' | 'resolved' | 'dismissed'
          admin_notes?: string | null
          updated_at?: string
        }
      }
      admin_logs: {
        Row: {
          id: string
          admin_id: string | null
          action: string
          target_id: string | null
          reason: string | null
          details: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          admin_id?: string | null
          action: string
          target_id?: string | null
          reason?: string | null
          details?: Json | null
          created_at?: string
        }
        Update: {
          admin_id?: string | null
          action?: string
          target_id?: string | null
          reason?: string | null
          details?: Json | null
        }
      }
      notifications: {
        Row: {
          id: string
          user_id: string
          title: string
          message: string
          notification_type: 'info' | 'success' | 'warning' | 'error'
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          message: string
          notification_type?: 'info' | 'success' | 'warning' | 'error'
          is_read?: boolean
          created_at?: string
        }
        Update: {
          user_id?: string
          title?: string
          message?: string
          notification_type?: 'info' | 'success' | 'warning' | 'error'
          is_read?: boolean
        }
      }
      middleman_applications: {
        Row: {
          id: string
          user_id: string
          bmgo_id: string
          languages: string[]
          fee_percentage: number
          about: string
          experience: string | null
          status: 'pending' | 'approved' | 'rejected'
          reviewed_by: string | null
          reviewed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          bmgo_id: string
          languages: string[]
          fee_percentage: number
          about: string
          experience?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          reviewed_by?: string | null
          reviewed_at?: string | null
          created_at?: string
        }
        Update: {
          user_id?: string
          bmgo_id?: string
          languages?: string[]
          fee_percentage?: number
          about?: string
          experience?: string | null
          status?: 'pending' | 'approved' | 'rejected'
          reviewed_by?: string | null
          reviewed_at?: string | null
        }
      }
    }
  }
}

// Joined types for easier use
export type Profile = Database['public']['Tables']['profiles']['Row']
export type MiddlemanProfile = Database['public']['Tables']['middleman_profiles']['Row'] & {
  profile?: Profile
}
export type Chat = Database['public']['Tables']['chats']['Row'] & {
  participant_one_profile?: Profile
  participant_two_profile?: Profile
}
export type Message = Database['public']['Tables']['messages']['Row'] & {
  sender?: Profile
}
export type TradeTicket = Database['public']['Tables']['trade_tickets']['Row'] & {
  buyer?: Profile
  seller?: Profile
  middleman?: Profile
}
export type Review = Database['public']['Tables']['reviews']['Row'] & {
  reviewer?: Profile
}
export type Report = Database['public']['Tables']['reports']['Row'] & {
  reporter?: Profile
  target?: Profile
}
export type AdminLog = Database['public']['Tables']['admin_logs']['Row'] & {
  admin?: Profile
  target?: Profile
}
export type Notification = Database['public']['Tables']['notifications']['Row']
export type MiddlemanApplication = Database['public']['Tables']['middleman_applications']['Row'] & {
  user?: Profile
}
