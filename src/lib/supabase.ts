import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface ReservationRow {
  gift_id: string;
  secret_code: string;
  created_at: string;
}

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim();

const hasValidConfig = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('YOUR_PROJECT_ID') &&
    !supabaseAnonKey.includes('YOUR_SUPABASE_ANON_KEY')
);

export const isSupabaseConfigured = hasValidConfig;

export const supabase: SupabaseClient | null = hasValidConfig
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : null;

/**
 * Нормализует кодовое слово: убирает пробелы по краям,
 * схлопывает повторяющиеся пробелы и приводит к нижнему регистру.
 */
export function normalizeSecretCode(code: string): string {
  return code.trim().replace(/\s+/g, ' ').toLowerCase();
}
