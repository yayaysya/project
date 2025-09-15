// Database types generated from Supabase schema
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          credit_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email?: string;
          credit_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          credit_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Functions: {
      handle_new_user: {
        Args: Record<PropertyKey, never>;
        Returns: void;
      };
      handle_updated_at: {
        Args: Record<PropertyKey, never>;
        Returns: void;
      };
    };
  };
}