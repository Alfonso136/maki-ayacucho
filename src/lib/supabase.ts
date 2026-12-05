import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseKey) return null;
  if (!client) {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }
  return client;
}

export interface DbArtisanRow {
  slug: string;
  name: string;
  workshop_name: string;
  community: string;
  category: string;
  years_experience: number;
  bio: string;
  whatsapp: string;
  yape_number: string;
  is_demo: boolean;
  created_at: string;
}

export interface DbPieceRow {
  id: string;
  code: string;
  artisan_slug: string;
  title: string;
  category: string;
  price: number | string;
  estimated_intermediary_price: number | string | null;
  dimensions: string;
  materials: string;
  elaboration_days: number;
  story: string;
  image_url: string;
  shipping_note: string;
  is_demo: boolean;
  created_at: string;
}
