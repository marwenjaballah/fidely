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
      _prisma_migrations: {
        Row: {
          applied_steps_count: number
          checksum: string
          finished_at: string | null
          id: string
          logs: string | null
          migration_name: string
          rolled_back_at: string | null
          started_at: string
        }
        Insert: {
          applied_steps_count?: number
          checksum: string
          finished_at?: string | null
          id: string
          logs?: string | null
          migration_name: string
          rolled_back_at?: string | null
          started_at?: string
        }
        Update: {
          applied_steps_count?: number
          checksum?: string
          finished_at?: string | null
          id?: string
          logs?: string | null
          migration_name?: string
          rolled_back_at?: string | null
          started_at?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          city: string | null
          country: string | null
          createdAt: string
          email: string
          fullName: string | null
          id: string
          phone: string | null
          postalCode: string | null
          referredByStoreId: string | null
          role: Database["public"]["Enums"]["UserRole"]
          state: string | null
          streetAddress: string | null
          updatedAt: string
        }
        Insert: {
          city?: string | null
          country?: string | null
          createdAt?: string
          email: string
          fullName?: string | null
          id: string
          phone?: string | null
          postalCode?: string | null
          referredByStoreId?: string | null
          role?: Database["public"]["Enums"]["UserRole"]
          state?: string | null
          streetAddress?: string | null
          updatedAt: string
        }
        Update: {
          city?: string | null
          country?: string | null
          createdAt?: string
          email?: string
          fullName?: string | null
          id?: string
          phone?: string | null
          postalCode?: string | null
          referredByStoreId?: string | null
          role?: Database["public"]["Enums"]["UserRole"]
          state?: string | null
          streetAddress?: string | null
          updatedAt?: string
        }
        Relationships: []
      }
      stores: {
        Row: {
          id: string
          ownerId: string
          name: string
          slug: string
          logoUrl: string | null
          primaryColor: string
          currency: string
          pointsPerTnd: number
          welcomePoints: number
          selfServiceEnabled: boolean
          active: boolean
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          ownerId: string
          name: string
          slug: string
          logoUrl?: string | null
          primaryColor?: string
          currency?: string
          pointsPerTnd?: number
          welcomePoints?: number
          selfServiceEnabled?: boolean
          active?: boolean
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          ownerId?: string
          name?: string
          slug?: string
          logoUrl?: string | null
          primaryColor?: string
          currency?: string
          pointsPerTnd?: number
          welcomePoints?: number
          selfServiceEnabled?: boolean
          active?: boolean
          createdAt?: string
          updatedAt?: string
        }
        Relationships: []
      }
      customer_memberships: {
        Row: {
          id: string
          customerId: string
          storeId: string
          pointsBalance: number
          qrCodeToken: string
          joinSource: Database["public"]["Enums"]["JoinSource"]
          joinedAt: string
        }
        Insert: {
          id?: string
          customerId: string
          storeId: string
          pointsBalance?: number
          qrCodeToken: string
          joinSource?: Database["public"]["Enums"]["JoinSource"]
          joinedAt?: string
        }
        Update: {
          id?: string
          customerId?: string
          storeId?: string
          pointsBalance?: number
          qrCodeToken?: string
          joinSource?: Database["public"]["Enums"]["JoinSource"]
          joinedAt?: string
        }
        Relationships: []
      }
      rewards: {
        Row: {
          id: string
          storeId: string
          name: string
          description: string | null
          pointsCost: number
          active: boolean
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          storeId: string
          name: string
          description?: string | null
          pointsCost: number
          active?: boolean
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          storeId?: string
          name?: string
          description?: string | null
          pointsCost?: number
          active?: boolean
          createdAt?: string
          updatedAt?: string
        }
        Relationships: []
      }
      transactions: {
        Row: {
          id: string
          storeId: string
          cashierId: string
          membershipId: string
          type: Database["public"]["Enums"]["TransactionType"]
          amountTnd: number | null
          pointsAffected: number
          idempotencyKey: string | null
          createdAt: string
        }
        Insert: {
          id?: string
          storeId: string
          cashierId: string
          membershipId: string
          type: Database["public"]["Enums"]["TransactionType"]
          amountTnd?: number | null
          pointsAffected: number
          idempotencyKey?: string | null
          createdAt?: string
        }
        Update: {
          id?: string
          storeId?: string
          cashierId?: string
          membershipId?: string
          type?: Database["public"]["Enums"]["TransactionType"]
          amountTnd?: number | null
          pointsAffected?: number
          idempotencyKey?: string | null
          createdAt?: string
        }
        Relationships: []
      }
      menu_items: {
        Row: {
          id: string
          storeId: string
          name: string
          description: string | null
          category: string
          price: number
          imageUrl: string | null
          available: boolean
          sortOrder: number
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          storeId: string
          name: string
          description?: string | null
          category?: string
          price: number
          imageUrl?: string | null
          available?: boolean
          sortOrder?: number
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          storeId?: string
          name?: string
          description?: string | null
          category?: string
          price?: number
          imageUrl?: string | null
          available?: boolean
          sortOrder?: number
          createdAt?: string
          updatedAt?: string
        }
        Relationships: []
      }
      service_orders: {
        Row: {
          id: string
          storeId: string
          membershipId: string
          cashierId: string
          transactionId: string | null
          orderNumber: number
          status: Database["public"]["Enums"]["ServiceOrderStatus"]
          itemsSummary: string | null
          createdAt: string
          updatedAt: string
          readyAt: string | null
          completedAt: string | null
        }
        Insert: {
          id?: string
          storeId: string
          membershipId: string
          cashierId: string
          transactionId?: string | null
          orderNumber: number
          status?: Database["public"]["Enums"]["ServiceOrderStatus"]
          itemsSummary?: string | null
          createdAt?: string
          updatedAt?: string
          readyAt?: string | null
          completedAt?: string | null
        }
        Update: {
          id?: string
          storeId?: string
          membershipId?: string
          cashierId?: string
          transactionId?: string | null
          orderNumber?: number
          status?: Database["public"]["Enums"]["ServiceOrderStatus"]
          itemsSummary?: string | null
          createdAt?: string
          updatedAt?: string
          readyAt?: string | null
          completedAt?: string | null
        }
        Relationships: []
      }
      vouchers: {
        Row: {
          id: string
          membershipId: string
          rewardId: string
          code: string
          status: Database["public"]["Enums"]["VoucherStatus"]
          issuedAt: string
          usedAt: string | null
        }
        Insert: {
          id?: string
          membershipId: string
          rewardId: string
          code: string
          status?: Database["public"]["Enums"]["VoucherStatus"]
          issuedAt?: string
          usedAt?: string | null
        }
        Update: {
          id?: string
          membershipId?: string
          rewardId?: string
          code?: string
          status?: Database["public"]["Enums"]["VoucherStatus"]
          issuedAt?: string
          usedAt?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          id: string
          name: string
          company: string | null
          rating: number
          title: string | null
          message: string | null
          createdAt: string
          updatedAt: string
        }
        Insert: {
          id?: string
          name: string
          company?: string | null
          rating: number
          title?: string | null
          message?: string | null
          createdAt?: string
          updatedAt?: string
        }
        Update: {
          id?: string
          name?: string
          company?: string | null
          rating?: number
          title?: string | null
          message?: string | null
          createdAt?: string
          updatedAt?: string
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
      UserRole: "SUPER_ADMIN" | "MERCHANT" | "CASHIER" | "CUSTOMER"
      ServiceOrderStatus: "PREPARING" | "READY" | "COMPLETED" | "CANCELLED"
      JoinSource: "STORE_QR" | "REFERRAL" | "DIRECT" | "CASHIER_SCAN"
      TransactionType: "earn" | "redeem"
      VoucherStatus: "active" | "used" | "expired"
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
      UserRole: ["SUPER_ADMIN", "MERCHANT", "CASHIER", "CUSTOMER"],
      ServiceOrderStatus: ["PREPARING", "READY", "COMPLETED", "CANCELLED"],
      JoinSource: ["STORE_QR", "REFERRAL", "DIRECT", "CASHIER_SCAN"],
      TransactionType: ["earn", "redeem"],
      VoucherStatus: ["active", "used", "expired"],
    },
  },
} as const
