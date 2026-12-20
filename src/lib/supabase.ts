import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://hizukhmlazdfqfjkoupo.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_kwEBi_hBRYRrQzMHpeuAyA_DFTQYFJW';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export interface AdminAuthUser {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  displayName: string | null;
}

export const BOOTSTRAPPED_ADMIN_EMAILS = [
  'alitouheed.2005@gmail.com',
  'haiderhai@hadicpanetwork.com',
] as const;

export function isBootstrappedAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const lower = email.trim().toLowerCase();
  return BOOTSTRAPPED_ADMIN_EMAILS.some((allowed) => allowed === lower);
}

export function mapSupabaseUser(
  user: { id: string; email?: string | null; email_confirmed_at?: string | null; user_metadata?: Record<string, unknown> } | null
): AdminAuthUser | null {
  if (!user) return null;
  const meta = user.user_metadata ?? {};
  const displayName =
    (typeof meta.full_name === 'string' && meta.full_name) ||
    (typeof meta.name === 'string' && meta.name) ||
    (user.email ? user.email.split('@')[0] : null);
  return {
    uid: user.id,
    email: user.email ?? null,
    emailVerified: Boolean(user.email_confirmed_at),
    displayName,
  };
}

let connectionTested = false;

export async function testSupabaseConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await supabase.from('landing_settings').select('id').limit(1);
  } catch (error) {
    console.error('Supabase connection check failed:', error);
  }
}

export async function signInWithEmailAdmin(email: string, password: string): Promise<AdminAuthUser | null> {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
  if (error) throw error;
  return mapSupabaseUser(data.user);
}

export async function signInWithGoogleAdmin(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/admin`,
    },
  });
  if (error) throw error;
}

export async function signOutAdmin(): Promise<void> {
  await supabase.auth.signOut();
}
