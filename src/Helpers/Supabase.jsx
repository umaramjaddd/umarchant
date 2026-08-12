import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log("[Supabase Initialization] URL:", supabaseUrl);
console.log("[Supabase Initialization] Key present:", !!supabaseKey);

if (!supabaseUrl || !supabaseKey) {
  console.error("[Supabase Initialization] Critical Error: Supabase URL or Anon Key environment variables are missing!");
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder-url-prevent-crash.supabase.co', 
  supabaseKey || 'placeholder-key'
);
