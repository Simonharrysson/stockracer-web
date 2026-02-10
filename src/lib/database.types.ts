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
      asset_categories: {
        Row: {
          asset_type: string
          created_at: string
          description: string
          filter_query: Json
          icon: string | null
          id: string
          is_active: boolean
          name: string
          priority: number
          symbols: string[]
          trading_hours: Json | null
          updated_at: string
        }
        Insert: {
          asset_type: string
          created_at?: string
          description: string
          filter_query: Json
          icon?: string | null
          id?: string
          is_active?: boolean
          name: string
          priority?: number
          symbols?: string[]
          trading_hours?: Json | null
          updated_at?: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          description?: string
          filter_query?: Json
          icon?: string | null
          id?: string
          is_active?: boolean
          name?: string
          priority?: number
          symbols?: string[]
          trading_hours?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      company_news: {
        Row: {
          category: string | null
          created_at: string
          datetime: number
          headline: string
          id: string
          image: string | null
          news_id: number
          related: string | null
          source: string | null
          summary: string | null
          symbol: string
          url: string | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          datetime: number
          headline: string
          id?: string
          image?: string | null
          news_id: number
          related?: string | null
          source?: string | null
          summary?: string | null
          symbol: string
          url?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string
          datetime?: number
          headline?: string
          id?: string
          image?: string | null
          news_id?: number
          related?: string | null
          source?: string | null
          summary?: string | null
          symbol?: string
          url?: string | null
        }
        Relationships: []
      }
      game_member_snapshots: {
        Row: {
          game_id: string
          id: string
          snapshot_at: string
          user_id: string
          weighted_score: number
        }
        Insert: {
          game_id: string
          id?: string
          snapshot_at?: string
          user_id: string
          weighted_score: number
        }
        Update: {
          game_id?: string
          id?: string
          snapshot_at?: string
          user_id?: string
          weighted_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "game_member_snapshots_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_members: {
        Row: {
          ai_summary: string | null
          ai_summary_generated_at: string | null
          banked_score: number
          game_id: string
          joined_at: string
          last_rank: number | null
          left_at: string | null
          pnl: number
          pnl_daily_change: number
          user_id: string
          weighted_score: number
        }
        Insert: {
          ai_summary?: string | null
          ai_summary_generated_at?: string | null
          banked_score?: number
          game_id: string
          joined_at?: string
          last_rank?: number | null
          left_at?: string | null
          pnl?: number
          pnl_daily_change?: number
          user_id: string
          weighted_score?: number
        }
        Update: {
          ai_summary?: string | null
          ai_summary_generated_at?: string | null
          banked_score?: number
          game_id?: string
          joined_at?: string
          last_rank?: number | null
          left_at?: string | null
          pnl?: number
          pnl_daily_change?: number
          user_id?: string
          weighted_score?: number
        }
        Relationships: [
          {
            foreignKeyName: "game_members_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_picks: {
        Row: {
          created_at: string
          current_price: number | null
          game_id: string
          id: string
          pick_round: number
          start_price: number | null
          symbol: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_price?: number | null
          game_id: string
          id?: string
          pick_round: number
          start_price?: number | null
          symbol: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_price?: number | null
          game_id?: string
          id?: string
          pick_round?: number
          start_price?: number | null
          symbol?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_picks_game_id_user_id_fkey"
            columns: ["game_id", "user_id"]
            isOneToOne: false
            referencedRelation: "game_members"
            referencedColumns: ["game_id", "user_id"]
          },
        ]
      }
      game_portfolio_history: {
        Row: {
          created_at: string
          date: string
          game_id: string
          id: string
          total_value: number
          user_id: string
        }
        Insert: {
          created_at?: string
          date?: string
          game_id: string
          id?: string
          total_value: number
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          game_id?: string
          id?: string
          total_value?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_portfolio_history_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_portfolio_intraday: {
        Row: {
          created_at: string
          game_id: string
          id: string
          timestamp: string
          total_value: number
          user_id: string
        }
        Insert: {
          created_at?: string
          game_id: string
          id?: string
          timestamp?: string
          total_value: number
          user_id: string
        }
        Update: {
          created_at?: string
          game_id?: string
          id?: string
          timestamp?: string
          total_value?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_portfolio_intraday_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_round_pools: {
        Row: {
          game_id: string
          pick_round: number
          symbol: string
        }
        Insert: {
          game_id: string
          pick_round: number
          symbol: string
        }
        Update: {
          game_id?: string
          pick_round?: number
          symbol?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_round_pools_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_slot_assignments: {
        Row: {
          commit_price: number
          commit_time: string
          created_at: string
          game_id: string
          id: string
          multiplier: number
          slot_type: string
          symbol: string
          user_id: string
        }
        Insert: {
          commit_price: number
          commit_time?: string
          created_at?: string
          game_id: string
          id?: string
          multiplier: number
          slot_type: string
          symbol: string
          user_id: string
        }
        Update: {
          commit_price?: number
          commit_time?: string
          created_at?: string
          game_id?: string
          id?: string
          multiplier?: number
          slot_type?: string
          symbol?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_slot_assignments_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_slot_history: {
        Row: {
          banked_points: number
          commit_price: number
          created_at: string
          exit_price: number
          game_id: string
          id: string
          multiplier: number
          slot_type: string
          symbol: string
          user_id: string
        }
        Insert: {
          banked_points: number
          commit_price: number
          created_at?: string
          exit_price: number
          game_id: string
          id?: string
          multiplier: number
          slot_type: string
          symbol: string
          user_id: string
        }
        Update: {
          banked_points?: number
          commit_price?: number
          created_at?: string
          exit_price?: number
          game_id?: string
          id?: string
          multiplier?: number
          slot_type?: string
          symbol?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_slot_history_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          created_at: string
          created_by: string | null
          current_pick_round: number
          current_turn_user_id: string | null
          end_time: string | null
          id: string
          invite_code: string
          name: string
          pick_deadline: string | null
          pick_order: string[] | null
          round_categories: string[] | null
          start_time: string | null
          status: Database["public"]["Enums"]["game_status"]
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          current_pick_round?: number
          current_turn_user_id?: string | null
          end_time?: string | null
          id?: string
          invite_code: string
          name: string
          pick_deadline?: string | null
          pick_order?: string[] | null
          round_categories?: string[] | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["game_status"]
        }
        Update: {
          created_at?: string
          created_by?: string | null
          current_pick_round?: number
          current_turn_user_id?: string | null
          end_time?: string | null
          id?: string
          invite_code?: string
          name?: string
          pick_deadline?: string | null
          pick_order?: string[] | null
          round_categories?: string[] | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["game_status"]
        }
        Relationships: []
      }
      industry_category_map: {
        Row: {
          created_at: string | null
          finnhub_industry: string
          game_category: string
        }
        Insert: {
          created_at?: string | null
          finnhub_industry: string
          game_category: string
        }
        Update: {
          created_at?: string | null
          finnhub_industry?: string
          game_category?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_balance: number
          created_at: string
          id: string
          updated_at: string
          username: string
        }
        Insert: {
          account_balance?: number
          created_at?: string
          id: string
          updated_at?: string
          username: string
        }
        Update: {
          account_balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string | null
          expo_push_token: string
          id: string
          platform: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          expo_push_token: string
          id?: string
          platform?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          expo_push_token?: string
          id?: string
          platform?: string | null
          user_id?: string
        }
        Relationships: []
      }
      stock_summaries: {
        Row: {
          generated_at: string
          id: string
          summary: string
          symbol: string
        }
        Insert: {
          generated_at?: string
          id?: string
          summary: string
          symbol: string
        }
        Update: {
          generated_at?: string
          id?: string
          summary?: string
          symbol?: string
        }
        Relationships: []
      }
      symbol_details: {
        Row: {
          data: Json
          symbol: string
          updated_at: string
        }
        Insert: {
          data: Json
          symbol: string
          updated_at?: string
        }
        Update: {
          data?: Json
          symbol?: string
          updated_at?: string
        }
        Relationships: []
      }
      symbols: {
        Row: {
          asset_type: string
          beta: number | null
          company_name: string
          country: string | null
          currency: string
          current_price: number | null
          day_change: number | null
          day_change_pct: number | null
          day_high: number | null
          day_low: number | null
          day_open: number | null
          description: string | null
          dividend_yield: number | null
          exchange: string
          fifty_two_week_high: number | null
          fifty_two_week_low: number | null
          industry: string | null
          isin: string | null
          logo: string | null
          market_timezone: string | null
          marketCapitalization: number | null
          pb_ratio: number | null
          pe_ratio: number | null
          prev_close: number | null
          price_time: string | null
          sector: string | null
          symbol: string
        }
        Insert: {
          asset_type?: string
          beta?: number | null
          company_name: string
          country?: string | null
          currency: string
          current_price?: number | null
          day_change?: number | null
          day_change_pct?: number | null
          day_high?: number | null
          day_low?: number | null
          day_open?: number | null
          description?: string | null
          dividend_yield?: number | null
          exchange: string
          fifty_two_week_high?: number | null
          fifty_two_week_low?: number | null
          industry?: string | null
          isin?: string | null
          logo?: string | null
          market_timezone?: string | null
          marketCapitalization?: number | null
          pb_ratio?: number | null
          pe_ratio?: number | null
          prev_close?: number | null
          price_time?: string | null
          sector?: string | null
          symbol: string
        }
        Update: {
          asset_type?: string
          beta?: number | null
          company_name?: string
          country?: string | null
          currency?: string
          current_price?: number | null
          day_change?: number | null
          day_change_pct?: number | null
          day_high?: number | null
          day_low?: number | null
          day_open?: number | null
          description?: string | null
          dividend_yield?: number | null
          exchange?: string
          fifty_two_week_high?: number | null
          fifty_two_week_low?: number | null
          industry?: string | null
          isin?: string | null
          logo?: string | null
          market_timezone?: string | null
          marketCapitalization?: number | null
          pb_ratio?: number | null
          pe_ratio?: number | null
          prev_close?: number | null
          price_time?: string | null
          sector?: string | null
          symbol?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_slot: {
        Args: { p_game_id: string; p_slot_type: string; p_symbol: string }
        Returns: Json
      }
      calculate_weighted_scores: {
        Args: { p_game_id: string }
        Returns: {
          banked_score: number
          live_score: number
          user_id: string
          weighted_score: number
        }[]
      }
      create_lobby_and_add_creator: {
        Args: { game_name: string; invite_code: string }
        Returns: {
          created_at: string
          created_by: string | null
          current_pick_round: number
          current_turn_user_id: string | null
          end_time: string | null
          id: string
          invite_code: string
          name: string
          pick_deadline: string | null
          pick_order: string[] | null
          round_categories: string[] | null
          start_time: string | null
          status: Database["public"]["Enums"]["game_status"]
        }
        SetofOptions: {
          from: "*"
          to: "games"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      debug_make_pick_for_user: {
        Args: {
          game_id_to_pick_in: string
          symbol_to_pick: string
          user_id_to_pick: string
        }
        Returns: undefined
      }
      get_game_weighted_stats: {
        Args: { p_game_id: string }
        Returns: {
          banked_score: number
          daily_weighted_change: number
          live_score: number
          user_id: string
          weighted_score: number
        }[]
      }
      get_global_leaderboard: {
        Args: { p_user_id: string }
        Returns: {
          account_balance: number
          is_current_user: boolean
          rank: number
          user_id: string
          username: string
        }[]
      }
      get_intraday_history: {
        Args: { p_game_id: string }
        Returns: {
          data: Json
          user_id: string
        }[]
      }
      get_live_weighted_score: {
        Args: { p_game_id: string; p_user_id: string }
        Returns: number
      }
      get_market_open_today: { Args: never; Returns: string }
      get_slot_assignments: {
        Args: { p_game_id: string }
        Returns: {
          commit_price: number
          commit_time: string
          current_price: number
          live_points: number
          multiplier: number
          slot_type: string
          symbol: string
        }[]
      }
      get_slot_multiplier: { Args: { p_slot_type: string }; Returns: number }
      get_weighted_daily_change: {
        Args: { p_game_id: string; p_user_id: string }
        Returns: number
      }
      is_member: {
        Args: { _game_id: string; _user_id: string }
        Returns: boolean
      }
      make_pick: {
        Args: { game_id_to_pick_in: string; symbol_to_pick: string }
        Returns: undefined
      }
      populate_categories: {
        Args: never
        Returns: {
          category_name: string
          symbols_count: number
        }[]
      }
      refresh_game_data: {
        Args: { target_game_id: string }
        Returns: undefined
      }
      snapshot_intraday_portfolios: { Args: never; Returns: undefined }
      start_game: { Args: { game_id_to_start: string }; Returns: undefined }
      update_all_portfolio_scores: { Args: never; Returns: undefined }
    }
    Enums: {
      game_status: "LOBBY" | "DRAFTING" | "ACTIVE" | "FINISHED"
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
      game_status: ["LOBBY", "DRAFTING", "ACTIVE", "FINISHED"],
    },
  },
} as const;
