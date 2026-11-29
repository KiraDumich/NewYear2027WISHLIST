import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export interface ReservationRow {
  gift_id: string;
  secret_code: string;
  created_at: string;
}

interface SupabasePublicConfig {
  url: string;
  anonKey: string;
}

function sanitizeSupabaseUrl(raw: string): string {
  const trimmed = raw.trim().replace(/^["']|["']$/g, '').trim();
  const match = trimmed.match(/https?:\/\/[^\s\]\)"']+/i);
  return match ? match[0].replace(/\/+$/, '') : trimmed;
}

function isValidSupabaseConfig(url: string, anonKey: string): boolean {
  return Boolean(
    url &&
      anonKey &&
      /^https?:\/\//i.test(url) &&
      !url.includes('YOUR_PROJECT_ID') &&
      !anonKey.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

function createConfiguredClient(url: string, anonKey: string): SupabaseClient {
  return createClient(url, anonKey, {
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  });
}

const buildTimeUrl = sanitizeSupabaseUrl(
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? ''
);
const buildTimeKey = ((import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? '')
  .trim()
  .replace(/^["']|["']$/g, '')
  .trim();

let cachedClient: SupabaseClient | null = isValidSupabaseConfig(buildTimeUrl, buildTimeKey)
  ? createConfiguredClient(buildTimeUrl, buildTimeKey)
  : null;

let clientPromise: Promise<SupabaseClient | null> | null = cachedClient
  ? Promise.resolve(cachedClient)
  : null;

/**
 * Resolves the Supabase client from build-time env vars first,
 * and falls back to runtime `/api/supabase-config` so Shared App / Cloud Run
 * deployments receive Secrets injected at runtime on every device.
 */
export async function getSupabaseClient(): Promise<SupabaseClient | null> {
  if (cachedClient) {
    return cachedClient;
  }

  if (!clientPromise) {
    clientPromise = (async () => {
      try {
        const response = await fetch('/api/supabase-config', {
          cache: 'no-store',
        });
        if (!response.ok) {
          return null;
        }
        const data = (await response.json()) as Partial<SupabasePublicConfig>;
        const url = sanitizeSupabaseUrl(data.url ?? '');
        const anonKey = (data.anonKey ?? '').trim().replace(/^["']|["']$/g, '').trim();

        if (!isValidSupabaseConfig(url, anonKey)) {
          return null;
        }

        cachedClient = createConfiguredClient(url, anonKey);
        return cachedClient;
      } catch {
        return null;
      }
    })();
  }

  return clientPromise;
}

/**
 * Нормализует кодовое слово: убирает пробелы по краям,
 * схлопывает повторяющиеся пробелы и приводит к нижнему регистру.
 */
export function normalizeSecretCode(code: string): string {
  return code.trim().replace(/\s+/g, ' ').toLowerCase();
}
