import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim?.() || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim?.() || '';

// Determine demo mode strictly: missing/placeholder credentials -> demo
const missingCreds = !supabaseUrl || !supabaseAnonKey;
const placeholderCreds =
  supabaseUrl === 'http://localhost:54321' ||
  supabaseAnonKey === 'demo-anon-key' ||
  /your-project\.supabase\.co/.test(supabaseUrl) ||
  /your-supabase-anon-key/.test(supabaseAnonKey);

export const isDemoSupabase = missingCreds || placeholderCreds;

let supabase: any;

if (isDemoSupabase) {
  const mockAuth = {
    getSession: async () => ({ data: { session: null } }),
    signInWithPassword: async (_: any) => ({ data: { user: null }, error: null }),
    signUp: async (_: any) => ({ data: null, error: null }),
    signOut: async () => ({ error: null }),
    resetPasswordForEmail: async (_email: string) => ({ data: null, error: null }),
    onAuthStateChange: (_cb: any) => ({ data: { subscription: { unsubscribe: () => {} } } }),
  };

  supabase = {
    auth: mockAuth,
    from: () => ({ select: async () => ({ data: null, error: null }) }),
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
