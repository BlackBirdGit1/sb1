import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Please ensure .env file exists with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY');
  console.error('Current values:', {
    hasUrl: !!supabaseUrl,
    hasKey: !!supabaseAnonKey,
    url: supabaseUrl ? supabaseUrl.substring(0, 30) + '...' : 'missing'
  });
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;

export interface QuoteRequest {
  id?: string;
  full_name: string;
  email: string;
  created_at?: string;
}

export async function submitQuoteRequest(data: Omit<QuoteRequest, 'id' | 'created_at'>) {
  const { data: result, error } = await supabase
    .from('quote_requests')
    .insert([data])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return result;
}
