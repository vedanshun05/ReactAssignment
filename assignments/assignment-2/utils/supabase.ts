import { createClient } from '@supabase/supabase-js';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();

let client: ReturnType<typeof createClient> | undefined;

export function getSupabase() {
  if (!url || !key) {
    throw new Error('Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_KEY in the app’s .env file.');
  }
  if (!key.startsWith('sb_publishable_')) {
    throw new Error('Set EXPO_PUBLIC_SUPABASE_KEY to the project’s publishable key.');
  }

  if (!client) {
    try {
      client = createClient(url, key, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      });
    } catch {
      throw new Error('Check EXPO_PUBLIC_SUPABASE_URL in the app’s .env file.');
    }
  }

  return client;
}
